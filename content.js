/* Obsah kurzu. Prízvuk: apostrof za prízvučnou samohláskou (приве'т → приве́т).
   Lekcia: { id, week, order, title, goal,
             items: [[ru, sk, poznámka?]],
             text: { lines: [[ru, sk]], q: [{ q, opts, a }] },
             grammar: { title, html, ex: [{ q, sk?, opts, a }] },
             write: [[sk, [prijaté odpovede…]]] }
   Ďalší obsah prichádza ako balík (formát "rus-pack", pozri README.md). */
window.CONTENT = {
  weeks: [
    { n: 1, title: "Prvé kroky", topics: "pozdravy, predstavenie, otázky", grammar: "prízvuk a akanie, ruština bez „byť“, slovesá na -ать",
      free: "Predstav sa po rusky: ako sa voláš, odkiaľ si, kde bývaš, čo robíš a prečo sa učíš ruštinu (3–6 viet).",
      hints: "меня' зову'т, я из, я живу' в, я рабо'таю, я учу' ру'сский, потому' что" },
    { n: 2, title: "Ja a moja rodina", topics: "rodina, čísla, vek, práca", grammar: "у меня' есть, vek (мне … лет), нра'вится, мой/моя'/моё",
      free: "Opíš svoju rodinu: kto v nej je, koľko majú rokov, kde bývajú a čím sú.",
      hints: "у меня' есть, его'/её зову'т, ему'/ей … лет, он рабо'тает, мне нра'вится" },
    { n: 3, title: "Ľudia okolo mňa", topics: "vzhľad, povaha, farby, oblečenie", grammar: "prídavné mená (rod, množné číslo), šablóna opisu",
      free: "Opíš svojho najlepšieho kamaráta alebo kamarátku: vek, vzhľad, povaha a čo má rád/rada.",
      hints: "э'то мой лу'чший друг, у него' … во'лосы, он о'чень …, он лю'бит …, он похо'ж на" },
    { n: 4, title: "Môj domov", topics: "byt, izby, nábytok, kde čo je", grammar: "есть / где, predložkový pád (в/на + -е)" },
    { n: 5, title: "Mesto a cesta", topics: "miesta v meste, doprava, smer", grammar: "где vs. куда', akuzatív smeru, идти'/е'хать" },
    { n: 6, title: "Môj deň", topics: "denný režim, čas, hodiny", grammar: "slovesá na -ить, zvratné -ся" },
    { n: 7, title: "Jedlo a nákupy", topics: "jedlo, reštaurácia, ceny", grammar: "akuzatív, хочу'/мо'жно, čísla do 1000" },
    { n: 8, title: "Počasie a ročné obdobia", topics: "počasie, mesiace, dátum", grammar: "príslovky (хо'лодно), в + mesiac" },
    { n: 9, title: "Voľný čas", topics: "záľuby, šport, kultúra", grammar: "занима'ться + inštrumentál, игра'ть в/на" },
    { n: 10, title: "Čo som robil", topics: "víkend, dovolenka, rozprávanie", grammar: "minulý čas, vid slovies" },
    { n: 11, title: "Plány a stretnutia", topics: "pozvanie, dohoda, plány", grammar: "budúci čas, бу'ду + infinitív" },
    { n: 12, title: "A2 finále", topics: "opakovanie, simulácia skúšky", grammar: "súhrn pádov a časov" }
  ],

  lessons: [
    /* ───────────── TÝŽDEŇ 1 ───────────── */
    {
      id: "w1l1", week: 1, order: 1, title: "Pozdravy a prízvuk",
      goal: "Pozdravíš sa, poďakuješ a pochopíš, prečo sa nepriezvučné o vyslovuje ako a.",
      items: [
        ["приве'т", "ahoj"],
        ["здра'вствуйте", "dobrý deň (zdvorilo)", "prvé „в“ sa nevyslovuje: [zdrástvujťe]"],
        ["до'брое у'тро", "dobré ráno"],
        ["до'брый день", "dobrý deň"],
        ["до'брый ве'чер", "dobrý večer"],
        ["споко'йной но'чи", "dobrú noc"],
        ["пока'", "čau (pri lúčení)"],
        ["до свида'ния", "dovidenia"],
        ["спаси'бо", "ďakujem"],
        ["пожа'луйста", "prosím; nie je za čo", "hovorovo [pažálsta]"],
        ["извини'те", "prepáčte"],
        ["как дела'?", "ako sa máš?"],
        ["хорошо'", "dobre", "akanie: [charašó]"],
        ["отли'чно", "výborne"],
        ["норма'льно", "normálne, ujde to"],
        ["пло'хо", "zle"],
        ["а у тебя'?", "a ty? (a u teba?)"]
      ],
      text: {
        lines: [
          ["— Приве'т, А'нна! Как дела'?", "— Ahoj, Anna! Ako sa máš?"],
          ["— Приве'т! Хорошо', спаси'бо. А у тебя'?", "— Ahoj! Dobre, ďakujem. A ty?"],
          ["— Норма'льно.", "— Ujde to."],
          ["— Извини', мне пора'. Пока'!", "— Prepáč, musím ísť. Čau!"],
          ["— Пока'! До встре'чи!", "— Čau! Uvidíme sa!"]
        ],
        q: [
          { q: "Ako sa má Anna?", opts: ["Dobre", "Zle", "Ujde to"], a: 0 },
          { q: "Čo znamená „мне пора́“?", opts: ["Musím ísť", "Mám čas", "Som unavený"], a: 0 }
        ]
      },
      grammar: {
        title: "Prízvuk a akanie",
        html: "<p>Ruský prízvuk je <b>silný a pohyblivý</b>: môže byť na hocijakej slabike. V appke ho vidíš ako čiarku nad samohláskou: приве́т.</p><p><b>Akanie:</b> nepriezvučné <b>О</b> sa vyslovuje ako <b>[a]</b>.</p><table><tr><td>молоко́</td><td>[malakó]</td></tr><tr><td>хорошо́</td><td>[charašó]</td></tr><tr><td>спаси́бо</td><td>[spasíba]</td></tr></table><p><b>Ikanie:</b> nepriezvučné <b>Е</b> a <b>Я</b> znejú skoro ako <b>[i]</b>: сестра́ [sistrá], язы́к [jizýk].</p><p><b>Ё</b> je vždy pod prízvukom, a preto sa prízvuk pri ňom nepíše.</p>",
        ex: [
          { q: "Ako sa vyslovuje „хорошо́“?", opts: ["[chorošo]", "[charašó]", "[chórašo]"], a: 1 },
          { q: "Ako sa vyslovuje „молоко́“ (mlieko)?", opts: ["[malakó]", "[molokó]", "[málako]"], a: 0 },
          { q: "Ktoré písmeno je vždy pod prízvukom?", opts: ["е", "ё", "я"], a: 1 },
          { q: "„Спаси́бо“ sa vyslovuje…", opts: ["[spasíbo]", "[spasíba]", "[spásiba]"], a: 1 }
        ]
      },
      write: [
        ["Dobrý večer!", ["До'брый ве'чер!"]],
        ["Ako sa máš?", ["Как дела'?", "Как у тебя' дела'?", "Как ты?"]],
        ["Dobre, ďakujem.", ["Хорошо', спаси'бо."]],
        ["Dovidenia!", ["До свида'ния!"]],
        ["Dobrú noc!", ["Споко'йной но'чи!"]]
      ]
    },
    {
      id: "w1l2", week: 1, order: 2, title: "Predstavenie sa",
      goal: "Povieš, ako sa voláš, odkiaľ si a kde bývaš, a poradíš si, keď nerozumieš.",
      items: [
        ["меня' зову'т …", "volám sa …"],
        ["как тебя' зову'т?", "ako sa voláš?"],
        ["как вас зову'т?", "ako sa voláte?"],
        ["о'чень прия'тно", "teší ma"],
        ["отку'да ты?", "odkiaľ si?"],
        ["я из Слова'кии", "som zo Slovenska"],
        ["где ты живёшь?", "kde bývaš?"],
        ["я живу' в Братисла'ве", "bývam v Bratislave"],
        ["я говорю' по-ру'сски", "hovorím po rusky"],
        ["немно'го", "trochu"],
        ["я не понима'ю", "nerozumiem"],
        ["повтори'те, пожа'луйста", "zopakujte, prosím"],
        ["ме'дленнее, пожа'луйста", "pomalšie, prosím"],
        ["что э'то зна'чит?", "čo to znamená?"],
        ["как сказа'ть по-ру'сски …?", "ako sa povie po rusky …?"],
        ["я учу' ру'сский язы'к", "učím sa ruštinu"]
      ],
      text: {
        lines: [
          ["Здра'вствуйте! Меня' зову'т Пётр.", "Dobrý deň! Volám sa Peter."],
          ["Я из Слова'кии, но сейча'с я живу' в Ве'не.", "Som zo Slovenska, ale teraz bývam vo Viedni."],
          ["Я учу' ру'сский язы'к.", "Učím sa ruštinu."],
          ["Я говорю' по-ру'сски немно'го, но понима'ю, когда' говоря'т ме'дленно.", "Po rusky hovorím trochu, ale rozumiem, keď sa hovorí pomaly."],
          ["О'чень прия'тно!", "Teší ma!"]
        ],
        q: [
          { q: "Kde Peter teraz býva?", opts: ["Vo Viedni", "V Bratislave", "V Moskve"], a: 0 },
          { q: "Kedy Peter rozumie?", opts: ["Keď sa hovorí pomaly", "Vždy", "Nikdy"], a: 0 }
        ]
      },
      grammar: {
        title: "Kde bývam: в + 6. pád",
        html: "<p>Na otázku <b>где?</b> (kde?) odpovedáš predložkou <b>в</b> + 6. pád, podobne ako v slovenčine.</p><table><tr><td>Москва́</td><td>→ в Москве́</td><td>-а → -е</td></tr><tr><td>Ло́ндон</td><td>→ в Ло́ндоне</td><td>+ е</td></tr><tr><td>Слова́кия</td><td>→ в Слова́кии</td><td>-ия → -ии</td></tr></table><p><b>Odkiaľ:</b> из + 2. pád: из Слова́кии, из Москвы́, из Ло́ндона.</p>",
        ex: [
          { q: "Я живу́ в ___. (Moskva)", opts: ["Москва", "Москве", "Москву"], a: 1 },
          { q: "Я из ___. (Slovensko)", opts: ["Словакия", "Словакии", "Словакию"], a: 1 },
          { q: "Он живёт в ___. (Praha)", opts: ["Праге", "Прагу", "Прага"], a: 0 },
          { q: "Мы живём в ___. (Londýn)", opts: ["Лондон", "Лондоне", "Лондона"], a: 1 }
        ]
      },
      write: [
        ["Volám sa Ján.", ["Меня' зову'т Ян."]],
        ["Som zo Slovenska.", ["Я из Слова'кии."]],
        ["Nerozumiem.", ["Я не понима'ю."]],
        ["Teší ma.", ["О'чень прия'тно."]],
        ["Bývam v Bratislave.", ["Я живу' в Братисла'ве."]],
        ["Pomalšie, prosím.", ["Ме'дленнее, пожа'луйста."]]
      ]
    },
    {
      id: "w1l3", week: 1, order: 3, title: "Kto je kto",
      goal: "Zvládneš osobné zámená, „to je…“ a prvé sloveso v prítomnom čase.",
      items: [
        ["я", "ja"],
        ["ты", "ty"],
        ["он", "on"],
        ["она'", "ona"],
        ["мы", "my"],
        ["вы", "vy; Vy (zdvorilo)"],
        ["они'", "oni"],
        ["э'то", "to (je)"],
        ["кто э'то?", "kto je to?"],
        ["что э'то?", "čo je to?"],
        ["э'то мой друг", "to je môj kamarát"],
        ["он студе'нт", "on je študent", "v prítomnom čase sa „je“ nehovorí"],
        ["она' врач", "ona je lekárka"],
        ["я рабо'таю", "pracujem"],
        ["ты рабо'таешь", "pracuješ"],
        ["где ты рабо'таешь?", "kde pracuješ?"],
        ["я программи'ст", "som programátor"]
      ],
      text: {
        lines: [
          ["Э'то Мари'я. Она' врач.", "Toto je Mária. Je lekárka."],
          ["Она' рабо'тает в больни'це.", "Pracuje v nemocnici."],
          ["А э'то Ива'н. Он студе'нт.", "A toto je Ivan. Je študent."],
          ["Ива'н мно'го чита'ет и рабо'тает.", "Ivan veľa číta a pracuje."],
          ["Мари'я и Ива'н — друзья'.", "Mária a Ivan sú priatelia."]
        ],
        q: [
          { q: "Kde pracuje Mária?", opts: ["V nemocnici", "V škole", "V kancelárii"], a: 0 },
          { q: "Kto je Ivan?", opts: ["Študent", "Lekár", "Programátor"], a: 0 }
        ]
      },
      grammar: {
        title: "Bez „byť“ + slovesá na -ать",
        html: "<p>V prítomnom čase ruština sloveso <b>byť vynecháva</b>: <i>Я студе́нт</i> = Som študent. V písaní dáva medzi dve podstatné mená pomlčku: <i>Москва́ — столи́ца.</i></p><p>Časovanie <b>рабо́тать</b> (pracovať):</p><table><tr><td>я рабо́та<b>ю</b></td><td>мы рабо́та<b>ем</b></td></tr><tr><td>ты рабо́та<b>ешь</b></td><td>вы рабо́та<b>ете</b></td></tr><tr><td>он/она́ рабо́та<b>ет</b></td><td>они́ рабо́та<b>ют</b></td></tr></table><p>Rovnako sa časujú чита́ть (čítať), понима́ть (rozumieť), знать (vedieť) a де́лать (robiť).</p>",
        ex: [
          { q: "Мы ___ в о́фисе.", opts: ["работаю", "работаем", "работают"], a: 1 },
          { q: "Они́ ___ по-ру́сски. (rozumieť)", opts: ["понимает", "понимают", "понимаем"], a: 1 },
          { q: "Что ты ___? (robiť)", opts: ["делаешь", "делает", "делаю"], a: 0 },
          { q: "Он ___ кни́гу. (čítať)", opts: ["читает", "читаю", "читаете"], a: 0 }
        ]
      },
      write: [
        ["Kto je to?", ["Кто э'то?"]],
        ["To je môj kamarát.", ["Э'то мой друг."]],
        ["Ona je lekárka.", ["Она' врач."]],
        ["Kde pracuješ?", ["Где ты рабо'таешь?"]],
        ["Pracujeme.", ["Мы рабо'таем."]],
        ["Oni čítajú.", ["Они' чита'ют."]]
      ]
    },
    {
      id: "w1l4", week: 1, order: 4, title: "Otázky a odpovede",
      goal: "Vieš sa pýtať (kde, kedy, prečo…) a odpovedať celými vetami.",
      items: [
        ["где?", "kde?"],
        ["куда'?", "kam?"],
        ["когда'?", "kedy?"],
        ["почему'?", "prečo?"],
        ["как?", "ako?"],
        ["ско'лько?", "koľko?"],
        ["како'й?", "aký?"],
        ["да", "áno"],
        ["нет", "nie"],
        ["коне'чно", "samozrejme", "čítaj [kanéšna]"],
        ["мо'жет быть", "možno"],
        ["пра'вда?", "naozaj?"],
        ["я зна'ю", "viem"],
        ["я не зна'ю", "neviem"],
        ["я ду'маю, что …", "myslím, že …"],
        ["потому' что", "pretože"],
        ["но", "ale"]
      ],
      text: {
        lines: [
          ["— Где ты живёшь?", "— Kde bývaš?"],
          ["— В Пра'ге. А ты?", "— V Prahe. A ty?"],
          ["— Я живу' в Ми'нске. Почему' ты у'чишь ру'сский?", "— Bývam v Minsku. Prečo sa učíš ruštinu?"],
          ["— Потому' что э'то краси'вый язы'к. И я ду'маю, что э'то поле'зно.", "— Pretože je to pekný jazyk. A myslím si, že je to užitočné."],
          ["— Отли'чно! Ты говори'шь о'чень хорошо'.", "— Výborne! Hovoríš veľmi dobre."]
        ],
        q: [
          { q: "Kde býva ten, kto sa učí ruštinu?", opts: ["V Prahe", "V Minsku", "V Moskve"], a: 0 },
          { q: "Prečo sa učí ruštinu?", opts: ["Je to pekný a užitočný jazyk", "Kvôli práci", "Nevie"], a: 0 }
        ]
      },
      grammar: {
        title: "и / а / но a otázky",
        html: "<p><b>и</b> = a (pridávam): <i>чай и ко́фе</i></p><p><b>а</b> = a/ale pri <b>porovnaní</b>: <i>Я студе́нт, а он врач.</i></p><p><b>но</b> = ale (protiklad): <i>Я учу́ ру́сский, но говорю́ пло́хо.</i></p><p><b>Otázka</b> má rovnaký slovosled ako oznamovacia veta, mení sa len intonácia: <i>Ты студе́нт?</i> Častica „či“ sa nepoužíva.</p>",
        ex: [
          { q: "Я из Слова́кии, ___ он из Росси́и.", opts: ["и", "а", "но"], a: 1 },
          { q: "Я люблю́ чай ___ ко́фе.", opts: ["и", "а", "но"], a: 0 },
          { q: "Я учу́ ру́сский, ___ говорю́ пло́хо.", opts: ["и", "а", "но"], a: 2 },
          { q: "___ ты живёшь? — В Пра́ге.", opts: ["Где", "Куда", "Когда"], a: 0 }
        ]
      },
      write: [
        ["Kde bývaš?", ["Где ты живёшь?"]],
        ["Neviem.", ["Я не зна'ю."]],
        ["Prečo?", ["Почему'?"]],
        ["Myslím, že áno.", ["Я ду'маю, что да."]],
        ["Samozrejme!", ["Коне'чно!"]],
        ["Ja som študent a on je lekár.", ["Я студе'нт, а он врач."]]
      ]
    },

    /* ───────────── TÝŽDEŇ 2 ───────────── */
    {
      id: "w2l1", week: 2, order: 1, title: "Rodina",
      goal: "Povieš, koho máš v rodine, a naučíš sa konštrukciu „у меня́ есть“.",
      items: [
        ["семья'", "rodina"],
        ["ма'ма", "mama"],
        ["па'па", "otec, ocko"],
        ["роди'тели", "rodičia"],
        ["брат", "brat"],
        ["сестра'", "sestra"],
        ["сын", "syn"],
        ["дочь", "dcéra"],
        ["муж", "manžel"],
        ["жена'", "manželka"],
        ["де'ти", "deti"],
        ["ба'бушка", "babka", "POZOR: ба́бочка = motýľ"],
        ["де'душка", "dedko"],
        ["у меня' есть брат", "mám brata"],
        ["у тебя' есть де'ти?", "máš deti?"],
        ["у меня' нет сестры'", "nemám sestru"],
        ["больша'я семья'", "veľká rodina"]
      ],
      text: {
        lines: [
          ["У меня' больша'я семья'.", "Mám veľkú rodinu."],
          ["Мою' ма'му зову'т О'льга, а па'пу — Михаи'л.", "Moja mama sa volá Oľga a ocko Michail."],
          ["У меня' есть брат и сестра'.", "Mám brata a sestru."],
          ["Брат живёт в Пра'ге, а сестра' — в Москве'.", "Brat býva v Prahe a sestra v Moskve."],
          ["У бра'та есть жена' и сын. А у меня' нет дете'й.", "Brat má manželku a syna. A ja nemám deti."]
        ],
        q: [
          { q: "Kde býva brat?", opts: ["V Prahe", "V Moskve", "Doma"], a: 0 },
          { q: "Kto má syna?", opts: ["Brat", "Sestra", "Rozprávač"], a: 0 }
        ]
      },
      grammar: {
        title: "„Mať“ = у меня́ есть",
        html: "<p>Rus nepovie „mám“, ale „u mňa je“: <b>у</b> + 2. pád + <b>есть</b>.</p><table><tr><td>у меня́</td><td>u mňa</td><td>у нас</td><td>u nás</td></tr><tr><td>у тебя́</td><td>u teba</td><td>у вас</td><td>u vás</td></tr><tr><td>у него́ / у неё</td><td>u neho / u nej</td><td>у них</td><td>u nich</td></tr></table><p><b>Zápor:</b> у меня́ <b>нет</b> + 2. pád: нет бра́т<b>а</b>, нет сестр<b>ы́</b>, нет дет<b>е́й</b>.</p>",
        ex: [
          { q: "У ___ есть сестра́. (on)", opts: ["него", "он", "его"], a: 0 },
          { q: "У меня́ нет ___. (brat)", opts: ["брат", "брата", "брату"], a: 1 },
          { q: "У неё нет ___. (sestra)", opts: ["сестра", "сестры", "сестру"], a: 1 },
          { q: "___ вас есть де́ти?", opts: ["У", "В", "С"], a: 0 }
        ]
      },
      write: [
        ["Mám sestru.", ["У меня' есть сестра'."]],
        ["Máš deti?", ["У тебя' есть де'ти?"]],
        ["Nemám brata.", ["У меня' нет бра'та."]],
        ["Moja rodina je veľká.", ["Моя' семья' больша'я.", "У меня' больша'я семья'."]],
        ["Ona má syna a dcéru.", ["У неё есть сын и дочь."]]
      ]
    },
    {
      id: "w2l2", week: 2, order: 2, title: "Čísla a vek",
      goal: "Napočítaš do 50 a povieš, koľko má kto rokov (год / го́да / лет).",
      items: [
        ["ноль", "nula"],
        ["оди'н", "jeden"],
        ["два", "dva"],
        ["три", "tri"],
        ["четы'ре", "štyri"],
        ["пять", "päť"],
        ["шесть", "šesť"],
        ["семь", "sedem"],
        ["во'семь", "osem"],
        ["де'вять", "deväť"],
        ["де'сять", "desať"],
        ["двена'дцать", "dvanásť"],
        ["два'дцать", "dvadsať"],
        ["три'дцать", "tridsať"],
        ["со'рок", "štyridsať", "výnimka, nie „четы́редцать“"],
        ["пятьдеся'т", "päťdesiat"],
        ["ско'лько тебе' лет?", "koľko máš rokov?"],
        ["мне три'дцать лет", "mám tridsať rokov"],
        ["ему' два го'да", "má dva roky (on)"]
      ],
      text: {
        lines: [
          ["Мою' сестру' зову'т Ка'тя.", "Moja sestra sa volá Káťa."],
          ["Ей два'дцать пять лет.", "Má dvadsaťpäť rokov."],
          ["Ба'бушке се'мьдесят оди'н год.", "Babka má sedemdesiatjeden rokov."],
          ["Мне три'дцать четы'ре го'да.", "Ja mám tridsaťštyri rokov."],
          ["А ско'лько лет тебе'?", "A koľko rokov máš ty?"]
        ],
        q: [
          { q: "Koľko rokov má Káťa?", opts: ["25", "35", "21"], a: 0 },
          { q: "Koľko rokov má babka?", opts: ["71", "17", "70"], a: 0 }
        ]
      },
      grammar: {
        title: "Vek: мне … лет",
        html: "<p>Vek sa hovorí <b>3. pádom</b>: мне, тебе́, ему́, ей, нам, вам, им + číslo.</p><table><tr><td>1, 21, 31…</td><td><b>год</b></td><td>мне два́дцать оди́н год</td></tr><tr><td>2–4, 22–24…</td><td><b>го́да</b></td><td>ему́ три го́да</td></tr><tr><td>5–20, 25–30…</td><td><b>лет</b></td><td>ей со́рок лет</td></tr></table><p>Rozhoduje <b>posledná číslica</b>, okrem 11–14, pri ktorých je vždy лет.</p>",
        ex: [
          { q: "Мне два́дцать оди́н ___.", opts: ["год", "года", "лет"], a: 0 },
          { q: "Ей три ___.", opts: ["год", "года", "лет"], a: 1 },
          { q: "Ему́ со́рок ___.", opts: ["год", "года", "лет"], a: 2 },
          { q: "___ пять лет. (ona)", opts: ["Ей", "Её", "Она"], a: 0 },
          { q: "Мне двена́дцать ___.", opts: ["год", "года", "лет"], a: 2 }
        ]
      },
      write: [
        ["Koľko máš rokov?", ["Ско'лько тебе' лет?"]],
        ["Mám dvadsať rokov.", ["Мне два'дцать лет."]],
        ["On má tri roky.", ["Ему' три го'да."]],
        ["Ona má štyridsať rokov.", ["Ей со'рок лет."]],
        ["Mám tridsaťjeden rokov.", ["Мне три'дцать оди'н год."]]
      ]
    },
    {
      id: "w2l3", week: 2, order: 3, title: "Práca",
      goal: "Povieš, čím si, kde pracuješ a či ťa to baví.",
      items: [
        ["рабо'та", "práca"],
        ["кем ты рабо'таешь?", "čím si (v práci)?"],
        ["я рабо'таю врачо'м", "pracujem ako lekár"],
        ["учи'тель", "učiteľ"],
        ["инжене'р", "inžinier"],
        ["продаве'ц", "predavač"],
        ["ме'неджер", "manažér"],
        ["бухга'лтер", "účtovník"],
        ["о'фис", "kancelária"],
        ["фи'рма", "firma"],
        ["я рабо'таю в о'фисе", "pracujem v kancelárii"],
        ["я рабо'таю до'ма", "pracujem z domu"],
        ["мне нра'вится моя' рабо'та", "páči sa mi moja práca"],
        ["интере'сно", "zaujímavé"],
        ["ску'чно", "nudné", "čítaj [skúšna]"],
        ["тру'дно", "ťažké"],
        ["легко'", "ľahké", "čítaj [lichkó]"]
      ],
      text: {
        lines: [
          ["Мой брат рабо'тает инжене'ром в большо'й фи'рме.", "Môj brat pracuje ako inžinier vo veľkej firme."],
          ["Он мно'го рабо'тает, но ему' нра'вится его' рабо'та.", "Veľa pracuje, ale práca sa mu páči."],
          ["А я рабо'таю до'ма.", "A ja pracujem z domu."],
          ["Э'то интере'сно, но иногда' ску'чно.", "Je to zaujímavé, ale niekedy nudné."]
        ],
        q: [
          { q: "Čím je brat?", opts: ["Inžinier", "Učiteľ", "Predavač"], a: 0 },
          { q: "Kde pracuje rozprávač?", opts: ["Doma", "V kancelárii", "Vo firme"], a: 0 }
        ]
      },
      grammar: {
        title: "Páči sa mi: мне нра́вится",
        html: "<p>Rovnako ako v slovenčine: <b>мне нра́вится</b> (jedna vec), <b>мне нра́вятся</b> (viac vecí).</p><p>мне / тебе́ / ему́ / ей / нам / вам / им + нра́вится</p><p><b>Кем ты рабо́таешь?</b> Odpovedá sa 7. pádom: врачо́м, инжене́ром, учи́телем. Zatiaľ sa to uč ako hotovú frázu.</p>",
        ex: [
          { q: "Мне ___ э́тот го́род.", opts: ["нравится", "нравятся"], a: 0 },
          { q: "Мне ___ ко́шки.", opts: ["нравится", "нравятся"], a: 1 },
          { q: "Я рабо́таю ___. (inžinier)", opts: ["инженер", "инженером", "инженера"], a: 1 },
          { q: "___ нра́вится твоя́ рабо́та? (tebe)", opts: ["Тебе", "Ты", "Тебя"], a: 0 }
        ]
      },
      write: [
        ["Čím si?", ["Кем ты рабо'таешь?"]],
        ["Pracujem v kancelárii.", ["Я рабо'таю в о'фисе."]],
        ["Páči sa mi moja práca.", ["Мне нра'вится моя' рабо'та."]],
        ["Je to ťažké.", ["Э'то тру'дно."]],
        ["Pracujem z domu.", ["Я рабо'таю до'ма."]]
      ]
    },
    {
      id: "w2l4", week: 2, order: 4, title: "Môj, tvoj, jeho",
      goal: "Rozlíšiš rod podstatných mien a správne použiješ мой/моя́/моё/мои́.",
      items: [
        ["мой", "môj"],
        ["моя'", "moja"],
        ["моё", "moje"],
        ["мои'", "moji / moje (mn. č.)"],
        ["твой", "tvoj"],
        ["его'", "jeho", "„г“ sa číta ako [v]: [jivó]"],
        ["её", "jej"],
        ["наш", "náš"],
        ["ваш", "váš"],
        ["их", "ich"],
        ["э'то моя' ко'мната", "to je moja izba"],
        ["где моё письмо'?", "kde je môj list?"],
        ["э'то их дом", "to je ich dom"],
        ["ваш па'спорт, пожа'луйста", "váš pas, prosím"],
        ["чей э'то телефо'н?", "čí je to telefón?"]
      ],
      text: {
        lines: [
          ["Э'то на'ша кварти'ра.", "Toto je náš byt."],
          ["Э'то моя' ко'мната, а э'то ко'мната моего' сы'на.", "Toto je moja izba a toto je izba môjho syna."],
          ["Его' ко'мната ма'ленькая, но све'тлая.", "Jeho izba je malá, ale svetlá."],
          ["А э'то на'ша ко'шка. Её зову'т Му'рка.", "A toto je naša mačka. Volá sa Murka."],
          ["Она' спит на дива'не.", "Spí na gauči."]
        ],
        q: [
          { q: "Aká je izba syna?", opts: ["Malá a svetlá", "Veľká", "Tmavá"], a: 0 },
          { q: "Kde spí mačka?", opts: ["Na gauči", "V izbe syna", "V kuchyni"], a: 0 }
        ]
      },
      grammar: {
        title: "Rod a privlastňovacie zámená",
        html: "<p>Rod spoznáš podľa koncovky:</p><table><tr><td>spoluhláska</td><td>mužský</td><td><b>мой</b> дом</td></tr><tr><td>-а / -я</td><td>ženský</td><td><b>моя́</b> ма́ма</td></tr><tr><td>-о / -е</td><td>stredný</td><td><b>моё</b> окно́</td></tr><tr><td>množné č.</td><td>—</td><td><b>мои́</b> де́ти</td></tr></table><p><b>-ь</b> môže byť mužský aj ženský rod (день m., дверь ž.), preto si ho uč s rodom.</p><p><b>его́, её, их</b> sa nikdy nemenia: его́ ма́ма, его́ брат.</p>",
        ex: [
          { q: "Э́то ___ кни́га.", opts: ["мой", "моя", "моё"], a: 1 },
          { q: "Э́то ___ окно́.", opts: ["мой", "моя", "моё"], a: 2 },
          { q: "Где ___ де́ти? (tvoje)", opts: ["твой", "твоя", "твои"], a: 2 },
          { q: "Э́то её брат. = To je ___ brat.", opts: ["jej", "jeho", "ich"], a: 0 }
        ]
      },
      write: [
        ["To je moja mama.", ["Э'то моя' ма'ма."]],
        ["Kde je môj telefón?", ["Где мой телефо'н?"]],
        ["To je ich dom.", ["Э'то их дом."]],
        ["Čí je to telefón?", ["Чей э'то телефо'н?"]],
        ["Naša izba je malá.", ["На'ша ко'мната ма'ленькая."]]
      ]
    },

    /* ───────────── TÝŽDEŇ 3 ───────────── */
    {
      id: "w3l1", week: 3, order: 1, title: "Vzhľad",
      goal: "Opíšeš, ako niekto vyzerá: postava, vlasy, oči.",
      items: [
        ["высо'кий", "vysoký"],
        ["невысо'кий", "nízky (o človeku)"],
        ["молодо'й", "mladý"],
        ["пожило'й", "starší (zdvorilo)"],
        ["краси'вый", "pekný, krásny", "POZOR: кра́сный = červený!"],
        ["симпати'чный", "pekný, sympatický"],
        ["стро'йный", "štíhly"],
        ["во'лосы", "vlasy"],
        ["глаза'", "oči"],
        ["све'тлые во'лосы", "svetlé vlasy"],
        ["тёмные во'лосы", "tmavé vlasy"],
        ["дли'нные", "dlhé"],
        ["коро'ткие", "krátke"],
        ["ка'рие глаза'", "hnedé oči"],
        ["у него' голубы'е глаза'", "má modré oči"],
        ["он но'сит очки'", "nosí okuliare"],
        ["борода'", "brada"]
      ],
      text: {
        lines: [
          ["Мой друг Макси'м высо'кий и стро'йный.", "Môj kamarát Maxim je vysoký a štíhly."],
          ["У него' коро'ткие тёмные во'лосы и ка'рие глаза'.", "Má krátke tmavé vlasy a hnedé oči."],
          ["Он но'сит очки' и бо'роду.", "Nosí okuliare a bradu."],
          ["Его' жена' Ле'на невысо'кая.", "Jeho manželka Lena je nízka."],
          ["У неё дли'нные све'тлые во'лосы.", "Má dlhé svetlé vlasy."]
        ],
        q: [
          { q: "Aké oči má Maxim?", opts: ["Hnedé", "Modré", "Zelené"], a: 0 },
          { q: "Aké vlasy má Lena?", opts: ["Dlhé svetlé", "Krátke tmavé", "Dlhé tmavé"], a: 0 }
        ]
      },
      grammar: {
        title: "Opis: у него́ + prídavné meno",
        html: "<p>Na opis vzhľadu použi <b>у него́ / у неё</b> + prídavné meno + podstatné meno. Слово есть sa pri opise vynecháva:</p><p><i>У неё ка́рие глаза́.</i> = Má hnedé oči.</p><p><b>Množné číslo</b> prídavných mien: <b>-ые</b>, ale po г, к, х, ж, ш, щ, ч <b>-ие</b>: дли́нные, коро́ткие.</p>",
        ex: [
          { q: "У неё ___ во́лосы. (dlhé)", opts: ["длинный", "длинные", "длинная"], a: 1 },
          { q: "Он о́чень ___. (vysoký)", opts: ["высокий", "высокая", "высокие"], a: 0 },
          { q: "Она́ ___. (štíhla)", opts: ["стройный", "стройная", "стройные"], a: 1 },
          { q: "У него́ ___ глаза́. (modré)", opts: ["голубой", "голубые", "голубая"], a: 1 }
        ]
      },
      write: [
        ["On je vysoký.", ["Он высо'кий."]],
        ["Ona má dlhé vlasy.", ["У неё дли'нные во'лосы."]],
        ["On nosí okuliare.", ["Он но'сит очки'."]],
        ["On má modré oči.", ["У него' голубы'е глаза'."]],
        ["Ona je štíhla.", ["Она' стро'йная."]]
      ]
    },
    {
      id: "w3l2", week: 3, order: 2, title: "Povaha",
      goal: "Opíšeš, aký je niekto človek: povaha a vlastnosti.",
      items: [
        ["хара'ктер", "povaha"],
        ["до'брый", "dobrý, láskavý"],
        ["весёлый", "veselý"],
        ["споко'йный", "pokojný"],
        ["у'мный", "múdry, bystrý"],
        ["серьёзный", "vážny"],
        ["общи'тельный", "spoločenský"],
        ["засте'нчивый", "hanblivý"],
        ["трудолюби'вый", "pracovitý"],
        ["лени'вый", "lenivý"],
        ["стро'гий", "prísny"],
        ["смешно'й", "vtipný"],
        ["че'стный", "čestný", "„т“ sa nevyslovuje: [čésnyj]"],
        ["он о'чень до'брый челове'к", "je to veľmi dobrý človek"],
        ["она' немно'го засте'нчивая", "je trochu hanblivá"],
        ["како'й у него' хара'ктер?", "akú má povahu?"]
      ],
      text: {
        lines: [
          ["У меня' есть подру'га Све'та.", "Mám kamarátku Svetu."],
          ["Она' весёлая и общи'тельная, у неё мно'го друзе'й.", "Je veselá a spoločenská, má veľa priateľov."],
          ["Её муж Оле'г — споко'йный и серьёзный челове'к.", "Jej manžel Oleg je pokojný a vážny človek."],
          ["Он немно'го засте'нчивый, но о'чень у'мный и че'стный.", "Je trochu hanblivý, ale veľmi múdry a čestný."],
          ["Они' совсе'м ра'зные, но э'то о'чень хоро'шая па'ра.", "Sú úplne rozdielni, ale sú veľmi dobrý pár."]
        ],
        q: [
          { q: "Aká je Sveta?", opts: ["Veselá a spoločenská", "Hanblivá", "Prísna"], a: 0 },
          { q: "Aký je Oleg?", opts: ["Pokojný a vážny", "Lenivý", "Vtipný"], a: 0 }
        ]
      },
      grammar: {
        title: "Rod prídavných mien",
        html: "<table><tr><td>mužský</td><td><b>-ый / -ий / -о́й</b></td><td>до́брый, стро́гий, смешно́й</td></tr><tr><td>ženský</td><td><b>-ая / -яя</b></td><td>до́брая, си́няя</td></tr><tr><td>stredný</td><td><b>-ое / -ее</b></td><td>до́брое, си́нее</td></tr><tr><td>množné č.</td><td><b>-ые / -ие</b></td><td>до́брые, стро́гие</td></tr></table><p>Ak je prízvuk na koncovke mužského rodu, píše sa <b>-о́й</b>: молодо́й, смешно́й.</p>",
        ex: [
          { q: "Она́ о́чень ___. (veselá)", opts: ["весёлый", "весёлая", "весёлое"], a: 1 },
          { q: "Мой брат ___. (lenivý)", opts: ["ленивый", "ленивая", "ленивые"], a: 0 },
          { q: "Мои́ роди́тели ___. (prísni)", opts: ["строгий", "строгая", "строгие"], a: 2 },
          { q: "Он ___. (vtipný)", opts: ["смешной", "смешная", "смешный"], a: 0 }
        ]
      },
      write: [
        ["Ona je veľmi láskavá.", ["Она' о'чень до'брая."]],
        ["On je vtipný.", ["Он смешно'й."]],
        ["Akú má povahu? (on)", ["Како'й у него' хара'ктер?"]],
        ["Je to veľmi dobrý človek. (on)", ["Он о'чень до'брый челове'к.", "Э'то о'чень до'брый челове'к.", "Он о'чень хоро'ший челове'к."]],
        ["Moji rodičia sú prísni.", ["Мои' роди'тели стро'гие."]]
      ]
    },
    {
      id: "w3l3", week: 3, order: 3, title: "Farby a oblečenie",
      goal: "Pomenuješ farby a povieš, čo má kto na sebe.",
      items: [
        ["цвет", "farba"],
        ["како'го цве'та?", "akej farby?"],
        ["кра'сный", "červený", "POZOR: nie „krásny“!"],
        ["си'ний", "tmavomodrý"],
        ["голубо'й", "svetlomodrý"],
        ["зелёный", "zelený"],
        ["жёлтый", "žltý"],
        ["чёрный", "čierny"],
        ["бе'лый", "biely"],
        ["се'рый", "sivý"],
        ["кори'чневый", "hnedý"],
        ["ро'зовый", "ružový"],
        ["оде'жда", "oblečenie"],
        ["ку'ртка", "bunda"],
        ["пла'тье", "šaty"],
        ["руба'шка", "košeľa"],
        ["джи'нсы", "džínsy"],
        ["на нём чёрная ку'ртка", "má na sebe čiernu bundu"]
      ],
      text: {
        lines: [
          ["Сего'дня Ле'на в краси'вом кра'сном пла'тье.", "Dnes má Lena na sebe krásne červené šaty."],
          ["А Макси'м, как всегда', в джи'нсах и се'рой руба'шке.", "A Maxim má ako vždy džínsy a sivú košeľu."],
          ["На у'лице хо'лодно, поэ'тому они' но'сят ку'ртки.", "Vonku je zima, preto majú bundy."],
          ["У Ле'ны бе'лая ку'ртка, а у Макси'ма — чёрная.", "Lena má bielu bundu a Maxim čiernu."]
        ],
        q: [
          { q: "Akej farby sú Lenine šaty?", opts: ["Červené", "Modré", "Biele"], a: 0 },
          { q: "Akú bundu má Maxim?", opts: ["Čiernu", "Bielu", "Sivú"], a: 0 }
        ]
      },
      grammar: {
        title: "Dve modré a mäkké prídavné mená",
        html: "<p>Ruština má <b>dve modré</b>: <b>си́ний</b> (tmavá, ako more v noci) a <b>голубо́й</b> (svetlá, ako nebo).</p><p><b>си́ний</b> je mäkký vzor:</p><table><tr><td>си́ний</td><td>си́няя</td><td>си́нее</td><td>си́ние</td></tr></table><p><b>Какого цвета?</b> → odpovedáš prídavným menom v správnom rode: <i>Ку́ртка — чёрная.</i></p>",
        ex: [
          { q: "Не́бо ___. (svetlomodré)", opts: ["голубое", "голубой", "голубая"], a: 0 },
          { q: "У неё ___ пла́тье. (červené)", opts: ["красный", "красная", "красное"], a: 2 },
          { q: "Моя́ ку́ртка ___. (tmavomodrá)", opts: ["синий", "синяя", "синее"], a: 1 },
          { q: "Каки́е джи́нсы? — ___. (čierne)", opts: ["Чёрный", "Чёрные", "Чёрная"], a: 1 }
        ]
      },
      write: [
        ["Akej farby?", ["Како'го цве'та?"]],
        ["červené šaty", ["кра'сное пла'тье"]],
        ["Mám bielu bundu.", ["У меня' бе'лая ку'ртка."]],
        ["Nebo je modré.", ["Не'бо голубо'е."]],
        ["Má na sebe čiernu bundu. (on)", ["На нём чёрная ку'ртка."]]
      ]
    },
    {
      id: "w3l4", week: 3, order: 4, title: "Opíš človeka",
      goal: "Spojíš všetko dokopy do súvislého opisu človeka (5–6 viet).",
      items: [
        ["како'й он?", "aký je (on)?"],
        ["кака'я она'?", "aká je (ona)?"],
        ["он похо'ж на отца'", "podobá sa na otca"],
        ["она' похо'жа на ма'му", "podobá sa na mamu"],
        ["ей лет со'рок", "má asi štyridsať", "slovosled „лет со́рок“ = približne"],
        ["всегда' улыба'ется", "stále sa usmieva"],
        ["мой лу'чший друг", "môj najlepší kamarát"],
        ["я его' давно' зна'ю", "poznám ho dlho"],
        ["мы познако'мились в шко'ле", "zoznámili sme sa v škole"],
        ["он лю'бит спорт", "má rád šport"],
        ["она' лю'бит чита'ть", "rada číta"],
        ["в свобо'дное вре'мя", "vo voľnom čase"],
        ["по-мо'ему", "podľa mňa"],
        ["о'чень", "veľmi"],
        ["всегда'", "vždy"],
        ["иногда'", "niekedy"]
      ],
      text: {
        lines: [
          ["Э'то мой лу'чший друг Анто'н.", "Toto je môj najlepší kamarát Anton."],
          ["Я его' давно' зна'ю: мы познако'мились в шко'ле.", "Poznám ho dlho: zoznámili sme sa v škole."],
          ["Ему' три'дцать пять лет. Он невысо'кий, у него' све'тлые во'лосы и голубы'е глаза'.", "Má tridsaťpäť rokov. Je nízky, má svetlé vlasy a modré oči."],
          ["Он о'чень похо'ж на отца'.", "Veľmi sa podobá na otca."],
          ["Анто'н весёлый и до'брый, он всегда' улыба'ется.", "Anton je veselý a láskavý, stále sa usmieva."],
          ["В свобо'дное вре'мя он лю'бит футбо'л и рыба'лку.", "Vo voľnom čase má rád futbal a rybačku."]
        ],
        q: [
          { q: "Kde sa zoznámili?", opts: ["V škole", "V práci", "Na futbale"], a: 0 },
          { q: "Na koho sa Anton podobá?", opts: ["Na otca", "Na mamu", "Na brata"], a: 0 },
          { q: "Čo má rád?", opts: ["Futbal a rybačku", "Čítanie", "Hudbu"], a: 0 }
        ]
      },
      grammar: {
        title: "Šablóna opisu + люби́ть",
        html: "<ol><li><b>Kto:</b> Э́то мой …</li><li><b>Vek:</b> Ему́ … лет.</li><li><b>Vzhľad:</b> Он высо́кий, у него́ …</li><li><b>Povaha:</b> Он … и …</li><li><b>Záľuby:</b> Он лю́бит …</li></ol><p><b>люби́ть</b> (mať rád): я люб<b>лю́</b>, ты лю́бишь, он лю́бит, мы лю́бим, вы лю́бите, они́ лю́бят. Pozor na vsuvné <b>л</b> v 1. osobe.</p>",
        ex: [
          { q: "Он ___ спорт.", opts: ["любит", "люблю", "любишь"], a: 0 },
          { q: "Я ___ чита́ть.", opts: ["люблю", "любит", "любим"], a: 0 },
          { q: "Она́ похо́жа ___ ма́му.", opts: ["на", "в", "с"], a: 0 },
          { q: "___ лу́чший друг (môj)", opts: ["Мой", "Моя", "Моё"], a: 0 }
        ]
      },
      write: [
        ["môj najlepší kamarát", ["мой лу'чший друг"]],
        ["Ona sa podobá na mamu.", ["Она' похо'жа на ма'му."]],
        ["On má rád šport.", ["Он лю'бит спорт."]],
        ["Vo voľnom čase rád čítam.", ["В свобо'дное вре'мя я люблю' чита'ть."]],
        ["Poznám ho dlho.", ["Я его' давно' зна'ю."]]
      ]
    },

    /* ───────────── BONUS (week: 0) – kedykoľvek, mimo poradia ───────────── */
    {
      id: "b1", week: 0, order: 1, title: "Dni a časové výrazy",
      goal: "Dni v týždni, dnes/zajtra/včera a časti dňa (ráno, večer…).",
      items: [
        ["понеде'льник", "pondelok"],
        ["вто'рник", "utorok"],
        ["среда'", "streda"],
        ["четве'рг", "štvrtok"],
        ["пя'тница", "piatok"],
        ["суббо'та", "sobota"],
        ["воскресе'нье", "nedeľa", "POZOR: неде́ля = týždeň!"],
        ["сего'дня", "dnes", "„г“ sa číta ako [v]: [sivódňa]"],
        ["за'втра", "zajtra"],
        ["вчера'", "včera"],
        ["у'тром", "ráno"],
        ["днём", "cez deň"],
        ["ве'чером", "večer"],
        ["но'чью", "v noci"],
        ["в понеде'льник", "v pondelok"],
        ["в сре'ду", "v stredu", "среда́ → в сре́ду (prízvuk sa posúva)"],
        ["на выходны'х", "cez víkend"],
        ["како'й сего'дня день?", "aký je dnes deň?"]
      ],
      text: {
        lines: [
          ["Сего'дня понеде'льник.", "Dnes je pondelok."],
          ["В понеде'льник и в сре'ду я рабо'таю в о'фисе.", "V pondelok a v stredu pracujem v kancelárii."],
          ["Во вто'рник, в четве'рг и в пя'тницу я рабо'таю до'ма.", "V utorok, vo štvrtok a v piatok pracujem z domu."],
          ["В суббо'ту у'тром я хожу' в спортза'л.", "V sobotu ráno chodím do posilňovne."],
          ["А в воскресе'нье я отдыха'ю.", "A v nedeľu oddychujem."]
        ],
        q: [
          { q: "Kedy pracuje v kancelárii?", opts: ["V pondelok a v stredu", "V utorok a vo štvrtok", "Cez víkend"], a: 0 },
          { q: "Čo robí v nedeľu?", opts: ["Oddychuje", "Pracuje z domu", "Ide do posilňovne"], a: 0 }
        ]
      },
      grammar: {
        title: "Kedy? в + deň, časti dňa bez predložky",
        html: "<p><b>в</b> + 4. pád (ako slovenské „v pondelok“): -а → -у.</p><table><tr><td>в понеде́льник</td><td>во вто́рник</td></tr><tr><td>в сре́ду</td><td>в четве́рг</td></tr><tr><td>в пя́тницу</td><td>в суббо́ту</td></tr><tr><td>в воскресе́нье</td><td></td></tr></table><p>Pred вт- sa píše <b>во</b>: во вто́рник.</p><p><b>Časti dňa</b> sú 7. pád bez predložky: <b>у́тром</b>, <b>днём</b>, <b>ве́чером</b>, <b>но́чью</b>.</p>",
        ex: [
          { q: "Я рабо́таю в ___. (streda)", opts: ["среда", "среду", "среде"], a: 1 },
          { q: "___ я сплю. (v noci)", opts: ["Ночью", "Ночь", "В ночь"], a: 0 },
          { q: "Мы встреча́емся в ___. (piatok)", opts: ["пятница", "пятницу", "пятнице"], a: 1 },
          { q: "___ вто́рник", opts: ["В", "Во", "На"], a: 1 }
        ]
      },
      write: [
        ["Dnes je piatok.", ["Сего'дня пя'тница."]],
        ["V sobotu oddychujem.", ["В суббо'ту я отдыха'ю."]],
        ["Aký je dnes deň?", ["Како'й сего'дня день?"]],
        ["zajtra ráno", ["за'втра у'тром"]],
        ["Vo štvrtok pracujem z domu.", ["В четве'рг я рабо'таю до'ма."]]
      ]
    },
    {
      id: "b2", week: 0, order: 2, title: "Mesiace a ročné obdobia",
      goal: "Mesiace, ročné obdobia a povieš, kedy máš narodeniny.",
      items: [
        ["янва'рь", "január"],
        ["февра'ль", "február"],
        ["март", "marec"],
        ["апре'ль", "apríl"],
        ["май", "máj"],
        ["ию'нь", "jún"],
        ["ию'ль", "júl"],
        ["а'вгуст", "august"],
        ["сентя'брь", "september"],
        ["октя'брь", "október"],
        ["ноя'брь", "november"],
        ["дека'брь", "december"],
        ["зима'", "zima"],
        ["весна'", "jar"],
        ["ле'то", "leto"],
        ["о'сень", "jeseň", "ženský rod"],
        ["зимо'й", "v zime"],
        ["весно'й", "na jar"],
        ["ле'том", "v lete"],
        ["о'сенью", "na jeseň"],
        ["в ма'е", "v máji"],
        ["у меня' день рожде'ния в ию'ле", "mám narodeniny v júli"]
      ],
      text: {
        lines: [
          ["Моё люби'мое вре'мя го'да — ле'то.", "Moje obľúbené ročné obdobie je leto."],
          ["Ле'том тепло', и мо'жно мно'го гуля'ть.", "V lete je teplo a dá sa veľa chodiť von."],
          ["У меня' день рожде'ния в ию'ле.", "Narodeniny mám v júli."],
          ["Зимо'й я люблю' ката'ться на лы'жах, а о'сенью ча'сто идёт дождь.", "V zime rád lyžujem a na jeseň často prší."]
        ],
        q: [
          { q: "Ktoré ročné obdobie má najradšej?", opts: ["Leto", "Zimu", "Jeseň"], a: 0 },
          { q: "Kedy má narodeniny?", opts: ["V júli", "V júni", "V januári"], a: 0 }
        ]
      },
      grammar: {
        title: "в + mesiac (6. pád)",
        html: "<table><tr><td>в январе́</td><td>в феврале́</td><td>в ма́рте</td></tr><tr><td>в апре́ле</td><td>в ма́е</td><td>в ию́не</td></tr><tr><td>в ию́ле</td><td>в а́вгусте</td><td>в сентябре́</td></tr><tr><td>в октябре́</td><td>в ноябре́</td><td>в декабре́</td></tr></table><p>Mesiace na <b>-ь</b> (január, február, september až december) majú v 6. páde prízvuk na koncovke: в январе́.</p><p><b>Ročné obdobia</b> sú bez predložky: зимо́й, весно́й, ле́том, о́сенью.</p><p>Mesiace aj dni sa po rusky píšu <b>malým písmenom</b>.</p>",
        ex: [
          { q: "Я роди́лся в ___. (máj)", opts: ["май", "мае", "мая"], a: 1 },
          { q: "___ хо́лодно. (v zime)", opts: ["Зимой", "Зима", "В зиму"], a: 0 },
          { q: "в ___ (december)", opts: ["декабрь", "декабре", "декабря"], a: 1 },
          { q: "Mesiace sa po rusky píšu…", opts: ["malým písmenom", "veľkým písmenom"], a: 0 }
        ]
      },
      write: [
        ["V lete je teplo.", ["Ле'том тепло'."]],
        ["Mám narodeniny v máji.", ["У меня' день рожде'ния в ма'е."]],
        ["na jeseň", ["о'сенью"]],
        ["v januári", ["в январе'"]],
        ["Mám rád jar.", ["Я люблю' весну'."]]
      ]
    },
    {
      id: "b3", week: 0, order: 3, title: "Čísla do 1000 a ceny",
      goal: "Desiatky a stovky, opýtaš sa na cenu a zaplatíš.",
      items: [
        ["шестьдеся'т", "šesťdesiat"],
        ["се'мьдесят", "sedemdesiat"],
        ["во'семьдесят", "osemdesiat"],
        ["девяно'сто", "deväťdesiat", "výnimka, zapamätaj si"],
        ["сто", "sto"],
        ["две'сти", "dvesto"],
        ["три'ста", "tristo"],
        ["четы'реста", "štyristo"],
        ["пятьсо'т", "päťsto"],
        ["ты'сяча", "tisíc"],
        ["ско'лько сто'ит?", "koľko to stojí?"],
        ["э'то сто'ит сто рубле'й", "stojí to sto rubľov"],
        ["э'то сто'ит пять е'вро", "stojí to päť eur", "е́вро sa neskloňuje"],
        ["до'рого", "drahé"],
        ["дёшево", "lacné"],
        ["де'ньги", "peniaze"],
        ["мо'жно ка'ртой?", "môžem kartou?"],
        ["нали'чными", "v hotovosti"]
      ],
      text: {
        lines: [
          ["— Здра'вствуйте! Ско'лько сто'ит э'та ку'ртка?", "— Dobrý deň! Koľko stojí táto bunda?"],
          ["— Две ты'сячи пятьсо'т рубле'й.", "— Dvetisícpäťsto rubľov."],
          ["— Ой, до'рого. А э'та?", "— Oj, to je drahé. A táto?"],
          ["— Э'та деше'вле: ты'сяча девятьсо'т.", "— Táto je lacnejšia: tisícdeväťsto."],
          ["— Хорошо', беру'. Мо'жно ка'ртой?", "— Dobre, beriem. Môžem kartou?"],
          ["— Коне'чно.", "— Samozrejme."]
        ],
        q: [
          { q: "Koľko stojí prvá bunda?", opts: ["2 500 rubľov", "1 900 rubľov", "250 rubľov"], a: 0 },
          { q: "Ako zaplatí?", opts: ["Kartou", "V hotovosti", "Neplatí"], a: 0 }
        ]
      },
      grammar: {
        title: "рубль / рубля́ / рубле́й",
        html: "<p>Rovnaké pravidlo ako pri rokoch (год / го́да / лет):</p><table><tr><td>1, 21, 31…</td><td>рубль</td><td>ты́сяча</td></tr><tr><td>2–4, 22–24…</td><td>рубля́</td><td>ты́сячи</td></tr><tr><td>5–20, 25–30…</td><td>рубле́й</td><td>ты́сяч</td></tr></table><p>Stovky: сто, две́сти, три́ста, четы́реста, пятьсо́т, шестьсо́т, семьсо́т, восемьсо́т, девятьсо́т.</p><p><b>е́вро</b> sa nemení: оди́н е́вро, пять е́вро.</p>",
        ex: [
          { q: "два ___", opts: ["рубль", "рубля", "рублей"], a: 1 },
          { q: "сто ___", opts: ["рубль", "рубля", "рублей"], a: 2 },
          { q: "пять ___ (tisíc)", opts: ["тысяча", "тысячи", "тысяч"], a: 2 },
          { q: "девяно́сто = ?", opts: ["90", "900", "19"], a: 0 }
        ]
      },
      write: [
        ["Koľko to stojí?", ["Ско'лько э'то сто'ит?", "Ско'лько сто'ит?"]],
        ["To je drahé.", ["Э'то до'рого."]],
        ["Môžem kartou?", ["Мо'жно ка'ртой?"]],
        ["Stojí to päť eur.", ["Э'то сто'ит пять е'вро."]],
        ["tristo", ["три'ста"]]
      ]
    },
    {
      id: "b4", week: 0, order: 4, title: "Hodiny a čas",
      goal: "Opýtaš sa, koľko je hodín, a povieš, o koľkej čo robíš.",
      items: [
        ["кото'рый час?", "koľko je hodín?"],
        ["ско'лько вре'мени?", "koľko je hodín? (hovorovo)"],
        ["сейча'с два часа'", "teraz sú dve hodiny"],
        ["час", "hodina; jedna hodina"],
        ["пять часо'в", "päť hodín"],
        ["мину'та", "minúta"],
        ["че'тверть", "štvrť"],
        ["полови'на", "polovica"],
        ["во ско'лько?", "o koľkej?"],
        ["в семь часо'в", "o siedmej"],
        ["в во'семь утра'", "o ôsmej ráno"],
        ["в шесть ве'чера", "o šiestej večer"],
        ["ра'но", "skoro, zavčasu"],
        ["по'здно", "neskoro", "„д“ sa nevyslovuje: [pózna]"],
        ["я встаю' в семь", "vstávam o siedmej"],
        ["я опа'здываю", "meškám"]
      ],
      text: {
        lines: [
          ["Я встаю' в семь часо'в утра'.", "Vstávam o siedmej ráno."],
          ["В во'семь я за'втракаю, а в де'вять начина'ю рабо'тать.", "O ôsmej raňajkujem a o deviatej začínam pracovať."],
          ["Обе'д у меня' в час.", "Obed mám o jednej."],
          ["Ве'чером в шесть я иду' в спортза'л.", "Večer o šiestej idem do posilňovne."],
          ["Я ложу'сь спать в оди'ннадцать — не о'чень по'здно.", "Spať chodím o jedenástej, nie veľmi neskoro."]
        ],
        q: [
          { q: "Kedy vstáva?", opts: ["O 7:00", "O 8:00", "O 6:00"], a: 0 },
          { q: "O koľkej má obed?", opts: ["O jednej", "O dvanástej", "O druhej"], a: 0 }
        ]
      },
      grammar: {
        title: "час / часа́ / часо́в",
        html: "<table><tr><td>1</td><td>(оди́н) <b>час</b></td></tr><tr><td>2–4</td><td>два <b>часа́</b></td></tr><tr><td>5–12</td><td>пять <b>часо́в</b></td></tr></table><p><b>O koľkej?</b> = <b>Во ско́лько?</b> → <b>в</b> + čas: в два часа́, в де́сять (часо́в).</p><p>Časť dňa sa pridáva v 2. páde: в во́семь <b>утра́</b>, в два <b>дня</b>, в семь <b>ве́чера</b>, в два <b>но́чи</b>.</p><p>Hovorovo sa minúty len pripoja: в семь три́дцать = o 7:30.</p>",
        ex: [
          { q: "Сейча́с три ___.", opts: ["час", "часа", "часов"], a: 1 },
          { q: "в де́сять ___", opts: ["час", "часа", "часов"], a: 2 },
          { q: "___ ско́лько ты встаёшь?", opts: ["Во", "В", "На"], a: 0 },
          { q: "в семь ___ (večer)", opts: ["вечера", "вечером", "вечер"], a: 0 }
        ]
      },
      write: [
        ["Koľko je hodín?", ["Кото'рый час?", "Ско'лько вре'мени?"]],
        ["Teraz sú tri hodiny.", ["Сейча'с три часа'."]],
        ["O koľkej?", ["Во ско'лько?"]],
        ["Vstávam o siedmej.", ["Я встаю' в семь.", "Я встаю' в семь часо'в."]],
        ["Meškám.", ["Я опа'здываю."]]
      ]
    },
    {
      id: "b5", week: 0, order: 5, title: "Protiklady na opis",
      goal: "Najčastejšie opisné prídavné mená v pároch a porovnávanie (väčší, najväčší).",
      items: [
        ["большо'й — ма'ленький", "veľký — malý"],
        ["но'вый — ста'рый", "nový — starý"],
        ["хоро'ший — плохо'й", "dobrý — zlý"],
        ["дорого'й — дешёвый", "drahý — lacný", "дорого́й znamená aj „drahý“ v oslovení"],
        ["тёплый — холо'дный", "teplý — studený"],
        ["лёгкий — тру'дный", "ľahký — ťažký", "лёгкий: „г“ sa číta ako [ch]: [ľóchkij]"],
        ["бы'стрый — ме'дленный", "rýchly — pomalý"],
        ["све'тлый — тёмный", "svetlý — tmavý"],
        ["чи'стый — гря'зный", "čistý — špinavý"],
        ["шу'мный — ти'хий", "hlučný — tichý"],
        ["интере'сный — ску'чный", "zaujímavý — nudný"],
        ["си'льный — сла'бый", "silný — slabý"],
        ["бога'тый — бе'дный", "bohatý — chudobný"],
        ["счастли'вый", "šťastný", "čítaj [ščislívyj]"],
        ["уста'лый", "unavený"],
        ["голо'дный", "hladný"]
      ],
      text: {
        lines: [
          ["Мы живём в ма'ленькой, но о'чень све'тлой кварти'ре.", "Bývame v malom, ale veľmi svetlom byte."],
          ["Дом ста'рый, зато' ти'хий и чи'стый.", "Dom je starý, ale zato tichý a čistý."],
          ["Центр го'рода шу'мный и дорого'й.", "Centrum mesta je hlučné a drahé."],
          ["По-мо'ему, на'ша у'лица — са'мая краси'вая в го'роде.", "Podľa mňa je naša ulica najkrajšia v meste."]
        ],
        q: [
          { q: "Aký je byt?", opts: ["Malý a svetlý", "Veľký a tmavý", "Nový a drahý"], a: 0 },
          { q: "Aké je centrum mesta?", opts: ["Hlučné a drahé", "Tiché a čisté", "Lacné"], a: 0 }
        ]
      },
      grammar: {
        title: "Porovnávanie: бо́льше, са́мый",
        html: "<p><b>2. stupeň</b> (často sa používa ako príslovka): бо́льше (väčší), ме́ньше (menší), лу́чше (lepší), ху́же (horší), тепле́е (teplejší), деше́вле (lacnejší).</p><p><i>Москва́ бо́льше, чем Братисла́ва.</i> = Moskva je väčšia ako Bratislava.</p><p><b>3. stupeň:</b> <b>са́мый</b> + prídavné meno (zhoduje sa v rode): са́мый большо́й го́род, са́мая краси́вая у́лица.</p>",
        ex: [
          { q: "Москва́ ___, чем Братисла́ва.", opts: ["больше", "большой", "самый"], a: 0 },
          { q: "Э́то ___ дорого́й рестора́н. (najdrahšia)", opts: ["самый", "больше", "очень"], a: 0 },
          { q: "Ле́том ___, чем зимо́й. (teplejšie)", opts: ["теплее", "тёплый", "самый тёплый"], a: 0 },
          { q: "___ краси́вая у́лица (najkrajšia)", opts: ["Самый", "Самая", "Самое"], a: 1 }
        ]
      },
      write: [
        ["Byt je malý, ale svetlý.", ["Кварти'ра ма'ленькая, но све'тлая."]],
        ["Je to veľmi zaujímavé.", ["Э'то о'чень интере'сно."]],
        ["Moskva je väčšia ako Bratislava.", ["Москва' бо'льше, чем Братисла'ва.", "Москва' бо'льше Братисла'вы."]],
        ["najkrajšia ulica", ["са'мая краси'вая у'лица"]],
        ["Som hladný.", ["Я голо'дный.", "Я хочу' есть."]]
      ]
    }
  ],

  /* Azbuka: písmeno, výslovnosť pre Slováka, príklad */
  alphabet: [
    ["А а", "a", "ма'ма"], ["Б б", "b", "брат"], ["В в", "v", "вода'"], ["Г г", "g (nikdy h!)", "го'род"],
    ["Д д", "d", "дом"], ["Е е", "je; po spoluhláske zmäkčuje", "есть"], ["Ё ё", "jo, vždy pod prízvukom", "ёлка"],
    ["Ж ж", "ž (tvrdé)", "жена'"], ["З з", "z", "зима'"], ["И и", "i (zmäkčuje)", "и'мя"], ["Й й", "j", "мой"],
    ["К к", "k", "кот"], ["Л л", "l (pred a, o, u, y tvrdé ako ł)", "ле'то"], ["М м", "m", "мир"], ["Н н", "n", "нет"],
    ["О о", "o pod prízvukom, inak [a]", "окно'"], ["П п", "p", "па'па"], ["Р р", "r", "ры'ба"], ["С с", "s", "сын"],
    ["Т т", "t", "там"], ["У у", "u", "у'тро"], ["Ф ф", "f", "фо'то"], ["Х х", "ch", "хлеб"], ["Ц ц", "c", "центр"],
    ["Ч ч", "č (vždy mäkké)", "чай"], ["Ш ш", "š (vždy tvrdé)", "шко'ла"], ["Щ щ", "dlhé mäkké š (šč)", "щи"],
    ["Ъ ъ", "tvrdý znak, oddeľuje slabiky", "подъе'зд"], ["Ы ы", "tvrdé y (jazyk vzadu)", "ты"], ["Ь ь", "mäkký znak, zmäkčí spoluhlásku", "день"],
    ["Э э", "e (tvrdé)", "э'то"], ["Ю ю", "ju", "юг"], ["Я я", "ja", "я'блоко"]
  ],

  /* Falošní priatelia: ru, m = skutočný význam, trap = slovenská pasca, note */
  falseFriends: [
    { ru: "позо'р", m: "hanba", trap: "pozor", note: "„Pozor!“ = Внима́ние! / Осторо́жно!" },
    { ru: "за'пах", m: "vôňa, pach (neutrálne)", trap: "smrad", note: "smrad = вонь; zápach je hocijaká vôňa" },
    { ru: "жи'вот", m: "brucho", trap: "život", note: "život = жизнь" },
    { ru: "неде'ля", m: "týždeň", trap: "nedeľa", note: "nedeľa = воскресе́нье" },
    { ru: "кра'сный", m: "červený", trap: "krásny", note: "krásny = краси́вый" },
    { ru: "у'рок", m: "vyučovacia hodina, lekcia", trap: "úrok", note: "úrok = проце́нт" },
    { ru: "ло'жка", m: "lyžica", trap: "lôžko, posteľ", note: "posteľ = крова́ть" },
    { ru: "о'вощи", m: "zelenina", trap: "ovocie", note: "ovocie = фру́кты" },
    { ru: "чёрствый", m: "okoralý, tvrdý (chlieb)", trap: "čerstvý", note: "čerstvý = све́жий" },
    { ru: "го'род", m: "mesto", trap: "hrad", note: "hrad = за́мок" },
    { ru: "магази'н", m: "obchod", trap: "časopis", note: "časopis = журна́л" },
    { ru: "ро'вно", m: "presne", trap: "rovno, priamo", note: "rovno = пря'мо" },
    { ru: "смета'на", m: "kyslá smotana", trap: "sladká smotana", note: "sladká smotana = сли́вки" },
    { ru: "пита'ться", m: "stravovať sa", trap: "pýtať sa", note: "pýtať sa = спра́шивать" },
    { ru: "ба'бочка", m: "motýľ", trap: "babička", note: "babka = ба́бушка" },
    { ru: "пол", m: "podlaha", trap: "pol, polovica", note: "polovica = полови́на" },
    { ru: "хи'трый", m: "prefíkaný", trap: "chytrý, bystrý", note: "bystrý = у́мный" },
    { ru: "вонь", m: "smrad", trap: "vôňa", note: "vôňa = арома́т / за́пах" },
    { ru: "стол", m: "stôl", same: true, note: "Tu je to naozaj to isté 🙂" },
    { ru: "ве'чер", m: "večer", same: true, note: "Rovnaký význam." },
    { ru: "сло'во", m: "slovo", same: true, note: "Rovnaký význam." },
    { ru: "бе'рег", m: "breh", same: true, note: "Rovnaký význam." },
    { ru: "пра'вда", m: "pravda", same: true, note: "Rovnaký význam." },
    { ru: "за'втра", m: "zajtra", same: true, note: "Rovnaký význam (ale raňajky = за́втрак!)." }
  ],

  tips: [
    "Krátke bloky viackrát za deň sú účinnejšie ako jeden dlhý. Pamäť si medzi nimi učivo upevní.",
    "Pri opakovaní si odpoveď najprv naozaj vybav, až potom ju odkry. Práve vybavovanie ťa učí.",
    "Uč sa celé frázy, nie osamotené slová. Frázu vieš hneď použiť.",
    "Opakuj nahlas spolu s nahrávkou (tieňovanie). Spája to sluch s výslovnosťou.",
    "Pozor na prízvuk: od neho závisí, či sa „o“ číta ako [o] alebo [a].",
    "Slovenčina ti dáva obrovský náskok. Daňou za to sú falošní priatelia, tak ich trénuj.",
    "Píš o svojom živote. Čo sa ťa týka, to si pamätáš lepšie.",
    "Mini-texty čítaj nahlas aspoň dvakrát. Druhé čítanie je už plynulejšie.",
    "Chyby sú užitočné dáta. Pošli export Claudovi a dostaneš lekcie na mieru.",
    "Veci okolo seba pomenúvaj po rusky: стол, окно́, дверь, ча́шка…"
  ]
};
