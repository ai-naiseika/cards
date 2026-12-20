const K = 0.8, SZ = 864, C = [540, 520], R = 337, INK = '#1b1918', MB = [190, 170, 700, 700], TAU = Math.PI * 2;
const BU = { heiki: [15, 20, 190, 190, 110, 130], bikkuri: [205, 20, 190, 190, 300, 130], niko: [395, 20, 190, 190, 490, 130], kizuchi: [5, 232, 470, 420, 140, 370], kotsu: [630, 14, 400, 156, 830, 92], mishi: [510, 206, 540, 180, 780, 294], hiraita: [484, 396, 590, 206, 775, 498] };
const YA = { shichi: [0, 0, 691, 700, 346, 350], ju: [700, 10, 380, 170, 890, 92], puku: [700, 200, 380, 170, 890, 282], yaketa: [691, 394, 389, 206, 888, 498] };
const AMI = 58, YS = 0.56;
const DAI0 = [540, 486, 1.25], DAI1 = [430, 936, 1];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), bane = (u) => (u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(11 * u)), rnd = (a, b) => a + Math.random() * (b - a);

const menseki = (P) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const naka = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
const fuchi = (P, x, y) => Math.min(...P.map((a, i) => { const b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], u = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(x - a[0] - dx * u, y - a[1] - dy * u); }));
function hashiru(P, h, a) {
const pts = []; let p = h, s = Math.random() < 0.5 ? -1 : 1;
for (let n = 0; n < 60; n++) {
const b = a + s * rnd(0.16, 0.62), l = rnd(20, 54), q = [p[0] + Math.cos(b) * l, p[1] + Math.sin(b) * l]; let best = null; s = -s;
for (let i = 0; i < P.length; i++) {
const c = P[i], d = P[(i + 1) % P.length], rx = q[0] - p[0], ry = q[1] - p[1], sx = d[0] - c[0], sy = d[1] - c[1], k = rx * sy - ry * sx; if (Math.abs(k) < 1e-9) continue;
const t = ((c[0] - p[0]) * sy - (c[1] - p[1]) * sx) / k, u = ((c[0] - p[0]) * ry - (c[1] - p[1]) * rx) / k;
if (t > 1e-6 && t <= 1 && u >= 0 && u < 1 && (!best || t < best.t)) best = { t, i, u, at: [p[0] + rx * t, p[1] + ry * t] };
}
if (best) { pts.push(best.at); return { pts, i: best.i, u: best.u }; }
pts.push(q); p = q;
}
return null;
}
function wakeru(P, h, muki) {
const rs = muki.map((a) => hashiru(P, h, a)); if (rs.some((r) => !r)) return null; rs.sort((a, b) => a.i + a.u - b.i - b.u); const N = P.length;
const P2 = rs.map((r, m) => {
const q = rs[(m + 1) % rs.length], A = r.pts[r.pts.length - 1], B = q.pts[q.pts.length - 1], o = [[h[0], h[1], 1]]; r.pts.slice(0, -1).forEach((p) => o.push([p[0], p[1], 1])); o.push([A[0], A[1], P[r.i][2]]);
if (!(q.i === r.i && q.u > r.u)) { let j = r.i; do { j = (j + 1) % N; o.push(P[j]); } while (j !== q.i); }
o.push([B[0], B[1], 1]); q.pts.slice(0, -1).reverse().forEach((p) => o.push([p[0], p[1], 1])); return o;
});
return { P2, rs, min: Math.min(...P2.map(menseki)) };
}
const yoi = (P, h, n) => { let best = null; for (let i = 0; i < 60; i++) { const a = rnd(0, TAU), w = wakeru(P, h, n === 3 ? [a, a + rnd(1.8, 2.4), a + rnd(3.9, 4.5)] : [a, a + rnd(2.7, 3.6)]); if (w && (!best || w.min > best.min)) best = w; } return best; };
const eda = (p, a, n) => { const o = [p]; let q = p; for (let i = 0; i < n; i++) { const b = a + (i % 2 ? -1 : 1) * rnd(0.2, 0.6), l = rnd(16, 40); q = [q[0] + Math.cos(b) * l, q[1] + Math.sin(b) * l]; o.push(q); } return o; };

