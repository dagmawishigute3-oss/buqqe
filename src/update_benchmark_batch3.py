import json

path = "data/gold_standard_benchmark.json"
with open(path, "r", encoding="utf-8") as f:
    bench = json.load(f)

batch3 = [
  {
    "id": 21,
    "category": "Masculine Predicative Copula",
    "input_noisy": "Isi dancha manchoho.",
    "gold_target": "Isi dancha manchooti.",
    "linguistic_phenomenon": "Predicative copula enclitic '-ooti' with compensatory vowel lengthening (manchooti)"
  },
  {
    "id": 22,
    "category": "Feminine Predicative Copula",
    "input_noisy": "Ise dancha manchote.",
    "gold_target": "Ise dancha manchooti.",
    "linguistic_phenomenon": "Predicative identity copula 'manchooti' (she is a good person)"
  },
  {
    "id": 23,
    "category": "Agentive Nominalizer & Copular Verb",
    "input_noisy": "Anbessa rosiisaancho ikkino.",
    "gold_target": "Anbessa rosiisaancho ikkino.",
    "linguistic_phenomenon": "Agentive nominalizer '-aancho' (teacher) + 3m.sg perfective 'ikkino' (already clean)"
  },
  {
    "id": 24,
    "category": "Instrumental Concord & Sibilant Assimilation",
    "input_noisy": "Rosaano roso dancha garinni rositino.",
    "gold_target": "Rosaano roso danchu garinni rossino.",
    "linguistic_phenomenon": "Nominative agreement on modifier 'danchu garinni' + s + t -> ss sibilant assimilation in 'rossino'"
  },
  {
    "id": 25,
    "category": "Converb Chaining & Glottal Cultural Lexeme",
    "input_noisy": "Isi bunanna shahe ageenna koo'ya dae maranno.",
    "gold_target": "Isi bunanna sha'e aganni daanni haranno.",
    "linguistic_phenomenon": "Cultural noun 'sha'e' (tea) + progressive converb chain 'aganni daanni' + 3m.sg imperfective 'haranno'"
  },
  {
    "id": 26,
    "category": "Indefinite Feminine Subject & Motion Verb",
    "input_noisy": "Mitte beetto soodo minera daggino.",
    "gold_target": "Mitte beetto soodo minera daggino.",
    "linguistic_phenomenon": "Feminine numeral 'mitte' + feminine subject 'beetto' + velar assimilation g + t -> gg in 'daggino' (already clean)"
  },
  {
    "id": 27,
    "category": "Nominative Kinship Possessive & Abstract Case",
    "input_noisy": "Anna'ya looso wolaphotenni loosino.",
    "gold_target": "Anni'ya looso wolaphotenni loosino.",
    "linguistic_phenomenon": "Nominative kinship vowel shift anna -> anni'ya (my father) + feminine ablative 'wolaphotenni'"
  },
  {
    "id": 28,
    "category": "Direct Dative Case Marking",
    "input_noisy": "Koo beetto'ya, maxaafa rosiisaanchohora uyi.",
    "gold_target": "Koo beetto'ya, maxaafa rosiisaanchoho uyi.",
    "linguistic_phenomenon": "Dative masculine case marker '-ho' on agentive nominal 'rosiisaanchoho' (to the teacher)"
  },
  {
    "id": 29,
    "category": "Plural Diminutive & Progressive Auxiliary",
    "input_noisy": "Battenye ooso bayichote karsitanno.",
    "gold_target": "Battinye oosso ko bayiichcho godo'litayi no.",
    "linguistic_phenomenon": "Plural noun 'oosso' + proximal locative 'ko bayiichcho' + progressive converb with auxiliary 'godo'litayi no'"
  }
]

bench.extend(batch3)

with open(path, "w", encoding="utf-8") as f:
    json.dump(bench, f, indent=2, ensure_ascii=False)

print(f"Benchmark updated to {len(bench)} items!")
