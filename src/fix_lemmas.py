path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix 1: sanaaga gloss - means "being held firmly (by poverty/obstacles, unable to move forward)"
old1 = '  // sanaaga: "to gather/assemble/congregate" (sanaagamme = 1pl "we gathered")\n  "sanaaga", "sanaagamme", "sanaagano", "sanaagitino", "sanaagitanno",'
new1 = '  // sanaaga: "to be held firmly/gripped" (by poverty or obstacles, unable to move forward)\n  // sanaagamme = 1pl converb "being gripped/held as (we)"\n  "sanaaga", "sanaagamme", "sanaagano", "sanaagitino", "sanaagitanno",'

# Fix 2: doorsho → doorsha (wrong base form; correct base is doorsha/doorshi not doorsho)
old2 = '  // doorsho/doorshi: "choice/option" (doorshu = masc. nominative)\n  "doorsho", "doorshi", "doorshu", "doorshora", "doorshote", "doorshubba",'
new2 = '  // doorsha/doorshi: "choice/option" (doorshu = inflected form; doorsho is INCORRECT)\n  "doorsha", "doorshi", "doorshu", "doorshara", "doorshate", "doorshubba", "doorshanna",'

# Fix 3: sani gloss - meaning uncertain (confirmed valid by native speaker, context: "bocu boci sani aleenni")
old3 = '  // sani: "that/those" (near-distal demonstrative, Kawachi 2007 §4.1.3)\n  "sani", "sane", "sano",'
new3 = '  // sani: confirmed valid by native speaker (context: "bocu boci sani aleenni");\n  // precise meaning distinct from demonstrative; usage = particular/specific portion/item\n  "sani", "sane", "sano",'

# Fix 4: jajja gloss - related to asset, not strength/vigor
old4 = '  // jajja/jajjo: "strength/vigor" (jajju = masc. nominative "the strength")\n  "jajja", "jajjo", "jajju", "jajjora", "jajjote", "jajjonni",'
new4 = '  // jajja/jajjo: asset/property/resource (NOT strength/vigor); jajju = masc. nominative\n  "jajja", "jajjo", "jajju", "jajjora", "jajjote", "jajjonni",'

fixes = [(old1, new1), (old2, new2), (old3, new3), (old4, new4)]
for i, (old, new) in enumerate(fixes, 1):
    if old in content:
        content = content.replace(old, new)
        print(f'Fix {i}: OK')
    else:
        print(f'Fix {i}: NOT FOUND')
        # Find nearby context
        key = old.split('\n')[1][:30]
        idx = content.find(key)
        if idx >= 0:
            print(f'  Context: {repr(content[idx:idx+80])}')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print('Done.')
