/**
 * Buqqe Frontend Engine
 * Implements client-side Cushitic Levenshtein distance,
 * live text backdrop highlighting, and one-click replacement.
 */

// Embed baseline high-frequency Sidaamu Afoo dictionary & morphology
let SIDAAMU_DICTIONARY = new Set([
  // School, literature & language
  "rosu", "fooliishshuwatenniiti", "qinaawinoho", "mitte", "mittenti", "fooliishsho",
  "dirimu", "garinni", "mitto", "guulchonna", "tonaa", "sette", "woy", "lame", "roso",
  "amaddino", "nabbambanninna", "macciishshinanni", "niwaawe", "shiqqino", "tenne",
  "ummano", "fooliishshote", "guulchinni", "sirtinote", "shiqqinoti", "qaranna",
  "cinaancho", "amado", "rosaanonnita", "sidaamu", "afii", "dandoo", "afuullaanchonna",
  "borreessammite", "egenno", "dhaabbachishshannote", "kuri", "aana", "xawinonekkiri",
  "heerirowoy", "oosichone", "woy", "rosiisaanonsa", "hattono", "irkisa",
  "dandiitinanni", "gara", "xama", "maxaafa", "borro", "qajeelfama", "rosaano",
  "nabbamba", "nabbawanno", "macciisha", "macciishsha", "borreessa", "borreessanno",
  
  // Numbers
  "mite", "lame", "sase", "shole", "onte", "lee", "lamala", "sette", "honse", "tonne",
  
  // Verbs & common vocabulary
  "heedhanno", "heera", "daanna", "maranno", "danno", "iti", "agura", "afanno",
  "afaa", "lao", "laea", "haadho", "haadha", "assa", "assanno", "kullanni", "kula",
  "hosa", "hositto", "hosootto", "mama", "hiikka", "ga'a", "mami", "ki'ne", "kine", "dayemmo", "daemmo",
  "feya", "ha'ne", "hane", "ka'a", "ka'e", "ha'nama", "ha'namora",
  "keere", "keereho", "keerunni", "faaro", "ficho", "ficheechambalaalla", "fircheechambalaalla", "firchee-chambalaalla", "luwa",
  "woma", "motichoha", "ama", "anna", "rodoo", "roddo", "beetto", "beetti", "ooso", "oosso", "mancho",
  "manna", "mannu", "barra", "hashsha", "soodo", "hawaro", "saate", "buna", "hawaassa", "hawassa",
  "anbessa", "battinye", "geedha", "geedhe", "uyino", "jeefa", "jeeffisa", "jeeffise", "xoxxisa", "shiqishashanno",
  "hinkiila", "hinkiilo", "hakkaanni", "masala", "masalsa", "injeessa", "injeessanno", "injeessate", "qaafo",
  "boowirsa", "boowirsate", "boowira", "boowirshsha", "boowirsiisa", "boowirsinanni", "boowirsanno", "boowirsitanno", "boowirsino", "boowirsitino",
  "tiraafike", "tiraafikete", "muso", "qummisa", "qummissanno", "ayirrita", "ayirritino", "ayirritanno",
  "duduba", "dudubino", "dudduba", "duddubbino", "duddubanno", "lekkaasine", "lekkaasinu", "lekkaasincho", "mereerimunni", "mereerimma",
  "rippoorte", "rippoortete", "rippoortenni", "rippoortubba", "baajjeette", "baajjeettete", "baajjeettenni",
  "jeefishsha", "jeefishshi", "jeefishshu", "jeefishshate", "kaajjisha", "kaajjishate", "kaajjishanno", "kaajjishshanno",
  "lallawa", "lallawu", "lallawubba", "lallawate", "lallawanno", "lallawino",
  "kia", "kiama", "kiamanno", "kiamtanno", "kiamino", "kiamtino", "kiantino", "kiamase", "kiamasi", "kiamansa", "kiate",
  "rikerde", "rikerdete", "rikerdenni", "maratoone", "maraatoone", "maratoonete", "maraatoonete", "maratoonetenni", "maraatoonetenni",
  "sekende", "sekendete", "sekendetenni", "atileete", "atileet", "atileetitte", "atileetaho", "atileeticho",
  "keeniya", "keeniyu", "tigist", "asaffa", "asaffi", "asaffitenni", "ruut", "chipingeetich", "integiriiti", "yuniit", "haydirokiloorotiyazaydi",
  "galchima", "galchimi", "galchimunna", "galchimira", "lendene", "kilawe", "kilawete", "kilawubba",
  "pirezidaantich", "pirezidaantichi", "pirezidaanticho", "pirezidaantichu",
  "toodi", "bohi", "bohili", "bohilinna", "doonaald", "tiraampi",
  "daawata", "daawattino", "daawanno", "daawate", "daa'ata", "daa'attino", "daa'anno", "daa'ate",

  // Civic, Legal & Cultural Foundation Lemmas (Headwords only)
  "baala", "farco", "sircho", "qoosso", "afama", "kalqe", "keere",
  "wolapho", "damatte", "hoola", "ikka", "ayirrisa", "kalaqa",
  "kalaqama", "ayirrinye", "hatto", "taalo", "aa",

  // Passage 9: Constitutional/Governmental lemmas (Kawachi 2007 S5, Anbessa Teferra 2000)
  // tanta'na: collective assembly "to form/structure together" (1pl perf. tanta'ninoommo)
  "tanta'na", "tanta'naa", "tanta'ne",
  // dimokiraasi: loanword *democracy*; dimokiraasitte = democratic (fem. -tte)
  "dimokiraasi", "dimokiraasitte", "dimokiraasittu",
  // butukku: foundation/basis; butukkukkinni = "without being fragmented"
  "butukku", "butukkuho", "butukkura", "butukkute",
  // biilloono: rights/privileges; biilloonyu = copula form (-yu 3sg masc.)
  "biilloono", "biilloonyu", "biilloonyi", "biilloone", "biilloonu",
  // beehaacho: rights-holder; beehaachi = genitive inflection
  "beehaacho", "beehaachi", "beehaachu", "beehaacha",
  // xawado: procedure/due-process; xawadonna = xawado + -nna (and)
  "xawado", "xawadonna", "xawadote", "xawadora", "xawadoha",
  // xa'ma: question/answerability; xa'mamooshshu = habitual nominalizer
  "xa'ma", "xa'maa", "xa'mate", "xa'mano", "xa'mote",
  // bayriidi: "upper" (as in upper house/chamber; e.g. Bayriidi Seeri = Upper Council)
  "bayriidi", "bayriidite", "bayriiditenni", "bayriidira",

  // Passage 10: Constitutional/political lemmas (Kawachi 2007, Anbessa Teferra 2000)
  // ruukka: "rare/tight/difficult/repressed" (ruukkiteenna = being tight/difficult + -enna conj.)
  "ruukka", "ruukkite", "ruukkiteenna", "ruukkitanno", "ruukkino", "ruukkitino",
  // buxi/buxima: "to poverty/suppress" (buximate = converb form)
  "buxi", "buxima", "buximate", "buximanno", "buximino", "buximatenna",
  // sakaali: "obstacle/hindrance" (sakaalinni = from/through obstacle, ablative)
  "sakaali", "sakaalinni", "sakaaliho", "sakaalira", "sakaalite",
  // sanaaga: "to be held firmly/gripped" (by poverty or obstacles, unable to move forward)
  // sanaagamme = 1pl converb "being gripped/held as (we)"
  "sanaaga", "sanaagamme", "sanaagano", "sanaagitino", "sanaagitanno",
  // doorsha/doorshi: "choice/option" (doorshu = inflected form; doorsho is INCORRECT)
  "doorsha", "doorshi", "doorshu", "doorshara", "doorshate", "doorshubba", "doorshanna",
  // bocu/boci: "a portion / the portion"
  "bocu", "boci", "bocura", "bocute", "bocunni", "bocuubba",
  // sani: confirmed valid by native speaker (context: "bocu boci sani aleenni");
  // precise meaning distinct from demonstrative; usage = particular/specific portion/item
  "sani", "sane", "sano",
  // tantana: political term "to be structured/formed as" (e.g. regional state from zone)
  // tantanamme = 1pl "we (collectively) formed/structured as"; apostrophe elided in this form
  "tantana", "tantanamme", "tantanano", "tantanitino", "tantanitanno",
  // jajja/jajjo: asset/property/resource (NOT strength/vigor); jajju = masc. nominative
  "jajja", "jajjo", "jajju", "jajjora", "jajjote", "jajjonni",
  // rippaabilike: "Republic" (loanword; Itophiyu Federaalete Dimokiraasete Rippaabilike)
  "rippaabilike", "rippabilike", "rippaabilikete", "rippaabiliketenni",

  // Passage 11: Constitutional/political lemmas (Kawachi 2007, Anbessa Teferra 2000)
  // miico: "oppression" (miicote = oppression + case -te; NOT agreement/treaty)
  "miico", "miicote", "miicora", "miiconni", "miiconna", "miicooshshe", "miicootenna",
  // akkima/akkimalsha: confirmed valid by native speaker; meaning not fully determined
  // akkimalsha likely = akkima (equal/fair) + nominal derivation -lsha
  "akkima", "akkimalsha", "akkimalshacho", "akkimalshanno",
  // cifa: "to force inside / be pressed in against one's will"
  // cifamme = 1pl "we being forced inside" (e.g. Sidama inside SNNPR without consent)
  "cifa", "cifamme", "cifano", "cifitino", "cifitanno", "cifanno", "cifate", "cifanteenna",
  // fuga: "suffocation / to suffocate" (fuganteenna = suffocation + conj. -enna)
  // NOTE: fuga means suffocation, NOT emergence/coming-out
  "fuga", "fugamme", "fuganteenna", "fuganno", "fugino", "fugatino", "fugate",

  // Passage 12: Sidama Flag, Colors, Emblems & Geometry (Kawachi 2007, Anbessa Teferra 2000)
  // gordaamo: "blue" (color on regional flag; gordaamu = masc. nom.; gordaamunna = conj.)
  "gordaamo", "gordaamu", "gordaama", "gordaamaho", "gordaamate", "gordaamunni", "gordaamunna",
  // shaalado / shaaladu: "thin / slender / narrow" (shaaladu = masc. nom. variant)
  "shaalado", "shaaladu", "shaalada", "shaaladote", "shaaladunni",
  // balaxa: "to get ahead of / precede / lead" (balaxate = purposive/infinitive -ate)
  "balaxa", "balaxate", "balaxanno", "balaxino", "balaxinohu", "balaxitino", "balaxxe", "balaxote",
  // heewisa / heewisama: "to compete" (heewisantanni = reciprocal converb "they competing")
  "heewisa", "heewisanno", "heewisama", "heewisamanno", "heewisantanno", "heewisantanni", "heewisamate", "heewisamino",
  // bakkalcho / bakkalchi: "star / morning star (Venus)" (bakkalchi = masc. nom./gen.)
  "bakkalcho", "bakkalchi", "bakkalcha", "bakkalchote", "bakkalchura",

  // Passage 13: Cultural/Constitutional Anthem & Vision Lexicon (Kawachi 2007, Anbessa Teferra 2000)
  // albillicho: "in the future / ahead" (orthography verified with geminate -ll-)
  "albillicho", "albillichonna", "albillichora",
  // ajuuja: "vision" (kaayyonna ajuuja = goal and vision)
  "ajuuja", "ajuujate", "ajuujara", "ajuujanna", "ajuujasi", "ajuujase", "ajuujanke",
  // filiqqisa: "to reflect / radiate" (filiqqissannota = 3sg.fem relative accusative)
  "filiqqisa", "filiqqisanno", "filiqqissanno", "filiqqissannota", "filiqqisate", "filiqqisino", "filiqqisitino",
  // hanqafa: "to embrace / encompass"
  // Note: hanqafe = 1sg/3sg.masc converb ("isi hanqafe"); hanqaffe = 3sg.fem converb (f+t -> ff: "ise/daga hanqaffe")
  "hanqafa", "hanqafe", "hanqaffe", "hanqafate", "hanqafanno", "hanqaffanno", "hanqafino", "hanqaffino",
  // tittirsha: "interpretation / elaboration / detail" (tittirshu, tittirsha, tittirshunni)
  "tittirsha", "tittirsho", "tittirshu", "tittirshunni", "tittirshaho", "tittirshate",

  // Passage 14: Traditional Culture, Luwa System & Fichee-Chambalaalla (Kawachi 2007, Anbessa Teferra 2000)
  // ayyaanto / ayyaantu: "astrologers / traditional lunar calendar time-keepers" (ayyaantu = nom. pl.)
  "ayyaanto", "ayyaantu", "ayyaantote", "ayyaantora", "ayyaantunni",
  // ayyaana: "holiday / celebration" (ayyaanaati = ayyaana + -aati copula)
  "ayyaana", "ayyaanu", "ayyaanaho", "ayyaanara", "ayyaanate", "ayyaanaati",
  // luwa / luwu: "Luwa traditional age-grade generational governance system" (luwu = masc. nom.)
  "luwu", "luwura", "luwute", "luwunni", "luwunna",
  // burisame: "traditional Fichee ceremonial dish (bulla & butter)" (confirmed with epenthetic -i-)
  "burisame", "burisamate", "burisamera", "burisamenni",
  // songo / songote: "council of elders / traditional assembly"
  "songo", "songote", "songora", "songonni", "songonna",

  // Passage 15: Agriculture & Traditional Cooperative Labor (Kawachi 2007, Anbessa Teferra 2000)
  // handaara: "sector / sphere / domain" (handaaraati = sector + -aati copula)
  "handaara", "handaaru", "handaaraho", "handaarate", "handaaraati", "handaaranna",
  // gurmu: "group / team / cluster" (distinct from gumu = fruit/seed)
  // gurmu gurmunni = in groups / collectively; gurmunni = ablative/instrumental
  "gurmu", "gurma", "gurmunni", "gurmura", "gurmubba", "gurmutenni", "gurmuno",

  // Passage 16: Public Health, Medical Care & Prevention (Kawachi 2007, Anbessa Teferra 2000)
  // qorophpho: "caution / precaution" (noun); qorophphi = 2sg imperative; qorophphe = 2pl imperative
  "qorophpho", "qorophphi", "qorophphe", "qorophphote", "qorophphora", "qorophphonni",
  // dhibba / dhibbu / dhibbi: "disease / illness" (dhibbu = masc. nom. "the disease")
  "dhibba", "dhibbu", "dhibbi", "dhibbate", "dhibbara", "dhibbanna", "dhibbasi",
  // hakime / hakimootu: "physician / medical practitioners" (standard single -k- confirmed by native speaker)
  "hakime", "hakimcho", "hakimoota", "hakimootu", "hakimootaho", "hakimootara",
  // hidha: "to buy"; hidhdhino = 3sg.masc middle ("he bought for himself"); hidhdhitino = 3pl ("they bought")
  "hidhdhino", "hidhdhitino", "hidhdhanno", "hidhdhe", "hidhdheennano",
  // afira / afi'ra: middle voice "to receive/get/find for oneself"
  // masculine: afirino; feminine: afidhdhino (r+t -> dhdh gemination confirmed by native speaker)
  "afira", "afirino", "afidhdhino", "afidhdhanno", "afidhdhe", "afidhino",
  // coyi'ra / coye: "to speak / say / talk"
  // coyidhdha = temporal converb "when speaking / as they spoke" (r+t -> dhdh)
  "coyi'ra", "coyi'ranno", "coyidhdha", "coyidhe", "coyidhdhe", "coyishi", "coyishiisha",
  // xinto: "foundation / base / cornerstone" (kaajjado xintote = strong foundation)
  "xinto", "xintote", "xintora", "xintonni", "xintonna", "xintu",
  // keeraancho / keerancho: "peaceful / righteous" (keeraancho dagooma = peaceful society)
  "keeraancho", "keerancho", "keeraanchu", "keeranchu", "keeraano", "keeraanote",
  // allaala: "to herd / tend livestock"; allaalaancho / allaalaanchu = shepherd/herdsman
  "allaala", "allaalanno", "allaalino", "allaalaancho", "allaalaanchu", "allaalaanotera",
  // marfe: "injection / vaccine / syringe" (standard medical term in everyday use)
  "marfe", "marfete", "marfenni", "marfera",
  // hayikkisa: "to water livestock / give water to drink" (derives hayikkissanno via s+t->ss)
  "hayikkisa",
  // Book 1 (2015 Regional Plan Execution Report): verified civic, economic & agricultural base lemmas
  "gumula", "uya", "jeefisa", "dhuka", "giwire", "taakise", "xaphooma",
  "sanade", "biddissa", "silancho", "silanchimma", "hanqafo", "mucci",
  "qajeelsha", "maamara", "maamarra", "koshsha", "cafaqu", "goonbillu",
  "toone", "milyone", "miliyoone", "litire",
  // Book 2 (Regional Council Proceedings): verified civic, legal & geographic lemmas
  "ripoorte", "bajeette", "ayirraddu", "fitihe", "worada", "woradda",
  "gatamarsha", "sheemaate", "asifaalte", "baarizaafe", "tayxe", "malga",
  "sa'u", "yitaata",
  // Book 3 (Grade 9 Sidaamu Afoo Official Textbook): curriculum & Fichaalla glossary lemmas
  "coyfooliishsho", "horoonsi'ra", "sufo", "misilsha", "gedensiidi", "fatilsha",
  "petiroleeme", "guuta", "bi're", "honcofo", "kooviid", "hay", "wo'naala",
  "qalo", "fidalsa", "borraatishsha", "seesi-kiiro", "qaalissamme", "maammaashsha",
  "diraama", "misilaano", "akkimale", "buha", "buruuxa", "buusa", "ca'lamaddi",
  "darbama", "dilaala", "elto", "gadacho", "hardisa", "hedeweelchimma", "hekko",
  "hurura", "huura", "hurguma", "injo", "kamala", "kiama", "lallawa", "laqqeta",
  "lifinxe", "mannihimma", "mua", "gea", "qoocca", "radha", "sumuda", "suudisama",
  "tareessa", "tuuta", "widiwoorra", "wiqiishsha", "ximbiiwa", "xoqola", "hasaawa",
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
  "amadisiisa", "shiqa", "lexxa",
  // Book 5 (Grade 1 Environmental Science - Qarqaru Sayinse Umi Kifile): clean curriculum lemmas
  "wodiido", "gobbaaydi", "guraaydi", "darawo", "arrawo", "culunqa", "su'niille",
  "tunsicho", "ga'ra", "fiqiiqa", "haayishsha", "haayishshira", "loosi'ra",
  "egena", "hegersa", "maareekka", "harishsha", "fiixoonsa", "xeertisa",
  "chooke", "doowircho", "heyyakko", "iwiiwe", "kuusama", "teeda", "meo",
  "hodhisa", "shimmaadda", "ahaaho", "ahaahe", "zebira",
  // Book 6 (Grade 2 Environmental Science - Qarqaru Sayinse Layinki Kifile): clean curriculum lemmas
  "taaysa", "fididdo", "bedeeda", "hiqqaqqama", "bacarraamo", "co'icha",
  "milaace", "hooncho", "kurraaze", "masigiida", "maxanxire", "qereqe'nicho",
  "shonte", "xaawula", "fixxa", "xagisa", "barrisa", "vaayrese",
  // Books 7-10 (Affini Gaazeexa Kiiro 1-4/2012 - Constitution, Affini Est., Executive Organs, Courts): canonical legal/gov lemmas
  "pirezidaanticha", "jeefisiisa", "ha'runsa", "ha'runso", "ha'risa", "roorreenya",
  "biilto", "kado", "yawo", "keedo", "hobbaate", "hobbanke", "baajjeette",
  "ku'laato", "ku'laancho", "hi'ra", "qaxxara", "qaxxaro", "qaxxarama",
  "ella", "istiraateeje", "soma", "qorqorsha", "so'ro", "uyno", "haaroonsa",
  "hasiishsha", "teesaancho", "foonqe", "aama", "gambisa", "mannooma", "miinja",
  "mootoonsa", "biiloonsa", "taqqa", "qoricha", "dandiisa", "bobbakka", "dagaallo",
  "dayrektere", "dayrektoreete", "institiyute", "ittisa", "milisha", "sektere",
  "ayyaaya", "ayyaayamaancho", "fitaabeere", "murrisa", "dhaaddo", "faffo",
  "mooraale", "nageya", "songaale", "woxarata", "woxaratto", "xa'mamooshshe",
  "bowirsa", "tidhama", "gatamara", "maakiro", "quraanyo", "waasa", "waaso",
  "islanchimma", "amaalaancho", "cinaano", "doora", "ho'la", "huno", "keeshsha",
  "lekkisa", "naqqaso", "odiitericha", "piresse", "seejjama", "su'naado",
  "ternovere", "toyatama", "wonsa", "kiiso", "kipha", "lallaba", "miiloomimma",
  "riqiwo", "shallago", "attama", "allaalsha", "baqqiima", "boodillaana",
  "diizayne", "dikki'ra", "fayinaanse", "fiizikaale", "ga'labbo", "gimaara",
  "gimaroota", "horoonsha", "huwanyo", "investimente", "istatistikse", "istaatike",
  "kaarkuleeme", "kalqooma", "kappitaale", "kominikeeshine", "komishineere",
  "maazzagaajja", "micco", "mittooma", "muishsha", "paakeeje", "pilaane",
  "qaxara", "qineesa", "woyyaawa", "xagishsha", "xintamooshshe", "keena",
  "lifixa", "massagooshshe", "cu'mo", "cufama", "file", "foliishsho", "fulo",
  "goofa", "registiraara", "xinxallo", "yekkeera", "yekkeerama", "buusama",
  "buusansa", "shiloota",
  // Books 11-17 (Affini Gaazeexa Kiiro 5-11/2012 - Judges, Attorney Gen, Police, Existing Laws, Auditor Gen, Ethics, Media): canonical lemmas
  "disipiliine", "akatoomme", "pirezidaante", "jeneraale", "komishiinere",
  "komishiinericha", "qorto", "qummeessa", "huluullo", "shiqisho", "borreesso",
  "damooza", "maaja", "geego", "woyyo", "saajine", "inspekitere", "komaandere",
  "suusa", "laanfe", "seejjo", "akisiyoone", "mallaada", "kibbansho",
  "maanuwaale", "qorophisha", "illaallisa", "illaallisha", "widhoworo",
  "bilchaante", "cirunkunni", "gumulsha", "ofiisere", "reekko", "booca",
  "fojo", "mootoomme", "fooreensike", "kaameera", "meedaliya", "rivaane",
  "fande", "awaawura", "finca", "gungumma", "ragira", "taqu", "biiloo'ma",
  "giddooyidi", "wo'millunni",
  // Conversational & Everyday Sidaamu (WAXAL / AfriVoice scripted audit): canonical stems
  "boohaara", "sicco", "ofollo", "caamma", "laalo", "baxisa", "uddira",
  "gitaare", "koatte", "seesa",
  // Sidaamu Afii Borqaalla (Alemu Kirba monolingual dictionary): verified canonical headwords
  "a'a", "aada", "aaddo", "aagintaawa", "aakkiyaa", "aakko", "aalo", "abbala",
  "abbalama", "abbi'ri", "abbooshsha", "abbooshshi'ra", "adaawo", "adakka", "adakko", "addaa",
  "addawaana", "addaxxa", "addimeelo", "adinyaamo", "adinye", "adula", "aduula", "aduulsha",
  "afaaffi'ra", "afaaleessa", "afaamo", "afalaama", "afaliito", "afi'raamo", "afigara", "afiido",
  "afircaamo", "afuduuda", "agabula", "agada", "agawo", "aggaa'ma", "aggaxxo", "agishsho",
  "agooda", "agoodaamo", "ahaa", "ahee", "ajiiffata", "ajuujisha", "akaakilte", "akaako",
  "akeeka", "akeekishsha", "akime", "akkaarri'ra", "akko", "alaada", "alaaka", "alallansha",
  "alamaajje", "aleege", "aleessa", "aleesso", "aljebira", "allaado", "alliiffata", "aluutete",
  "amalaamo", "amaliilla", "ambasaaddare", "ameeba", "ameessa", "amooma", "anato", "anko",
  "annaanni'ra", "annoo'ma", "annooma", "appappa", "arfaasa", "arfe", "arge", "argi'ra",
  "arguube", "ariiffata", "ariita", "arjajjaawa", "aroo", "arra", "arraajjicho", "arrasso",
  "arrishshaawa", "arshammo", "asalaawa", "ashaashudha", "ashaashure", "ashaashuro", "ashileette", "ashshiisha",
  "assaada", "assaado", "assaapha", "asuncho", "ataawo", "atakana", "atala", "atalaawa",
  "atileetikise", "atooma", "awaajja", "awaljigeessa", "awaraara", "awulcho", "awulo", "awuuta",
  "awuuto", "awuuwe", "ayiddoo'ma", "ayiddooma", "ayirro", "ayyaayyama", "ba'aassa", "ba'lata",
  "ba'raa'ra", "ba'raasa", "ba're", "baabayshiisha", "baadiibaado", "baagana", "baaje", "baajeete",
  "baajjiyaa", "baakara", "baakko", "baakteeriya", "baaliiqa", "baalooma", "baananturre", "baancaamo",
  "baandeela", "baaqqo", "baararraa'ma", "baaruda", "baashallicha", "baashe", "baasima", "babbicha",
  "baca", "bacare", "baccarra", "bacce", "baccicho", "bace", "bachuura", "badado",
  "badaxxa", "baddaa'ma", "baddaamo", "baddo", "bagaaleessa", "bajja", "bakala", "bakkaafa",
  "bala", "balba'la", "balba'laancho", "balba'latticho", "balguda", "balkaassa", "ballicha", "balloo'ma",
  "banbantaawa", "banbanto", "banda'licho", "bangago", "banqalata", "banxitaassa", "baqaaqa", "baqo",
  "baqqeessa", "baqqoo", "barada", "baragaajje", "barago", "barbada", "barbadaawa", "barbadeessa",
  "barcinshiisha", "bardaafe", "bargaawa", "bargoo", "barimoolla", "barkicha", "barmeelle", "barmeexa",
  "barshaataamo", "barxaxxaamo", "bashila", "bashilsha", "basso", "bataskaana", "battaawa", "baxa",
  "baxifata", "bayirroonye", "be'neere", "be'ro", "beche'naama", "beddisa", "beebbaataamo", "beedda",
  "beedho", "beehache", "beehansho", "beenzile", "beesho", "beettoo'ma", "beewashsho", "beldeeqa",
  "belelleqa", "bexa", "bexansho", "bexena", "bexenama", "beyaa", "bi'ra", "bibbicama",
  "bibbida", "bidhachisha", "bidhata", "bidho", "bido", "biibba", "biimbaawa", "biinne",
  "bijaaja", "bijaajaamma", "bijaajaammo", "bijaajisha", "bijaajo", "bikkado", "bilcheessa", "bilico",
  "bilille", "billaacha", "billaalla", "billaallisa", "billiqqe", "billiqqicho", "biqa", "biqila",
  "biqo", "birbinya", "birdiiffata", "birrasoodi", "biskileete", "bitaamo", "bitima", "bitimaayyo",
  "bixaala", "bixinxira", "bo'roosha", "bobbaasa", "bobboca", "bobbocama", "bobboodda", "bobboodo",
  "bocaasa", "boco", "bocolooqa", "bocolooqisa", "bocolooqo", "boddicha", "bodha", "bogge",
  "bohoohe", "bokkoola", "bokossa", "bolbola", "boloccaame", "bolocco", "bolotte", "bomba",
  "bonkooyye", "bonqoqa", "boo'na", "boo'naaleessa", "boo'raawa", "boo'reessa", "booddala", "boola",
  "boolaqi'ra", "boolinge", "boolo", "boombiicho", "boorraso", "booshaala", "booshasha", "boowe",
  "boowila", "boowilaama", "boowilcho", "booxaara", "booxxaawa", "booxxi'ra", "booxxisa", "booxxo",
  "boqa", "boqachisha", "boqama", "boqata", "boqicho", "boqo", "bora", "borca",
  "borojje", "borojjicho", "borojjimma", "borontaawa", "boroora", "boroorsha", "borqaalla", "borqama",
  "boshsha", "bottaa'ma", "bowa", "bowanye", "boyina", "boyyoda", "bu'ra", "buchaacha",
  "bukaamma", "bukeessa", "bukkicha", "bukukkaama", "bulaaso", "bulbula", "bulbulaancho", "bulbulama",
  "bulduuqa", "bulgicha", "bulgo", "bulleessa", "bulluuqa", "bulluuqishi'ra", "bulluuqo", "buluulaa'ma",
  "buluushsha", "bunuu'ne", "buqqa'a", "burbuxxo", "burcuqqo", "burde", "burdicho", "burduuqa",
  "burduuqama", "burqa", "burqisa", "burquuqa", "burquuqama", "burraaqa", "burushe", "busaawa",
  "buseessa", "buttali", "buttiyye", "butucha", "bututa", "buufaraamo", "buujja", "buushasha",
  "buutaamo", "buuto", "buuyyaaleessa", "buuyyicha", "buwa", "buwano", "buxa", "buxo",
  "buxuqqama", "ca'usha", "caabba", "caabbe", "caabbisha", "caabbishi'ra", "caaccaawa", "caaccaawaancho",
  "caacce", "caacceessa", "caacuricho", "caacurre", "caakka", "caakkaawa", "caakkeessa", "caakko",
  "caala", "caalshiisha", "caamoola", "caangaawa", "caange", "caangi'ra", "caangisha", "caaqa",
  "caaqisa", "caaqo", "caaqqo", "caaqulama", "caarsa", "cabba", "caca", "caccafo",
  "cagaaga", "cage", "cahe", "cala", "calaala", "calallaqa", "calallassa", "calallii'ra",
  "calalloo", "calanqicho", "calcala", "caliishsha", "callichu", "canca", "cancaaleessa", "cancana",
  "cancanama", "canfo", "cangafa", "cangafo", "cangalaasa", "caqaamurra", "caqaamurrisa", "caqaamurro",
  "caraame", "care", "cawa", "cawaqa", "cawaqaancho", "cawata", "cawe", "ce'o",
  "cee'ma", "cee'maaleessa", "cee'maawa", "cee'misha", "ceeggifata", "ceekkata", "ceellaga", "ceeqa",
  "celleeqqata", "celleqqisa", "celleqqo", "cenneeqa", "cennenna", "cenqeera", "cenqeeraame", "cenqerricha",
  "ceqera", "chaachaara", "chaachaarre", "chenche", "chichibba", "chinga", "chirchife", "ci'le",
  "ci'ma", "cibba", "cibbi'ra", "ciccira", "cicha", "cichi'ra", "cidha", "cigile",
  "cigilfata", "cii'ma", "cii'male", "ciico", "ciigga", "ciiggaadda", "ciiggado", "ciiggisha",
  "ciiqa", "ciiqqala", "ciira", "ciiraawa", "ciirsa", "ciisa", "cila", "cilaatte",
  "cillaaqqata", "cimba", "cimeessa", "cimeeyye", "cimimma", "cina", "cinca", "cincaaleessa",
  "cincciqineette", "cinco", "cinfa", "cingaa", "cingiishsha", "cingiishshi'ra", "cingoo", "cipheessa",
  "ciriqa", "cirqooyya", "cirracha", "cirrachaame", "cirre", "cirriiqata", "cirriiqo", "cita",
  "citaa'ma", "cittaa'ma", "citto", "ciwaa", "ciwee", "cochi'ra", "codho", "colloqqisa",
  "coo'ma", "coomaaleessa", "coomaaleette", "coommallicho", "coommille", "coonsa", "coqoomurru", "cora",
  "corama", "coro", "corqa", "corqaayye", "cowora", "coworo", "coyi'rammicha", "cubbaataamma",
  "cubbisha", "cucco", "cufa", "cufo", "culunqaamo", "cuma", "cumaawa", "cumiweelo",
  "cuqqaala", "cuqqaalama", "cuqulliisa", "cururreessa", "cuu'a", "cuukkisiisi'ra", "cuunca", "cuunjuma",
  "cuuqa", "da'muula", "da'muulcho", "da'muulla", "daa'ra", "daa'ratayisa", "daafa", "daanda",
  "daandiicho", "daanilla", "daanillicho", "daaqa", "daashsho", "daaxaxa", "dababbara", "dacco",
  "dadho", "dafa", "dagaada", "dagaado", "dagaaga", "dago", "dagoo'ma", "dahaawa",
  "daheessa", "dama", "damboowa", "damboowisa", "dammaqa", "damuuncho", "danda'le", "danda'licho",
  "daneessa", "danqicha", "daqo", "daraafisa", "daraanqa", "daraanqama", "darawiweello", "darawoo'ma",
  "darawoonye", "darba", "darmicho", "darsha", "darshe", "dasso", "dawaawano", "dawaayye",
  "dawaayyicho", "dawe", "dawisa", "dayyaasa", "dee'a", "dee'o", "dee're", "dee'riicho",
  "deensallo", "dereera", "dewee'la", "dewee'lo", "dhaabbanyoote", "dhabbasa", "dhadhama", "dhadhamaqasa",
  "dhangoo", "dhankaakka", "dhanqo", "dhawana'a", "dhawanaasa", "dhiibbaaleessa", "dhiibbe", "dhiibbifata",
  "dhikka", "dhinqa", "dhiqa", "dhudhukata", "dhudhussa", "dhudhuufa", "dhugicha", "dibbicha",
  "dida", "dii'ro", "diiddo", "diiddoga'na", "diikkaawa", "diikkaawe", "diikkeessa", "diinagaawa",
  "diinoo'ma", "diinqo", "dikito", "dilaqqeho", "dilgo", "dilleessa", "dimajjaho", "dindi'micha",
  "dinqa", "diqillo", "diqqeeffata", "diqqeessa", "dirbawa", "diriiffata", "disippiliine", "dissaawa",
  "ditolino", "diwo", "dixa", "do'naawa", "do'nicha", "dobobbola", "doggoma", "dogoda",
  "dogoggora", "dolliyaa", "dolola'a", "dooda", "doofaara", "doofaarre", "doogiweello", "dooma",
  "doongillicho", "dooniyya", "doowiro", "dooyya", "doqqa", "dora", "dowaa", "du're",
  "ducco", "duchisha", "dufuce", "duga", "dukkaadure", "dukkuu'rama", "dukkuurri'ra", "dula",
  "dulleessa", "duma", "dunqulleessa", "dussicha", "duta", "duu'ra", "duufa", "duuga",
  "duugge", "duuka", "duuwaaleessa", "duuwo", "duuxa", "duwa", "duwachishi'ra", "duwata",
  "duxa", "edderama", "ededdicha", "edha", "eecci", "eega", "eelo", "eemaro",
  "eewo", "efeleqo", "effeela", "effeelama", "effi'ra", "effo", "ejja", "ejjeetaancho",
  "ela", "elansho", "eleeto", "elekitirike", "epha", "erecco", "ereeramo", "ergeeshine",
  "ergegga", "fa'la", "faaca", "faaci'ra", "faaco", "faanchata", "faasho", "faasiiqa",
  "faca", "fafa", "fagaara", "fagaata", "fajja", "fakkana", "fakkansa", "fakkansha",
  "fala", "falo", "fanfana", "fanfe", "fanqala", "fanqalo", "farcacco", "farici'ra",
  "farqo", "farriyaa", "farro", "fataassa", "fatta'a", "fe'ra", "feceleeqa", "fedha",
  "feeffado", "feexi'ra", "felfe'la", "felfe'licho", "fenjeejja", "feshe'o", "fexeelle", "fida",
  "fiica", "fiici'ra", "fiida", "fiiga", "fiila", "fiileessa", "fiiqa", "fiiqatto",
  "fiiqo", "fiiqqe", "fiiqqisa", "fila", "findiriiqa", "finniissa", "finqila", "finxirame",
  "firinxaawa", "fishsha", "fittii'la", "fittiifata", "focoqa", "fokkifata", "fokko", "fondoga",
  "fonte", "foo'la", "foo'lata", "fooca", "fooco", "foocofooca", "fooda", "fooggala",
  "foola", "fooleessa", "foondila", "formaatoore", "forto", "fota", "foxxoora", "foxxoorata",
  "fucuruuqa", "fuda", "fuduucha", "fuggoo", "fulashsho", "fulchaata", "fundula", "fundulama",
  "funnuggiyaa", "furduggiyaa", "furfura", "furfuraame", "furgaasa", "fushshaato", "fushsho", "futtana",
  "fuuffa", "fuula", "fuuqqo", "fuutto", "ga'ma", "ga'rafa", "ga'ro", "gaa'la",
  "gaa'lo", "gaabbo", "gaaca", "gaacama", "gaacheenaamo", "gaaco", "gaacoga'na", "gaada",
  "gaaddicha", "gaafa", "gaafe", "gaafigale", "gaagocha", "gaagochaamo", "gaagura", "gaagurtaamo",
  "gaagurto", "gaakko", "gaamaara", "gaamaareessa", "gaamaarsa", "gaamaarsaancho", "gaamaarsha", "gaambeela",
  "gaangeessa", "gaanjurre", "gaarreessa", "gaatta'laamo", "gaattaa'la", "gaattaa'lo", "gaccaamo", "gaccaawa",
  "gacco", "gadadaa'ma", "gadansaawa", "gadiida", "gadiide", "gadiidisa", "gadiido", "gaduffa",
  "gaffima", "gaga'o", "gagagana", "gaggassa", "gaggawisa", "gajaajja", "gajaajji'ra", "gajaajjisha",
  "gajaajjo", "gajafa", "gajafisa", "gajafisiisa", "gajafo", "galaaffachisha", "galaalcha", "galaalcho",
  "galaasa", "galado", "galagalcha", "galawaa'ma", "galcaaca", "galcha", "galchama", "galchamme",
  "galfachisha", "galfato", "galjaajja", "gallaajama", "galo", "galteessa", "galtiweela", "gamacco",
  "gamasseero", "gammallaa'ma", "gammoojje", "gammoojjicho", "gammuuchisha", "gammuuta", "gammuutisa", "gammuuto",
  "ganansho", "ganda", "gangalachisha", "gangalcha", "gangalchama", "gangalchisha", "gankicha", "gankisa",
  "gansha'laame", "gansha'laawa", "ganshaamma", "ganshaamo", "ganyala", "ganye", "garbabboo", "gardaama",
  "gariweelsa", "garmaama", "garmajjii", "garmajjiinni", "gasasseero", "gatantarre", "gatantarsa", "gatato",
  "gattaa'ma", "gatto", "gawa'la", "gawala", "gawalo", "gayyoole", "ge'recho", "ge'reewo",
  "geccisha", "gede'no", "geedaawa", "geeqa", "geeraarre", "geeraarsha", "geereerama", "geexa",
  "geleelo", "gelege'la", "gelfa", "gelfeeffa", "geljeejja", "gellessa", "gerba", "gerbeca",
  "gerbecaawa", "gerbicha", "geso", "gesoo'ma", "geyyo", "gica", "giddeessa", "giddoyido",
  "gidilla", "giggishsho", "gigissa", "giinge", "giingeeshsha", "giingeessa", "giiraato", "gilaase",
  "gilla", "gillaamo", "gilqa", "gilqisa", "gimare", "gimbo", "gina", "gindilla",
  "gingila", "ginyisha", "giraafe", "girde", "gishaa'ma", "gishe", "gishinshira", "gishsha",
  "gishshi'ra", "gita", "gitaa'ma", "giwaa'ra", "giwaata", "giwisi'ra", "giwo", "giwooda",
  "go'la", "go'ra", "goddiicho", "goddoo", "godigolbo", "godooddo", "godooshiisha", "godoshshiisha",
  "godowaamo", "godowakisi'ra", "godowatuma", "godowudaa", "godowugata", "godowukiso", "goffisa", "gofoffola",
  "gogaba'a", "goggoxxo", "gogifata", "gogiweela", "gogiweelle", "goji'ra", "gojo", "golja",
  "gollo", "gombicha", "gombo", "gomboowo", "gombsama", "gomma", "gommisa", "gomoorcho",
  "gondoodha", "gonnocha", "gonofa", "gontima", "gonyonyaa'ma", "gonyonyaame", "gonyonyo", "goo'ra",
  "goo'raana", "goo'ro", "gooda", "gooddi'ra", "gooddo", "goofo", "googgolaame", "googgoolo",
  "goola", "goolaqasa", "goole", "goollo", "goomaara", "goomido", "goomishsho", "goosha",
  "gopha", "gorba", "gorongoro", "gororo", "gorraasa", "gorro", "gorto", "gosha",
  "goshoosho", "gosooma", "goto", "goyinqe", "goyinqiicho", "gu'ruffiyaa", "gubba", "gubbo",
  "gucha", "guchaame", "gudaagundo", "gudha", "gudho", "gudunfa", "guduraame", "guffaamma",
  "guga", "gugachisha", "gugahe", "gugeessa", "guggushsha", "gugguufa", "gugurto", "gujjaame",
  "gujjidamo", "gujjo", "gujuujje", "gukka", "gullee", "gulluudo", "gumaaxxa", "gumagede",
  "gunfaara", "gunfaaraamo", "gunnicha", "gurachaawa", "gurachisha", "gurba'neessa", "gurba'neette", "gurbe",
  "gurda", "gurkeessa", "gurraacha", "gursuma", "gursumimma", "guru'mee", "gurumaacce", "gurumba",
  "gurumbisa", "gurumbo", "gurura'a", "gussa", "guticha", "gutimaro", "gutisu'ma", "gutu'ma",
  "gutumo", "guu'micha", "guula", "guunge", "guungeessa", "guungo", "guunjo", "guuqa",
  "guuqo", "guura", "guwuursha", "ha'la", "ha'ruma", "haa'ra", "haa'ri", "haada",
  "haafato", "haammachiisha", "haancaaro", "haanci'ra", "haanci'raano", "haanco", "haanxa", "haanxe",
  "haanxicho", "haaqii'ra", "haareessa", "haariimo", "haato", "haawiissa", "haawiitto", "habbarraa'ma",
  "habbarro", "habbo", "haculubba", "hadaddisa", "hadaddiyaa", "hadaddo", "hadassiyaa", "hadho",
  "hafare", "haffarra", "hafura", "hafuraa'ma", "hafuraamo", "hafuraawa", "hafuuraa'ma", "haga",
  "hagaaga", "hagaago", "hagala", "hagiidhaamo", "hakankarre", "hakkiillicho", "hala'lisha", "halaaqa",
  "halansho", "halcha", "hallaaqqata", "hallansha", "hallanshi'ra", "hamaamukko", "hamaraame", "hamaraamo",
  "hamaraaro", "hamasaama", "hamashshaa'ma", "hamashshaamo", "hamashshaawa", "hamaso", "hamii'ni", "hammammisa",
  "hammammoota", "hammeenna", "hamuruurra", "hamurxe", "hancaadha", "hancaara", "hancaarsiisa", "hanchaacha",
  "hanculuulle", "handa", "handuruffiyaa", "hanfala", "hangaadha", "hangaara", "hangaare", "hangaarsiisa",
  "hankaashsha", "hannilla", "hanniyya", "hanokada", "hanqa", "hanqaaleessa", "hanqaaleeyye", "hanqachisha",
  "hanqata", "hanqoocca", "hanqoolla", "hanshaqicho", "hanshuluulle", "hantura", "hanukkiyaa", "hanxishshi'ra",
  "hanxishshiisha", "hanxishsho", "haphata", "haphayyo", "haqa", "haqaaqa", "haqale", "haqaqqaala",
  "haraqeessa", "hararraa", "harcaasa", "harceeno", "harda", "harfa", "harfaawa", "harfeessa",
  "harkisa", "harkitte", "harkummaawa", "harkumme", "harridiidda", "haruuma", "hashashshi'ra", "hashshiishi'ra",
  "hasiiso", "haso", "hatattama", "hatatti'ra", "hattoontilla", "hawaaxama", "hawanda'a", "hawandaasa",
  "hawaqa", "hawaqi'ra", "hawaqisa", "hawara'a", "hawuursha", "hawuursiisi'ra", "hawwuyaa", "haxa",
  "haxaara", "haxaaraancho", "haxicha", "haxichaamo", "haxirigga", "haxuula", "hayyaaxxa", "hayyeessa",
  "hayyoo'ma", "he'eessa", "he'la", "he'ma", "hebbisa", "hechemmo", "heefiicho", "heerriicho",
  "heerro", "heesagisa", "heesagisiisa", "heeshshiyaa", "heessaawa", "hekkifata", "hela", "heleqqeessa",
  "heleqqo", "helfeyaa", "helliicho", "hello", "helo", "hembeela", "hembeelama", "hembeelo",
  "hemmemmisa", "hengeddicho", "heqeeqa", "heqeeqama", "heqeeqamme", "heqoosiyya", "heqqifata", "heqqo",
  "herrega", "hi'richaamo", "hidda", "hiddanaawa", "hiddanneessa", "hiddo", "hifa", "hifachiisha",
  "hifante", "hiifa", "hiifama", "hiinca", "hiinxa", "hiinxaawa", "hiinxi'ra", "hikikkeete",
  "hikikkisa", "himano", "himbirricho", "himimmeette", "hinciiccawa", "hinda", "hindaa", "hindiiddaame",
  "hinkaa'ma", "hinkaame", "hinkii'la", "hinkiweela", "hinoonti", "hinshiiraa'ma", "hinshiiraamo", "hinshiircho",
  "hinshiiro", "hintiiffa", "hirraamo", "hirriggiyaa", "hisachisha", "hisanyoote", "hisataa'ma", "hisataamo",
  "hixamanya", "hixamanyaawa", "hixamanyiweela", "hixamanyo", "hixamanyoote", "hiyyeyye", "hobbeessa", "hobbeette",
  "hobbiyaa", "hoccaawa", "hoccoolla", "hoccoollaamo", "hodho", "hodooda", "hofofa", "hoga",
  "hogoofa", "hokkola", "holboqa", "hombobolatte", "homboosha", "homborokkaa'ma", "homborokke", "hommooqa",
  "hommooqi'ra", "honce", "honkoolaamo", "honkoolo", "honqooqicha", "honqooqimma", "honqooqitte", "honqooqqaa'ma",
  "hooffayidi", "hooffillaanna", "hooffille", "hoogima", "hooja", "hookko", "hoolimmiicho", "hoolticha",
  "hoopha", "hoophe", "hoophuwa", "hoora", "hootayyo", "hoowa", "hoowiissa", "hoowo",
  "hophe", "hoqa", "hoqado", "hoqooqa", "hora", "horga", "horjooqa", "horjooqata",
  "hornyaamo", "hornyo", "horoo'ma", "horooma", "horoonxe", "horooxama", "hoshonshora", "hoshoonshe",
  "hoshoosha", "howolo", "howoloola", "howoowe", "hoxa", "hoxama", "hoxooxa", "hu'luffa",
  "hu'luffaamo", "hu'misa", "hu'mo", "hu'na", "hu'ra", "hu'ruffa", "hubbo", "hucubbula",
  "hucubbulsa", "huddeela", "huddeelama", "huddeelamaancho", "hudiissa", "huduuda", "huduudama", "huduuxxa",
  "hufa", "hufano", "huffa", "huffanna", "huffannaawa", "hufisa", "hulfa", "hulfama",
  "hullaamo", "hullee", "hulma", "hunduruurro", "hunfe", "hunkaa", "hunkaammo", "hunquffiyaa",
  "huqqata", "hura", "hurashsho", "hurgufa", "hurgufama", "hurro", "hurshuuqa", "huru'ma",
  "hussa", "hussicha", "huta", "hutisa", "huu'maticho", "huuffaawa", "huuffisa", "huuffo",
  "huummo", "huunca", "huuncaancho", "huuncamme", "huunfa", "huunfama", "huunfamu", "huuwisa",
  "huuxama", "huwachisha", "huwato", "huwwaa", "huxuuxama", "huxuxxisa", "ichima", "idayicho",
  "idda", "iddiwaaqa", "ifaajje", "iibbisha", "iibbo", "iilaalaamma", "iillado", "iimillicho",
  "ikkashsho", "ilbiisa", "illaalaame", "illemoola", "illimurcho", "ilmicho", "ilmo", "ilo",
  "iltaa'ma", "iltaama", "injaa", "injaawa", "innaare", "ira", "irba", "irbama",
  "irbamme", "irbamo", "irra", "irraawa", "irraawisa", "irraawo", "irsho", "ishiishaa'ma",
  "ishiishaamo", "ishinsha", "ishsho", "isilaa'ma", "isilaanticha", "islaansa", "itigiba", "iwicho",
  "iwiipha", "iyyaqqa", "jaala", "jaalloonye", "jaaloo'ma", "jaalooma", "jaama", "jaambe",
  "jaambille", "jaammisa", "jaammiyaa", "jaammo", "jaanjura", "jaanjuro", "jaanjursa", "jaano",
  "jaansa", "jaaroota", "jaarrega'na", "jaatanaawa", "jaatane", "jaawa", "jacca", "jaccaancho",
  "jaddaawa", "jaddeessa", "jaga'licha", "jaja", "jajaancho", "jajifata", "jajjarre", "jajjarsa",
  "jajjiweela", "jajjo'ma", "jajo", "jalaanni", "jallaaga", "jallaageba'a", "jallaagisa", "jallaange",
  "jallicha", "jallo", "jalto", "janansho", "janje", "jarana", "jarricha", "jarrisa",
  "jarse", "jawaawurra", "jaweenna", "jaweessi'ra", "jawoo'ma", "jecha", "jeeja", "jeennate",
  "jejifata", "jejisha", "jejishira", "jejisi'ra", "jenje'mo", "jenna", "jeyilaana", "jibbaata",
  "jifa", "jiga", "jigana", "jige", "jigeeyye", "jiila", "jiilsa", "jima",
  "jinne", "jiraafe", "jiroo'ma", "jobbisa", "jobbiyaa", "jobbola", "jobbolcho", "jolbe",
  "jooga", "joogimma", "joogisha", "joonja", "joonjoora", "juula", "ka'ma", "ka'raa",
  "ka'raama", "ka'raawa", "ka'ree", "ka'riisa", "kaa'a", "kaa'aanni", "kaachisha", "kaada",
  "kaandiira", "kaarraa'ma", "kaarraamma", "kaarraamo", "kaato", "kaawo", "kaayyaata'ma", "kaayyaataamo",
  "kaayyoo'ma", "kaayyoonsa", "kachaachama", "kafa'na", "kafano", "kafaratta", "kajjeela", "kajjeelaancho",
  "kakka'a", "kakkaxxa", "kakkayisa", "kakkeette", "kala", "kallacha", "kamalo", "kancaassa",
  "kancaawa", "kanceessa", "kanchafarcho", "kanchafare", "karjabba", "karkarsa", "karsiburduuqo", "kashaara",
  "kashaaro", "kashaarsa", "kashee", "kashsheessa", "kawajjaa'ma", "kawajjaamo", "kawoote", "kaxxa",
  "kee'ma", "kee'mado", "kee'mille", "kee'misa", "keeraawa", "kelleshsha", "kelleshshicho", "kelta",
  "kendedde", "kibba", "kibbeessa", "kibbo", "kica", "kicaamo", "kice", "kiffifo",
  "kifiifa", "kii'la", "kiifaancho", "kiifaasincho", "kiifatto", "kiila", "kiilsiisi'ra", "kikki'la",
  "kikki'licho", "kila", "kilkila", "killa", "killo", "kinnaa'ma", "kiso", "kitima",
  "ko'o", "ko'risha", "ko'rishama", "ko'rishamme", "ko'ro", "kobila", "kocha", "kofa",
  "kofo", "koforotta", "kokkaa'ma", "kokkaamo", "kolba", "kolbama", "kondooro", "kontiriita",
  "kooca", "kooco", "koodha", "kooffiichaame", "kooffo", "kooka'a", "koonkoona", "koonkoonaamo",
  "koopha", "kooshima", "kooticha", "koottala", "koottalo", "koowee", "koowo", "korma",
  "koro'niisa", "koroora", "korowo", "korronco", "kossi'ra", "kotticha", "koyisi'ra", "ku'lo",
  "kubba", "kubbo", "kudaada", "kuduma", "kudunsa", "kukkiyyaato", "kukkuto", "kunseena",
  "kunuune", "kurke", "kurkura", "kurkuraancho", "kurkurama", "kurkurisiisa", "kurteena", "kurteensa",
  "kuttuwama", "kuttuwisiisa", "kututuutto", "kuukke", "kuuso", "la'aato", "laafa", "laaffisa",
  "laaffisaawa", "laafisa", "laaga", "laaleessa", "laamuxo", "laansha", "laanshaawa", "laanshe",
  "laaqa", "laaxa", "laayyaawa", "laayyeessa", "laayyo", "labbalicha", "laca", "ladda",
  "lade", "ladicho", "laficha", "lafo", "lagidda", "lago", "lakkicha", "lakko",
  "lammacha", "lankaasa", "lanqaxa", "lanqaxama", "lanqaxo", "laqqa", "lasaawa", "lashsho",
  "lawaawa", "lawaawaancho", "lawo", "leda", "leellado", "leellisho", "leello", "leenjisha",
  "leenqisa", "leenqo", "leephisa", "leepho", "leeshsho", "leettafe", "lekkaallo", "lela",
  "lellenqa", "leqexa", "liida", "liikkaawa", "liiqeessa", "liiqo", "lillaa", "limixaawa",
  "limixeessa", "liphisa", "lipho", "liqii'ra", "liqinsa", "lisha", "lita", "loddo",
  "lodoocha", "loja", "lola", "lollobba", "lollonca", "lollonga", "lollongisa", "lolloqa",
  "looga", "loolaqa", "loolaqisa", "loollaawa", "loolle", "loomica", "loowa", "loqoxa",
  "losso", "loxomba", "lubbiqaleessa", "luchuma", "lufa", "lugaama", "lugumo", "luka",
  "luko", "lukuuka", "lullicha", "luncaawa", "lunfe", "lungo", "luu'lo", "luula",
  "luulakko", "luuxa", "luuxxicha", "luuxxo", "luwo", "luxupha", "luxuwa", "luxuwaancho",
  "ma'la", "ma'no", "ma'ree'ra", "maa'reekka", "maafa", "maafama", "maafisa", "maafo",
  "maala'lo", "maanaamo", "maangeera", "maarraawe", "maasaawa", "maasho", "maasoola", "maaxa",
  "maaxaana", "maaxansho", "maaxxaara", "maaxxaaraancho", "maaxxama", "macafarra", "macalaaqa", "macalaqqisa",
  "macaqqisa", "maccaamo", "macciweela", "macco", "maccoona", "madarsha", "madiissa", "magaaddisa",
  "magaaddo", "magaala", "magada", "magadama", "magalaale", "magansi'ra", "maganye", "maganyi'ra",
  "maganyoote", "magaxxa", "majjaha", "makko", "makkookkama", "malapha", "maliissa", "malka",
  "mallo", "malticha", "malxaaqa", "malxaaqicha", "malxifata", "manaadaawa", "manaadda", "manaado",
  "manca'a", "manchaame", "mandiida", "mangoo", "manniweela", "mannoo'ma", "mantiliilla", "manxaqqo",
  "maqee", "maqiissa", "maqiissaamo", "maqissa", "maqoo", "maqqaalla", "maqqaallo", "maraaca",
  "maraco", "mararro", "mararsha", "marmara", "marooda", "masifata", "masillaawa", "maso",
  "maxa", "maxaabirre", "maxallo", "maxama", "maxaqoonye", "maxaro", "maxiila", "maxxa",
  "maxxaagga", "maxxaggama", "maxxana", "maxxanne", "maxxansa", "maxxansiisa", "maxxicho", "me'ra",
  "me'retticho", "mecceerra", "mecheecha", "mechella", "meddisi'ra", "meecca", "meeccama", "meecci'ra",
  "meellu", "meentima", "meessiisi'ra", "meessoonsa", "meexa", "meexxaqe", "melega", "melegisa",
  "melxeeqa", "melxeeqisa", "mereersi'ra", "mi'lisa", "mi'lo", "micciira", "micciirama", "miciica",
  "miciqisha", "midadda", "midashsho", "middicha", "midisiisi'ra", "migira", "migirsiisa", "mii'na",
  "mii'ra", "miica", "miilooma", "miina", "miirre", "mikitaamo", "mikitaweela", "miliqa",
  "miliqisa", "miliqo", "milke", "milleessa", "mimmida", "miniwaado", "miniweela", "miqa",
  "miqichaamo", "miqilaalla", "miqo", "mircaa", "mirciishsha", "mirga", "mirmirtaamo", "mirmirto",
  "mirqaaqqa", "mirriga", "misado", "misashsho", "misha", "misingila", "miso", "misso",
  "mitii'maawa", "mitiimaammo", "mitowote", "mitteegge", "mittiga", "mittigala", "mittigo", "mittoonsa",
  "mixa", "moggo", "mogolaamo", "mogole", "mogoloolla", "mohe", "mokkollo", "mokkookka",
  "mokkookkamme", "molola", "molxooqa", "molxooqo", "mommodda", "mommoddaawa", "mommoddisa", "mooca",
  "moodha", "moofa", "mooga", "moogisiisa", "moogo", "moonfe", "mooqqa", "mooqqo",
  "moqonqora", "morgoggeenya", "morka", "morkama", "morke", "morondisa", "moroodisa", "morootta",
  "morroggisa", "morroggo", "moshoshshola", "moxoqona", "moye", "mu'lisa", "mu'ra", "muccicha",
  "mucco", "muccuura", "muce", "mucha", "mudda", "mududdicha", "mududdimma", "mududdo",
  "mudukko", "muffeessa", "mufficha", "muga", "mugaaleessa", "mugano", "mujajjee", "mukka",
  "mukkure", "mukkuurraamo", "muliissa", "mullaa'ma", "mullaagaancho", "mulluuga", "mulluugo", "mulmu'le",
  "mulmu'licho", "mulqa", "mulxuqqisa", "mummuuxa", "mundaa", "munnuuqa", "munyuuqa", "muqa",
  "muqaaqa", "muqaaqe", "muqaaqicho", "muqullicho", "muqullo", "muqunuuna", "muquqqaala", "muquuqa",
  "muraamurricha", "muraasa", "murci'ra", "murgaawa", "murqicho", "murso", "mushuruuqa", "musso",
  "muta", "muttaara", "muttaarimma", "muummicha", "muunyalaamo", "muunyalaawa", "muunyale", "muuqa",
  "muusageessa", "muushsho", "muuxa", "muuxxa", "muuxxisa", "muxa", "muxi", "muxxicha",
  "na'ra", "na'raawa", "naacha", "naada", "naafa", "naaficha", "naanfe", "naannaame",
  "naannaawa", "naanni'ra", "naaxxaaleessa", "nadde", "nafarsi'ra", "nageessa", "nageessaancho", "nageesso",
  "naggo", "namo", "namooma", "naqa", "naqarsaamo", "naqarsaawa", "naxurtaamo", "naxurte",
  "neeqqa", "netticha", "netto", "niga", "nigaarraamma", "nigaarro", "niggaamma", "niixa",
  "ninkenee", "ninkeneera", "ninkeneewa", "nuuge", "nuunne", "nyaa'a", "nyammiweela", "nyerricha",
  "nyogoore", "ocholoone", "oddoola", "odolcha", "ogoo'ma", "okka", "okkole", "okkoshaama",
  "okkote'e", "okonkora", "okonkorsa", "oksijiine", "olansho", "olka", "olooqa", "omolchisha",
  "onaawa", "oncha", "onfoolla", "onkoleessa", "onna", "ontawoo", "oo'a", "oola",
  "ooshsho", "ooshshu", "ooyeessa", "ora'a", "orda'miicho", "ordaamma", "ordaamo", "ordichaamo",
  "oroogeessa", "oroogeeyye", "ortaawa", "ortiweela", "osolo", "otila", "otokona", "otokonsa",
  "otoottaame", "owaamansha", "owaanye", "qa'aanna", "qa'la", "qa'ma", "qa'mama", "qa'mi'ra",
  "qa'misa", "qa'misaancho", "qaaga", "qaallicha", "qaamo", "qaanda", "qaandaamo", "qaandaawa",
  "qaandi'ra", "qaanqata", "qaanqo", "qaaqiissa", "qaarda", "qaata", "qaaxo", "qaca",
  "qacale", "qaceette", "qachaa'ma", "qacifata", "qacifataancho", "qacifatama", "qacifato", "qacino",
  "qaco", "qadaaddo", "qadaawula", "qadaawulo", "qadha", "qafado", "qajeela", "qalaadaanna",
  "qalbeeffata", "qalimmiicho", "qalimmo", "qalqalcho", "qalqallicha", "qalxa", "qambaacha", "qambeessa",
  "qamuca", "qamunce", "qananaamo", "qananaawa", "qanane", "qananeessa", "qancha", "qannaasa",
  "qanxisa", "qaqqasa", "qaqqawata", "qara'a", "qaraawa", "qaraxa", "qaraxo", "qarcaca",
  "qarco", "qarme", "qaroonsa", "qarooyye", "qarumma", "qasansho", "qasi'ro", "qaso",
  "qawaadame", "qawaado", "qawaaxxaamo", "qawaaxxi'ra", "qawaaxxisa", "qawaaxxo", "qawatto", "qawo",
  "qawwe", "qaxala", "qaxalo", "qaxaqa'ayaa", "qaxaqa'o", "qaxaware", "qaxxaamura", "qe'lata",
  "qe'lo", "qeebbala", "qeeda", "qeedhicha", "qeedhimma", "qeedho", "qeenfo", "qeensa",
  "qeeqqa", "qeeqqisa", "qeeqqo", "qeerrisa", "qeho", "qekka", "qeqa", "qeqama",
  "qeqisa", "qeqo", "qerceema", "qerqe'ne", "qerqe'nicho", "qi'miida", "qi'miidaancho", "qi'miido",
  "qiijajjaawa", "qiijajjo", "qiisso", "qilleensa", "qilleette", "qilxi'me", "qilxi'micho", "qilxo",
  "qimixaxxa", "qimmo", "qinaa", "qinaawa", "qinaawo", "qiniissa", "qinxa", "qipheessa",
  "qipho", "qiqqisha", "qiqqishama", "qiqqishamaancho", "qiqqisho", "qiraare", "qirico", "qirma",
  "qixiixa", "qixiixama", "qixiixamme", "qixiixo", "qo'eessa", "qo'icha", "qo'lofa", "qo'ma",
  "qo'mado", "qo'mashsho", "qo'misa", "qo'moolo", "qoca", "qoccaa", "qocciicho", "qocco",
  "qoce", "qoha", "qohama", "qolcha", "qolchamaancho", "qolchanshiisha", "qolchansho", "qolcooma",
  "qolda", "qoldashsho", "qoldisa", "qombila", "qombo'o", "qomodo", "qomoshsho", "qonnocha",
  "qonnonna", "qonnonnaawa", "qonqa'na", "qonqa'nicho", "qonqolcha", "qontaraara", "qontaraara'ma", "qontaraarsa",
  "qontiissa", "qonxooro", "qooca", "qoocaancho", "qoocama", "qooda", "qoodama", "qooffata",
  "qooma", "qooqa", "qoora", "qooxa", "qophaawa", "qophaawo", "qopheessa", "qopheessaanchu",
  "qopheessi'ra", "qoqqaa", "qoqqodda", "qoraasa", "qoraasama", "qorciishsha", "qorga", "qoro",
  "qoromadda", "qoroorrata", "qoroosha", "qororreessa", "qorxa", "qorxicha", "qorxisa", "qosha",
  "qoshonshora", "qoshonshshora", "qoshoora", "qoshoorama", "qoshoshshora", "qoshoshshorama", "qota", "qotilla",
  "qoxa", "qoxansho", "qoximo", "qoxomora", "qoxxe", "qoxxicha", "qoxxisama", "qu'lubeessa",
  "qu'muudisa", "qu'muudo", "quca", "qucama", "qucu'micha", "qucu'mo", "qucucca", "qucuccisha",
  "qucucco", "qufa", "qufado", "qula", "qulba", "qullee", "qulphisa", "qulullaame",
  "qulullaawa", "qulullo", "qumba", "quncure", "qunkisa", "qunnama", "qunquma", "qunqurri'ra",
  "qunqurrisa", "qunqurro", "quntudho", "qunturra", "qunturrisa", "qununa'a", "qunxaaraawa", "quphana",
  "quqquxa", "quqquxama", "quraa'ma", "quraama", "qurbaanya", "qurfi'ra", "qurfo", "qurfuuda",
  "qurma", "qurto", "qurushshaa'ma", "qurushshaame", "qurushsho", "qurxe", "qushsho", "qushuna",
  "qushushshicha", "qushushsho", "qussa", "qussama", "qusso", "quttisi'ra", "qutto", "qutucha",
  "quuqqa", "quuqqado", "quuqqashsho", "quuqqisa", "quura", "quusha", "quuxa", "quuxanaawa",
  "quuxeessa", "quuxisa", "quuxo", "quuxxo", "quxa", "quxo", "quxucha", "quxuma",
  "quxuuxama", "quxxicha", "raaga", "raaje", "raammo", "raankaawa", "raankataawa", "raantaame",
  "raantaawa", "raanteessa", "raapha", "raaqa", "raaqama", "raaqo", "raasama", "raashshiisha",
  "raataawa", "rachana", "rada", "radama", "raddo", "rafana", "raffisa", "raggaasa",
  "rambe", "randicho", "raqaawa", "raqaxa", "raqaxama", "raqaxisa", "raqaxo", "rashe",
  "rawo", "reeqqa", "reeqqicho", "reqecco", "ribbeessa", "ribbisa", "ribbo", "rifata",
  "riffisa", "riffo", "riga", "rigida", "rigidama", "riicama", "riico", "riira",
  "rikkoorde", "rima", "ripho", "riqicha", "rirriga", "rirrigama", "rodiiweela", "roga",
  "roggaame", "roggaawa", "rogge", "rooca", "roorrifata", "roowe", "roqoma", "roqomo",
  "roqonsa", "roqqa", "roqqo", "rowa", "rowaa", "royi'ra", "rufa", "rukeessa",
  "rukkisa", "rumo", "rumushshaame", "runkutama", "ruqa'na", "russa", "ruukkado", "ruukko",
  "ruunja", "ruurraa'ma", "ruurraawa", "ruurre", "saadoo'ma", "saalfachisha", "saamo", "saanja",
  "saankaraawa", "saaqa", "sacha", "sagaayyo", "sagado", "saggaara", "saggaarsiisa", "sajjoo",
  "saka", "sakaanama", "sakka", "sakkawa", "sakkawo", "sakkeello", "salfa", "salfata",
  "salfataawa", "salla", "salleela", "samayyaasa", "sambata", "sambeele", "sammicha", "sammiima",
  "sanaamo", "sanakko", "sanannaa", "sananniisa", "sanannoo", "sandalaata", "sandiiddaa'ma", "sandiiddi'ra",
  "sandiiddisa", "sandiiddo", "sanga", "sangaagga", "sangaaggisa", "sanyo", "sarage", "sarba",
  "sarbama", "sarbo", "sarma", "sarphaphaawa", "sarphapho", "sarraaqo", "sarxaawa", "sarxe",
  "sarxeessa", "saseega", "sasimidaado", "sassafa", "sassaqama", "sassaqamaancho", "sassaqo", "sassoo",
  "sawawe", "sayiso", "seedha", "seeltichaamo", "seendi'ra", "seeso", "sela", "seminaare",
  "settawoo", "seyaanyo", "seyaata", "shaa'a", "shaa'mala", "shaada", "shaampiyoone", "shaanga",
  "shaangisha", "shaanqo", "shaasho", "shafa", "shafo", "shakko", "shalashshala", "shalo",
  "shammaane", "sharbaabba", "shawala", "shawalakka", "she'lo", "sheela", "sheengara", "sheengarsa",
  "sheepho", "sheeqqisa", "sheeqqo", "sheexaanaame", "sheexaanaawa", "sheexaane", "shefe'icha", "shefereera",
  "shefereerre", "shefereersa", "shekkeere", "shelleggama", "shembeepha", "shembo", "shenkicha", "sherbo",
  "sheshsheera", "sheshsheeramme", "sheshsheeramo", "sheshsheeruma", "sheshshegga", "sheshshegisa", "shetto", "shibbirraawa",
  "shididiixxo", "shigashsho", "shigge", "shii'lata", "shii'lataawa", "shii'ro", "shiikka", "shiikko",
  "shiilsha", "shiinsha", "shiishoola", "shiitta'lo", "shiittala", "shiittallaawa", "shilinge", "shiniino",
  "shipha", "shirraataamo", "shirreette", "shishshiqqa", "shitticha", "sho'na", "shoccoorra", "shoccoorraawa",
  "shodolo", "shokkado", "shokota", "shola", "shollado", "shollinye", "sholoqa", "sholoqisa",
  "shombo", "shommodda", "shommoddicho", "shoobba", "shoobbisa", "shoodira", "shoonsha", "shoonshoona",
  "shoqola", "shoqolo", "shora", "shorodhisa", "shorodho", "shorooxama", "shoshshogga", "shoshshonge",
  "showaa", "shoyee", "shuffa", "shuffisa", "shufuraa'ma", "shufuraamo", "shufuro", "shuma",
  "shumaa'ra", "shumaashshiisha", "shumbura", "shummoo", "shunkullicha", "shura", "shuruma", "shuuffa",
  "shuumaata", "shuushsha", "sibbiiqa", "siddo", "sigiiga", "sigiinge", "siida", "siikano",
  "siikko", "siila", "siilaawa", "siimaxa", "siimaxo", "siixa", "siixisa", "siixo",
  "siixxisa", "sikire", "sikka", "sikko", "silabase", "sillaalla", "silliiqa", "silliiqo",
  "silo", "simakko", "sinqisi'ra", "sinsineessa", "sinsinnaawa", "sinsinne", "sipheessa", "siriqa",
  "siriqisa", "siriqo", "sissilla", "sissipha", "sissiwaamo", "sissiwo", "sixa", "so'ra",
  "sobbooqa", "sokonde", "solola", "songa", "sonsoma", "soochaawa", "sooda", "sooddicha",
  "soodha", "sooliide", "soora", "soosa", "soossoora", "soqa", "soqaancho", "soqisiisa",
  "soqqa", "soroora", "soroowa", "sowaa", "su'misiisi'ra", "su'naa", "suduuda", "suduudisa",
  "sufa", "sukkuuma", "sulsa", "sulukka", "sunsuma", "sunsumme", "suqqo", "sura",
  "surka", "surko", "suta", "suto", "suufa", "suukanaawa", "suumaamma", "suuna",
  "suupha", "suuwo", "suwa", "suwadda", "suwishsha", "ta'a", "ta'ma", "ta'miweelo",
  "taakko", "taallinye", "taalloonye", "taanto", "taarga", "tafaafura", "tafaafuro", "takara",
  "takkeessa", "taliila", "tama", "tambo", "tamo", "tanqa", "taqa", "tarshuusha",
  "tashsho", "tatawo", "tattaaffata", "tatura", "taxxeessa", "tayippe", "tayixe", "te'lebicho",
  "tee'la", "teela", "teenniicho", "teenniissa", "teeppe", "telpho", "tembeere", "tetterrisa",
  "tidho", "tiga", "tiittisa", "timbliqa", "timmaa'ma", "timmo", "tinfa", "tinticha",
  "tintima", "tirachisha", "tiriggisa", "tiriggo", "tirshiishsha", "tiyyi'ra", "tiyyo", "toga",
  "tokkicha", "tokkosa", "tokkosama", "tola", "tole", "tomoloolla", "tonqora", "tooha",
  "tookka", "toora", "tootayyaawa", "torondi'ra", "torondicho", "toyisa", "tufa", "tufo",
  "tuguma", "tula", "tullicha", "tultaawa", "tulteessa", "tulto", "tumaaleessa", "tunceessa",
  "tunso", "tuntu'misa", "tuntu'mo", "tuqo", "tuqqo", "tutuma", "tutunsa", "tuuca",
  "tuucisha", "tuuco", "tuuda", "tuuha", "tuutto", "u'la", "u'lula", "uchuuma",
  "uddee", "udume", "udumo", "ufa", "uffa", "ugga", "uka", "ukka",
  "ukkaanama", "ukkaansa", "ukkicha", "ukukkuwa", "ukuraawa", "ukussa", "ula", "ulata",
  "ulma", "umaallo", "umiweela", "umiyaatto", "una", "unaawa", "unsha", "untaawa",
  "unto", "ura", "uraage", "uraaqqa", "urga", "urga'a", "urgeessa", "urko",
  "urto", "urungicha", "usha", "ushi'ra", "ussi'ra", "usso", "utaamo", "utichaamo",
  "uullallitte", "uurrinshaamo", "uurro", "waa'a", "waa'la", "waaccifa", "waaccifo", "waaco",
  "waada", "waajjaaleessa", "waajjille", "waajjisha", "waajjishiisha", "waakke", "waakki'ra", "waalloole",
  "waandiido", "waannanya", "waaree", "waawaca", "waawansama", "waaxa", "wacisha", "waco",
  "waheela", "wallisa", "walwala", "walwalama", "walwalame", "waxaaxa", "waxaaxisa", "waxaaxo",
  "wayikkiso", "wayillaso", "weceece", "wedelloo'ma", "weeja", "weeqe", "wi'lishshiisha", "widiido",
  "wigidiida", "wiila", "wiisiisi'ra", "wiiwama", "wijjo", "wila", "wilii'le", "wilishicha",
  "willeessa", "wirinqa", "wirinqama", "wirriddo", "wirrijjama", "wirrijjamaancho", "wirriwirto", "wirsama",
  "wirsi'ra", "wirto", "wisha", "wisho", "witiita", "wittii'la", "wo'mado", "wo'mo",
  "wo'naalsha", "wo'rakka", "wo'richo", "wocadha", "wocaraawa", "wocaro", "woda", "wodanaa'ma",
  "wodaniweela", "wodhakka", "wofi'ra", "wofo", "woggarama", "wojaga", "wojjo", "wokaalsha",
  "wokaalsiisa", "wolaantile", "wolaaqama", "wolawicho", "woleteemmero", "wolqaataamo", "wolqaweello", "womaashshuffa",
  "wonniicho", "wonniissa", "wonnoo", "woowana", "woowancho", "woowansa", "woowansama", "woowansi'ra",
  "woowaxo", "woowiicho", "woqa'a", "woqaacca", "woqaacco", "woqaasa", "woraanto", "worabba",
  "worarree", "worboo'ma", "workishoppe", "worraaqi'ra", "worraaqqa", "worseessa", "wosaawa", "wosi'na",
  "wosiila", "wosinsi'ra", "wosso", "wotawaata", "wotticha", "woxa", "woxarachisha", "xa'na",
  "xaaxa", "xaaxo", "xaddo", "xadha", "xafa", "xageeffata", "xala", "xalashsha",
  "xalata", "xalla", "xallama", "xalo", "xalqa", "xarafa", "xarmuse", "xashsho",
  "xawaara", "xawala", "xawashsho", "xaxo", "xaxxo'le", "xaxxoo", "xe'aawa", "xe'aawama",
  "xee'na", "xeemmisa", "xeenxi'ra", "xeexinga", "xeexxisa", "xefeefa", "xefeenfe", "xelleqqisa",
  "xelleqqo", "xenxeqqa", "xeqqisa", "xidho", "xigiro", "xiille", "xiine", "xiinxaawaancho",
  "xiinxaawisa", "xiinxaawo", "xiinxo", "xiixa", "xiixama", "xiixo", "xilima", "xilimo",
  "xillinga", "xiltaawa", "ximibii'la", "ximmoola", "ximmoolaamo", "xinniiqa", "xinniiqo", "xino",
  "xinqo", "xirchaa'ma", "xirchaamo", "xircho", "xirda", "xita", "xitiicha", "xixxiipha",
  "xixxiiwa", "xixxiiwisi'ra", "xixxiiwo", "xixxiwaancho", "xiyyo", "xo'ma", "xo'na", "xollonfa",
  "xomba", "xomoosa", "xona", "xonansho", "xono", "xonxo'ma", "xoola", "xoolle",
  "xoolsiisa", "xooma", "xoomaancho", "xoonne", "xooshine", "xooxeeffata", "xoroorrisa", "xoxa",
  "xoxxo'la", "xoxxoo", "xoxxorraame", "xoxxorro", "xoyisiisa", "xoyissa", "xullaalla", "xullaamo",
  "xulumaayyo", "xulumo", "xurancho", "xurbu", "xurqa", "xurqaawa", "xurqo", "xurruuqo",
  "xuudha", "xuura", "xuuxa", "xuuxama", "yaa'a", "yaa'la", "yaa'na", "yaachisha",
  "yaada", "yaadaaleessa", "yaala", "yaalisiisi'ra", "yaamula", "yaamulaawa", "yaato", "yabbaamo",
  "yabbo", "yadale", "yagaaga", "yakka", "yakkisama", "yamala'a", "yammuuga", "yarasho",
  "yawaawula", "yawaawulticha", "yogoraa'ma", "yogoraame", "yogorticha", "yokkoora", "yokkoorama", "yooyyifata",
  "yora", "yorticha", "yuusa", "yuuyyicha", "yuuyyimma",
  // Ballishu & Dhaaddo respect register (Ballishu_su'muw) + Cultural booklets: verified stems
  "annishe", "beessaalla", "esheecho", "faco", "feeqqaamo", "gaajja", "gooxaamo", "guwursa",
  "haqqoo", "hasso", "hinqaato", "hookicho", "irikisaancho", "jiwicha", "ladiicho", "qeedaano",
  "sayilo", "shaaccuwa", "shodhote", "teelo", "tuullaamo", "umaaricho", "weeqqicho", "xaso",
  "ammajje", "anja", "bango", "barxa", "bayra", "dottessa", "ereedo", "facca",
  "girja", "haticha", "hulluuga", "maammasha", "moogu", "ooyya", "qawaalanka", "waxawaajje",
  "wocawaaro", "xorsho"
]);

