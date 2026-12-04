import json

# 1. Add base lemma "hayikkisa" to SIDAAMU_DICTIONARY in web/app.js
with open('web/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

target = '  // marfe: "injection / vaccine / syringe" (standard medical term in everyday use)\n  "marfe", "marfete", "marfenni", "marfera"\n]);'
target_crlf = target.replace('\n', '\r\n')

replacement_block = (
    '  // marfe: "injection / vaccine / syringe" (standard medical term in everyday use)\n'
    '  "marfe", "marfete", "marfenni", "marfera",\n'
    '  // hayikkisa: "to water livestock / give water to drink" (derives hayikkissanno via s+t->ss)\n'
    '  "hayikkisa"\n'
    ']);'
)

if target_crlf in app_js:
    app_js = app_js.replace(target_crlf, replacement_block.replace('\n', '\r\n'), 1)
elif target in app_js:
    app_js = app_js.replace(target, replacement_block, 1)
else:
    raise RuntimeError("Could not find target block in web/app.js")

with open('web/app.js', 'w', encoding='utf-8') as f:
    f.write(app_js)

# 2. Append Batch 13 (#121-#130) to data/gold_standard_benchmark.json
with open('data/gold_standard_benchmark.json', 'r', encoding='utf-8') as f:
    benchmark = json.load(f)

existing_ids = {item['id'] for item in benchmark}
batch13 = [
  {
    "id": 121,
    "category": "Habitual Gemination (kaajjishshanno) & Civic Administration",
    "input": "Mootimmate loosaasine techcho haaro seera kaajjishshano.",
    "gold_target": "Mootimmate loosaasine techcho haaro seera kaajjishshanno.",
    "notes": "Caught typo kaajjishshano -> kaajjishshanno (geminate -nn- in 3pl/fem habitual -anno after sh+t->shsh)."
  },
  {
    "id": 122,
    "category": "Pedestrian Right-of-Way & Compound Converb (fushshite uyitino)",
    "input": "Rosaano doogote aana noo lekkaasinera wolaphote doogo fushshite uyitino.",
    "gold_target": "Rosaano doogote aana noo lekkaasinera wolaphote doogo fushshite uyitino.",
    "notes": "Plural collective concord on rosaano -> feminine 3sg converb fushshite + finite uyitino; benefactive -ra on lekkaasinera."
  },
  {
    "id": 123,
    "category": "Correlative Negation (ikkikkinni) & Elder Concord (kultino)",
    "input": "Geerru heeshshote lawishsha calla ikkikkinni dagoomaho maasso afidhinota kultino.",
    "gold_target": "Geerru heeshshote lawishsha calla ikkikkinni dagoomaho maasso afidhinota kultino.",
    "notes": "Negative converb ikkikkinni (without being / not only) + relative accusative afidhinota + plural concord kultino."
  },
  {
    "id": 124,
    "category": "Pastoral Causative Assimilation (hayikkissanno) & Iterative Converb",
    "input": "Allaalaasine soodo saa eela haadhdhe hadhdhe waa hayikkissanno.",
    "gold_target": "Allaalaasine soodo saa eela haadhdhe hadhdhe waa hayikkissanno.",
    "notes": "Iterative middle converbs haadhdhe hadhdhe + causative watering verb hayikkis- + -tanno -> hayikkissanno (s+t->ss)."
  },
  {
    "id": 125,
    "category": "Purposive Infinitive (hidhate) & Adjectival Quality (coommado)",
    "input": "Mitte rodoo buuro hidhate dikkote hadhe coommado buuro hidhitino.",
    "gold_target": "Mitte rodoo buuro hidhate dikkote hadhe coommado buuro hidhitino.",
    "notes": "Feminine singular subject mitte rodoo with purposive hidhate, feminine converb hadhe, and finite hidhitino."
  },
  {
    "id": 126,
    "category": "Collective Family Concord (mittimmatenni gamba yite)",
    "input": "Hawaro baala maate mittimmatenni gamba yite sagale itanno.",
    "gold_target": "Hawaro baala maate mittimmatenni gamba yite sagale itanno.",
    "notes": "Collective noun maate (family) taking feminine/collective 3sg converb yite and habitual verb itanno."
  },
  {
    "id": 127,
    "category": "Cultural Festival (Fichee-Chambalaallate) & Passive Prefix Negation (di-ayirrinssanni)",
    "input": "Sidaamu dagara Fichee-Chambalaallate ayyaana kaphphu wolaphonni calla di-ayirrinssanni.",
    "gold_target": "Sidaamu dagara Fichee-Chambalaallate ayyaana kaphphu wolaphonni calla di-ayirrinssanni.",
    "notes": "Prefix negation di- on impersonal/passive habitual ayirrinssanni."
  },
  {
    "id": 128,
    "category": "Demonstrative Feminine (Hattee) & Relative Habitual Clause (loonsanni loosi)",
    "input": "Hattee baatto aana loonsanni loosi dancha guma aannota baalunku afino.",
    "gold_target": "Hattee baatto aana loonsanni loosi dancha guma aannota baalunku afino.",
    "notes": "Feminine oblique demonstrative hattee + impersonal relative loonsanni + complementizer aannota + quantifier baalunku."
  },
  {
    "id": 129,
    "category": "Perception Converb (la'e) & Masculine Experiential Verb (hagiidhino)",
    "input": "Rosaanote guma la'e rosiisaanchu lowo geeshsha hagiidhino.",
    "gold_target": "Rosaanote guma la'e rosiisaanchu lowo geeshsha hagiidhino.",
    "notes": "Genitive rosanote guma + glottal converb la'e + masculine singular teacher rosiisaanchu with hagiidhino."
  },
  {
    "id": 130,
    "category": "Vowel Length & Sibilant Orthography (hasiissannonke) in Language Advocacy",
    "input": "Afoonke baalunku manni baxillunni seekke irkise gashshanno gede loosa hassissannonke.",
    "gold_target": "Afoonke baalunku manni baxillunni seekke irkise gashshanno gede loosa hasiissannonke.",
    "notes": "Caught orthography error hassissannonke -> hasiissannonke (long -ii-, single -s- before causative geminate -ss- + 1pl object -nke)."
  }
]

for item in batch13:
    if item['id'] not in existing_ids:
        benchmark.append(item)

with open('data/gold_standard_benchmark.json', 'w', encoding='utf-8') as f:
    json.dump(benchmark, f, indent=2, ensure_ascii=False)

print(f"Updated web/app.js and benchmark JSON (total items: {len(benchmark)})")
