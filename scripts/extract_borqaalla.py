"""
Extract clean Sidaamu prose, canonical dictionary headwords (Borqaalla),
and Ballishu/Dhaaddo honorific pairs without pulling Amharic glosses ("Ama=...")
or tilde ("~") dictionary stub templates into training sentences.
"""

import json
import os
import re
import subprocess
import tempfile
from collections import Counter
import pymupdf

from ingest_books import (
    audit_tokens_with_buqqe,
    clean_and_tokenize,
    extract_complete_sentences,
    normalize_glottal_stops,
)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(BASE_DIR, "data", "books_raw")
EXTRACTED_DIR = os.path.join(BASE_DIR, "data", "books_extracted")
QUARANTINE_DIR = os.path.join(BASE_DIR, "data", "books_quarantine")


def audit_unique_word_list(words):
    """Run Buqqe's 5-layer engine on an exact list of candidate words."""
    unique_words = sorted(set(w for w in words if w and len(w) >= 3))
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as tf:
        json.dump(unique_words, tf)
        words_file = tf.name

    js_script = os.path.join(BASE_DIR, "src", "audit_borqaalla_temp.js")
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
            "console.log(JSON.stringify({ total: words.length, unknown }));\n"
        )
    try:
        res = subprocess.run(["node", js_script], cwd=BASE_DIR, capture_output=True, text=True, encoding="utf-8")
        last_line = [ln for ln in res.stdout.strip().splitlines() if ln.startswith("{")][-1]
        return json.loads(last_line)
    finally:
        for p in (words_file, js_script):
            if os.path.exists(p):
                os.remove(p)