// Sidaamu Multilayer Agglutinative Morphemes (Kawachi 2007, Chapter 4-7)
// Quantifier clitics: baal-a-nku -> baalanku / baalunku, mittu-nka -> mittunka (Kawachi 2007 §4.1.6)
const L_QUANT = ["nku", "nka", "nta", "nti"];
// Layer 1: Conjunctions, Focus, Polar Questions & Possessives (Kawachi §3.8, §4.1.5)
const L1_CONJ = ["nna", "na", "no", "hono", "teno", "ti", "richi", "richu", "richo", "ri", "re", "yi", "ya", "'ya", "si", "se", "sa", "nsa", "nke", "'ne", "mme", "he", "'e"];
const L2_CASE_CONVERB = [
  "wiinni", "senni", "nniiti", "tenniiti", "tenni", "teenti", "eenna", "geeshsha", "ra", "wa", "unni", "nni",
  "ha", "ho", "hu", "te", "ti", "ta", "ro", "uro", "turo", "ituro", "tiro", "iro", "amiro", "amuro", "hero", "ero", "nara", "inara", "aana", "giddo", "le", "aate", "ate", "ite", "aati", "eeti", "ooti",
  "nanni", "inanni", "nani", "inani", "tanani", "itayi", "tayi", "inayi", "nayi", "inaayi", "naayi", "ene", "nshe", "kkinni", "nkinni", "nkkanni", "nkanni"
];
const L3_NEG = ["umokki", "ittokki", "inokki", "tinokki", "nummokki", "kki", "nnaancho", "tooti", "ooti", "toonte", "oonte"];
const L4_NOM_PLUR = [
  "ubba", "ooshshe", "ooshshu", "ooshshi", "uwwa", "uwa", "oolle", "uulle", "male", "imale", "weelo",
  "cho", "tte", "tta", "imma", "aancho", "aanchu", "aanchi", "aano", "aanu", "eeyye",
  "aasincho", "aasine", "aasinu", "mooshsho", "mooshshu", "mooshshe", "oota", "ootu", "ooti",
  "ishsha", "ishshi", "ishshu", "eenya", "eenyi", "eenyu", "aaleessa", "aaleessu", "aaleessi", "aaleette"
];
const L5_PASS_VERB = [
  "lanni", "amanni", "anni", "siisanno", "anno", "tanno", "ino", "tino", "inno", "tinno", "anna", "tanna", "tanni", "itanni",
  "ama", "amanno", "amantanno", "amino", "amantino", "aminno", "amantinno", "ame", "ami",
  "antanno", "antino", "antinno", "antinoonni", "antinanni", "ante", "anta",
  "itto", "ittoo", "ootto", "atto", "aatto", "ummo", "oommo", "eemmo", "tinanni", "tinoonni", "tinonni", "tine", "tini", "ine", "ini",
  "inanni", "nanni", "itanno", "itino", "itinno", "itine", "itinanni", "itanna", "itinoonni", "iyye", "adha", "idha", "adhanno", "idhanno", "adhe", "idhe", "siisa", "inoonni", "itta", "yemmo", "womo", "ire", "iri", "e", "te", "yu", "ninoommo", "tinoommo", "noommo", "noonni", "oonni", "ntanni", "antanni", "no"
];

