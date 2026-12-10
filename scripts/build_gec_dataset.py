"""
Build Parallel Grammatical Error Correction (GEC) Dataset for Sidaamu Afoo.

Combines:
  1. Clean sentences from data/books_extracted/*_sentences.json (deduplicated,
     strictly filtered to avoid overlap with data/gold_standard_benchmark.json).
  2. Linguistically grounded noise injection (degemination, spurious gemination,
     vowel shortening/lengthening/elongation, glottal drop, digraph slips,
     Kawachi 2007 concord/assimilation mismatches, case swaps, and light typos).
  3. Clean pass-through identity examples (~20%) so the seq2seq model learns
     not to alter grammatical Sidaamu text.
  4. Short 2-4 word Kawachi dialogue & vocative/pronoun concord pairs (~3,000)
     to complement long book prose for everyday chat/greeting checks.

Outputs (local, gitignored to respect book copyrights):
  - data/sidaamu_gec_train.jsonl
  - data/sidaamu_gec_val.jsonl
"""

import glob
import json
import os
import random
import re
import sys

if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
EXTRACTED_GLOB = os.path.join(ROOT_DIR, "data", "books_extracted", "*_sentences.json")
BENCHMARK_PATH = os.path.join(ROOT_DIR, "data", "gold_standard_benchmark.json")
TRAIN_OUT_PATH = os.path.join(ROOT_DIR, "data", "sidaamu_gec_train.jsonl")
VAL_OUT_PATH = os.path.join(ROOT_DIR, "data", "sidaamu_gec_val.jsonl")

SEED = 42
PREFIX = "gec sidaamu: "

# Consonant digraphs and singles in Sidaamu Qubee
DIGRAPHS = ("sh", "ch", "ph", "dh", "zh", "ts", "ny")
CONSONANTS = "bcdfghjklmnpqrstvwxyz"
VOWELS = "aeiou"

# Morphological / agreement swaps grounded in Kawachi (2007)
CONCORD_PATTERNS = [
    (re.compile(r"\btanno\b"), "anno"),
    (re.compile(r"\banno\b"), "tanno"),
    (re.compile(r"\btino\b"), "ino"),
    (re.compile(r"\bino\b"), "tino"),
    (re.compile(r"(?<=[a-z'])(tanno)\b"), "anno"),
    (re.compile(r"(?<=[a-z'])(tino)\b"), "ino"),
    (re.compile(r"(?<=[a-z'])(nummo)\b"), "ummo"),
    (re.compile(r"(?<=[a-z'])(neemmo)\b"), "eemmo"),
    (re.compile(r"(?<=[a-z'])(tinonni)\b"), "tino"),
    (re.compile(r"(?<=[a-z'])(tinanni)\b"), "tanno"),
    (re.compile(r"(?<=[a-z'])(dhino)\b"), "tino"),
    (re.compile(r"(?<=[a-z'])(dhanno)\b"), "tanno"),
]

# Morphophonemic & assimilation reversals (correct -> unassimilated/wrong)
ASSIMILATION_REVERSALS = [
    ("ddi", "rti"),
    ("ddo", "rto"),
    ("dda", "rta"),
    ("shsh", "shs"),
    ("phph", "php"),
    ("chch", "chc"),
    ("nsh", "shn"),
    ("nni\b", "ni"),
    ("nke\b", "nkee"),
]

# Short-dialogue Kawachi (2007) generator for greetings & 1sg/2sg/2pl/3pl concord
DIALOGUE_VERBS = [
    ("har", "go"),
    ("dag", "come"),
    ("it", "eat"),
    ("hos", "spend day"),
    ("gal", "spend night"),
    ("ros", "learn"),
    ("hool", "prohibit"),
    ("borreess", "write"),
    ("macciishsh", "listen"),
    ("mar", "walk"),
    ("ass", "do"),
    ("heedh", "live"),
    ("nabbab", "read"),
    ("looss", "work"),
    ("keeshsh", "stay"),
    ("coyidh", "speak"),
    ("fushsh", "bring out"),
    ("afidh", "find"),
    ("galat", "thank"),
    ("kaajjishsh", "strengthen"),
]

