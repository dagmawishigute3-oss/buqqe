"""
Apply Book 4 (Grade 5 Environmental Science Textbook - Qarqaru Sayinse Ontikki Kifile)
base lemmas and generalized Kawachi/Teferra morphological rules to web/app.js.
"""
from pathlib import Path

APP_JS = Path(r"C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js")
text = APP_JS.read_text(encoding="utf-8")

# 1. Insert Grade 5 curriculum, QAALLATE TIRO glossary & geographic base lemmas
old_dict_end = '''  "tareessa", "tuuta", "widiwoorra", "wiqiishsha", "ximbiiwa", "xoqola", "hasaawa"
]);'''

new_dict_end = '''  "tareessa", "tuuta", "widiwoorra", "wiqiishsha", "ximbiiwa", "xoqola", "hasaawa",
  // Book 4 (Grade 5 Environmental Science - Qarqaru Sayinse): QAALLATE TIRO & core curriculum lemmas
  "amanama", "daado", "dii'ra", "diiru", "gaxa", "hude", "iibbillu", "jilba",
  "kaarta", "bikkaancho", "dona", "moolle", "muxxe", "qelpheepho", "qoropho",
  "renguaje", "seendille", "taalootu", "termomeetire", "uurrinshu", "wolqa", "udiinicho",
  "aliyye", "soojjaato", "giddoydi", "shiimiidi", "xeertinye", "qasiiso",
  "wuqiyaanoose", "kompaase", "taraawo", "zoone", "cilaalo",
  "itophiya", "afirika", "suudaane", "sumaale", "jibuuti", "jibuute", "aksuume",
  "abbay", "tekeze", "oomo", "gannaale", "semeeni", "awuroppa", "hindi", "arawe",
  "yunesko", "jaagooli", "konso", "kushi", "gondare", "guraage", "addisaawu", "tigre",
  "eedisi", "eediisi", "vayrese", "hellee", "shiilla", "seella", "daaha",
  "liiqa", "liiqama", "yogoore", "salto", "afale", "efeleqqo", "qochima", "xuuxxo",
  "buujjama", "qunfe", "gomicho", "loju", "cilo", "suude", "niyutireente",
  "kemikaale", "asiide", "okisijiine", "alkoole", "kaarbohaydireete", "zayte",
  "nadaaje", "lipheessa", "meetere", "kiilomeetire", "giraame", "kiilogiraame",
  "miililitire", "celsiyusi", "celsius", "fahrenheit", "elektirike", "mekaanikaale", "kondoome",
  "kapho", "babbaxxa", "ha'rinsho", "halaalanya", "uddi'ra", "xe'a", "bati'ra",
  "ofoshshiisha", "gargadha", "gawajja", "riqiwa", "bu'a", "xaphishsha", "qorqorto",
  "bikko", "xiyya", "araado", "cooma", "filiqishsha", "boccaasa", "amada",
  "amadisiisa", "shiqa", "lexxa"
]);'''

assert old_dict_end in text, "Could not find dictionary end block in web/app.js"
text = text.replace(old_dict_end, new_dict_end, 1)

# 2. Expand L1_CONJ (-ri, -re plural relative/nominalizer clitics)
old_l1 = '''const L1_CONJ = ["nna", "na", "no", "hono", "teno", "ti", "yi", "ya", "'ya", "si", "se", "sa", "nsa", "nke", "'ne", "mme", "he", "'e"];'''
new_l1 = '''const L1_CONJ = ["nna", "na", "no", "hono", "teno", "ti", "ri", "re", "yi", "ya", "'ya", "si", "se", "sa", "nsa", "nke", "'ne", "mme", "he", "'e"];'''
assert old_l1 in text, "Could not find L1_CONJ"
text = text.replace(old_l1, new_l1, 1)

# 3. Expand L2_CASE_CONVERB (-wiinni ablative, -turo / -ituro 3sg.f/2sg conditional)
old_l2 = '''  "senni", "nniiti", "tenniiti", "tenni", "teenti", "geeshsha", "ra", "wa", "unni", "nni",
  "ha", "ho", "hu", "te", "ti", "ta", "ro", "uro", "tiro", "iro", "amiro", "amuro", "hero", "ero", "nara", "inara", "aana", "giddo", "le", "aate", "ate", "ite", "aati", "eeti", "ooti",'''
new_l2 = '''  "wiinni", "senni", "nniiti", "tenniiti", "tenni", "teenti", "geeshsha", "ra", "wa", "unni", "nni",
  "ha", "ho", "hu", "te", "ti", "ta", "ro", "uro", "turo", "ituro", "tiro", "iro", "amiro", "amuro", "hero", "ero", "nara", "inara", "aana", "giddo", "le", "aate", "ate", "ite", "aati", "eeti", "ooti",'''
assert old_l2 in text, "Could not find L2_CASE_CONVERB"
text = text.replace(old_l2, new_l2, 1)

# 4. Expand L4_NOM_PLUR (-male, -imale privative adjectives)
old_l4 = '''const L4_NOM_PLUR = ["ubba", "ooshshe", "uwwa", "uwa", "oolle", "uulle", "cho", "tte", "tta", "imma", "aancho", "aano", "eeyye", "aasincho", "aasine", "aasinu", "mooshsho", "mooshshu", "mooshshe", "oota", "ootu"];'''
new_l4 = '''const L4_NOM_PLUR = ["ubba", "ooshshe", "uwwa", "uwa", "oolle", "uulle", "male", "imale", "cho", "tte", "tta", "imma", "aancho", "aano", "eeyye", "aasincho", "aasine", "aasinu", "mooshsho", "mooshshu", "mooshshe", "oota", "ootu"];'''
assert old_l4 in text, "Could not find L4_NOM_PLUR"
text = text.replace(old_l4, new_l4, 1)

