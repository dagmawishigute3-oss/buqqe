path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add dhdh assimilation check in Layer 5 (Kawachi 2007 §2.3.2: r+t -> dhdh, e.g. afir- + -tino -> afidhdhino; hidh- + -tino -> hidhdhitino / hidhdhino)
old_dd = '''        if (stem.endsWith("dd")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "r" + tv)) return true;
        }'''

new_dd = '''        if (stem.endsWith("dd")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "r" + tv)) return true;
        }
        // Kawachi §2.3.2: Middle voice liquid & coronal assimilation r+t -> dhdh, dh+t -> dhdh
        // e.g. afir- + -tino -> afidhdhino; hidh- + -tino -> hidhdhino
        if (stem.endsWith("dhdh")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -4) + "r" + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + tv)) return true;
        }'''

if old_dd in content:
    content = content.replace(old_dd, new_dd)
    print("Added dhdh assimilation rule to Layer 5")
else:
    print("Could not find old_dd")

# 2. Add afidhdhino, afidhdhanno, afira, afirino to SIDAAMU_DICTIONARY
old_anchor = '  "hidhdhino", "hidhdhitino", "hidhdhanno", "hidhdhe", "hidhdheennano",'
new_anchor = '''  "hidhdhino", "hidhdhitino", "hidhdhanno", "hidhdhe", "hidhdheennano",
  // afira / afi'ra: middle voice "to receive/get/find for oneself"
  // masculine: afirino; feminine: afidhdhino (r+t -> dhdh gemination confirmed by native speaker)
  "afira", "afirino", "afidhdhino", "afidhdhanno", "afidhdhe", "afidhino",'''

if old_anchor in content:
    content = content.replace(old_anchor, new_anchor)
    print("Added afidhdhino and afirino lemmas")
else:
    print("Could not find old_anchor")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Saved web/app.js")
