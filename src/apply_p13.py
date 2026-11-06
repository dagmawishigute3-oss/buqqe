path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Passage 13 additions
old_anchor = '  "bakkalcho", "bakkalchi", "bakkalcha", "bakkalchote", "bakkalchura"'

new_block = '''  "bakkalcho", "bakkalchi", "bakkalcha", "bakkalchote", "bakkalchura",

  // Passage 13: Cultural/Constitutional Anthem & Vision Lexicon (Kawachi 2007, Anbessa Teferra 2000)
  // albillicho: "in the future / ahead" (orthography verified with geminate -ll-)
  "albillicho", "albillichonna", "albillichora",
  // ajuuja: "vision" (kaayyonna ajuuja = goal and vision)
  "ajuuja", "ajuujate", "ajuujara", "ajuujanna", "ajuujasi", "ajuujase", "ajuujanke",
  // filiqqisa: "to reflect / radiate" (filiqqissannota = 3sg.fem relative accusative)
  "filiqqisa", "filiqqisanno", "filiqqissanno", "filiqqissannota", "filiqqisate", "filiqqisino", "filiqqisitino",
  // hanqafa: "to embrace / encompass"
  // Note: hanqafe = 1sg/3sg.masc converb ("isi hanqafe"); hanqaffe = 3sg.fem converb (f+t -> ff: "ise/daga hanqaffe")
  "hanqafa", "hanqafe", "hanqaffe", "hanqafate", "hanqafanno", "hanqaffanno", "hanqafino", "hanqaffino",
  // tittirsha: "interpretation / elaboration / detail" (tittirshu, tittirsha, tittirshunni)
  "tittirsha", "tittirsho", "tittirshu", "tittirshunni", "tittirshaho", "tittirshate"'''

if old_anchor in content:
    content = content.replace(old_anchor, new_block)
    print("SUCCESS: Added Passage 13 lemmas to web/app.js")
else:
    print("ERROR: old_anchor not found")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
