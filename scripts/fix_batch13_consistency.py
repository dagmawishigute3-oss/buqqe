import json

with open('data/gold_standard_benchmark.json', 'r', encoding='utf-8') as f:
    benchmark = json.load(f)

updates = {
    123: {
        "input": "Geerru heeshshote lawishsha calla ikkikkinni dagoomaho maasso afidhinota kultino.",
        "gold_target": "Geerru heeshshote lawishsha calla ikkikkinni dagoomaho maasso afidhdhinota kultino.",
        "notes": "Negative converb ikkikkinni + middle voice geminate assimilation r+t->dhdh in afidhdhinota (verified by native speaker) + plural concord kultino."
    },
    125: {
        "input": "Mitte rodoo buuro hidhate dikkote hadhe coommado buuro hidhitino.",
        "gold_target": "Mitte rodoo buuro hidhate dikkote hadhe coommado buuro hidhdhitino.",
        "notes": "Feminine singular subject mitte rodoo with purposive hidhate, feminine converb hadhe, and geminate middle finite hidhdhitino (dh+t->dhdh, verified by native speaker)."
    },
    126: {
        "input": "Hawaro baala maate mittimmatenni gamba yite sagale itanno.",
        "gold_target": "Hawarro baala maate mittimmatenni gamba yite sagale ittanno.",
        "notes": "Geminate adverb Hawarro (evening, -rr-) + collective noun maate taking feminine/collective 3sg converb yite and geminate verb ittanno (t+t->tt, verified by native speaker)."
    }
}

for item in benchmark:
    if item['id'] in updates:
        item.update(updates[item['id']])

with open('data/gold_standard_benchmark.json', 'w', encoding='utf-8') as f:
    json.dump(benchmark, f, indent=2, ensure_ascii=False)

print("Updated IDs 123, 125, 126 in data/gold_standard_benchmark.json")
