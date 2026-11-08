path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. In Prefix Negation, support both "di" and "di'" (Kawachi 2007 §5.5)
old_neg = '''  // Prefix Negation (Kawachi 2007 §5.5: di- + verb, e.g. di-dagino, di-afino)
  if (w.startsWith("di") && w.length >= 5) {
    const affirmative = w.slice(2);
    if (SIDAAMU_DICTIONARY.has(affirmative) || isValidAgglutinativeWord(affirmative, _depth + 1)) return true;
  }'''

new_neg = '''  // Prefix Negation (Kawachi 2007 §5.5: di- / di'- + verb, e.g. di-dagino, di-afino, di'-afino)
  if ((w.startsWith("di") || w.startsWith("di'")) && w.length >= 5) {
    const affirmative = w.startsWith("di'") ? w.slice(3) : w.slice(2);
    if (SIDAAMU_DICTIONARY.has(affirmative) || isValidAgglutinativeWord(affirmative, _depth + 1)) return true;
  }'''

if old_neg in content:
    content = content.replace(old_neg, new_neg)
    print("Updated prefix negation for di'")
else:
    print("Could not find old_neg")

# 2. Add -nkkanni / -nkanni to L2_CASE_CONVERB
old_l2_end = '"nshe", "kkinni", "nkinni"'
new_l2_end = '"nshe", "kkinni", "nkinni", "nkkanni", "nkanni"'
if old_l2_end in content:
    content = content.replace(old_l2_end, new_l2_end)
    print("Added nkkanni, nkanni to L2_CASE_CONVERB")
else:
    print("Could not find old_l2_end")

# 3. Add lemmas:
# coyi'ra / coyidhdha (to speak)
# xinto / xintote (foundation)
# keeraancho / keerancho (peaceful person/entity)
# allaala / allaalaancho / allaalaanchu (herdsman/shepherd)
old_anchor = '  "afira", "afirino", "afidhdhino", "afidhdhanno", "afidhdhe", "afidhino",'

new_block = '''  "afira", "afirino", "afidhdhino", "afidhdhanno", "afidhdhe", "afidhino",
  // coyi'ra / coye: "to speak / say / talk"
  // coyidhdha = temporal converb "when speaking / as they spoke" (r+t -> dhdh)
  "coyi'ra", "coyi'ranno", "coyidhdha", "coyidhe", "coyidhdhe", "coyishi", "coyishiisha",
  // xinto: "foundation / base / cornerstone" (kaajjado xintote = strong foundation)
  "xinto", "xintote", "xintora", "xintonni", "xintonna", "xintu",
  // keeraancho / keerancho: "peaceful / righteous" (keeraancho dagooma = peaceful society)
  "keeraancho", "keerancho", "keeraanchu", "keeranchu", "keeraano", "keeraanote",
  // allaala: "to herd / tend livestock"; allaalaancho / allaalaanchu = shepherd/herdsman
  "allaala", "allaalanno", "allaalino", "allaalaancho", "allaalaanchu", "allaalaanotera",'''

if old_anchor in content:
    content = content.replace(old_anchor, new_block)
    print("Added coyi'ra, xinto, keeraancho, allaalaancho lemmas")
else:
    print("Could not find old_anchor")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Saved web/app.js")