DIALOGUE_SUBJECTS = {
    "1sg": ("Ani", {"past": "ummo", "nonpast": "eemmo"}),
    "2sg_m": ("Ati", {"past": "itto", "nonpast": "atto"}),
    "2sg_f": ("Tee", {"past": "ittoo", "nonpast": "tatto"}),
    "3sg_m": ("Isi", {"past": "ino", "nonpast": "anno"}),
    "3sg_f": ("Ise", {"past": "tino", "nonpast": "tanno"}),
    "1pl": ("Ninke", {"past": "nummo", "nonpast": "neemmo"}),
    "2pl": ("Ki'ne", {"past": "tinonni", "nonpast": "tinanni"}),
    "3pl": ("Ooso", {"past": "tino", "nonpast": "tanno"}),
}

DIALOGUE_ADVERBS = [
    "",
    "keerunni",
    "dancha garinni",
    "soodo",
    "hawaro",
    "hiikka",
    "mama",
    "techo",
    "boro",
    "muli yannara",
]


def normalize_key(text: str) -> str:
    return re.sub(r"\s+", " ", text.strip().lower()).rstrip("?.!,:;")


def load_benchmark_exclusion_set() -> set[str]:
    if not os.path.exists(BENCHMARK_PATH):
        return set()
    with open(BENCHMARK_PATH, encoding="utf-8") as f:
        items = json.load(f)
    excluded = set()
    for item in items:
        for field in ("gold_target", "input_noisy", "input"):
            val = item.get(field, "").strip()
            if val:
                excluded.add(normalize_key(val))
    return excluded


def load_clean_corpus(excluded: set[str]) -> list[str]:
    seen = set()
    sentences = []
    for path in sorted(glob.glob(EXTRACTED_GLOB)):
        with open(path, encoding="utf-8") as f:
            rows = json.load(f)
        for row in rows:
            s = row.get("sentence", "") if isinstance(row, dict) else str(row)
            s = re.sub(r"\s+", " ", s).strip()
            if not s or len(s.encode("utf-8")) > 350:
                continue
            key = normalize_key(s)
            if key in excluded or key in seen:
                continue
            seen.add(key)
            sentences.append(s)
    return sentences


def apply_kawachi_assimilation(stem: str, suffix: str) -> str:
    if stem.endswith("r") and suffix.startswith("t"):
        return stem[:-1] + "dd" + suffix[1:]
    if stem.endswith("g") and suffix.startswith("t"):
        return stem[:-1] + "gg" + suffix[1:]
    if stem.endswith("l") and suffix.startswith("t"):
        return stem[:-1] + "ll" + suffix[1:]
    if stem.endswith("dh") and suffix.startswith("t"):
        return stem + "i" + suffix[1:]
    if stem.endswith("ss") and suffix.startswith("n"):
        return stem[:-2] + "ns" + suffix[1:]
    if stem.endswith("shsh") and suffix.startswith("n"):
        return stem[:-4] + "nsh" + suffix[1:]
    return stem + suffix


def corrupt_degeminate(word: str, rng: random.Random) -> str | None:
    # Geminated digraphs first (shsh->sh, chch->ch, phph->ph, dhdh->dh)
    for dg in ("sh", "ch", "ph", "dh"):
        if dg + dg in word:
            return word.replace(dg + dg, dg, 1)
    matches = list(re.finditer(r"([bcdfghjklmnpqrstvwxyz])\1", word))
    if matches:
        m = rng.choice(matches)
        return word[: m.start()] + m.group(1) + word[m.end() :]
    return None


def corrupt_spurious_geminate(word: str, rng: random.Random) -> str | None:
    # Double a word-medial single consonant between vowels
    matches = list(
        re.finditer(r"(?<=[aeiou])([bdfgklmnprstz])(?=[aeiou])", word)
    )
    if matches:
        m = rng.choice(matches)
        return word[: m.start()] + m.group(1) * 2 + word[m.end() :]
    return None


def corrupt_vowel_length(word: str, rng: random.Random) -> str | None:
    long_m = list(re.finditer(r"([aeiou])\1", word))
    if long_m and rng.random() < 0.65:
        m = rng.choice(long_m)
        return word[: m.start()] + m.group(1) + word[m.end() :]
    short_m = list(re.finditer(r"(?<![aeiou])([aeiou])(?![aeiou])", word))
    if short_m:
        m = rng.choice(short_m)
        return word[: m.start()] + m.group(1) * 2 + word[m.end() :]
    return None


