path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add "ntanni" to L5_PASS_VERB
old_l5 = '"yu", "ninoommo", "tinoommo", "noommo"'
new_l5 = '"yu", "ninoommo", "tinoommo", "noommo", "ntanni", "antanni"'
if old_l5 in content:
    content = content.replace(old_l5, new_l5)
    print("Updated L5_PASS_VERB with ntanni, antanni")
else:
    print("Could not find old_l5!")

# 2. Add Passage 12 lemmas to SIDAAMU_DICTIONARY
old_p11 = '  "fuga", "fugamme", "fuganteenna", "fuganno", "fugino", "fugatino", "fugate"'

new_p12 = '''  "fuga", "fugamme", "fuganteenna", "fuganno", "fugino", "fugatino", "fugate",

  // Passage 12: Sidama Flag, Colors, Emblems & Geometry (Kawachi 2007, Anbessa Teferra 2000)
  // gordaamo: "blue" (color on regional flag; gordaamu = masc. nom.; gordaamunna = conj.)
  "gordaamo", "gordaamu", "gordaama", "gordaamaho", "gordaamate", "gordaamunni", "gordaamunna",
  // shaalado / shaaladu: "thin / slender / narrow" (shaaladu = masc. nom. variant)
  "shaalado", "shaaladu", "shaalada", "shaaladote", "shaaladunni",
  // balaxa: "to get ahead of / precede / lead" (balaxate = purposive/infinitive -ate)
  "balaxa", "balaxate", "balaxanno", "balaxino", "balaxinohu", "balaxitino", "balaxxe", "balaxote",
  // heewisa / heewisama: "to compete" (heewisantanni = reciprocal converb "they competing")
  "heewisa", "heewisanno", "heewisama", "heewisamanno", "heewisantanno", "heewisantanni", "heewisamate", "heewisamino",
  // bakkalcho / bakkalchi: "star / morning star (Venus)" (bakkalchi = masc. nom./gen.)
  "bakkalcho", "bakkalchi", "bakkalcha", "bakkalchote", "bakkalchura"'''

if old_p11 in content:
    content = content.replace(old_p11, new_p12)
    print("Added Passage 12 lemmas to SIDAAMU_DICTIONARY")
else:
    print("Could not find old_p11!")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Saved web/app.js")