function hibi(g, pts, w0, w1, p) {
const L = pts.length - 1, e = L * clamp(p, 0, 1); if (e <= 0) return; const l = [], r = [];
for (let i = 0; i <= Math.ceil(e); i++) { const k = Math.min(i, e), j = Math.min(L - 1, Math.floor(k)), a = pts[j], b = pts[j + 1], u = k - j, x = mix(a[0], b[0], u), y = mix(a[1], b[1], u), o = pts[Math.max(0, j - (u ? 0 : 1))], d = Math.hypot(b[0] - o[0], b[1] - o[1]) || 1, w = (i >= e && p < 1 ? 0.4 : mix(w0, w1, k / L) * (i % 2 ? 1.18 : 0.8)) / 2, nx = -(b[1] - o[1]) / d * w, ny = (b[0] - o[0]) / d * w; l.push([x + nx, y + ny]); r.push([x - nx, y - ny]); }
g.beginPath(); l.concat(r.reverse()).forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill();
}

export function create(env) {
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
const [view, g] = sheet(SZ, SZ), box = document.createElement('div'), mae = env.layers[env.d.mae], img = env.layers.mochi.querySelector('img'), bu = env.layers.bu.querySelector('img'), yaki = env.layers.yaki.querySelector('img'), WAN = env.d.wan;
view.className = 'nuri'; box.className = 'layer full'; box.appendChild(view); env.stage.insertBefore(box, mae && mae.parentElement === env.stage ? mae : null); g.imageSmoothingQuality = 'high';
let T = 0, raf = 0, last = 0, ugoki = 0, yaku = 0, kaeshi = 0, yaketa = 0, itta = false, yotei = [], P = [], uchi = [], suji = [], kake = null, aku = 0, te = null, ten = null, tobu = 0, owari = 0;
const marui = () => Array.from({ length: 48 }, (_, i) => [C[0] + Math.cos(i / 48 * TAU) * R, C[1] + Math.sin(i / 48 * TAU) * R, 0]);
const yomu = Promise.all([img, bu, yaki].map((i) => (i.decode ? i.decode().catch(() => {}) : 0)));

function part(n, x, y, s = 1, r = 0, a = 1) { const im = BU[n] ? bu : yaki, [bx, by, w, h, cx, cy] = BU[n] || YA[n], k = im.naturalWidth / 1080; if (!k || a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(r); g.scale(s, s); g.drawImage(im, bx * k, by * k, w * k, h * k, bx - cx, by - cy, w, h); g.restore(); }
const maru = (x, y, r, a, ry = r) => { g.fillStyle = 'rgba(80,36,8,' + a + ')'; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, TAU); g.fill(); };
function omochi(c, t) { c.drawImage(img, ...MB); c.save(); c.beginPath(); c.arc(C[0], C[1], 330, 0, TAU); c.clip(); c.fillStyle = INK; for (const s of suji) hibi(c, s.p, s.w, s.e, seg(t, s.t, s.t + s.d)); c.restore(); }
function ita(Q, men, yoko) {
const xs = Q.map((p) => p[0]), ys = Q.map((p) => p[1]), x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 14, w0 = Math.max(...xs) + 34 - x0, h0 = Math.max(...ys) + 46 - y0, [c, b] = sheet(w0 * K, h0 * K);
const michi = (ox, oy) => { b.beginPath(); Q.forEach((p) => b.lineTo(p[0] + ox, p[1] + oy)); b.closePath(); }; b.setTransform(K, 0, 0, K, -x0 * K, -y0 * K); b.lineJoin = 'round';
michi(10, 30); b.fillStyle = 'rgba(80,24,8,.3)'; b.fill(); michi(0, 17); b.fillStyle = yoko; b.fill(); b.strokeStyle = INK; b.lineWidth = 11; b.stroke(); b.save(); michi(0, 0); b.clip(); men(b, x0, y0, w0, h0); b.restore();
b.fillStyle = INK; const N = Q.length, s0 = Math.max(0, Q.findIndex((p, i) => p[2] && !Q[(i + N - 1) % N][2])); let run = [];
for (let i = 0; i <= N; i++) { const q = Q[(s0 + i) % N]; run.push(q); if (!q[2] || i === N) { if (run.length > 1) hibi(b, run, 11, 9, 1); run = []; } }
return { c, x0, y0, w0, h0 };
}
const shiro = (b, x, y, w, h) => { b.fillStyle = '#fffdf7'; b.fillRect(x, y, w, h); omochi(b, 1e9); };
function kakera(Q) {
const cx = Q.reduce((s, p) => s + p[0], 0) / Q.length, cy = Q.reduce((s, p) => s + p[1], 0) / Q.length, dx = cx - C[0], dy = cy - C[1], l = Math.hypot(dx, dy) || 1;
return { Q, omote: ita(Q, shiro, '#ddd5c4'), ura: null, cx, cy, hx: cx + dx / l * 74, hy: cy + dy / l * 74, ax: C[0] + dx * YS + dx / l * 34, ay: C[1] + dy * YS + dy / l * 34, muki: Math.atan2(dy, dx), r: Math.max(...Q.map((p) => Math.hypot(p[0] - cx, p[1] - cy))), m: rnd(0.05, 0.12) * (Math.random() < 0.5 ? -1 : 1), t: 0, wan: 0, f: 0 };
}
function yakime(k) {
const c2 = Math.cos(2 * k.muki), s2 = Math.sin(2 * k.muki), utsu = ([x, y, h]) => { const u = x - k.cx, v = y - k.cy; return [k.cx + u * c2 + v * s2, k.cy + u * s2 - v * c2, h]; }, Q = k.Q.map(utsu).reverse(); Q.forEach((q, i) => { q[2] = k.Q[(2 * k.Q.length - 2 - i) % k.Q.length][2]; });
k.ura = ita(Q, (b, x, y, w, h) => {
b.fillStyle = '#fff1d2'; b.fillRect(x, y, w, h);
for (let i = 0; i < 6; i++) { const a = rnd(0, TAU), d = rnd(0, 0.6) * k.r, r = rnd(0.35, 0.6) * k.r, px = k.cx + Math.cos(a) * d, py = k.cy + Math.sin(a) * d, f = b.createRadialGradient(px, py, 0, px, py, r); f.addColorStop(0, 'rgba(222,140,52,.62)'); f.addColorStop(0.6, 'rgba(232,160,74,.4)'); f.addColorStop(1, 'rgba(240,180,96,0)'); b.fillStyle = f; b.fillRect(x, y, w, h); }
b.lineCap = 'round'; b.strokeStyle = 'rgba(122,62,20,.78)'; b.lineWidth = 13;
for (const [ox, oy] of [[k.ax, 0], [k.ay, 1]]) for (let i = -5; i <= 5; i++) {
const z = (Math.round((ox - C[oy]) / AMI) + i) * AMI + C[oy], o = (z - ox) / YS; b.setLineDash([rnd(60, 150), rnd(14, 34), rnd(90, 200), rnd(14, 40)]); b.beginPath();
for (const e of [-400, 400]) { const [px, py] = utsu(oy ? [k.cx + e, k.cy + o] : [k.cx + o, k.cy + e]); b.lineTo(px, py); } b.stroke();
}
}, '#dfae68');
let d = -1; for (let i = 0; i < 240; i++) { const r = Math.sqrt(i / 240) * k.r, x = k.cx + Math.cos(i * 2.4) * r, y = k.cy + Math.sin(i * 2.4) * r, e = naka(Q, x, y) ? fuchi(Q, x, y) : 0; if (e > d) { d = e; k.px = x - k.cx; k.py = y - k.cy; } }
k.pr = Math.min(150, d * 1.28);
}
function fukura(k, p, saki) {
const r = Math.min(k.pr, saki) * p; if (r < 10) return; const kata = new Path2D(); g.save(); g.globalAlpha *= seg(p, 0.12, 0.5); g.translate(k.px, k.py - r * 0.1);
for (let i = 0; i < 36; i++) { const a = i / 36 * TAU, q = r * (1 + 0.06 * Math.sin(a * 3 + k.m * 50) + 0.03 * Math.sin(a * 5 + k.m * 90 + T * 2.6)); kata.lineTo(Math.cos(a) * q, Math.sin(a) * q); } kata.closePath();
const f = g.createRadialGradient(-r * 0.3, -r * 0.36, r * 0.1, 0, 0, r * 1.12); f.addColorStop(0, '#fffefa'); f.addColorStop(0.62, '#fff3d9'); f.addColorStop(1, '#dfbd88'); g.fillStyle = f; g.fill(kata); g.save(); g.clip(kata);
const b = g.createRadialGradient(r * 0.14, r * 0.12, 0, r * 0.14, r * 0.12, r * 0.74); b.addColorStop(0, 'rgba(206,120,38,.9)'); b.addColorStop(0.55, 'rgba(226,150,62,.62)'); b.addColorStop(1, 'rgba(240,180,96,0)'); g.fillStyle = b; g.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4);
g.rotate(2 * k.muki); g.lineCap = 'round'; g.strokeStyle = 'rgba(122,62,20,.62)'; g.lineWidth = r * 0.085; for (const s of [-1, 1]) for (const q of [0, 1]) { g.save(); if (q) g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(-r * 0.62, s * r * 0.3); g.quadraticCurveTo(0, s * r * 0.52, r * 0.62, s * r * 0.3); g.stroke(); g.restore(); } g.restore();
g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = r * 0.1; g.beginPath(); g.arc(0, 0, r * 0.74, 3.55, 4.4); g.stroke(); g.strokeStyle = INK; g.lineWidth = 12 * Math.min(1, p); g.stroke(kata); g.restore();
}
const puku = (t) => (t <= 0 ? 0 : t < 0.5 ? 0.24 * io(t / 0.5) : 0.24 + 0.76 * bane((t - 0.5) / 1.1));
function shichirin() {
const a = seg(T, yaku + 0.12, yaku + 0.62), z = owari ? io(seg(T, owari, owari + 0.6)) : 0, u = z || (1 - a) * (1 - a), x = C[0], y = C[1] - 1250 * u; if (a <= 0 || z >= 1) return;
const s = 1 + 0.2 * Math.min(1, u * 4), d = a >= 1 && !z ? bane((T - yaku - 0.62) / 0.5) : 1; maru(x + 10 + 60 * u, y + 24 + 190 * Math.min(1, u * 4), 338 * s, 0.32); part('shichi', x, y, s * (0.97 + 0.03 * d));
const n = 0.12 + 0.05 * Math.sin(T * 7) + 0.03 * Math.sin(T * 17), h = g.createRadialGradient(x, y, 30, x, y, 250 * s); h.addColorStop(0, 'rgba(255,214,120,' + n + ')'); h.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = h; g.beginPath(); g.arc(x, y, 250 * s, 0, TAU); g.fill();
}
function kemuri() {
if (!yaku || owari || T < yaku + 1) return;
for (let i = 0; i < 4; i++) { const u = (T * 0.42 + i * 0.25) % 1, x = C[0] + [-120, 70, -20, 150][i] + Math.sin(T * 1.3 + i * 2) * 22, y = C[1] + [40, -60, 110, 60][i] - u * 190, r = 34 + 70 * u, f = g.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, 'rgba(255,255,255,' + 0.3 * Math.sin(u * Math.PI) + ')'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2); }
}
function egaku() {
g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SZ, SZ); g.setTransform(K, 0, 0, K, 0, 0); const u = uchi[uchi.length - 1], U0 = uchi[0], at = u ? T - u.t : -1;
if (!kake) { const f = at > 0.13 ? Math.exp(-(at - 0.13) * 11) * Math.cos((at - 0.13) * 60) : 0, b = uchi.length > 2 && at > 0.35 ? Math.sin(T * 90) * 3.5 : 0; maru(C[0] + 10, C[1] + 26, 334, 0.3); g.save(); g.translate(C[0] + b, C[1] + f * 7); g.scale(1 + f * 0.022, 1 - f * 0.022); g.translate(-C[0], -C[1]); if (img.naturalWidth) omochi(g, T); g.restore(); }
else {
const e = bane(seg(T, aku, aku + 1.1)); if (yaku) shichirin();
for (const k of kake.slice().sort((a, b) => a.t - b.t)) {
let x = mix(k.cx, k.hx, e), y = mix(k.cy, k.hy, e), s = 1 + Math.sin(seg(T, aku, aku + 0.4) * Math.PI) * 0.06, r = k.m * e;
if (yaku) { const v = seg(T, yaku, yaku + 0.95), q = io(v), h = Math.sin(v * Math.PI); x = mix(x, k.ax, q); y = mix(y, k.ay, q) - 70 * h; s = mix(1, YS, q) * (1 + 0.34 * h); }
const f = k.f ? seg(T, k.f, k.f + 0.42) : 0, hu = k.f ? T - k.f - 0.42 : 0, M = f < 0.5 ? k.omote : k.ura; if (f > 0 && f < 1) { y -= 60 * Math.sin(f * Math.PI); s *= 1 + 0.26 * Math.sin(f * Math.PI); }
let saki = 999, fuku = puku(hu);
if (te && te.k === k) { x = te.x; y = te.y; s *= 1.08; k.from = [x, y]; }
if (k.t) {
const v = seg(T, k.t, k.t + 0.5), q = io(v), f = k.from || [x, y], W = WAN[k.wan], n = seg(T, k.t + 0.5, k.t + 1.3); x = mix(f[0], W[0], q); y = mix(f[1], W[1], q) - Math.sin(v * Math.PI) * 90; s = mix(s, Math.min(0.62, 106 / k.r), q) * (1 + 0.2 * Math.sin(v * Math.PI)); saki = mix(150, 100 / Math.min(0.62, 106 / k.r) - Math.hypot(k.px, k.py), q); fuku *= 1 - 0.1 * q; r += k.m * 2 * q;
if (v >= 1) { for (const o of [0, 0.22]) { const z = seg(n, o, o + 0.7); if (z > 0 && z < 1) { g.strokeStyle = 'rgba(225,160,140,' + (1 - z) * 0.9 + ')'; g.lineWidth = 6 * (1 - z) + 1; g.beginPath(); g.ellipse(W[0], W[1], 56 + 46 * z, 54 + 44 * z, 0, 0, TAU); g.stroke(); } } y += Math.sin(n * 9) * 5 * (1 - n); s *= 1 + Math.sin(n * 9) * 0.05 * (1 - n); }
}
g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); if (f > 0 && f < 1) { g.rotate(k.muki); g.scale(1, Math.max(0.05, Math.abs(Math.cos(f * Math.PI)))); g.rotate(-k.muki); } g.drawImage(M.c, M.x0 - k.cx, M.y0 - k.cy, M.w0, M.h0); if (fuku) fukura(k, fuku, saki); g.restore();
}
}
kemuri();
const j = U0 ? seg(T, U0.t + 0.13, U0.t + 0.75) : 0, up = Math.sin(j * Math.PI), ure = owari || yaketa, hop = ure ? Math.abs(Math.sin((T - ure) * 5)) * 26 * Math.exp(-(T - ure) * 0.8) : 0, x = mix(DAI0[0], DAI1[0], j), y = mix(DAI0[1], DAI1[1], j), s = mix(DAI0[2], DAI1[2], j);
maru(x + 5, y + 78 * s, 62 * s * (1 - 0.4 * up), 0.28, 12 * s); part(ure ? 'niko' : j > 0 ? 'bikkuri' : 'heiki', x, y - up * 250 - hop, s, -j * TAU + Math.sin(T * 2) * 0.03);
if (!U0) part('kizuchi', 398, 944, 0.8, -0.705);
else if (!kake && at < 0.75) { const d = seg(at, 0, 0.13), k = 1 - d * d + io(seg(at, 0.26, 0.5)); part('kizuchi', u.x + 80 * k, u.y - 118 * k, 1 + 0.16 * k, 0.4 * k, 1 - seg(at, 0.5, 0.75)); }
if (u && at > 0.13 && !kake) {
const q = at - 0.13, b = seg(q, 0, 0.25); part(uchi.length > 2 ? 'mishi' : 'kotsu', 540, 100, bane(Math.min(1, q * 3)), -0.05, 1 - seg(q, 0.55, 0.8)); g.strokeStyle = INK; g.lineCap = 'round';
if (b < 1) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + u.x, o = 96 + 60 * b, o2 = o + 38 * (1 - b); g.lineWidth = 12 * (1 - b); g.beginPath(); g.moveTo(u.x + Math.cos(a) * o, u.y + Math.sin(a) * o); g.lineTo(u.x + Math.cos(a) * o2, u.y + Math.sin(a) * o2); g.stroke(); }
}
const ji = (n, t, x, y, r = 0, d = 1.3) => { if (t && T > t && T < t + d + 0.25) part(n, x, y, bane(Math.min(1, (T - t) * 2.4)), r, 1 - seg(T, t + d, t + d + 0.25)); };
ji('hiraita', kake && aku, 690, 893); ji('ju', yaku && yaku + 0.95, 540, 92, -0.05, 0.8); ji('puku', kake && Math.max(...kake.map((k) => (k.f && T > k.f + 0.9 ? k.f + 0.9 : 0))), 540, 92, -0.04, 0.7); ji('yaketa', yaketa, 690, 893);
}

