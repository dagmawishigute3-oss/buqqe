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
  "gitaare", "koatte", "seesa"
]);

// Sidaamu Multilayer Agglutinative Morphemes (Kawachi 2007, Chapter 4-7)
// Quantifier clitics: baal-a-nku -> baalanku / baalunku, mittu-nka -> mittunka (Kawachi 2007 §4.1.6)
const L_QUANT = ["nku", "nka", "nta", "nti"];
// Layer 1: Conjunctions, Focus, Polar Questions & Possessives (Kawachi §3.8, §4.1.5)
const L1_CONJ = ["nna", "na", "no", "hono", "teno", "ti", "richi", "richu", "richo", "ri", "re", "yi", "ya", "'ya", "si", "se", "sa", "nsa", "nke", "'ne", "mme", "he", "'e"];
const L2_CASE_CONVERB = [
  "wiinni", "senni", "nniiti", "tenniiti", "tenni", "teenti", "eenna", "geeshsha", "ra", "wa", "unni", "nni",
  "ha", "ho", "hu", "te", "ti", "ta", "ro", "uro", "turo", "ituro", "tiro", "iro", "amiro", "amuro", "hero", "ero", "nara", "inara", "aana", "giddo", "le", "aate", "ate", "ite", "aati", "eeti", "ooti",
  "nanni", "inanni", "nani", "inani", "tanani", "itayi", "tayi", "inayi", "nayi", "ene", "nshe", "kkinni", "nkinni", "nkkanni", "nkanni"
];
const L3_NEG = ["umokki", "ittokki", "inokki", "tinokki", "nummokki", "kki", "nnaancho", "tooti", "ooti", "toonte", "oonte"];
const L4_NOM_PLUR = [
  "ubba", "ooshshe", "ooshshu", "ooshshi", "uwwa", "uwa", "oolle", "uulle", "male", "imale", "weelo",
  "cho", "tte", "tta", "imma", "aancho", "aanchu", "aanchi", "aano", "aanu", "eeyye",
  "aasincho", "aasine", "aasinu", "mooshsho", "mooshshu", "mooshshe", "oota", "ootu", "ooti",
  "ishsha", "ishshi", "ishshu", "eenya", "eenyi", "eenyu"
];
const L5_PASS_VERB = [
  "lanni", "amanni", "anni", "siisanno", "anno", "tanno", "ino", "tino", "inno", "tinno", "anna", "tanna", "tanni", "itanni",
  "ama", "amanno", "amantanno", "amino", "amantino", "aminno", "amantinno", "ame", "ami",
  "antanno", "antino", "antinno", "antinoonni", "antinanni", "ante", "anta",
  "itto", "ittoo", "ootto", "atto", "aatto", "ummo", "oommo", "eemmo", "tinanni", "tinoonni", "tinonni", "tine", "tini", "ine", "ini",
  "inanni", "nanni", "itanno", "itino", "itinno", "itine", "itinanni", "itanna", "itinoonni", "iyye", "adha", "idha", "adhanno", "idhanno", "adhe", "idhe", "siisa", "inoonni", "itta", "yemmo", "womo", "ire", "iri", "e", "te", "yu", "ninoommo", "tinoommo", "noommo", "noonni", "oonni", "ntanni", "antanni"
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
      if (c === "unni" || c === "aati" || c === "eeti" || c === "ooti" || c === "aate" || c === "ate" || c === "ite" || c === "nayi" || c === "inayi" || c === "tayi" || c === "itayi") {
        for (const tv of ["a", "o", "e", "i", "u"]) {
          if (SIDAAMU_DICTIONARY.has(stem + tv) || isValidAgglutinativeWord(stem + tv, _depth + 1)) return true;
        }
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
        if (c === "oonni" || c === "oommo" || c === "eemmo" || c === "e" || c === "anni") {
          if (stem.endsWith("ll") || stem.endsWith("rr") || stem.endsWith("mm")) {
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
