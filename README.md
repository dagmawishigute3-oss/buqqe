# Afii-Grammarly: Production Orthography & Grammar Concord Assistant for Sidaamu Afoo
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](https://opensource.org/licenses/MIT)
[![Language: Sidaamu Afoo](https://img.shields.io/badge/Language-Sidaamu%20Afoo%20(sid)-blue.svg)](#)
[![Lexicon: 119,345 Forms](https://img.shields.io/badge/Lexicon-119%2C345%20Verified%20Words-purple.svg)](#linguistic--computational-architecture)
[![Benchmark: Afii--Gold--100](https://img.shields.io/badge/Benchmark-Afii--Gold--100%20(100%25%20Clean)-brightgreen.svg)](#-the-afii-gold-100-benchmark)
[![Platform: Client--Side Web & Python](https://img.shields.io/badge/Platform-Web%20(Sub--2ms)%20%7C%20Colab%20Seq2Seq-orange.svg)](#)

> **Afii-Grammarly** is the first production-grade, open-source orthography and grammatical concord assistant engineered specifically for **Sidaamu Afoo** (a Highland East Cushitic language spoken by over 4 million people in southern Ethiopia).

---

## 🌟 Overview & Motivation

Since 1993, Sidaamu Afoo has been written in a standardized modified Latin orthography. It serves as the official working language of the Sidama National Regional State and the primary medium of education. Despite its widespread usage, mainstream platforms (Microsoft Word, Google Docs, Apple iOS, Android) provide **zero native orthographic support**: every typed Sidaamu word is flagged with an error squiggly line or mangled by autocorrect.

While theoretical research on Sidaama morphology was conducted at **Hawassa University** (*Mekonen Moke Wagara, 2022*) and international universities (*Kazuhiro Kawachi, 2007 SUNY Buffalo*; *Dr. Anbessa Teferra, 2000/2020*), these findings remained locked inside closed PDF dissertations. 

**Afii-Grammarly** translates these academic principles into a zero-latency, production-ready web application and introduces **Afii-Gold-100**, the first public diagnostic gold standard benchmark for Sidaamu Afoo computational linguistics.

---

## 🧠 Linguistic & Computational Architecture

```
                                  Incoming Text Stream
                                           │
                                           ▼
                        ┌─────────────────────────────────────┐
                        │ Tokenizer & Glottal Normalizer      │
                        │ (Handles ASCII ', smart quotes ’, “)│
                        └──────────────────┬──────────────────┘
                                           │
                        ┌──────────────────┴──────────────────┐
                        ▼                                     ▼
           [ Orthography & Morphology ]           [ Syntactic Concord Engine ]
           • 119,345 In-Memory Lexicon Set        • 1st / 2nd Person Concord
           • 5-Layer Recursive Cushitic Engine      (ani -> -emmo, ati -> -atto)
           • Prefix Negation (di-)                • Kramer & Teferra (2020)
           • Digraph Gemination (shsh / c / ph)     Plural Gender Switch Agreement
           • Weighted Phonemic Edit-Distance        (manna, ooso -> fem agreement)
           • Length-Pruned DP (<2ms latency)      • Vocative Honorific Agreement
                        │                           (tee [fem] vs. koo [masc])
                        └──────────────────┬──────────────────┘
                                           │
                                           ▼
                         Ranked Suggestion Stream & Visualizer
                         • Pure Consonant Gemination (harita -> harritta)
                         • Phonemic Vowel Length (foolisho -> fooliishsho)
                         • Morphophonemic De-assimilation (r+t -> dd, s+t -> ss)
                         • Interactive Tab Autocomplete & Instant Replacement
```

### 1. In-Memory Lexicon (119,345 Forms) & Recursive Agglutination (5M+ Valid States)
Sidaamu Afoo is an agglutinative language where stems take multi-tiered bound morphemes. The engine combines:
* **The Base Lexicon:** 119,345 indexed words derived from Hugging Face speech corpora (`badrex/sidama-speech`, `WaxalNLP`), Yri & Pepper (2019) *Dictionaria: Sidaama Dictionary*, and modern civic/legal registers.
* **5-Layer Recursive Cushitic Deconstructor (`isValidAgglutinativeWord`):**
  * **Prefix Negation:** `di-` (*di-afino*, *di-dagino*)
  * **Quantifier Clitics:** `-nku`, `-nka`, `-nta`, `-nti` (*baalanku*, *mittunka*)
  * **Layer 1 (Possessives & Conjunctions):** `-nna`, `-no`, `-si`, `-se`, `-sa`, `-nsa`, `-nke`, `-'ya`, `-'e`, `-'ne`
  * **Layer 2 (Case Markers & Converbs):** `-unni`, `-nni`, `-tenni`, `-senni`, `-ra`, `-wa`, `-geeshsha`, `-te`, `-ha`, `-ro`, `-iro`, `-amiro`, `-aate`, `-nanni`
  * **Layer 3 (Negative Verb Inflections):** `-inokki`, `-umokki`, `-tinokki`, `-kki`, `-tooti`, `-nnaancho`
  * **Layer 4 (Plurals & Nominalizers):** `-ubba`, `-uwwa`, `-uwa`, `-ooshshe`, `-imma`, `-aancho`, `-aano`, `-aasincho`, `-aasinu`, `-tte`, `-cho`
  * **Layer 5 (Voice & Aspect):** `-amanno`, `-amantanno`, `-siisa`, `-adha`, `-amino`, `-inoonni`

### 2. Phonological Assimilation & De-assimilation
Implements Kawachi (2007 §2.3) morphophonemic alternation rules:
* Coronal Stop & Liquid Assimilation: $r + t \rightarrow dd$ (*har-* + *-tinonni* $\rightarrow$ *hadditinonni*)
* Palatal Sibilant Assimilation: $sh + t \rightarrow shsh$ (*shiqqish-* + *-tanno* $\rightarrow$ *shiqqishshanno*)
* Alveolar Sibilant Assimilation: $s + t \rightarrow ss$ (*ros-* + *-tanno* $\rightarrow$ *rossanno*)
* Velar Stop Assimilation: $g + t \rightarrow gg$ (*dag-* + *-tino* $\rightarrow$ *daggino*)

### 3. Syntactic Concord (Kramer & Anbessa Teferra 2020)
* **Plural Nominal Gender Switch:** In Sidaamu syntax, collective and plural nominal subjects (*manna*, *ooso*, *meento*, nouns ending in *-uwwa*) syntactically trigger **feminine 3sg verb agreement**, rather than masculine agreement. Afii-Grammarly detects and enforces this unique Afroasiatic syntactic concord.
* **Direct Address Vocatives:** Differentiates masculine vocatives (*koo*) requiring masculine 2sg verbal endings (*hositto*) from feminine vocatives (*tee*) requiring feminine 2sg endings (*haratta*, *harittoo*).

---

## 📊 The Afii-Gold-100 Benchmark

Located in [`data/gold_standard_benchmark.json`](data/gold_standard_benchmark.json), **Afii-Gold-100** is the first publicly available, human-in-the-loop verified diagnostic evaluation dataset for Sidaamu Afoo NLP:

* **100 Annotated Sentence Pairs:** Spanning phonotactic violations, gender concord, liquid assimilation, vowel duration errors, and clitic stacking.
* **Linguistic Categorization:** Each error is annotated with an explicit error typology code and academic citation (Kawachi 2007, Anbessa Teferra 2000/2020).
* **Validation Score:** Validated with **100/100 (100% accuracy, zero false alarms)** via [`src/validate_benchmark_batch1.js`](src/validate_benchmark_batch1.js).
* **Planned Expansion:** Roadmap to scale from 100 to 400 sentences (*Afii-Gold-400*).

---

## 📂 Repository Structure

```
afii-grammarly/
│
├── web/                       # Client-side Google Docs/Grammarly-style web app
│   ├── index.html             # Highlighting editor interface with backdrop overlay
│   ├── style.css              # Responsive modern design system
│   ├── app.js                 # 5-Layer Cushitic morphology & concord engine (<2ms)
│   └── lexicon_bundle.js      # 119,345-word indexed lexicon bundle
│
├── data/                      # Gold-standard datasets & lexicons
│   ├── gold_standard_benchmark.json # Afii-Gold-100 diagnostic benchmark
│   └── sidaamu_lexicon.json   # 119,183 words/forms database
│
├── notebooks/                 # Transformer pipelines & data crawlers
│   ├── Train_Sidaamu_Neural_Grammar_Colab.ipynb # Seq2Seq neural fine-tuning (ByT5 / mt5)
│   └── Corpus_Extractor.ipynb # Automated Hugging Face corpus crawler
│
├── src/                       # Test suites & evaluation harnesses
│   ├── validate_benchmark_batch1.js # 100/100 gold benchmark evaluation suite
│   ├── test_suite.js          # 6/6 comprehensive linguistic regression tests
│   ├── test_user_snippet.js   # Interactive passage stress test runner
│   ├── morphology.py          # Python reference implementation of Cushitic morphology
│   └── grammar_rules.py       # Syntactic agreement definitions
│
├── docs/                      # Research background and orthography guides
│   └── ORTHOGRAPHY_RULES.md   # Linguistic guide to Sidaamu Latin script
│
├── LICENSE                    # MIT Open Source License
└── README.md                  # Master documentation
```

---

## 🚀 Quick Start & Usage

### 1. Launching the Web Application Locally
The web application requires **zero npm installs or build steps**. Run it with any standard local HTTP server:

```bash
cd web
python -m http.server 8080
```
Then navigate to `http://localhost:8080` in any web browser.

### 2. Running Automated Benchmark Verification
To execute the automated evaluation over all 100 benchmark pairs:

```bash
node src/validate_benchmark_batch1.js
```

To run the automated linguistic regression suite (UDHR preamble, gender concord, phonotactic checks):

```bash
node src/test_suite.js
```

### 3. Training Neural Models (Google Colab)
Open [`notebooks/Train_Sidaamu_Neural_Grammar_Colab.ipynb`](notebooks/Train_Sidaamu_Neural_Grammar_Colab.ipynb) in Google Colab to fine-tune character-level transformers (`google/byt5-small` or `google/mt5-small`) using synthetic Cushitic noise generation and evaluate against the *Afii-Gold-100* benchmark.

---

## 📚 Academic References & Citations

This project directly operationalizes research from the primary authorities on Sidaamu Afoo:

1. **Kawachi, Kazuhiro.** (2007). *A Grammar of Sidaama (Sidamo), a Cushitic Language of Ethiopia.* Doctoral Dissertation, State University of New York at Buffalo.
2. **Kramer, Ruth, & Teferra, Anbessa.** (2020). *Gender and Number in Sidaama.* In *Afroasiatic Syntax and Semantics*, Oxford University Press.
3. **Anbessa Teferra.** (2000). *A Grammar of Sidaama.* Doctoral Dissertation, The Hebrew University of Jerusalem; and *Sidaama (Sidaamu Afoo)*, LINCOM Languages of the World (2014).
4. **Yri, Kjell Magne, & Pepper, Steve.** (2019). *Dictionaria: Sidaama Dictionary.* Zenodo / Cross-Linguistic Data Formats (CLDF). DOI: [10.5281/zenodo.3338363](https://doi.org/10.5281/zenodo.3338363).
5. **Wagara, Mekonen Moke.** (2022). *A Context-Based Spell Checker for Sidaamu Afoo.* Master's Thesis, Faculty of Informatics, Hawassa University.
6. **Abebe Gebre-Tsadik.** (1985). *An Overview of the Morphological Structure of Sidamo Verbs.* In *The Verb Morphophonemics of Five Highland East Cushitic Languages*, AAP 2, Cologne.
7. **Ribeiro, Marco Tulio, et al.** (2020). *Beyond Accuracy: Behavioral Testing of NLP Models with CheckList.* In *Proceedings of ACL 2020* (Best Paper).

---

## 📄 License
This project is licensed under the **MIT License** — free and open for community, educational, and linguistic preservation use.
