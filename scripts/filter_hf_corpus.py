"""
Filter open Hugging Face Sidaama speech transcripts (WAXAL + AfriVoice) to
100%-clean, conversational sentences validated strictly against print-verified
Sidaamu stems + Buqqe's 5-layer morphological engine (excluding noisy web unigrams).
"""

import collections
import glob
import json
import os
import random
import re
import subprocess
import tempfile
import pyarrow.parquet as pq

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(BASE_DIR, "data", "books_raw")
EXT_DIR = os.path.join(BASE_DIR, "data", "books_extracted")

OCR_NOISY_FILES = {"20261205_092928156.txt", "ACE_Scanner_20261205.txt", "book2_20261205.txt"}
TYPO_BLOCKLIST = {
    "yinnanni", "caalla", "ama'no", "muishu", "xaphooomu", "xaphphoomu",
    "bajeete", "baajeete", "baajete", "billoonyi", "rorreenya", "qooqqowu",
    "gidoonni", "leellano", "lellanni", "aanna", "eano", "hasiisano",
    "kayini", "hiiko", "biifano", "ayyrsara", "injano", "ikkikkini", "horoonsirano"
}


def build_clean_print_vocab():
    print_counts = collections.Counter()
    for p in glob.glob(os.path.join(EXT_DIR, "*.txt")):
        name = os.path.basename(p)
        if name.startswith("hf_") or name in OCR_NOISY_FILES:
            continue
        txt = open(p, encoding="utf-8").read()
        txt = re.sub(r"--- PAGE [^\n]+ ---", " ", txt)
        txt = txt.replace("’", "'").replace("‘", "'").replace("`", "'")
        txt = re.sub(r"-\s*\n\s*", "", txt)
        for w in re.findall(r"\b[a-zA-Z]+(?:'[a-zA-Z]+)*\b", txt.lower()):
            if len(w) >= 3:
                print_counts[w] += 1

    app_js = open(os.path.join(BASE_DIR, "web", "app.js"), encoding="utf-8").read()
    app_dict = set(re.findall(r'"([a-z\']+)"', app_js.split("L_QUANT")[0]))

    gold_path = os.path.join(BASE_DIR, "data", "gold_standard_benchmark.json")
    gold_words = set()
    for item in json.load(open(gold_path, encoding="utf-8")):
        txt_g = item.get("target") or item.get("sentence") or item.get("clean") or item.get("corrected") or ""
        for w in re.findall(r"\b[a-zA-Z]+(?:'[a-zA-Z]+)*\b", txt_g.lower()):
            gold_words.add(w)

    return ({w for w, c in print_counts.items() if c >= 2} | app_dict | gold_words) - TYPO_BLOCKLIST


