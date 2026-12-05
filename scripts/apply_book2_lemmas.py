with open('web/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

# 1. Add verified Book 2 (Regional Council Proceedings) base lemmas & standard variants
target_dict = (
    '  "qajeelsha", "maamara", "maamarra", "koshsha", "cafaqu", "goonbillu",\n'
    '  "toone", "milyone", "miliyoone", "litire"\n'
    ']);'
)
target_dict_crlf = target_dict.replace('\n', '\r\n')

new_dict_block = (
    '  "qajeelsha", "maamara", "maamarra", "koshsha", "cafaqu", "goonbillu",\n'
    '  "toone", "milyone", "miliyoone", "litire",\n'
    '  // Book 2 (Regional Council Proceedings): verified civic, legal & geographic lemmas\n'
    '  "ripoorte", "bajeette", "ayirraddu", "fitihe", "worada", "woradda",\n'
    '  "gatamarsha", "sheemaate", "asifaalte", "baarizaafe", "tayxe", "malga",\n'
    '  "sa\'u", "yitaata"\n'
    ']);'
)

if target_dict_crlf in app_js:
    app_js = app_js.replace(target_dict_crlf, new_dict_block.replace('\n', '\r\n'), 1)
elif target_dict in app_js:
    app_js = app_js.replace(target_dict, new_dict_block, 1)
else:
    raise RuntimeError("Could not find dictionary end block in web/app.js")

# 2. Add clause-linking clitic "-na" to L1_CONJ
old_l1 = 'const L1_CONJ = ["nna", "no", "hono",'
new_l1 = 'const L1_CONJ = ["nna", "na", "no", "hono",'
assert old_l1 in app_js, "Could not find L1_CONJ"
app_js = app_js.replace(old_l1, new_l1, 1)

# 3. Add Kawachi §2.3.2 velar & coronal 1pl nasal metathesis/assimilation (g+n->ng, d+n->nd) in Layer 5
#    e.g., massag- + -n-anni -> massanganni; gud- + -n-e -> gunde
old_nsh = (
    '          if (stem.endsWith("nsh")) {\n'
    '            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -3) + "sh" + tv)) return true;\n'
    '          }\n'
    '        }'
)
old_nsh_crlf = old_nsh.replace('\n', '\r\n')

new_nsh = (
    '          if (stem.endsWith("nsh")) {\n'
    '            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -3) + "sh" + tv)) return true;\n'
    '          }\n'
    '        }\n'
    '        // Kawachi §2.3.2: 1pl nasal metathesis g+n->ng (massag+n+anni->massanganni) and d+n->nd (gud+n+e->gunde)\n'
    '        if (c === "anni" || c === "oommo" || c === "oonni" || c === "eemmo" || c === "e" || c === "ummo") {\n'
    '          if (stem.endsWith("ng")) {\n'
    '            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "g" + tv)) return true;\n'
    '          }\n'
    '          if (stem.endsWith("nd")) {\n'
    '            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "d" + tv)) return true;\n'
    '          }\n'
    '        }'
)

if old_nsh_crlf in app_js:
    app_js = app_js.replace(old_nsh_crlf, new_nsh.replace('\n', '\r\n'), 1)
elif old_nsh in app_js:
    app_js = app_js.replace(old_nsh, new_nsh, 1)
else:
    raise RuntimeError("Could not find nsh block in web/app.js")

with open('web/app.js', 'w', encoding='utf-8') as f:
    f.write(app_js)

print("Successfully upgraded web/app.js with Book 2 g+n->ng / d+n->nd rules, -na clitic, and verified lemmas.")
