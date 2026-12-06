"""
Buqqe Book Ingestion, Parallel OCR, & Quarantine Pipeline
Processes scanned PDFs in data/books_raw/ (auto-splitting 2-page landscape spreads),
runs 300-DPI watermark-suppressing preprocessing + parallel English-DAWG-disabled Tesseract OCR,
saves cleaned text locally (gitignored), and writes quarantined unknown word frequencies.
"""

import argparse
import os
import re
import json
import subprocess
import tempfile
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
import pymupdf
import numpy as np
from PIL import Image, ImageOps

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(BASE_DIR, "data", "books_raw")
EXTRACTED_DIR = os.path.join(BASE_DIR, "data", "books_extracted")
QUARANTINE_DIR = os.path.join(BASE_DIR, "data", "books_quarantine")
TESS_EXE = r"C:\Program Files\Tesseract-OCR\tesseract.exe"


def preprocess_page_image(img: Image.Image) -> Image.Image:
    """Suppress colored/cyan watermarks using fast normalized blue channel."""
    _, _, b = img.split()
    arr = np.array(b, dtype=np.float32)
    small = b.resize((max(1, b.width // 32), max(1, b.height // 32)), Image.Resampling.BILINEAR)
    bg = small.resize(b.size, Image.Resampling.BILINEAR)
    bg_arr = np.maximum(np.array(bg, dtype=np.float32), 40.0)
    norm = np.clip((arr / bg_arr) * 235.0, 0, 255).astype(np.uint8)
    return ImageOps.autocontrast(Image.fromarray(norm), cutoff=(2, 5))


def split_spread_if_landscape(img: Image.Image, no_split: bool = False):
    """Split landscape 2-page book spreads into [left, right] pages."""
    w, h = img.size
    if not no_split and w > h * 1.15:
        left = img.crop((int(w * 0.025), int(h * 0.02), int(w * 0.495), int(h * 0.975)))
        right = img.crop((int(w * 0.505), int(h * 0.02), int(w * 0.975), int(h * 0.975)))
        return [left, right]
    return [img.crop((int(w * 0.01), int(h * 0.01), int(w * 0.99), int(h * 0.99)))]


def ocr_image(img: Image.Image) -> str:
    """Run Tesseract with English dictionaries disabled so Cushitic stems are not mangled."""
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
        tmp_path = tmp.name
    try:
        img.save(tmp_path)
        cmd = [
            TESS_EXE, tmp_path, "stdout", "-l", "eng", "--psm", "6",
            "-c", "load_system_dawg=0", "-c", "load_freq_dawg=0"
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
        return res.stdout
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)


def _ocr_task(args):
    label, img = args
    cleaned = preprocess_page_image(img)
    txt = ocr_image(cleaned).strip()
    return f"{label}\n{txt}"


def extract_pdf(pdf_path: str, workers: int = 4, batch_pages: int = 12, reverse: bool = False,
                force_ocr: bool = False, no_split: bool = False,
                x_max: float = None, y_min: float = None, y_min_p1: float = None, y_max: float = None) -> str:
    """Extract text from embedded layer or via batched parallel 300-DPI OCR (low RAM for 300+ page books)."""
    doc = pymupdf.open(pdf_path)
    total_pages = len(doc)
    page_order = list(range(total_pages - 1, -1, -1)) if reverse else list(range(total_pages))
    output_chunks = []

    with ThreadPoolExecutor(max_workers=workers) as pool:
        for start in range(0, total_pages, batch_pages):
            end = min(total_pages, start + batch_pages)
            slots = []
            ocr_jobs = []
            for seq_pos in range(start, end):
                i = page_order[seq_pos]
                book_pg = seq_pos + 1
                pdf_tag = f" (PDF {i+1})" if reverse else ""
                page = doc[i]
                try:
                    rect = page.rect
                    clip_rect = None
                    if x_max is not None or y_min is not None or y_min_p1 is not None or y_max is not None:
                        top = (y_min_p1 if (i == 0 and y_min_p1 is not None) else y_min)
                        clip_rect = pymupdf.Rect(
                            0.0,
                            top if top is not None else 0.0,
                            x_max if x_max is not None else rect.width,
                            y_max if y_max is not None else rect.height,
                        )
                    direct_txt = page.get_text("text", clip=clip_rect).strip() if clip_rect else page.get_text().strip()
                    # Strip any stray Ethiopic/Ge'ez characters if a masthead/divider overlapped
                    direct_txt = re.sub(r"[\u1200-\u137F\u2D80-\u2DDF\uAB00-\uAB2F]+", " ", direct_txt)
                    if not force_ocr and (len(direct_txt) > 80 or (clip_rect is not None and len(direct_txt) > 0)):
                        slots.append((len(slots), f"--- PAGE {book_pg}{pdf_tag} (DIGITAL) ---\n{direct_txt}"))
                        continue
                    if not force_ocr and len(page.get_images()) == 0:
                        continue
                    pix = page.get_pixmap(dpi=300)
                    full_img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
                except Exception as exc:
                    print(f"  [Warn] Skipping unreadable PDF page {i+1}: {exc}")
                    continue
                halves = split_spread_if_landscape(full_img, no_split=no_split)
                for j, half in enumerate(halves):
                    label = f"--- PAGE {book_pg}" + (f".{j+1}" if len(halves) > 1 else "") + f"{pdf_tag} ---"
                    slot_idx = len(slots)
                    slots.append((slot_idx, None))
                    ocr_jobs.append((slot_idx, label, half))

            if ocr_jobs:
                results = list(pool.map(lambda job: (job[0], _ocr_task((job[1], job[2]))), ocr_jobs))
                result_map = dict(results)
                for slot_idx, precomputed in slots:
                    output_chunks.append(precomputed if precomputed is not None else result_map[slot_idx])
            else:
                for _, precomputed in slots:
                    output_chunks.append(precomputed)
            print(f"  [Progress] Pages {start+1}-{end}/{total_pages} done", flush=True)

    return "\n\n".join(output_chunks)


def normalize_glottal_stops(text: str) -> str:
    """Normalize smart apostrophes, Unicode ligatures, and word-internal double glottal typos."""
    norm = (
        text.replace("\ufb01", "fi")
        .replace("\ufb02", "fl")
        .replace("ʽ", "")
        .replace("ʆ", "")
        .replace("’", "'")
        .replace("‘", "'")
        .replace("`", "'")
        .replace("ʼ", "'")
        .replace("ʹ", "'")
    )
    return re.sub(r"(?<=[a-zA-Z])(?:''|[”\"])(?=[a-zA-Z])", "'", norm)


def clean_and_tokenize(raw_text: str):
    """Normalize Sidaamu glottal stops and extract alphabetic word tokens."""
    stripped = re.sub(r"--- PAGE [^\n]+ ---", " ", raw_text)
    norm = normalize_glottal_stops(stripped)
    # Rejoin line-break hyphenations: "kaajji-\nshanno" -> "kaajjishanno"
    norm = re.sub(r"-\s*\n\s*", "", norm)
    tokens = re.findall(r"\b[a-zA-Z]+(?:'[a-zA-Z]+)*\b", norm.lower())
    return [t for t in tokens if len(t) >= 3]


def audit_tokens_with_buqqe(tokens):
    """Call Node to validate unique tokens using Buqqe's 5-layer Cushitic engine."""
    counts = Counter(tokens)
    unique_words = sorted(counts.keys())
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as tf:
        json.dump(unique_words, tf)
        words_file = tf.name

    js_script = os.path.join(BASE_DIR, "src", "audit_words_temp.js")
    with open(js_script, "w", encoding="utf-8") as jf:
        jf.write(
            "const fs = require('fs');\n"
            "const mockEl = { value: '', addEventListener: () => {}, innerHTML: '', textContent: '', style: {}, appendChild: () => {}, querySelector: () => ({ textContent: '' }) };\n"
            "global.window = {};\n"
            "global.document = { querySelectorAll: () => [], createElement: () => ({ className: '', innerHTML: '', appendChild: () => {}, addEventListener: () => {} }), getElementById: () => mockEl };\n"
            "global.fetch = () => Promise.reject('no network');\n"
            "eval(fs.readFileSync('web/lexicon_bundle.js', 'utf8'));\n"
            "eval(fs.readFileSync('web/app.js', 'utf8'));\n"
            f"const words = JSON.parse(fs.readFileSync({json.dumps(words_file)}, 'utf8'));\n"
            "const unknown = words.filter(w => !isValidAgglutinativeWord(w));\n"
            "console.log(JSON.stringify({ totalUnique: words.length, unknown }));\n"
        )

    try:
        res = subprocess.run(["node", js_script], cwd=BASE_DIR, capture_output=True, text=True, encoding="utf-8")
        last_line = [ln for ln in res.stdout.strip().splitlines() if ln.startswith("{")][-1]
        data = json.loads(last_line)
    finally:
        for p in (words_file, js_script):
            if os.path.exists(p):
                os.remove(p)

    unknown_ranked = sorted(
        [{"word": w, "count": counts[w]} for w in data["unknown"]],
        key=lambda x: (-x["count"], x["word"])
    )
    return {
        "total_tokens": len(tokens),
        "unique_tokens": data["totalUnique"],
        "known_unique": data["totalUnique"] - len(unknown_ranked),
        "unknown_unique": len(unknown_ranked),
        "unknown_ranked": unknown_ranked,
        "top_known": [{"word": w, "count": c} for w, c in counts.most_common(30) if w not in set(data["unknown"])]
    }


def extract_complete_sentences(raw_text: str, unknown_words: set) -> list:
    """Extract only intact, non-fragment sentences within single pages (safe for torn/missing pages)."""
    pages = re.split(r"--- PAGE [^\n]+ ---", raw_text)
    complete = []
    seen = set()

    for page_block in pages:
        # Remove page footer lines and join line-break hyphens
        cleaned_lines = []
        for ln in page_block.splitlines():
            s = ln.strip()
            if not s or re.search(r"\bPage\s*\|\s*\d+", s, re.IGNORECASE) or re.match(r"^\d{1,4}$", s):
                continue
            if re.search(r"@(?:sideafoo|simoapp|kuukkisa)\b", s, re.IGNORECASE):
                continue
            # Trim common border speckle symbols
            s = re.sub(r"^[|;:~=\-_\s]+|[|;~=\s]+$", "", s)
            if s:
                cleaned_lines.append(s)
        if not cleaned_lines:
            continue

        joined = "\n".join(cleaned_lines)
        joined = re.sub(r"-\s*\n\s*", "", joined)
        joined = normalize_glottal_stops(joined)
        # Normalize single newlines inside paragraphs into spaces
        joined = re.sub(r"\s*\n\s*", " ", joined)

        # Split at sentence-ending punctuation
        candidates = re.split(r"(?<=[.!?])\s+", joined)
        for cand in candidates:
            cand = re.sub(r"^\d{1,3}[.,)]\s*(?=[A-Z])", "", cand.strip()).strip()
            # Must begin cleanly with an uppercase letter and end with terminal punctuation
            if not cand or not re.match(r"^[A-Z]", cand) or cand[-1] not in ".!?":
                continue
            # Reject noisy OCR / TOC dotted leader lines or stray border symbols
            if re.search(r"[|~=_\\{}\[\]<>]|\.{3,}", cand):
                continue
            words = re.findall(r"\b[a-zA-Z]+(?:'[a-zA-Z]+)*\b", cand.lower())
            if len(words) < 5 or len(words) > 45:
                continue
            # Ensure prose density (avoid mostly numeric/table entries)
            digits = len(re.findall(r"\d+", cand))
            if digits > max(2, len(words) // 3):
                continue
            # Compute Buqqe known-word ratio so severely torn/garbled fragments are skipped
            valid_words = [w for w in words if len(w) >= 3]
            if not valid_words:
                continue
            known_ratio = sum(1 for w in valid_words if w not in unknown_words) / len(valid_words)
            if known_ratio < 0.70:
                continue
            if cand not in seen:
                seen.add(cand)
                complete.append({
                    "sentence": cand,
                    "word_count": len(words),
                    "known_ratio": round(known_ratio, 3)
                })

    return sorted(complete, key=lambda x: (-x["known_ratio"], -x["word_count"]))


def main():
    parser = argparse.ArgumentParser(description="Buqqe Book OCR & Audit Pipeline")
    parser.add_argument("files", nargs="*", help="Specific PDF filenames in data/books_raw/ (default: all new PDFs)")
    parser.add_argument("--force", action="store_true", help="Re-process even if extracted .txt already exists")
    parser.add_argument("--sentences-only", action="store_true", help="Re-extract sentences from existing .txt without re-OCRing")
    parser.add_argument("--reaudit", action="store_true", help="Re-run Buqqe dictionary audit and sentence extraction on existing .txt")
    parser.add_argument("--reverse", action="store_true", help="Process PDF pages in reverse order (last page -> first page)")
    parser.add_argument("--force-ocr", action="store_true", help="Force 300-DPI Tesseract OCR even if embedded text exists")
    parser.add_argument("--no-split", action="store_true", help="Do not split landscape pages into 2 halves")
    parser.add_argument("--x-max", type=float, default=None, help="Clip page text extraction to x <= x_max (pts)")
    parser.add_argument("--y-min", type=float, default=None, help="Clip body pages to y >= y_min (pts)")
    parser.add_argument("--y-min-p1", type=float, default=None, help="Clip page 1 to y >= y_min_p1 (pts)")
    parser.add_argument("--y-max", type=float, default=None, help="Clip page text extraction to y <= y_max (pts)")
    parser.add_argument("--workers", type=int, default=min(6, os.cpu_count() or 4), help="Parallel OCR workers")
    args = parser.parse_args()

    os.makedirs(EXTRACTED_DIR, exist_ok=True)
    os.makedirs(QUARANTINE_DIR, exist_ok=True)

    pdfs = args.files if args.files else sorted(f for f in os.listdir(RAW_DIR) if f.lower().endswith(".pdf"))
    if not pdfs:
        print("No PDFs found in data/books_raw/")
        return

    for pdf in pdfs:
        stem = os.path.splitext(os.path.basename(pdf))[0]
        txt_out = os.path.join(EXTRACTED_DIR, f"{stem}.txt")
        audit_out = os.path.join(QUARANTINE_DIR, f"{stem}_audit.json")
        sent_out = os.path.join(EXTRACTED_DIR, f"{stem}_sentences.json")
        pdf_path = pdf if os.path.isabs(pdf) else os.path.join(RAW_DIR, pdf)

        if args.sentences_only and os.path.exists(txt_out) and os.path.exists(audit_out):
            with open(txt_out, "r", encoding="utf-8") as f:
                raw_text = f.read()
            with open(audit_out, "r", encoding="utf-8") as f:
                audit = json.load(f)
            unknown_set = {x["word"] for x in audit["unknown_ranked"]}
            sentences = extract_complete_sentences(raw_text, unknown_set)
            with open(sent_out, "w", encoding="utf-8") as f:
                json.dump(sentences, f, indent=2, ensure_ascii=False)
            print(f"{stem}: extracted {len(sentences)} clean complete sentences -> {os.path.basename(sent_out)}")
            continue

        if args.reaudit and os.path.exists(txt_out):
            print(f"Re-auditing {os.path.basename(pdf)} from extracted text...")
            with open(txt_out, "r", encoding="utf-8") as f:
                raw_text = f.read()
        elif os.path.exists(txt_out) and not args.force:
            print(f"Skipping {os.path.basename(pdf)} (already extracted; pass --force to re-run)")
            continue
        else:
            print(f"Processing {os.path.basename(pdf)} with {args.workers} workers at 300 DPI (reverse={args.reverse})...")
            raw_text = extract_pdf(
                pdf_path,
                workers=args.workers,
                reverse=args.reverse,
                force_ocr=args.force_ocr,
                no_split=args.no_split,
                x_max=args.x_max,
                y_min=args.y_min,
                y_min_p1=args.y_min_p1,
                y_max=args.y_max,
            )
            with open(txt_out, "w", encoding="utf-8") as f:
                f.write(raw_text)

        tokens = clean_and_tokenize(raw_text)
        audit = audit_tokens_with_buqqe(tokens)
        with open(audit_out, "w", encoding="utf-8") as f:
            json.dump(audit, f, indent=2, ensure_ascii=False)

        unknown_set = {x["word"] for x in audit["unknown_ranked"]}
        sentences = extract_complete_sentences(raw_text, unknown_set)
        with open(sent_out, "w", encoding="utf-8") as f:
            json.dump(sentences, f, indent=2, ensure_ascii=False)

        cov = (audit["known_unique"] / max(1, audit["unique_tokens"])) * 100
        print(f"  Tokens: {audit['total_tokens']} | Unique: {audit['unique_tokens']} | Covered by Buqqe: {audit['known_unique']} ({cov:.1f}%)")
        print(f"  Complete clean sentences extracted (fragment-free): {len(sentences)}")
        print(f"  Unknown/Quarantined unique words: {audit['unknown_unique']}")
        print(f"  Top 25 recurring unknown words (freq >= 2):")
        for item in [x for x in audit["unknown_ranked"] if x["count"] >= 2][:25]:
            print(f"    - {item['word']} ({item['count']}x)")


if __name__ == "__main__":
    main()
