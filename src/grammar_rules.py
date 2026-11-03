"""
Sidaamu Afoo Grammatical Agreement Engine
Implements contextual constraint checking for:
1. Subject-Verb Gender Concord (Masculine vs Feminine)
2. Person-Verb Concord (1st, 2nd, 3rd person)
3. Quantifier-Noun Number Concord (Singular vs Plural)
Based on Hawassa University linguistics research on Sidaama syntax.
"""

import re
from typing import List, Dict, Optional, Tuple

class SidaamuGrammarEngine:
    def __init__(self):
        # Pronoun mappings to expected verb endings (Imperfective / Perfective)
        self.person_concord_rules = {
            "ani": {
                "valid_suffixes": ["emmo", "oommo", "eemmo", "amanna", "eemmaha"],
                "invalid_suffixes": ["anno", "tanno", "atto", "tatto", "inohu", "inote"],
                "default_correction": "emmo",
                "label": "1st Person Singular ('ani')"
            },
            "ati": {
                "valid_suffixes": ["atto", "ootto", "aatto", "eetto"],
                "invalid_suffixes": ["anno", "emmo", "oommo", "inohu"],
                "default_correction": "atto",
                "label": "2nd Person Singular ('ati')"
            },
            "ise": {
                "valid_suffixes": ["tanno", "tino", "tidhanno", "teemmo", "tinote", "tannote"],
                "invalid_suffixes": ["anno", "ino", "emmo", "oommo", "inohu"],
                "default_correction": "tanno",
                "label": "3rd Person Feminine ('ise')"
            },
            "isi": {
                "valid_suffixes": ["anno", "ino", "idhanno", "inohu", "annote", "inote"],
                "invalid_suffixes": ["tanno", "tino", "emmo", "oommo", "atto"],
                "default_correction": "anno",
                "label": "3rd Person Masculine ('isi')"
            },
            "ninke": {
                "valid_suffixes": ["nno", "noommo", "neemmo", "neemmaha"],
                "invalid_suffixes": ["emmo", "atto", "tanno", "anno"],
                "default_correction": "nno",
                "label": "1st Person Plural ('ninke')"
            }
        }

        # Known feminine nominal subjects
        self.feminine_nouns = {"ama", "beetto", "rodoo", "mancho", "meento", "ayidde"}
        # Known masculine nominal subjects
        self.masculine_nouns = {"anna", "beetto", "rodowu", "mannu", "ooso"}

        # Quantifier number rules
        self.singular_quantifiers = {"mitto", "mitte"}
        self.plural_quantifiers = {"lowo", "duucha", "batinye", "sase", "shole", "onte"}

    def check_sentence(self, sentence: str) -> List[Dict[str, any]]:
        """
        Analyzes a sentence for grammatical agreement violations.
        """
        issues = []
        words = re.findall(r"\b[a-zA-Z'’\-]+\b", sentence)
        if len(words) < 2:
            return issues

        lower_words = [w.lower().strip("'-’") for w in words]

        # 1. Check Pronoun-Verb Person/Gender Concord
        for i, subj in enumerate(lower_words):
            if subj in self.person_concord_rules:
                rule = self.person_concord_rules[subj]
                
                # Look ahead for the verb (usually near the end of the clause/sentence in SOV Sidaamu)
                # Sidaamu Afoo is predominantly Subject-Object-Verb (SOV)
                clause_words = lower_words[i+1 : min(i+6, len(lower_words))]
                for j, verb in enumerate(clause_words):
                    actual_index = i + 1 + j
                    raw_verb = words[actual_index]

                    # Check if word has an invalid verb suffix for this subject
                    for inv_suf in rule["invalid_suffixes"]:
                        if verb.endswith(inv_suf) and len(verb) > len(inv_suf) + 2:
                            # Verify it doesn't also match a valid suffix
                            if not any(verb.endswith(val_suf) for val_suf in rule["valid_suffixes"]):
                                # Construct corrected verb candidate
                                stem = verb[:-len(inv_suf)]
                                suggested_verb = stem + rule["default_correction"]
                                
                                # Preserve case
                                if raw_verb.istitle():
                                    suggested_verb = suggested_verb.capitalize()

                                issues.append({
                                    "type": "grammar_agreement",
                                    "category": "Subject-Verb Concord",
                                    "subject": words[i],
                                    "word": raw_verb,
                                    "suggestion": suggested_verb,
                                    "reason": f"Grammar concord: Subject '{words[i]}' ({rule['label']}) requires matching verb inflection."
                                })
                                break

        # 2. Check Quantifier-Noun Number Concord
        for i, q in enumerate(lower_words[:-1]):
            next_word = lower_words[i + 1]
            raw_next = words[i + 1]

            # e.g., 'mitto manna' (mitto is singular, manna is collective/plural -> should be 'mitto mancho')
            if q in self.singular_quantifiers and next_word == "manna":
                issues.append({
                    "type": "number_concord",
                    "category": "Number Agreement",
                    "subject": words[i],
                    "word": raw_next,
                    "suggestion": "mancho" if raw_next.islower() else "Mancho",
                    "reason": f"Number concord: Singular quantifier '{words[i]}' requires singular noun ('mancho'), not collective ('manna')."
                })

        return issues
