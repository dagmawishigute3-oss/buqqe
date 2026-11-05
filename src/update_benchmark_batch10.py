import json

batch10 = [
    {
        "id": 91,
        "input": "Kuni loosi seekkine loonsiro, baalunkura fayyida aanno.",
        "gold_target": "Kuni loosi seekkine loonsiro, baalunkura horo aanno.",
        "category": "Cushitic Lexical Preference (horo) & Conditional Passive (-nsiro)",
        "notes": "Indigenous Sidaamu root horo (benefit/utility) with conditional passive loonsiro and dative baalunkura."
    },
    {
        "id": 92,
        "input": "Isi roso kaajjishe xiinxalliro calla, dancha guma afi'ranno.",
        "gold_target": "Isi roso kaajjishe xiinxalliro calla, dancha guma afi'ranno.",
        "category": "Restrictive Focus (calla) & Conditional Clause",
        "notes": "Restrictive focus clitic calla (only if) scoping over conditional xiinxalliro with resultative afi'ranno."
    },
    {
        "id": 93,
        "input": "Ama'ya mine heedhe keere afidhe heertanno gede magano huuccatto assineemmo.",
        "gold_target": "Ama'ya mine heedhe keere afidhe heedhanno gede huuccatto assineemmo.",
        "category": "Purposive Subordinate (gede) & Verbal Substantive (huuccatto)",
        "notes": "Feminine durative heedhanno in purposive clause with nominalized petition huuccatto assineemmo."
    },
    {
        "id": 94,
        "input": "Koo rodoo'ya, soodo ka'e angakkinna ilkakki dhi'bidhe sagale iti.",
        "gold_target": "Koo rodoo'ya, soodo ka'e angakkinna hinkokki hayishidhe sagale iti.",
        "category": "Indigenous Anatomical Noun (hinko) & Middle Reflexive Converb",
        "notes": "Indigenous Sidaamu hinko (tooth) with 2sg possessive -kki and middle reflexive converb hayishidhe."
    },
    {
        "id": 95,
        "input": "Ninke rosu mine ha'nannihu albaanni, sagale seekkine inteemmo.",
        "gold_target": "Ninke rosu mine ha'namora albaanni, sagale seekkine inteemmo.",
        "category": "Passive Purposive Temporal (-amora albaanni)",
        "notes": "Passive allative converb ha'namora (before going) with postposition albaanni and 1pl inteemmo."
    },
    {
        "id": 96,
        "input": "Mannu baalunku mittu mittunku irkisamanni keerunni heera hasiissanno.",
        "gold_target": "Mannu baalunku mittu mittunku irkisamanni keerunni heera hasiissanno.",
        "category": "Reciprocal Passive Progressive (irkisamanni) & Distributive Quantifier",
        "notes": "Distributive mittu mittunku (each other) with reciprocal passive progressive irkisamanni."
    },
    {
        "id": 97,
        "input": "Sidaamu gannu Fichee-Chambalaalla ayyaana ayirrisate daggino.",
        "gold_target": "Sidaamu geerri Firchee-Chambalaalla ayirrisate daggino.",
        "category": "Cultural UNESCO Heritage & Honorific Elder Plural (geerri)",
        "notes": "Plural honorific geerri (elders) with purposive ayirrisate (to celebrate Firchee-Chambalaalla)."
    },
    {
        "id": 98,
        "input": "Tenne borro nabbambiro, rosu egenno baalunku roore laphphitanno.",
        "gold_target": "Tenne borro nabbambiro, rosu egenno baalunku roore lophphitanno.",
        "category": "Superlative Adverbial (baalunku roore) & Sibilant Assimilation (lophphitanno)",
        "notes": "Superlative baalunku roore (most of all) with inchoative development verb lophphitanno."
    },
    {
        "id": 99,
        "input": "Isi \"ga'a soodo daatto?\" yee xa'mihu gedensaanni, ani \"ee, daemmo\" yee qolummo.",
        "gold_target": "Isi \"ga'a soodo daatto?\" yee xa'mihu gedensaanni, ani \"ee, daemmo\" yee qolummo.",
        "category": "Direct Discourse Converb Serialization",
        "notes": "Direct quotation speech reporting verb yee (saying) with temporal postposition gedensaanni."
    },
    {
        "id": 100,
        "input": "Sidaamu Afoo seekkine borreessanna nabbamba afa lowo geeshsha danchate.",
        "gold_target": "Sidaamu Afoo seekkine borreessanna nabbawa afa lowo geeshsha danchate.",
        "category": "Verbal Noun / Infinitive Coordination (borreessanna nabbawa)",
        "notes": "Canonical infinitive coordination borreessanna nabbawa with degree adverbial lowo geeshsha and copula danchate."
    }
]

with open('data/gold_standard_benchmark.json', 'r', encoding='utf-8') as f:
    bench = json.load(f)

# Keep first 90 and append batch 10
bench = bench[:90] + batch10

with open('data/gold_standard_benchmark.json', 'w', encoding='utf-8') as f:
    json.dump(bench, f, indent=2, ensure_ascii=False)

print(f"Successfully updated benchmark! Total entries: {len(bench)}")