function tataku(x, y) {
const n = uchi.length, u = uchi[n - 1]; if (n > 2 || kake || (u && T - u.t < 0.3)) return; const m = Math.min(1, 258 / (Math.hypot(x - C[0], y - C[1]) || 1)); let h = [C[0] + (x - C[0]) * m, C[1] + (y - C[1]) * m];
const kizu = (p, w, e, o, d) => suji.push({ p, w, e, t: T + 0.13 + o, d });
if (n < 2) {
let Q = P[0]; if (n) for (let i = 0; i < 900; i++) { const r = Math.sqrt(i) * 15, q = [h[0] + Math.cos(i * 2.4) * r, h[1] + Math.sin(i * 2.4) * r]; if (Math.hypot(q[0] - C[0], q[1] - C[1]) > 262) continue; const f = P.find((c) => menseki(c) > Math.PI * R * R * 0.3 && naka(c, ...q) && fuchi(c, ...q) > 30); if (f) { h = q; Q = f; break; } }
const w = yoi(Q, h, n ? 2 : 3); if (!w) return; P = P.filter((c) => c !== Q).concat(w.P2);
for (const r of w.rs) { const z = [h].concat(r.pts); kizu(z, 17, 8, 0, 0.3); for (let i = 1; i < z.length - 1; i++) if (Math.random() < 0.42) kizu(eda(z[i], Math.atan2(z[i][1] - h[1], z[i][0] - h[0]) + (Math.random() < 0.5 ? -1 : 1) * rnd(0.6, 1.2), 2 + Math.floor(rnd(0, 3))), 7, 1, 0.3 * i / z.length, 0.22); }
} else for (let i = 0; i < 7; i++) kizu(eda(h, i / 7 * TAU + rnd(-0.2, 0.2), 3 + Math.floor(rnd(0, 4))), 13, 1, 0, 0.3);
uchi.push({ x: h[0], y: h[1], t: T, on: false });
}
function tsugi() {
if (uchi.length !== 1) { tataku(C[0] + rnd(-130, 130), C[1] + rnd(-40, 150)); return; }
const c = P.slice().sort((a, b) => menseki(b) - menseki(a))[0]; tataku(c.reduce((s, q) => s + q[0], 0) / c.length, c.reduce((s, q) => s + q[1], 0) / c.length);
}
function hiraku() {
kake = P.map(kakera); let best = 1e9, b = null; aku = T; env.stage.removeEventListener('pointerdown', osu);
const narabi = (a, r) => { if (!r.length) { const s = a.reduce((v, w, i) => v + Math.hypot(kake[i].cx - WAN[w][0], kake[i].cy - WAN[w][1]), 0); if (s < best) { best = s; b = a; } } r.forEach((w) => narabi(a.concat(w), r.filter((q) => q !== w))); };
narabi([], [0, 1, 2, 3]); kake.forEach((k, i) => { k.wan = b[i]; });
}
const doko = (e) => { const b = env.stage.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 1080, (e.clientY - b.top) / b.height * 1080]; };
const osu = (e) => tataku(...doko(e));
function hajimeru(p) { if (uchi.length) return; P = [marui()]; env.stage.addEventListener('pointerdown', osu); if (p) tataku(p[0], p[1]); else tsugi(); ugokasu(); }

