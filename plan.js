/* Osobný plán (verzia 2): poradie lekcií a nové lekcie p1–p8.
   weeks[].steps = poradie lekcií v týždni. Lekcie z content.js, ktoré v steps nie sú, ostávajú ako voliteľné (★).
   Repozitár je verejný: nepíš sem osobné údaje ani výsledky testov. */
(() => {
const C = window.CONTENT;
C.plan = {
  title: "Osobný plán na 11 týždňov",
  intro: "Pozdravy, rodina, práca, privlastňovacie zámená, dni a mesiace sú medzi voliteľnými lekciami. Začínaš číslami a vekom, potom ide oblečenie a slovesá bežného dňa.",
  habits: [
    "Každý deň 5 minút čísel nahlas (hra Číselný tréner).",
    "10–12 nových slov denne, viac nie. Zvyšok urobí opakovanie.",
    "Dvakrát do týždňa krátky text do denníka: jeden o dni, jeden o víkende.",
    "Dva dlhé texty týždenne v čitárni, druhé čítanie nahlas.",
    "Pred každým „есть“ sa zastav: ak je to slovenské „je“, vynechaj ho."
  ]
};
C.weeks = [
  { n: 1, title: "Čísla, vek a zbytočné „есть“", topics: "čísla do 1000, vek, ceny, najčastejšie slovenské chyby", grammar: "год / го'да / лет, 2. pád po číslach, kedy nepísať есть",
    steps: ["p1", "w2l2", "p2", "b3"],
    free: "Predstav ľudí, ktorí sú ti blízki: ako sa volajú, koľko majú rokov a odkiaľ sú. Všetky čísla píš slovom (5–7 viet).",
    hints: "его'/её зову'т, ему'/ей … лет, он из …, у меня' два …, вме'сте" },
  { n: 2, title: "Oblečenie, farby a vzhľad", topics: "oblečenie, obuv, farby, vlasy a oči, povaha", grammar: "zhoda prídavných mien (голубы'е глаза'), на нём / на ней",
    steps: ["w3l3", "p3", "w3l1", "w3l2", "w3l4"],
    free: "Opíš človeka, ktorého dobre poznáš: vek, vzhľad, povaha a čo má dnes na sebe (6–8 viet).",
    hints: "у него' … глаза', на ней …, он но'сит …, он немно'го лени'вый, он всегда' …" },
  { n: 3, title: "Môj deň a hodiny", topics: "hodiny, denný režim, ako často, cesta do práce", grammar: "slovesá na -ся, хоте'ть / мочь / жить, уме'ть vs. знать, идти'/ходи'ть, е'хать/е'здить",
    steps: ["b4", "p4", "p5", "p6"],
    free: "Opíš svoj bežný pracovný deň od rána do večera. Pri každej činnosti napíš čas (7–9 viet).",
    hints: "я просыпа'юсь в …, пото'м, по'сле рабо'ты, иногда', обы'чно, я ложу'сь спать" },
  { n: 4, title: "Domov a počasie", topics: "izby, nábytok, upratovanie, počasie, protiklady", grammar: "идёт дождь, тепло' bez есть, porovnávanie (6. pád preskakuješ, už ho vieš)",
    steps: ["p7", "p8", "b5"],
    free: "Opíš svoj byt alebo dom a povedz, aké je dnes vonku počasie (6–8 viet).",
    hints: "в кварти'ре три ко'мнаты, в ва'нной, на второ'м этаже', сего'дня хо'лодно, идёт снег" },
  { n: 5, title: "Jedlo, reštaurácia a nákupy", topics: "objednávka, recept, nákup", grammar: "4. pád, хоте'ть v celej tabuľke, мо'жно / ну'жно", free: "Napíš, čo si včera jedol a čo si dnes chceš uvariť (6–8 viet).", hints: "я хочу' пригото'вить, мне ну'жно купи'ть, в рестора'не" },
  { n: 6, title: "Mesto a cesta", topics: "doprava, smer, orientácia", grammar: "е'хать vs. е'здить, predpony при-/у-, из vs. с", free: "Opíš cestu z domu do práce alebo do obchodu (6–8 viet).", hints: "снача'ла, пото'м, напра'во, нале'во, пешко'м, на авто'бусе" },
  { n: 7, title: "Voľný čas", topics: "šport, hudba, filmy, priatelia", grammar: "занима'ться + 7. pád, игра'ть в / на, свобо'дное вре'мя", free: "Napíš, čo robíš vo voľnom čase a s kým (6–8 viet).", hints: "в свобо'дное вре'мя, я занима'юсь, вме'сте с друзья'ми" },
  { n: 8, title: "Čo som robil", topics: "víkend, dovolenka, spomienky", grammar: "minulý čas a vid v písaní, ка'ждое ле'то е'здил", free: "Napíš, čo si robil minulý víkend (8–10 viet).", hints: "в суббо'ту, снача'ла, пото'м, я посмотре'л, мы е'здили" },
  { n: 9, title: "Plány a dohody", topics: "pozvanie, stretnutie, plány", grammar: "бу'ду + infinitív, dokonavý budúci čas (пригото'влю)", free: "Napíš, čo plánuješ na budúci týždeň (8–10 viet).", hints: "я бу'ду рабо'тать, я пригото'влю, е'сли бу'дет тепло'" },
  { n: 10, title: "Súvislé rozprávanie", topics: "príbeh, názor, vysvetlenie", grammar: "кото'рый v správnom rode, spojky а / но / потому' что / когда'", free: "Porozprávaj príbeh, ktorý sa ti naozaj stal (10–12 viet).", hints: "одна'жды, кото'рый, поэ'тому, в конце' концо'в" },
  { n: 11, title: "A2 finále", topics: "opakovanie, simulácia skúšky", grammar: "súhrn pádov, časov a pravopisu", free: "Napíš kamarátovi list: čo je nové, čo si robil a čo plánuješ (10–12 viet).", hints: "Приве'т!, у меня' всё хорошо', неда'вно, ско'ро, пиши'!" }
];

C.lessons.push(
  {
    id: "p1", week: 1, order: 1, title: "Čistý štart: kde Slováka zradí slovenčina",
    goal: "Zbavíš sa zbytočného „есть“ a zafixuješ её зову́т, из / с a pár slov, ktoré zvádzajú k slovenčine.",
    items: [
      ["её зову'т А'нна", "volá sa Anna", "doslova „ju volajú“, preto её, nie она́"],
      ["его' зову'т Ива'н", "volá sa Ivan"],
      ["здесь тепло'", "je tu teplo", "slovenské „je“ sa vynecháva"],
      ["здесь есть кафе'", "je tu kaviareň", "есть = existuje, nachádza sa"],
      ["са'мое тру'дное", "najťažšie (na tom)"],
      ["мы из Братисла'вы", "sme z Bratislavy", "z = из, nikdy „з“"],
      ["я иду' с рабо'ты", "idem z práce", "на рабо́те → с рабо́ты"],
      ["я иду' из магази'на", "idem z obchodu", "в магази́не → из магази́на"],
      ["вме'сте", "spolu", "nie „разом“"],
      ["после'дний", "posledný", "nie „остатний“"],
      ["други'е лю'ди", "iní ľudia"],
      ["то'лько", "len, iba", "píše sa o, hoci počuješ [tóľka]"],
      ["не'сколько", "niekoľko"],
      ["день рожде'ния", "narodeniny"],
      ["води'тель", "vodič"],
      ["приложе'ние", "aplikácia"],
      ["я хочу' помо'чь", "chcem pomôcť", "infinitív помо́чь má na konci ь"]
    ],
    text: {
      lines: [
        ["Э'то моя' подру'га. Её зову'т Ната'ша.", "To je moja kamarátka. Volá sa Nataša."],
        ["Она' из Ки'ева, но сейча'с живёт в Братисла'ве.", "Je z Kyjeva, ale teraz žije v Bratislave."],
        ["Её муж — води'тель, его' зову'т Оле'г.", "Jej manžel je vodič, volá sa Oleg."],
        ["На на'шей у'лице есть кафе', там всегда' тепло' и ую'тно.", "Na našej ulici je kaviareň, je tam vždy teplo a útulne."],
        ["Мы ча'сто сиди'м там вме'сте по'сле рабо'ты.", "Často tam spolu sedíme po práci."]
      ],
      q: [
        { q: "Kde teraz žije Nataša?", opts: ["V Bratislave", "V Kyjeve", "V Moskve"], a: 0 },
        { q: "Prečo je vo vete o kaviarni „есть“?", opts: ["Hovorí, že tam existuje", "Je to slovenské „je teplo“", "Je to minulý čas"], a: 0 }
      ]
    },
    grammar: {
      title: "Kedy (ne)napísať есть",
      html: "<table><tr><th>slovensky</th><th>po rusky</th></tr><tr><td>Je teplo.</td><td>Тепло́.</td></tr><tr><td>Je to ťažké.</td><td>Э́то тру́дно.</td></tr><tr><td>Najťažšie je čítať.</td><td>Са́мое тру́дное — чита́ть.</td></tr><tr><td>Mám brata.</td><td>У меня́ <b>есть</b> брат.</td></tr><tr><td>Je tu kaviareň.</td><td>Здесь <b>есть</b> кафе́.</td></tr></table><p><b>Pomôcka:</b> есть napíš len vtedy, keď ho vieš nahradiť slovom „existuje“ alebo „mám“.</p><p><b>из / с:</b> kde hovoríš <b>в</b>, tam je smer von <b>из</b> (в магази́не → из магази́на). Kde hovoríš <b>на</b>, tam je <b>с</b> (на рабо́те → с рабо́ты).</p>",
      ex: [
        { q: "Сего́дня ___. (je teplo)", opts: ["тепло", "есть тепло", "есть тёплый"], a: 0 },
        { q: "В го́роде ___ теа́тр. (je, nachádza sa)", opts: ["есть", "э́то", "он"], a: 0 },
        { q: "___ зову́т Мари́на.", opts: ["Её", "Она", "Ей"], a: 0 },
        { q: "Я иду́ ___ рабо́ты.", opts: ["с", "из", "з"], a: 0 },
        { q: "Он ___ Слова́кии.", opts: ["из", "с", "од"], a: 0 },
        { q: "Я студе́нт, ___ она́ врач.", opts: ["а", "но", "и"], a: 0 }
      ]
    },
    write: [
      ["Volá sa Anna.", ["Её зову'т А'нна."]],
      ["Je tu teplo.", ["Здесь тепло'.", "Тут тепло'."]],
      ["Idem z práce.", ["Я иду' с рабо'ты.", "Иду' с рабо'ты."]],
      ["Najťažšie je písať.", ["Са'мое тру'дное — писа'ть."]],
      ["Sme zo Slovenska.", ["Мы из Слова'кии."]],
      ["Žijeme spolu.", ["Мы живём вме'сте."]]
    ]
  },
  {
    id: "p2", week: 1, order: 3, title: "Čísla 11–19 a počítanie vecí",
    goal: "Napíšeš bez chyby čísla 11–19 a správne spočítaš ľudí, dni, týždne a mesiace.",
    items: [
      ["оди'ннадцать", "jedenásť", "dve н"],
      ["трина'дцать", "trinásť"],
      ["четы'рнадцать", "štrnásť", "bez е: четыр-, nie „четыре-“"],
      ["пятна'дцать", "pätnásť", "bez ь uprostred"],
      ["шестна'дцать", "šestnásť"],
      ["семна'дцать", "sedemnásť"],
      ["восемна'дцать", "osemnásť"],
      ["девятна'дцать", "devätnásť"],
      ["два'дцать оди'н", "dvadsaťjeden"],
      ["два сы'на", "dvaja synovia", "nie „двух сынов“"],
      ["две сестры'", "dve sestry", "ženský rod: две"],
      ["две неде'ли", "dva týždne"],
      ["пять неде'ль", "päť týždňov"],
      ["три ме'сяца", "tri mesiace"],
      ["шесть ме'сяцев", "šesť mesiacov"],
      ["де'сять дней", "desať dní"],
      ["мно'го друзе'й", "veľa priateľov"]
    ],
    text: {
      lines: [
        ["В на'шей семье' пять челове'к.", "V našej rodine je päť ľudí."],
        ["У сестры' два сы'на: им четы'рнадцать и семна'дцать лет.", "Sestra má dvoch synov: majú štrnásť a sedemnásť rokov."],
        ["Мла'дшей до'чери оди'ннадцать ме'сяцев.", "Najmladšia dcéra má jedenásť mesiacov."],
        ["Че'рез две неде'ли мы все е'дем на мо'ре на де'сять дней.", "O dva týždne ideme všetci na desať dní k moru."]
      ],
      q: [
        { q: "Koľko rokov majú synovia?", opts: ["14 a 17", "4 a 7", "14 a 19"], a: 0 },
        { q: "Kedy idú k moru?", opts: ["O dva týždne", "O dva mesiace", "O desať dní"], a: 0 }
      ]
    },
    grammar: {
      title: "1 / 2–4 / 5 a viac",
      html: "<p>Po čísle rozhoduje <b>posledná číslica</b>. Po 11–14 ide vždy tretí stĺpec.</p><div><table><tr><th>1</th><th>2–4</th><th>5–20, veľa</th></tr><tr><td>год</td><td>го́да</td><td>лет</td></tr><tr><td>сын</td><td>сы́на</td><td>сынове́й</td></tr><tr><td>рубль</td><td>рубля́</td><td>рубле́й</td></tr><tr><td>день</td><td>дня</td><td>дней</td></tr><tr><td>неде́ля</td><td>неде́ли</td><td>неде́ль</td></tr><tr><td>ме́сяц</td><td>ме́сяца</td><td>ме́сяцев</td></tr></table></div><p><b>два</b> je mužský a stredný rod, <b>две</b> ženský: два бра́та, две сестры́.</p><p><b>Pravopis:</b> všetky čísla 11–19 končia na <b>-на́дцать</b> alebo <b>-надцать</b> s písmenom <b>ц</b> a <b>ь</b> na konci.</p>",
      ex: [
        { q: "Мне два́дцать семь ___.", opts: ["лет", "года", "годов"], a: 0 },
        { q: "У него́ два ___.", opts: ["сына", "сыновей", "сыны"], a: 0 },
        { q: "че́рез ___ неде́ли", opts: ["две", "два", "двух"], a: 0 },
        { q: "двена́дцать ___", opts: ["месяцев", "месяца", "месяц"], a: 0 },
        { q: "Ktoré je napísané správne?", opts: ["четырнадцать", "четырнадсать", "четыренадцать"], a: 0 },
        { q: "Ktoré je napísané správne?", opts: ["одиннадцать", "одинадцать", "одиннадцат"], a: 0 }
      ]
    },
    write: [
      ["Mám dvoch synov.", ["У меня' два сы'на."]],
      ["Má štrnásť rokov. (ona)", ["Ей четы'рнадцать лет."]],
      ["o dva týždne", ["че'рез две неде'ли"]],
      ["Mám veľa priateľov.", ["У меня' мно'го друзе'й."]],
      ["Má devätnásť rokov. (on)", ["Ему' девятна'дцать лет."]]
    ]
  },
  {
    id: "p3", week: 2, order: 2, title: "Oblečenie a obuv",
    goal: "Pomenuješ bežné oblečenie aj obuv a povieš, čo má kto na sebe.",
    items: [
      ["брю'ки", "nohavice", "len množné číslo"],
      ["футбо'лка", "tričko"],
      ["сви'тер", "sveter"],
      ["ю'бка", "sukňa"],
      ["пальто'", "kabát", "nesklonné, stredný rod"],
      ["костю'м", "oblek"],
      ["ша'пка", "čiapka"],
      ["шарф", "šál"],
      ["перча'тки", "rukavice"],
      ["носки'", "ponožky"],
      ["о'бувь", "obuv", "ženský rod: зи́мняя о́бувь"],
      ["ту'фли", "topánky (poltopánky, lodičky)"],
      ["кроссо'вки", "tenisky"],
      ["сапоги'", "čižmy"],
      ["я ношу' джи'нсы", "nosím džínsy"],
      ["на ней зелёное пла'тье", "má na sebe zelené šaty"],
      ["я надева'ю ку'ртку", "obliekam si bundu"],
      ["тебе' идёт э'тот цвет", "táto farba ti pristane"]
    ],
    text: {
      lines: [
        ["Зимо'й я ношу' сви'тер, тёплую ку'ртку и ша'пку.", "V zime nosím sveter, teplú bundu a čiapku."],
        ["На рабо'ту я надева'ю чёрные брю'ки и бе'лую руба'шку.", "Do práce si obliekam čierne nohavice a bielu košeľu."],
        ["Моя' сестра' лю'бит пла'тья. Сего'дня на ней си'нее пла'тье и кра'сные ту'фли.", "Moja sestra má rada šaty. Dnes má na sebe modré šaty a červené topánky."],
        ["А до'ма мы все но'сим ста'рые футбо'лки.", "A doma všetci nosíme staré tričká."]
      ],
      q: [
        { q: "Čo si oblieka do práce?", opts: ["Čierne nohavice a bielu košeľu", "Džínsy a tričko", "Sveter a čiapku"], a: 0 },
        { q: "Aké topánky má dnes sestra?", opts: ["Červené", "Modré", "Čierne"], a: 0 }
      ]
    },
    grammar: {
      title: "Čo mám na sebe: на мне, я ношу́",
      html: "<table><tr><th>význam</th><th>po rusky</th></tr><tr><td>práve teraz mám na sebe</td><td><b>на мне</b> / на нём / на ней + 1. pád</td></tr><tr><td>nosím bežne</td><td>я <b>ношу́</b>, он <b>но́сит</b> + 4. pád</td></tr><tr><td>obliekam si (kus)</td><td>я <b>надева́ю</b> + 4. pád</td></tr></table><p>Брю́ки, джи́нсы, очки́ majú len množné číslo, preto <b>чёрные</b> брю́ки.</p><p><b>Mäkké a tvrdé:</b> pri farbe си́ний píšeš <b>-ий</b>, nie „синый“: си́ний, си́няя, си́нее, си́ние.</p>",
      ex: [
        { q: "На ней ___ пла́тье.", opts: ["красное", "красная", "красный"], a: 0 },
        { q: "Он но́сит ___ брю́ки.", opts: ["чёрные", "чёрный", "чёрная"], a: 0 },
        { q: "Я надева́ю ___. (bunda)", opts: ["куртку", "куртка", "куртки"], a: 0 },
        { q: "Ktoré je napísané správne?", opts: ["синий", "синый", "сыний"], a: 0 },
        { q: "___ нём се́рый костю́м.", opts: ["На", "У", "В"], a: 0 }
      ]
    },
    write: [
      ["Nosím džínsy a tričko.", ["Я ношу' джи'нсы и футбо'лку."]],
      ["Má na sebe zelené šaty. (ona)", ["На ней зелёное пла'тье."]],
      ["Má na sebe modrý sveter. (on)", ["На нём си'ний сви'тер."]],
      ["Obliekam si bundu.", ["Я надева'ю ку'ртку."]],
      ["Kde sú moje topánky?", ["Где мои' ту'фли?"]]
    ]
  },
  {
    id: "p4", week: 3, order: 2, title: "Môj deň: slovesá na -ся",
    goal: "Opíšeš celý deň od zobudenia po spánok a nezabudneš na -сь a -ся.",
    items: [
      ["я просыпа'юсь", "zobúdzam sa"],
      ["я умыва'юсь", "umývam sa"],
      ["я принима'ю душ", "sprchujem sa"],
      ["я одева'юсь", "obliekam sa"],
      ["я за'втракаю", "raňajkujem"],
      ["я выхожу' из до'ма", "vychádzam z domu"],
      ["я начина'ю рабо'тать", "začínam pracovať"],
      ["я обе'даю", "obedujem"],
      ["по'сле рабо'ты", "po práci"],
      ["я возвраща'юсь домо'й", "vraciam sa domov", "domov = домо́й, doma = до́ма"],
      ["я убира'ю кварти'ру", "upratujem byt"],
      ["я гото'влю у'жин", "varím večeru"],
      ["я у'жинаю", "večeriam"],
      ["я отдыха'ю", "oddychujem"],
      ["я ложу'сь спать", "idem spať"],
      ["я спешу'", "ponáhľam sa", "пора́ = je čas (už treba ísť)"],
      ["не торопи'сь!", "neponáhľaj sa!"]
    ],
    text: {
      lines: [
        ["Я просыпа'юсь в полседьмо'го, но встаю' то'лько в семь.", "Zobúdzam sa o pol siedmej, ale vstávam až o siedmej."],
        ["Я умыва'юсь, одева'юсь и бы'стро за'втракаю.", "Umyjem sa, oblečiem sa a rýchlo sa naraňajkujem."],
        ["В во'семь я выхожу' из до'ма, потому' что рабо'та начина'ется в де'вять.", "O ôsmej vychádzam z domu, lebo práca sa začína o deviatej."],
        ["По'сле рабо'ты я возвраща'юсь домо'й и гото'влю у'жин.", "Po práci sa vraciam domov a varím večeru."],
        ["В оди'ннадцать я ложу'сь спать.", "O jedenástej idem spať."]
      ],
      q: [
        { q: "O koľkej vstáva?", opts: ["O siedmej", "O pol siedmej", "O ôsmej"], a: 0 },
        { q: "Čo robí po práci?", opts: ["Vracia sa domov a varí", "Ide do posilňovne", "Upratuje"], a: 0 }
      ]
    },
    grammar: {
      title: "-ся alebo -сь?",
      html: "<p>Slovenské „sa“ je v ruštine <b>prilepené na koniec slovesa</b>. Po samohláske <b>-сь</b>, po spoluhláske <b>-ся</b>.</p><table><tr><td>я просыпа́ю<b>сь</b></td><td>мы просыпа́ем<b>ся</b></td></tr><tr><td>ты просыпа́ешь<b>ся</b></td><td>вы просыпа́ете<b>сь</b></td></tr><tr><td>он просыпа́ет<b>ся</b></td><td>они́ просыпа́ют<b>ся</b></td></tr></table><p>Minulý čas: он просыпа́л<b>ся</b>, она́ просыпа́ла<b>сь</b>, они́ просыпа́ли<b>сь</b>.</p><p><b>Pozor:</b> tvar pre „ty“ má vždy <b>ь</b>: рабо́та<b>ешь</b>, гото́в<b>ишь</b>, просыпа́<b>ешься</b>.</p>",
      ex: [
        { q: "Я ___ в семь.", opts: ["просыпаюсь", "просыпаюся", "просыпаю"], a: 0 },
        { q: "Он ___ в семь.", opts: ["просыпается", "просыпаеться", "просыпает"], a: 0 },
        { q: "Когда́ ты ___ домо́й?", opts: ["возвращаешься", "возвращаешся", "возвращаешь"], a: 0 },
        { q: "Она́ вчера́ по́здно ___.", opts: ["проснулась", "проснулася", "проснула"], a: 0 },
        { q: "Что ты ___ на у́жин?", opts: ["готовишь", "готовиш", "готовит"], a: 0 },
        { q: "Я иду́ ___. (domov)", opts: ["домой", "дома", "в доме"], a: 0 }
      ]
    },
    write: [
      ["Zobúdzam sa o siedmej.", ["Я просыпа'юсь в семь.", "Я просыпа'юсь в семь часо'в."]],
      ["Po práci upratujem byt.", ["По'сле рабо'ты я убира'ю кварти'ру."]],
      ["Vraciame sa domov.", ["Мы возвраща'емся домо'й."]],
      ["Kedy ideš spať?", ["Когда' ты ложи'шься спать?"]],
      ["Ponáhľam sa do práce.", ["Я спешу' на рабо'ту.", "Я тороплю'сь на рабо'ту."]]
    ]
  },
  {
    id: "p5", week: 3, order: 3, title: "Chcem, môžem, viem",
    goal: "Prestaneš sa vyhýbať prítomnému času: хоте́ть, мочь, жить, есть, пить, по́мнить.",
    items: [
      ["я хочу' спать", "chcem spať"],
      ["ты хо'чешь чай?", "chceš čaj?"],
      ["мы хоти'м есть", "chceme jesť; sme hladní"],
      ["они' хотя'т домо'й", "chcú ísť domov"],
      ["я могу' помо'чь", "môžem pomôcť"],
      ["ты мо'жешь прийти'?", "môžeš prísť?"],
      ["они' не мо'гут", "nemôžu"],
      ["я уме'ю пла'вать", "viem plávať", "zručnosť = уме́ть"],
      ["я зна'ю э'то сло'во", "poznám to slovo", "fakt = знать"],
      ["ты уме'ешь гото'вить?", "vieš variť?"],
      ["мы живём в го'роде", "žijeme v meste"],
      ["они' живу'т в дере'вне", "žijú na dedine"],
      ["я по'мню", "pamätám si"],
      ["ты по'мнишь её?", "pamätáš si ju?"],
      ["я пью ко'фе", "pijem kávu"],
      ["я ем суп", "jem polievku"],
      ["что ты ешь?", "čo ješ?"]
    ],
    text: {
      lines: [
        ["Мои' роди'тели живу'т в дере'вне, а мы с жено'й живём в го'роде.", "Moji rodičia žijú na dedine a my s manželkou žijeme v meste."],
        ["Они' не хотя'т жить в кварти'ре: там нет са'да.", "Nechcú žiť v byte: nie je tam záhrada."],
        ["Па'па уме'ет всё: стро'ить, гото'вить и да'же шить.", "Otec vie všetko: stavať, variť a dokonca aj šiť."],
        ["Я уме'ю то'лько гото'вить яи'чницу.", "Ja viem pripraviť len praženicu."],
        ["Но е'сли роди'тели хотя'т, я всегда' могу' помо'чь.", "Ale ak rodičia chcú, vždy môžem pomôcť."]
      ],
      q: [
        { q: "Prečo rodičia nechcú žiť v byte?", opts: ["Nie je tam záhrada", "Je drahý", "Je ďaleko"], a: 0 },
        { q: "Čo vie rozprávač uvariť?", opts: ["Len praženicu", "Všetko", "Polievku"], a: 0 }
      ]
    },
    grammar: {
      title: "хоте́ть, мочь, жить",
      html: "<table><tr><th></th><th>хоте́ть</th><th>мочь</th><th>жить</th></tr><tr><td>я</td><td>хочу́</td><td>могу́</td><td>живу́</td></tr><tr><td>ты</td><td>хо́чешь</td><td>мо́жешь</td><td>живёшь</td></tr><tr><td>он/она́</td><td>хо́чет</td><td>мо́жет</td><td>живёт</td></tr><tr><td>мы</td><td>хоти́м</td><td>мо́жем</td><td>живём</td></tr><tr><td>вы</td><td>хоти́те</td><td>мо́жете</td><td>живёте</td></tr><tr><td>они́</td><td>хотя́т</td><td>мо́гут</td><td>живу́т</td></tr></table><p><b>хоте́ть</b> mení v množnom čísle kmeň aj koncovky: хо́чет → хоти́м, хотя́т.</p><p><b>уме́ть</b> = mať zručnosť (уме́ю пла́вать). <b>знать</b> = poznať fakt alebo človeka. „Viem po rusky“ = <b>я говорю́ по-ру́сски</b>.</p>",
      ex: [
        { q: "Они́ ___ пить.", opts: ["хотят", "хочут", "хотели"], a: 0 },
        { q: "Мы ___ в Братисла́ве.", opts: ["живём", "жиём", "жили"], a: 0 },
        { q: "Я ___ пла́вать.", opts: ["умею", "знаю", "могу знать"], a: 0 },
        { q: "Ты ___ мне помо́чь?", opts: ["можешь", "можеш", "могешь"], a: 0 },
        { q: "Мы ___ есть.", opts: ["хотим", "хочем", "хотят"], a: 0 },
        { q: "Ktoré je napísané správne?", opts: ["живут", "жиют", "жывут"], a: 0 }
      ]
    },
    write: [
      ["Chcú ísť domov.", ["Они' хотя'т домо'й.", "Они' хотя'т идти' домо'й."]],
      ["Žijeme na dedine.", ["Мы живём в дере'вне."]],
      ["Vieš plávať?", ["Ты уме'ешь пла'вать?"]],
      ["Môžem ti pomôcť.", ["Я могу' тебе' помо'чь.", "Я могу' помо'чь тебе'."]],
      ["Nepamätám si to slovo.", ["Я не по'мню э'то сло'во.", "Я не по'мню э'того сло'ва."]]
    ]
  },
  {
    id: "p6", week: 3, order: 4, title: "Ako často? Idem a chodievam",
    goal: "Rozlíšiš jednu cestu od opakovanej: иду́ / хожу́, е́ду / е́зжу.",
    items: [
      ["ча'сто", "často"],
      ["ре'дко", "zriedka"],
      ["обы'чно", "obyčajne"],
      ["я никогда' не курю'", "nikdy nefajčím", "aj v ruštine dvojitý zápor"],
      ["ка'ждый день", "každý deň"],
      ["ка'ждое ле'то", "každé leto", "4. pád, nie „каждым летом“"],
      ["раз в неде'лю", "raz za týždeň"],
      ["два ра'за в ме'сяц", "dvakrát za mesiac"],
      ["сейча'с я иду' в магази'н", "teraz idem do obchodu"],
      ["я хожу' в бассе'йн", "chodím na plaváreň"],
      ["я е'ду в Пра'гу", "idem do Prahy (dopravou)"],
      ["я е'зжу на рабо'ту на авто'бусе", "jazdím do práce autobusom"],
      ["я иду' пешко'м", "idem pešo"],
      ["мы е'дем на по'езде", "ideme vlakom"],
      ["в про'шлом году'", "minulý rok"],
      ["мы е'здили на мо'ре", "boli sme pri mori (tam a späť)"]
    ],
    text: {
      lines: [
        ["Обы'чно я е'зжу на рабо'ту на авто'бусе.", "Obyčajne jazdím do práce autobusom."],
        ["Но сего'дня тепло', и я иду' пешко'м.", "Ale dnes je teplo a idem pešo."],
        ["Раз в неде'лю я хожу' в бассе'йн.", "Raz za týždeň chodím na plaváreň."],
        ["В де'тстве мы ка'ждое ле'то е'здили в дере'вню к ба'бушке.", "V detstve sme každé leto chodievali na dedinu k babke."],
        ["А в э'том году' мы е'дем на мо'ре.", "A tento rok ideme k moru."]
      ],
      q: [
        { q: "Ako ide dnes do práce?", opts: ["Pešo", "Autobusom", "Autom"], a: 0 },
        { q: "Kam chodievali v detstve?", opts: ["K babke na dedinu", "K moru", "Na plaváreň"], a: 0 }
      ]
    },
    grammar: {
      title: "Jedna cesta alebo stále dokola",
      html: "<table><tr><th></th><th>teraz, jedným smerom</th><th>opakovane, tam aj späť</th></tr><tr><td>pešo</td><td>идти́: я иду́, ты идёшь</td><td>ходи́ть: я хожу́, ты хо́дишь</td></tr><tr><td>dopravou</td><td>е́хать: я е́ду, ты е́дешь</td><td>е́здить: я е́зжу, ты е́здишь</td></tr></table><p>Ak je vo vete <b>ка́ждый, ча́сто, обы́чно, раз в неде́лю</b>, takmer vždy ide o pravý stĺpec.</p><p>Minulosť: Ка́ждое ле́то я <b>е́здил</b> к ба́бушке. Вчера́, когда́ я <b>е́хал</b> домо́й, шёл дождь.</p>",
      ex: [
        { q: "Ка́ждое ле́то он ___ на мо́ре.", opts: ["ездил", "ехал", "ездит вчера"], a: 0 },
        { q: "Смотри́, авто́бус ___!", opts: ["едет", "ездит", "ходит пешком"], a: 0 },
        { q: "Я ча́сто ___ в кино́.", opts: ["хожу", "иду", "еду"], a: 0 },
        { q: "Сейча́с мы ___ домо́й на такси́.", opts: ["едем", "ездим", "ходим"], a: 0 },
        { q: "___ ле́то (každé leto)", opts: ["каждое", "каждый", "каждым"], a: 0 }
      ]
    },
    write: [
      ["Každé leto jazdíme k moru.", ["Ка'ждое ле'то мы е'здим на мо'ре."]],
      ["Teraz idem do obchodu.", ["Сейча'с я иду' в магази'н.", "Я сейча'с иду' в магази'н."]],
      ["Jazdím do práce autobusom.", ["Я е'зжу на рабо'ту на авто'бусе."]],
      ["Raz za týždeň chodím do kina.", ["Раз в неде'лю я хожу' в кино'."]],
      ["Niekedy idem pešo.", ["Иногда' я иду' пешко'м.", "Иногда' я хожу' пешко'м."]]
    ]
  },
  {
    id: "p7", week: 4, order: 1, title: "Byt, izby a upratovanie",
    goal: "Doplníš si slovíčka o bývaní. Gramatiku 6. pádu už vieš, preto je tu len krátko.",
    items: [
      ["ко'мната", "izba", "изба́ = drevenica na dedine"],
      ["ва'нная", "kúpeľňa", "skloňuje sa ako prídavné meno: в ва́нной"],
      ["ку'хня", "kuchyňa"],
      ["спа'льня", "spálňa"],
      ["гости'ная", "obývačka", "в гости́ной"],
      ["туале'т", "záchod"],
      ["балко'н", "balkón"],
      ["эта'ж", "poschodie", "пе́рвый эта́ж = prízemie!"],
      ["на второ'м этаже'", "na prvom poschodí", "ruské druhé = naše prvé"],
      ["окно'", "okno"],
      ["дверь", "dvere", "ženský rod, jednotné číslo"],
      ["крова'ть", "posteľ"],
      ["шкаф", "skriňa"],
      ["стул", "stolička"],
      ["холоди'льник", "chladnička"],
      ["дрова'", "palivové drevo"],
      ["ну'жно убра'ть ко'мнату", "treba upratať izbu"],
      ["я снима'ю кварти'ру", "prenajímam si byt"]
    ],
    text: {
      lines: [
        ["Мы снима'ем кварти'ру на тре'тьем этаже'.", "Prenajímame si byt na druhom poschodí."],
        ["В кварти'ре две ко'мнаты, ку'хня и ва'нная.", "V byte sú dve izby, kuchyňa a kúpeľňa."],
        ["В спа'льне стои'т больша'я крова'ть и шкаф.", "V spálni stojí veľká posteľ a skriňa."],
        ["Гости'ная све'тлая: там два окна' и балко'н.", "Obývačka je svetlá: sú tam dve okná a balkón."],
        ["В суббо'ту мы вме'сте убира'ем кварти'ру.", "V sobotu spolu upratujeme byt."]
      ],
      q: [
        { q: "Koľko izieb má byt?", opts: ["Dve", "Tri", "Jednu"], a: 0 },
        { q: "Kedy upratujú?", opts: ["V sobotu", "V nedeľu", "Každý deň"], a: 0 }
      ]
    },
    grammar: {
      title: "убира́ть alebo убра́ть",
      html: "<p><b>убира́ть</b> = proces alebo zvyk: <i>Я убира́ю ка́ждую суббо́ту.</i></p><p><b>убра́ть</b> = hotový výsledok: <i>Я уже́ убра́л ко́мнату.</i></p><p>Po <b>ну́жно, хочу́, могу́</b> pri jednorazovej úlohe použi dokonavý tvar: <i>Ну́жно убра́ть ку́хню.</i></p><p><b>V byte sú tri izby</b> = В кварти́ре три ко́мнаты. Znova bez есть, lebo dôležitý je počet.</p>",
      ex: [
        { q: "Ка́ждую суббо́ту я ___ кварти́ру.", opts: ["убираю", "убрал", "уберу"], a: 0 },
        { q: "Мне ну́жно ___ ко́мнату сего́дня.", opts: ["убрать", "убираю", "убрал"], a: 0 },
        { q: "Зе́ркало виси́т в ___.", opts: ["ванной", "ванна", "ванную"], a: 0 },
        { q: "„Izba“ v byte je…", opts: ["комната", "изба", "избушка"], a: 0 }
      ]
    },
    write: [
      ["V byte sú tri izby.", ["В кварти'ре три ко'мнаты."]],
      ["Treba upratať kuchyňu.", ["Ну'жно убра'ть ку'хню.", "На'до убра'ть ку'хню."]],
      ["Chladnička je v kuchyni.", ["Холоди'льник на ку'хне.", "Холоди'льник стои'т на ку'хне."]],
      ["Moja izba je malá.", ["Моя' ко'мната ма'ленькая."]]
    ]
  },
  {
    id: "p8", week: 4, order: 2, title: "Počasie po rusky, nie po slovensky",
    goal: "Povieš, aké je, bolo a bude počasie. Dážď v ruštine nepadá, ale ide.",
    items: [
      ["кака'я сего'дня пого'да?", "aké je dnes počasie?"],
      ["на у'лице", "vonku"],
      ["хо'лодно", "zima, chladno"],
      ["жа'рко", "horúco"],
      ["прохла'дно", "sviežo, chladnejšie"],
      ["идёт дождь", "prší", "nie „падает“"],
      ["идёт снег", "sneží"],
      ["све'тит со'лнце", "svieti slnko", "со́лнце čítaj [sónce]"],
      ["ду'ет ве'тер", "fúka vietor"],
      ["о'блачно", "oblačno"],
      ["тума'н", "hmla"],
      ["моро'з", "mráz"],
      ["гроза'", "búrka"],
      ["зонт", "dáždnik"],
      ["плюс де'сять гра'дусов", "plus desať stupňov"],
      ["вчера' бы'ло хо'лодно", "včera bolo chladno"],
      ["за'втра бу'дет тепло'", "zajtra bude teplo"]
    ],
    text: {
      lines: [
        ["Сего'дня на у'лице хо'лодно: ми'нус пять гра'дусов.", "Dnes je vonku zima: mínus päť stupňov."],
        ["У'тром шёл снег, а сейча'с све'тит со'лнце.", "Ráno snežilo a teraz svieti slnko."],
        ["Вчера' был си'льный ве'тер, и мы сиде'ли до'ма.", "Včera bol silný vietor a sedeli sme doma."],
        ["Говоря'т, что за'втра бу'дет тепле'е, но пойдёт дождь.", "Hovoria, že zajtra bude teplejšie, ale začne pršať."],
        ["Не забу'дь зонт!", "Nezabudni si dáždnik!"]
      ],
      q: [
        { q: "Aké je počasie teraz?", opts: ["Svieti slnko", "Sneží", "Prší"], a: 0 },
        { q: "Čo treba zajtra?", opts: ["Dáždnik", "Teplú čiapku", "Okuliare"], a: 0 }
      ]
    },
    grammar: {
      title: "Je, bolo, bude",
      html: "<table><tr><th>dnes</th><th>včera</th><th>zajtra</th></tr><tr><td>Тепло́.</td><td><b>Бы́ло</b> тепло́.</td><td><b>Бу́дет</b> тепло́.</td></tr><tr><td>Идёт дождь.</td><td><b>Шёл</b> дождь.</td><td><b>Пойдёт</b> дождь.</td></tr></table><p>V prítomnosti nie je žiadne sloveso, v minulosti <b>бы́ло</b>, v budúcnosti <b>бу́дет</b>.</p><p><b>Mne je zima</b> = <b>Мне</b> хо́лодно (3. pád, bez есть).</p>",
      ex: [
        { q: "Сего́дня ___.", opts: ["жарко", "есть жарко", "есть жаркий"], a: 0 },
        { q: "На у́лице ___ дождь.", opts: ["идёт", "падает", "есть"], a: 0 },
        { q: "Вчера́ ___ хо́лодно.", opts: ["было", "был", "есть"], a: 0 },
        { q: "___ хо́лодно. (mne)", opts: ["Мне", "Я", "Меня"], a: 0 },
        { q: "За́втра ___ со́лнечно.", opts: ["будет", "есть", "было"], a: 0 }
      ]
    },
    write: [
      ["Dnes je teplo.", ["Сего'дня тепло'."]],
      ["Vonku prší.", ["На у'лице идёт дождь."]],
      ["Včera bolo zima.", ["Вчера' бы'ло хо'лодно."]],
      ["Zajtra bude snežiť.", ["За'втра бу'дет снег.", "За'втра пойдёт снег.", "За'втра бу'дет идти' снег."]],
      ["Je mi zima.", ["Мне хо'лодно."]]
    ]
  }
);

C.falseFriends.push(
  { ru: "изба'", m: "drevenica, dedinský zrub", trap: "izba", note: "izba = ко'мната" },
  { ru: "реставра'ция", m: "reštaurovanie, obnova pamiatky", trap: "reštaurácia", note: "reštaurácia = рестора'н" },
  { ru: "ра'зом", m: "naraz, jedným ťahom", trap: "spolu", note: "spolu = вме'сте" },
  { ru: "знать", m: "poznať, vedieť fakt", trap: "vedieť plávať, variť…", note: "zručnosť = уме'ть: я уме'ю пла'вать" }
);

/* Pravopis: [správne, chybné, chybné, slovensky, pravidlo] */
C.spelling = [
  ["работаешь", "работаеш", "работаэшь", "pracuješ", "Tvar pre „ty“ má vždy -шь."],
  ["приготовишь", "приготовиш", "проготовишь", "pripravíš", "Tvar pre „ty“ má vždy -шь."],
  ["помочь", "помоч", "памочь", "pomôcť", "Infinitív na -чь má ь."],
  ["свидания", "свиданя", "сведания", "dovidenia: до …", "Koncovka -ния: píše sa -и-."],
  ["больница", "болница", "больныца", "nemocnica", "Mäkké ľ = ль. Po ц v prípone -ица píšeme и."],
  ["это", "ето", "йето", "to, toto", "Tvrdé e na začiatku = э."],
  ["экономика", "економика", "эканомика", "ekonomika", "Tvrdé e na začiatku = э."],
  ["экзамен", "екзамен", "экзамэн", "skúška", "Tvrdé e na začiatku = э."],
  ["четырнадцать", "четырнадсать", "четырнадцат", "štrnásť", "-надцать: ц a na konci ь."],
  ["двенадцать", "двенадсать", "двинадцать", "dvanásť", "-надцать: ц a na konci ь."],
  ["семь", "сем", "сэмь", "sedem", "Čísla 5–20 a 30 končia na ь."],
  ["синий", "синый", "сыний", "modrý", "Mäkký vzor: -ий."],
  ["смотреть", "сматреть", "смотрет", "pozerať", "Neprízvučné o znie ako a, ale píše sa о."],
  ["посмотреть", "посматреть", "пасмотреть", "pozrieť", "Neprízvučné o znie ako a, ale píše sa о."],
  ["только", "толька", "толко", "len, iba", "Na konci о, mäkké ль."],
  ["несколько", "несколька", "нисколько", "niekoľko", "Na konci о. Нисколько = vôbec nie."],
  ["люди", "льуди", "луди", "ľudia", "Mäkká spoluhláska + u = ю, bez ь."],
  ["живут", "жиют", "жывут", "žijú", "Kmeň жив-. Po ж píšeme и, nie ы."],
  ["хорошую", "хорошю", "харошую", "dobrú (4. pád)", "Prídavné meno ženského rodu: -ую."],
  ["зелёный", "зеленой", "зилёный", "zelený", "Prízvuk na ё, koncovka -ый."],
  ["чёрный", "сорный", "чорный", "čierny", "Píše sa чё-, hoci znie [čo]."],
  ["сестра", "сёстра", "систра", "sestra", "V jednotnom čísle е bez prízvuku."],
  ["жёлтый", "жолтый", "желтой", "žltý", "Píše sa жё-, hoci znie [žo]."],
  ["откуда", "одкуда", "аткуда", "odkiaľ", "Predpona от-, nie slovenské od-."],
  ["хорошо", "харашо", "хорошё", "dobre", "Tri о, prízvuk na poslednom."],
  ["учиться", "учится", "учитса", "učiť sa (infinitív)", "Infinitív má -ться, tvar pre „on“ -тся."]
];
})();