def process_borqaalla():
    pdf_path = os.path.join(RAW_DIR, "borqaalla_alemu_kirba.pdf")
    doc = pymupdf.open(pdf_path)

    # 1. Clean front/back matter prose pages (PDF 1-indexed: 2..21 and 458..465 -> 0-indexed 1..20, 457..464)
    prose_pages = list(range(1, 21)) + list(range(457, 465))
    prose_chunks = []
    for pno in prose_pages:
        txt = doc[pno].get_text("text").strip()
        txt = re.sub(r"[\u1200-\u137F\u2D80-\u2DDF\uAB00-\uAB2F]+", " ", txt)
        if txt:
            prose_chunks.append(f"--- PAGE {pno + 1} (DIGITAL) ---\n{txt}")

    raw_prose = "\n\n".join(prose_chunks)
    prose_txt_out = os.path.join(EXTRACTED_DIR, "borqaalla_prose.txt")
    with open(prose_txt_out, "w", encoding="utf-8") as f:
        f.write(raw_prose)

    tokens = clean_and_tokenize(raw_prose)
    prose_audit = audit_tokens_with_buqqe(tokens)
    unknown_prose = {x["word"] for x in prose_audit["unknown_ranked"]}

    # Filter prose sentences strictly (skip dashed table lines / "Law." fragment headers)
    prose_sentences = extract_complete_sentences(raw_prose, unknown_prose)
    prose_sentences = [
        s for s in prose_sentences
        if "____" not in s["sentence"] and not re.search(r"\b(?:Ama|Ing|g|gl|sl|sr)\s*=", s["sentence"])
    ]

    with open(os.path.join(QUARANTINE_DIR, "borqaalla_prose_audit.json"), "w", encoding="utf-8") as f:
        json.dump(prose_audit, f, indent=2, ensure_ascii=False)
    with open(os.path.join(EXTRACTED_DIR, "borqaalla_prose_sentences.json"), "w", encoding="utf-8") as f:
        json.dump(prose_sentences, f, indent=2, ensure_ascii=False)

    # 2. Extract canonical single-word bold headwords & multi-word parts across Aa..Zz (pp. 22..457 -> 0-indexed 21..456)
    single_headwords = []
    arg_loans = []
    colloc_parts = []
    for pno in range(21, 457):
        d = doc[pno].get_text("dict")
        for b in d["blocks"]:
            for ln in b.get("lines", []):
                spans = [s for s in ln["spans"] if s["text"].strip()]
                if not spans:
                    continue
                s0 = spans[0]
                if (s0["flags"] & 16) and round(s0["size"], 1) <= 13.5:
                    hw = normalize_glottal_stops(s0["text"]).strip()
                    rest = normalize_glottal_stops("".join(s["text"] for s in spans[1:])).strip()
                    combined = f"{hw} {rest}".lower()
                    if "(arg" in combined or "ama=" in combined or "ing." in combined:
                        arg_loans.append(hw.lower())
                        continue
                    # Clean trailing punctuation like "a !"
                    hw_clean = re.sub(r"[!?.,:;]+$", "", hw).strip().lower()
                    if re.match(r"^[a-z]+(?:'[a-z]+)*$", hw_clean) and len(hw_clean) >= 3:
                        single_headwords.append(hw_clean)
                    else:
                        # Hyphenated or multi-word collocation headwords
                        for tok in re.findall(r"\b[a-z]+(?:'[a-z]+)*\b", hw_clean):
                            if len(tok) >= 3:
                                colloc_parts.append(tok)

    hw_audit = audit_unique_word_list(single_headwords)
    colloc_audit = audit_unique_word_list(colloc_parts)
    with open(os.path.join(QUARANTINE_DIR, "borqaalla_headwords_audit.json"), "w", encoding="utf-8") as f:
        json.dump(
            {
                "clean_single_headwords_total": len(single_headwords),
                "clean_single_headwords_unique": hw_audit["total"],
                "known_by_buqqe": hw_audit["total"] - len(hw_audit["unknown"]),
                "arg_or_amharic_skipped": len(arg_loans),
                "unknown_single_headwords": hw_audit["unknown"],
                "unknown_colloc_parts": colloc_audit["unknown"],
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    cov_prose = (prose_audit["known_unique"] / max(1, prose_audit["unique_tokens"])) * 100
    cov_hw = ((hw_audit["total"] - len(hw_audit["unknown"])) / max(1, hw_audit["total"])) * 100
    print(f"Borqaalla prose: unique={prose_audit['unique_tokens']} | covered={prose_audit['known_unique']} ({cov_prose:.1f}%) | sentences={len(prose_sentences)}")
    print(f"Borqaalla headwords: unique={hw_audit['total']} | covered={hw_audit['total'] - len(hw_audit['unknown'])} ({cov_hw:.1f}%) | unknown={len(hw_audit['unknown'])} | skipped_arg={len(arg_loans)}")


def process_ballishu():
    pdf_path = os.path.join(RAW_DIR, "ballishu_glossary.pdf")
    doc = pymupdf.open(pdf_path)
    raw = "\n".join(p.get_text("text") for p in doc)
    raw = normalize_glottal_stops(raw).replace("\n", "\n")
    # Rejoin wrapped glottal stops like "bu'\nla" -> "bu'la"
    raw = re.sub(r"'\s*\n\s*", "'", raw)
    raw = re.sub(r",\s*\n\s*", ",", raw)
    words = []
    for ln in raw.splitlines():
        if re.match(r"^\s*\d+\s*,", ln):
            for tok in re.findall(r"\b[a-zA-Z]+(?:'[a-zA-Z]+)*\b", ln.lower()):
                if len(tok) >= 3:
                    words.append(tok)
    audit = audit_unique_word_list(words)
    with open(os.path.join(QUARANTINE_DIR, "ballishu_words_audit.json"), "w", encoding="utf-8") as f:
        json.dump(
            {
                "total_unique": audit["total"],
                "known_by_buqqe": audit["total"] - len(audit["unknown"]),
                "unknown_words": audit["unknown"],
                "all_words": sorted(set(words)),
            },
            f,
            indent=2,
            ensure_ascii=False,
        )
    print(f"Ballishu glossary: unique={audit['total']} | known={audit['total'] - len(audit['unknown'])} | unknown={len(audit['unknown'])}: {audit['unknown']}")


if __name__ == "__main__":
    process_borqaalla()
    process_ballishu()