const ato = (s, fn) => yotei.push([T + s, fn]), chikai = (a, x, y, p, q) => a.slice().sort((k, n) => Math.hypot(k[p] - x, k[q] - y) - Math.hypot(n[p] - x, n[q] - y))[0];
function noseru() { yaku = ugoki = T; ato(0.6, () => env.play('land', 0.9)); ato(0.95, () => { env.play('ju'); ugoki = T; env.go(); }); }
function kaesu(x, y) {
const k = chikai(kake.filter((q) => !q.f), x, y, 'ax', 'ay'); if (!k || (kaeshi && T - kaeshi < 0.12)) return; yakime(k); k.f = kaeshi = ugoki = T; env.play('fuwa', 1.3);
const n = kake.filter((q) => q.f).length; ato(0.4, () => env.play('ju', 1.1)); ato(0.92, () => env.play('pop', 0.62 + n * 0.09)); if (n === 4) ato(1.75, () => { yaketa = ugoki = T; env.stage.removeEventListener('pointerdown', osu2); env.play('chin'); env.go(); });
}
const osu2 = (e) => kaesu(...doko(e));
function yakihajime(p) { if (kaeshi || !yaku) return; env.stage.addEventListener('pointerdown', osu2); kaesu(...(p || C)); ugokasu(); }

