import json

path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\data\gold_standard_benchmark.json'
with open(path, 'r', encoding='utf-8') as f:
    benchmark = json.load(f)

new_entries = [
  {
    "id": 101,
    "category": "Agriculture & Soil Preparation (shuqune)",
    "input": "Baatto loosi'ranohu baatto seekke shuqune dancha guma afiri.",
    "gold_target": "Baatto loosi'ranohu baatto seekke shuqune dancha guma afiri.",
    "notes": "Natural Sidaamu idiom for farming: baatto loosi'ranohu + shuqune (soil cultivation/softening) + guma afiri (harvested fruit)."
  },
  {
    "id": 102,
    "category": "Food, Beverage & Coordinate Converb (-nna)",
    "input": "Ooso mine ado aganninna waasa ittanni no.",
    "gold_target": "Ooso mine ado aganninna waasa ittanni no.",
    "notes": "Coordinated imperfective converb chain (aganninna ... ittanni no) with ado (milk) and waasa (enset food)."
  },
  {
    "id": 103,
    "category": "Glottalized Citation Noun (bu'lla) & Feminine Converb (seekkite)",
    "input": "Ise bu'llanna burisame seekkite qixxeessitino.",
    "gold_target": "Ise bu'llanna burisame seekkite qixxeessitino.",
    "notes": "Authentic glottal apostrophe spelling bu'lla (fine enset starch) with Fichee ceremonial dish burisame."
  },
  {
    "id": 104,
    "category": "Masculine Converb Agreement (hanqafe)",
    "input": "Isi rodoosi hagiirrunni hanqafe keere xa'mi.",
    "gold_target": "Isi rodoosi hagiirrunni hanqafe keere xa'mi.",
    "notes": "Masculine 3sg subject (isi) takes single-f converb (hanqafe)."
  },
  {
    "id": 105,
    "category": "Feminine Converb (hanqaffe) & Palatalized Verb Concord (afidhino)",
    "input": "Ise amase baxillunni hanqaffe maasso afidhino.",
    "gold_target": "Ise amase baxillunni hanqaffe maasso afidhino.",
    "notes": "Feminine 3sg subject (ise) takes geminate converb (hanqaffe) and palatalized feminine perfective afidhino (contrasting with masculine afirino; Kawachi 2007 §2.3.2 r+t->dh)."
  },
  {
    "id": 106,
    "category": "Healthcare, Precaution & Definite Agent (Hakimichu)",
    "input": "Hakimichu fayyimmate qoropho assa hasiissannotata kulino.",
    "gold_target": "Hakimichu fayyimmate qoropho assa hasiissannotata kulino.",
    "notes": "Definite agentive singular Hakimichu (the doctor) with qoropho (precaution/caution) and complement clause."
  },
  {
    "id": 107,
    "category": "Predicative Nominal Copula (-ati)",
    "input": "Techo Sidaamu dagara bayriidi ayyaanati.",
    "gold_target": "Techo Sidaamu dagara bayriidi ayyaanati.",
    "notes": "Temporal adverb techo + bayriidi (great/upper) + predicative copula clitic ayyaanati."
  },
  {
    "id": 108,
    "category": "Plural Middle-Voice Perfective (hidhdhitino)",
    "input": "Insa dikko gurmunni hadhe saada hidhdhitino.",
    "gold_target": "Insa dikko gurmunni hadhe saada hidhdhitino.",
    "notes": "3pl subject (insa) + instrumental gurmunni (in a group) + middle voice 3pl verb hidhdhitino (they bought for themselves)."
  },
  {
    "id": 109,
    "category": "Traditional Governance Council (Songote) & Nominative Plural (Geerru)",
    "input": "Geerru haqqichu woro songote aana seera kaajjishe uurrisi.",
    "gold_target": "Geerru haqqichu woro songote aana seera kaajjishe uurrisi.",
    "notes": "Nominative plural geerru (the elders) + assembly locative songote aana + causative legal verb uurrisi."
  },
  {
    "id": 110,
    "category": "Regional Flag Symbolism & Nominative Color Modifier (Gordaamu kuuli)",
    "input": "Baandeeru aana noohu gordaamu kuuli lowo geeshsha biifanno.",
    "gold_target": "Baandeeru aana noohu gordaamu kuuli lowo geeshsha biifanno.",
    "notes": "Masculine nominative modifier gordaamu kuuli (the blue color) on the regional flag."
  }
]

# Avoid duplicate append if already present
existing_ids = {item["id"] for item in benchmark}
for entry in new_entries:
    if entry["id"] not in existing_ids:
        benchmark.append(entry)

with open(path, 'w', encoding='utf-8') as f:
    json.dump(benchmark, f, indent=2, ensure_ascii=False)

print(f"Benchmark updated: now has {len(benchmark)} gold sentences (IDs 1 to {benchmark[-1]['id']})")
