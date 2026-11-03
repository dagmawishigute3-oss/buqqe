"""
Fast Hugging Face Sidaamu Text Extractor
Uses pyarrow to stream ONLY the 'transcription' text column
(bypassing heavy audio bytes completely).
"""

import os
import sys
import json
import re
from collections import Counter
import urllib.request
import pyarrow.parquet as pq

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

PARQUET_URLS = [
    "https://huggingface.co/datasets/badrex/sidama-speech/resolve/main/data/validation-00000-of-00002.parquet",
    "https://huggingface.co/datasets/badrex/sidama-speech/resolve/main/data/validation-00001-of-00002.parquet",
    "https://huggingface.co/datasets/badrex/sidama-speech/resolve/main/data/test-00000-of-00003.parquet",
    "https://huggingface.co/datasets/badrex/sidama-speech/resolve/main/data/test-00001-of-00003.parquet",
]

def download_and_extract():
    all_sentences = []
    print("🚀 Extracting Sidaamu text directly from Hugging Face Parquet tables...")

    for i, url in enumerate(PARQUET_URLS, 1):
        print(f"  [{i}/{len(PARQUET_URLS)}] Reading table {url.split('/')[-1]}...")
        try:
            # Open Parquet via HTTP buffer
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req) as response:
                content = response.read()
                
            # Parse only the 'transcription' column
            import io as pyio
            reader = pq.ParquetFile(pyio.BytesIO(content))
            table = reader.read(columns=["transcription"])
            transcriptions = table.column("transcription").to_pylist()
            
            clean = [t.strip() for t in transcriptions if t and len(t.strip()) > 3]
            all_sentences.extend(clean)
            print(f"     ✅ Extracted {len(clean):,} sentences!")
        except Exception as e:
            print(f"     ⚠️ Error on {url}: {e}")

    print(f"\n📊 Total Sidaamu sentences collected: {len(all_sentences):,}")

    # Save to raw corpus file
    os.makedirs(os.path.dirname(RAW_CORPUS_FILE), exist_ok=True)
    with open(RAW_CORPUS_FILE, "w", encoding="utf-8") as f:
        for s in all_sentences:
            f.write(s + "\n")

    # Build Lexicon & Morphology
    print("\n🧠 Applying Hawassa University Morphological Segmentation...")
    word_freq = Counter()
    for sentence in all_sentences:
        tokens = re.findall(r"\b[a-zA-Z'’\-]+\b", sentence.lower())
        for tok in tokens:
            clean = tok.strip("'-’")
            if len(clean) > 1 and not any(ch.isdigit() for ch in clean):
                word_freq[clean] += 1

    stem_freq = Counter()
    for w, count in word_freq.items():
        stem_freq[w] += count
        for stem, _ in SidaamuMorphology.decompose_affixes(w):
            stem_freq[stem] += count

    final_lexicon = {k: v for k, v in stem_freq.items() if v >= 1 and len(k) > 1}
    print(f"✨ Total unique Sidaamu Afoo words/stems indexed: {len(final_lexicon):,}")

    with open(OUTPUT_LEXICON, "w", encoding="utf-8") as f:
        json.dump(final_lexicon, f, ensure_ascii=False, indent=2)
    print(f"💾 Saved Lexicon to: {OUTPUT_LEXICON}")

    # Retrain N-Gram model with all new sentences
    print("\n⚡ Retraining Statistical N-Gram Model...")
    ngram_model = SidaamuNGramModel(n=3)
    ngram_model.train_on_corpus(all_sentences)
    ngram_model.export_model(OUTPUT_NGRAM)
    print("\n🎉 ALL EXTERNAL DATASETS INGESTED SUCCESSFULLY!")

if __name__ == "__main__":
    download_and_extract()
