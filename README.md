# Afii-Grammarly: Production Orthography & Spell Checker for Sidaamu Afoo
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](https://opensource.org/licenses/MIT)
[![Language: Sidaamu Afoo](https://img.shields.io/badge/Language-Sidaamu%20Afoo%20(sid)-blue.svg)](#)
[![Methodology: Hawassa University](https://img.shields.io/badge/Methodology-Hawassa%20University%20NLP-purple.svg)](#references)
[![Platform: Web & Python](https://img.shields.io/badge/Platform-Web%20%7C%20Python-orange.svg)](#)

> **Afii-Grammarly** is the first open-source, web-based orthography and spelling assistant designed specifically for **Sidaamu Afoo** (the Cushitic language spoken by over 4 million people in southern Ethiopia).

---

## 🌟 Overview & Motivation

Since 1993, Sidaamu Afoo has been written in a modified Latin alphabet. Despite being the official working language of the Sidama National Regional State and the medium of instruction across primary education, standard digital platforms (Microsoft Word, Google Docs, web browsers) lack native spell-checking models.

While significant theoretical groundwork has been conducted at **Hawassa University** (*Mekonen Moke Wagara, 2022*), these models remained confined to academic papers and closed research environments. **Afii-Grammarly** translates these research principles into an open-source, production-ready system accessible to any student, teacher, or writer through a lightweight web interface.

---

## 🧠 Linguistic & Computational Methodology

Afii-Grammarly implements the dual-layered error classification established in Hawassa University NLP literature:

```
                               Incoming Text Stream
                                        │
                                        ▼
                      ┌───────────────────────────────────┐
                      │ Tokenization & Morphological Rule │
                      │ Stemming (-ho, -te, -nni, -tenni) │
                      └─────────────────┬─────────────────┘
                                        │
                       ┌────────────────┴────────────────┐
                       ▼                                 ▼
             [ Non-Word Errors ]                [ Real-Word Context Errors ]
             Dictionary Lookup &                Sequential N-Gram Context &
             Cushitic Edit-Distance             Bigram Likelihood Validation
                       │                                 │
                       └────────────────┬────────────────┘
                                        │
                                        ▼
                       Ranked Correction Candidate Stream
                       • Vowel Length (aa / a)
                       • Consonant Gemination (bb / b)
                       • Ejective Consonant Matching
```

### 1. Non-Word Error Detection & Correction
* **Dictionary Hash Lookup:** Fast $O(1)$ verification against a 10,000+ word lexicon compiled from open Hugging Face speech and text corpora (`badrex/sidama-speech`, `google/WaxalNLP`).
* **Weighted Cushitic Distance:** Unlike standard Levenshtein metrics that treat all edits equally, Afii-Grammarly applies targeted low-cost penalties to:
  * **Vowel Length Alternations:** ($a \leftrightarrow aa, e \leftrightarrow ee, o \leftrightarrow oo$). In Sidaamu Afoo, vowel length is phonemic.
  * **Consonant Gemination:** ($b \leftrightarrow bb, sh \leftrightarrow shsh$). Held consonant sounds are frequently mistyped.
  * **Agglutinative Suffix Stripping:** Analyzes root stems before flagging case-inflected forms (`-ho`, `-te`, `-nni`, `-tenni`, `-ra`, `-wa`, `-nna`).

### 2. Real-Word Error Detection
Identifies words that are syntactically valid in isolation but contextually anomalous given surrounding lexical tokens using transition probabilities.

---

## 📂 Repository Structure

```
afii-grammarly/
│
├── web/                       # Standalone interactive Grammarly-style web app
│   ├── index.html             # Highlighting editor interface
│   ├── style.css              # Modern UI design system
│   └── app.js                 # Client-side Cushitic Levenshtein engine
│
├── src/                       # Python core package
│   ├── __init__.py
│   ├── engine.py              # Dual-layer spell checking engine
│   └── morphology.py          # Sidaamu Afoo morphological rules & affixes
│
├── notebooks/                 # Reproducible data pipelines
│   └── Corpus_Extractor.ipynb # Automated Hugging Face dataset crawler
│
├── data/                      # Lexicons and word frequency models
│   └── sidaamu_lexicon.json   # Indexed vocabulary database
│
├── docs/                      # Research background and orthography guides
│   └── ORTHOGRAPHY_RULES.md   # Linguistic guide to Sidaamu Latin script
│
├── LICENSE                    # MIT Open Source License
└── README.md                  # Project documentation
```

---

## 🚀 Quick Start & Usage

### 1. Running the Web Application Locally
The web application requires no build steps or heavy dependencies. You can run it directly:

```bash
cd web
python -m http.server 8080
```
Open your browser to `http://localhost:8080` to interact with the live editor.

### 2. Using the Python Library
```python
from src.engine import SidaamuOrthographyEngine

# Initialize the engine
engine = SidaamuOrthographyEngine()
engine.load_lexicon("data/sidaamu_lexicon.json")

# Check a word or full document
text = "Rosu foolisho qinaawinoho. Namba shiqqino."
issues = engine.check_document(text)

for issue in issues:
    print(f"Error: {issue['word']}")
    for sug in issue['suggestions']:
        print(f"  → Suggestion: {sug['replacement']} ({sug['reason']})")
```

---

## 📚 References & Academic Attribution

This project is directly informed by computational linguistics research conducted at Hawassa University:

1. **Wagara, Mekonen Moke.** (2022). *A Context-Based Spell Checker for Sidaamu Afoo.* Master's Thesis, Department of Computer Science, Faculty of Informatics, Hawassa University.
2. **Teferra, Anbessa.** (2000). *A Grammar of Sidaama.* Doctoral Dissertation, Department of Linguistics, The Hebrew University of Jerusalem.
3. **Sidama National Regional State Education Bureau.** *Sidaamu Afoo Rosaanote Maxaafa (Grades 1–12).* Standard Curriculum Reading Materials.

---

## 📄 License
This project is licensed under the **MIT License** — open and freely accessible for educational and linguistic preservation use.