def corrupt_elongation(word: str, rng: random.Random) -> str | None:
    if len(word) < 4 or not word[-1].isalpha():
        return None
    rep = rng.randint(3, 6)
    return word + (word[-1] * rep)


def corrupt_glottal(word: str, rng: random.Random) -> str | None:
    if "'" in word:
        if rng.random() < 0.8:
            return word.replace("'", "", 1)
        return word.replace("'", "’", 1)
    # Occasionally drop digraph 'h' (sh->s, dh->d, ph->p, ch->c)
    for dg in ("dh", "ph", "sh", "ch"):
        if dg in word:
            return word.replace(dg, dg[0], 1)
    return None


def corrupt_typo(word: str, rng: random.Random) -> str | None:
    if len(word) < 5 or not word.isalpha():
        return None
    idx = rng.randint(1, len(word) - 3)
    op = rng.choice(("swap", "drop"))
    if op == "swap" and word[idx] != word[idx + 1]:
        return word[:idx] + word[idx + 1] + word[idx] + word[idx + 2 :]
    if op == "drop":
        return word[:idx] + word[idx + 1 :]
    return None


def corrupt_sentence(clean: str, rng: random.Random) -> tuple[str, str]:
    """Return (noisy_sentence, error_tag)."""
    tokens = clean.split(" ")
    word_indices = [
        i
        for i, t in enumerate(tokens)
        if re.search(r"[A-Za-z']", t) and len(re.sub(r"[^A-Za-z']", "", t)) >= 4
    ]
    if not word_indices:
        return clean, "identity"

    applied_tags = []
    num_edits = 1 if rng.random() < 0.62 else 2

    working = list(tokens)
    for _ in range(num_edits):
        mode = rng.choices(
            [
                "degeminate",
                "vowel_len",
                "glottal_digraph",
                "spurious_gem",
                "concord_assim",
                "elongation",
                "typo",
            ],
            weights=[0.28, 0.22, 0.16, 0.12, 0.12, 0.05, 0.05],
            k=1,
        )[0]

        if mode == "concord_assim":
            joined = " ".join(working)
            mutated = None
            for pat, rep in rng.sample(CONCORD_PATTERNS, len(CONCORD_PATTERNS)):
                if pat.search(joined):
                    mutated = pat.sub(rep, joined, count=1)
                    break
            if mutated is None:
                for src, dst in ASSIMILATION_REVERSALS:
                    m = re.search(src, joined)
                    if m:
                        mutated = joined[: m.start()] + dst + joined[m.end() :]
                        break
            if mutated and mutated != joined:
                working = mutated.split(" ")
                applied_tags.append("concord_assim")
                continue
            mode = "degeminate"

        idx = rng.choice(word_indices)
        tok = working[idx]
        m = re.match(r"^([^A-Za-z']*)([A-Za-z']+)([^A-Za-z']*)$", tok)
        if not m:
            continue
        lead, core, trail = m.groups()
        lower_core = core.lower()

        new_core = None
        if mode == "degeminate":
            new_core = corrupt_degeminate(lower_core, rng)
        elif mode == "spurious_gem":
            new_core = corrupt_spurious_geminate(lower_core, rng)
        elif mode == "vowel_len":
            new_core = corrupt_vowel_length(lower_core, rng)
        elif mode == "glottal_digraph":
            new_core = corrupt_glottal(lower_core, rng)
        elif mode == "elongation":
            new_core = corrupt_elongation(lower_core, rng)
        elif mode == "typo":
            new_core = corrupt_typo(lower_core, rng)

        if not new_core or new_core == lower_core:
            # Fallback to vowel or degemination across any token
            new_core = (
                corrupt_degeminate(lower_core, rng)
                or corrupt_vowel_length(lower_core, rng)
                or corrupt_spurious_geminate(lower_core, rng)
            )
            if not new_core or new_core == lower_core:
                continue

        if core[:1].isupper() and core[1:].islower():
            new_core = new_core[:1].upper() + new_core[1:]
        elif core.isupper():
            new_core = new_core.upper()

        working[idx] = lead + new_core + trail
        applied_tags.append(mode)

    noisy = " ".join(working)
    # Realistic lowercase / missing punctuation on occasional short inputs
    if len(working) <= 8 and rng.random() < 0.25:
        if noisy[:1].isupper():
            noisy = noisy[:1].lower() + noisy[1:]
        noisy = noisy.rstrip(".")

    if not applied_tags or noisy == clean:
        return clean, "identity"
    return noisy, "+".join(applied_tags)


