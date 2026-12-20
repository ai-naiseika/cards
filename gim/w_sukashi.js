const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const N = 720, K = N / 1080, HANKEI = 196, MITSUKERU = 0.3, HIROGE = 0.8, MIOSAME = 2.5;

export function create(env) {
const d = env.d, st = env.stage, B = env.boxes, img = (n) => env.layers[n].querySelector('img') || env.layers[n];
const sheet = (n) => { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d')]; };
let mae = env.layers[d.mae]; while (mae && mae.parentElement !== st) mae = mae.parentElement;
const oku = (c, blend) => { const b = document.createElement('div'); b.className = 'layer full'; c.className = 'nuri'; b.appendChild(c); if (blend) { b.style.mixBlendMode = 'screen'; b.style.mixBlendMode = blend; } st.insertBefore(b, mae || null); return b; };
const [kura, kg] = sheet(270), [naka, ng] = sheet(N), [teri, tg] = sheet(270);
const kuraB = oku(kura, 'multiply'), nakaB = oku(naka), teriB = oku(teri, 'plus-lighter');
for (const n of [d.naka, d.te[0], ...d.kao]) env.layers[n].style.display = 'none';

let x = 150, y = 600, tx = x, ty = y, r = 0, raf = 0, prev = 0, t0 = performance.now(), ok = false, sawatta = false, hit = [0, 0], mita = [0, 0], zenbu = 0, owari = false, anmai = null, pyon = 0, ban = false;
const e = (n, g) => { const b = B[n]; if (img(n).naturalWidth) g.drawImage(img(n), b[0] / 100 * N, b[1] / 100 * N, b[2] / 100 * N, b[3] / 100 * N); };
const [H1, H2] = d.hito;
function ase(now) {
for (let i = 0; i < (mita[0] ? 1 : 4); i++) {
const s = i % 2 ? 1 : -1, u = (now / 1000 * 0.8 + i * 0.27) % 1, px = (H1[0] + s * (60 + u * 46)) * K, py = (H1[1] - 50 - Math.sin(u * 2.6) * 34 + u * u * 70) * K, q = 9 * K * (1 - u * 0.35);
ng.save(); ng.globalAlpha = 1 - ss(0.75, 1, u); ng.translate(px, py); ng.rotate(s * (0.9 - u * 1.1)); ng.fillStyle = '#5fb4e6'; ng.beginPath(); ng.moveTo(0, -q * 1.9); ng.quadraticCurveTo(q * 1.15, -q * 0.2, q, q * 0.4); ng.arc(0, q * 0.4, q, 0, Math.PI); ng.quadraticCurveTo(-q * 1.15, -q * 0.2, 0, -q * 1.9); ng.fill();
ng.fillStyle = '#e8f7ff'; ng.beginPath(); ng.arc(-q * 0.35, q * 0.35, q * 0.28, 0, 7); ng.fill(); ng.restore();
}
}
function draw(now) {
const kage = owari ? 1 - ss(0, 0.6, (now - owari) / 1000) : 1, R = r * (1 + 0.1 * Math.sin(clamp((now - pyon) / 260, 0, 1) * Math.PI));
kg.globalCompositeOperation = 'copy'; kg.fillStyle = '#41305c'; kg.fillRect(0, 0, 270, 270); kg.globalCompositeOperation = 'destination-out';
const ana = (c, k, S) => { const q = c.createRadialGradient(x * k, y * k, 0, x * k, y * k, Math.max(1, R * 1.75 * k)); for (const [o, v] of S) q.addColorStop(o, v); return q; };
kg.fillStyle = ana(kg, 0.25, [[0, '#000'], [0.5, 'rgba(0,0,0,.95)'], [0.62, 'rgba(0,0,0,.4)'], [1, 'rgba(0,0,0,0)']]); kg.fillRect(0, 0, 270, 270); kuraB.style.opacity = (0.94 * kage).toFixed(3);
tg.globalCompositeOperation = 'copy'; tg.fillStyle = ana(tg, 0.25, [[0, 'rgba(255,190,90,.12)'], [0.5, 'rgba(255,180,80,.16)'], [0.58, 'rgba(255,214,130,.5)'], [0.66, 'rgba(255,170,70,.2)'], [1, 'rgba(255,140,60,0)']]); tg.fillRect(0, 0, 270, 270); teriB.style.opacity = kage.toFixed(3);
nakaB.style.opacity = kage.toFixed(3); if (kage <= 0) return;
ng.globalCompositeOperation = 'copy'; e(d.naka, ng); ng.globalCompositeOperation = 'source-over';
const f = mita[1] ? (now - mita[1]) / 1000 : -1, a = f < 0 ? 0.03 * Math.sin(now / 420) : 0.12 - 0.3 * Math.cos(f * 9) * (zenbu || f < 2.4 ? 1 : 0.4), [tn, sx, sy] = d.te;
ng.save(); ng.translate(sx * K, sy * K); ng.rotate(a); ng.translate(-sx * K, -sy * K); e(tn, ng); ng.restore();
d.kao.forEach((n, i) => { if (mita[i]) e(n, ng); }); ase(now);
ng.globalCompositeOperation = 'destination-in'; const q = ng.createRadialGradient(x * K, y * K, 0, x * K, y * K, Math.max(1, R * K)); q.addColorStop(0, '#000'); q.addColorStop(0.93, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); ng.fillStyle = q; ng.fillRect(0, 0, N, N);
}
function sagasu(dt, now) {
if (zenbu) return;
d.hito.forEach(([hx, hy], i) => {
if (mita[i] || !sawatta) return; hit[i] = Math.hypot(x - hx, y - hy) < 128 ? hit[i] + dt : 0; if (hit[i] < MITSUKERU) return;
mita[i] = pyon = now; env.play(i ? 'poyon' : 'pyon', i ? 1.1 : 1); env.fuda({ ji: d.koe[i], x: hx / 10.8, y: 24 }); if (env.tsubu) env.tsubu.emit({ fx: 'kira', x: hx / 10.8, y: hy / 10.8 - 8, w: 16, h: 8, n: 6 });
});
if (mita[0] && mita[1] && now - Math.max(...mita) > 900) { zenbu = now; env.play('kirarin'); }
}
function tick(now) {
raf = 0; if (ban) return; raf = requestAnimationFrame(tick); if (document.hidden || now - prev < (sawatta ? 30 : 48)) return;
const dt = Math.min(0.06, (now - prev) / 1000); prev = now; const t = (now - t0) / 1000;
if (zenbu) { tx = 590; ty = 560; r = mix(HANKEI, 860, ss(0, HIROGE, (now - zenbu) / 1000)); if (!owari && now - zenbu > MIOSAME * 1000) { owari = now; env.fuda(null); env.go(); } if (owari && now - owari > 700) ban = true; }
else { r += (HANKEI - r) * (1 - Math.exp(-dt * 5)); if (anmai) anmai(now); else if (!sawatta) { tx = 156 + Math.sin(t * 0.8) * 56; ty = 590 + Math.sin(t * 0.55) * 84; } }
const k = 1 - Math.exp(-dt * (anmai || !sawatta ? 4.5 : 13)); x += (tx - x) * k; y += (ty - y) * k; sagasu(dt, now); draw(now);
if (ban) for (const b of [kuraB, nakaB, teriB]) b.style.display = 'none';
}
const yomu = (i) => i.decode().catch(() => new Promise((r) => { i.onload = i.onerror = r; i.src = i.src; }));
Promise.all([d.naka, d.te[0], ...d.kao].map((n) => yomu(img(n)))).then(() => { ok = true; if (!ban) { draw(performance.now()); raf = requestAnimationFrame(tick); } });
kg.fillStyle = '#41305c'; kg.fillRect(0, 0, 270, 270);
const KOE = ['ドン！', 'ドン！', 'ドドン！', 'ドン！', 'ドドーン！']; let kazu = 0, tsugiT = 0;
function haneru(n, K, ms) {
const i = img(n), u = st.clientWidth / 1080; if (i === env.layers[n]) return; i.style.transformOrigin = getComputedStyle(env.layers[n]).transformOrigin;
i.animate(K.map(([offset, y, r, sy]) => ({ offset, transform: 'translateY(' + (y * u).toFixed(2) + 'px) rotate(' + r.toFixed(2) + 'deg) scaleY(' + sy + ')', easing: 'ease-in-out' })), { duration: ms });
}
function tataku(hitori) {
if (kazu >= 5) return; clearTimeout(tsugiT); const s = kazu % 2 ? -1 : 1, m = 0.72 + kazu * 0.15, o = kazu === 4, ms = o ? 760 : 460; kazu++;
env.play('taiko', o ? 0.86 : s > 0 ? 1 : 1.16); if (kazu % 2 === 0) env.play('hyoshigi', 1.1); env.fuda({ ji: KOE[kazu - 1], x: 22, y: 65, d: 900 });
haneru('taiko', [[0, 0, 0, 1], [0.12, 3, 0, 0.95], [0.4, 0, 0, 1.04], [1, 0, 0, 1]], 300);
haneru('ashi', [[0, 0, 0, 1], [0.4, -58 * m, 0, 1], [0.8, 0, 0, 1], [1, 0, 0, 1]], ms); haneru('dou', [[0, 0, 0, 1], [0.12, 5, 0, 0.98], [0.44, -46 * m, 1.6 * m * s, 1.03], [0.84, 4, 0, 0.985], [1, 0, 0, 1]], ms);
haneru('atama', [[0, 0, 0, 1], [0.12, 6, -2, 1], [0.46, -56 * m, (3 + 6 * s) * m, 1], [0.84, 3, -1, 1], [1, 0, 0, 1]], ms); haneru('ago', [[0, 0, 0, 1], [0.12, 6, -2, 1], [0.46, -56 * m, (3 + 6 * s) * m - 17 * m, 1], [0.72, -14 * m, 1, 1], [0.84, 3, -1, 1], [1, 0, 0, 1]], ms);
if (env.tsubu) env.tsubu.emit({ fx: o ? 'kami' : 'kira', x: o ? 50 : 17, y: o ? 6 : 74, w: o ? 100 : 16, h: o ? 4 : 12, n: o ? 28 : 5 });
if (o) setTimeout(() => env.go(), 640); else tsugiT = setTimeout(tataku, hitori ? 480 : 1500, true);
}
const yubi = (px, py) => { if (zenbu || !ok) return; sawatta = true; anmai = null; tx = clamp(px * 10.8, 40, 1040); ty = clamp(py * 10.8 - 46, 60, 1000); };
return {
ready() {},
down(step, px, py) { if (step === 1) { tataku(false); return true; } if (!zenbu) t0 = performance.now(); },
move(step, px, py) { if (step !== 1) yubi(px, py); },
up(step, px, py, was) { return step === 1 || was; },
auto(step) { if (step === 1) { tataku(true); return; } if (zenbu) return; sawatta = true; env.play('fuwa'); anmai = (now) => { [tx, ty] = !mita[0] || (mita[0] && now - mita[0] < 900) ? H1 : H2; }; },
finish() { ban = true; for (const b of [kuraB, nakaB, teriB]) b.style.display = 'none'; },
};
}
