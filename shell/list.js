import { Card } from './codec.js';

const links = [...document.querySelectorAll('.grid a')].map((a) => [a, a.getAttribute('href')]);
let raw = '';
function watasu() {
raw = Card.fromHash(location.hash) ? Card.rawFromHash(location.hash) : '';
for (const [a, u] of links) a.href = u + (raw ? '#c=' + raw : '');
document.getElementById('kotoba').hidden = !raw;
}

const $ = (id) => document.getElementById(id), idOf = (u) => u.split('/')[0];
const yomu = (f) => { try { return f(); } catch (e) { return null; } };
const F7_KEY = 'cards-fuku7-v1';
function f7Masu(n, all) {
const f7 = $('f7'); if (!f7) return;
let k = yomu(() => localStorage.getItem(F7_KEY)) || '';
if (!k && n >= all) { yomu(() => localStorage.setItem(F7_KEY, '1')); k = yomu(() => localStorage.getItem(F7_KEY)) || ''; }
const a = $('f7Mon'), im = $('f7Img');
f7.classList.toggle('aku', !!k); $('f7Shime').hidden = !!k; $('f7Ake').hidden = !k; $('f7Door').hidden = !!k; im.hidden = !k;
if (k) {
if (!im.getAttribute('src')) im.src = im.dataset.src;
a.href = a.dataset.href + (raw ? '#c=' + raw : '');
$('f7N').textContent = k === '2' ? 'また会いにいく ›' : '七福神が待っています ›';
} else {
a.removeAttribute('href');
$('f7N').textContent = 'いま ' + n + '／' + all + '・あと ' + (all - n) + ' 枚';
}
}
let mada = false;
function shirushi() {
const a = yomu(() => JSON.parse(localStorage.getItem('cards-seen-v1'))), mita = new Set(Array.isArray(a) ? a : []), sakki = yomu(() => sessionStorage.getItem('cards-sakki-v1')); let n = 0;
$('sakki').hidden = true;
for (const [x, u] of links) {
const li = x.parentElement, m = mita.has(idOf(u)), s = idOf(u) === sakki;
n += m; li.classList.toggle('mita', m); li.classList.toggle('sakki', s); li.hidden = mada && m;
if (s) { $('sakki').hidden = false; $('sakki').href = x.href; }
}
for (const ul of document.querySelectorAll('.grid')) ul.previousElementSibling.hidden = ul.hidden = [...ul.children].every((li) => li.hidden);
$('mitabar').hidden = !n; $('mitaN').textContent = n < links.length ? '見た絵 ' + n + '／' + links.length : 'ぜんぶの絵を見ました！'; $('mada').hidden = n === links.length && !mada; $('mada').setAttribute('aria-pressed', String(mada));
f7Masu(n, links.length);
}
$('mada').addEventListener('click', () => { mada = !mada; shirushi(); });
const naosu = () => { watasu(); shirushi(); };
naosu(); addEventListener('hashchange', naosu); addEventListener('pageshow', naosu);
