import json

path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\data\gold_standard_benchmark.json'
with open(path, 'r', encoding='utf-8') as f:
    benchmark = json.load(f)

for item in benchmark:
    if item["id"] == 105:
        item["input"] = "Ise amase baxillunni hanqaffe maasso afidhdhino."
        item["gold_target"] = "Ise amase baxillunni hanqaffe maasso afidhdhino."
        item["notes"] = "Feminine 3sg subject (ise) takes geminate converb (hanqaffe) and geminated palatalized feminine perfective afidhdhino (Kawachi 2007 §2.3.2 r+t->dhdh, contrasting with masculine afirino)."
        print("Updated entry 105 to afidhdhino")
        break

with open(path, 'w', encoding='utf-8') as f:
    json.dump(benchmark, f, indent=2, ensure_ascii=False)
