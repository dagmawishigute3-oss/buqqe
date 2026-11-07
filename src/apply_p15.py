path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Layer 2 to restore terminal vowel for copula clitics (aati, eeti, ooti, aate, ate)
old_l2_stem = '''      if (SIDAAMU_DICTIONARY.has(stem) || isValidAgglutinativeWord(stem, _depth + 1)) return true;
      // Kawachi §6.2: Passive conditional/aspect (dandaam-iro -> dandaa, loosam-iro -> loosa)'''

new_l2_stem = '''      if (SIDAAMU_DICTIONARY.has(stem) || isValidAgglutinativeWord(stem, _depth + 1)) return true;
      // Copula & converb clitics attach after stem vowel elision (Kawachi 2007 §4.3): handaar-aati -> handaara
      if (c === "aati" || c === "eeti" || c === "ooti" || c === "aate" || c === "ate" || c === "ite") {
        for (const tv of ["a", "o", "e", "i", "u"]) {
          if (SIDAAMU_DICTIONARY.has(stem + tv) || isValidAgglutinativeWord(stem + tv, _depth + 1)) return true;
        }
      }
      // Kawachi §6.2: Passive conditional/aspect (dandaam-iro -> dandaa, loosam-iro -> loosa)'''

if old_l2_stem in content:
    content = content.replace(old_l2_stem, new_l2_stem)
    print("Updated L2 with terminal vowel restoration for copula clitics")
else:
    print("Could not find old_l2_stem")

# 2. Add Passage 15 agricultural & collective labor lemmas:
# handaara, gurmu, gurmunni
old_anchor = '  "songo", "songote", "songora", "songonni", "songonna"'

new_block = '''  "songo", "songote", "songora", "songonni", "songonna",

  // Passage 15: Agriculture & Traditional Cooperative Labor (Kawachi 2007, Anbessa Teferra 2000)
  // handaara: "sector / sphere / domain" (handaaraati = sector + -aati copula)
  "handaara", "handaaru", "handaaraho", "handaarate", "handaaraati", "handaaranna",
  // gurmu: "group / team / cluster" (distinct from gumu = fruit/seed)
  // gurmu gurmunni = in groups / collectively; gurmunni = ablative/instrumental
  "gurmu", "gurma", "gurmunni", "gurmura", "gurmubba", "gurmutenni", "gurmuno"'''

if old_anchor in content:
    content = content.replace(old_anchor, new_block)
    print("Added Passage 15 agricultural lemmas")
else:
    print("Could not find old_anchor")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Saved web/app.js")