function ugokasu() { if (raf) return; last = performance.now(); ugoki = T; raf = requestAnimationFrame(koma); }
function koma(n) {
raf = requestAnimationFrame(koma); if (n - last < 30) return; T += document.hidden ? 0 : Math.min(0.06, (n - last) / 1000); last = n; const u = uchi[uchi.length - 1];
if (u && !u.on && T - u.t >= 0.13) { u.on = true; env.play('kotsu', 0.92 + uchi.length * 0.1); if (uchi.length === 1) env.play('pyon', 1.2); env.play(uchi.length > 2 ? 'garasu' : 'kachi', 0.8); }
if (!kake && u) { if (uchi.length < 3 && T - u.t > 1.25) tsugi(); else if (uchi.length > 2 && T - u.t > 0.95) { hiraku(); env.play('pon', 0.9); env.play('hakoake', 1.1); } }
if (yotei.length) { const n = yotei.filter((q) => T >= q[0]); if (n.length) { yotei = yotei.filter((q) => T < q[0]); n.forEach((q) => q[1]()); } }
if (kake && !yaku && T - aku > 1.5) noseru(); else if (kaeshi && T - kaeshi > 1.35 && kake.some((k) => !k.f)) kaesu(...C);
if (owari && !itta && T - owari > 0.42) { itta = true; env.go(); }
if (tobu && !owari) { let all = true; for (const k of kake) { if (!k.ok && T >= k.t + 0.5) { k.ok = true; env.play('mizu', 1 + 0.12 * k.wan); } all = all && k.ok; } if (all) { owari = ugoki = T; env.play('poyon', 1.2); } }
egaku(); if (kake && !te && T - ugoki > 12) { cancelAnimationFrame(raf); raf = 0; }
}
function okuru(k0) { tobu = T; te = null; kake.sort((a, b) => (b === k0) - (a === k0)); kake.forEach((k, i) => { k.t = T + 0.01 + i * 0.3; }); env.play('fuwa', 1.1); ugokasu(); }
const dore = ([x, y]) => chikai(kake, x, y, 'ax', 'ay');
yomu.then(() => { if (!raf && !kake) egaku(); });
return {
down(step, x, y) { ten = [x * 10.8, y * 10.8]; te = null; },
move(step, x, y) { if (step < 2 || !kake || tobu || !ten) return; if (!te) { te = { k: dore(ten) }; env.play('poyon', 1.3); ugokasu(); } te.x = te.k.ax + x * 10.8 - ten[0]; te.y = te.k.ay + y * 10.8 - ten[1]; },
up(step, x, y, was) {
if (!step) { if (uchi.length) return true; if (was) hajimeru([x * 10.8, y * 10.8]); return was; }
if (step === 1) { if (kaeshi) return true; if (was) yakihajime([x * 10.8, y * 10.8]); return was; }
if (!kake || tobu) return true; if (!te) return false;
const k = te.k, d = WAN.map((w, i) => [Math.hypot(w[0] - x * 10.8, w[1] - y * 10.8), i]).sort((a, b) => a[0] - b[0])[0]; if (d[0] < 230) { kake.find((q) => q.wan === d[1]).wan = k.wan; k.wan = d[1]; } okuru(k); return true;
},
auto(step) { if (!step) hajimeru(ten); else if (step === 1) yakihajime(ten); else if (kake && !tobu) okuru(ten ? dore(ten) : kake[0]); },
finish() { cancelAnimationFrame(raf); yomu.then(() => { P = [marui()]; uchi = []; suji = []; [[470, 560], [640, 430], [520, 470]].forEach(([x, y]) => { tataku(x, y); T += 2; }); hiraku(); T += 3; yaku = T; kake.forEach((k) => { yakime(k); k.f = T; }); T += 5; tobu = T; kake.forEach((k) => { k.t = T; }); T += 3; owari = yaketa = T - 20; egaku(); }); },
};
}