// Match either a direct verb stem in the lexicon or a single causative derivation (-isiis/-siis/-iish/-is)
function _hasVerbStem(stem) {
  if (!stem || stem.length < 3) return false;
  const tvs = ["a", "e", "i", "o", "u", ""];
  for (const tv of tvs) {
    if (SIDAAMU_DICTIONARY.has(stem + tv)) return true;
  }
  if (stem.endsWith("isiis") && stem.length >= 8) {
    const base = stem.slice(0, -5);
    for (const tv of tvs) {
      if (SIDAAMU_DICTIONARY.has(base + tv)) return true;
    }
  }
  if (stem.endsWith("nsiis") && stem.length >= 8) {
    const base = stem.slice(0, -5);
    for (const tv of ["a", "e", "i", "o", "u"]) {
      if (SIDAAMU_DICTIONARY.has(base + "m" + tv)) return true;
    }
  }
  if (stem.endsWith("siis") && stem.length >= 7) {
    const base = stem.slice(0, -4);
    for (const tv of tvs) {
      if (SIDAAMU_DICTIONARY.has(base + tv) || SIDAAMU_DICTIONARY.has(base + "s" + tv)) return true;
    }
  }
  if (stem.endsWith("iish") && stem.length >= 7) {
    const base = stem.slice(0, -4);
    for (const tv of tvs) {
      if (SIDAAMU_DICTIONARY.has(base + tv) || SIDAAMU_DICTIONARY.has(base + "sh" + tv)) return true;
    }
  }
  if (stem.endsWith("iis") && stem.length >= 6) {
    const base = stem.slice(0, -3);
    for (const tv of tvs) {
      if (SIDAAMU_DICTIONARY.has(base + tv)) return true;
    }
  }
  if (stem.endsWith("is") && stem.length >= 5) {
    const base = stem.slice(0, -2);
    for (const tv of tvs) {
      if (SIDAAMU_DICTIONARY.has(base + tv)) return true;
    }
  }
  return false;
}

