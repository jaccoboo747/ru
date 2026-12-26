# Ruština A2: appka

Offline webová appka (HTML + JS, bez inštalácie a bez závislostí) na 11-týždňový plán ruštiny do úrovne A2.

## Spustenie
- **Počítač:** dvojklik na `index.html`. Odporúčam Chrome alebo Edge, ktoré majú dobrý ruský hlas.
- **Telefón (PWA):** nahraj priečinok na https hosting (pozri nižšie) → iPhone: Safari → Zdieľať → *Pridať na plochu*; Android: Chrome → ⋮ → *Inštalovať aplikáciu*.

Progres sa ukladá v prehliadači (localStorage), **každé zariadenie má vlastný**. Na prenos slúži *Progres → Záloha* a import.

## Nasadenie na web zadarmo (GitHub Pages)
1. Vytvor repozitár, nahraj obsah priečinka `rustina/`.
2. Settings → Pages → Branch `main`, priečinok `/ (root)`.
3. Otvor `https://<meno>.github.io/<repo>/` v telefóne a pridaj appku na plochu.

Alternatíva: Netlify Drop (app.netlify.com/drop), kam priečinok len pretiahneš myšou.

Po zmene súborov zvýš `VERSION` v `sw.js`, aby si telefóny stiahli novú verziu.

## Ako appka učí
| Blok | Metóda |
|---|---|
| Opakovanie | Rozložené opakovanie (SM-2), oba smery: RU→SK rozpoznanie, SK→RU aktívne vybavenie s písaním |
| Nová látka | Frázy po 4 (počúvaj a zopakuj nahlas) → hneď kvíz → mini-text (zrozumiteľný vstup) → gramatika ako vzor → písanie |
| Písanie | Preklady viet, diktát (TTS), voľné písanie do denníka (na opravu Claudom) |
| Hry | Spájanie na čas, skladanie viet, lovec prízvuku, falošní priatelia, číselný tréner, pravopis |
| Čitáreň | 8 dlhších textov (170–290 slov, A2 → B1−): preklad po vetách, slovníček, otázky, prerozprávanie. Počíta sa ako blok *Hra alebo čítanie* |

Séria dní: stačia 2 zo 4 blokov denne. Týždenný test: postup od 75 %.

**Učebnica** (karta v navigácii): celý kurz na čítanie so slovíčkami a výslovnosťou, textami, gramatikou, modelovými vetami a vlastnými poznámkami ku každej lekcii. V prílohách je azbuka, falošní priatelia a tipy, ako sa učiť.

**Relácie** sa ukladajú po každom kroku. Cez ✕ → *Odložiť* (alebo po zatvorení appky) sa neskôr pokračuje presne na tom istom mieste. Šípka ‹ (alebo ← na klávesnici) vráti o krok späť.

**Voliteľné lekcie** (`week: 0`) sú dostupné kedykoľvek mimo poradia. Patria sem všetky lekcie z `content.js`, ktoré plán v `plan.js` nezaraďuje do týždňa.

## Cyklus s Claudom
1. *Progres → Export pre Clauda* → Kopírovať → vložiť do chatu.
2. Claude pošle JSON balík (`rus-pack`).
3. *Progres → Import*: vložiť text alebo vybrať súbor.

## Formát balíka `rus-pack` v1
```json
{
  "format": "rus-pack",
  "id": "w4",
  "title": "Týždeň 4 – Môj domov",
  "weeks": [{ "n": 4, "free": "Zadanie voľného písania…", "hints": "pomôcky po rusky" }],
  "lessons": [{
    "id": "w4l1", "week": 4, "order": 1,
    "title": "Byt", "goal": "Čo sa naučíš",
    "items": [["кварти'ра", "byt"], ["ку'хня", "kuchyňa", "voliteľná poznámka"]],
    "text": { "lines": [["Э'то моя' кварти'ра.", "Toto je môj byt."]],
              "q": [{ "q": "Otázka po slovensky?", "opts": ["A", "B", "C"], "a": 0 }] },
    "grammar": { "title": "…", "html": "<p>…</p><table>…</table>",
                 "ex": [{ "q": "Я живу́ в ___.", "sk": "voliteľný preklad", "opts": ["…", "…"], "a": 1 }] },
    "write": [["Toto je môj byt.", ["Э'то моя' кварти'ра."]]]
  }],
  "falseFriends": [{ "ru": "…", "m": "význam", "trap": "slovenská pasca", "note": "…" }],
  "readings": [{ "id": "rd9", "level": "A2+", "title": "…", "sk": "…", "focus": "…",
                 "items": [["сло'во", "preklad"]],
                 "paras": [[["Ве'та 1.", "Preklad 1."], ["Ве'та 2.", "Preklad 2."]]],
                 "q": [{ "q": "Otázka?", "opts": ["správna", "zlá", "zlá"], "a": 0 }],
                 "retell": "Zadanie prerozprávania" }]
}
```
- Čísla týždňov (`n`, `week`) sa vzťahujú na 11-týždňový plán v `plan.js`. Týždne 1–4 majú obsah, 5–11 sa dopĺňajú balíkmi.
- Balík môže obsahovať aj iba `readings`. Ich `id` sa nesmie zhodovať s id lekcie.
- Prízvuk sa píše **apostrofom za prízvučnou samohláskou** (`приве'т`). Ё sa neoznačuje.
- Kartičky sú naviazané na `lessonId:index` položky. Do existujúcej lekcie preto položky **iba pridávaj na koniec**, nemeň ich poradie.
- Lekcia s rovnakým `id` nahradí staršiu verziu. Týždne sa zlúčia podľa `n`. `week: 0` = bonusová lekcia mimo poradia.
- Pri kontrole odpovedí sa ignoruje veľkosť písmen, interpunkcia, prízvuk a ё/е. Odpoveď s 1–2 preklepmi sa uzná ako „skoro“.

## Súbory
- `index.html`: kostra a štýly (svetlá/tmavá téma)
- `app.js`: logika (SRS, relácie, hry, prepis latinka→azbuka, export/import)
- `content.js`: základné lekcie (12 + 5), spolu ~290 fráz, azbuka, falošní priatelia, tipy
- `plan.js`: osobný plán (`weeks[].steps` = poradie lekcií), lekcie p1–p8, pravopis. Bez osobných údajov, repozitár je verejný
- `readings.js`: dlhé texty do čitárne
- `sw.js`, `manifest.webmanifest`, `icons/`: PWA (offline, inštalácia)
