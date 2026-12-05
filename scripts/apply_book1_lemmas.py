with open('web/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

# 1. Add verified base headwords from Book 1 (2015 Plan Execution Report)
target_dict = '  // hayikkisa: "to water livestock / give water to drink" (derives hayikkissanno via s+t->ss)\n  "hayikkisa"\n]);'
target_dict_crlf = target_dict.replace('\n', '\r\n')

new_dict_block = (
    '  // hayikkisa: "to water livestock / give water to drink" (derives hayikkissanno via s+t->ss)\n'
    '  "hayikkisa",\n'
    '  // Book 1 (2015 Regional Plan Execution Report): verified civic, economic & agricultural base lemmas\n'
    '  "gumula", "uya", "jeefisa", "dhuka", "giwire", "taakise", "xaphooma",\n'
    '  "sanade", "biddissa", "silancho", "silanchimma", "hanqafo", "mucci",\n'
    '  "qajeelsha", "maamara", "maamarra", "koshsha", "cafaqu", "goonbillu",\n'
    '  "toone", "milyone", "miliyoone", "litire"\n'
    ']);'
)

if target_dict_crlf in app_js:
    app_js = app_js.replace(target_dict_crlf, new_dict_block.replace('\n', '\r\n'), 1)
elif target_dict in app_js:
    app_js = app_js.replace(target_dict, new_dict_block, 1)
else:
    raise RuntimeError("Could not find dictionary end block in web/app.js")

# 2. Add "noonni" and "oonni" to L5_PASS_VERB
old_l5 = '"yemmo", "womo", "ire", "iri", "e", "yu", "ninoommo", "tinoommo", "noommo", "ntanni", "antanni"'
new_l5 = '"yemmo", "womo", "ire", "iri", "e", "yu", "ninoommo", "tinoommo", "noommo", "noonni", "oonni", "ntanni", "antanni"'
assert old_l5 in app_js, "Could not find L5_PASS_VERB tail"
app_js = app_js.replace(old_l5, new_l5, 1)

# 3. Add Kawachi §2.3.2 1pl sonorant/sibilant assimilation (l+n->ll, s+n->ns, sh+n->nsh, r+n->rr)
#    AND Kawachi §4.1.2 nominative/genitive masculine vowel alternation (-a/-o/-e -> -u/-i)
old_dhdh = (
    '        if (stem.endsWith("dhdh")) {\n'
    '          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -4) + "r" + tv)) return true;\n'
    '          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + tv)) return true;\n'
    '        }\n'
    '      }'
)
old_dhdh_crlf = old_dhdh.replace('\n', '\r\n')

new_dhdh = (
    '        if (stem.endsWith("dhdh")) {\n'
    '          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -4) + "r" + tv)) return true;\n'
    '          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + tv)) return true;\n'
    '        }\n'
    '        // Kawachi §2.3.2: 1pl nasal/sonorant/sibilant assimilation with -noonni/-oommo\n'
    '        // l+n->ll (gumul+noonni->gumulloonni), r+n->rr (har+noonni->harroonni),\n'
    '        // s+n->ns (jeefis+noonni->jeefinsoonni), sh+n->nsh (iillish+noonni->iillinshoonni)\n'
    '        if (c === "oonni" || c === "oommo" || c === "eemmo") {\n'
    '          if (stem.endsWith("ll") || stem.endsWith("rr")) {\n'
    '            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;\n'
    '          }\n'
    '          if (stem.endsWith("ns")) {\n'
    '            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "s" + tv)) return true;\n'
    '          }\n'
    '          if (stem.endsWith("nsh")) {\n'
    '            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -3) + "sh" + tv)) return true;\n'
    '          }\n'
    '        }\n'
    '      }'
)

if old_dhdh_crlf in app_js:
    app_js = app_js.replace(old_dhdh_crlf, new_dhdh.replace('\n', '\r\n'), 1)
elif old_dhdh in app_js:
    app_js = app_js.replace(old_dhdh, new_dhdh, 1)
else:
    raise RuntimeError("Could not find dhdh block in web/app.js")

# 4. Add Kawachi §4.1.2 nominative/genitive masculine noun terminal vowel alternation (-a/-o/-e -> -u/-i)
old_return = '  return false;\n}  // end _isValidAgglutinativeWordInner'
old_return_crlf = old_return.replace('\n', '\r\n')

new_return = (
    '  // Kawachi §4.1.2: Masculine nominal nominative/genitive case (-a/-o/-e -> -u or -i)\n'
    '  // e.g., qarqara -> qarqaru, deerra -> deerru, giwire -> giwiru, amadooshshe -> amadooshshi\n'
    '  if ((w.endsWith("u") || w.endsWith("i")) && w.length >= 5) {\n'
    '    const basePrefix = w.slice(0, -1);\n'
    '    for (const cit of ["a", "o", "e"]) {\n'
    '      if (SIDAAMU_DICTIONARY.has(basePrefix + cit)) return true;\n'
    '    }\n'
    '  }\n\n'
    '  return false;\n}  // end _isValidAgglutinativeWordInner'
)

if old_return_crlf in app_js:
    app_js = app_js.replace(old_return_crlf, new_return.replace('\n', '\r\n'), 1)
elif old_return in app_js:
    app_js = app_js.replace(old_return, new_return, 1)
else:
    raise RuntimeError("Could not find end of _isValidAgglutinativeWordInner")

with open('web/app.js', 'w', encoding='utf-8') as f:
    f.write(app_js)

print("Successfully upgraded web/app.js with -noonni/-oonni assimilation, nominative -u/-i alternation, and verified Book 1 lemmas.")