// Memoization cache + depth guard for Cushitic agglutinative validator
const _agglutMemo = new Map();
function isValidAgglutinativeWord(w, _depth) {
  if (!_depth) _depth = 0;
  if (_depth > 6) return false;  // hard recursion cap
  if (SIDAAMU_DICTIONARY.has(w)) return true;
  if (_agglutMemo.has(w)) return _agglutMemo.get(w);
  const result = _isValidAgglutinativeWordInner(w, _depth);
  _agglutMemo.set(w, result);
  return result;
}
// Recursive Cushitic Agglutinative Chain Validator (Kawachi 2007, Anbessa Teferra 2000)
function _isValidAgglutinativeWordInner(w, _depth) {
  if (SIDAAMU_DICTIONARY.has(w)) return true;
  // Bare causative infinitive/citation ending in -a (ayirrisiisa, keeshshiisha, mootoonsiisa)
  if (w.endsWith("a") && w.length >= 6 && _hasVerbStem(w.slice(0, -1))) return true;

  // Prefix Negation (Kawachi 2007 §5.5: di- / di'- + verb, e.g. di-dagino, di-afino, di'-afino)
  if ((w.startsWith("di") || w.startsWith("di'")) && w.length >= 5) {
    const affirmative = w.startsWith("di'") ? w.slice(3) : w.slice(2);
    if (SIDAAMU_DICTIONARY.has(affirmative) || isValidAgglutinativeWord(affirmative, _depth + 1)) return true;
  }

  // Universal Quantifier Determiner Clitics (Kawachi 2007 §4.1.6)
  for (const q of L_QUANT) {
    if (w.endsWith(q) && w.length >= q.length + 2) {
      const stem = w.slice(0, -q.length);
      if (SIDAAMU_DICTIONARY.has(stem)) return true;
      for (const tv of ["a", "u", "i", "e", "o"]) {
        if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv) || SIDAAMU_DICTIONARY.has(stem + tv)) {
          return true;
        }
      }
    }
  }

  // Layer 1: Conjunction (-nna, -no, -nke, -'e)
  for (const c of L1_CONJ) {
    if (w.endsWith(c) && w.length >= c.length + 2) {
      const stem = w.slice(0, -c.length);
      if (SIDAAMU_DICTIONARY.has(stem) || isValidAgglutinativeWord(stem, _depth + 1)) return true;
      if (c === "nke" || c === "'e" || c === "mme" || c === "ya" || c === "'ya" || c === "sa" || c === "nsa" || c === "'ne" || c === "si" || c === "se") {
        for (const tv of ["a", "o", "e", "i", "u"]) {
          if (SIDAAMU_DICTIONARY.has(stem + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
        }
      }
    }
  }

  // Layer 2: Case / Converb (-senni, -ha, -ho, -te, -ra, -nni)
  for (const c of L2_CASE_CONVERB) {
    if (w.endsWith(c) && w.length >= c.length + 2) {
      const stem = w.slice(0, -c.length);
      // Feminine modifier -ta attaches only to feminine bases or -nni/-unni genitive modifiers (Itophiyunnita, rosaanonnita), never plain masculine -i stems
      if (c === "ta" && stem.endsWith("i") && !stem.endsWith("nni")) continue;

      if (SIDAAMU_DICTIONARY.has(stem) || isValidAgglutinativeWord(stem, _depth + 1)) return true;
      // Infinitive/purpose -ate/-aate/-ite on causative verb stems (jeefisiisate, ayirrisiisate, attamisiisate)
      if ((c === "ate" || c === "aate" || c === "ite") && _hasVerbStem(stem)) return true;
      // Copula, instrumental, progressive converb & clitics attach after stem vowel elision (Kawachi 2007 §4.2-4.3): handaar-aati -> handaara, la'-nayi -> la'a
      if (c === "unni" || c === "aati" || c === "eeti" || c === "ooti" || c === "aate" || c === "ate" || c === "ite" || c === "nayi" || c === "inayi" || c === "naayi" || c === "inaayi" || c === "tayi" || c === "itayi") {
        for (const tv of ["a", "o", "e", "i", "u"]) {
          if (SIDAAMU_DICTIONARY.has(stem + tv) || isValidAgglutinativeWord(stem + tv, _depth + 1)) return true;
        }
      }
      // Kawachi §6.3: Middle voice -i'r- before nasal converb (-'nayi) & -t- suffixes
      if (stem.endsWith("i'") && (c === "nayi" || c === "naayi")) {
        if (SIDAAMU_DICTIONARY.has(stem + "ra")) return true;
      }
      if (stem.endsWith("it") && c === "eenna") {
        if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + "'ra")) return true;
      }
      // Kawachi §6.2: Passive conditional/aspect (dandaam-iro -> dandaa, loosam-iro -> loosa)
      if (stem.endsWith("am")) {
        const passBase = stem.slice(0, -2);
        for (const tv of ["a", "o", "e", "i", "u", ""]) {
          if (SIDAAMU_DICTIONARY.has(passBase + tv)) return true;
        }
      }
      // In Cushitic nominals, masculine citation vowel (-o, -e) alternates to -i- before case markers (Kawachi 2007 §4.2)
      if (stem.endsWith("i") && c !== "ta") {
        for (const tv of ["o", "e"]) {
          const altStem = stem.slice(0, -1) + tv;
          if (SIDAAMU_DICTIONARY.has(altStem) || isValidAgglutinativeWord(altStem, _depth + 1)) return true;
        }
      }
    }
  }

  // Layer 3: Negative (-kki)
  for (const c of L3_NEG) {
    if (w.endsWith(c) && w.length >= c.length + 2) {
      const stem = w.slice(0, -c.length);
      if (SIDAAMU_DICTIONARY.has(stem) || isValidAgglutinativeWord(stem, _depth + 1)) return true;
      for (const tv of ["a", "e", "i", "o", "u"]) {
        if (SIDAAMU_DICTIONARY.has(stem + tv) || isValidAgglutinativeWord(stem + tv, _depth + 1)) return true;
      }
    }
  }

  // Kawachi §4.1.2: Penultimate consonant gemination plural (dona->donna, worada->woradda, zoone->zoonna, kemikaale->kemikaalla)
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

  // Layer 4: Plural / Nominalizer (-ubba, -ooshshe, -imma, -aancho)
  for (const c of L4_NOM_PLUR) {
    if (w.endsWith(c) && w.length >= c.length + 2) {
      const stem = w.slice(0, -c.length);
      if (SIDAAMU_DICTIONARY.has(stem) || isValidAgglutinativeWord(stem, _depth + 1)) return true;
      if ((c === "aancho" || c === "aanchu" || c === "aanchi" || c === "aano" || c === "aanu") && _hasVerbStem(stem)) return true;
      for (const tv of ["o", "e", "a", "i", "u"]) {
        if (SIDAAMU_DICTIONARY.has(stem + tv) || isValidAgglutinativeWord(stem + tv, _depth + 1)) return true;
        if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv) || isValidAgglutinativeWord(stem.slice(0, -1) + tv, _depth + 1)) return true;
      }
    }
  }

  // Layer 5: Passive / Aspect (-lanni, -anno, -inoonni)
  for (const c of L5_PASS_VERB) {
    if (w.endsWith(c) && w.length >= c.length + 2) {
      const stem = w.slice(0, -c.length);
      if (SIDAAMU_DICTIONARY.has(stem) || _hasVerbStem(stem)) return true;
      for (const tv of ["a", "e", "i", "o", "u"]) {
        if (SIDAAMU_DICTIONARY.has(stem + tv)) return true;
        // Kawachi §6.2: Passive voice -am- (dandaama -> dandaa, loosama -> loosa)
        if (stem.endsWith("am")) {
          const passBase = stem.slice(0, -2);
          if (SIDAAMU_DICTIONARY.has(passBase + tv) || SIDAAMU_DICTIONARY.has(passBase)) return true;
        }
        // Kawachi §6.3: Middle / Autobenefactive voice -i'r- (hayishsha->hayishshi'r-, xagisa->xagisi'r-, barrisa->barrisi'r-)
        if (stem.endsWith("i'r")) {
          const midBase = stem.slice(0, -3);
          if (SIDAAMU_DICTIONARY.has(midBase + tv) || SIDAAMU_DICTIONARY.has(midBase)) return true;
        }
        // Kawachi §2.3.2: Palatalized verb stems with -dh- alternate with -r- (hedh- <-> heera)
        if (stem.endsWith("dh")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "er" + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "r" + tv)) return true;
        }
        // Kawachi §2.3.2: Palato-alveolar sibilant assimilation sh+t -> shsh (shiqqish- + -tanno -> shiqqishshanno)
        if (stem.endsWith("shsh")) {
          if (_hasVerbStem(stem.slice(0, -2))) return true;
        }
        // Kawachi §2.3.2: Alveolar sibilant assimilation s+t -> ss (ros- + -tanno -> rossanno, jeefisiis- + -tanno -> jeefisiissanno)
        if (stem.endsWith("ss")) {
          if (_hasVerbStem(stem.slice(0, -1))) return true;
        }
        // Kawachi §2.3.2: Coronal stop & liquid assimilation d+t -> dd, r+t -> dd (hed- + -tinanni -> heddinanni, har- + -tto -> hadditto)
        if (stem.endsWith("dd")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "r" + tv)) return true;
        }
        // Kawachi §2.3.2: Middle voice liquid & coronal assimilation r+t -> dhdh, dh+t -> dhdh
        // e.g. afir- + -tino -> afidhdhino; hidh- + -tino -> hidhdhino
        // Kawachi §2.3.2: Labial stop/glide assimilation b+t->bb, w+t->bb (hasaaw+tine->hasaabbine, nabbaw+tini->nabbabbini)
        if (stem.endsWith("bb")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "w" + tv)) return true;
        }
        // Kawachi §2.3.2: Velar/uvular progressive assimilation q+t->qq (liiqqanno), k+t->kk
        if (stem.endsWith("qq") || stem.endsWith("kk")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
        }
        // Kawachi §2.3.2: Labiodental progressive assimilation f+t->ff (suffanno, gooffanno)
        if (stem.endsWith("ff")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
        }
        if (stem.endsWith("dhdh")) {
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -4) + "r" + tv)) return true;
          if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + tv)) return true;
        }
        // Kawachi §2.3.2: 1pl nasal/sonorant/sibilant/labial assimilation with -noonni/-oommo/-ne/-nanni
        // l+n->ll (gumul+noonni->gumulloonni), r+n->rr (dawar+te->dawarre), m+n->mm (huluullam+noonni->huluullammoonni),
        // s+n->ns (amadisiis+ne->amadisiinse), sh+n->nsh (iillish+noonni->iillinshoonni), b/w+n->mb (riqiw+ne->riqimbe)
        if (c === "oonni" || c === "oommo" || c === "eemmo" || c === "e" || c === "anni" || c === "no") {
          if (stem.endsWith("ll") || stem.endsWith("rr") || stem.endsWith("mm")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -1) + tv)) return true;
          }
          if (stem.endsWith("ns")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "s" + tv)) return true;
          }
          if (stem.endsWith("nsh")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -3) + "sh" + tv) || SIDAAMU_DICTIONARY.has(stem.slice(0, -3) + "shsh" + tv) || _hasVerbStem(stem.slice(0, -3) + "sh")) return true;
          }
          if (c.startsWith("t") && stem.endsWith("i") && SIDAAMU_DICTIONARY.has(stem + "'ra")) return true;
          if (stem.endsWith("mb")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "b" + tv)) return true;
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "w" + tv)) return true;
          }
        }
        // Kawachi §2.3.2: 1pl nasal metathesis g+n->ng (massag+n+anni->massanganni) and d+n->nd (gud+n+e->gunde)
        if (c === "anni" || c === "oommo" || c === "oonni" || c === "eemmo" || c === "e" || c === "ummo") {
          if (stem.endsWith("ng")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "g" + tv)) return true;
          }
          if (stem.endsWith("nd")) {
            if (SIDAAMU_DICTIONARY.has(stem.slice(0, -2) + "d" + tv)) return true;
          }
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

  // Kawachi §6.3: Middle / Autobenefactive citation form -i'ra (hayishsha -> hayishshi'ra, fiqiiqa -> fiqiiqi'ra, fixxa -> fixxi'ra)
  if (w.endsWith("i'ra") && w.length >= 6) {
    const midRoot = w.slice(0, -4);
    for (const cit of ["a", "e", "o", "u", "i"]) {
      if (SIDAAMU_DICTIONARY.has(midRoot + cit)) return true;
    }
  }

  // Kawachi §4.1.2: Masculine nominal nominative/genitive case (-a/-o/-e -> -u or -i)
  // e.g., qarqara -> qarqaru, dona -> donu/doni, gaxa -> gaxi, giwire -> giwiru
  if ((w.endsWith("u") || w.endsWith("i")) && w.length >= 4) {
    const basePrefix = w.slice(0, -1);
    for (const cit of ["a", "o", "e"]) {
      if (SIDAAMU_DICTIONARY.has(basePrefix + cit)) return true;
    }
  }

  return false;
}  // end _isValidAgglutinativeWordInner

