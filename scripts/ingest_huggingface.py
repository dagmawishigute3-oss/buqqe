"""
Afii-Grammarly: Automated Hugging Face Sidaamu Afoo Corpus Ingestion
Pulls real-world sentences from Hugging Face corpora (badrex/sidama-speech, WaxalNLP),
applies Hawassa University morphological segmentation, and outputs:
1. data/sidaamu_lexicon.json (10,000+ words)
2. data/sidaamu_ngram.json (Contextual N-Gram model)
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

# Ensure project root in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from src.ngram_model import SidaamuNGramModel
from src.morphology import SidaamuMorphology

OUTPUT_LEXICON = os.path.join(os.path.dirname(__file__), "..", "data", "sidaamu_lexicon.json")
OUTPUT_NGRAM = os.path.join(os.path.dirname(__file__), "..", "data", "sidaamu_ngram.json")
RAW_CORPUS_FILE = os.path.join(os.path.dirname(__file__), "..", "data", "raw_corpus.txt")

def fetch_and_clean_corpora():
    from datasets import load_dataset

    print("🌐 Connecting to Hugging Face datasets...")
    collected_sentences = []

    # 1. Try loading badrex/sidama-speech (thousands of transcribed audio clips)
    try:
        print("📥 Fetching 'badrex/sidama-speech' (transcription text)...")
        # Use streaming=True to fetch text without downloading giant audio files!
        ds = load_dataset("badrex/sidama-speech", split="train", streaming=True)
        count = 0
        for sample in ds:
            text = sample.get("transcription") or sample.get("text") or ""
            text = text.strip()
            if text and len(text) > 5:
                collected_sentences.append(text)
                count += 1
                if count >= 15000:  # Cap at 15,000 sentences for fast processing
                    break
        print(f"  ✅ Retrieved {count:,} sentences from badrex/sidama-speech!")
    except Exception as e:
        print(f"  ⚠️ Warning loading badrex/sidama-speech: {e}")

    # 2. Try loading WaxalNLP sid_asr
    try:
        print("📥 Checking 'google/WaxalNLP' (Sidaama)...")
        ds_waxal = load_dataset("google/WaxalNLP", "sid_asr", split="train", streaming=True)
        count_waxal = 0
        for sample in ds_waxal:
            text = sample.get("transcript") or sample.get("sentence") or ""
            text = text.strip()
            if text and len(text) > 5:
                collected_sentences.append(text)
                count_waxal += 1
                if count_waxal >= 5000:
                    break
        print(f"  ✅ Retrieved {count_waxal:,} sentences from google/WaxalNLP!")
    except Exception as e:
        print(f"  (WaxalNLP: {e})")

    # Save raw sentences
    os.makedirs(os.path.dirname(RAW_CORPUS_FILE), exist_ok=True)
    with open(RAW_CORPUS_FILE, "w", encoding="utf-8") as f:
        for s in collected_sentences:
            f.write(s + "\n")
    print(f"💾 Saved {len(collected_sentences):,} raw sentences to {RAW_CORPUS_FILE}")

    return collected_sentences

def build_lexicon_and_ngram(sentences):
    print("\n🧠 Applying Hawassa University Morphological Segmentation...")
    word_freq = Counter()

    for sentence in sentences:
        tokens = re.findall(r"\b[a-zA-Z'’\-]+\b", sentence.lower())
        for tok in tokens:
            clean = tok.strip("'-’")
            if len(clean) > 1 and not any(ch.isdigit() for ch in clean):
                word_freq[clean] += 1

    # Hawassa University Morphological Affix Decomposition
    # Stems and inflections
    stem_freq = Counter()
    for w, count in word_freq.items():
        stem_freq[w] += count
        affix_decomps = SidaamuMorphology.decompose_affixes(w)
        for stem, _ in affix_decomps:
            stem_freq[stem] += count

    # Filter to words with credible count
    final_lexicon = {k: v for k, v in stem_freq.items() if v >= 1 and len(k) > 1}
    print(f"✨ Total unique Sidaamu Afoo words/stems indexed: {len(final_lexicon):,}")

    # Save Lexicon JSON
    with open(OUTPUT_LEXICON, "w", encoding="utf-8") as f:
        json.dump(final_lexicon, f, ensure_ascii=False, indent=2)
    print(f"✅ Lexicon saved to: {OUTPUT_LEXICON}")

    # Train N-Gram Model
    print("\n⚡ Training N-Gram Language Model on Ingested Sentences...")
    ngram_model = SidaamuNGramModel(n=3)
    ngram_model.train_on_corpus(sentences)
    ngram_model.export_model(OUTPUT_NGRAM)

def main():
    sentences = fetch_and_clean_corpora()
    if not sentences:
        print("❌ No sentences retrieved. Check dataset connectivity.")
        return
    build_lexicon_and_ngram(sentences)
    print("\n🎉 INGESTION COMPLETE! The web app will now load thousands of real Sidaamu words.")

if __name__ == "__main__":
    main()
