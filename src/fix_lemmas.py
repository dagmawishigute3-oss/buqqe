path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old = '  // rippaabilike: "Republic" (loanword; Itophiyu Federaalete Dimokiraasete Rippaabilike)\n  "rippaabilike", "rippabilike", "rippaabilikete", "rippaabiliketenni"'

new_block = (
    '  // rippaabilike: "Republic" (loanword; Itophiyu Federaalete Dimokiraasete Rippaabilike)\n'
    '  "rippaabilike", "rippabilike", "rippaabilikete", "rippaabiliketenni",\n'
    '\n'
    '  // Passage 11: Constitutional/political lemmas (Kawachi 2007, Anbessa Teferra 2000)\n'
    '  // miico: "oppression" (miicote = oppression + case -te; NOT agreement/treaty)\n'
    '  "miico", "miicote", "miicora", "miiconni", "miiconna", "miicooshshe", "miicootenna",\n'
    '  // akkima/akkimalsha: confirmed valid by native speaker; meaning not fully determined\n'
    '  // akkimalsha likely = akkima (equal/fair) + nominal derivation -lsha\n'
    '  "akkima", "akkimalsha", "akkimalshacho", "akkimalshanno",\n'
    '  // cifa: "to force inside / be pressed in against one\'s will"\n'
    '  // cifamme = 1pl "we being forced inside" (e.g. Sidama inside SNNPR without consent)\n'
    '  "cifa", "cifamme", "cifano", "cifitino", "cifitanno", "cifanno", "cifate", "cifanteenna",\n'
    '  // fuga: "suffocation / to suffocate" (fuganteenna = suffocation + conj. -enna)\n'
    '  // NOTE: fuga means suffocation, NOT emergence/coming-out\n'
    '  "fuga", "fugamme", "fuganteenna", "fuganno", "fugino", "fugatino", "fugate"'
)

if old in content:
    content = content.replace(old, new_block)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('SUCCESS: Passage 11 lemmas added')
else:
    print('ERROR: anchor not found')
    idx = content.find('rippaabilike:')
    print(repr(content[idx:idx+100]))
