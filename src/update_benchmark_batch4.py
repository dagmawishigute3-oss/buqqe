import json

path = "data/gold_standard_benchmark.json"
with open(path, "r", encoding="utf-8") as f:
    bench = json.load(f)

batch4 = [
  {
    "id": 30,
    "category": "Causative Presentation & Cultural Coffee",
    "input_noisy": "Ama'ya soodo buna ushitanno.",
    "gold_target": "Ama'ya soodo buna shiqqishshanno.",
    "linguistic_phenomenon": "Causative transitive verb 'shiqqishshanno' (she serves/presents coffee) with geminate 'shsh'"
  },
  {
    "id": 31,
    "category": "Sequential Converb & 1sg Motion Inflection",
    "input_noisy": "Ani soodo sagale ite rosu mine mareemmo.",
    "gold_target": "Ani soodo sagale ite rosu mine hareemmo.",
    "linguistic_phenomenon": "1sg sequential converb 'ite' (having eaten) + standard motion verb 'hareemmo' (I go)"
  },
  {
    "id": 32,
    "category": "Locative Converb & 3f.sg Transitive Action",
    "input_noisy": "Rodoo'ya mine heedhe maxaafa borreessitanno.",
    "gold_target": "Rodoo'ya mine heedhe maxaafa borreessitanno.",
    "linguistic_phenomenon": "Locative converb 'heedhe' (being at home) + 3f.sg habitual 'borreessitanno' (already clean)"
  },
  {
    "id": 33,
    "category": "Temporal Adverb Gemination & 2m.sg Past",
    "input_noisy": "Koo beetto'ya, hawaro sagale itto?",
    "gold_target": "Koo beetto'ya, hawarro sagale ititto?",
    "linguistic_phenomenon": "Temporal gemination in 'hawarro' (in the evening) + 2m.sg past inflection 'ititto'"
  },
  {
    "id": 34,
    "category": "Kinship Direct Address & 2f.sg Interrogative",
    "input_noisy": "Tee ama'ya, wolu barri dagganno?",
    "gold_target": "Ama'ya, wole barra daatta?",
    "linguistic_phenomenon": "Natural kinship address 'Ama'ya' + temporal accusative 'wole barra' + 2f.sg non-past 'daatta' (will you come?)"
  },
  {
    "id": 35,
    "category": "Genitive Postposition & Sibilant Assimilation",
    "input_noisy": "Ooso giddo mitte beetto danchu garinni rosdhanno.",
    "gold_target": "Oosote giddo mitte beetto danchu garinni rossanno.",
    "linguistic_phenomenon": "Genitive 'oosote giddo' (among children) + sibilant assimilation s + t -> ss in 3f.sg 'rossanno'"
  },
  {
    "id": 36,
    "category": "Conjunction & Modal Auxiliary",
    "input_noisy": "Isi qoleno looso loosa dandaanno.",
    "gold_target": "Isi qoleno looso loosa dandaanno.",
    "linguistic_phenomenon": "Adverbial conjunction 'qoleno' (also) + infinitive modal 'loosa dandaanno' (can work, already clean)"
  },
  {
    "id": 37,
    "category": "Honorific / 2pl Perfect Velar Gemination",
    "input_noisy": "Ki'ne soodo buna agginoonni?",
    "gold_target": "Ki'ne soodo buna agginoonni?",
    "linguistic_phenomenon": "Velar assimilation g + t -> gg in 2pl perfect 'agginoonni' (from aga, to drink, already clean)"
  },
  {
    "id": 38,
    "category": "Collective Subject & 3m.sg Volitional Verb",
    "input_noisy": "Manna baalunku keerunni heera hasidhanno.",
    "gold_target": "Mannu baalunku keerunni heera hasiranno.",
    "linguistic_phenomenon": "Masculine collective nominative 'mannu baalunku' requires 3m.sg verb 'hasiranno' (not feminine hasidhanno)"
  },
  {
    "id": 39,
    "category": "Cultural Lexeme & Sequential Motion Chain",
    "input_noisy": "Isi sagale ite gaba marino.",
    "gold_target": "Isi sagale ite kae dikko harino.",
    "linguistic_phenomenon": "Native market noun 'dikko' + sequential converb 'kae' (having risen) + 3m.sg motion 'harino'"
  },
  {
    "id": 40,
    "category": "1pl Progressive Auxiliary with Glottal Assimilation",
    "input_noisy": "Ninke ga'a Hawaassa marinanni noommo.",
    "gold_target": "Ninke ga'a Hawassa ha'nanni hee'noommo.",
    "linguistic_phenomenon": "Glottal liquid-nasal assimilation r + n -> 'n in progressive 'ha'nanni' and auxiliary 'hee'noommo'"
  }
]

bench.extend(batch4)

with open(path, "w", encoding="utf-8") as f:
    json.dump(bench, f, indent=2, ensure_ascii=False)

print(f"Benchmark updated to {len(bench)} items!")