def extract_candidates(texts, seen_sents):
    cands = []
    all_words = set()
    for raw in texts:
        line = str(raw).strip().replace("’", "'").replace("‘", "'").replace("`", "'").replace("ʼ", "'")
        line = re.sub(r'(?<=[a-zA-Z])(?:\'\'|["”])(?=[a-zA-Z])', "'", line)
        line = re.sub(r"\s+", " ", line)
        for s in re.split(r"(?<=[.!?])\s+", line):
            s = s.strip()
            if not s or not re.match(r"^[A-Z]", s) or s[-1] not in ".!?":
                continue
            if re.search(r'[|~=_\\{}\[\]<>"]|\.{2,}', s):
                continue
            words = re.findall(r"\b[a-zA-Z]+(?:'[a-zA-Z]+)*\b", s.lower())
            if len(words) < 5 or len(words) > 35:
                continue
            if any(words[i] == words[i + 1] for i in range(len(words) - 1)):
                continue
            trigrams = [tuple(words[i : i + 3]) for i in range(len(words) - 2)]
            if len(trigrams) != len(set(trigrams)):
                continue
            if re.search(r"\b[A-Z], ", s) or len(re.findall(r"\d+", s)) > max(1, len(words) // 4):
                continue
            if s in seen_sents:
                continue
            valid_w = [w for w in words if len(w) >= 3]
            if not valid_w:
                continue
            seen_sents.add(s)
            cands.append((s, words, valid_w))
            all_words.update(valid_w)
    return cands, all_words


def validate_words_node(vocab, words):
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as tf:
        json.dump({"vocab": sorted(vocab), "words": sorted(words)}, tf)
        tmp_in = tf.name

    js_code = os.path.join(BASE_DIR, "src", "_tmp_hf_filter.js")
    with open(js_code, "w", encoding="utf-8") as jf:
        jf.write(
            "const fs = require('fs');\n"
            "const mockEl = { value: '', addEventListener: () => {}, innerHTML: '', textContent: '', style: {}, appendChild: () => {}, querySelector: () => ({ textContent: '' }) };\n"
            "global.window = {};\n"
            "global.document = { querySelectorAll: () => [], createElement: () => ({ className: '', innerHTML: '', appendChild: () => {}, addEventListener: () => {} }), getElementById: () => mockEl };\n"
            "global.fetch = () => Promise.reject('no network');\n"
            f"const inp = JSON.parse(fs.readFileSync({json.dumps(tmp_in)}, 'utf8'));\n"
            "window.EXPANDED_LEXICON = inp.vocab;\n"
            "eval(fs.readFileSync('web/app.js', 'utf8'));\n"
            "const unk = inp.words.filter(w => !isValidAgglutinativeWord(w));\n"
            "console.log(JSON.stringify({ total: inp.words.length, unk }));\n"
        )
    try:
        res = subprocess.run(["node", js_code], cwd=BASE_DIR, capture_output=True, text=True, encoding="utf-8")
        if res.returncode != 0:
            raise RuntimeError(res.stderr)
        last = [ln for ln in res.stdout.strip().splitlines() if ln.startswith("{")][-1]
        return set(json.loads(last)["unk"])
    finally:
        for f in (tmp_in, js_code):
            if os.path.exists(f):
                os.remove(f)


def main():
    clean_vocab = build_clean_print_vocab()
    print(f"Print-verified vocabulary (digital/textbook/curated): {len(clean_vocab)} words")

    existing = set()
    for p in glob.glob(os.path.join(EXT_DIR, "*_sentences.json")):
        if os.path.basename(p).startswith("hf_"):
            continue
        for row in json.load(open(p, encoding="utf-8")):
            existing.add(row["sentence"])

    wax_df = pq.read_table(os.path.join(RAW_DIR, "hf_waxal_transcriptions.parquet")).to_pandas()
    afr_df = pq.read_table(os.path.join(RAW_DIR, "hf_afrivoice_manifest.parquet")).to_pandas()

    wax_cands, wax_w = extract_candidates(wax_df["transcription"].dropna().tolist(), existing)
    # Prioritize scripted domain over unscripted for AfriVoice
    afr_ordered = (
        afr_df[afr_df["domain"] == "scripted"]["text"].dropna().tolist()
        + afr_df[afr_df["domain"] != "scripted"]["text"].dropna().tolist()
    )
    afr_cands, afr_w = extract_candidates(afr_ordered, existing)

    unk_set = validate_words_node(clean_vocab, wax_w | afr_w)

    def keep_pure(cands):
        return [
            {"sentence": s, "word_count": len(words), "known_ratio": 1.0}
            for s, words, valid_w in cands
            if all(w not in unk_set for w in valid_w)
        ]

    wax_pure = keep_pure(wax_cands)
    afr_pure = keep_pure(afr_cands)

    with open(os.path.join(EXT_DIR, "hf_waxal_sidama_sentences.json"), "w", encoding="utf-8") as f:
        json.dump(wax_pure, f, indent=2, ensure_ascii=False)
    with open(os.path.join(EXT_DIR, "hf_afrivoice_sidama_sentences.json"), "w", encoding="utf-8") as f:
        json.dump(afr_pure, f, indent=2, ensure_ascii=False)

    print(f"Saved hf_waxal_sidama_sentences.json: {len(wax_pure)} 100%-clean sentences")
    print(f"Saved hf_afrivoice_sidama_sentences.json: {len(afr_pure)} 100%-clean sentences")

    random.seed(21)
    for lbl, rows in [("WAXAL", wax_pure), ("AfriVoice", afr_pure)]:
        print(f"\nSample {lbl}:")
        for r in random.sample(rows, min(6, len(rows))):
            print(" ", r["sentence"])

    # Grand total across ALL sentence files
    all_unique = set()
    for p in glob.glob(os.path.join(EXT_DIR, "*_sentences.json")):
        for row in json.load(open(p, encoding="utf-8")):
            all_unique.add(row["sentence"])
    print(f"\nGRAND TOTAL DEDUPLICATED CLEAN CORPUS: {len(all_unique)} sentences!")


if __name__ == "__main__":
    main()
