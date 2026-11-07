path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update GRAMMAR_RULES["ise"].valid to include "dhino", "dhitino"
# (Kawachi 2007 §2.3.2: palatalized feminine middle-voice verbs: r+t -> dh, e.g. afirino [masc] vs afidhino [fem])
old_ise = 'valid: ["tanno", "tino", "tidhanno", "teemmo", "tinote", "tannote", "ggino", "ffino", "ssino", "ttino", "dhdhino", "ddino"],'
new_ise = 'valid: ["tanno", "tino", "tidhanno", "teemmo", "tinote", "tannote", "ggino", "ffino", "ssino", "ttino", "dhdhino", "ddino", "dhino", "dhitino"],'

if old_ise in content:
    content = content.replace(old_ise, new_ise)
    print("Updated GRAMMAR_RULES['ise'] with dhino, dhitino")
else:
    print("Could not find old_ise")

# 2. Add hidhdhitino and hidhdhino to SIDAAMU_DICTIONARY if not already present
old_anchor = '  "hakime", "hakimcho", "hakimoota", "hakimootu", "hakimootaho", "hakimootara",'
new_anchor = '''  "hakime", "hakimcho", "hakimoota", "hakimootu", "hakimootaho", "hakimootara",
  // hidha: "to buy"; hidhdhino = 3sg.masc middle ("he bought for himself"); hidhdhitino = 3pl ("they bought")
  "hidhdhino", "hidhdhitino", "hidhdhanno", "hidhdhe", "hidhdheennano",'''

if old_anchor in content:
    content = content.replace(old_anchor, new_anchor)
    print("Added hidhdhino and hidhdhitino lemmas")
else:
    print("Could not find old_anchor")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Saved web/app.js")