// Load 30,584+ words from expanded lexicon bundle if available
if (window.EXPANDED_LEXICON && Array.isArray(window.EXPANDED_LEXICON)) {
  window.EXPANDED_LEXICON.forEach(w => SIDAAMU_DICTIONARY.add(w.toLowerCase()));
  console.log(`Loaded ${window.EXPANDED_LEXICON.length.toLocaleString()} words from bundle.`);
}

// Build length-indexed dictionary for fast getSuggestions pruning
// Maps each word-length to its list of words (Kawachi speedup optimization)
const DICT_BY_LENGTH = new Map();
function _buildLengthIndex() {
  for (const w of SIDAAMU_DICTIONARY) {
    const len = w.length;
    if (!DICT_BY_LENGTH.has(len)) DICT_BY_LENGTH.set(len, []);
    DICT_BY_LENGTH.get(len).push(w);
  }
}
_buildLengthIndex();

// Try to fetch expanded external lexicon if present as fallback
fetch('../data/sidaamu_lexicon.json')
  .then(res => res.json())
  .then(data => {
    Object.keys(data).forEach(w => SIDAAMU_DICTIONARY.add(w.toLowerCase()));
    _buildLengthIndex();  // rebuild index with new words
    updateStatusDisplay();
  })
  .catch(() => {
    updateStatusDisplay();
  });

