"""
Sidaamu Afoo Statistical N-Gram Language Model
Powers Google Docs-style Smart Autocomplete and Fluency/Grammar Scoring.
Trained on open Sidaamu sentence corpora.
"""

import re
import json
from collections import Counter, defaultdict
from typing import List, Tuple, Dict, Optional

class SidaamuNGramModel:
    def __init__(self, n: int = 3):
        self.n = n
        self.unigrams = Counter()
        self.bigrams = Counter()
        self.trigrams = Counter()
        self.vocab = set()
        self.total_words = 0

    def clean_sentence(self, sentence: str) -> List[str]:
        """Tokenize sentence, preserving Latin Sidaamu orthography and apostrophes."""
        tokens = re.findall(r"\b[a-zA-Z'’\-]+\b", sentence.lower())
        return [t.strip("'-’") for t in tokens if len(t.strip("'-’")) > 0]

    def train_on_corpus(self, sentences: List[str]):
        """
        Ingests a list of natural sentences from corpora
        and builds unigram, bigram, and trigram statistics.
        """
        for sentence in sentences:
            tokens = self.clean_sentence(sentence)
            if not tokens:
                continue

            # Update vocabulary and unigrams
            for token in tokens:
                self.unigrams[token] += 1
                self.vocab.add(token)
                self.total_words += 1

            # Update Bigrams (w1, w2)
            for i in range(len(tokens) - 1):
                bg = (tokens[i], tokens[i + 1])
                self.bigrams[bg] += 1

            # Update Trigrams (w1, w2, w3)
            for i in range(len(tokens) - 2):
                tg = (tokens[i], tokens[i + 1], tokens[i + 2])
                self.trigrams[tg] += 1

    def predict_next_word(self, context_tokens: List[str], top_k: int = 3) -> List[Tuple[str, float]]:
        """
        Given the preceding words (context), predicts the top_k most likely next words
        using Trigram backoff to Bigram and Unigram.
        """
        if not context_tokens:
            # Return most frequent unigrams
            return [(w, count / self.total_words) for w, count in self.unigrams.most_common(top_k)]

        context = [t.lower() for t in context_tokens]
        candidates = Counter()

        # 1. Trigram Context: (w_{n-2}, w_{n-1}) -> w_n
        if len(context) >= 2:
            w1, w2 = context[-2], context[-1]
            for (bg_w1, bg_w2, w3), count in self.trigrams.items():
                if bg_w1 == w1 and bg_w2 == w2:
                    # Trigram probability with weight
                    bg_count = self.bigrams.get((w1, w2), 1)
                    candidates[w3] += (count / bg_count) * 1.0

        # 2. Bigram Backoff: w_{n-1} -> w_n
        w_last = context[-1]
        w_last_count = self.unigrams.get(w_last, 1)
        for (bg_w1, bg_w2), count in self.bigrams.items():
            if bg_w1 == w_last:
                candidates[bg_w2] += (count / w_last_count) * 0.4

        # Rank and return
        if candidates:
            return candidates.most_common(top_k)
        else:
            # Fallback to general vocabulary frequency
            return [(w, count / self.total_words) for w, count in self.unigrams.most_common(top_k)]

    def complete_prefix(self, prefix: str, context_tokens: Optional[List[str]] = None, top_k: int = 4) -> List[str]:
        """
        Given a half-typed word (prefix), finds the most statistically probable completions.
        e.g., prefix='fooli' -> suggests 'fooliishsho', 'fooliishshuwatenniiti'
        """
        prefix = prefix.lower()
        matching_words = [w for w in self.vocab if w.startswith(prefix) and len(w) > len(prefix)]

        if not matching_words:
            return []

        # If context is given, score matches using bigram transition probability
        if context_tokens and len(context_tokens) > 0:
            last_word = context_tokens[-1].lower()
            scored = []
            for w in matching_words:
                bg_prob = self.bigrams.get((last_word, w), 0)
                uni_freq = self.unigrams.get(w, 1)
                score = (bg_prob * 10) + uni_freq
                scored.append((w, score))
            scored.sort(key=lambda x: -x[1])
            return [w for w, _ in scored[:top_k]]
        else:
            matching_words.sort(key=lambda w: -self.unigrams.get(w, 0))
            return matching_words[:top_k]

    def export_model(self, filepath: str):
        """Export trained model data for fast web deployment."""
        export_data = {
            "unigrams": dict(self.unigrams.most_common(5000)),
            "bigrams": {f"{k[0]}|{k[1]}": v for k, v in self.bigrams.most_common(8000)},
            "total_words": self.total_words
        }
        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(export_data, f, ensure_ascii=False, indent=2)
        print(f"✅ N-Gram language model exported to: {filepath}")
