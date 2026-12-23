import * as SND from '../../shell/sound.js';

const TEST = /[?&]t=1(&|$)/.test(location.search);
const F7_KEY = 'cards-fuku7-v1', SEEN_KEY = 'cards-seen-v1', PREF_KEY = 'cards-sound-v1', MODORU = 'f7-modoru';
const $ = (id) => document.getElementById(id);
const SHIZUKA = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raw = (/^#c=([A-Za-z0-9._-]+)$/.exec(location.hash) || [])[1] || '';
function kagi() { try { const v = localStorage.getItem(F7_KEY); return v === '1' || v === '2' ? v : ''; } catch (e) { return ''; } }
const KAGI = kagi();
const kaku = (v) => { try { localStorage.setItem(F7_KEY, v); } catch (e) {} };

for (const a of document.querySelectorAll('a.tolist')) a.href = '../index.html' + (raw ? '#c=' + raw : '');

const LOOP = {
puku: [[{ opacity: 0.78, transform: 'scale(.94)' }, { opacity: 1, transform: 'scale(1.06)' }], 1600, '50% 50%'],
yure: [[{ transform: 'translateY(0) rotate(-.6deg)' }, { transform: 'translateY(-1.2%) rotate(.6deg)' }], 2400, '50% 90%'],
nami: [[{ transform: 'translateX(-1.2%)' }, { transform: 'translateX(1.2%)' }], 3000, '50% 50%'],
iki: [[{ transform: 'scaleY(1)' }, { transform: 'scaleY(1.012)' }], 2200, '50% 100%'],
bura: [[{ transform: 'rotate(-4deg)' }, { transform: 'rotate(4deg)' }], 1800, '50% 0%'],
hane: [[{ transform: 'scaleY(1)' }, { transform: 'scaleY(.72)' }], 240, '50% 50%'],
yura: [[{ transform: 'translateY(0)' }, { transform: 'translateY(2.4%)' }], 1700, '50% 50%'],
};

async function mita() {
try {
const sj = await (await fetch('../setsume.json')).json(), ids = Array.isArray(sj.ids) ? sj.ids : [];
let seen = [];
try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch (e) { seen = []; }
const s = new Set(Array.isArray(seen) ? seen : []);
return [ids.filter((id) => s.has(id)).length, ids.length];
} catch (e) { return [0, 0]; }
}

async function hajime() {
if (!KAGI) {
const [n, all] = await mita();
if (!(all && n >= all)) {
$('f7LockN').textContent = '（いま ' + n + '／' + (all || '—') + '）';
$('f7Lock').hidden = false;
window.__f7Ready = true;
return;
}
kaku('1');
}
$('f7Eiga').hidden = false;
eiga(await (await fetch('eiga.json')).json());
}

function eiga(E) {
const T = E.T, BA = E.ba, CUES = E.cues, st = $('f7Stage'), groups = {}, anims = [], loops = [], imgs = [];
const pc = (v, d) => (v / d * 100) + '%';
const tf = (o) => 'translate(' + o.x + '%,' + o.y + '%) rotate(' + o.r + 'deg) scale(' + (o.sx == null ? o.s : o.sx) + ',' + o.s + ')';
for (const L of E.layers) {
const d = document.createElement('div');
d.className = 'f7l';
if (!L.k) d.style.willChange = 'auto';
if (L.org) d.style.transformOrigin = L.org;
let inner = null;
if (L.src || L.css) {
inner = document.createElement(L.src ? 'img' : 'div');
if (L.src) { inner.alt = ''; inner.decoding = 'async'; inner.draggable = false; imgs.push([inner, L.src, !!L.saki]); } else inner.className = 'f7' + L.css;
const [x, y, w, h] = L.box;
Object.assign(inner.style, { left: pc(x, E.w), top: pc(y, E.h), width: pc(w, E.w), height: pc(h, E.h) });
d.appendChild(inner);
}
(L.in ? groups[L.in] : st).appendChild(d);
groups[L.n] = d;
if (L.k) {
let cur = { x: 0, y: 0, r: 0, s: 1, o: 1 };
const kf = L.k.map(([ms, v, e]) => { cur = Object.assign({}, cur, v); return { offset: Math.min(1, ms / T), transform: tf(cur), opacity: cur.o, easing: e || 'ease-in-out' }; });
if (kf[0].offset > 0) kf.unshift(Object.assign({}, kf[0], { offset: 0 }));
if (kf[kf.length - 1].offset < 1) kf.push(Object.assign({}, kf[kf.length - 1], { offset: 1 }));
const a = d.animate(kf, { duration: T, fill: 'both' });
a.pause();
anims.push(a);
}
if (L.e && LOOP[L.e] && inner) {
const [k, ms, org] = LOOP[L.e];
inner.style.transformOrigin = org;
const a = inner.animate(k, { duration: ms, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
a.pause();
loops.push(a);
}
}

let yometa = false;
const load = (im, src, n = 0) => new Promise((ok) => {
im.onload = () => ok();
im.onerror = () => { if (n < 3) setTimeout(() => load(im, src, n + 1).then(ok), 1200); else ok(); };
im.src = n ? src + '?r=' + n : src;
});
Promise.all(imgs.filter((x) => x[2]).map(([im, s]) => load(im, s)))
.then(() => Promise.all(imgs.filter((x) => !x[2]).map(([im, s]) => load(im, s))))
.then(() => { yometa = true; if (state === 'matsu') hajimeru(); });

let state = 'mae', ci = 0, baI = -1, timer = 0, bgm = null, bgmT = 0;
const t = () => Math.round(anims[0].currentTime || 0);
function label() {
const b = $('f7Play');
b.hidden = state === 'owari' || (SHIZUKA && state !== 'mae');
b.textContent = state === 'play' ? '❚❚ とめる' : state === 'mae' ? '▶ 七福神に会う' : '▶ つづき';
$('f7Again').hidden = state === 'mae';
$('f7Tsugi').hidden = state !== 'shizuka';
$('f7Yomi').hidden = state !== 'matsu';
$('f7Mame').hidden = state !== 'owari';
}
const ugoku = (on) => { for (const a of anims) { if (on) a.play(); else a.pause(); } };
const yureru = (on) => { for (const a of loops) { if (on && !SHIZUKA) a.play(); else a.pause(); } };
function seek(ms) {
ms = Math.max(0, Math.min(T, ms));
for (const a of anims) a.currentTime = ms;
ci = CUES.findIndex((c) => c[0] > ms);
if (ci < 0) ci = CUES.length;
}
function ongaku(on) {
clearTimeout(bgmT);
if (!on) { if (bgm) bgm.set(null, false); return; }
let p = {};
try { p = JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {}; } catch (e) { p = {}; }
if (p.bgm === false || document.hidden) return;
const v = Number.isFinite(p.vol) ? Math.max(0, Math.min(100, p.vol)) : 70;
(bgm ? Promise.resolve(bgm) : import('../../shell/bgm.js').then((m) => (bgm = m.BGM)))
.then((B) => { if (state !== 'play') return; B.setTrack('oshogatsu'); B.setVolume(v / 100); B.set(SND.audio(), true); })
.catch(() => {});
}
function hajimeru() {
if (t() >= T) seek(0);
if (!yometa && t() >= 2600) { matsu(); return; }
state = 'play';
SND.unlock(); SND.pause(false);
ugoku(true); yureru(true); ongaku(true); label();
clearInterval(timer); timer = setInterval(mimamoru, 60);
kaku('2');
}
function tomeru() {
clearInterval(timer); ugoku(false); yureru(false); ongaku(false);
if (state !== 'mae' && state !== 'owari') state = 'tomari';
label();
}
function matsu() { clearInterval(timer); ugoku(false); yureru(false); state = 'matsu'; label(); }
function owaru() {
clearInterval(timer); seek(T); state = 'owari'; yureru(true); label();
clearTimeout(bgmT); bgmT = setTimeout(() => { if (bgm) bgm.set(null, false); }, 3500);
}
function mimamoru() {
const now = t();
while (ci < CUES.length && CUES[ci][0] <= now) { if (now - CUES[ci][0] < 500) SND.play(CUES[ci][1], CUES[ci][2]); ci++; }
if (!yometa && now >= 2600) matsu();
else if (now >= T) owaru();
}
function tsugi() {
baI++;
kaku('2');
if (baI >= BA.length) { seek(T); state = 'owari'; label(); return; }
SND.unlock(); seek(BA[baI]); state = 'shizuka'; label();
SND.play(baI === BA.length - 1 ? 'kirarin' : 'chime');
}

$('f7Play').addEventListener('click', () => {
if (SHIZUKA) { baI = -1; tsugi(); return; }
if (state === 'play') tomeru(); else hajimeru();
});
$('f7Tsugi').addEventListener('click', tsugi);
$('f7Again').addEventListener('click', () => { if (SHIZUKA) { baI = -1; tsugi(); return; } seek(0); hajimeru(); });
$('f7Src').addEventListener('click', () => { try { sessionStorage.setItem(MODORU, '1'); } catch (e) {} });
document.addEventListener('visibilitychange', () => { if (document.hidden) { tomeru(); SND.pause(true); } });
addEventListener('pagehide', () => { tomeru(); SND.pause(true); });

let modoru = false;
try { modoru = (performance.getEntriesByType('navigation')[0] || {}).type === 'back_forward' && sessionStorage.getItem(MODORU) === '1'; sessionStorage.removeItem(MODORU); } catch (e) { modoru = false; }
if (modoru) { seek(T); state = 'owari'; }
label();
if (TEST) {
window.__f7 = {
state: () => state, t, T, koma: E.koma, yometa: () => yometa, ba: () => baI, play: hajimeru,
seek: (ms) => { tomeru(); seek(ms); for (const a of loops) a.currentTime = ms; state = ms >= T ? 'owari' : 'tomari'; label(); },
};
}
window.__f7Ready = true;
}

hajime();
