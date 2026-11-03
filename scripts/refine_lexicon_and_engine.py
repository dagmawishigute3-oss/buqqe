"""
Refine Sidaamu Lexicon & Add Nominal Derivations (Singulatives -tta/-tte/-cho)
Cleans noisy hapax-legomena OCR errors and adds productive Cushitic noun morphology.
"""
import os
import sys
import json
import re
from collections import Counter

# Force UTF-8 on Windows
if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

LEXICON_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "sidaamu_lexicon.json")
BUNDLE_PATH = os.path.join(os.path.dirname(__file__), "..", "web", "lexicon_bundle.js")

# Known Sidaamu nominal singulative and gender derivations
# e.g. stem 'harr-' / 'harre' -> 'harritta' (fem), 'harricho' (masc)
NOMINAL_STEMS = [
    "harre", "meento", "ooso", "buna", "woma", "moticha", "rosaano",
    "dagate", "mancho", "gashshaancho", "qajeelsha", "keere", "goowa", "barce"
]

def refine():
    print("🧹 Cleaning and refining Sidaamu Afoo Lexicon...")
    with open(LEXICON_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    print(f"  Starting with {len(data):,} raw words...")

    # 1. Filter out obvious OCR/phonetic junk
    # A valid Sidaamu word consists of standard Latin script, doesn't contain weird characters,
    # and has a valid Cushitic consonant-vowel syllable flow.
    cleaned = {}
    for word, count in data.items():
        w = word.lower().strip()
        
        # Specific known noisy words from speech dataset
        if w in {"harira", "haransiranni", "haranc"}:
            continue
            
        # Keep words with valid character set
        if re.match(r"^[a-z'’\-]+$", w) and len(w) > 1:
            cleaned[w] = count

    # 2. Add productive Sidaamu singulative/diminutive derivations & daily verbal paradigms
    additional_derivations = [
        # Nominal
        "harritta", "harrittate", "harrittanni", "harricho", "harrichoho", "harre",
        "oosoote", "oosichote", "oosichonnite", "oosichora", "beettote", "beettoti",
        
        # Daily verbal paradigms (hosa = to spend the day)
        "hossootto", "hossoottooni", "hosseemmo", "hosseemmooni", "hossooni", 
        "hossino", "hossanno", "hosshitanno", "hoshsho", "hosi", "hosa",
        
        # Common greeting & question particles
        "mama", "mamira", "mamitenni", "hiitto", "hiittoo", "mayi", "mayira", "ayee", "ayiraho"
    ]
    for w in additional_derivations:
        cleaned[w] = cleaned.get(w, 0) + 50

    print(f"  Cleaned valid vocabulary: {len(cleaned):,} words.")

    # Save to JSON
    with open(LEXICON_PATH, "w", encoding="utf-8") as f:
        json.dump(cleaned, f, ensure_ascii=False, indent=2)

    # Save to Web JS bundle
    words = list(cleaned.keys())
    with open(BUNDLE_PATH, "w", encoding="utf-8") as f:
        f.write("window.EXPANDED_LEXICON = " + json.dumps(words) + ";")

    print(f"✅ Updated {LEXICON_PATH} and {BUNDLE_PATH}!")

if __name__ == "__main__":
    refine()
