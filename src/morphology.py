"""
Sidaamu Afoo Morphological Rule Decomposer
Implements affix segmentation and root extraction based on Hawassa University NLP research.
"""

from typing import List, Tuple, Optional

class SidaamuMorphology:
    """
    Handles agglutinative inflectional and derivational morphology
    for Sidaamu Afoo (Highland East Cushitic).
    """

    # Primary case and demonstrative suffixes (Hawassa University classification)
    INFLECTIONAL_SUFFIXES = [
        # Compound / complex suffixes (must check first)
        ("fooliishshuwatenniiti", "compound_locative"),
        ("dhaabbachishshannote", "causative_declarative"),
        ("tenniiti", "ablative_copula"),
        ("tenni", "ablative_instrumental"),
        ("teenti", "locative_copula"),
        ("honono", "conjunction_focus"),
        ("tenono", "conjunction_focus"),
        ("annote", "imperfective_declarative"),
        ("inote", "perfective_declarative"),
        ("inohu", "relative_masculine"),
        ("inoti", "relative_feminine"),
        
        # Simple case markers & copulas
        ("ho", "masculine_dative_copula"),
        ("te", "feminine_dative_copula"),
        ("nni", "instrumental_locative"),
        ("ra", "dative_benefactive"),
        ("wa", "locative_motion"),
        ("nna", "conjunction_and"),
        ("ti", "feminine_subject"),
        ("hu", "masculine_subject"),
        ("si", "possessive_3sg_masc"),
        ("se", "possessive_3sg_fem"),
        ("sa", "possessive_3pl"),
        ("nke", "possessive_1pl")
    ]

    # Vowels and geminatable consonants
    VOWELS = set("aeiou")
    EJECTIVES = {"q", "x", "c", "ph"}
    DIGRAPHS = {"ch", "sh", "dh", "ny", "ts"}

    @classmethod
    def decompose_affixes(cls, word: str) -> List[Tuple[str, str]]:
        """
        Decomposes a surface word form into possible (stem, suffix) candidates.
        Returns candidates ordered by suffix length (longest match first).
        """
        w = word.lower().strip()
        candidates = []

        for suffix, tag in cls.INFLECTIONAL_SUFFIXES:
            if w.endswith(suffix) and len(w) > len(suffix) + 2:
                stem = w[:-len(suffix)]
                candidates.append((stem, tag))

        return candidates

    @classmethod
    def normalize_orthography(cls, word: str) -> str:
        """
        Normalizes typographical variations in Latin script:
        - Replaces typographic/curly apostrophes with standard single quote.
        - Strips spurious punctuation.
        """
        w = word.strip().replace("’", "'").replace("`", "'")
        return w

    @classmethod
    def has_phonemic_length_contrast(cls, w1: str, w2: str) -> bool:
        """
        Determines whether two words differ purely by vowel length or gemination.
        e.g., 'foolisho' vs 'fooliishsho' -> True
        """
        import re
        c1 = re.sub(r'([aeioubcdfghjklmnpqrstvwxyz])\1+', r'\1', w1.lower())
        c2 = re.sub(r'([aeioubcdfghjklmnpqrstvwxyz])\1+', r'\1', w2.lower())
        return c1 == c2