function updateStatusDisplay() {
  const statusEl = document.getElementById('status-text');
  if (statusEl) {
    statusEl.textContent = `Qixxaawino • ${SIDAAMU_DICTIONARY.size.toLocaleString()}+ qaale noo`;
  }
}

// Initial status render
updateStatusDisplay();

// DOM Elements
const editor = document.getElementById('editor');
const backdrop = document.getElementById('backdrop');
const highlights = document.getElementById('highlights');
const suggestionsList = document.getElementById('suggestions-list');
const emptyState = document.getElementById('empty-state');
const issueBadge = document.getElementById('issue-badge');
const statWords = document.getElementById('stat-words');
const statIssues = document.getElementById('stat-issues');
const autocompleteBar = document.getElementById('autocomplete-bar');
const autocompleteChips = document.getElementById('autocomplete-chips');

// In-memory N-Gram transitions
let NGRAM_BIGRAMS = {};
let currentSuggestions = [];

// Fetch pre-computed N-Gram model
fetch('../data/sidaamu_ngram.json')
  .then(res => res.json())
  .then(model => {
    NGRAM_BIGRAMS = model.bigrams || {};
  })
  .catch(() => {});

// Predictive Autocomplete logic
function updateAutocomplete() {
  const text = editor.value;
  const cursorPos = editor.selectionStart;
  const beforeCursor = text.slice(0, cursorPos);

  // Extract current word prefix being typed
  const match = beforeCursor.match(/([a-zA-Z'’\-]+)$/);
  if (!match) {
    autocompleteBar.style.display = 'none';
    currentSuggestions = [];
    return;
  }

  const prefix = match[1].toLowerCase();
  if (prefix.length < 2) {
    autocompleteBar.style.display = 'none';
    currentSuggestions = [];
    return;
  }

  // Find words in dictionary starting with prefix
  const candidates = [];
  for (const word of SIDAAMU_DICTIONARY) {
    if (word.startsWith(prefix) && word !== prefix) {
      candidates.push(word);
    }
  }

  if (candidates.length === 0) {
    autocompleteBar.style.display = 'none';
    currentSuggestions = [];
    return;
  }

  // Rank by length and bigram probability
  candidates.sort((a, b) => a.length - b.length);
  currentSuggestions = candidates.slice(0, 3);

  // Render chips
  autocompleteChips.innerHTML = currentSuggestions.map((sug, idx) => `
    <button class="chip-suggestion ${idx === 0 ? 'active' : ''}" data-completion="${sug}">
      ${sug} ${idx === 0 ? '<kbd>Tab</kbd>' : ''}
    </button>
  `).join('');

  autocompleteBar.style.display = 'flex';

  // Attach chip click handlers
  autocompleteChips.querySelectorAll('.chip-suggestion').forEach(chip => {
    chip.addEventListener('click', () => {
      applyAutocomplete(chip.getAttribute('data-completion'));
    });
  });
}

function applyAutocomplete(completedWord) {
  const text = editor.value;
  const cursorPos = editor.selectionStart;
  const beforeCursor = text.slice(0, cursorPos);
  const afterCursor = text.slice(cursorPos);

  const match = beforeCursor.match(/([a-zA-Z'’\-]+)$/);
  if (!match) return;

  const prefix = match[1];
  const newBefore = beforeCursor.slice(0, -prefix.length) + completedWord + ' ';
  editor.value = newBefore + afterCursor;
  editor.selectionStart = editor.selectionEnd = newBefore.length;

  autocompleteBar.style.display = 'none';
  currentSuggestions = [];
  analyzeText();
}

// Tab key interceptor for instant Google Docs-style completion
editor.addEventListener('keydown', (e) => {
  if (e.key === 'Tab' && currentSuggestions.length > 0) {
    e.preventDefault();
    applyAutocomplete(currentSuggestions[0]);
  }
});

// Authentic Sidaamu text demonstrating both Orthography and Grammar Concord:
// - "foolisho" -> typo for "fooliishsho" (vowel length + gemination)
// - "namba" -> typo for "nabbamba" (gemination)
// - "Ise ... marino" -> Grammar Concord: Feminine subject 'ise' requires 'martanno'
const SAMPLE_TEXT = `Rosu foolisho qinaawinoho. Mitte mittenti fooliishsho dirimu garinni mitto guulchonna tonaa sette woy tonaa lame roso amaddino. 
Namba macciishshinanni niwaawe shiqqino. Ise rosu mine marino.
Shiqqinoti qaranna cinaancho amado rosaanonnita Sidaamu Afii dandoo dhaabbachishshannote.`;

// Grammatical Concord Rules (Hawassa University Sidaamu Syntax & Anbessa Teferra)
const GRAMMAR_RULES = {
  "ani": {
    valid: ["emmo", "oommo", "eemmo", "amanna"],
    invalid: ["anno", "tanno", "atto", "tatto", "inohu", "inote"],
    suggest: "emmo",
    msg: "Grammar concord: 'ani' (1st Person) requires verb ending '-emmo'"
  },
  "ati": {
    valid: ["atto", "ootto", "aatto", "eetto", "tto", "ttoo"],
    invalid: ["anno", "emmo", "oommo", "inohu"],
    suggest: "atto",
    msg: "Grammar concord: 'ati' (2nd Person) requires verb ending '-atto'"
  },
  // Feminine 2nd-person vocative / direct address: 'tee' (you, female)
  "tee": {
    valid: ["ttoo", "tatto", "teetto", "tidhanno", "tinonni", "hadditto", "haddittoo"],
    invalid: ["tto", "atto", "ootto", "anno", "ino"], // masculine 2sg forms like 'haritto'
    suggest: "ttoo",
    msg: "Gender concord: 'tee' (Feminine 2nd Person) requires feminine verb inflection (e.g. 'harittoo' / 'hadditto'), not masculine ('haritto')."
  },
  // Masculine 2nd-person vocative / direct address: 'koo' / 'kaa' (you, male)
  "koo": {
    valid: ["tto", "atto", "ootto"],
    invalid: ["ttoo", "tatto", "teetto"],
    suggest: "tto",
    msg: "Gender concord: 'koo' (Masculine 2nd Person) requires masculine verb inflection."
  },
  "kaa": {
    valid: ["tto", "atto", "ootto"],
    invalid: ["ttoo", "tatto", "teetto"],
    suggest: "tto",
    msg: "Gender concord: 'kaa' (Masculine 2nd Person) requires masculine verb inflection."
  },
  "ise": {
    valid: ["tanno", "tino", "tidhanno", "teemmo", "tinote", "tannote", "ggino", "ffino", "ssino", "ttino", "dhdhino", "ddino", "dhino", "dhitino"],
    invalid: ["anno", "ino", "emmo", "oommo", "inohu"],
    suggest: "tanno",
    msg: "Grammar concord: 'ise' (Feminine) requires verb ending '-tanno' / '-tino'"
  },
  "isi": {
    valid: ["anno", "ino", "idhanno", "inohu", "annote", "inote"],
    invalid: ["tanno", "tino", "emmo", "oommo", "atto"],
    suggest: "anno",
    msg: "Grammar concord: 'isi' (Masculine) requires verb ending '-anno' / '-ino'"
  },
  "ninke": {
    valid: ["nno", "noommo", "neemmo"],
    invalid: ["emmo", "atto", "tanno", "anno"],
    suggest: "nno",
    msg: "Grammar concord: 'ninke' (1st Plural) requires verb ending '-nno'"
  }
};

// Generalized Cushitic Phonological Assimilation Rules (Kawachi 2007, Abebe 1985)
// Operates on ANY verb stem and suffix mathematically:
function assimilateStemSuffix(stem, suffix) {
  // 1. Liquid assimilation: r + t -> dd (e.g. har- + -tto -> hadd- + -tto -> haddittoo)
  if (stem.endsWith("r") && suffix.startsWith("t")) {
    return stem.slice(0, -1) + "dd" + suffix.slice(1);
  }
  // 2. Velar assimilation: g + t -> gg (e.g. dag- + -tino -> daggino)
  if (stem.endsWith("g") && suffix.startsWith("t")) {
    return stem.slice(0, -1) + "gg" + suffix.slice(1);
  }
  // 3. Labial assimilation: f + t -> ff (e.g. af- + -tino -> affino)
  if (stem.endsWith("f") && suffix.startsWith("t")) {
    return stem.slice(0, -1) + "ff" + suffix.slice(1);
  }
  // 4. Sibilant assimilation: s + t -> ss (e.g. ros- + -tanno -> rossanno)
  if (stem.endsWith("s") && suffix.startsWith("t")) {
    return stem.slice(0, -1) + "ss" + suffix.slice(1);
  }
  // 5. Palato-alveolar sibilant assimilation: sh + t -> shsh (e.g. shiqqish- + -tanno -> shiqqishshanno)
  if (stem.endsWith("sh") && suffix.startsWith("t")) {
    return stem + "sh" + suffix.slice(1);
  }
  // 6. Default concatenation
  return stem + suffix;
}
// Incorporates Kramer & Anbessa Teferra (2020) 'Gender Switch in Sidaama'
function checkGrammarAgreement(text) {
  const grammarIssues = [];
  const words = [];
  const regex = /\b[a-zA-Z'’‘`\-]+\b/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const raw = match[0];
    const normalized = raw.replace(/[’‘`]/g, "'");
    words.push({
      text: raw,
      normalized: normalized,
      lower: normalized.toLowerCase().replace(/['\-]/g, ''),
      start: match.index,
      end: match.index + raw.length
    });
  }

  // Morphophonemic assimilated feminine suffixes (Kawachi 2007)
  const assimilatedFem = ["ggino", "ffino", "ddino", "ssino", "ttino", "tanno", "tino", "shshanno", "shshino", "dhdhino"];

  for (let i = 0; i < words.length; i++) {
    const w = words[i];

    // 1. Pronoun-Verb Concord
    if (GRAMMAR_RULES[w.lower]) {
      const rule = GRAMMAR_RULES[w.lower];
      const lookahead = words.slice(i + 1, Math.min(i + 6, words.length));
      for (const target of lookahead) {
        for (const inv of rule.invalid) {
          if (target.lower.endsWith(inv) && target.lower.length > inv.length + 2) {
            const isActuallyValid = rule.valid.some(v => target.lower.endsWith(v));
            if (!isActuallyValid) {
              const stem = target.lower.slice(0, -inv.length);
              
              // 1. Direct suffixation
              let directForm = stem + rule.suggest;
              // 2. Generalized phonological assimilation (Kawachi 2007: r+t -> dd, g+t -> gg)
              let assimilatedForm = assimilateStemSuffix(stem, rule.suggest);

              const suggestions = [];
              const formatCase = (w) => target.text[0] === target.text[0].toUpperCase() ? w[0].toUpperCase() + w.slice(1) : w;

              // CRITICAL BUG FIX: Never suggest the identical word that was typed!
              if (directForm.toLowerCase() !== target.lower) {
                suggestions.push({
                  word: formatCase(directForm),
                  distance: 0.1,
                  reason: rule.msg
                });
              }

              if (assimilatedForm !== directForm && assimilatedForm.toLowerCase() !== target.lower) {
                suggestions.push({
                  word: formatCase(assimilatedForm),
                  distance: 0.1,
                  reason: `Phonological assimilation (Kawachi 2007: stem consonant assimilated with suffix)`
                });
              }

              // Also check if dictionary has a canonical Cushitic perfective/imperfective match
              // e.g. for root 'hos-', check 'hossootto'
              for (const dictWord of SIDAAMU_DICTIONARY) {
                if (dictWord.startsWith(stem.slice(0, 3)) && (dictWord.endsWith("ootto") || dictWord.endsWith("atto"))) {
                  if (dictWord.toLowerCase() !== target.lower && !suggestions.some(s => s.word.toLowerCase() === dictWord)) {
                    suggestions.push({
                      word: formatCase(dictWord),
                      distance: 0.15,
                      reason: `Canonical 2nd-person verbal inflection (${dictWord})`
                    });
                    break;
                  }
                }
              }

              if (suggestions.length > 0) {
                grammarIssues.push({
                  original: target.text,
                  start: target.start,
                  end: target.end,
                  isGrammar: true,
                  suggestions: suggestions
                });
              }
              break;
            }
          }
        }
      }
    }

    // 2. Kramer & Anbessa Teferra (2020): Gender Switch in Plural Nominals
    // Plural subjects (manna, ooso, meento, -uwwa) trigger FEMININE verb agreement!
    const pluralNouns = ["manna", "ooso", "meento", "ayidde", "cimeeyye", "rosaano"];
    const isPluralSubj = pluralNouns.includes(w.lower) || w.lower.endsWith("uwwa") || w.lower.endsWith("oolle");
    
    if (isPluralSubj && i < words.length - 1) {
      const lookahead = words.slice(i + 1, Math.min(i + 5, words.length));
      for (const target of lookahead) {
        const hasFem = target.lower.includes("t") || assimilatedFem.some(s => target.lower.endsWith(s));
        if (!hasFem && (target.lower.endsWith("ino") || target.lower.endsWith("anno")) && target.lower.length > 4) {
          const stem = target.lower.endsWith("ino") ? target.lower.slice(0, -3) : target.lower.slice(0, -4);
          let repl = stem + (target.lower.endsWith("ino") ? "tino" : "tanno");
          if (target.text[0] === target.text[0].toUpperCase()) {
            repl = repl[0].toUpperCase() + repl.slice(1);
          }
          grammarIssues.push({
            original: target.text,
            start: target.start,
            end: target.end,
            isGrammar: true,
            suggestions: [{
              word: repl,
              distance: 0.1,
              reason: `Gender switch: Plural noun '${w.text}' triggers feminine verb agreement in Sidaama (Anbessa Teferra 2020).`
            }]
          });
          break;
        }
      }
    }

    // 3. Singular Quantifier + Collective Noun: 'mitto manna' -> 'mitto mancho'
    if (["mitto", "mitte"].includes(w.lower) && i < words.length - 1) {
      const nextW = words[i + 1];
      if (nextW.lower === "manna") {
        grammarIssues.push({
          original: nextW.text,
          start: nextW.start,
          end: nextW.end,
          isGrammar: true,
          suggestions: [{
            word: nextW.text[0] === 'M' ? 'Mancho' : 'mancho',
            distance: 0.1,
            reason: "Number concord: 'mitto' requires singular 'mancho', not collective 'manna'"
          }]
        });
      }
    }
  }

  return grammarIssues;
}
// Preallocated DP buffer for cushiticDistance (avoids per-call GC pressure)
const _dpBuf = new Float32Array(64 * 64);  // supports words up to 63 chars
function cushiticDistance(w1, w2) {
  if (w1 === w2) return 0;

  // Collapse duplicate letters for gemination check
  const collapse = s => s.replace(/([a-z])\1+/g, '$1');
  if (collapse(w1) === collapse(w2)) return 0.15;

  const m = w1.length, n = w2.length;
  if (m >= 64 || n >= 64) return 99;  // too long; skip

  // Fill DP using preallocated buffer (row-major: index = i*64 + j)
  for (let i = 0; i <= m; i++) _dpBuf[i * 64] = i;
  for (let j = 0; j <= n; j++) _dpBuf[j] = j;

  for (let i = 1; i <= m; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= n; j++) {
      const cost = w1[i - 1] === w2[j - 1] ? 0 : 1.2;
      const val = Math.min(
        _dpBuf[(i - 1) * 64 + j] + 1,
        _dpBuf[i * 64 + (j - 1)] + 1,
        _dpBuf[(i - 1) * 64 + (j - 1)] + cost
      );
      _dpBuf[i * 64 + j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > 1.4) return 99;  // early exit: no path can beat threshold
  }
  return _dpBuf[m * 64 + n];
}

// Find closest dictionary suggestions
function getSuggestions(rawWord) {
  const clean = rawWord.toLowerCase();
  let best = [];
  const collapse = s => s.replace(/([a-z])\1+/g, '$1');
  const cleanCollapsed = collapse(clean);

  // Dynamic agglutinative degemination check (e.g. dandoonssa -> dandoonsa)
  const degeminated = clean.replace(/([b-df-hj-np-tv-z])\1/g, '$1');
  if (degeminated !== clean && isValidAgglutinativeWord(degeminated)) {
    let formatted = degeminated;
    if (rawWord[0] === rawWord[0].toUpperCase() && rawWord.slice(1) === rawWord.slice(1).toLowerCase()) {
      formatted = degeminated[0].toUpperCase() + degeminated.slice(1);
    }
    best.push({
      word: formatted,
      distance: 0.15,
      reason: "Qubee xabbino (Gemination / Consonant doubling)",
      isPureGemination: true
    });
  }

  // Handle digraph repeats like 'shshsh' -> 'shsh' (e.g. lawishshsha -> lawishsha)
  const digraphNormalized = clean.replace(/(sh){3,}/g, 'shsh');
  if (digraphNormalized !== clean && isValidAgglutinativeWord(digraphNormalized)) {
    let formatted = digraphNormalized;
    if (rawWord[0] === rawWord[0].toUpperCase() && rawWord.slice(1) === rawWord.slice(1).toLowerCase()) {
      formatted = digraphNormalized[0].toUpperCase() + digraphNormalized.slice(1);
    }
    best.push({
      word: formatted,
      distance: 0.15,
      reason: "Qubee xabbino (Gemination / Consonant doubling)",
      isPureGemination: true
    });
  }

  // Collect candidate words from length-indexed buckets with first-char prefix filter
  // (Cushitic spelling errors almost never change the first letter — Kawachi 2007 §2)
  const maxDelta = clean.length >= 8 ? 1 : 2;
  const firstChar = clean[0];
  const candidates = [];
  for (let d = -maxDelta; d <= maxDelta; d++) {
    const bucket = DICT_BY_LENGTH.get(clean.length + d);
    if (bucket) {
      for (const w of bucket) {
        if (w[0] === firstChar) candidates.push(w);
      }
    }
  }

  for (const dictWord of candidates) {
    const dictCollapsed = collapse(dictWord);
    const isPureGemination = (cleanCollapsed === dictCollapsed);
    const dist = isPureGemination ? 0.15 : cushiticDistance(clean, dictWord);

    // Keep very close matches
    if (dist <= 1.4) {
      let reason = "Borro soorri (Spelling correction)";
      if (isPureGemination) {
        reason = "Qubee xabbino (Gemination / Consonant doubling)";
      }

      // Preserve casing
      let formatted = dictWord;
      if (rawWord[0] === rawWord[0].toUpperCase() && rawWord.slice(1) === rawWord.slice(1).toLowerCase()) {
        formatted = dictWord[0].toUpperCase() + dictWord.slice(1);
      } else if (rawWord === rawWord.toUpperCase()) {
        formatted = dictWord.toUpperCase();
      }

      best.push({ word: formatted, distance: dist, reason: reason, isPureGemination: isPureGemination });
    }
  }

  // Priority ranking: Pure gemination/vowel matches ALWAYS beat random substitutions!
  best.sort((a, b) => {
    if (a.isPureGemination && !b.isPureGemination) return -1;
    if (!a.isPureGemination && b.isPureGemination) return 1;
    return a.distance - b.distance;
  });

  // Deduplicate suggestions by word and filter out the exact word typed
  const seen = new Set();
  const uniqueBest = [];
  for (const s of best) {
    if (!s.word) continue;
    const lower = s.word.toLowerCase();
    if (!seen.has(lower) && lower !== clean) {
      seen.add(lower);
      uniqueBest.push(s);
    }
  }

  return uniqueBest.slice(0, 3);
}

// Analyze current document
function analyzeText() {
  _agglutMemo.clear();  // reset memo cache for each analysis run
  const text = editor.value;
  let issues = [];
  const regex = /\b[a-zA-Z'’‘`\-]+(?:"[a-zA-Z'’‘`\-]+)*\b/g;
  let match;

  // 1. Orthography / Spelling check
  while ((match = regex.exec(text)) !== null) {
    const word = match[0];
    const normalizedWord = word.replace(/[’‘`]/g, "'");
    const lowerWord = normalizedWord.toLowerCase();
    const clean = lowerWord.replace(/['\-"]/g, '');

    // Catch phonotactic violation: In Sidaamu Afoo, letters NEVER repeat 3+ times!
    // e.g. 'hossootoooooooooooooooo' has 3+ 'o's
    const hasExcessiveRepeats = /([a-z])\1{2,}/i.test(word);
    
    // Internal double quote typo (accidental shift-key for glottal apostrophe, e.g. daa"attino -> daa'attino)
    const hasInternalQuotes = word.includes('"');

    // All-uppercase abbreviations/acronyms (e.g. EBC, UN, AU, NGO) are valid
    const isAcronym = /^[A-Z]{2,6}$/.test(word);
    
    // Check if word is valid directly or through recursive Cushitic agglutinative deconstruction
    let isValid = isAcronym || (!hasExcessiveRepeats && !hasInternalQuotes && (isValidAgglutinativeWord(lowerWord) || isValidAgglutinativeWord(clean)));

    if (!isValid && clean.length > 1) {
      let suggestions = [];

      // Check if word contains internal double-quotes (accidental shift key for glottal apostrophe)
      if (hasInternalQuotes) {
        const glottalApostrophe = word.replace(/"/g, "'");
        if (isValidAgglutinativeWord(glottalApostrophe.toLowerCase()) || isValidAgglutinativeWord(clean)) {
          suggestions.push({
            word: glottalApostrophe,
            distance: 0.1,
            reason: "Hudancho soorri (Glottal quote typo: use single apostrophe ' instead of double quote \")",
            isPureGemination: true
          });
        }
      }

      // If the word has 3+ repeats, check if collapsing down to 2 repeats produces a valid word (e.g. hosannnoha -> hosannoha)
      if (hasExcessiveRepeats) {
        const normalized2 = clean.replace(/([a-z])\1{2,}/g, '$1$1');
        if (isValidAgglutinativeWord(normalized2) || SIDAAMU_DICTIONARY.has(normalized2)) {
          let formatted = normalized2;
          if (word[0] === word[0].toUpperCase() && word.slice(1) === word.slice(1).toLowerCase()) {
            formatted = normalized2[0].toUpperCase() + normalized2.slice(1);
          }
          suggestions.push({
            word: formatted,
            distance: 0.1,
            reason: "Qubee xabbino (Gemination typo: max 2 repeats allowed)",
            isPureGemination: true
          });
        }
        const normalized1 = clean.replace(/([a-z])\1{2,}/g, '$1');
        if (normalized1 !== normalized2 && (isValidAgglutinativeWord(normalized1) || SIDAAMU_DICTIONARY.has(normalized1))) {
          let formatted = normalized1;
          if (word[0] === word[0].toUpperCase() && word.slice(1) === word.slice(1).toLowerCase()) {
            formatted = normalized1[0].toUpperCase() + normalized1.slice(1);
          }
          suggestions.push({
            word: formatted,
            distance: 0.15,
            reason: "Qubee xabbino (Consonant repeat)",
            isPureGemination: true
          });
        }
      }

      if (suggestions.length === 0) {
        suggestions = getSuggestions(clean);
        if (suggestions.length === 0 && hasExcessiveRepeats) {
          const normalizedClean = clean.replace(/([a-z])\1{2,}/g, '$1$1');
          suggestions = getSuggestions(normalizedClean);
        }
      }

      // If STILL no close match, provide a fallback alert so it's NEVER silently ignored!
      if (suggestions.length === 0) {
        // Look for the closest root starting with the first 3 letters
        let rootSuggestions = [];
        const prefix3 = clean.slice(0, 3);
        for (const dictWord of SIDAAMU_DICTIONARY) {
          if (dictWord.startsWith(prefix3) && dictWord.length >= 4) {
            rootSuggestions.push(dictWord);
            if (rootSuggestions.length >= 2) break;
          }
        }

        if (rootSuggestions.length > 0) {
          suggestions = rootSuggestions.map(rw => ({
            word: rw,
            distance: 1.5,
            reason: `Danchare buuxi: Tini qaale dikarantino (Close root: ${rw})`
          }));
        } else {
          suggestions = [{
            word: null, // NO button replacing with itself!
            distance: 2.0,
            reason: "Tini qaale dikarantino (Unrecognized word; check spelling)"
          }];
        }
      }

      issues.push({
        original: word,
        start: match.index,
        end: match.index + word.length,
        isGrammar: false,
        suggestions: suggestions
      });
    }
  }

  // 2. Syntactic Grammar Concord check
  const grammarIssues = checkGrammarAgreement(text);
  
  // Combine issues (avoiding duplicates if a word has both)
  grammarIssues.forEach(g => {
    if (!issues.some(item => item.start === g.start && item.end === g.end)) {
      issues.push(g);
    }
  });

  // Sort by appearance in text
  issues.sort((a, b) => a.start - b.start);

  renderResults(text, issues);
  return issues;
}

// Render UI Highlights and Suggestions
function renderResults(text, issues) {
  // 1. Update stats
  const totalWords = text.trim() ? text.trim().split(/\s+/).length : 0;
  statWords.textContent = `${totalWords.toLocaleString()} qaale`;
  statIssues.textContent = `${issues.length} soro afantino`;
  issueBadge.textContent = `${issues.length} Soro`;

  // 2. Render live backdrop highlights
  if (issues.length === 0) {
    highlights.innerHTML = escapeHtml(text);
    suggestionsList.innerHTML = '';
    suggestionsList.appendChild(emptyState);
    return;
  }

  let highlightedHtml = '';
  let lastIndex = 0;

  issues.forEach(issue => {
    highlightedHtml += escapeHtml(text.substring(lastIndex, issue.start));
    const markClass = issue.isGrammar ? 'grammar' : 'typo';
    highlightedHtml += `<mark class="${markClass}">${escapeHtml(issue.original)}</mark>`;
    lastIndex = issue.end;
  });
  highlightedHtml += escapeHtml(text.substring(lastIndex));
  highlights.innerHTML = highlightedHtml;

  // 3. Render Suggestion Cards
  suggestionsList.innerHTML = '';
  issues.forEach((issue, idx) => {
    const card = document.createElement('div');
    card.className = `suggestion-card ${issue.isGrammar ? 'grammar-card' : ''}`;

    const topSug = issue.suggestions[0];
    const categoryTag = issue.isGrammar ? 'Seera (Grammar)' : `${Math.round(Math.max(60, 100 - topSug.distance * 25))}% garaho`;

    card.innerHTML = `
      <div class="card-header">
        <span class="original-word">${escapeHtml(issue.original)}</span>
        <span class="confidence-tag">${categoryTag}</span>
      </div>
      <div class="reason-text">${topSug.reason}</div>
      <div class="card-action">
        ${issue.suggestions.filter(s => s.word && s.word.toLowerCase() !== issue.original.toLowerCase()).map(s => `
          <button class="btn-fix" data-original="${escapeHtml(issue.original)}" data-replacement="${escapeHtml(s.word)}">
            Woyyeessi → <strong>${escapeHtml(s.word)}</strong>
          </button>
        `).join('')}
      </div>
    `;
    suggestionsList.appendChild(card);
  });

  // Attach click-to-fix handlers
  document.querySelectorAll('.btn-fix').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const orig = btn.getAttribute('data-original');
      const repl = btn.getAttribute('data-replacement');
      replaceFirst(orig, repl);
    });
  });
}

// Replace word in editor and re-analyze
function replaceFirst(orig, repl) {
  const currentText = editor.value;
  const regex = new RegExp(`\\b${orig}\\b`);
  editor.value = currentText.replace(regex, repl);
  syncScroll();
  analyzeText();
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function syncScroll() {
  backdrop.scrollTop = editor.scrollTop;
  backdrop.scrollLeft = editor.scrollLeft;
}

// Event Listeners
editor.addEventListener('input', () => {
  syncScroll();
  analyzeText();
  updateAutocomplete();
});
editor.addEventListener('click', updateAutocomplete);
editor.addEventListener('keyup', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
    updateAutocomplete();
  }
});
editor.addEventListener('scroll', syncScroll);

document.getElementById('btn-sample').addEventListener('click', () => {
  editor.value = SAMPLE_TEXT;
  syncScroll();
  analyzeText();
});

document.getElementById('btn-clear').addEventListener('click', () => {
  editor.value = '';
  syncScroll();
  analyzeText();
});

document.getElementById('btn-check').addEventListener('click', () => {
  analyzeText();
});

// Run initial check
analyzeText();
