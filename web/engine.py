"""
Afii-Grammarly Core Engine
Scalable Orthography & Grammar Engine for Sidaamu Afoo
Supports 10,000+ words using SymSpell-inspired frequency indexing
with custom Cushitic phonotactic weights (vowel length & gemination).
"""

import re
from collections import Counter
from typing import List, Dict, Tuple, Set

class SidaamuOrthographyEngine:
    def __init__(self):
        # Master frequency lexicon: word -> frequency count
        self.word_counts: Counter = Counter()
        # Precomputed deletion dictionary: deleted_variant -> set of (original_word)
        self.deletes: Dict[str, Set[str]] = {}
        # Max edit distance supported for fast lookups
        self.max_edit_distance = 2
        
        # Load baseline dictionary and common morphological suffixes
        self.vowels = set("aeiou")
        self.geminatable_consonants = set("bcdfghjklmnprstwyz")
        self.common_suffixes = [
            "ho", "te", "nni", "ra", "wa", "nna", "ti", "tenni", 
            "hono", "teno", "raha", "nke", "ne", "sa", "si", "se"
        ]

    def load_lexicon_from_text(self, text: str):
        """
        Ingests large raw text corpus (books, articles, Bible, textbooks)
        and builds the frequency dictionary dynamically.
        """
        words = re.findall(r"\b[a-zA-Z'’\-]+\b", text.lower())
        for word in words:
            # Strip standard punctuation
            w = word.strip("'-’")
            if len(w) > 1 and not any(ch.isdigit() for ch in w):
                self.word_counts[w] += 1
                self._index_word(w)

    def load_wordlist(self, words_with_freq: Dict[str, int]):
        """Load pre-compiled frequency dictionary."""
        for word, count in words_with_freq.items():
            w = word.lower().strip()
            self.word_counts[w] += count
            self._index_word(w)

    def _index_word(self, word: str):
        """Index word deletes for fast O(1) lookup."""
        deletes = self._get_edits(word, max_dist=self.max_edit_distance)
        for delete in deletes:
            if delete not in self.deletes:
                self.deletes[delete] = set()
            self.deletes[delete].add(word)

    def _get_edits(self, word: str, max_dist: int) -> Set[str]:
        """Generate sub-strings with up to max_dist deletions."""
        edits = set()
        queue = [word]
        for _ in range(max_dist):
            next_queue = []
            for item in queue:
                for i in range(len(item)):
                    cand = item[:i] + item[i+1:]
                    if cand and cand not in edits:
                        edits.add(cand)
                        next_queue.append(cand)
            queue = next_queue
        return edits

    def calculate_cushitic_distance(self, input_word: str, candidate: str) -> float:
        """
        Calculates an error penalty weighted specifically for Sidaamu Afoo:
        - Vowel length typo (a <-> aa, e <-> ee): Low penalty (0.5)
        - Gemination typo (b <-> bb, sh <-> shsh): Low penalty (0.5)
        - Completely unrelated sound replacement: Standard penalty (1.0)
        """
        w1, w2 = input_word.lower(), candidate.lower()
        
        # Exact match
        if w1 == w2:
            return 0.0

        # Check for simple vowel length / gemination variants
        reduced_w1 = re.sub(r'([aeioubcdfghjklmnpqrstvwxyz])\1+', r'\1', w1)
        reduced_w2 = re.sub(r'([aeioubcdfghjklmnpqrstvwxyz])\1+', r'\1', w2)
        
        if reduced_w1 == reduced_w2:
            # The words only differ in vowel length or gemination!
            return 0.45

        # Standard Levenshtein calculation
        m, n = len(w1), len(w2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m + 1): dp[i][0] = i
        for j in range(n + 1): dp[0][j] = j
        
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                cost = 0 if w1[i - 1] == w2[j - 1] else 1
                dp[i][j] = min(
                    dp[i - 1][j] + 1,       # deletion
                    dp[i][j - 1] + 1,       # insertion
                    dp[i - 1][j - 1] + cost # substitution
                )
        return float(dp[m][n])

    def check_word(self, word: str) -> Tuple[bool, List[Dict[str, any]]]:
        """
        Checks a word and returns (is_valid, suggestions_list)
        """
        clean_word = word.lower().strip(".,!?;:\"'()[]{}«»")
        if not clean_word:
            return (True, [])

        # 1. Exact match in our corpus
        if clean_word in self.word_counts:
            return (True, [])

        # 2. Check suffix decomposition (e.g. valid_stem + -ho / -te / -nni)
        for suffix in self.common_suffixes:
            if clean_word.endswith(suffix) and len(clean_word) > len(suffix) + 2:
                stem = clean_word[:-len(suffix)]
                if stem in self.word_counts:
                    return (True, [])

        # 3. Find Candidates via Delete Index
        candidates = set()
        
        # Check direct 1-edit and 2-edit deletes
        word_deletes = self._get_edits(clean_word, max_dist=self.max_edit_distance)
        word_deletes.add(clean_word)

        for d in word_deletes:
            if d in self.deletes:
                candidates.update(self.deletes[d])
            if d in self.word_counts:
                candidates.add(d)

        # 4. Rank candidates by Cushitic phonotactic distance & corpus frequency
        ranked_suggestions = []
        for cand in candidates:
            dist = self.calculate_cushitic_distance(clean_word, cand)
            if dist <= 2.2:
                freq = self.word_counts.get(cand, 1)
                
                # Determine explanation
                reason = "Spelling suggestion"
                reduced_clean = re.sub(r'([aeioubcdfghjklmnpqrstvwxyz])\1+', r'\1', clean_word)
                reduced_cand = re.sub(r'([aeioubcdfghjklmnpqrstvwxyz])\1+', r'\1', cand)
                if reduced_clean == reduced_cand:
                    reason = "Possible vowel length (aa/a) or gemination (consonant doubling) correction"

                ranked_suggestions.append({
                    "suggestion": cand,
                    "distance": dist,
                    "frequency": freq,
                    "reason": reason
                })

        # Sort: lowest distance first, then highest frequency
        ranked_suggestions.sort(key=lambda x: (x["distance"], -x["frequency"]))
        return (False, ranked_suggestions[:4])

    def check_document(self, text: str) -> List[Dict[str, any]]:
        """
        Parses full document, preserves word positions, and returns all issues.
        """
        issues = []
        # Match words with their start and end character positions
        for match in re.finditer(r"\b[a-zA-Z'’\-]+\b", text):
            raw_word = match.group(0)
            start, end = match.start(), match.end()
            
            is_valid, suggestions = self.check_word(raw_word)
            if not is_valid and suggestions:
                # Preserve capitalization
                formatted_suggestions = []
                for s in suggestions:
                    s_word = s["suggestion"]
                    if raw_word.istitle():
                        s_word = s_word.capitalize()
                    elif raw_word.isupper():
                        s_word = s_word.upper()
                    formatted_suggestions.append({
                        "replacement": s_word,
                        "reason": s["reason"],
                        "confidence": round(max(0.1, 1.0 - (s["distance"] / 3.0)) * 100)
                    })

                issues.append({
                    "word": raw_word,
                    "start": start,
                    "end": end,
                    "suggestions": formatted_suggestions
                })
        return issues
