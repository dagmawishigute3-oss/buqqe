"""
Sidaamu Afoo Advanced Grammatical Concord & Syntax Engine
Directly incorporates:
1. Kramer, Ruth, and Anbessa Teferra (2020). "Gender switch in Sidaama."
   Journal of Afroasiatic Languages and Linguistics 12(2): 286-327.
2. Anbessa Teferra (2000, 2014). "A grammar of Sidaama" & "Sidaama (Sidaamu Afoo)".
3. Kawachi, Kazuhiro (2007). "A grammar of Sidaama".
4. Abebe Gebre-Tsadik (1985). "Morphological structure of Sidamo verbs".
"""

import re
from typing import List, Dict, Optional, Tuple

class SidaamuAdvancedGrammar:
    def __init__(self):
        # 1. Pronoun Concord
        self.pronoun_rules = {
            "ani": {
                "valid": ["emmo", "oommo", "eemmo", "amanna", "eemmaha"],
                "invalid": ["anno", "tanno", "atto", "tatto", "inohu", "inote"],
                "suggest": "emmo",
                "label": "1st Person Singular ('ani')"
            },
            "ati": {
                "valid": ["atto", "ootto", "aatto", "eetto"],
                "invalid": ["anno", "emmo", "oommo", "inohu"],
                "suggest": "atto",
                "label": "2nd Person Singular ('ati')"
            },
            "ise": {
                "valid": ["tanno", "tino", "tidhanno", "teemmo", "tinote", "tannote", "ggino", "ffino", "ssino", "ttino"],
                "invalid": ["anno", "ino", "emmo", "oommo", "inohu"],
                "suggest": "tanno",
                "label": "3rd Person Feminine ('ise')"
            },
            "isi": {
                "valid": ["anno", "ino", "idhanno", "inohu", "annote", "inote"],
                "invalid": ["tanno", "tino", "emmo", "oommo", "atto"],
                "suggest": "anno",
                "label": "3rd Person Masculine ('isi')"
            },
            "ninke": {
                "valid": ["nno", "noommo", "neemmo", "neemmaha"],
                "invalid": ["emmo", "atto", "tanno", "anno"],
                "suggest": "nno",
                "label": "1st Person Plural ('ninke')"
            }
        }

        # 2. Kramer & Anbessa Teferra (2020): Gender Switch in Plural Nominals
        # Plural subjects in Sidaama uniquely trigger FEMININE agreement on verbs!
        self.plural_trigger_nouns = {
            "manna", "ooso", "meento", "ayidde", "cimeeyye", "rosaano", "loosano"
        }

        # 3. Morphophonemic Assimilation rules (Kawachi 2007, Abebe 1985)
        # When feminine /t/ assimilates with stem-final consonant:
        # g + t -> gg (dag- + -tino -> daggino)
        # f + t -> ff (af- + -tino -> affino)
        # d + t -> dd (afid- + -tino -> afiddino)
        # s + t -> ss (hos- + -tino -> hossino / hosshitanno)
        self.assimilated_fem_suffixes = ["ggino", "ffino", "ddino", "ssino", "ttino"]

    def check_text(self, text: str) -> List[Dict[str, any]]:
        issues = []
        words = re.findall(r"\b[a-zA-Z'’\-]+\b", text)
        if len(words) < 2:
            return issues

        lower_words = [w.lower().strip("'-’") for w in words]

        # 1. Pronoun-Verb Concord
        for i, subj in enumerate(lower_words):
            if subj in self.pronoun_rules:
                rule = self.pronoun_rules[subj]
                lookahead = lower_words[i+1 : min(i+6, len(lower_words))]
                for j, verb in enumerate(lookahead):
                    actual_index = i + 1 + j
                    raw_verb = words[actual_index]

                    for inv in rule["invalid"]:
                        if verb.endswith(inv) and len(verb) > len(inv) + 2:
                            is_valid = any(verb.endswith(val) for val in rule["valid"])
                            if not is_valid:
                                stem = verb[:-len(inv)]
                                suggested = stem + rule["suggest"]
                                if raw_verb.istitle():
                                    suggested = suggested.capitalize()

                                issues.append({
                                    "original": raw_verb,
                                    "suggestion": suggested,
                                    "reason": f"Grammar concord: Subject '{words[i]}' ({rule['label']}) requires matching verb inflection."
                                })
                                break

        # 2. Kramer & Anbessa Teferra (2020): Plural Gender-Switch Validation
        # Plural nouns like 'manna' or 'ooso' trigger FEMININE agreement (e.g. 'manna daggino', NOT 'manna daino')
        for i, subj in enumerate(lower_words[:-1]):
            if subj in self.plural_trigger_nouns or subj.endswith("uwwa") or subj.endswith("oolle"):
                lookahead = lower_words[i+1 : min(i+5, len(lower_words))]
                for j, verb in enumerate(lookahead):
                    actual_index = i + 1 + j
                    raw_verb = words[actual_index]

                    # If verb ends in plain masculine 3sg '-ino' or '-anno' without feminine marker
                    # Check if it has feminine /t/ or assimilated geminate (ggino, ffino, ttino, tanno)
                    has_fem_agreement = (
                        "t" in verb[-5:] or 
                        any(verb.endswith(suf) for suf in self.assimilated_fem_suffixes) or
                        verb.endswith("tanno") or verb.endswith("tino")
                    )
                    
                    if not has_fem_agreement and (verb.endswith("ino") or verb.endswith("anno")) and len(verb) > 4:
                        # Construct feminine agreement candidate
                        stem = verb[:-3] if verb.endswith("ino") else verb[:-4]
                        suggested_fem = stem + ("tino" if verb.endswith("ino") else "tanno")
                        if raw_verb.istitle():
                            suggested_fem = suggested_fem.capitalize()

                        issues.append({
                            "original": raw_verb,
                            "suggestion": suggested_fem,
                            "reason": f"Kramer & Anbessa Teferra (2020) Gender Switch: Plural noun '{words[i]}' triggers feminine verb agreement in Sidaama."
                        })
                        break

        return issues
