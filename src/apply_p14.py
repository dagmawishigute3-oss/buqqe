path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add "aati", "eeti", "ooti" to L2_CASE_CONVERB (Predicative copula markers, Kawachi 2007 §4.3)
old_l2 = '"aate", "ate", "ite",'
new_l2 = '"aate", "ate", "ite", "aati", "eeti", "ooti",'
if old_l2 in content:
    content = content.replace(old_l2, new_l2)
    print("Added aati, eeti, ooti to L2_CASE_CONVERB")
else:
    print("Could not find old_l2")

# 2. Add Passage 14 cultural lemmas:
# ayyaana, ayyaanto, ayyaantu, luwu, burisame, songo, songote
old_anchor = '  "tittirsha", "tittirsho", "tittirshu", "tittirshunni", "tittirshaho", "tittirshate"'

new_block = '''  "tittirsha", "tittirsho", "tittirshu", "tittirshunni", "tittirshaho", "tittirshate",

  // Passage 14: Traditional Culture, Luwa System & Fichee-Chambalaalla (Kawachi 2007, Anbessa Teferra 2000)
  // ayyaanto / ayyaantu: "astrologers / traditional lunar calendar time-keepers" (ayyaantu = nom. pl.)
  "ayyaanto", "ayyaantu", "ayyaantote", "ayyaantora", "ayyaantunni",
  // ayyaana: "holiday / celebration" (ayyaanaati = ayyaana + -aati copula)
  "ayyaana", "ayyaanu", "ayyaanaho", "ayyaanara", "ayyaanate", "ayyaanaati",
  // luwa / luwu: "Luwa traditional age-grade generational governance system" (luwu = masc. nom.)
  "luwu", "luwura", "luwute", "luwunni", "luwunna",
  // burisame: "traditional Fichee ceremonial dish (bulla & butter)" (confirmed with epenthetic -i-)
  "burisame", "burisamate", "burisamera", "burisamenni",
  // songo / songote: "council of elders / traditional assembly"
  "songo", "songote", "songora", "songonni", "songonna"'''

if old_anchor in content:
    content = content.replace(old_anchor, new_block)
    print("Added Passage 14 cultural lemmas")
else:
    print("Could not find old_anchor")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated web/app.js successfully")