# 5. Expand L5_PASS_VERB (-itanno, -itino, -inno/-tinno plural perf., -itanna, -itinoonni, -iyye, -ante)
old_l5 = '''  "inanni", "nanni", "adha", "idha", "adhanno", "idhanno", "adhe", "idhe", "siisa", "inoonni", "itta", "yemmo", "womo", "ire", "iri", "e", "yu", "ninoommo", "tinoommo", "noommo", "noonni", "oonni", "ntanni", "antanni"'''
new_l5 = '''  "inanni", "nanni", "itanno", "itino", "inno", "tinno", "itinno", "aminno", "amantinno", "itanna", "itinoonni", "ante", "iyye", "adha", "idha", "adhanno", "idhanno", "adhe", "idhe", "siisa", "inoonni", "itta", "yemmo", "womo", "ire", "iri", "e", "yu", "ninoommo", "tinoommo", "noommo", "noonni", "oonni", "ntanni", "antanni"'''
assert old_l5 in text, "Could not find L5_PASS_VERB"
text = text.replace(old_l5, new_l5, 1)

# 6. Layer 4 penultimate consonant geminate pluralization (Kawachi §4.1.2: dona->donna, qarqara->qarqarra)
old_l4_loop = '''  // Layer 4: Plural / Nominalizer (-ubba, -ooshshe, -imma, -aancho)'''
new_l4_loop = '''  // Kawachi §4.1.2: Penultimate consonant gemination plural (dona->donna, worada->woradda, zoone->zoonna, kemikaale->kemikaalla)
  if (w.length >= 5 && (w.endsWith("a") || w.endsWith("u") || w.endsWith("i"))) {
    const c1 = w[w.length - 2];
    const c2 = w[w.length - 3];
    if (c1 === c2 && !"aeiou'".includes(c1)) {
      const sgStem = w.slice(0, -2);
      for (const tv of ["a", "e", "o", "u", "i"]) {
        if (SIDAAMU_DICTIONARY.has(sgStem + tv)) return true;
      }
    }
  }

  // Layer 4: Plural / Nominalizer (-ubba, -ooshshe, -imma, -aancho)'''
assert old_l4_loop in text, "Could not find Layer 4 comment anchor"
text = text.replace(old_l4_loop, new_l4_loop, 1)

# 7. Layer 5 progressive velar/uvular assimilation (q+t->qq, k+t->kk) and 1pl converb/nasal metathesis (-e, -anni, mb->b/w)
old_l5_assim = '''        if (stem.endsWith("bb")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "w" + tv)) return true;
        }
        if (stem.endsWith("dhdh")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -4) + "r" + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + tv)) return true;
        }
        // Kawachi §2.3.2: 1pl nasal/sonorant/sibilant assimilation with -noonni/-oommo
        // l+n->ll (gumul+noonni->gumulloonni), r+n->rr (har+noonni->harroonni),
        // s+n->ns (jeefis+noonni->jeefinsoonni), sh+n->nsh (iillish+noonni->iillinshoonni)
        if (c === "oonni" || c === "oommo" || c === "eemmo") {
          if (stem.endsWith("ll") || stem.endsWith("rr")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          }
          if (stem.endsWith("ns")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "s" + tv)) return true;
          }
          if (stem.endsWith("nsh")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -3) + "sh" + tv)) return true;
          }
        }'''

new_l5_assim = '''        if (stem.endsWith("bb")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "w" + tv)) return true;
        }
        // Kawachi §2.3.2: Velar/uvular progressive assimilation q+t->qq (liiqqanno), k+t->kk
        if (stem.endsWith("qq") || stem.endsWith("kk")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
        }
        if (stem.endsWith("dhdh")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -4) + "r" + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + tv)) return true;
        }
        // Kawachi §2.3.2: 1pl nasal/sonorant/sibilant/labial assimilation with -noonni/-oommo/-ne/-nanni
        // l+n->ll (gumul+noonni->gumulloonni), r+n->rr (dawar+te->dawarre),
        // s+n->ns (amadisiis+ne->amadisiinse), sh+n->nsh (iillish+noonni->iillinshoonni), b/w+n->mb (riqiw+ne->riqimbe)
        if (c === "oonni" || c === "oommo" || c === "eemmo" || c === "e" || c === "anni") {
          if (stem.endsWith("ll") || stem.endsWith("rr")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          }
          if (stem.endsWith("ns")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "s" + tv)) return true;
          }
          if (stem.endsWith("nsh")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -3) + "sh" + tv)) return true;
          }
          if (stem.endsWith("mb")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "b" + tv)) return true;
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "w" + tv)) return true;
          }
        }'''

assert old_l5_assim in text, "Could not find Layer 5 assimilation block"
text = text.replace(old_l5_assim, new_l5_assim, 1)

APP_JS.write_text(text, encoding="utf-8")
print("Successfully applied Book 4 (Grade 5 Science) lemmas & rules to web/app.js.")
