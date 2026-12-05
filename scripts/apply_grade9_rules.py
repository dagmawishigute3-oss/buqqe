with open('web/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

# 1. Add Grade 9 Sidaamu Textbook core curriculum & Page 159 Fichaalla glossary headwords
target_dict = (
    '  "sa\'u", "yitaata"\n'
    ']);'
)
target_dict_crlf = target_dict.replace('\n', '\r\n')

new_dict_block = (
    '  "sa\'u", "yitaata",\n'
    '  // Book 3 (Grade 9 Sidaamu Afoo Official Textbook): curriculum & Fichaalla glossary lemmas\n'
    '  "coyfooliishsho", "horoonsi\'ra", "sufo", "misilsha", "gedensiidi", "fatilsha",\n'
    '  "petiroleeme", "guuta", "bi\'re", "honcofo", "kooviid", "hay", "wo\'naala",\n'
    '  "qalo", "fidalsa", "borraatishsha", "seesi-kiiro", "qaalissamme", "maammaashsha",\n'
    '  "diraama", "misilaano", "akkimale", "buha", "buruuxa", "buusa", "ca\'lamaddi",\n'
    '  "darbama", "dilaala", "elto", "gadacho", "hardisa", "hedeweelchimma", "hekko",\n'
    '  "hurura", "huura", "hurguma", "injo", "kamala", "kiama", "lallawa", "laqqeta",\n'
    '  "lifinxe", "mannihimma", "mua", "gea", "qoocca", "radha", "sumuda", "suudisama",\n'
    '  "tareessa", "tuuta", "widiwoorra", "wiqiishsha", "ximbiiwa", "xoqola", "hasaawa"\n'
    ']);'
)

if target_dict_crlf in app_js:
    app_js = app_js.replace(target_dict_crlf, new_dict_block.replace('\n', '\r\n'), 1)
elif target_dict in app_js:
    app_js = app_js.replace(target_dict, new_dict_block, 1)
else:
    raise RuntimeError("Could not find dictionary end block in web/app.js")

# 2. Add "-uulle" pluralizer (Page 110 Sufo lesson: qaaqquulle) to L4_NOM_PLUR
old_l4 = '"oolle", "cho",'
new_l4 = '"oolle", "uulle", "cho",'
assert old_l4 in app_js, "Could not find L4_NOM_PLUR target"
app_js = app_js.replace(old_l4, new_l4, 1)

# 3. Add 2pl converb & finite past "-tine", "-tini", "-ine", "-ini" to L5_PASS_VERB
old_l5 = '"tinanni", "tinonni",'
new_l5 = '"tinanni", "tinonni", "tine", "tini", "ine", "ini",'
assert old_l5 in app_js, "Could not find L5_PASS_VERB target"
app_js = app_js.replace(old_l5, new_l5, 1)

# 4. Add Kawachi §2.3.2 labial assimilation w+t->bb, b+t->bb (nabbaw+tini->nabbabbini, hasaaw+tine->hasaabbine)
old_dhdh_check = '        if (stem.endsWith("dhdh")) {'
assert old_dhdh_check in app_js, "Could not find dhdh check"
labial_rule = (
    '        // Kawachi §2.3.2: Labial stop/glide assimilation b+t->bb, w+t->bb (hasaaw+tine->hasaabbine, nabbaw+tini->nabbabbini)\n'
    '        if (stem.endsWith("bb")) {\n'
    '          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;\n'
    '          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "w" + tv)) return true;\n'
    '        }\n'
    '        if (stem.endsWith("dhdh")) {'
)
if '\r\n' in app_js:
    labial_rule = labial_rule.replace('\n', '\r\n')
app_js = app_js.replace(old_dhdh_check, labial_rule, 1)

with open('web/app.js', 'w', encoding='utf-8') as f:
    f.write(app_js)

print("Successfully upgraded web/app.js with Grade 9 textbook -tine/-tini, w+t->bb, -uulle plural, and glossary lemmas.")
