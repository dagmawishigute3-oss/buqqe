import json

path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\data\gold_standard_benchmark.json'
with open(path, 'r', encoding='utf-8') as f:
    benchmark = json.load(f)

new_entries = [
  {
    "id": 111,
    "category": "Household, Dairy & Feminine Converb Chain",
    "input": "Ama'ya dikkotenni coommado buuro hidhite daggino.",
    "gold_target": "Ama'ya dikkotenni coommado buuro hidhite daggino.",
    "notes": "Natural Sidaamu expression: 1sg possessive ama'ya + locative dikkotenni + delicious butter (coommado buuro) + converb chain hidhite daggino."
  },
  {
    "id": 112,
    "category": "Temporal Converb Assimilation (coyidhdha) & Emphatic Negation (di'afinonkkanni)",
    "input": "Geerru coyidhdha geeshsha isi halaale di'afinonkkanni.",
    "gold_target": "Geerru coyidhdha geeshsha isi halaale di'afinonkkanni.",
    "notes": "Liquid/coronal assimilation r+t->dhdh in converb coyidhdha (when speaking) + glottal negative prefix di'- with emphatic suffix -nkkanni."
  },
  {
    "id": 113,
    "category": "Possessive Coordination & Foundation Metaphor (xintote)",
    "input": "Afoonke budinkeranna ayimmankera kaajjado xintote.",
    "gold_target": "Afoonke budinkeranna ayimmankera kaajjado xintote.",
    "notes": "1pl possessive clitic -nke on afoonke, budinke, ayimmanke + natural foundation noun xinto with copula -te (kaajjado xintote)."
  },
  {
    "id": 114,
    "category": "Focus Construction & Society Nominal (Keerancho dagooma)",
    "input": "Keerancho dagooma kalaqannohu halaaleho.",
    "gold_target": "Keerancho dagooma kalaqannohu halaaleho.",
    "notes": "Keerancho (peaceful/righteous) + relative subject cleft kalaqannohu with focus marker halaaleho (it is the truth that creates)."
  },
  {
    "id": 115,
    "category": "Education, Relative Participle & Gratitude Verb (galatino)",
    "input": "Rosiisaanchu maxaafa seekkite nabbabbino rosaano galatino.",
    "gold_target": "Rosiisaanchu maxaafa seekkite nabbabbino rosaano galatino.",
    "notes": "Agentive rosiisaanchu + relative perfect participle nabbabbino rosaano + appreciation/gratitude verb galatino."
  },
  {
    "id": 116,
    "category": "Enset Harvesting (hogge ka'e) & Storage Pit (balete giddo)",
    "input": "Ama weese hogge ka'e waasa balete giddo wortino.",
    "gold_target": "Ama weese hogge ka'e waasa balete giddo wortino.",
    "notes": "Specialized Sidaamu enset harvesting verb hogge ka'e (having worked/harvested enset) + storage pit balete giddo + feminine perfective wortino."
  },
  {
    "id": 117,
    "category": "Pastoral Agent (Allaalaanchu) & Watering Hole Converb (haare hari)",
    "input": "Allaalaanchu saada waa agganno gede waayi eela haare hari.",
    "gold_target": "Allaalaanchu saada waa agganno gede waayi eela haare hari.",
    "notes": "Herdsman noun allaalaanchu + watering spring/stream waayi eela + idiomatic herd-driving converb haare hari."
  },
  {
    "id": 118,
    "category": "Thermal Quality (iibbado) & Plural Past Negation (dittino)",
    "input": "Sagale iibbado ikkitino daafira ooso dittino.",
    "gold_target": "Sagale iibbado ikkitino daafira ooso dittino.",
    "notes": "Long vowel adjective iibbado (hot/warm) + causal subordinator daafira + contracted 3pl negative dittino (did not eat)."
  },
  {
    "id": 119,
    "category": "Lake Proper Noun (Hawaasi baariwa) & Purposive Evening Converb (sayisate)",
    "input": "Insa hawarro sayisate Hawaasi baariwa hadhino.",
    "gold_target": "Insa hawarro sayisate Hawaasi baariwa hadhino.",
    "notes": "Purposive infinitive sayisate (to spend/pass evening) + directional locative Hawaasi baariwa (towards Lake Hawassa)."
  },
  {
    "id": 120,
    "category": "Legal Proclamation (fushshanno seera) & Coordinate Verb Concord",
    "input": "Dagoomu geerru fushshanno seera harunsannonna ayirrisanno.",
    "gold_target": "Dagoomu geerru fushshanno seera harunsannonna ayirrisanno.",
    "notes": "Relative clause fushshanno seera (the customary law promulgated) + coordinated 3sg masculine habitual verbs harunsannonna ayirrisanno."
  }
]

existing_ids = {item["id"] for item in benchmark}
for entry in new_entries:
    if entry["id"] not in existing_ids:
        benchmark.append(entry)

with open(path, 'w', encoding='utf-8') as f:
    json.dump(benchmark, f, indent=2, ensure_ascii=False)

print(f"Benchmark updated: now has {len(benchmark)} gold sentences (IDs 1 to {benchmark[-1]['id']})")
