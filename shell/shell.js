import { Card, clean, hasBody, PURPOSE_KEYS, MAX_LINK } from './codec.js';
import * as OMK from './omikuji.js';
import * as SND from './sound.js';

const $ = (id) => document.getElementById(id);
function put(node, s) { node.textContent = s; }
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) put(e, text); return e; };
const SAFE_FILE = /^[a-z0-9_-]+\.(svg|webp|png|jpg)$/;
const SAFE_ID = /^[a-z0-9-]{3,40}$/;
const SAFE_NAME = /^[a-z0-9]{1,16}$/;
const GIMMICKS = { butai: () => import('../gim/butai.js') };
const pct = (v, n) => Array.isArray(v) && v.length === n && v.every((x) => Number.isFinite(x) && x >= -100 && x <= 200);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TEST = /[?&]t=1(&|$)/.test(location.search);
const LINE_UA = /Line\//i.test(navigator.userAgent);
const WD = ['日', '月', '火', '水', '木', '金', '土'];
const state = { card: null, raw: '', sample: true, mine: false, revealed: false, gimDone: false, omk: null, slipTaken: false, design: null, set: null, edKeep: false, edKind: 'g', lastCard: null, soundHinted: false };
let gim = null, tt = 0, boxes = {};

function toast(msg) { const t = $('toast'); put(t, msg); t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400); }
const ext = (a) => { a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
async function getJSON(name) { const r = await fetch(name, { credentials: 'same-origin' }); if (!r.ok) throw new Error('読めない: ' + name); return r.json(); }

const words = [];
const C2D = CanvasRenderingContext2D.prototype, egaku = C2D.drawImage;
C2D.drawImage = function (im, ...a) { if ((im.naturalWidth ?? im.width) !== 0) egaku.call(this, im, ...a); };
const DEC = HTMLImageElement.prototype.decode;
function yomi(img, n = 3) {
  img.onerror = () => { if (n-- > 0) setTimeout(() => { img.src = img.getAttribute('src'); }, 600); };
  img.decode = () => DEC.call(img).catch((e) => { if (img.naturalWidth || n < 1) throw e; return new Promise((r) => { setTimeout(r, 650); }).then(() => img.decode()); });
}
function buildStage(d) {
  const stage = $('stage'), U = 1080, layers = {};
  for (const L of d.layers) {
    if (!SAFE_FILE.test(L.src) || !SAFE_NAME.test(L.n) || Object.prototype.hasOwnProperty.call(layers, L.n)) throw new Error('層の指定がおかしい');
    const w = el('div', 'layer' + (L.win ? ' win' : '') + (L.px ? ' px' : '')), img = el('img');
    yomi(img); w.dataset.n = L.n; img.src = L.src; img.alt = ''; img.decoding = 'async'; img.draggable = false;
    if (Array.isArray(L.box) && L.box.length === 4 && L.box.every(Number.isFinite)) {
      const [x, y, bw, bh] = L.box; w.style.left = (x / U * 100) + '%'; w.style.top = (y / U * 100) + '%'; w.style.width = (bw / U * 100) + '%'; w.style.height = (bh / U * 100) + '%';
      boxes[L.n] = [x / U * 100, y / U * 100, bw / U * 100, bh / U * 100];
    } else { w.classList.add('full'); boxes[L.n] = [0, 0, 100, 100]; }
    const kae = L.alt && typeof L.alt === 'object', naka = L.win && kae ? el('div', 'naka') : null, t = L.win ? naka || img : w;
    if (pct(L.org, 2)) t.style.transformOrigin = L.org[0] + '% ' + L.org[1] + '%';
    if (L.win && Array.isArray(L.poly) && L.poly.length >= 3 && L.poly.length <= 12 && L.poly.every((q) => pct(q, 2))) w.style.clipPath = 'polygon(' + L.poly.map((q) => q[0] + '% ' + q[1] + '%').join(',') + ')';
    (naka || w).appendChild(img); if (naka) w.appendChild(naka);
    stage.insertBefore(w, $('hint')); layers[L.n] = t;
    if (kae) {
      const alts = {};
      for (const p of Object.keys(L.alt)) if (state.set.purposes.includes(p) && SAFE_FILE.test(L.alt[p])) { const a = el('img', 'alt'); a.alt = ''; a.hidden = true; a.draggable = false; (naka || w).appendChild(a); alts[p] = [a, L.alt[p]]; }
      words.push([img, alts]);
    }
  }
  return layers;
}
function setWord(p) {
  for (const [base, alts] of words) {
    const a = Object.prototype.hasOwnProperty.call(alts, p) ? alts[p] : null;
    for (const k of Object.keys(alts)) alts[k][0].hidden = true;
    if (a) { if (!a[0].getAttribute('src')) a[0].src = a[1]; a[0].hidden = false; }
    base.hidden = !!a;
  }
}
const BUBBLE_DIRS = ['ur', 'ul', 'dr', 'dl', 'r', 'l'];
function placeSlip(d) {
  const s = $('omkSlip'), o = d.omikuji || {};
  if (pct(o.anchor, 2)) { s.style.left = o.anchor[0] + '%'; s.style.top = o.anchor[1] + '%'; }
  if (pct(o.size, 2)) { s.style.width = o.size[0] + '%'; s.style.height = o.size[1] + '%'; }
  if (Number.isFinite(o.rot) && Math.abs(o.rot) <= 90) s.style.transform = 'translate(-50%,-50%) rotate(' + o.rot + 'deg)';
  s.classList.toggle('own', o.kata === 'e');
  if (pct(o.anchor, 2)) {
    const d = BUBBLE_DIRS.includes(o.bubble) ? o.bubble : 'ur', [ax, ay] = o.anchor, [sw, sh] = pct(o.size, 2) ? o.size : [20, 5], b = $('omkBubble');
    b.dataset.dir = d;
    b.style.left = (d === 'r' ? ax + sw / 2 : d === 'l' ? ax - sw / 2 : ax) + '%';
    b.style.top = (d[0] === 'u' ? ay - sh / 2 : d[0] === 'd' ? ay + sh / 2 : ay) + '%';
  }
}

function dateText(c) {
  if (!c.d) return '';
  const [y, m, d] = c.d.split('-').map(Number), w = WD[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  let s = m + '月' + d + '日（' + w + '）';
  if (c.s) s += '\n' + c.s + (c.e ? ' 〜 ' + c.e : ' 〜');
  return s;
}
function daysUntil(ds) { const [y, m, d] = ds.split('-').map(Number), now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), t1 = new Date(y, m - 1, d); return Math.round((t1 - t0) / 86400000); }
function row(dt, dd, cls) { const r = el('div', 'row' + (cls ? ' ' + cls : '')); r.appendChild(el('dt', null, dt)); const d = el('dd'); if (typeof dd === 'string') put(d, dd); else d.appendChild(dd); r.appendChild(d); return r; }
const titleOf = (c) => c.t || (state.set.defaults[c.p] || {}).t || '';
function gcalUrl(c) {
  const d = c.d.replace(/-/g, ''), p2 = (n) => String(n).padStart(2, '0'); let dates;
  if (c.s) dates = d + 'T' + c.s.replace(':', '') + '00/' + d + 'T' + (c.e || c.s).replace(':', '') + '00';
  else { const [y, m, dd] = c.d.split('-').map(Number), n = new Date(Date.UTC(y, m - 1, dd + 1)); dates = d + '/' + n.getUTCFullYear() + p2(n.getUTCMonth() + 1) + p2(n.getUTCDate()); }
  const q = (k, v) => k + '=' + encodeURIComponent(v);
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&' + q('text', titleOf(c)) + '&dates=' + dates + '&' + q('location', [c.vn, c.va].filter(Boolean).join(' ')) + '&' + q('details', c.m || '');
}
function icsText(c) {
  const esc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'), p2 = (n) => String(n).padStart(2, '0');
  const d = c.d.replace(/-/g, ''), now = new Date(), stamp = now.getUTCFullYear() + p2(now.getUTCMonth() + 1) + p2(now.getUTCDate()) + 'T' + p2(now.getUTCHours()) + p2(now.getUTCMinutes()) + p2(now.getUTCSeconds()) + 'Z';
  let start, end;
  if (c.s) { start = 'DTSTART:' + d + 'T' + c.s.replace(':', '') + '00'; end = 'DTEND:' + d + 'T' + (c.e || c.s).replace(':', '') + '00'; }
  else { const [y, m, dd] = c.d.split('-').map(Number), n = new Date(Date.UTC(y, m - 1, dd + 1)); start = 'DTSTART;VALUE=DATE:' + d; end = 'DTEND;VALUE=DATE:' + n.getUTCFullYear() + p2(n.getUTCMonth() + 1) + p2(n.getUTCDate()); }
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//fc-cards//JA', 'BEGIN:VEVENT', 'UID:' + stamp + '-' + Math.random().toString(36).slice(2) + '@fc-cards', 'DTSTAMP:' + stamp, start, end,
    'SUMMARY:' + esc(titleOf(c)), 'LOCATION:' + esc([c.vn, c.va].filter(Boolean).join(' ')), 'DESCRIPTION:' + esc(c.m), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
function renderCard(c, sample) {
  state.card = c; state.sample = sample; setWord(c.p);
  const greet = c.p === 'g' || c.p === 'c', title = titleOf(c), len = Array.from(title).length, card = $('card');
  put($('ttl'), title); $('ttl').className = 'ttl' + (len > 22 ? ' l3' : len > 14 ? ' l2' : '');
  card.classList.toggle('greet', greet);
  document.title = sample ? state.design.pageTitle : title + ' ─ ' + state.set.name + 'のカード';
  $('sampleTag').hidden = !sample;
  const rows = $('rows'), acts = $('acts'); rows.textContent = ''; acts.textContent = '';
  if (greet) {
    if (c.to) rows.appendChild(row('TO', c.to + ' へ', 'to'));
    rows.appendChild(row('ひとこと', c.m || (state.set.defaults[c.p] || {}).m || '', 'msg'));
    if (c.f) rows.appendChild(row('FROM', c.f + ' より', 'from'));
    $('count').hidden = true;
  } else {
    if (c.to) rows.appendChild(row('TO', c.to + ' へ'));
    if (c.d) rows.appendChild(row('日時', dateText(c)));
    if (c.vn || c.va) { const dd = el('div'); if (c.vn) dd.appendChild(document.createTextNode(c.vn)); if (c.va) dd.appendChild(el('small', null, c.va)); rows.appendChild(row('会場', dd)); }
    if (c.dc) rows.appendChild(row(state.set.labels.dc, c.dc));
    if (c.c) rows.appendChild(row('連絡先', c.c));
    if (c.m) rows.appendChild(row('ひとこと', c.m, 'msg'));
    if (c.f) rows.appendChild(row('FROM', c.f));
    const cnt = $('count');
    if (c.d) { const n = daysUntil(c.d); cnt.hidden = false; put(cnt, n > 1 ? 'あと ' + n + ' 日' : n === 1 ? 'いよいよ、あした！' : n === 0 ? '今日が、その日！' : 'ありがとう、楽しかったね'); } else cnt.hidden = true;
    if (c.vn || c.va) { const a = ext(el('a', null, '地図を開く')); a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([c.vn, c.va].filter(Boolean).join(' ')); acts.appendChild(a); }
    if (c.d) {
      const g = ext(el('a', null, 'Googleカレンダーに入れる')); g.href = gcalUrl(c); acts.appendChild(g);
      const b = el('button', null, 'iPhoneのカレンダーに入れる'); b.type = 'button';
      b.addEventListener('click', () => { SND.play('tap'); const u = URL.createObjectURL(new Blob([icsText(c)], { type: 'text/calendar;charset=utf-8' })), a = document.createElement('a'); a.href = u; a.download = 'shinnenkai.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('カレンダーのファイルを書き出しました'); });
      acts.appendChild(b);
      acts.appendChild(el('p', 'hint2', 'Android・パソコン：上のボタンで、予定の入った画面が開きます。\niPhone：下のボタンのあと、「カレンダーに追加」を押します。' + (LINE_UA ? '\nLINEの中では保存できないことがあります。その時は、下の「ブラウザで開きなおす」から。' : '')));
    }
    if (c.rp) {
      const rep = el('div', 'reply'), when = c.d ? dateText(c).split('\n')[0] : '', ra = el('div', 'ra');
      rep.appendChild(el('p', null, 'ご出欠のお返事'));
      [['参加する', title + '\n参加します！' + (when ? '（' + when + '）' : '')], ['欠席する', title + '\nごめんなさい、今回は欠席します。']].forEach(([label, msg]) => { const a = ext(el('a', null, label)); a.href = 'https://line.me/R/share?text=' + encodeURIComponent(msg); ra.appendChild(a); });
      rep.appendChild(ra); rep.appendChild(el('p', 'hint2', 'LINEの画面で、返事を送る相手（このカードをくれたトーク）を選んで送ってね。'));
      acts.appendChild(rep);
    }
  }
  $('btnMake').hidden = state.mine; $('btnEdit').hidden = sample || !state.mine; $('btnBlank').hidden = sample;
  put($('btnMake'), sample ? 'このカードで書く' : '自分もこの絵で送る（中身をコピー）');
  if (!greet || state.revealed) reveal(false);
}
function reveal(anim) {
  const card = $('card'); if (!card.hidden) return;
  if (state.gimDone) loadKami(); else setTimeout(loadKami, 60);
  const stage = $('stage'), y0 = stage.getBoundingClientRect().top;
  state.revealed = true; card.hidden = false; $('btnRead').hidden = true; document.documentElement.dataset.yomu = '1';
  const dy = y0 - stage.getBoundingClientRect().top;
  if (!REDUCED && Math.abs(dy) > 2) stage.animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)' });
  if (anim && !REDUCED) { card.classList.remove('show'); void card.offsetWidth; card.classList.add('show'); }
}
function loadFromHash() {
  const c = Card.fromHash(location.hash), raw = c ? Card.rawFromHash(location.hash) : '';
  const allowed = state.set.purposes.concat(['r']);
  const ok = !!c && allowed.includes(c.p);
  state.raw = ok ? raw : ''; state.mine = ok && mineKey() === OMK.keyOf(raw);
  renderCard(ok ? c : sampleCard('g'), !ok); linkList();
  state.omk = omkKey() ? OMK.recall(omkKey()) : null;
  showBadge();
}
const MINE_KEY = 'cards-mine-v1';
const mineKey = () => { try { return sessionStorage.getItem(MINE_KEY); } catch (e) { return null; } };
const linkList = () => { $('toList').href = '../index.html' + (state.raw ? '#c=' + state.raw : ''); };
const omkKey = () => (state.raw ? OMK.keyOf(state.raw + '|' + state.design.id) : '');
function sampleCard(p) {
  const ex = Object.assign({ p }, state.set.examples[p] || {});
  if (ex.d === 'next-jan-3') { const now = new Date(); let y = now.getFullYear(); if (now > new Date(y, 0, 3, 23, 59)) y += 1; ex.d = y + '-01-03'; }
  return clean(ex);
}

function afterGimmick() {
  state.gimDone = true; $('hint').hidden = true;
  reveal(true);
  const s = $('omkSlip');
  loadKami();
  $('nextBox').hidden = others().length === 0;
  if (!state.slipTaken) { s.hidden = false; $('omkBubble').hidden = false; if (!REDUCED && !s.classList.contains('own')) s.animate([{ opacity: 0, transform: 'translate(-50%,-90%) rotate(-30deg)' }, { opacity: 1, transform: s.style.transform || 'translate(-50%,-50%) rotate(-10deg)' }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' }); }
}
function showBadge() {
  const r = state.omk; $('omkBadge').hidden = !r;
  if (r) put($('omkBadgeL'), OMK.LEVELS[r.level]);
}
function openOmikuji() {
  SND.unlock();
  const key = omkKey();
  const W = omkWords();
  let res = key ? OMK.recall(key) : null; const again = !!res;
  if (!res) { res = OMK.draw(W); if (key) OMK.remember(key, res); }
  state.omk = res; state.slipTaken = true;
  const level = OMK.LEVELS[res.level], list = W[level] || [''], word = list[res.word % list.length];
  put($('omkL'), level); put($('omkW'), word);
  dressOmikuji();
  const tv = state.design.trivia || [], t = tv.length ? tv[res.word % tv.length] : null;
  $('omkT').hidden = !t;
  if (t) { put($('omkTa'), t.a); put($('omkTs'), (t.src || '') + (t.checked ? '' : '（試作の文・出典の確認前）')); }
  put($('omkN'), state.sample ? '見本なので、何度でも引けます（ためし引き）。' : again ? 'この絵のおみくじは、もう引いたよ。結果は前と同じです。' : 'おみくじは、1つの絵で1回。ほかの絵では、また引けます。');
  $('omkSlip').hidden = true; $('omkBubble').hidden = true;
  $('omkBack').hidden = false; $('omk').hidden = false;
  const os = (state.design.omikuji || {}).snd;
  SND.play('paper'); setTimeout(() => SND.play(SND.NAMES.includes(os) ? os : 'chime'), 260);
  if (!REDUCED) $('omk').animate([{ transform: 'translate(-50%,-50%) scale(.3,.06)', opacity: 0.4 }, { transform: 'translate(-50%,-50%) scale(1,.06)', opacity: 1, offset: 0.35 }, { transform: 'translate(-50%,-50%) scale(1,1)', opacity: 1 }], { duration: 560, easing: 'ease-out' });
  $('omkX').focus({ preventScroll: true });
  showBadge();
}
function omkWords() {
  const w = (state.design.omikuji || {}).words;
  const ok = w && typeof w === 'object' && OMK.LEVELS.every((l) => Array.isArray(w[l]) && w[l].length > 0 && w[l].every((x) => typeof x === 'string' && x.length > 0 && x.length <= 40));
  return ok ? w : state.set.omikuji.words;
}
const HEX = /^#[0-9a-f]{6}([0-9a-f]{2})?$/i;
let kamiImg = null;
function loadKami() {
  const o = state.design.omikuji || {};
  if (kamiImg || !SAFE_FILE.test(o.kami || '')) return;
  kamiImg = new Image();
  kamiImg.onload = () => {
    const box = $('omk');
    for (const b of [box, $('card')]) {
      b.style.borderImageSource = 'url("' + o.kami + '")';
      if (HEX.test(o.bg || '')) b.style.backgroundColor = o.bg;
      if (HEX.test(o.ink || '')) { b.style.color = o.ink; b.style.setProperty('--ink', o.ink); b.style.setProperty('--sub', o.ink); }
    }
    $('card').classList.add('kami');
    if (HEX.test(o.inkL || '')) $('omkL').style.color = o.inkL;
    if (HEX.test(o.tbox || '')) $('omkT').style.background = o.tbox;
    box.classList.add('kami');
  };
  kamiImg.src = o.kami;
}
function dressOmikuji() {
  const o = state.design.omikuji || {};
  loadKami();
  put($('omkH'), typeof o.dai === 'string' && o.dai.length > 0 && o.dai.length <= 14 ? o.dai : 'おみくじ');
}
function closeOmikuji() { $('omk').hidden = true; $('omkBack').hidden = true; SND.play('tap'); }

const SEEN_KEY = 'cards-seen-v1', FIRST_KEY = 'cards-first-v1';
const seen = () => { try { const a = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); return Array.isArray(a) ? a.filter((x) => SAFE_ID.test(x)).slice(-200) : []; } catch (e) { return []; } };
const allIds = () => (Array.isArray(state.set.ids) ? state.set.ids.filter((x) => typeof x === 'string' && SAFE_ID.test(x)) : []);
const others = () => allIds().filter((x) => x !== state.design.id);
const part = (id) => [id.split('-')[0].replace(/[0-9]+$/, ''), id.split('-').pop()];
function markSeen() {
  const a = seen().filter((x) => x !== state.design.id); a.push(state.design.id);
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(a)); } catch (e) { /* 残せない画面では、毎回ぜんぶから引く */ }
  const n = new Set(a.filter((x) => allIds().includes(x))).size, all = allIds().length;
  put($('nextNote'), n >= all ? 'ぜんぶの絵を見ました。ありがとう！' : '同じことばが、ちがう絵で届きます（' + n + '／' + all + '）');
}
function pickNext() {
  const done = new Set(seen()), [z, h] = part(state.design.id); let pool = others().filter((x) => !done.has(x));
  if (!pool.length) pool = others();
  const far = pool.filter((x) => { const [z2, h2] = part(x); return z2 !== z && h2 !== h; });
  if (far.length) pool = far;
  return pool[Math.floor(Math.random() * pool.length)];
}
function goTo(id) {
  if (!id || state.leaving) return; state.leaving = true;
  SND.unlock(); SND.play('paper'); document.documentElement.dataset.saru = '1';
  const u = '../' + id + '/index.html' + (TEST ? '?t=1' : '') + (state.raw ? '#c=' + state.raw : '');
  setTimeout(() => { location.href = u; }, REDUCED ? 0 : 320);
}
function setupNext() {
  let first = null;
  try { first = JSON.parse(sessionStorage.getItem(FIRST_KEY) || 'null'); } catch (e) { /* 覚えられない画面 */ }
  if (!first || first.raw !== state.raw || !SAFE_ID.test(first.id || '')) { first = { raw: state.raw, id: state.design.id }; try { sessionStorage.setItem(FIRST_KEY, JSON.stringify(first)); } catch (e) { /* 同上 */ } }
  $('btnNext').addEventListener('click', () => goTo(pickNext()));
  $('btnFirst').hidden = first.id === state.design.id || !allIds().includes(first.id);
  $('btnFirst').addEventListener('click', () => goTo(first.id));
  addEventListener('pageshow', () => { state.leaving = false; delete document.documentElement.dataset.saru; });
  markSeen();
}

const TE_WORD = { hiku: 'ひいて', mawasu: 'まわして', furu: 'ふって', fuku: 'こすって', nuru: 'なでて', sagasu: 'さわって', waza: 'さわって' };
let fudaT = 0, yubiNow = null;
function fuda(a) {
  const f = $('fuda'), st = $('stage'); clearTimeout(fudaT);
  if (!a || typeof a.ji !== 'string') { f.hidden = true; return; }
  const n = (v, lo, hi, d) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
  put($('fudaJ'), a.ji.slice(0, 14)); put($('fudaS'), typeof a.s === 'string' ? a.s.slice(0, 40) : ''); $('fudaS').hidden = !a.s; f.hidden = false;
  const w = f.offsetWidth / 2 / st.clientWidth * 100 + 1.5, h = f.offsetHeight / st.clientHeight * 100 + 1.5;
  f.style.left = n(a.x, w, 100 - w, 50) + '%'; f.style.top = n(a.y, h, 99, 50) + '%';
  if (!REDUCED) f.animate([{ opacity: 0, transform: 'translate(-50%,-84%) scale(.86)' }, { opacity: 1, transform: 'translate(-50%,-100%)' }], { duration: 260, easing: 'cubic-bezier(.3,1.4,.5,1)' });
  fudaT = setTimeout(() => { f.hidden = true; if (yubiNow) yubi(yubiNow); }, n(a.d, 400, 9000, 4200));
  if (yubiNow) yubi(yubiNow);
}
function pageIro(list, n) {
  const c = Array.isArray(list) ? list[Math.min(n, list.length - 1)] : null;
  if (!Array.isArray(c) || c.length !== 4 || !c.every((v) => /^#[0-9a-f]{6}$/.test(v))) return;
  ['--bg1', '--bg2', '--ji', '--jiu'].forEach((k, i) => document.documentElement.style.setProperty(k, c[i]));
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = c[0];
}
let yubiAn = null;
function yubi(t) {
  const y = $('yubi'), b = $('yubiW'), f = $('fuda'), st = $('stage'); yubiNow = t; if (yubiAn) { yubiAn.cancel(); yubiAn = null; }
  if (!t) { y.hidden = true; return; }
  const ok = (v, d) => (pct(v, 2) ? v : d), at = ok(t.at, [50, 55]), P = [];
  if (Array.isArray(t.yubi) && t.yubi.length > 1 && t.yubi.length < 40 && t.yubi.every((q) => pct(q, 2))) P.push(...t.yubi);
  else if (t.t === 'sagasu' && Array.isArray(t.mono)) t.mono.slice(0, 4).forEach((m) => { const q = [m && m.x, m && m.y]; if (pct(q, 2)) P.push(q, q); });
  else if (t.t === 'hiku') { const v = ok(t.v, [0, -1]), m = Math.hypot(v[0], v[1]) || 1, len = Math.min(45, Number.isFinite(t.len) ? t.len : 40) * 0.8; P.push(at, [at[0] + v[0] / m * len, at[1] + v[1] / m * len]); }
  else if (t.t === 'mawasu') { const c = ok(t.c, [50, 50]), r = Number.isFinite(t.rr) && t.rr > 2 && t.rr < 50 ? t.rr : 18; for (let i = 0; i <= 24; i++) { const a = (t.w === -1 ? -1 : 1) * i / 24 * Math.PI * 2 - Math.PI / 2; P.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); } }
  else for (let i = 0; i <= 6; i++) P.push(t.v === 'y' ? [at[0], at[1] + (i % 2 ? 9 : -9)] : [at[0] + (i % 2 ? 11 : -11), at[1] + (t.t === 'furu' ? 0 : (i - 3) * 2.4)]);
  put(b, typeof t.kotoba === 'string' && t.kotoba.length <= 12 ? t.kotoba : TE_WORD[t.t]);
  y.hidden = false; $('hint').hidden = true;
  const W = st.clientWidth / 100, H = st.clientHeight / 100, w = b.offsetWidth / 2, h = b.offsetHeight, fw = f.offsetWidth / 2, X = P.map((q) => q[0] * W + 5), Y = P.map((q) => q[1] * H);
  const lo = Math.min(...X) - w - 4, hi = st.clientWidth - 4 - w - Math.max(...X), sx = lo < 0 ? Math.min(-lo, (hi - lo) / 2) : hi < 0 ? Math.max(hi, (hi - lo) / 2) : 0;
  const ov = Math.max(...Y) + 47 + h - st.clientHeight, ty = ov <= 0 ? 44 : ov <= 18 || Math.min(...Y) < 36 ? 44 - ov : -34;
  b.style.top = ty + 6 + 'px'; b.style.transform = 'translateX(calc(-50% + ' + sx.toFixed(1) + 'px))';
  if (!f.hidden && P.some((q, i) => { const j = i ? i - 1 : 0; return Math.min(X[j], X[i]) + sx - w < f.offsetLeft + fw && Math.max(X[j], X[i]) + sx + w > f.offsetLeft - fw && Math.min(Y[j], Y[i]) + ty < f.offsetTop && Math.max(Y[j], Y[i]) + ty + h > f.offsetTop - f.offsetHeight; })) { y.hidden = true; return; }
  const at2 = (q) => ({ left: q[0] + '%', top: q[1] + '%' }), n = P.length - 1;
  const ks = [Object.assign({ offset: 0, opacity: 0 }, at2(P[0])), Object.assign({ offset: 0.12, opacity: 1 }, at2(P[0]))];
  for (let i = 1; i <= n; i++) ks.push(Object.assign({ offset: 0.12 + 0.63 * i / n, opacity: 1 }, at2(P[i])));
  ks.push(Object.assign({ offset: 0.88, opacity: 0 }, at2(P[n])), Object.assign({ offset: 1, opacity: 0 }, at2(P[n])));
  yubiAn = y.animate(ks, { duration: 1500 + 260 * Math.min(n, 6), iterations: Infinity, easing: 'linear' });
}

const editor = () => $('editor');
function setKind(k) {
  const purposes = state.set.purposes; state.edKind = purposes.includes(k) ? k : purposes[0];
  const greet = state.edKind === 'g' || state.edKind === 'c', f = editor();
  f.classList.toggle('g', greet);
  for (const b of $('kinds').children) b.setAttribute('aria-pressed', String(b.dataset.k === state.edKind));
  put($('kindNote'), state.set.kindNote[state.edKind] || '');
  f.elements.t.placeholder = (state.set.defaults[state.edKind] || {}).t || '';
  f.elements.m.placeholder = greet ? (state.set.defaults[state.edKind] || {}).m || '' : '例：' + ((state.set.examples[state.edKind] || {}).m || '');
}
function fillForm(c) { setKind(c.p === 'r' ? 'i' : c.p); const f = editor(); for (const k of PURPOSE_KEYS.i) { const x = f.elements[k]; if (!x || k === 'p') continue; if (k === 'rp') x.checked = c[k] === '1'; else x.value = c[k] || ''; } }
function readForm() { const f = editor(), o = { p: state.edKind }; for (const k of PURPOSE_KEYS.i) { const x = f.elements[k]; if (!x || k === 'p') continue; o[k] = k === 'rp' ? (x.checked ? '1' : '') : x.value; } return clean(o); }
function openSheet(sh, back) { back.hidden = false; sh.hidden = false; void sh.offsetWidth; sh.classList.add('open'); }
function closeSheet(sh, back) { sh.classList.remove('open'); back.hidden = true; setTimeout(() => { sh.hidden = true; }, 360); }
function openEditor(src) {
  SND.unlock(); SND.play('tap');
  state.edKeep = src === 'copy' || src === 'blank';
  if (src === 'copy') { const o = Object.assign({}, state.card || {}); delete o.to; delete o.f; if (o.p === 'r') { o.p = 'i'; delete o.rd; delete o.rm; delete o.rk; } fillForm(o); }
  else if (src === 'blank') fillForm({ p: state.card && state.card.p === 'i' ? 'i' : 'g' });
  else fillForm(state.sample ? { p: 'g' } : state.card || { p: 'g' });
  $('edCopyNote').hidden = src !== 'copy'; $('edResult').hidden = true; put($('edMsg'), '');
  openSheet(editor(), $('edBack')); editor().elements.t.focus({ preventScroll: true });
}
const shareUrl = (c) => location.href.split('#')[0].split('?')[0] + '#c=' + Card.encode(c);
const shareText = (c) => titleOf(c) + '\n' + (state.set.share[c.p] || '');
function onSubmit(e) {
  e.preventDefault(); SND.unlock(); SND.play('chime');
  const c = readForm();
  if (!hasBody(c)) { put($('edMsg'), 'どれか1つは、書いてね。'); return; }
  const url = shareUrl(c);
  if (url.length > MAX_LINK) { put($('edMsg'), 'リンクが長すぎます（' + url.length + '字）。ひとことを短くしてね。'); $('edResult').hidden = true; return; }
  state.lastCard = c;
  if (!state.edKeep) { try { history.replaceState(null, '', '#c=' + Card.encode(c)); } catch (er) { /* 別の枠の中 */ } state.mine = true; state.raw = Card.rawFromHash(location.hash); try { sessionStorage.setItem(MINE_KEY, OMK.keyOf(state.raw)); } catch (er) { /* 覚えられない画面 */ } linkList(); renderCard(c, false); state.omk = OMK.recall(omkKey()); showBadge(); }
  $('edUrl').value = url; $('edOpen').href = url; $('edOpen').hidden = !state.edKeep;
  $('shLine').href = 'https://line.me/R/share?text=' + encodeURIComponent(shareText(c) + '\n' + url);
  put($('edMsg'), 'リンクの長さ：' + url.length + '字');
  $('shNative').hidden = !navigator.share;
  $('edResult').hidden = false; $('edResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
async function copyLink() {
  const u = $('edUrl').value; SND.play('tap');
  try { await navigator.clipboard.writeText(u); toast('リンクをコピーしました'); }
  catch (e) { const f = $('edUrl'); f.focus(); f.select(); try { document.execCommand('copy'); toast('リンクをコピーしました'); } catch (e2) { toast('リンクを長押ししてコピーしてね'); } }
}

const PREF_KEY = 'cards-sound-v1';
const PREF = (() => { try { const o = JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {}; return { bgm: o.bgm !== false, track: typeof o.track === 'string' ? o.track : '', medley: o.medley === true, vol: Number.isFinite(o.vol) ? Math.max(0, Math.min(100, o.vol)) : 70 }; }
  catch (e) { return { bgm: true, track: '', medley: false, vol: 70 }; } })();
const savePref = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(PREF)); } catch (e) { /* 残せない画面 */ } };
let BGM = null, bgmP = null, bgmStarted = false;
function loadBgm() {
  if (!state.set.bgm) return Promise.resolve(null);
  if (!bgmP) bgmP = import('./bgm.js').then((m) => { BGM = m.BGM; if (BGM.tracks.some((t) => t.id === PREF.track)) BGM.setTrack(PREF.track); BGM.setMedley(PREF.medley); BGM.setVolume(PREF.vol / 100); BGM.onChange = () => { if (!$('bgmBox').hidden) drawBgm(); }; return BGM; }).catch(() => null);
  return bgmP;
}
function syncBgm() { if (BGM) BGM.set(SND.audio(), SND.isOn() && PREF.bgm); }
function startBgm() { if (bgmStarted || !state.set.bgm) return; bgmStarted = true; loadBgm().then(syncBgm); }
function soundOn() { if (!SND.isOn()) { SND.setOn(true); $('btnSnd').setAttribute('aria-pressed', 'true'); } }
function drawBgm() {
  const list = $('bgmList'); list.textContent = '';
  put($('bgmOn'), PREF.bgm ? 'オン' : 'オフ'); $('bgmOn').setAttribute('aria-pressed', String(PREF.bgm));
  put($('bgmMed'), PREF.medley ? 'オン' : 'オフ'); $('bgmMed').setAttribute('aria-pressed', String(PREF.medley));
  $('bgmVol').value = String(PREF.vol);
  if (!BGM) { list.appendChild(el('li', null, '読みこみ中…')); return; }
  for (const T of BGM.tracks) {
    const now = BGM.track === T.id, li = el('li', now ? 'on' : null), tx = el('div'), b = el('button', 'chip', now && !PREF.medley ? 'えらんでいる' : 'これにする');
    tx.appendChild(el('b', null, T.name)); tx.appendChild(el('small', null, T.desc)); b.type = 'button'; b.setAttribute('aria-pressed', String(now && !PREF.medley));
    b.addEventListener('click', () => { PREF.track = T.id; PREF.bgm = true; PREF.medley = false; savePref(); BGM.setMedley(false); BGM.setTrack(T.id); soundOn(); syncBgm(); drawBgm(); });
    li.appendChild(tx); li.appendChild(b); list.appendChild(li);
  }
}
function openBgm() { SND.unlock(); SND.play('tap'); startBgm(); drawBgm(); loadBgm().then(drawBgm); openSheet($('bgmBox'), $('bgmBack')); }
const closeBgm = () => closeSheet($('bgmBox'), $('bgmBack'));
const SOUND_ID = Math.random().toString(36).slice(2); let soundBC = null, soundSaid = -1e9;
const otherSaid = (id) => { if (id && id !== SOUND_ID) SND.pause(true); };
function sayMine() { const n = performance.now(); if (n - soundSaid < 1500) return; soundSaid = n; try { if (soundBC) soundBC.postMessage({ id: SOUND_ID }); localStorage.setItem('cards-sound-now', SOUND_ID + ':' + Date.now()); } catch (e) { /* 知らせられない画面 */ } }
function setupSound() {
  try { soundBC = new BroadcastChannel('cards-sound'); soundBC.onmessage = (e) => otherSaid(e.data && e.data.id); } catch (e) { /* 古い端末は、下の記録の知らせだけ */ }
  addEventListener('storage', (e) => { if (e.key === 'cards-sound-now' && e.newValue) otherSaid(e.newValue.split(':')[0]); });
  addEventListener('pointerdown', sayMine, { capture: true }); addEventListener('keydown', sayMine, { capture: true });
  const touched = () => { SND.unlock(); startBgm(); };
  for (const ev of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(ev, touched, { capture: true });
  const hush = () => SND.pause(document.hidden); document.addEventListener('visibilitychange', hush); addEventListener('pageshow', hush); addEventListener('pagehide', () => SND.pause(true));
  if (!state.set.bgm) return;
  $('btnBgm').hidden = false; $('btnBgm').addEventListener('click', openBgm);
  $('bgmX').addEventListener('click', closeBgm); $('bgmBack').addEventListener('click', closeBgm);
  $('bgmOn').addEventListener('click', () => { SND.play('tap'); PREF.bgm = !PREF.bgm; savePref(); if (PREF.bgm) soundOn(); syncBgm(); drawBgm(); });
  $('bgmMed').addEventListener('click', () => { SND.play('tap'); PREF.medley = !PREF.medley; if (PREF.medley) { PREF.bgm = true; soundOn(); } savePref(); if (BGM) BGM.setMedley(PREF.medley); syncBgm(); drawBgm(); });
  $('bgmVol').addEventListener('input', () => { PREF.vol = +$('bgmVol').value; if (BGM) BGM.setVolume(PREF.vol / 100); });
  $('bgmVol').addEventListener('change', savePref);
}

function setupUI() {
  const stage = $('stage');
  const touchStage = () => {
    SND.unlock(); $('hint').hidden = true;
    if (!state.soundHinted && SND.isOn()) { state.soundHinted = true; setTimeout(() => toast('音が出ない時は、\nマナーモードを解除してね'), 1400); }
    if (gim) gim.tap();
  };
  let down = null, swiped = false, rect = null;
  const at = (e) => [(e.clientX - rect.left) / rect.width * 100, (e.clientY - rect.top) / rect.height * 100];
  stage.addEventListener('pointerdown', (e) => {
    if (down && !e.isPrimary) return;
    down = [e.clientX, e.clientY]; swiped = false; rect = stage.getBoundingClientRect();
    if (gim && !e.target.closest('#omkSlip')) { SND.unlock(); $('hint').hidden = true; gim.down(...at(e)); try { stage.setPointerCapture(e.pointerId); } catch (er) { /* 指が先に離れた */ } }
  });
  stage.addEventListener('pointermove', (e) => { if (down && e.isPrimary && gim) gim.move(...at(e)); });
  stage.addEventListener('pointerup', (e) => {
    if (!down || !e.isPrimary) return;
    const used = gim ? gim.up(...at(e)) : false, far = Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 24;
    if (used) swiped = true;
    else if (far && !e.target.closest('#omkSlip')) { swiped = true; touchStage(); }
    down = null;
  });
  stage.addEventListener('pointercancel', (e) => { if (down && gim) gim.up(...at(e)); down = null; swiped = true; });
  stage.addEventListener('click', (e) => {
    if (e.target.closest('#omkSlip')) return;
    if (swiped) { swiped = false; return; }
    touchStage();
  });
  $('omkSlip').addEventListener('click', (e) => { e.stopPropagation(); openOmikuji(); });
  $('omkAgain').addEventListener('click', openOmikuji);
  $('omkX').addEventListener('click', closeOmikuji); $('omkBack').addEventListener('click', closeOmikuji);
  $('btnRead').addEventListener('click', () => { SND.unlock(); SND.play('tap'); reveal(true); });
  $('btnSnd').addEventListener('click', () => { SND.unlock(); const on = !SND.isOn(); SND.setOn(on); $('btnSnd').setAttribute('aria-pressed', String(on)); if (on) SND.play('tap'); startBgm(); syncBgm(); toast(on ? '音：オン\n（音が出ない時は、マナーモードを解除してね）' : '音：オフ'); });
  for (const k of state.set.purposes) { const b = el('button', null, state.set.kindName[k]); b.type = 'button'; b.dataset.k = k; b.addEventListener('click', () => { SND.play('tap'); setKind(k); if (!state.edKeep) { const c = readForm(); renderCard(hasBody(c) ? c : sampleCard(state.edKind), !hasBody(c)); } }); $('kinds').appendChild(b); }
  put($('dcName'), state.set.labels.dc);
  $('btnMake').addEventListener('click', () => openEditor(state.sample || state.mine ? undefined : 'copy'));
  $('btnBlank').addEventListener('click', () => openEditor('blank'));
  $('btnEdit').addEventListener('click', () => openEditor());
  $('edX').addEventListener('click', () => closeSheet(editor(), $('edBack'))); $('edBack').addEventListener('click', () => closeSheet(editor(), $('edBack')));
  $('edSample').addEventListener('click', () => { fillForm(sampleCard(state.edKind)); if (!state.edKeep) renderCard(readForm(), false); });
  editor().addEventListener('input', () => { if (!state.edKeep) { const c = readForm(); if (hasBody(c)) renderCard(c, false); } });
  editor().addEventListener('submit', onSubmit);
  $('shCopy').addEventListener('click', copyLink);
  $('shLater').addEventListener('click', async (e) => {
    e.preventDefault(); SND.play('tap');
    const c = state.lastCard; if (!c) return;
    try {
      const { Bundle } = await import('../yotei/bundle.js');
      location.href = '../../yotei/#d=' + Bundle.encode({ at: '', n: '', items: [{ d: document.documentElement.dataset.design, c, mm: '' }] });
    } catch (er) { toast('送る予定のページを開けませんでした'); }
  });
  $('shNative').addEventListener('click', () => { const c = state.lastCard || state.card || {}; if (navigator.share) navigator.share({ title: titleOf(c), text: state.set.share[c.p] || '', url: $('edUrl').value }).catch(() => {}); });
  $('btnForget').addEventListener('click', () => { OMK.forgetAll(); try { localStorage.removeItem(SEEN_KEY); } catch (e) { /* 消せなくても、画面は動く */ } state.omk = null; showBadge(); toast('記録を消しました'); });
  if (LINE_UA) { $('lineBox').hidden = false; $('btnReopen').addEventListener('click', () => { SND.play('tap'); const u = new URL(location.href); u.searchParams.set('openExternalBrowser', '1'); location.href = u.href; }); }
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!$('omk').hidden) closeOmikuji(); else if (!$('bgmBox').hidden) closeBgm(); else if (!editor().hidden) closeSheet(editor(), $('edBack')); });
  setupSound(); setupNext();
  window.addEventListener('hashchange', loadFromHash);
}
function removeOpenExternal() {
  if (!/[?&]openExternalBrowser=1/.test(location.search)) return;
  try { const u = new URL(location.href); u.searchParams.delete('openExternalBrowser'); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (e) { /* 別の枠の中 */ }
}
async function parts(d, layers) {
  const B = d.butai || {}, te = Array.isArray(B.te) ? B.te : [], kit = {}, stage = $('stage'), base = { stage, layers, boxes, play: SND.play, reduced: REDUCED };
  const dots = /"fx":/.test(JSON.stringify(B)) || B.waza, rub = te.some((t) => t && (t.t === 'fuku' || t.t === 'nuru'));
  const [a, b, c] = await Promise.all([dots ? import('../gim/tsubu.js') : null, rub ? import('../gim/nuri.js') : null, SAFE_NAME.test(B.waza || '') ? import('../gim/w_' + B.waza + '.js') : null]);
  if (a) kit.tsubu = a.create(Object.assign({ furu: B.furu }, base));
  if (b) kit.nuri = b.create(Object.assign({ te }, base));
  if (c) kit.waza = c.create(Object.assign({ d: B.wazaD || {}, tsubu: kit.tsubu, go: () => gim.advance(), fuda }, base));
  return kit;
}
async function boot() {
  removeOpenExternal();
  const [d, s] = await Promise.all([getJSON('design.json'), getJSON('../setsume.json')]);
  if (!SAFE_ID.test(d.id) || !GIMMICKS[d.shikake] || !OMK.KATA.includes(d.omikuji && d.omikuji.kata) || !Array.isArray(d.layers)) throw new Error('design.json がおかしい');
  state.design = d; state.set = s;
  if (/^[a-z]+$/.test(d.hyogen)) document.documentElement.dataset.hyogen = d.hyogen;
  put($('kicker'), s.kicker);
  const layers = buildStage(d); placeSlip(d);
  const [mod, kit] = await Promise.all([GIMMICKS[d.shikake](), parts(d, layers)]);
  gim = mod.create(Object.assign({ layers, boxes, d: d.butai, reduced: REDUCED, play: SND.play, onDone: afterGimmick, yubi, fuda, dan: (n) => pageIro(d.iro, n), alpha: (n, o) => { layers[n].style.opacity = String(o); }, touch: (v) => { $('stage').style.touchAction = v || ''; } }, kit));
  if (REDUCED || !(d.butai.te && d.butai.te[0])) $('hint').hidden = false;
  loadFromHash(); setupUI();
  window.__fcReady = true;
  if (TEST) window.__fc = { Card, clean, OMK, state, words: s.omikuji.words, gim: () => gim.state,
    bgm: () => ({ loaded: !!BGM, on: !!BGM && BGM.on, playing: !!BGM && BGM.playing, track: BGM ? BGM.track : '', medley: !!BGM && BGM.medley, n: BGM ? BGM.tracks.length : 0, ctx: SND.state() }) };
}
boot().catch((e) => { window.__fcError = String(e && e.message || e); toast('カードを開けませんでした'); });
