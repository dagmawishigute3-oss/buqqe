path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old = "        // Kawachi §2.3.2: Coronal stop & liquid assimilation d+t -> dd, r+t -> dd (hed- + -tinanni -> heddinanni, har- + -tto -> hadditto)\n        if (stem.endsWith(\"dd\")) {\n          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;\n          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + \"r\" + tv)) return true;\n        }\n      }\n    }\n  }\n\n  return false;"

new_code = """        // Kawachi §2.3.2: Coronal stop & liquid assimilation d+t -> dd, r+t -> dd (hed- + -tinanni -> heddinanni, har- + -tto -> hadditto)
        if (stem.endsWith("dd")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "r" + tv)) return true;
        }
      }
      // Kawachi §2.4: Glottal-final verb stems (class V): stem ends in ' before TAM suffixes
      // e.g. tanta' + -ninoommo -> tanta'ninoommo; lookup tanta'na, tanta'naa, tanta'ne
      if (stem.endsWith("'")) {
        for (const inf of ["na", "naa", "ne", "a", "o"]) {
          if (SIDAAMU_DICTIONARY.has(stem + inf)) return true;
        }
      }
    }
  }

  return false;"""

if old in content:
    content = content.replace(old, new_code)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('SUCCESS: glottal-final stem rule added')
else:
    # Try normalizing line endings
    old_lf = old.replace('\r\n', '\n')
    if old_lf in content:
        content = content.replace(old_lf, new_code)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print('SUCCESS (LF): glottal-final stem rule added')
    else:
        print('ERROR: target not found')
        idx = content.find("Coronal stop")
        print(repr(content[idx:idx+300]))
