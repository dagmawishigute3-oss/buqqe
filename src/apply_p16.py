path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add -oota, -ootu to L4_NOM_PLUR (Human associative/plural markers, Kawachi 2007 §4.1.2)
old_l4 = '"aasincho", "aasine", "aasinu", "mooshsho", "mooshshu", "mooshshe"'
new_l4 = '"aasincho", "aasine", "aasinu", "mooshsho", "mooshshu", "mooshshe", "oota", "ootu"'
if old_l4 in content:
    content = content.replace(old_l4, new_l4)
    print("Updated L4_NOM_PLUR with oota, ootu")
else:
    print("Could not find old_l4!")

# 2. Add Passage 16 healthcare lemmas to SIDAAMU_DICTIONARY:
# qorophpho (caution - noun), dhibba, dhibbu, dhibbi (disease), talaashe (vaccine), hakkiime (doctor)
old_anchor = '  "gurmu", "gurma", "gurmunni", "gurmura", "gurmubba", "gurmutenni", "gurmuno"'

new_block = '''  "gurmu", "gurma", "gurmunni", "gurmura", "gurmubba", "gurmutenni", "gurmuno",

  // Passage 16: Public Health, Medical Care & Prevention (Kawachi 2007, Anbessa Teferra 2000)
  // qorophpho: "caution / precaution" (noun); qorophphi = 2sg imperative; qorophphe = 2pl imperative
  "qorophpho", "qorophphi", "qorophphe", "qorophphote", "qorophphora", "qorophphonni",
  // dhibba / dhibbu / dhibbi: "disease / illness" (dhibbu = masc. nom. "the disease")
  "dhibba", "dhibbu", "dhibbi", "dhibbate", "dhibbara", "dhibbanna", "dhibbasi",
  // talaashe: "vaccination / immunization" (health education terminology)
  "talaashe", "talaasho", "talaashenni", "talaashera", "talaashete",
  // hakkiime / hakkiimootu: "physician / medical practitioners" (hakkiimootu = human nom. pl.)
  "hakkiime", "hakkiimcho", "hakkiimoota", "hakkiimootu", "hakkiimootaho", "hakkiimootara"'''

if old_anchor in content:
    content = content.replace(old_anchor, new_block)
    print("Added Passage 16 healthcare lemmas to SIDAAMU_DICTIONARY")
else:
    print("Could not find old_anchor!")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Saved web/app.js")
