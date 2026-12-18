# Ruština A2: appka

Offline webová appka (HTML + JS, bez inštalácie a bez závislostí) na 12-týždňový plán ruštiny do úrovne A2.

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
| Hry | Spájanie na čas, skladanie viet, lovec prízvuku, falošní priatelia |

Séria dní: stačia 2 zo 4 blokov denne. Týždenný test: postup od 75 %.

**Učebnica** (karta v navigácii): celý kurz na čítanie so slovíčkami a výslovnosťou, textami, gramatikou, modelovými vetami a vlastnými poznámkami ku každej lekcii. V prílohách je azbuka, falošní priatelia a tipy, ako sa učiť.

**Relácie** sa ukladajú po každom kroku. Cez ✕ → *Odložiť* (alebo po zatvorení appky) sa neskôr pokračuje presne na tom istom mieste. Šípka ‹ (alebo ← na klávesnici) vráti o krok späť.

**Bonusové lekcie** (`week: 0`) sú dostupné kedykoľvek mimo poradia: dni, mesiace, čísla do 1000, hodiny, protiklady.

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
  "falseFriends": [{ "ru": "…", "m": "význam", "trap": "slovenská pasca", "note": "…" }]
}
```
- Prízvuk sa píše **apostrofom za prízvučnou samohláskou** (`приве'т`). Ё sa neoznačuje.
- Kartičky sú naviazané na `lessonId:index` položky. Do existujúcej lekcie preto položky **iba pridávaj na koniec**, nemeň ich poradie.
- Lekcia s rovnakým `id` nahradí staršiu verziu. Týždne sa zlúčia podľa `n`. `week: 0` = bonusová lekcia mimo poradia.
- Pri kontrole odpovedí sa ignoruje veľkosť písmen, interpunkcia, prízvuk a ё/е. Odpoveď s 1–2 preklepmi sa uzná ako „skoro“.

## Súbory
- `index.html`: kostra a štýly (svetlá/tmavá téma)
- `app.js`: logika (SRS, relácie, hry, prepis latinka→azbuka, export/import)
- `content.js`: obsah týždňov 1–3 (12 lekcií) + 5 bonusových lekcií, spolu ~290 fráz, azbuka, falošní priatelia, tipy
- `sw.js`, `manifest.webmanifest`, `icons/`: PWA (offline, inštalácia)
