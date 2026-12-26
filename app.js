'use strict';
(() => {
/* ═══════════ utils ═══════════ */
const $ = (s, r = document) => r.querySelector(s);
const ACC = '\u0301';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = s => String(s).replace(/\u0301/g, '');
const prep = v => typeof v === 'string' ? v.replace(/([аеиоуыэюяАЕИОУЫЭЮЯ])'/g, '$1' + ACC)
  : Array.isArray(v) ? v.map(prep)
  : (v && typeof v === 'object') ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, prep(x)])) : v;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const cleanRu = s => strip(s).replace(/…/g, '').replace(/\s+/g, ' ').trim();
const norm = s => strip(String(s)).toLowerCase().replace(/ё/g, 'е').replace(/[.,!?;:—–\-«»"()…„“]/g, ' ').replace(/\s+/g, ' ').trim();
const words = s => (s.trim().match(/\S+/g) || []).length;
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
const pad = n => String(n).padStart(2, '0');
const todayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayNum = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const TODAY = () => dayNum(todayStr());

/* ═══════════ icons ═══════════ */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  review: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.5 2 1.5 3 2.5 3 0-3-1-5.5.5-8.5z"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  speak: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  kbd: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  link: '<path d="M9 7H6a5 5 0 0 0 0 10h3M15 7h3a5 5 0 0 1 0 10h-3M8 12h8"/>',
  blocks: '<rect x="3" y="4" width="8" height="6" rx="1.5"/><rect x="13" y="4" width="8" height="6" rx="1.5"/><rect x="7" y="14" width="10" height="6" rx="1.5"/>',
  accent: '<path d="M5 20 12 6l7 14M8 15h8M13 2l-2 2.5"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
  play: '<path d="M7 4v16l13-8z"/>'
};
const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

/* ═══════════ state ═══════════ */
const KEY = 'rustina.v1';
const DEF = () => ({
  v: 1, created: todayStr(), xp: 0, days: {}, lessons: {}, tests: {}, cards: {}, miss: {},
  errors: [], journal: [], packs: {}, badges: {}, notes: {}, reads: {},
  settings: { theme: 'auto', input: 'translit', rate: 0.9, autoplay: true, stress: true, reviewCap: 150, scale: 1 }
});
let S;
try {
  const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
  S = Object.assign(DEF(), raw || {});
  S.settings = Object.assign(DEF().settings, (raw && raw.settings) || {});
} catch (e) { S = DEF(); }
let saveWarned = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { if (!saveWarned) { saveWarned = true; toast('Progres sa nedá uložiť v prehliadači. Urob si zálohu (Progres → Záloha).'); } }
}

/* ═══════════ HTML sanitizer (gramatika z balíkov) ═══════════
   Povolené sú len formátovacie značky, všetky atribúty sa odstránia. */
const SAFE_TAGS = new Set(['P', 'B', 'I', 'STRONG', 'EM', 'BR', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TD', 'TH', 'OL', 'UL', 'LI', 'SPAN', 'DIV', 'SMALL', 'SUP', 'SUB', 'U']);
function sanitizeHTML(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = String(html || '');
  const walk = node => {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) return;
      if (ch.nodeType !== 1 || !SAFE_TAGS.has(ch.tagName)) {
        // nebezpečné značky (script, style, iframe, img…) zahodíme celé, neznáme nahradíme ich textom
        if (ch.nodeType === 1 && !/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|TEMPLATE|SVG|MATH|LINK|META|IMG|VIDEO|AUDIO|FORM|INPUT|BUTTON|TEXTAREA|SELECT)$/.test(ch.tagName)) ch.replaceWith(document.createTextNode(ch.textContent));
        else ch.remove();
        return;
      }
      [...ch.attributes].forEach(a => ch.removeAttribute(a.name));
      walk(ch);
    });
  };
  walk(tpl.content);
  return tpl.innerHTML;
}

/* ═══════════ content ═══════════ */
let LESSONS = [], WEEKS = [], ITEMS = {}, FF = [], TIPS = [], ALPHA = [], READS = [], SPELL = [], PLAN = {}, NW = 12;
function buildContent() {
  const base = prep(window.CONTENT);
  WEEKS = base.weeks.map(w => ({ ...w }));
  const lessons = base.lessons.slice();
  FF = base.falseFriends.slice();
  TIPS = base.tips || [];
  ALPHA = base.alphabet || [];
  SPELL = base.spelling || [];
  PLAN = base.plan || {};
  const reads = (base.readings || []).slice(), packIds = new Set();
  for (const raw of Object.values(S.packs)) {
    const p = prep(raw);
    (p.weeks || []).forEach(w => { const i = WEEKS.findIndex(x => x.n === w.n); if (i >= 0) WEEKS[i] = { ...WEEKS[i], ...w }; else WEEKS.push(w); });
    (p.lessons || []).forEach(l => { packIds.add(l.id); const i = lessons.findIndex(x => x.id === l.id); if (i >= 0) lessons[i] = l; else lessons.push(l); });
    (p.falseFriends || []).forEach(f => { if (!FF.some(x => x.ru === f.ru)) FF.push(f); });
    (p.readings || []).forEach(t => { const i = reads.findIndex(x => x.id === t.id); if (i >= 0) reads[i] = t; else reads.push(t); });
  }
  WEEKS.sort((a, b) => a.n - b.n);
  NW = Math.max(1, ...WEEKS.map(w => w.n)); READS = reads;
  /* osobný plán: weeks[].steps určuje zaradenie, zvyšné základné lekcie sú voliteľné (týždeň 0) */
  const slot = {}, stepN = {};
  WEEKS.forEach(w => (w.steps || []).forEach((id, i) => { slot[id] = { week: w.n, order: i + 1 }; stepN[w.n] = w.steps.length; }));
  if (Object.keys(slot).length) lessons.forEach((l, i) => {
    if (slot[l.id]) lessons[i] = { ...l, ...slot[l.id] };
    else if (!packIds.has(l.id)) lessons[i] = { ...l, week: 0, order: (l.week || 9) * 100 + (l.order || 0) };
    else if (stepN[l.week]) lessons[i] = { ...l, order: stepN[l.week] + (l.order || 1) };
  });
  lessons.sort((a, b) => a.week - b.week || (a.order || 0) - (b.order || 0));
  lessons.forEach(l => { if (l.grammar && l.grammar.html) l.grammar = { ...l.grammar, html: sanitizeHTML(l.grammar.html) }; });
  LESSONS = lessons; ITEMS = {};
  lessons.forEach(l => (l.items || []).forEach((it, i) => {
    const id = l.id + ':' + i;
    ITEMS[id] = { id, ru: it[0], sk: it[1], note: it[2] || '', lesson: l.id, week: l.week };
  }));
  READS.forEach(t => (t.items || []).forEach((it, i) => { // slovíčka z čitárne: týždeň -1, do testov nejdú
    const id = t.id + ':' + i;
    if (!ITEMS[id]) ITEMS[id] = { id, ru: it[0], sk: it[1], note: it[2] || '', lesson: t.id, week: -1 };
  }));
}
const lessonItems = l => l.items.map((_, i) => ITEMS[l.id + ':' + i]);
function sequence() {
  const seq = [];
  WEEKS.forEach(w => {
    const ls = LESSONS.filter(l => l.week === w.n);
    if (!ls.length) return;
    ls.forEach(l => seq.push({ kind: 'lesson', id: l.id, l, week: w.n }));
    seq.push({ kind: 'test', id: 'test-' + w.n, week: w.n });
  });
  return seq;
}
/* testy osobného plánu majú kľúč p1, p2…; staré výsledky (1, 2…) patria k pôvodnému poradiu */
const testOf = w => S.tests['p' + w], passed = w => !!(testOf(w) && testOf(w).passed);
const isDone = s => s.kind === 'lesson' ? !!S.lessons[s.id] : passed(s.week);
const nextStep = () => sequence().find(s => !isDone(s));
function isUnlocked(id) { const seq = sequence(); const i = seq.findIndex(x => x.id === id); return i >= 0 && seq.slice(0, i).every(isDone); }
const doneLessons = () => LESSONS.filter(l => S.lessons[l.id]);
function currentWeek() { const n = nextStep(); if (n) return n.week; const d = doneLessons(); return d.length ? Math.min(NW, d[d.length - 1].week + 1) : 1; }

/* ═══════════ display ═══════════ */
const R = s => { const t = esc(s); return S.settings.stress ? t : strip(t); };

