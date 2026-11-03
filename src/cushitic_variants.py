"""
Cushitic Phonotactic Hypothesis Generator
Generates realistic gemination (consonant doubling) and vowel length (doubling)
variations for any typed word.
"""

def generate_cushitic_variants(word: str):
    word = word.lower().strip()
    consonants = "bcdfghjklmnpqrstvwxyz"
    vowels = "aeiou"
    
    variants = set()
    
    # 1. Double each consonant (gemination)
    for i, ch in enumerate(word):
        if ch in consonants and (i == 0 or word[i-1] != ch) and (i == len(word)-1 or word[i+1] != ch):
            # Try doubling this consonant
            doubled = word[:i] + ch + ch + word[i+1:]
            variants.add(doubled)
            
    # 2. Double pairs of consonants (e.g. harita -> harritta)
    # Check if word has multiple single consonants that could both geminate
    c_indices = [i for i, ch in enumerate(word) if ch in consonants and (i == len(word)-1 or word[i+1] != ch) and (i == 0 or word[i-1] != ch)]
    if len(c_indices) >= 2:
        # Double all single consonants
        chars = list(word)
        for idx in reversed(c_indices):
            chars.insert(idx, chars[idx])
        variants.add("".join(chars))

    # 3. Double each vowel (vowel lengthening)
    for i, ch in enumerate(word):
        if ch in vowels and (i == 0 or word[i-1] != ch) and (i == len(word)-1 or word[i+1] != ch):
            doubled = word[:i] + ch + ch + word[i+1:]
            variants.add(doubled)

    return variants

if __name__ == "__main__":
    print("harita variants:", generate_cushitic_variants("harita"))
