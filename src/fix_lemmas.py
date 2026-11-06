path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old = '  // bayriidi: "upper" (as in upper house/chamber; e.g. Bayriidi Seeri = Upper Council)\n  "bayriidi", "bayriidite", "bayriiditenni", "bayriidira"'

new_block = (
    '  // bayriidi: "upper" (as in upper house/chamber; e.g. Bayriidi Seeri = Upper Council)\n'
    '  "bayriidi", "bayriidite", "bayriiditenni", "bayriidira",\n'
    '\n'
    '  // Passage 10: Constitutional/political lemmas (Kawachi 2007, Anbessa Teferra 2000)\n'
    '  // ruukka: "rare/tight/difficult/repressed" (ruukkiteenna = being tight/difficult + -enna conj.)\n'
    '  "ruukka", "ruukkite", "ruukkiteenna", "ruukkitanno", "ruukkino", "ruukkitino",\n'
    '  // buxi/buxima: "to poverty/suppress" (buximate = converb form)\n'
    '  "buxi", "buxima", "buximate", "buximanno", "buximino", "buximatenna",\n'
    '  // sakaali: "obstacle/hindrance" (sakaalinni = from/through obstacle, ablative)\n'
    '  "sakaali", "sakaalinni", "sakaaliho", "sakaalira", "sakaalite",\n'
    '  // sanaaga: "to gather/assemble/congregate" (sanaagamme = 1pl "we gathered")\n'
    '  "sanaaga", "sanaagamme", "sanaagano", "sanaagitino", "sanaagitanno",\n'
    '  // doorsho/doorshi: "choice/option" (doorshu = masc. nominative)\n'
    '  "doorsho", "doorshi", "doorshu", "doorshora", "doorshote", "doorshubba",\n'
    '  // bocu/boci: "a portion / the portion"\n'
    '  "bocu", "boci", "bocura", "bocute", "bocunni", "bocuubba",\n'
    '  // sani: "that/those" (near-distal demonstrative, Kawachi 2007 §4.1.3)\n'
    '  "sani", "sane", "sano",\n'
    '  // tantana: political term "to be structured/formed as" (e.g. regional state from zone)\n'
    '  // tantanamme = 1pl "we (collectively) formed/structured as"; apostrophe elided in this form\n'
    '  "tantana", "tantanamme", "tantanano", "tantanitino", "tantanitanno",\n'
    '  // jajja/jajjo: "strength/vigor" (jajju = masc. nominative "the strength")\n'
    '  "jajja", "jajjo", "jajju", "jajjora", "jajjote", "jajjonni",\n'
    '  // rippaabilike: "Republic" (loanword; Itophiyu Federaalete Dimokiraasete Rippaabilike)\n'
    '  "rippaabilike", "rippabilike", "rippaabilikete", "rippaabiliketenni"'
)

if old in content:
    content = content.replace(old, new_block)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('SUCCESS: Passage 10 lemmas added')
else:
    print('ERROR: anchor not found')
    idx = content.find('bayriidi: "upper"')
    print(repr(content[idx:idx+120]))