def generate_kawachi_dialogue_pairs(count: int, rng: random.Random) -> list[dict]:
    pairs = []
    subj_keys = list(DIALOGUE_SUBJECTS.keys())
    for _ in range(count):
        subj_key = rng.choice(subj_keys)
        subj, paradigms = DIALOGUE_SUBJECTS[subj_key]
        verb_root, _ = rng.choice(DIALOGUE_VERBS)
        tense = rng.choice(["past", "nonpast"])
        verb_form = apply_kawachi_assimilation(verb_root, paradigms[tense])
        adv = rng.choice(DIALOGUE_ADVERBS)
        punct = "?" if adv in ("hiikka", "mama") else "."
        clean = f"{subj} {adv} {verb_form}".strip() if adv else f"{subj} {verb_form}"
        clean = re.sub(r"\s+", " ", clean) + punct

        if rng.random() < 0.18:
            pairs.append({"input_text": clean, "target_text": clean, "error_type": "kawachi_identity"})
            continue

        # Inject either a specific Kawachi concord error or orthographic noise
        if rng.random() < 0.45:
            wrong_key = rng.choice([k for k in subj_keys if k != subj_key])
            wrong_verb = apply_kawachi_assimilation(verb_root, DIALOGUE_SUBJECTS[wrong_key][1][tense])
            noisy = f"{subj} {adv} {wrong_verb}".strip() if adv else f"{subj} {wrong_verb}"
            noisy = re.sub(r"\s+", " ", noisy) + (punct if rng.random() < 0.6 else "")
            if rng.random() < 0.4:
                noisy = noisy[:1].lower() + noisy[1:]
            pairs.append({"input_text": noisy, "target_text": clean, "error_type": "kawachi_concord"})
        else:
            noisy, tag = corrupt_sentence(clean, rng)
            pairs.append({"input_text": noisy, "target_text": clean, "error_type": f"kawachi_{tag}"})
    return pairs


def write_jsonl(path: str, rows: list[dict]) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        for row in rows:
            f.write(json.dumps(row, ensure_ascii=False) + "\n")


def main() -> None:
    rng = random.Random(SEED)
    excluded = load_benchmark_exclusion_set()
    sentences = load_clean_corpus(excluded)
    rng.shuffle(sentences)

    split_idx = int(len(sentences) * 0.92)
    train_sents = sentences[:split_idx]
    val_sents = sentences[split_idx:]

    train_rows: list[dict] = []
    for s in train_sents:
        # 1 clean identity (~55% of sentences) + 2-3 distinct noisy corruptions
        if rng.random() < 0.55:
            train_rows.append({"input_text": s, "target_text": s, "error_type": "identity"})
        seen_noisy = {s}
        for _ in range(3):
            noisy, tag = corrupt_sentence(s, rng)
            if noisy not in seen_noisy:
                seen_noisy.add(noisy)
                train_rows.append({"input_text": noisy, "target_text": s, "error_type": tag})

    # Add short Kawachi dialogue pairs to train only
    train_rows.extend(generate_kawachi_dialogue_pairs(3000, rng))
    rng.shuffle(train_rows)

    val_rows: list[dict] = []
    for s in val_sents:
        if rng.random() < 0.20:
            val_rows.append({"input_text": s, "target_text": s, "error_type": "identity"})
        else:
            noisy, tag = corrupt_sentence(s, rng)
            val_rows.append({"input_text": noisy, "target_text": s, "error_type": tag})

    write_jsonl(TRAIN_OUT_PATH, train_rows)
    write_jsonl(VAL_OUT_PATH, val_rows)

    train_mb = os.path.getsize(TRAIN_OUT_PATH) / (1024 * 1024)
    val_mb = os.path.getsize(VAL_OUT_PATH) / (1024 * 1024)
    print(f"Excluded benchmark normalized keys: {len(excluded)}")
    print(f"Unique clean corpus sentences: {len(sentences):,} (train sents: {len(train_sents):,}, val sents: {len(val_sents):,})")
    print(f"Generated train pairs: {len(train_rows):,} -> {TRAIN_OUT_PATH} ({train_mb:.2f} MB)")
    print(f"Generated val pairs:   {len(val_rows):,} -> {VAL_OUT_PATH} ({val_mb:.2f} MB)")


if __name__ == "__main__":
    main()