/* ═══════════ speech ═══════════ */
let VOICE = null, voicesChecked = false;
function loadVoices() {
  if (!('speechSynthesis' in window)) { voicesChecked = true; return; }
  const ru = speechSynthesis.getVoices().filter(v => /^ru/i.test(v.lang));
  VOICE = ru.find(v => /google/i.test(v.name)) || ru.find(v => /milena|katya|yuri|irina|pavel|svetlana|dmitry/i.test(v.name)) || ru[0] || null;
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (!SES) render(); }; }
setTimeout(() => { voicesChecked = true; loadVoices(); if (!SES) render(); }, 1500);
const canSpeak = () => 'speechSynthesis' in window && !!VOICE;
function speak(text, o = {}) {
  if (!('speechSynthesis' in window) || !text) return;
  const u = new SpeechSynthesisUtterance(cleanRu(text).replace(/[—–]/g, ' '));
  u.lang = 'ru-RU'; if (VOICE) u.voice = VOICE;
  u.rate = o.rate || S.settings.rate;
  if (!o.queue) speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

/* ═══════════ transliteration ═══════════ */
const TL = {
  shch: 'щ', 'šč': 'щ', sch: 'щ', zh: 'ж', kh: 'х', ch: 'ч', sh: 'ш', yo: 'ё', jo: 'ё', yu: 'ю', ju: 'ю', ya: 'я', ja: 'я', je: 'е', "''": 'ъ',
  a: 'а', b: 'б', v: 'в', w: 'в', g: 'г', d: 'д', e: 'е', z: 'з', i: 'и', j: 'й', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', t: 'т', u: 'у', f: 'ф', h: 'х', x: 'х', c: 'ц', y: 'ы',
  "'": 'ь', '#': 'ъ', 'ä': 'э', 'é': 'э', 'č': 'ч', 'š': 'ш', 'ž': 'ж', 'ľ': 'ль', 'ň': 'нь', 'ť': 'ть', 'ď': 'дь', 'á': 'а', 'í': 'и', 'ó': 'о', 'ú': 'у', 'ý': 'ы'
};
const TLK = Object.keys(TL).sort((a, b) => b.length - a.length);
const LAT = /[a-zA-Z'#äéčšžľňťďáíóúýÄÉČŠŽĽŇŤĎÁÍÓÚÝ]/;
const LATRUN = /[a-zA-Z'#äéčšžľňťďáíóúýÄÉČŠŽĽŇŤĎÁÍÓÚÝ]+/g;
function translit(s) {
  let out = '', i = 0; const low = s.toLowerCase();
  while (i < s.length) {
    const k = TLK.find(k => low.startsWith(k, i));
    if (k) { let r = TL[k]; if (s[i] !== low[i]) r = r[0].toUpperCase() + r.slice(1); out += r; i += k.length; }
    else { out += s[i]; i++; }
  }
  return out;
}
document.addEventListener('beforeinput', e => {
  const el = e.target;
  if (!el.classList || !el.classList.contains('rin') || S.settings.input !== 'translit') return;
  if (e.inputType !== 'insertText' || !e.data || e.data.length !== 1 || !LAT.test(e.data)) { el._tb = null; return; }
  e.preventDefault();
  const s = el.selectionStart, en = el.selectionEnd;
  let tb = el._tb; if (!tb || tb.pos !== s || en !== s) tb = { lat: '', out: '', pos: s };
  const lat = tb.lat + e.data, out = translit(lat), start = s - tb.out.length;
  el.value = el.value.slice(0, start) + out + el.value.slice(en);
  const np = start + out.length; el.setSelectionRange(np, np);
  el._tb = { lat, out, pos: np };
  onRuInput(el);
});
document.addEventListener('input', e => {
  const el = e.target;
  if (!el.classList || !el.classList.contains('rin')) return;
  if (S.settings.input === 'translit' && e.inputType !== 'insertText') {
    // mobilné klávesnice (kompozícia): preveď dokončené latinské slová
    const v = el.value, nv = v.replace(/[a-zA-Z'#äéčšžľňťďáíóúýÄÉČŠŽĽŇŤĎÁÍÓÚÝ]+(?=[^a-zA-Z'#äéčšžľňťďáíóúýÄÉČŠŽĽŇŤĎÁÍÓÚÝ])/g, m => translit(m));
    if (nv !== v) { const atEnd = el.selectionStart === v.length; el.value = nv; if (atEnd) el.setSelectionRange(nv.length, nv.length); }
  }
  onRuInput(el);
});
function onRuInput(el) {
  const pv = $('#pv');
  if (pv) pv.textContent = LAT.test(el.value) ? '→ ' + translit(el.value) : '';
  const wc = $('#wc'); if (wc) wc.textContent = words(el.value) + ' slov';
  if (SES) SES.st.val = el.value;
}
let lastRin = null;
document.addEventListener('focusin', e => { if (e.target.classList && e.target.classList.contains('rin')) lastRin = e.target; });

/* on-screen keyboard */
const OSK_ROWS = ['йцукенгшщзхъ', 'фывапролджэ', 'ячсмитьбюё'];
const oskHTML = () => `<div class="osk ru">${OSK_ROWS.map(r => `<div class="r">${[...r].map(k => `<button type="button" data-a="osk" data-k="${k}">${k}</button>`).join('')}</div>`).join('')}
  <div class="r"><button type="button" class="w" data-a="osk" data-k="-">-</button><button type="button" class="w" data-a="osk" data-k=" ">medzera</button><button type="button" class="w" data-a="osk" data-k="?">?</button><button type="button" class="w" data-a="osk" data-k="BS">⌫</button></div></div>`;
document.addEventListener('mousedown', e => { if (e.target.closest('.osk')) e.preventDefault(); });
function oskPress(k) {
  const el = lastRin && document.body.contains(lastRin) ? lastRin : $('.rin'); if (!el) return;
  const s = el.selectionStart ?? el.value.length, en = el.selectionEnd ?? s;
  if (k === 'BS') { const a = s === en ? Math.max(0, s - 1) : s; el.value = el.value.slice(0, a) + el.value.slice(en); el.setSelectionRange(a, a); }
  else { el.value = el.value.slice(0, s) + k + el.value.slice(en); el.setSelectionRange(s + 1, s + 1); }
  el._tb = null; onRuInput(el);
}
const rinAttrs = () => `autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" lang="ru"${S.settings.input === 'osk' ? ' inputmode="none"' : ''}`;

/* ═══════════ SRS (SM-2 variant) ═══════════ */
function schedule(c, g) {
  let { ivl = 0, ease = 2.5, reps = 0, lapses = 0 } = c;
  if (g === 1) { lapses++; reps = 0; ivl = 0; ease = Math.max(1.3, ease - 0.2); }
  else if (g === 2) { ivl = Math.max(1, Math.round((ivl || 1) * 1.2)); ease = Math.max(1.3, ease - 0.15); reps++; }
  else if (g === 3) { ivl = reps === 0 ? 1 : reps === 1 ? 3 : Math.max(ivl + 1, Math.round(ivl * ease)); reps++; }
  else { ivl = reps === 0 ? 3 : Math.max(ivl + 2, Math.round(ivl * ease * 1.3)); ease += 0.15; reps++; }
  ivl = Math.min(ivl, 365);
  return { ivl, ease: +ease.toFixed(2), reps, lapses, due: TODAY() + ivl, last: TODAY() };
}
const ivlLabel = d => d === 0 ? 'dnes' : d < 30 ? d + ' d' : d < 365 ? Math.round(d / 30) + ' mes' : '1 rok';
function dueCards() {
  const t = TODAY();
  return Object.entries(S.cards).filter(([id, c]) => c.due <= t && ITEMS[id.split('|')[0]]).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
}
function addCards(l) {
  const t = TODAY();
  l.items.forEach((_, i) => {
    const id = l.id + ':' + i;
    if (!S.cards[id + '|r']) S.cards[id + '|r'] = { due: t + 1, ivl: 0, ease: 2.5, reps: 0, lapses: 0 };
    if (!S.cards[id + '|p']) S.cards[id + '|p'] = { due: t + 2, ivl: 0, ease: 2.5, reps: 0, lapses: 0 };
  });
}
const learnedItems = () => Object.values(ITEMS).filter(it => S.cards[it.id + '|r']);
const solidCount = () => Object.entries(S.cards).filter(([id, c]) => id.endsWith('|r') && c.ivl >= 7).length;

/* ═══════════ XP, days, streak ═══════════ */
function dayRec() { const t = todayStr(); return S.days[t] || (S.days[t] = { b: {}, xp: 0, c: 0, t: 0 }); }
const dayGet = (d = todayStr()) => S.days[d] || { b: {}, xp: 0, c: 0, t: 0 };
function addXP(n) { const d = dayRec(); d.xp += n; S.xp += n; if (SES) SES.xp += n; }
function tally(ok) { const d = dayRec(); d.t++; if (ok) d.c++; }
function markBlock(k) { const d = dayRec(); if (!d.b[k]) { d.b[k] = 1; addXP(10); } checkBadges(); save(); }
const dayOK = s => Object.keys(dayGet(s).b).length >= 2;
function streak() {
  let n = 0; const dt = new Date();
  if (!dayOK(todayStr(dt))) dt.setDate(dt.getDate() - 1);
  while (dayOK(todayStr(dt))) { n++; dt.setDate(dt.getDate() - 1); }
  return n;
}
function bestStreak() {
  const ds = Object.keys(S.days).filter(dayOK).map(dayNum).sort((a, b) => a - b);
  let best = 0, cur = 0, prev = null;
  ds.forEach(d => { cur = prev !== null && d === prev + 1 ? cur + 1 : 1; best = Math.max(best, cur); prev = d; });
  return best;
}
function lvl() { let n = 1; while (S.xp >= 50 * n * (n + 1)) n++; const lo = 50 * n * (n - 1), hi = 50 * n * (n + 1); return { n, pct: (S.xp - lo) / (hi - lo), toNext: hi - S.xp }; }
function acc(days) {
  let c = 0, t = 0; const dt = new Date();
  for (let i = 0; i < days; i++) { const d = dayGet(todayStr(dt)); c += d.c; t += d.t; dt.setDate(dt.getDate() - 1); }
  return t ? Math.round(c / t * 100) : null;
}

const BADGES = [
  ['first', 'Prvá lekcia', () => doneLessons().length >= 1],
  ['w1', 'Týždeň 1 ✓', () => passed(1)],
  ['w3', 'Týždeň 3 ✓', () => passed(3)],
  ['w6', 'Polovica cesty', () => passed(6)],
  ['w12', 'A2 hotové', () => passed(NW)],
  ['v100', '100 slov', () => learnedItems().length >= 100],
  ['v250', '250 slov', () => learnedItems().length >= 250],
  ['v500', '500 slov', () => learnedItems().length >= 500],
  ['v1000', '1000 slov', () => learnedItems().length >= 1000],
  ['s3', 'Séria 3', () => streak() >= 3],
  ['s7', 'Séria 7', () => streak() >= 7],
  ['s30', 'Séria 30', () => streak() >= 30],
  ['full', 'Plný deň 4/4', () => Object.values(S.days).some(d => Object.keys(d.b).length >= 4)],
  ['pen', 'Pisateľ (5 textov)', () => S.journal.length >= 5],
  ['xp1k', '1000 XP', () => S.xp >= 1000]
];
function checkBadges() { BADGES.forEach(([id, name, f]) => { if (!S.badges[id] && f()) { S.badges[id] = todayStr(); toast('🏅 Nový odznak: ' + name); } }); }

/* ═══════════ toast ═══════════ */
let toastT;
function toast(msg) {
  let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2800);
}

/* ═══════════ session engine ═══════════ */
let SES = null;
const SKEY = 'rustina.session';
const ov = () => $('#ov');
/* rozrobená relácia sa ukladá po každom kroku → dá sa odložiť a vrátiť sa k nej (aj po zatvorení appky) */
function persistSes() {
  if (!SES || !SES.cur || SES.cur.type === 'summary') return;
  try { const { closing, ...snap } = SES; localStorage.setItem(SKEY, JSON.stringify(snap)); } catch (e) { }
}
function savedSes() { try { const s = JSON.parse(localStorage.getItem(SKEY) || 'null'); return s && s.cur && s.kind && FINISH[s.kind] && !(s.kind === 'test' && !s.meta.plan) ? s : null; } catch (e) { return null; } }
function dropSes() { try { localStorage.removeItem(SKEY); } catch (e) { } }
function sesLabel(s) {
  if (s.kind === 'learn') { const l = LESSONS.find(x => x.id === s.meta.lessonId); return 'Lekcia: ' + strip(l ? l.title : s.meta.lessonId); }
  if (s.kind === 'test') return 'Test týždňa ' + s.meta.week;
  if (s.kind === 'reading') { const t = READS.find(x => x.id === s.meta.readId); return 'Čítanie: ' + strip(t ? t.title : ''); }
  if (s.kind === 'game') { const g = GAMES.find(x => x.id === s.meta.gameId); return 'Hra: ' + (g ? g.t : ''); }
  return { review: 'Opakovanie', write: 'Písanie' }[s.kind] || 'Relácia';
}
const KIND_BLOCK = { learn: 'learn', test: 'learn', review: 'review', write: 'write', game: 'game', reading: 'game' };
function openOv() { ov().hidden = false; document.body.style.overflow = 'hidden'; }
function runSession(o) {
  if (!o.tasks.length) { toast('Nie je čo precvičovať.'); return; }
  SES = { kind: o.kind, meta: o.meta || {}, q: o.tasks.slice(), cur: null, n: 0, c: 0, t: 0, xp: 0, requeue: !!o.requeue, st: {}, hist: [], osk: S.settings.input === 'osk', closing: false, res: null };
  openOv(); nextTask();
}
function resumeSes() {
  const s = savedSes(); if (!s) return false;
  SES = Object.assign(s, { closing: false, osk: S.settings.input === 'osk', hist: s.hist || [] });
  SES.st.spoke = true; openOv(); renderOv(); return true;
}
function nextTask() {
  if (!SES) return;
  if (SES.cur) { SES.n++; SES.hist.push({ cur: SES.cur, st: SES.st }); if (SES.hist.length > 40) SES.hist.shift(); }
  SES.cur = SES.q.shift() || null; SES.st = {}; SES.closing = false;
  if (!SES.cur) { finish(); return; }
  renderOv(); ov().scrollTop = 0;
}
function prevTask() {
  if (!SES || !SES.hist.length || SES.cur.type === 'summary') return;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const p = SES.hist.pop();
  SES.q.unshift(SES.cur); SES.cur = p.cur; SES.st = Object.assign(p.st || {}, { spoke: true }); SES.n--; SES.closing = false;
  renderOv(); ov().scrollTop = 0;
}
function finish() {
  const f = FINISH[SES.kind], r = f ? f(SES) : null;
  dropSes(); SES.res = r || {}; SES.cur = { type: 'summary' }; checkBadges(); save(); renderOv();
}
function closeOv(keep) {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (keep) persistSes(); else dropSes();
  SES = null; ov().hidden = true; ov().innerHTML = ''; document.body.style.overflow = ''; save(); render();
  if (keep) toast('Odložené. Pokračuješ z úvodnej obrazovky.');
}
function requeue(t) { const c = { ...t, again: true }; SES.q.splice(Math.min(3, SES.q.length), 0, c); }
function score(ok, t, xp) {
  SES.t++; if (ok) { SES.c++; addXP(xp || 2); } tally(ok);
  if (t.item) { if (!ok) S.miss[t.item.id] = (S.miss[t.item.id] || 0) + 1; }
}
function logError(t, given, expected) {
  S.errors.push({ d: todayStr(), k: t.kind || t.type, p: strip(t.ru || t.prompt || (t.item && t.item.ru) || t.say || ''), a: strip(expected || ''), g: strip(given || '') });
  if (S.errors.length > 300) S.errors.splice(0, S.errors.length - 300);
}
function judge(raw, answers) {
  const n = norm(raw); let best = 99;
  for (const a of answers) { const na = norm(a); if (n === na) return 'ok'; best = Math.min(best, lev(n, na)); }
  const len = Math.max(...answers.map(a => norm(a).length));
  return best <= (len > 8 ? 2 : 1) ? 'mid' : 'bad';
}

function renderOv() {
  const t = SES.cur, total = SES.n + SES.q.length + 1;
  const pct = t.type === 'summary' ? 100 : Math.round(SES.n / total * 100);
  const canBack = SES.hist.length > 0 && t.type !== 'summary';
  ov().innerHTML = `<div class="ovtop"><div class="in">
      <button class="iconbtn" data-a="ovclose" aria-label="Zavrieť">${ic('close')}</button>
      <button class="iconbtn" data-a="back" aria-label="Späť na predchádzajúci krok" ${canBack ? '' : 'disabled'}>${ic('back')}</button>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <span class="pill">${t.type === 'summary' ? '✓' : (SES.n + 1) + '/' + total}</span></div>
      ${SES.closing ? `<div class="in confirm" style="margin-top:10px;flex-direction:column;align-items:stretch;gap:8px"><span><b>Prerušiť?</b> „Odložiť“ si zapamätá presné miesto a neskôr pokračuješ tam, kde si skončil.${SES.kind === 'review' ? ' Ohodnotené kartičky ostávajú uložené v každom prípade.' : ''}</span>
        <div class="row"><button class="btn sm grow" data-a="ovstay">Pokračovať</button><button class="btn sm primary grow" data-a="ovlater">Odložiť</button><button class="btn sm ghost grow" style="color:var(--bad)" data-a="ovquit">Zahodiť</button></div></div>` : ''}
    </div><div class="ovbody">${RT[t.type](t, SES.st)}</div>`;
  persistSes();
  // po vykreslení
  const inp = $('#ans');
  if (inp && !SES.st.done) { if (SES.st.val) inp.value = SES.st.val; if (matchMedia('(pointer:fine)').matches || S.settings.input !== 'osk') inp.focus({ preventScroll: true }); onRuInput(inp); }
  if (!SES.st.spoke && S.settings.autoplay) {
    const sayNow = (t.type === 'intro' || t.type === 'srsR') ? t.item.ru : (t.type === 'mc' && t.ru) ? t.ru : (t.type === 'type' && t.dict) ? t.say : null;
    if (sayNow) { SES.st.spoke = true; setTimeout(() => speak(sayNow), 120); }
  }
}

const spk = (txt, label = '') => `<button class="iconbtn" data-a="say" data-t="${esc(txt)}" aria-label="Prehrať">${ic('speak')}</button>${label}`;
const kick = s => `<div class="kicker">${s}</div>`;
const RT = {};

RT.lintro = t => `${kick(t.l.week > 0 ? 'Lekcia · týždeň ' + t.l.week : 'Voliteľná lekcia')}<h1>${R(t.l.title)}</h1><p class="muted" style="margin-top:8px">${R(t.l.goal || '')}</p>
  <div class="card stack" style="margin-top:16px">
   <div class="row">${ic('book')}<span class="grow"><b>${t.l.items.length}</b> nových fráz a slov</span></div>
   ${t.l.text ? `<div class="row">${ic('speak')}<span class="grow">Mini-text na čítanie a počúvanie</span></div>` : ''}
   ${t.l.grammar ? `<div class="row">${ic('bulb')}<span class="grow">Gramatika: ${R(t.l.grammar.title)}</span></div>` : ''}
  </div>
  <p class="muted small" style="margin-top:14px">Postup: počúvaj a opakuj nahlas → hneď si slová vybav → čítaj → gramatika ako vzor → napíš sám.</p>
  <div class="actions"><button class="btn primary" data-a="next" data-primary>Začať</button></div>`;

RT.intro = t => `${kick('Nové · počúvaj a zopakuj nahlas')}
  <div class="card prompt"><div class="row"><span class="big ru">${R(t.item.ru)}</span>${spk(t.item.ru)}</div>
  <div class="mid" style="margin-top:12px;font-weight:500">${R(t.item.sk)}</div>${t.item.note ? `<div class="note">${R(t.item.note)}</div>` : ''}</div>
  <div class="actions"><button class="btn" data-a="sayslow" data-t="${esc(t.item.ru)}">${ic('speak')} Pomaly</button><button class="btn primary" data-a="next" data-primary>Ďalej</button></div>`;

RT.mc = (t, st) => {
  const opts = t.opts.map((o, i) => {
    let cls = ''; if (st.done) { if (o.ok) cls = 'ok'; else if (i === st.pick) cls = 'bad'; }
    return `<button class="opt ${cls}" data-a="mc" data-i="${i}" data-key="${i + 1}" ${st.done ? 'disabled' : ''}><kbd>${i + 1}</kbd><span class="${o.ru ? 'ru' : ''}">${R(o.label)}</span></button>`;
  }).join('');
  const right = t.opts.find(o => o.ok);
  const why = t.explain || (!st.ok && t.why), hide = t.listen && !st.done;
  const long = t.opts.some(o => strip(o.label).length > 22);
  return `${kick(t.kicker || 'Vyber správnu odpoveď')}
  <div class="card prompt">${hide ? `<div class="row"><button class="btn primary" data-a="say" data-t="${esc(t.ru)}">${ic('play')} Prehrať</button><button class="btn" data-a="sayslow" data-t="${esc(t.ru)}">Pomaly</button></div>` : t.ru ? `<div class="row"><span class="big ru">${R(t.ru)}</span>${spk(t.ru)}</div>` : `<div class="mid ru">${R(t.prompt)}</div>`}${t.sub ? `<div class="muted" style="margin-top:8px">${R(t.sub)}</div>` : ''}</div>
  <div class="opts ${long ? 'one' : 'grid'}">${opts}</div>
  ${st.done ? `${!st.ok || why ? `<div class="fb ${st.ok ? 'ok' : 'bad'}">${st.ok ? 'Správne!' : 'Správne je: <span class="ru">' + R(right.label) + '</span>'}${why ? `<div style="margin-top:6px;color:var(--text)">${R(why)}</div>` : ''}</div>` : ''}
   <div class="actions"><button class="btn primary" data-a="next" data-primary>Ďalej</button></div>` : ''}`;
};

function typeBox(st) {
  return `<input id="ans" class="rin ansin ru" type="text" ${rinAttrs()} placeholder="${S.settings.input === 'translit' ? 'píš latinkou alebo azbukou…' : 'píš po rusky…'}" ${st.done ? 'disabled' : ''} value="${esc(st.val || '')}">
  <div class="row" style="justify-content:space-between"><div class="preview ru" id="pv"></div>${st.done ? '' : `<button class="btn sm ghost" data-a="osktoggle">${ic('kbd')} Klávesnica</button>`}</div>
  ${!st.done && SES.osk ? oskHTML() : ''}`;
}
RT.type = (t, st) => {
  const head = t.dict
    ? `<div class="card prompt"><div class="row"><button class="btn primary" data-a="say" data-t="${esc(t.say)}">${ic('play')} Prehrať</button><button class="btn" data-a="sayslow" data-t="${esc(t.say)}">Pomaly</button></div></div>`
    : `<div class="card prompt"><div class="mid">${R(t.prompt)}</div>${t.hint ? `<div class="muted small" style="margin-top:6px">${R(t.hint)}</div>` : ''}</div>`;
  let fb = '';
  if (st.done) {
    const cls = st.res === 'ok' ? 'ok' : st.res === 'mid' ? 'mid' : 'bad';
    const title = st.res === 'ok' ? 'Správne!' : st.res === 'mid' ? 'Skoro! Skontroluj detail:' : (st.val ? 'Nie celkom. Správne je:' : 'Správna odpoveď:');
    fb = `<div class="fb ${cls}">${title}<div class="row" style="margin-top:6px"><span class="ru grow">${R(t.show)}</span>${spk(t.say || t.show)}</div>
      ${st.res !== 'ok' && st.val ? `<div class="small" style="margin-top:6px;color:var(--muted)">Tvoja odpoveď: <span class="ru">${esc(st.val)}</span></div>` : ''}
      ${t.sk ? `<div class="small" style="margin-top:4px;color:var(--muted)">${R(t.sk)}</div>` : ''}</div>`;
    if (t.srs) {
      const c = S.cards[t.cid];
      fb += st.res === 'bad'
        ? `<div class="actions"><button class="btn primary" data-a="grade" data-g="1" data-primary>Ďalej (zopakujem neskôr)</button></div>`
        : `<div class="grades g3">${[[2, 'Ťažké'], [3, 'Dobre'], [4, 'Ľahké']].map(([g, l]) => `<button class="g${g === 3 ? 3 : g}" data-a="grade" data-g="${g}" data-key="${g - 1}" ${(st.res === 'mid' ? g === 2 : g === 3) ? 'data-primary' : ''}>${l}<small>${ivlLabel(schedule(c, g).ivl)}</small></button>`).join('')}</div>`;
    } else fb += `<div class="actions"><button class="btn primary" data-a="next" data-primary>Ďalej</button></div>`;
  }
  return `${kick(t.dict ? 'Diktát · napíš, čo počuješ' : (t.kicker || 'Napíš po rusky'))}${head}
    <div style="margin-top:14px">${typeBox(st)}</div>
    ${st.done ? fb : `<div class="actions"><button class="btn" data-a="dunno">Neviem</button><button class="btn primary" data-a="check">Skontrolovať</button></div>`}`;
};

RT.srsR = (t, st) => {
  const c = S.cards[t.cid];
  return `${kick('Opakovanie · čo to znamená?')}
  <div class="card prompt"><div class="row"><span class="big ru">${R(t.item.ru)}</span>${spk(t.item.ru)}</div>
  ${st.rev ? `<div class="mid" style="margin-top:12px;font-weight:500">${R(t.item.sk)}</div>${t.item.note ? `<div class="note">${R(t.item.note)}</div>` : ''}` : ''}</div>
  ${st.rev
    ? `<p class="muted small" style="margin-top:14px;text-align:center">Ako dobre si to vedel?</p><div class="grades">${[[1, 'Znova'], [2, 'Ťažké'], [3, 'Dobre'], [4, 'Ľahké']].map(([g, l]) => `<button class="g${g}" data-a="grade" data-g="${g}" data-key="${g}" ${g === 3 ? 'data-primary' : ''}>${l}<small>${ivlLabel(schedule(c, g).ivl)}</small></button>`).join('')}</div>`
    : `<p class="muted small" style="margin-top:14px;text-align:center">Najprv si význam naozaj vybav, až potom ho odkry.</p><div class="actions"><button class="btn primary block" data-a="reveal" data-primary data-space>Ukázať odpoveď</button></div>`}`;
};

RT.read = (t, st) => {
  st.show = st.show || {};
  return `${kick('Čítanie · ' + (t.title ? R(t.title) : 'mini-text'))}
  <p class="muted small">Najprv čítaj sám a skús porozumieť. Ťuknutím na vetu zobrazíš preklad, ikonou ju prehráš. Potom prečítaj celý text nahlas.</p>
  <div class="lines">${t.lines.map((l, i) => `<div class="line"><span class="t ru" data-a="line" data-i="${i}">${R(l[0])}${st.show[i] ? `<span class="tr">${R(l[1])}</span>` : ''}</span>${spk(l[0])}</div>`).join('')}</div>
  <div class="actions"><button class="btn" data-a="sayall">${ic('play')} Prehrať celé</button><button class="btn primary" data-a="next" data-primary>${t.hasQ ? 'K otázkam' : 'Ďalej'}</button></div>`;
};

const allSent = r => r.paras.flat();
const readWords = r => words(allSent(r).map(x => x[0].replace(/[—–]/g, '')).join(' '));
RT.longread = (t, st) => {
  st.show = st.show || {};
  const r = t.r; let n = 0;
  return `${kick(`Čitáreň · ${esc(r.level || 'A2')} · ${readWords(r)} slov`)}<h1 class="ru">${R(r.title)}</h1>
  <p class="muted small" style="margin-top:6px">Prečítaj najprv celý text bez prekladu, aj keď nerozumieš každému slovu. Až potom ťukni na vetu, ktorá ti nie je jasná.</p>
  <div class="chips"><button class="chip" data-a="lrplay">${ic('play')} Prehrať celé</button><button class="chip" data-a="lrstop">Zastaviť</button><button class="chip ${st.all ? 'on' : ''}" data-a="lrall">Preklad</button><button class="chip ${S.settings.stress ? 'on' : ''}" data-a="lrstress">Prízvuky</button></div>
  <article class="longread">${r.paras.map((p, pi) => `<div class="lp"><p class="ru">${p.map(x => { const i = n++; return `<span class="ls ${/^—/.test(x[0]) ? 'dlg' : ''} ${st.show[i] ? 'on' : ''}" role="button" tabindex="0" data-a="lrs" data-i="${i}">${R(x[0])}</span>${st.show[i] && !st.all ? `<span class="lt" lang="sk">${R(x[1])} <button class="iconbtn sm" data-a="say" data-t="${esc(x[0])}" aria-label="Prehrať vetu">${ic('speak')}</button></span>` : ''} `; }).join('')}</p>
    ${st.all ? `<p class="lpt">${p.map(x => `${/^—/.test(x[1]) ? '<br>' : ''}${R(x[1])}`).join(' ')}</p>` : ''}
    <button class="iconbtn sm" data-a="lrpara" data-i="${pi}" aria-label="Prehrať odsek">${ic('speak')}</button></div>`).join('')}</article>
  <details class="card gloss" ${st.gl ? 'open' : ''}><summary data-a="lrgloss"><b>Slovníček (${r.items.length})</b></summary><table class="voc">${r.items.map(i => `<tr><td class="ru"><b>${R(i[0])}</b></td><td>${R(i[1])}</td></tr>`).join('')}</table></details>
  <p class="muted small">Tip: druhýkrát prečítaj text nahlas, ideálne spolu s nahrávkou.</p>
  <div class="actions"><button class="btn primary block" data-a="next" data-primary>K otázkam</button></div>`;
};

RT.grammar = t => `${kick('Gramatika · vzor')}<h1 style="font-size:1.3rem">${R(t.g.title)}</h1>
  <div class="card gram ru" style="margin-top:12px"><div class="tblwrap">${S.settings.stress ? t.g.html : strip(t.g.html)}</div></div>
  <div class="actions"><button class="btn primary" data-a="next" data-primary>${t.g.ex && t.g.ex.length ? 'Na cvičenia' : 'Ďalej'}</button></div>`;

RT.free = (t, st) => `${kick('Voľné písanie · denník')}
  <div class="card"><p style="margin:0"><b>${R(t.prompt)}</b></p>${t.hints ? `<p class="muted small ru" style="margin:8px 0 0">Pomôcky: ${R(t.hints)}</p>` : ''}</div>
  <textarea id="ans" class="rin ru" style="margin-top:12px" ${rinAttrs()} placeholder="Píš po rusky…">${esc(st.val || '')}</textarea>
  <div class="row" style="justify-content:space-between"><div class="preview ru" id="pv"></div><span class="muted small" id="wc">0 slov</span></div>
  <button class="btn sm ghost" data-a="osktoggle">${ic('kbd')} Klávesnica</button>${SES.osk ? oskHTML() : ''}
  <p class="muted small" style="margin-top:10px">Neboj sa chýb. Text sa uloží do denníka a v exporte ho pošleš Claudovi na opravu.</p>
  <div class="actions"><button class="btn" data-a="next">Preskočiť</button><button class="btn primary" data-a="savefree">Uložiť do denníka</button></div>`;

RT.match = (t, st) => {
  if (!st.l) { st.l = shuffle(t.pairs); st.r = shuffle(t.pairs); st.gone = {}; st.miss = 0; st.t0 = Date.now(); }
  const cell = (it, side) => `<button class="mt ${side === 'l' ? 'ru' : ''} ${st.gone[it.id] ? 'gone' : ''} ${st.sel && st.sel.side === side && st.sel.id === it.id ? 'sel' : ''} ${st.bad && st.bad.includes(side + it.id) ? 'bad' : ''}" data-a="mt" data-side="${side}" data-id="${it.id}">${R(side === 'l' ? cleanRu(it.ru) : it.sk)}</button>`;
  return `${kick('Spájanie dvojíc')}<p class="muted small">Spoj ruské slovo s prekladom. Čas beží!</p>
  ${st.done ? `<div class="fb ok">Hotovo za <b>${st.time} s</b> · chyby: ${st.miss}</div><div class="actions"><button class="btn primary" data-a="next" data-primary>Ďalej</button></div>`
    : `<div class="match"><div class="col">${st.l.map(i => cell(i, 'l')).join('')}</div><div class="col">${st.r.map(i => cell(i, 'r')).join('')}</div></div>`}`;
};

RT.build = (t, st) => {
  if (!st.pool) { st.pool = shuffle(t.tokens.map((w, i) => ({ w, i }))); st.picked = []; }
  const picked = st.picked.map(i => st.pool.find(p => p.i === i));
  return `${kick('Poskladaj vetu')}
  <div class="card prompt"><div class="mid">${R(t.sk)}</div></div>
  <div class="tiles2 ru">${picked.map(p => `<button class="wt" data-a="bt" data-i="${p.i}" ${st.done ? 'disabled' : ''}>${R(p.w)}</button>`).join('') || '<span class="muted small">Ťukaj na slová nižšie…</span>'}</div>
  ${st.done ? '' : `<div class="tiles2 pool ru">${st.pool.filter(p => !st.picked.includes(p.i)).map(p => `<button class="wt" data-a="bp" data-i="${p.i}">${R(p.w)}</button>`).join('')}</div>`}
  ${st.done ? `<div class="fb ${st.ok ? 'ok' : 'bad'}">${st.ok ? 'Správne!' : 'Správne poradie:'}<div class="row" style="margin-top:6px"><span class="ru grow">${R(t.answer)}</span>${spk(t.answer)}</div></div><div class="actions"><button class="btn primary" data-a="next" data-primary>Ďalej</button></div>`
    : `<div class="actions"><button class="btn" data-a="bclear">Vymazať</button><button class="btn primary" data-a="bcheck" ${st.picked.length === t.tokens.length ? 'data-primary' : 'disabled'}>Skontrolovať</button></div>`}`;
};

RT.stress = (t, st) => {
  const letters = [...t.word];
  const VOW = /[аеиоуыэюяАЕИОУЫЭЮЯ]/;
  return `${kick('Lovec prízvuku')}<p class="muted small">Ťukni na samohlásku, ktorá je pod prízvukom.</p>
  <div class="card"><div class="vow ru">${letters.map((ch, i) => VOW.test(ch)
    ? `<button data-a="sv" data-i="${i}" class="${st.done ? (i === t.si ? 'ok' : i === st.pick ? 'bad' : '') : ''}" ${st.done ? 'disabled' : ''}>${ch}</button>`
    : `<span>${ch}</span>`).join('')}</div>
  <p class="muted" style="text-align:center;margin:0">${R(t.sk)}</p></div>
  ${st.done ? `<div class="fb ${st.ok ? 'ok' : 'bad'}">${st.ok ? 'Presne tak!' : 'Prízvuk je tu:'}<div class="row" style="margin-top:6px"><span class="ru grow" style="font-size:1.4rem">${esc(t.full)}</span>${spk(t.full)}</div></div><div class="actions"><button class="btn primary" data-a="next" data-primary>Ďalej</button></div>` : ''}`;
};

RT.summary = () => {
  const p = SES.t ? Math.round(SES.c / SES.t * 100) : null, r = SES.res;
  return `<div class="sum"><div class="em">${r.emoji || (p === null || p >= 80 ? '🎉' : p >= 60 ? '💪' : '🌱')}</div>
  <h1 style="margin-top:8px">${esc(r.title || 'Hotovo!')}</h1>
  <p class="muted" style="margin-top:8px">${r.msg || ''}</p>
  <div class="tiles" style="margin:20px 0">
    <div class="tile"><b>${p === null ? '–' : p + ' %'}</b><span>úspešnosť</span></div>
    <div class="tile"><b>${SES.c}/${SES.t}</b><span>správne</span></div>
    <div class="tile"><b>+${SES.xp}</b><span>XP</span></div>
  </div>${r.extra || ''}
  <button class="btn primary block" data-a="ovquit" data-primary>Hotovo</button></div>`;
};

/* ═══════════ task builders ═══════════ */
function distractors(it, n, key) {
  const same = Object.values(ITEMS).filter(x => x.lesson === it.lesson && x.id !== it.id);
  const wk = Object.values(ITEMS).filter(x => x.week === it.week && x.lesson !== it.lesson);
  const all = Object.values(ITEMS);
  const out = [], seen = new Set([norm(it[key])]);
  for (const pool of [shuffle(same), shuffle(wk), shuffle(all)]) for (const x of pool) {
    if (out.length >= n) break; const k = norm(x[key]); if (seen.has(k)) continue; seen.add(k); out.push(x);
  }
  return out;
}
function itemMC(it, dir) {
  if (dir === 'r') return { type: 'mc', item: it, ru: it.ru, kicker: 'Čo to znamená?', opts: shuffle([it, ...distractors(it, 3, 'sk')]).map(x => ({ label: x.sk, ok: x.id === it.id })), say: it.ru };
  return { type: 'mc', item: it, prompt: it.sk, kicker: 'Ako sa to povie po rusky?', opts: shuffle([it, ...distractors(it, 3, 'ru')]).map(x => ({ label: x.ru, ru: true, ok: x.id === it.id })), say: it.ru };
}
const itemType = (it, kicker) => ({ type: 'type', item: it, prompt: it.sk, answers: [cleanRu(it.ru)], show: it.ru, say: it.ru, kicker: kicker || 'Napíš po rusky' });
const exMC = ex => ({ type: 'mc', kicker: 'Gramatika · cvičenie', prompt: ex.q, sub: ex.sk, opts: shuffle(ex.opts.map((o, i) => ({ label: o, ru: true, ok: i === ex.a }))), say: null });
const textQ = q => ({ type: 'mc', kicker: 'Porozumenie textu', prompt: q.q, opts: shuffle(q.opts.map((o, i) => ({ label: o, ok: i === (q.a || 0) }))) });

function lessonTasks(l) {
  const its = lessonItems(l), t = [{ type: 'lintro', l }];
  for (let i = 0; i < its.length; i += 4) {
    const g = its.slice(i, i + 4);
    g.forEach(it => t.push({ type: 'intro', item: it }));
    shuffle(g).forEach(it => t.push(itemMC(it, 'r')));
  }
  shuffle(its).forEach(it => t.push(itemMC(it, 'p')));
  if (l.text && l.text.lines) {
    t.push({ type: 'read', lines: l.text.lines, title: l.text.title, hasQ: !!(l.text.q && l.text.q.length) });
    (l.text.q || []).forEach(q => t.push(textQ(q)));
  }
  if (l.grammar) { t.push({ type: 'grammar', g: l.grammar }); (l.grammar.ex || []).forEach(ex => t.push(exMC(ex))); }
  sample(its.filter(it => cleanRu(it.ru).length <= 28), 3).forEach(it => t.push(itemType(it, 'Na záver · napíš po rusky')));
  return t;
}
/* Ukončenie relácií (podľa druhu, aby sa dali obnoviť aj z uloženého stavu) */
const FINISH = {
  learn: s => {
    const l = LESSONS.find(x => x.id === s.meta.lessonId), repeat = s.meta.repeat;
    if (l && !repeat && !S.lessons[l.id]) { S.lessons[l.id] = { d: todayStr(), score: s.t ? Math.round(s.c / s.t * 100) : 100 }; addCards(l); addXP(30); }
    markBlock('learn');
    const nx = nextStep();
    return { title: repeat ? 'Lekcia zopakovaná' : 'Lekcia hotová!', msg: repeat ? 'Opakovanie robí majstra.' : `${l ? l.items.length : ''} fráz pribudlo do opakovania. Prvýkrát sa ti ukážu zajtra.${l && l.week > 0 && nx && nx.kind === 'test' ? '<br><b>Ďalší krok: test týždňa.</b>' : ''}` };
  },
  test: s => {
    const w = s.meta.week, p = s.t ? Math.round(s.c / s.t * 100) : 0, pass = p >= 75, prev = testOf(w) || {};
    S.tests['p' + w] = { best: Math.max(prev.best || 0, p), passed: !!(prev.passed || pass), d: todayStr() };
    if (pass && !prev.passed) addXP(50);
    markBlock('learn');
    return pass
      ? { emoji: '🏆', title: `Týždeň ${w} zvládnutý!`, msg: `Skóre ${p} % (na postup treba 75 %). Ďalší týždeň je odomknutý.${!LESSONS.some(l => l.week === w + 1) && w < NW ? '<br><br><b>Na týždeň ' + (w + 1) + ' zatiaľ nemáš obsah.</b> Choď do Progres → Export pre Clauda a pošli mi ho.' : ''}` }
      : { emoji: '🌱', title: 'Ešte nie celkom', msg: `Skóre ${p} %, na postup treba 75 %. Zopakuj si slabšie lekcie (Plán) a skús test znova, pokojne aj hneď.` };
  },
  review: () => { markBlock('review'); const n = dueCards().length; return { title: 'Opakovanie hotové', msg: n ? `Ešte čaká ${n} kartičiek. Môžeš pokračovať neskôr.` : 'Všetko zopakované. Ďalšie kartičky sa naplánujú samy.' }; },
  write: () => { markBlock('write'); return { title: 'Písanie hotové', msg: 'Písanie je najrýchlejšia cesta k aktívnej slovnej zásobe.' }; },
  reading: s => {
    const t = READS.find(x => x.id === s.meta.readId), p = s.t ? Math.round(s.c / s.t * 100) : 100, prev = S.reads[s.meta.readId];
    if (t) { S.reads[t.id] = { d: todayStr(), n: ((prev && +prev.n) || 0) + 1, best: Math.max((prev && +prev.best) || 0, p) }; if (!prev) { addCards(t); addXP(30); } }
    markBlock('game');
    return { emoji: '📖', title: 'Text prečítaný', msg: prev ? 'Opakované čítanie zrýchľuje porozumenie. Skús ho ešte raz nahlas.' : `${t ? t.items.length : ''} slovíčok z textu pribudlo do opakovania.` };
  },
  game: s => { markBlock('game'); const g = GAMES.find(x => x.id === s.meta.gameId); return { emoji: '🎮', title: (g ? g.t : 'Hra') + ' – hotovo', msg: 'Krátka hra denne udrží slovíčka čerstvé.' }; }
};
function startLesson(l) {
  const sv = savedSes();
  if (sv && sv.kind === 'learn' && sv.meta.lessonId === l.id) { resumeSes(); return; }
  runSession({ kind: 'learn', meta: { lessonId: l.id, repeat: !!S.lessons[l.id] }, tasks: lessonTasks(l), requeue: true });
}
function startTest(w) {
  const sv = savedSes();
  if (sv && sv.kind === 'test' && sv.meta.week === w) { resumeSes(); return; }
  const its = shuffle(Object.values(ITEMS).filter(i => i.week === w));
  const typeable = its.filter(i => cleanRu(i.ru).length <= 24);
  const typed = typeable.slice(0, 5), rest = its.filter(i => !typed.includes(i)).slice(0, 7);
  const ex = LESSONS.filter(l => l.week === w && l.grammar).flatMap(l => l.grammar.ex || []);
  const tasks = shuffle([...rest.map((it, i) => itemMC(it, i % 2 ? 'p' : 'r')), ...typed.map(it => itemType(it, 'Test · napíš po rusky')), ...sample(ex, 3).map(exMC)]);
  runSession({ kind: 'test', meta: { week: w, plan: 2 }, tasks, requeue: false });
}
function startReading(id) {
  const t = READS.find(x => x.id === id); if (!t) return;
  const sv = savedSes();
  if (sv && sv.kind === 'reading' && sv.meta.readId === id) { resumeSes(); return; }
  runSession({ kind: 'reading', meta: { readId: id }, tasks: [{ type: 'longread', r: t }, ...(t.q || []).map(textQ),
    { type: 'free', prompt: t.retell || 'Prerozprávaj text vlastnými slovami (4–6 viet).', hints: t.items.slice(0, 6).map(i => i[0]).join(', ') }], requeue: false });
}
function startReview() {
  const ids = shuffle(dueCards().slice(0, S.settings.reviewCap));
  const tasks = ids.map(cid => {
    const [iid, dir] = cid.split('|'), it = ITEMS[iid];
    return dir === 'r' ? { type: 'srsR', cid, item: it } : { ...itemType(it, 'Opakovanie · napíš po rusky'), srs: true, cid };
  });
  runSession({ kind: 'review', tasks });
}
function weightedPick(pool, n) {
  const out = []; pool = pool.slice();
  while (out.length < n && pool.length) {
    const tot = pool.reduce((a, x) => a + x.wt, 0); let r = Math.random() * tot, i = 0;
    while (i < pool.length - 1 && r > pool[i].wt) { r -= pool[i].wt; i++; }
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}
function startWrite() {
  const ls = doneLessons();
  if (!ls.length) { toast('Písanie sa odomkne po prvej lekcii.'); return; }
  const recent = ls.slice(-3);
  const dict = canSpeak();
  const wp = ls.flatMap(l => (l.write || []).map(w => ({ w, wt: recent.includes(l) ? 3 : 1 })));
  const tasks = weightedPick(wp, dict ? 4 : 6).map(({ w }) => ({ type: 'type', kicker: 'Preklad · napíš po rusky', prompt: w[0], answers: w[1], show: w[1][0], say: w[1][0] }));
  if (dict) {
    const dp = [];
    ls.forEach(l => {
      lessonItems(l).filter(it => cleanRu(it.ru).includes(' ')).forEach(it => dp.push({ ru: it.ru, sk: it.sk, wt: recent.includes(l) ? 2 : 1 }));
      (l.text && l.text.lines || []).filter(x => words(x[0]) <= 7).forEach(x => dp.push({ ru: x[0].replace(/^—\s*/, ''), sk: x[1].replace(/^—\s*/, ''), wt: recent.includes(l) ? 2 : 1 }));
    });
    weightedPick(dp, 3).forEach(d => tasks.push({ type: 'type', dict: true, say: d.ru, answers: [d.ru], show: d.ru, sk: d.sk }));
  }
  const w = WEEKS.find(x => x.n === currentWeek()) || {};
  tasks.push({ type: 'free', prompt: w.free || 'Napíš 3–5 viet o svojom dnešnom dni.', hints: w.hints || '' });
  runSession({ kind: 'write', tasks, requeue: false });
}

/* číslovky */
const N1 = prep("ноль,оди'н,два,три,четы'ре,пять,шесть,семь,во'семь,де'вять,де'сять,оди'ннадцать,двена'дцать,трина'дцать,четы'рнадцать,пятна'дцать,шестна'дцать,семна'дцать,восемна'дцать,девятна'дцать".split(','));
const N10 = prep(",,два'дцать,три'дцать,со'рок,пятьдеся'т,шестьдеся'т,се'мьдесят,во'семьдесят,девяно'сто".split(','));
const N100 = prep(",сто,две'сти,три'ста,четы'реста,пятьсо'т,шестьсо'т,семьсо'т,восемьсо'т,девятьсо'т".split(','));
function numRu(n) {
  if (n === 1000) return prep("ты'сяча");
  if (n < 20) return N1[n];
  const h = n / 100 | 0, t = n % 100, o = [];
  if (h) o.push(N100[h]);
  if (t && t < 20) o.push(N1[t]); else if (t) { o.push(N10[t / 10 | 0]); if (t % 10) o.push(N1[t % 10]); }
  return o.join(' ');
}
const numForm = (n, f) => { const a = n % 10, b = n % 100; return b > 10 && b < 15 ? f[2] : a === 1 ? f[0] : a > 1 && a < 5 ? f[1] : f[2]; };
const YEARS = prep(["год", "го'да", "лет"]), RUBLES = prep(["рубль", "рубля'", "рубле'й"]);
let NUMSET = null;
/* „двадцать“ namiesto „двенадцать“ nie je preklep, ale iné číslo */
function wrongNumber(raw, t) {
  if (!NUMSET) NUMSET = new Set(Array.from({ length: 1001 }, (_, i) => norm(numRu(i))));
  const cut = s => norm(s).replace(/(^| )(мне|год|года|лет)(?= |$)/g, ' ').replace(/\s+/g, ' ').trim();
  const noun = s => (norm(s).match(/(год|года|лет)$/) || [''])[0];
  return (NUMSET.has(cut(raw)) && cut(raw) !== norm(numRu(t.num))) || (!!noun(t.show) && noun(raw) !== noun(t.show));
}
const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
function numberTasks() {
  const pick = () => { const x = Math.random(); return x < .35 ? rnd(5, 20) : x < .75 ? rnd(21, 99) : x < .9 ? rnd(1, 9) * 100 : x < .95 ? 1000 : rnd(101, 999); };
  const near = n => {
    const c = new Set(), t = n % 100, h = n - t;
    if (n === 1000 || t === 0) [100, 200, -100, -200, 300, 400].forEach(d => { if (n + d > 0 && n + d <= 1000) c.add(n + d); });
    else { if (t > 11 && t < 20) c.add(h + (t - 10) * 10); if (t % 10 === 0 && t > 10) c.add(h + 10 + t / 10); if (t > 20 && t % 10) c.add(h + (t % 10) * 10 + (t / 10 | 0)); [10, -10, 1, -1, 2].forEach(d => { if (n + d > 0) c.add(n + d); }); }
    c.delete(n); return [...c].slice(0, 3);
  };
  const seen = new Set(), next = f => { let n; do n = f(); while (seen.has(n)); seen.add(n); return n; };
  const dig = (ru, n, sub, listen) => ({ type: 'mc', kind: 'cislo', kicker: listen ? 'Počúvaj · aké je to číslo?' : 'Prečítaj nahlas · aké je to číslo?', ru, listen, sub, opts: shuffle([n, ...near(n)]).map(x => ({ label: String(x), ok: x === n })) });
  const why = 'Rozhoduje posledné číslo: 1 → год, рубль · 2, 3, 4 → го́да, рубля́ · 5 a viac, 0 → лет, рубле́й. Výnimka 11–14: vždy лет, рубле́й.';
  const agr = (n, f, pre, sk) => ({ type: 'mc', kind: 'cislo', kicker: 'Doplň správny tvar', prompt: `${pre} ${n} …`, sub: sk, why, opts: shuffle(f.map(x => ({ label: x, ru: true, ok: x === numForm(n, f) }))) });
  const wr = n => ({ type: 'type', kind: 'cislo', kicker: 'Napíš číslo slovom', prompt: String(n), num: n, answers: [cleanRu(numRu(n))], show: numRu(n), say: numRu(n) });
  const age = n => { const a = prep('Мне ') + numRu(n) + ' ' + numForm(n, YEARS); return { type: 'type', kind: 'cislo', kicker: 'Vek · napíš celú vetu slovami', prompt: `Mám ${n} ${n === 1 ? 'rok' : n < 5 ? 'roky' : 'rokov'}.`, num: n, answers: [cleanRu(a)], show: a, say: a }; };
  const out = [], snd = canSpeak();
  for (let i = 0; i < 4; i++) { const n = next(pick); out.push(dig(numRu(n), n, null, snd && i % 2 === 1)); }
  for (let i = 0; i < 2; i++) out.push(agr(next(() => rnd(1, 80)), YEARS, 'Ему́', 'Má … rokov.'));
  out.push(agr(next(() => rnd(11, 99)), RUBLES, 'Э́то сто́ит', 'Stojí to … rubľov.'));
  for (let i = 0; i < 3; i++) out.push(wr(next(pick)));
  for (let i = 0; i < 2; i++) out.push(age(next(() => rnd(18, 79))));
  return shuffle(out);
}

/* games */
function stressWords() {
  const seen = new Set(), out = [];
  learnedItems().forEach(it => it.ru.split(/[\s,?!.…]+/).forEach(w => {
    if (!w || (w.match(/\u0301/g) || []).length !== 1 || /ё/i.test(w)) return;
    const plain = strip(w); if ((plain.match(/[аеиоуыэюя]/gi) || []).length < 2 || seen.has(plain)) return;
    seen.add(plain); out.push({ word: plain, full: w, si: w.indexOf(ACC) - 1, sk: it.ru.trim() === w ? it.sk : '' });
  }));
  return out;
}
function buildSources() {
  const out = [];
  doneLessons().forEach(l => {
    lessonItems(l).forEach(it => { const c = cleanRu(it.ru); if (words(c) >= 3) out.push({ ru: it.ru.replace(/…/g, '').trim(), sk: it.sk }); });
    (l.text && l.text.lines || []).forEach(x => { const r = x[0].replace(/^—\s*/, ''); if (words(r) >= 3 && words(r) <= 9) out.push({ ru: r, sk: x[1].replace(/^—\s*/, '') }); });
  });
  return out;
}
const GAMES = [
  { id: 'num', t: 'Číselný tréner', d: 'Čísla, vek a ceny. Ideálne 5 minút denne nahlas.', ic: 'chart', c: 'var(--c-learn)', ok: () => true, need: '' },
  { id: 'spell', t: 'Pravopis', d: 'Mäkký znak, э/е, ы/и a ďalšie časté chyby Slovákov.', ic: 'pen', c: 'var(--c-write)', ok: () => SPELL.length >= 4, need: '' },
  { id: 'match', t: 'Spájanie dvojíc', d: 'Spoj ruské slová s prekladmi na čas.', ic: 'link', c: 'var(--c-review)', ok: () => learnedItems().length >= 6, need: 'Potrebuješ aspoň 1 hotovú lekciu.' },
  { id: 'build', t: 'Poskladaj vetu', d: 'Precvičíš slovosled a koncovky.', ic: 'blocks', c: 'var(--c-learn)', ok: () => buildSources().length >= 3, need: 'Odomkne sa po 1. lekcii.' },
  { id: 'stress', t: 'Lovec prízvuku', d: 'Kde je prízvuk? Kľúč k správnej výslovnosti.', ic: 'accent', c: 'var(--c-write)', ok: () => stressWords().length >= 5, need: 'Odomkne sa po 1. lekcii.' },
  { id: 'ff', t: 'Falošní priatelia', d: 'Slová, ktoré Slováka zradia.', ic: 'help', c: 'var(--c-game)', ok: () => FF.length >= 4, need: '' }
];
function startGame(id) {
  let tasks = [];
  if (id === 'match') {
    const pool = shuffle(learnedItems().filter(i => cleanRu(i.ru).length <= 22 && i.sk.length <= 30));
    const uniq = []; const ks = new Set(); pool.forEach(i => { const k = norm(i.sk) + '|' + norm(i.ru); if (!ks.has(norm(i.sk)) && !ks.has(norm(i.ru))) { ks.add(norm(i.sk)); ks.add(norm(i.ru)); uniq.push(i); } });
    for (let r = 0; r < 2 && uniq.length >= (r + 1) * 6; r++) tasks.push({ type: 'match', pairs: uniq.slice(r * 6, r * 6 + 6) });
  } else if (id === 'build') {
    tasks = sample(buildSources(), 5).map(s => { const tokens = s.ru.split(/\s+/).filter(w => !/^[—–-]$/.test(w)).map(w => w.replace(/[.,!?;:«»"]/g, '')).filter(Boolean); return { type: 'build', sk: s.sk, tokens, answer: s.ru }; });
  } else if (id === 'stress') {
    tasks = sample(stressWords(), 10).map(w => ({ type: 'stress', ...w }));
  } else if (id === 'num') { tasks = numberTasks();
  } else if (id === 'spell') {
    tasks = sample(SPELL, 10).map(([ok, a, b, sk, rule]) => ({ type: 'mc', kind: 'pravopis', kicker: 'Ktorý zápis je správny?', prompt: sk, opts: shuffle([ok, a, b].map(x => ({ label: x, ru: true, ok: x === ok }))), explain: rule, say: ok }));
  } else if (id === 'ff') {
    tasks = sample(FF, 10).map(f => {
      const others = shuffle(FF.filter(x => x.m !== f.m)).map(x => x.m);
      const opts = f.same ? [f.m, others[0], others[1]] : [f.m, f.trap, others.find(o => o !== f.trap)];
      return { type: 'mc', kicker: 'Falošný priateľ? Čo to znamená?', ru: f.ru, opts: shuffle(opts.map(o => ({ label: o, ok: o === f.m }))), explain: f.note, say: f.ru };
    });
  }
  runSession({ kind: 'game', meta: { gameId: id }, tasks, requeue: false });
}

/* ═══════════ actions ═══════════ */
let TAB = 'home', CONF = null, PEND = null, EXPORT = null, DICTQ = '', noteT;
const ACT = {
  tab: el => { TAB = el.dataset.t; CONF = null; EXPORT = null; render(); window.scrollTo(0, 0); },
  say: el => speak(el.dataset.t),
  sayslow: el => speak(el.dataset.t, { rate: Math.max(0.5, S.settings.rate - 0.3) }),
  next: () => { if (SES && SES.cur.type === 'longread') ACT.lrstop(); nextTask(); },
  ovclose: () => { if (!SES || SES.cur.type === 'summary') return closeOv(false); SES.closing = !SES.closing; renderOv(); },
  ovstay: () => { SES.closing = false; renderOv(); },
  ovquit: () => closeOv(false),
  ovlater: () => closeOv(true),
  back: () => prevTask(),
  sesresume: () => resumeSes(),
  sesdrop: () => { dropSes(); render(); toast('Rozrobená relácia zahodená.'); },
  bookAll: () => { const ds = [...document.querySelectorAll('details.bk')], open = !ds.every(d => d.open); ds.forEach(d => { d.open = open; }); },
  mc: el => {
    const t = SES.cur, st = SES.st; if (st.done) return;
    const i = +el.dataset.i, ok = t.opts[i].ok; st.done = true; st.pick = i; st.ok = ok;
    score(ok, t, 2);
    if (!ok) { logError(t, t.opts[i].label, t.opts.find(o => o.ok).label); if (SES.requeue) requeue(t); }
    if (t.say && S.settings.autoplay && !t.ru) speak(t.say);
    renderOv();
    if (ok && !t.explain) setTimeout(() => { if (SES && SES.cur === t) nextTask(); }, 700);
  },
  check: () => {
    const el = $('#ans'); if (!el) return;
    const raw = translit(el.value.trim()); if (!raw) { el.focus(); return; }
    evalType(raw, false);
  },
  dunno: () => evalType('', true),
  reveal: () => { SES.st.rev = true; renderOv(); },
  grade: el => {
    const g = +el.dataset.g, t = SES.cur;
    S.cards[t.cid] = schedule(S.cards[t.cid], g);
    if (t.type === 'srsR') { score(g > 1, t, g > 1 ? 2 : 0); if (g === 1) logError(t, '(nevedel)', t.item.sk); }
    if (g === 1) { const c = { ...t }; SES.q.splice(Math.min(4, SES.q.length), 0, c); }
    save(); nextTask();
  },
  line: el => { const i = el.dataset.i; SES.st.show[i] = !SES.st.show[i]; renderOv(); },
  sayall: () => { speechSynthesis.cancel(); SES.cur.lines.forEach(l => speak(l[0], { queue: true })); },
  read: el => startReading(el.dataset.id),
  lrs: el => { const i = el.dataset.i; SES.st.show[i] = !SES.st.show[i]; renderOv(); },
  lrall: () => { SES.st.all = !SES.st.all; renderOv(); },
  lrgloss: (el, e) => { e.preventDefault(); SES.st.gl = !SES.st.gl; renderOv(); },
  lrstress: () => { S.settings.stress = !S.settings.stress; save(); renderOv(); },
  lrplay: () => { ACT.lrstop(); allSent(SES.cur.r).forEach(x => speak(x[0], { queue: true })); },
  lrpara: el => { ACT.lrstop(); SES.cur.r.paras[+el.dataset.i].forEach(x => speak(x[0], { queue: true })); },
  lrstop: () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); },
  osktoggle: () => { const el = $('#ans'); if (el) SES.st.val = el.value; SES.osk = !SES.osk; renderOv(); },
  osk: el => oskPress(el.dataset.k),
  savefree: () => {
    const v = translit(($('#ans').value || '').trim());
    if (words(v) < 2) { toast('Napíš aspoň pár slov 🙂'); return; }
    S.journal.push({ d: todayStr(), p: strip(SES.cur.prompt), text: v });
    addXP(Math.min(30, words(v) * 2)); save(); toast('Uložené do denníka ✓'); nextTask();
  },
  mt: el => {
    const st = SES.st, side = el.dataset.side, id = el.dataset.id;
    if (st.gone[id] || st.done) return;
    if (!st.sel || st.sel.side === side) { st.sel = { side, id }; renderOv(); return; }
    if (st.sel.id === id) {
      st.gone[id] = true; st.sel = null; SES.t++; SES.c++; addXP(1); tally(true); speak(ITEMS[id].ru);
      if (Object.keys(st.gone).length === SES.cur.pairs.length) { st.done = true; st.time = Math.round((Date.now() - st.t0) / 1000); addXP(st.miss === 0 ? 10 : 4); }
      renderOv();
    } else {
      st.miss++; SES.t++; tally(false); st.bad = [st.sel.side + st.sel.id, side + id]; st.sel = null; renderOv();
      setTimeout(() => { if (SES && SES.st === st) { st.bad = null; renderOv(); } }, 450);
    }
  },
  bp: el => { SES.st.picked.push(+el.dataset.i); renderOv(); },
  bt: el => { const i = +el.dataset.i; SES.st.picked = SES.st.picked.filter(x => x !== i); renderOv(); },
  bclear: () => { SES.st.picked = []; renderOv(); },
  bcheck: () => {
    const st = SES.st, t = SES.cur;
    const got = st.picked.map(i => st.pool.find(p => p.i === i).w).join(' ');
    st.ok = norm(got) === norm(t.answer); st.done = true; score(st.ok, t, 4);
    if (!st.ok) logError({ kind: 'build', prompt: t.sk }, got, t.answer);
    speak(t.answer); renderOv();
  },
  sv: el => {
    const st = SES.st, t = SES.cur, i = +el.dataset.i; if (st.done) return;
    st.done = true; st.pick = i; st.ok = i === t.si; score(st.ok, t, 2);
    if (!st.ok) logError({ kind: 'stress', prompt: t.word }, '', t.full);
    speak(t.full); renderOv();
    if (st.ok) setTimeout(() => { if (SES && SES.st === st) nextTask(); }, 900);
  },
  blk: el => {
    const k = el.dataset.k, sv = savedSes();
    if (sv && KIND_BLOCK[sv.kind] === k && k !== 'game') return resumeSes();
    if (k === 'review') {
      if (!Object.keys(S.cards).length) return toast('Opakovanie začne po prvej lekcii.');
      if (!dueCards().length) { markBlock('review'); toast('Dnes nič na opakovanie. Blok je splnený ✓'); return render(); }
      return startReview();
    }
    if (k === 'learn') { const nx = nextStep(); if (!nx) { toast('Všetko hotové! Pošli export Claudovi pre ďalší balík.'); TAB = 'progress'; return render(); } return startStep(nx); }
    if (k === 'write') return startWrite();
    if (k === 'game') { TAB = 'games'; render(); window.scrollTo(0, 0); }
  },
  lesson: el => { const l = LESSONS.find(x => x.id === el.dataset.id); if (l && (S.lessons[l.id] || l.week === 0 || isUnlocked(l.id))) startLesson(l); },
  test: el => { const w = +el.dataset.w; if (isUnlocked('test-' + w)) startTest(w); },
  game: el => { const g = GAMES.find(x => x.id === el.dataset.id); if (!g.ok()) return toast(g.need); startGame(g.id); },
  set: el => {
    const k = el.dataset.k; let v = el.dataset.v;
    if (el.type === 'checkbox') v = el.checked; else if (el.type === 'range' || el.tagName === 'SELECT') v = +el.value; else if (k === 'scale') v = +v;
    S.settings[k] = v; save(); applyTheme(); if (k !== 'rate') render();
  },
  testvoice: () => speak('Приве́т! Как дела́? Я говорю́ по-ру́сски.'),
  exportClaude: () => { EXPORT = claudeExport(); render(); },
  copyExport: () => copyText(EXPORT || claudeExport()),
  backup: () => download(`rustina-zaloha-${todayStr()}.json`, backupText()),
  copyBackup: () => copyText(backupText()),
  importFile: () => $('#impfile').click(),
  importPaste: () => { const v = $('#imptext').value.trim(); if (v) importText(v); },
  reset: () => { CONF = 'reset'; render(); },
  confNo: () => { CONF = null; PEND = null; render(); },
  confYes: () => {
    if (CONF === 'reset') { const keep = S.settings; S = DEF(); S.settings = keep; toast('Progres vymazaný.'); }
    if (CONF === 'import' && PEND) { S = Object.assign(DEF(), PEND); S.settings = Object.assign(DEF().settings, PEND.settings || {}); toast('Záloha obnovená ✓'); }
    CONF = null; PEND = null; save(); buildContent(); applyTheme(); render();
  },
  removePack: el => { delete S.packs[el.dataset.id]; save(); buildContent(); render(); toast('Balík odstránený.'); }
};
function startStep(s) { if (s.kind === 'lesson') startLesson(s.l); else startTest(s.week); }
function evalType(raw, gaveUp) {
  const t = SES.cur, st = SES.st; if (st.done) return;
  let r = gaveUp ? 'bad' : judge(raw, t.answers);
  if (r === 'mid' && t.num !== undefined && wrongNumber(raw, t)) r = 'bad';
  st.done = true; st.val = raw; st.res = r; const ok = r !== 'bad';
  score(ok, t, 4);
  if (!ok) { logError(t, raw || '(nevedel)', t.answers[0]); if (SES.requeue && !t.srs) requeue(t); }
  else if (r === 'mid') logError({ ...t, kind: (t.kind || t.type) + '/preklep' }, raw, t.answers[0]);
  if ((t.say || t.show) && S.settings.autoplay) speak(t.say || t.show);
  renderOv();
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = ACT[el.dataset.a]; if (f && !(el.type === 'checkbox' || el.tagName === 'SELECT' || el.type === 'range')) f(el, e);
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset && el.dataset.a === 'set') ACT.set(el);
  if (el.id === 'impfile' && el.files[0]) { const fr = new FileReader(); fr.onload = () => importText(String(fr.result)); fr.readAsText(el.files[0]); el.value = ''; }
});
document.addEventListener('input', e => {
  if (e.target.id === 'dictq') { DICTQ = e.target.value; const d = $('#dictlist'); if (d) d.innerHTML = dictList(); }
  if (e.target.dataset && e.target.dataset.note) {
    const id = e.target.dataset.note, v = e.target.value;
    if (v.trim()) S.notes[id] = v; else delete S.notes[id];
    clearTimeout(noteT); noteT = setTimeout(save, 400);
  }
});
document.addEventListener('keydown', e => {
  if (!SES || !SES.cur) return;
  const tag = e.target.tagName, inField = tag === 'INPUT' || tag === 'TEXTAREA';
  if (e.key === 'Escape') { ACT.ovclose(); return; }
  if (e.key === 'ArrowLeft' && !inField) { prevTask(); return; }
  if (e.key === 'Enter' && tag !== 'TEXTAREA') {
    e.preventDefault();
    if (SES.cur.type === 'type' && !SES.st.done) { ACT.check(); return; }
    const p = $('#ov [data-primary]'); if (p && !p.disabled) p.click(); return;
  }
  if (inField) return;
  if (e.key === ' ' && e.target.dataset && e.target.dataset.a === 'lrs') { e.preventDefault(); e.target.click(); return; }
  if (e.key === ' ') { const p = $('#ov [data-space]'); if (p) { e.preventDefault(); p.click(); } }
  if (/^[1-4]$/.test(e.key)) { const b = $(`#ov [data-key="${e.key}"]`); if (b && !b.disabled) b.click(); }
});

/* ═══════════ import / export ═══════════ */
async function copyText(txt) {
  try { await navigator.clipboard.writeText(txt); toast('Skopírované do schránky ✓'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Skopírované do schránky ✓'); } catch (_) { toast('Označ text a skopíruj ho ručne.'); }
    ta.remove();
  }
}
function download(name, txt) {
  const u = URL.createObjectURL(new Blob([txt], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 2000);
}
const backupText = () => JSON.stringify({ format: 'rustina-backup', v: 1, date: todayStr(), state: S });
function validatePack(o) {
  if (o.lessons === undefined && Array.isArray(o.readings)) o.lessons = [];
  if (!o.id || !Array.isArray(o.lessons)) return 'Balík nemá id alebo lessons.';
  const str = x => typeof x === 'string', pair = x => Array.isArray(x) && str(x[0]) && str(x[1]);
  if (o.readings !== undefined && !Array.isArray(o.readings)) return 'Čitáreň: readings musí byť zoznam.';
  for (const t of o.readings || []) {
    if (!t || !str(t.id) || !str(t.title) || !Array.isArray(t.items) || !t.items.every(pair) || !Array.isArray(t.paras) || !t.paras.length || !t.paras.every(p => Array.isArray(p) && p.every(pair))
      || !(t.q === undefined || (Array.isArray(t.q) && t.q.every(q => q && str(q.q) && Array.isArray(q.opts) && q.opts.every(str) && q.opts[q.a || 0] !== undefined)))) return `Text ${t && t.id || '?'}: zlý formát.`;
    if (o.lessons.some(l => l.id === t.id) || LESSONS.some(l => l.id === t.id)) return `Text ${t.id}: id už používa lekcia.`;
  }
  for (const l of o.lessons) {
    if (!l.id || typeof l.week !== 'number' || !l.title || !Array.isArray(l.items)) return `Lekcia ${l.id || '?'}: chýba id/week/title/items.`;
    if (l.items.some(i => !Array.isArray(i) || typeof i[0] !== 'string' || typeof i[1] !== 'string')) return `Lekcia ${l.id}: zlé položky.`;
  }
  return null;
}
function importText(txt) {
  let o; try { o = JSON.parse(txt); } catch (e) { toast('Toto nie je platný JSON.'); return; }
  if (o.format === 'rus-pack') {
    const err = validatePack(o); if (err) { toast(err); return; }
    S.packs[o.id] = o; save(); buildContent(); render();
    toast(`Balík „${o.title || o.id}“ pridaný: ${o.lessons.length} lekcií${o.readings && o.readings.length ? `, ${o.readings.length} textov` : ''} ✓`);
  } else if (o.format === 'rustina-backup' && o.state) { PEND = o.state; CONF = 'import'; render(); window.scrollTo(0, document.body.scrollHeight); }
  else toast('Neznámy formát súboru.');
}
function claudeExport() {
  const done = doneLessons(), nx = nextStep(), L = lvl();
  const last14 = { review: 0, learn: 0, write: 0, game: 0 }; let active14 = 0;
  const dt = new Date(); for (let i = 0; i < 14; i++) { const d = dayGet(todayStr(dt)); if (Object.keys(d.b).length) active14++; Object.keys(d.b).forEach(k => last14[k]++); dt.setDate(dt.getDate() - 1); }
  const weak = Object.values(ITEMS).map(it => ({ it, n: (S.miss[it.id] || 0) + ((S.cards[it.id + '|r'] || {}).lapses || 0) + ((S.cards[it.id + '|p'] || {}).lapses || 0) })).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 15);
  const errs = S.errors.slice(-40);
  const jr = S.journal.slice(-5);
  const out = [
    '### RUŠTINA A2 – EXPORT PRE CLAUDA',
    `Dátum: ${todayStr()} | začiatok: ${S.created} | aktívne dni spolu: ${Object.values(S.days).filter(d => Object.keys(d.b).length).length} | séria: ${streak()} (najdlhšia ${bestStreak()})`,
    `XP: ${S.xp} (úroveň ${L.n}) | úspešnosť 7 dní: ${acc(7) ?? '–'} % | 30 dní: ${acc(30) ?? '–'} %`,
    `Bloky za 14 dní: opakovanie ${last14.review}, nová látka ${last14.learn}, písanie ${last14.write}, hra ${last14.game} (aktívnych dní ${active14}/14)`,
    `Hotové lekcie (${done.length}): ${done.map(l => `${l.id} ${S.lessons[l.id].score ?? ''}%`).join(', ') || '—'}`,
    `Testy: ${Object.entries(S.tests).map(([w, t]) => `${/^p/.test(w) ? 'T' + w.slice(1) : 'starý T' + w} ${t.best}%${t.passed ? ' ✓' : ''}`).join(', ') || '—'}`,
    `Plán: ${PLAN.title || 'pôvodný'}, teraz týždeň ${currentWeek()}/${NW}`,
    `Prečítané dlhé texty: ${READS.filter(t => S.reads[t.id]).map(t => `${t.id} ${+S.reads[t.id].best}% (${+S.reads[t.id].n}×)`).join(', ') || '—'}`,
    `Ďalší krok: ${nx ? (nx.kind === 'test' ? 'test týždňa ' + nx.week : nx.id + ' ' + nx.l.title) : 'KONIEC OBSAHU – treba nový balík (týždeň ' + currentWeek() + ')'}`,
    `Slovná zásoba: zavedené ${learnedItems().length}, upevnené (interval ≥7 dní) ${solidCount()}, na opakovanie teraz ${dueCards().length}`,
    `Nainštalované balíky: ${Object.keys(S.packs).join(', ') || '—'} | spôsob písania: ${S.settings.input}`,
    '', '## Najproblémovejšie slová (počet chýb)',
    ...(weak.length ? weak.map(x => `- ${strip(x.it.ru)} = ${x.it.sk} (${x.n}×)`) : ['- zatiaľ žiadne']),
    '', '## Posledné chyby (zadanie → správne | moja odpoveď)',
    ...(errs.length ? errs.map(e => `- [${e.k}] ${e.p} → ${e.a} | ${e.g}`) : ['- zatiaľ žiadne']),
    '', '## Denník – prosím oprav a vysvetli chyby',
    ...(jr.length ? jr.map(j => `- (${j.d}) ${j.p}\n  ${j.text}`) : ['- zatiaľ prázdny']),
    '', 'Pokyn: Na základe toho priprav ďalší balík (formát rus-pack v1, pozri README.md) a do lekcií zapracuj moje slabé miesta.'
  ];
  return out.join('\n');
}

/* ═══════════ views ═══════════ */
function applyTheme() {
  const t = S.settings.theme, r = document.documentElement;
  if (t === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', t);
  r.style.fontSize = (16 * (S.settings.scale || 1)) + 'px';
}
function ring(d) {
  const ks = ['review', 'learn', 'write', 'game'], cs = ['--c-review', '--c-learn', '--c-write', '--c-game'];
  const R0 = 46, C = 2 * Math.PI * R0, seg = C / 4, gap = 6;
  return `<svg viewBox="0 0 112 112">${ks.map((k, i) => `<circle cx="56" cy="56" r="${R0}" fill="none" stroke="${d.b[k] ? `var(${cs[i]})` : 'var(--ring-empty)'}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${seg - gap - 8} ${C}" stroke-dashoffset="${-(seg * i + gap / 2 + 4)}"/>`).join('')}</svg>`;
}
function vHome() {
  const d = dayGet(), due = dueCards().length, nx = nextStep(), st = streak(), L = lvl();
  const hasCards = Object.keys(S.cards).length > 0, hasDone = doneLessons().length > 0;
  const doneN = ['review', 'learn', 'write', 'game'].filter(k => d.b[k]).length, sv = savedSes();
  const h = new Date().getHours(), greet = h < 11 ? 'До́брое у́тро!' : h < 18 ? 'До́брый день!' : 'До́брый ве́чер!';
  const w = currentWeek(), W = WEEKS.find(x => x.n === w) || { title: '' };
  const wl = LESSONS.filter(l => l.week === w), wDone = wl.filter(l => S.lessons[l.id]).length + (passed(w) ? 1 : 0);
  const blocks = [
    { k: 'review', ic: 'review', c: '--c-review', t: 'Opakovanie', s: due ? `${due} kartičiek čaká` : hasCards ? 'Na dnes nič, výborne' : 'Začne po 1. lekcii', m: '10–15 min', dis: !hasCards },
    { k: 'learn', ic: 'book', c: '--c-learn', t: 'Nová látka', s: nx ? (nx.kind === 'test' ? `Test týždňa ${nx.week}` : R(nx.l.title)) : 'Čaká na nový balík', m: '15–20 min', dis: !nx },
    { k: 'write', ic: 'pen', c: '--c-write', t: 'Písanie', s: hasDone ? 'Preklad · diktát · denník' : 'Odomkne sa po 1. lekcii', m: '10–15 min', dis: !hasDone },
    { k: 'game', ic: 'dice', c: '--c-game', t: 'Hra alebo čítanie', s: `${GAMES.filter(g => g.ok()).length} hier · ${READS.length} dlhých textov`, m: '5–15 min' }
  ];
  const tip = TIPS[(dayNum(todayStr())) % TIPS.length] || '';
  return `<div class="top"><div class="grow"><h1 class="ru">${R(greet)}</h1><div class="muted small">${new Date().toLocaleDateString('sk-SK', { weekday: 'long', day: 'numeric', month: 'long' })}</div></div>
    <span class="pill" title="Séria dní" style="color:var(--warn)">${ic('flame')}${st}</span><span class="pill" title="Úroveň">${ic('star')}${L.n}</span></div>
  ${sv ? `<div class="card resume"><div class="row"><span class="bi">${ic('play')}</span><div class="grow"><div class="small muted">Rozrobené · krok ${sv.n + 1} z ${sv.n + sv.q.length + 1}</div><b>${esc(sesLabel(sv))}</b></div></div>
    <div class="row" style="margin-top:12px"><button class="btn sm ghost" data-a="sesdrop">Zahodiť</button><button class="btn sm primary grow" data-a="sesresume">Pokračovať, kde som skončil</button></div></div>` : ''}
  ${!hasDone ? `<div class="card" style="margin-bottom:14px;background:var(--accent-soft);border-color:transparent"><h3>Vitaj! 👋</h3><p class="small" style="margin:0">Každý deň máš <b>4 krátke bloky</b>, ktoré si rozlož podľa seba (ráno, cez obed, večer). Na udržanie série stačia <b>2 bloky denne</b>. Začni blokom <b>Nová látka</b>.</p></div>` : ''}
  <div class="card today"><div class="ring">${ring(d)}<div class="lbl">${doneN}/4<small>blokov</small></div></div>
    <div><h3>Dnešný plán</h3><p class="muted small" style="margin:0 0 8px">${doneN >= 4 ? 'Plný deň, skvelá práca! 🎉' : doneN >= 2 ? 'Séria je na dnes zachránená ✓' : `Ešte ${2 - doneN} ${2 - doneN === 1 ? 'blok' : 'bloky'} na udržanie série.`}</p>
    <div class="small muted">Dnes +${d.xp} XP · do úrovne ${L.n + 1}: ${L.toNext} XP</div><div class="bar" style="margin-top:6px"><i style="width:${Math.round(L.pct * 100)}%"></i></div></div></div>
  <div class="blocks">${blocks.map(b => `<button class="blk ${b.dis ? 'dis' : ''}" style="--c:var(${b.c})" data-a="blk" data-k="${b.k}">
    <span class="bi">${ic(b.ic)}</span><b>${b.t}</b><span>${b.s}</span><span style="margin-top:auto">${b.m}</span>${d.b[b.k] ? `<span class="done">${ic('check')}</span>` : ''}</button>`).join('')}</div>
  <div class="card" style="margin-top:14px"><div class="row"><div class="grow"><div class="small muted">Týždeň ${w} / ${NW}</div><b>${esc(W.title)}</b></div><button class="btn sm" data-a="tab" data-t="plan">Plán</button></div>
    ${wl.length ? `<div class="bar" style="margin-top:10px"><i style="width:${Math.round(wDone / (wl.length + 1) * 100)}%"></i></div><div class="small muted" style="margin-top:6px">${wDone}/${wl.length + 1} krokov (lekcie + test)</div>` : `<p class="small muted" style="margin:8px 0 0">Obsah tohto týždňa ešte nemáš. Pošli Claudovi export (Progres → Export).</p>`}</div>
  ${READS.length ? readCard() : ''}
  ${voicesChecked && !canSpeak() ? `<div class="card" style="margin-top:14px;border-color:var(--warn)"><b>Ruský hlas nie je dostupný</b><p class="small muted" style="margin:4px 0 0">Výslovnosť a diktáty potrebujú ruský hlas. Návod nájdeš v časti <a href="#" data-a="tab" data-t="settings">Viac</a>.</p></div>` : ''}
  <div class="tip">${ic('bulb')}<div class="small">${R(tip)}</div></div>`;
}
function readCard() {
  const t = READS.find(x => !S.reads[x.id]), n = READS.filter(x => S.reads[x.id]).length;
  return `<div class="card" style="margin-top:14px"><div class="row"><div class="grow"><div class="small muted">Čitáreň · ${n}/${READS.length} prečítaných</div><b class="ru">${t ? R(t.title) : 'Všetko prečítané'}</b></div><button class="btn sm" data-a="tab" data-t="reads">Texty</button></div></div>`;
}
function vReads() {
  return `<div class="row"><button class="iconbtn" data-a="tab" data-t="home" aria-label="Späť">${ic('back')}</button><h1 class="grow">Čitáreň</h1></div>
  <p class="muted" style="margin-top:6px">Dlhšie texty od A2 po začiatok B1. Dva týždenne stačia: prvýkrát potichu, druhýkrát nahlas. Za prečítanie máš splnený blok Hra alebo čítanie.</p>
  <div class="stack" style="margin-top:16px">${READS.map(t => { const d = S.reads[t.id], w = readWords(t); return `<button class="card gamecard" style="--c:var(--c-learn)" data-a="read" data-id="${esc(t.id)}"><span class="bi">${ic(d ? 'check' : 'book')}</span><div class="grow"><b class="ru">${R(t.title)}</b><div class="small muted">${R(t.sk || '')}${t.focus ? ' · ' + R(t.focus) : ''}</div><div class="small muted">${esc(t.level || 'A2')} · ${w} slov · asi ${Math.max(2, Math.round(w / 60))} min${d ? ` · prečítané ${+d.n}×, najlepšie ${+d.best} %` : ''}</div></div></button>`; }).join('')}</div>`;
}
function lessonRow(l) {
  const done = !!S.lessons[l.id], un = l.week === 0 || isUnlocked(l.id), sv = savedSes(), half = sv && sv.kind === 'learn' && sv.meta.lessonId === l.id;
  return `<div class="lrow"><span class="st ${done ? 'ok' : ''}">${done ? ic('check') : l.week === 0 ? '★' : l.order}</span><div class="grow"><b>${R(l.title)}</b><div class="small muted">${R(l.goal || '')}</div></div>
    ${half ? `<button class="btn sm primary" data-a="lesson" data-id="${l.id}">Pokračovať</button>` : done ? `<button class="btn sm ghost" data-a="lesson" data-id="${l.id}">Zopakovať</button>` : un ? `<button class="btn sm primary" data-a="lesson" data-id="${l.id}">Začať</button>` : `<span class="muted">${ic('lock')}</span>`}</div>`;
}
function vPlan() {
  const cw = currentWeek(), bl = LESSONS.filter(l => l.week === 0);
  return `<h1>${esc(PLAN.title || `Plán na ${NW} týždňov`)}</h1><p class="muted" style="margin-top:6px">${R(PLAN.intro || 'Cieľ: komunikačné A2.')} Každý týždeň uzatvára test (postup od 75 %).</p>
  ${PLAN.habits ? `<details class="card" style="margin-top:14px" open><summary><b>Každodenné návyky</b></summary><ul class="list">${PLAN.habits.map(h => `<li>${ic('check')}<span>${R(h)}</span></li>`).join('')}</ul></details>` : ''}
  ${bl.length ? `<details class="card week" style="margin-top:16px"><summary><span class="wn" style="background:var(--warn-soft);color:var(--warn)">★</span><div class="grow"><b>Voliteľné lekcie</b><div class="small muted">pozdravy, rodina, práca, dni, mesiace · na zopakovanie, kedykoľvek</div></div><span class="small muted">${bl.filter(l => S.lessons[l.id]).length}/${bl.length}</span></summary>
    <div class="body">${bl.map(lessonRow).join('')}</div></details>` : ''}
  <div class="stack" style="margin-top:12px">${WEEKS.map(w => {
    const ls = LESSONS.filter(l => l.week === w.n), ok = passed(w.n);
    const dn = ls.filter(l => S.lessons[l.id]).length + (ok ? 1 : 0);
    const cls = ok ? 'done' : w.n === cw ? 'cur' : '';
    const rows = ls.map(lessonRow).join('');
    const tUn = isUnlocked('test-' + w.n), tr = testOf(w.n);
    const test = ls.length ? `<div class="lrow"><span class="st ${ok ? 'ok' : ''}">${ok ? ic('check') : 'T'}</span><div class="grow"><b>Test týždňa</b><div class="small muted">${tr ? 'Najlepšie: ' + tr.best + ' %' : '15 otázok · postup od 75 %'}</div></div>
      ${tUn ? `<button class="btn sm ${ok ? 'ghost' : 'primary'}" data-a="test" data-w="${w.n}">${ok ? 'Znova' : 'Spustiť'}</button>` : `<span class="muted">${ic('lock')}</span>`}</div>` : '';
    return `<details class="card week ${cls}" ${w.n === cw ? 'open' : ''}><summary><span class="wn">${w.n}</span><div class="grow"><b>${esc(w.title)}</b><div class="small muted">${R(w.topics || '')}</div></div>
      <span class="small muted">${ls.length ? `${dn}/${ls.length + 1}` : ic('lock')}</span></summary>
      <div class="body"><p class="small muted" style="margin:0 0 6px">Gramatika: ${R(w.grammar || '')}</p>${ls.length ? rows + test : `<div class="lrow"><span class="small muted">Obsah príde v balíku na mieru. Po dokončení predchádzajúceho týždňa pošli Claudovi export (Progres → Export pre Clauda).</span></div>`}</div></details>`;
  }).join('')}</div>`;
}
function bookLesson(l) {
  const done = !!S.lessons[l.id], its = lessonItems(l), note = S.notes[l.id] || '';
  return `<details class="card bk" id="bk-${l.id}"><summary><span class="st ${done ? 'ok' : ''}">${done ? ic('check') : (l.week === 0 ? '★' : l.order)}</span>
    <div class="grow"><b>${R(l.title)}</b><div class="small muted">${R(l.goal || '')}</div></div>${note ? `<span class="muted" title="Máš poznámky">${ic('note')}</span>` : ''}</summary>
   <div class="bkbody">
    <h3>Slovná zásoba <span class="muted small">(${its.length})</span></h3>
    <div class="tblwrap"><table class="voc">${its.map(it => `<tr><td style="width:44px"><button class="iconbtn sm" data-a="say" data-t="${esc(it.ru)}" aria-label="Prehrať">${ic('speak')}</button></td><td class="ru"><b>${R(it.ru)}</b></td><td>${R(it.sk)}${it.note ? `<div class="vnote">${R(it.note)}</div>` : ''}</td></tr>`).join('')}</table></div>
    ${l.text && l.text.lines ? `<h3>Text</h3><div class="bktext">${l.text.lines.map(x => `<p><span class="ru">${R(x[0])}</span> <button class="iconbtn sm" data-a="say" data-t="${esc(x[0])}" aria-label="Prehrať">${ic('speak')}</button><span class="tr">${R(x[1])}</span></p>`).join('')}</div>` : ''}
    ${l.grammar ? `<h3>Gramatika: ${R(l.grammar.title)}</h3><div class="gram ru"><div class="tblwrap">${S.settings.stress ? l.grammar.html : strip(l.grammar.html)}</div></div>` : ''}
    ${l.write && l.write.length ? `<h3>Modelové vety</h3><ul class="list">${l.write.map(w => `<li><div class="grow"><div class="small muted">${R(w[0])}</div><b class="ru">${R(w[1][0])}</b></div><button class="iconbtn sm" data-a="say" data-t="${esc(w[1][0])}">${ic('speak')}</button></li>`).join('')}</ul>` : ''}
    <h3>Moje poznámky</h3>
    <textarea class="notein" data-note="${l.id}" placeholder="Sem si píš vlastné poznámky, mnemotechniky, otázky…">${esc(note)}</textarea>
    <div class="row" style="margin-top:10px">${done || l.week === 0 || isUnlocked(l.id) ? `<button class="btn sm primary" data-a="lesson" data-id="${l.id}">${done ? 'Precvičiť znova' : 'Spustiť lekciu'}</button>` : `<span class="small muted">${ic('lock')} Lekcia sa v appke odomkne postupne, čítať ju môžeš už teraz.</span>`}</div>
   </div></details>`;
}
function vBook() {
  const groups = [...WEEKS.filter(w => LESSONS.some(l => l.week === w.n)).map(w => ({ id: 'w' + w.n, label: 'Týždeň ' + w.n, title: w.title, ls: LESSONS.filter(l => l.week === w.n) })),
    { id: 'bonus', label: 'Voliteľné', title: 'Základy na zopakovanie', ls: LESSONS.filter(l => l.week === 0) }].filter(g => g.ls.length);
  return `<div class="row"><h1 class="grow">Učebnica</h1><button class="btn sm" data-a="bookAll">Rozbaliť / zbaliť</button></div>
  <p class="muted" style="margin-top:6px">Celý kurz na jednom mieste: slovíčka s výslovnosťou, texty, gramatika a modelové vety. Ku každej lekcii si môžeš písať vlastné poznámky, ukladajú sa automaticky.</p>
  <div class="chips">${groups.map(g => `<a class="chip" href="#bk-${g.id}">${g.label}</a>`).join('')}<button class="chip" data-a="tab" data-t="reads">Dlhé texty</button><a class="chip" href="#bk-azbuka">Azbuka</a><a class="chip" href="#bk-ff">Falošní priatelia</a><a class="chip" href="#bk-tipy">Ako sa učiť</a></div>
  ${groups.map(g => `<section id="bk-${g.id}" class="bksec"><h2>${g.label} · ${esc(g.title)}</h2><div class="stack">${g.ls.map(bookLesson).join('')}</div></section>`).join('')}
  <section id="bk-azbuka" class="bksec"><h2>Príloha · Azbuka a výslovnosť</h2><div class="card"><div class="tblwrap"><table class="voc">${ALPHA.map(a => `<tr><td class="ru" style="font-size:1.3rem;white-space:nowrap"><b>${esc(a[0])}</b></td><td>${R(a[1])}</td><td class="ru">${R(a[2])}</td><td style="width:44px"><button class="iconbtn sm" data-a="say" data-t="${esc(a[2])}">${ic('speak')}</button></td></tr>`).join('')}</table></div>
   <p class="small muted" style="margin:10px 0 0"><b>Akanie:</b> nepriezvučné О → [a]. <b>Ikanie:</b> nepriezvučné Е, Я → [i]. <b>Г</b> v koncovkách -его/-ого sa číta [v]. Znelé spoluhlásky na konci slova sa vyslovujú neznelo (хлеб [chlep]), rovnako ako v slovenčine.</p></div></section>
  <section id="bk-ff" class="bksec"><h2>Príloha · Falošní priatelia</h2><div class="card"><div class="tblwrap"><table class="voc"><tr><th>po rusky</th><th>znamená</th><th>pozor</th></tr>${FF.filter(f => !f.same).map(f => `<tr><td class="ru"><b>${R(f.ru)}</b></td><td>${R(f.m)}</td><td class="small muted">nie „${R(f.trap)}“ · ${R(f.note)}</td></tr>`).join('')}</table></div></div></section>
  <section id="bk-tipy" class="bksec"><h2>Príloha · Ako sa učiť efektívne</h2><div class="card"><ul class="list">${TIPS.map(t => `<li>${ic('bulb')}<span>${R(t)}</span></li>`).join('')}</ul></div></section>`;
}
function vGames() {
  const d = dayGet();
  return `<h1>Hry</h1><p class="muted" style="margin-top:6px">Krátke hry na upevnenie. Jedna dohraná hra splní denný blok.${d.b.game ? ' <b style="color:var(--ok)">Dnes splnené ✓</b>' : ''}</p>
  <div class="stack" style="margin-top:16px">${GAMES.map(g => { const ok = g.ok(); return `<button class="card gamecard ${ok ? '' : 'dis'}" style="--c:${g.c};${ok ? '' : 'opacity:.55'}" data-a="game" data-id="${g.id}"><span class="bi">${ic(g.ic)}</span><div class="grow"><b>${g.t}</b><div class="small muted">${ok ? g.d : g.need}</div></div>${ok ? '' : ic('lock')}</button>`; }).join('')}
  <button class="card gamecard" style="--c:var(--c-learn)" data-a="tab" data-t="reads"><span class="bi">${ic('book')}</span><div class="grow"><b>Čitáreň</b><div class="small muted">${READS.length} dlhých textov s prekladom, otázkami a slovníčkom.</div></div></button></div>`;
}
function heat() {
  const cells = [], dt = new Date(); const dow = (dt.getDay() + 6) % 7;
  dt.setDate(dt.getDate() - (11 * 7 + dow));
  for (let i = 0; i < 84; i++) {
    const s = todayStr(dt), d = S.days[s], x = d ? d.xp : 0, fut = dt > new Date();
    cells.push(`<i class="${fut ? '' : x >= 120 ? 'l3' : x >= 40 ? 'l2' : x > 0 ? 'l1' : ''}" title="${s}: ${x} XP" ${fut ? 'style="opacity:.3"' : ''}></i>`);
    dt.setDate(dt.getDate() + 1);
  }
  return `<div class="heat">${cells.join('')}</div>`;
}
function dictList() {
  const q = norm(translit(DICTQ));
  const its = learnedItems().filter(i => !q || norm(i.ru).includes(q) || norm(i.sk).includes(norm(DICTQ)));
  return its.slice(0, 60).map(i => `<li><button class="iconbtn" data-a="say" data-t="${esc(i.ru)}">${ic('speak')}</button><div class="grow"><b class="ru">${R(i.ru)}</b><div class="small muted">${R(i.sk)}</div></div></li>`).join('') || '<li class="muted small">Nič sa nenašlo.</li>';
}
function vProgress() {
  const L = lvl(), learned = learnedItems().length;
  const weak = Object.values(ITEMS).map(it => ({ it, n: (S.miss[it.id] || 0) + ((S.cards[it.id + '|r'] || {}).lapses || 0) + ((S.cards[it.id + '|p'] || {}).lapses || 0) })).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 8);
  return `<h1>Progres</h1>
  <div class="tiles" style="margin-top:16px">
    <div class="tile"><b>${learned}</b><span>zavedených slov a fráz</span></div>
    <div class="tile"><b>${solidCount()}</b><span>upevnených (≥7 dní)</span></div>
    <div class="tile"><b>${acc(7) ?? '–'}${acc(7) === null ? '' : ' %'}</b><span>úspešnosť 7 dní</span></div>
    <div class="tile"><b>${streak()}</b><span>séria (najdlhšia ${bestStreak()})</span></div>
    <div class="tile"><b>${S.xp}</b><span>XP · úroveň ${L.n}</span></div>
    <div class="tile"><b>${doneLessons().length}/${LESSONS.length}</b><span>lekcií hotových</span></div>
  </div>
  <div class="card" style="margin-top:14px"><div class="row" style="margin-bottom:10px"><b class="grow">Aktivita · 12 týždňov</b><span class="small muted">menej → viac XP</span></div>${heat()}
   <div class="small muted" style="margin-top:10px">Cieľ A2 ≈ 1 000–1 300 slov a fráz: ${Math.min(100, Math.round(learned / 1100 * 100))} %</div><div class="bar" style="margin-top:6px"><i style="width:${Math.min(100, Math.round(learned / 1100 * 100))}%"></i></div></div>

  <h2>Odznaky</h2><div class="badges">${BADGES.map(([id, n]) => `<span class="badge ${S.badges[id] ? 'on' : ''}">${S.badges[id] ? '🏅 ' : ''}${n}</span>`).join('')}</div>

  <h2>Najproblémovejšie slová</h2><div class="card">${weak.length ? `<ul class="list">${weak.map(x => `<li><button class="iconbtn" data-a="say" data-t="${esc(x.it.ru)}">${ic('speak')}</button><div class="grow"><b class="ru">${R(x.it.ru)}</b><div class="small muted">${R(x.it.sk)}</div></div><span class="pill">${x.n}×</span></li>`).join('')}</ul>` : '<p class="muted small" style="margin:0">Zatiaľ žiadne chyby. Uvidíme 🙂</p>'}</div>

  <h2>Export pre Clauda</h2>
  <div class="card"><p class="small" style="margin-top:0">Takto napredujeme spolu: skopíruj súhrn, vlož ho do chatu s Claudom a dostaneš <b>nový balík lekcií</b> na mieru. Ten potom nižšie naimportuješ.</p>
   ${EXPORT ? `<pre class="exp">${esc(EXPORT)}</pre><div class="row"><button class="btn primary" data-a="copyExport">${ic('share')} Kopírovať</button><button class="btn" data-a="exportClaude">Obnoviť</button></div>` : `<button class="btn primary" data-a="exportClaude">${ic('share')} Vytvoriť export</button>`}</div>

  <h2>Import balíka alebo zálohy</h2>
  <div class="card stack"><button class="btn" data-a="importFile">Vybrať súbor (.json)</button><input type="file" id="impfile" accept=".json,application/json" hidden>
   <textarea id="imptext" placeholder="…alebo sem vlož JSON balíka od Clauda" style="min-height:90px;font-family:ui-monospace,monospace;font-size:12px"></textarea>
   <button class="btn primary" data-a="importPaste">Importovať vložený text</button>
   ${CONF === 'import' ? `<div class="confirm"><b>Obnoviť zálohu?</b><p class="small" style="margin:4px 0 8px">Aktuálny progres sa prepíše zálohou.</p><div class="row"><button class="btn sm" data-a="confNo">Zrušiť</button><button class="btn sm primary" data-a="confYes">Obnoviť</button></div></div>` : ''}
   ${Object.keys(S.packs).length ? `<ul class="list">${Object.values(S.packs).map(p => `<li><div class="grow"><b>${esc(p.title || p.id)}</b><div class="small muted">${p.lessons.length} lekcií · ${esc(p.id)}</div></div><button class="btn sm ghost" data-a="removePack" data-id="${esc(p.id)}">Odstrániť</button></li>`).join('')}</ul>` : ''}</div>

  <h2>Záloha</h2><div class="card"><p class="small" style="margin-top:0">Progres je uložený v tomto prehliadači. Raz za týždeň si stiahni zálohu, ktorou ho prenesieš aj na iné zariadenie.</p>
   <div class="row"><button class="btn" data-a="backup">Stiahnuť zálohu</button><button class="btn ghost" data-a="copyBackup">Kopírovať ako text</button></div></div>

  <h2>Slovník (${learned})</h2><div class="card"><input type="search" id="dictq" class="ru" placeholder="Hľadať po rusky alebo slovensky…" value="${esc(DICTQ)}" autocomplete="off"><ul class="list" id="dictlist" style="margin-top:8px">${dictList()}</ul></div>

  <h2>Denník (${S.journal.length})</h2><div class="card">${S.journal.length ? `<ul class="list">${S.journal.slice().reverse().map(j => `<li style="display:block"><div class="small muted">${j.d} · ${esc(j.p)}</div><div class="ru" style="margin-top:4px">${esc(j.text)}</div></li>`).join('')}</ul>` : '<p class="muted small" style="margin:0">Texty z voľného písania sa ukladajú sem.</p>'}</div>`;
}
function vSettings() {
  const s = S.settings;
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${String(s[k]) === String(v) ? 'on' : ''}" data-a="set" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  return `<h1>Nastavenia</h1>
  <div class="card" style="margin-top:16px">
   <div class="set"><b>Veľkosť písma a tlačidiel</b>${seg('scale', [[1, 'Normálna'], [1.12, 'Väčšia'], [1.25, 'Veľká'], [1.4, 'Najväčšia']])}<div class="small muted">Zväčší celú appku. Pomôže na telefóne. Prstami sa dá aj priblížiť.</div></div>
   <div class="set"><b>Téma</b>${seg('theme', [['auto', 'Systém'], ['light', 'Svetlá'], ['dark', 'Tmavá']])}</div>
   <div class="set"><b>Písanie po rusky</b>${seg('input', [['translit', 'Prepis'], ['osk', 'Klávesnica'], ['system', 'Systémová']])}
    <div class="small muted">${s.input === 'translit' ? 'Píšeš latinkou a appka to prevádza: <span class="ru">privet → привет, ja/ya → я, ju → ю, jo → ё, zh/ž → ж, ch/č → ч, sh/š → ш, shch/šč → щ, c → ц, y → ы, h/x → х, \' → ь, # → ъ, ä/é → э</span>. Na mobile sa slovo prevedie po medzere a pod políčkom vidíš náhľad.'
      : s.input === 'osk' ? 'Ruská klávesnica sa zobrazí priamo v appke a systémová sa skryje. Pomalšie, ale naučíš sa rozloženie ЙЦУКЕН.'
      : 'Používaš ruskú klávesnicu operačného systému (Windows: Nastavenia → Čas a jazyk → Jazyk → pridať ruštinu; telefón: v nastaveniach klávesnice pridaj ruštinu).'} Tlačidlo „Klávesnica“ je v cvičeniach vždy poruke.</div></div>
   <div class="set"><div class="row"><b class="grow">Rýchlosť reči</b><span class="small muted">${s.rate.toFixed(2)}×</span></div><input type="range" min="0.5" max="1.2" step="0.05" value="${s.rate}" data-a="set" data-k="rate">
    <div class="row"><button class="btn sm" data-a="testvoice">${ic('speak')} Vyskúšať hlas</button><span class="small muted">${canSpeak() ? 'Hlas: ' + esc(VOICE.name) : voicesChecked ? '⚠ ruský hlas nenájdený' : 'hľadám hlas…'}</span></div>
    ${voicesChecked && !canSpeak() ? `<div class="small muted">Pridaj si ruský hlas: <b>Windows</b> Nastavenia → Čas a jazyk → Reč → Pridať hlasy → Ruština · <b>Android</b> Nastavenia → Prevod textu na reč → Google → nainštalovať ruštinu · <b>iPhone</b> Nastavenia → Prístupnosť → Hovorený obsah → Hlasy → Ruština · <b>Chrome</b> na počítači má ruský hlas spravidla vstavaný. Potom appku obnov.</div>` : ''}</div>
   <div class="set"><label class="switch"><span><b>Automaticky prehrávať</b><div class="small muted">Prehrá nové slová a odpovede. Pomáha počúvaniu.</div></span><input type="checkbox" data-a="set" data-k="autoplay" ${s.autoplay ? 'checked' : ''}></label></div>
   <div class="set"><label class="switch"><span><b>Zobrazovať prízvuk</b><div class="small muted">Napr. приве́т. V bežných textoch Rusi prízvuk nepíšu.</div></span><input type="checkbox" data-a="set" data-k="stress" ${s.stress ? 'checked' : ''}></label></div>
   <div class="set"><b>Max. kartičiek v jednom opakovaní</b><select data-a="set" data-k="reviewCap">${[30, 60, 100, 150, 250].map(n => `<option value="${n}" ${s.reviewCap === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
  </div>
  <h2>Inštalácia do telefónu</h2><div class="card small"><p><b>iPhone:</b> otvor appku v Safari → Zdieľať → „Pridať na plochu“.</p><p><b>Android:</b> v Chrome → menu ⋮ → „Inštalovať aplikáciu“.</p><p class="muted" style="margin:0">Funguje to, keď je appka na webe (https). Lokálny súbor otvorený z disku sa inštalovať nedá. Pozri README.md.</p></div>
  <h2>Údaje</h2><div class="card"><button class="btn" style="color:var(--bad)" data-a="reset">Vymazať celý progres</button>
   ${CONF === 'reset' ? `<div class="confirm"><b>Naozaj vymazať všetko?</b><p class="small" style="margin:4px 0 8px">Lekcie, kartičky, XP aj denník. Toto sa nedá vrátiť (ak nemáš zálohu).</p><div class="row"><button class="btn sm" data-a="confNo">Zrušiť</button><button class="btn sm primary" style="background:var(--bad)" data-a="confYes">Vymazať</button></div></div>` : ''}</div>
  <p class="small muted" style="margin-top:20px;text-align:center">Ruština A2 · v4 · metódy: rozložené opakovanie (SM-2), aktívne vybavovanie, frázy, zrozumiteľné čítanie, striedanie tém</p>`;
}
const TABS = [['home', 'home', 'Dnes'], ['plan', 'map', 'Plán'], ['book', 'book', 'Učebnica'], ['progress', 'chart', 'Progres'], ['settings', 'sliders', 'Viac']];
function render() {
  $('#tabs').innerHTML = TABS.map(([k, i, l]) => `<button class="${TAB === k ? 'on' : ''}" data-a="tab" data-t="${k}">${ic(i)}${l}</button>`).join('');
  const v = { home: vHome, plan: vPlan, book: vBook, games: vGames, reads: vReads, progress: vProgress, settings: vSettings }[TAB];
  $('#view').innerHTML = v();
}

/* ═══════════ init ═══════════ */
buildContent(); applyTheme(); checkBadges(); render();
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !SES) render(); });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
window.__app = { ses: () => SES, S: () => S, ITEMS: () => ITEMS, translit, judge, schedule, claudeExport };
})();
