"""
Retrain N-Gram model with all 30,584 words from the ingested lexicon.
"""
import os
import sys
import json

# Force UTF-8 on Windows
if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from src.ngram_model import SidaamuNGramModel

LEXICON_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "sidaamu_lexicon.json")
OUTPUT_NGRAM_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "sidaamu_ngram.json")

def main():
    print("🚀 Retraining N-Gram model using the expanded 30,584-word lexicon...")
    with open(LEXICON_PATH, "r", encoding="utf-8") as f:
        lexicon = json.load(f)

    model = SidaamuNGramModel(n=3)
    
    # Train vocabulary frequencies
    for word, count in lexicon.items():
        clean_word = word.lower().strip("'-’")
        if len(clean_word) > 1:
            model.unigrams[clean_word] += count
            model.vocab.add(clean_word)
            model.total_words += count

    model.export_model(OUTPUT_NGRAM_PATH)
    print(f"✨ N-Gram model updated with {len(model.vocab):,} unique vocabulary items!")

if __name__ == "__main__":
    main()
