# Sidaamu Afoo Orthography & Linguistic Rules

This document outlines the orthographic and phonotactic rules implemented in **Afii-Grammarly**, based on standard regional curriculum and Hawassa University computational linguistic research.

---

## 1. The Vowel System (Phonemic Vowel Length)

Sidaamu Afoo has a symmetrical 5-vowel system (`a, e, i, o, u`). 

Vowel length is **phonemic**—meaning lengthening a vowel alters the syntactic and semantic meaning of the word:
* **Short Vowels:** Written singly (`a, e, i, o, u`).
* **Long Vowels:** Written doubled (`aa, ee, ii, oo, uu`).

### Typographical Impact:
Speakers frequently drop the second vowel when typing quickly (e.g., writing `foolisho` instead of `fooliishsho`). Afii-Grammarly weights vowel-length insertions/deletions with a low edit penalty ($0.4$ vs standard $1.0$).

---

## 2. Consonant Gemination (Doubling)

Consonant gemination is phonemic and widespread across verbal and nominal inflection:
* Minimal pair contrast example:
  * `qara` = primary / essential
  * `qarra` = problem / obstacle / challenge

### Allowed Consonants:
Almost all consonants in Sidaamu Afoo can be geminated (`bb, dd, ff, gg, jj, kk, ll, mm, nn, pp, rr, ss, tt, ww, yy`).
* The digraph `sh` geminates as `shsh`.
* The digraph `ch` geminates as `chch`.

---

## 3. Ejective Consonants & Digraphs

Standard Sidaamu orthography utilizes specific single Latin graphemes for ejective/glottalized phonemes:
* `q` : Voiceless uvular/velar ejective $[k']$
* `x` : Voiceless alveolar ejective $[t']$
* `c` : Voiceless palatal ejective $[tʃ']$
* `ph` : Bilabial ejective $[p']$

---

## 4. Agglutinative Suffix Hierarchy

Nouns and verbs readily accept multiple case and focus markers:
1. Locative / Ablative: `-nni`, `-tenni`, `-tenniiti`
2. Dative / Benefactive: `-ra`, `-wa`, `-ho`, `-te`
3. Conjunction / Focus: `-nna`, `-no`

Afii-Grammarly's morphological decomposer recursively strips valid case markers before querying the lexical database, preventing false-positive flags on valid inflections.
