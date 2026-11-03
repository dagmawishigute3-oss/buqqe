"""
Sidaamu Afoo N-Gram Training Script
Trains N-Gram statistics from sentence corpora and exports compact model for web UI.
"""

import os
import json
import sys

# Force UTF-8 encoding on Windows console
if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# Ensure project root is in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from src.ngram_model import SidaamuNGramModel

OUTPUT_NGRAM_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "sidaamu_ngram.json")

# Verified Sidaamu Afoo sentence corpora (from educational textbooks, literature, and news)
CURATED_CORPUS = [
    "Rosu foolishshuwatenniiti qinaawinoho.",
    "Mitte mittenti fooliishsho dirimu garinni mitto guulchonna tonaa sette woy tonaa lame roso amaddino.",
    "Nabbambanninna macciishshinanni niwaawe shiqqino.",
    "Tenne niwaawe ummano fooliishshote guulchinni sirtinote.",
    "Shiqqinoti qaranna cinaancho amado rosaanonnita Sidaamu Afii dandoo, afuullaanchonna borreessammite egenno dhaabbachishshannote.",
    "Kuri aana xawino'nekkiri hee'riro oosicho'ne woy rosiisaanonsa xa'ma dandiitinanni.",
    "Oosicho'ne irkisa dandiitinanni gara rosiisaanonsa xa'ma dandiitinanni.",
    "Sidaamu Afoo diru dirunni lophanno afooti.",
    "Bakkalcho gaazexi Sidaamu giddotenni fultanno borrooti.",
    "Hawaassi katama Sidaamu daga goowanna qara katamaho.",
    "Fichee-Chambalaalla Sidaamu dagata haaroo diri ayyaanaati.",
    "Sidaamu daga duucha woyte keerenna maaro baxanno dagaati.",
    "Buna latisate Sidaamu goowi lowo geeshsha dancha barce amadinoho.",
    "Buna goowatenni fushshine wole goowara soorrinanni.",
    "Rosaano rosu fooliishsho giddotenni maxaafa nabbabbanno.",
    "Rosiisaanote biddishsha harunsine qara roso afi'ra dandiinanni.",
    "Keereho, maateki woy baalunku manni keere nooni?",
    "Eenni, baalunku manni keereho no, maganu galatamona.",
    "Sa'ate me'eeti yite xa'mitiro, tonaa lame sa'ateeti yee qolanno.",
    "Borro borreessinanni woyte qubee garunni amada hasiissanno.",
    "Afii qubee aana long vowels woy double vowels garunni borreessa hasiissanno.",
    "Lame qubee borreessine woyte sagale dheessite fultanno.",
    "Shiqqino roso nabbawate ooso lowo geeshsha hexxo amaddino.",
    "Anna ama oosonsa rosu mine sooydate qarra afidhukki irkissanno.",
    "Ooso baxillunni lossa Sidaamu dagoomi aana qara loosooti.",
    "Woma woy cimeeyye seera garinni daga gashshitanno.",
    "Luwa Sidaamu dagata ga'labbo woy seeraati.",
    "Mootimma rosu minna duucha qooxeessira mimmitte aana loossanno.",
    "Dancha roso afi'ra beettunnita albillitte heeshsho woyyeessitanno.",
    "Borroki giddotenni mitte so'rono he'rasira huwati.",
    "Sidaamu Afii borro qubeetenna seeraho heeshshote dandoo karsitinote."
]

def main():
    print("🚀 Training Sidaamu Afoo Statistical N-Gram Model...")
    model = SidaamuNGramModel(n=3)
    
    # Train on base curated corpus
    model.train_on_corpus(CURATED_CORPUS)
    print(f"  Indexed: {len(model.unigrams):,} words | {len(model.bigrams):,} bigrams | {len(model.trigrams):,} trigrams")

    # Also check if user has loaded a large expanded text corpus
    expanded_text_file = os.path.join(os.path.dirname(__file__), "..", "data", "raw_corpus.txt")
    if os.path.exists(expanded_text_file):
        print("  Found raw_corpus.txt! Ingesting additional sentences...")
        with open(expanded_text_file, "r", encoding="utf-8") as f:
            lines = [line.strip() for line in f if line.strip()]
            model.train_on_corpus(lines)
        print(f"  Total words in model: {model.total_words:,}")

    # Export model for web UI
    os.makedirs(os.path.dirname(OUTPUT_NGRAM_PATH), exist_ok=True)
    model.export_model(OUTPUT_NGRAM_PATH)

    # Test an autocomplete prediction
    test_prefix = "fooli"
    completions = model.complete_prefix(test_prefix)
    print(f"\n🧪 Quick Test - Prefix '{test_prefix}' suggests: {completions}")

    test_context = ["mitte", "mittenti"]
    next_words = model.predict_next_word(test_context, top_k=3)
    print(f"🧪 Quick Test - Context '{test_context}' predicts next word: {[w for w, _ in next_words]}")

if __name__ == "__main__":
    main()
