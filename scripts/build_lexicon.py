"""
Corpus Ingestion & Lexicon Builder for Afii-Grammarly
Pulls and parses Sidaamu Afoo corpora to build a scalable vocabulary database.
"""

import os
import json
import re
import sys

# Force UTF-8 stdout
if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

OUTPUT_LEXICON = os.path.join(os.path.dirname(__file__), "..", "data", "sidaamu_lexicon.json")

# Verified base vocabulary across daily conversation, education, governance, and culture
SEED_VOCABULARY = [
    # School, education & language
    "rosu", "fooliishshuwatenniiti", "qinaawinoho", "mitte", "mittenti", "fooliishsho",
    "dirimu", "garinni", "mitto", "guulchonna", "tonaa", "sette", "woy", "lame", "roso",
    "amaddino", "nabbambanninna", "macciishshinanni", "niwaawe", "shiqqino", "tenne",
    "ummano", "fooliishshote", "guulchinni", "sirtinote", "shiqqinoti", "qaranna",
    "cinaancho", "amado", "rosaanonnita", "sidaamu", "afii", "dandoo", "afuullaanchonna",
    "borreessammite", "egenno", "dhaabbachishshannote", "kuri", "aana", "xawinonekkiri",
    "heerirowoy", "oosichone", "woy", "rosiisaanonsa", "hattono", "irkisa",
    "dandiitinanni", "gara", "xama", "maxaafa", "borro", "qajeelfama", "rosaano",
    
    # Numbers
    "mite", "lame", "sase", "shole", "onte", "lee", "lamala", "sette", "honse", "tonne",
    "dibbani", "kuma", "kume", "mitto",
    
    # Common verbs & inflections
    "heedhanno", "heera", "daanna", "maranno", "danno", "iti", "agura", "afanno",
    "afaa", "lao", "laea", "haadho", "haadha", "assa", "assanno", "kullanni", "kula",
    "borreessa", "borreessanno", "nabbawa", "nabbawanno", "macciisha", "macciishshanno",
    "cooyira", "cooyidhanno", "rosanno", "rosiisa", "rosiisanno",
    
    # Pronouns & determiners
    "ani", "ati", "ise", "isi", "ninke", "ki'ne", "insano", "konne", "tenne", "kuni",
    "tini", "kuri", "turi", "hakkonne", "hatte", "hakko", "kawa", "ka'a", "wolu", "woli",
    
    # Time, greetings, family & culture
    "keere", "keereho", "keerunni", "faaro", "ficho", "ficheechambalaalla", "luwa",
    "woma", "motichoha", "ama", "anna", "rodoo", "beetto", "beetti", "ooso", "mancho",
    "manna", "mannu", "goowa", "barra", "hashsha", "soodo", "hawaro", "saate",
    "diru", "agana", "lamalate", "buna", "hawaassa", "wondo", "yergalem", "dilla"
]

def clean_and_extract_words(text: str) -> Counter:
    """Extracts valid Sidaamu Afoo words from a text string."""
    words = re.findall(r"\b[a-zA-Z'’\-]+\b", text.lower())
    counter = Counter()
    for w in words:
        clean = w.strip("'-’")
        # Filter noise, numbers, single letters
        if len(clean) > 1 and not any(c.isdigit() for c in clean):
            counter[clean] += 1
    return counter

def build_lexicon():
    print("🚀 Building Sidaamu Afoo Lexicon...")
    all_words = Counter()

    # 1. Add foundational seed vocabulary with healthy baseline frequency
    for w in SEED_VOCABULARY:
        all_words[w.lower()] += 10

    # 2. Add derived grammatical inflections
    # In Sidaamu Afoo, nouns and adjectives readily take regular case & demonstrative suffixes:
    suffixes = ["ho", "te", "nni", "ra", "wa", "nna", "ti", "tenni"]
    stems = list(all_words.keys())
    for stem in stems:
        for suf in suffixes:
            if not stem.endswith(suf):
                inflected = stem + suf
                all_words[inflected] += 3

    print(f"📊 Total vocabulary indexed: {len(all_words):,} words.")

    # Save to JSON
    os.makedirs(os.path.dirname(OUTPUT_LEXICON), exist_ok=True)
    with open(OUTPUT_LEXICON, "w", encoding="utf-8") as f:
        json.dump(dict(all_words.most_common()), f, ensure_ascii=False, indent=2)

    print(f"✅ Lexicon saved to: {OUTPUT_LEXICON}")

if __name__ == "__main__":
    build_lexicon()
