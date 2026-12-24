const TEST = /[?&]t=1(&|$)/.test(location.search);
const F7_KEY = 'cards-fuku7-v1', SEEN_KEY = 'cards-seen-v1', PREF_KEY = 'cards-sound-v1', MODORU = 'f7-modoru';
const EIGA = 'takarabune.mp4';
const E = [
['e01.webp', '夜明け前の海を、黄金の宝船が近づいてくる'],
['e02.webp', '毘沙門天（びしゃもんてん）守護'],
['e03.webp', '弁財天（べんざいてん）音楽と知恵'],
['e04.webp', '福禄寿（ふくろくじゅ）幸福・財・長寿'],
['e05.webp', '恵比寿（えびす）商売繁盛'],
['e06.webp', '大黒天（だいこくてん）福徳と財宝'],
['e07.webp', '布袋（ほてい）福徳円満'],
['e08.webp', '寿老人（じゅろうじん）長寿'],
['e09.webp', '宝船と三羽の鶴。空に回文の歌「なかきよの とをのねふりの みなめさめ なみのりふねの をとのよきかな」'],
];
const $ = (id) => document.getElementById(id);
const SHIZUKA = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raw = (/^#c=([A-Za-z0-9._-]+)$/.exec(location.hash) || [])[1] || '';
function kagi() { try { const v = localStorage.getItem(F7_KEY); return v === '1' || v === '2' ? v : ''; } catch (e) { return ''; } }
const KAGI = kagi();
const kaku = (v) => { try { localStorage.setItem(F7_KEY, v); } catch (e) {} };

for (const a of document.querySelectorAll('a.tolist')) a.href = '../index.html' + (raw ? '#c=' + raw : '');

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
eiga();
}

function eiga() {
const v = $('f7V'), im = $('f7E');
let state = 'mae', ba = -1, kai = 0, osoi = 0;
let p = {};
try { p = JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {}; } catch (e) { p = {}; }
v.muted = p.bgm === false;
v.volume = Number.isFinite(p.vol) ? Math.max(0, Math.min(1, p.vol / 70)) : 1;
v.poster = 'hyoshi.webp';

function label() {
const s = state, ugoki = s === 'play' || s === 'matsu', b = $('f7Play');
b.hidden = s === 'owari' || s === 'shizuka';
b.textContent = ugoki ? '❚❚ とめる' : s === 'mae' ? '▶ 七福神に会う' : '▶ つづき';
b.classList.toggle('f7dai', s === 'mae');
$('f7Tsugi').hidden = s !== 'shizuka';
$('f7Again').hidden = s !== 'tomari' && s !== 'owari';
$('f7Oto').hidden = !ugoki;
$('f7Oto').textContent = v.muted ? '♪ 音なし' : '♪ 音あり';
$('f7Oto').setAttribute('aria-pressed', String(!v.muted));
$('f7Machi').hidden = s !== 'matsu';
$('f7Omosa').hidden = s !== 'mae' || SHIZUKA;
$('f7Mame').hidden = s !== 'owari';
$('f7Kona').hidden = s !== 'owari' || SHIZUKA;
im.hidden = ba < 0;
v.hidden = ba >= 0;
}
function to(s) {
state = s;
clearTimeout(osoi);
$('f7E2').hidden = true;
if (s === 'matsu') osoi = setTimeout(() => { $('f7E2').hidden = false; }, 12000);
label();
}
function hajimeru(kara) {
ba = -1;
if (!v.getAttribute('src')) v.src = EIGA;
if (kara != null && v.readyState) v.currentTime = kara;
to('matsu');
kaku('2');
v.play().catch((e) => { if (e.name === 'NotAllowedError' && state === 'matsu') to('tomari'); });
}
function tomeru() { v.pause(); if (state === 'play' || state === 'matsu') to('tomari'); }
v.addEventListener('playing', () => { kai = 0; if (state === 'matsu') to('play'); });
v.addEventListener('waiting', () => { if (state === 'play') to('matsu'); });
v.addEventListener('pause', () => { if (state === 'play' && !v.ended) to('tomari'); });
v.addEventListener('ended', () => { if (state === 'play' || state === 'matsu') to('owari'); });
v.addEventListener('error', () => {
if (state !== 'play' && state !== 'matsu') return;
if (kai >= 3) { eDe(0); return; }
const at = v.currentTime || 0;
kai++;
to('matsu');
setTimeout(() => {
if (state !== 'matsu') return;
v.src = EIGA + '?r=' + kai;
if (at) v.addEventListener('loadedmetadata', () => { v.currentTime = at; }, { once: true });
v.play().catch(() => {});
}, 1200);
});

function eDe(n) {
v.pause();
ba = Math.min(n, E.length - 1);
im.src = E[ba][0]; im.alt = E[ba][1];
kaku('2');
to(ba === E.length - 1 ? 'owari' : 'shizuka');
}

function osu() {
if (state === 'play' || state === 'matsu') tomeru();
else if (SHIZUKA) eDe(0);
else hajimeru();
}
$('f7Play').addEventListener('click', osu);
$('f7Stage').addEventListener('click', (e) => { if (e.target.closest('button')) return; if (state === 'shizuka') eDe(ba + 1); else if (state !== 'owari') osu(); });
$('f7Tsugi').addEventListener('click', () => eDe(ba + 1));
$('f7E2').addEventListener('click', () => eDe(0));
$('f7Again').addEventListener('click', () => { if (SHIZUKA) eDe(0); else hajimeru(0); });
$('f7Oto').addEventListener('click', () => { v.muted = !v.muted; label(); });
$('f7Src').addEventListener('click', () => { try { sessionStorage.setItem(MODORU, '1'); } catch (e) {} });
document.addEventListener('visibilitychange', () => { if (document.hidden) tomeru(); });
addEventListener('pagehide', tomeru);

let modoru = false;
try { modoru = (performance.getEntriesByType('navigation')[0] || {}).type === 'back_forward' && sessionStorage.getItem(MODORU) === '1'; sessionStorage.removeItem(MODORU); } catch (e) { modoru = false; }
if (modoru) eDe(E.length - 1); else label();
if (TEST) window.__f7 = { state: () => state, t: () => Math.round(v.currentTime * 1000), ba: () => ba, v, seek: (ms) => { v.currentTime = ms / 1000; } };
window.__f7Ready = true;
}

hajime();
