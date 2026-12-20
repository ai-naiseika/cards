const N = 9, S = 0.8, TOOI = 2100, YAMA = 15, rd = (d) => d * Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const HI = [-0.42, -0.5, 0.757], TSUYA = [-0.224, -0.267, 0.937];
const SEN = ['#aebfd4', '#d9ad55'], FUCHI = ['#c9d6e6', '#e7bf66'], TERI = ['214,230,255,', '255,236,190,'];

export function create(env) {
const d = env.d, [KX, KY] = d.ka, [R0, R1] = d.r, [A0, A1] = d.a, [HX, HY, HW, HH] = d.hako, T = (A1 - A0) / N / 2, PX = (n) => Math.round(n * S);
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, img = (n) => env.layers[n].querySelector('img');
const [c, g] = sheet(PX(1080), PX(1080)), box = document.createElement('div'); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[d.mae]);
const hira = (q, a, b, r0 = R0, r1 = R1) => { q.beginPath(); q.arc(0, 0, r1, rd(a), rd(b)); q.arc(0, 0, r0, rd(b), rd(a), true); q.closePath(); };
const pw = PX(R1 - R0) + 2, ph = Math.ceil(2 * R1 * Math.tan(rd(T / 2 + 0.16)) * S) + 2, taira = Array.from({ length: N * 2 + 1 }, (_, i) => [Math.cos(rd(A0 + T * i)) * R1, Math.sin(rd(A0 + T * i)) * R1]), det = R1 * R1 * Math.sin(rd(T));
const kiru = (im) => Array.from({ length: N * 2 }, (_, i) => { const [k, q] = sheet(pw, ph), m = A0 + T * (i + 0.5); q.setTransform(S, 0, 0, S, 1 - R0 * S, ph / 2); q.rotate(rd(-m)); q.drawImage(im, HX - KX, HY - KY, HW, HH); q.globalCompositeOperation = 'destination-in'; hira(q, m - T / 2 - 0.12, m + T / 2 + 0.12); q.fill(); return k; });
let KAMI = [], OYA = null;
function ougi(p, th) {
const C = Math.cos(rd(th)), Sn = Math.sin(rd(th)), up = Math.abs(Sn), w = [], P = []; let a = A0;
for (let j = 0; j < N; j++) w.push(ss(j / (N + 0.8), (j + 1.8) / (N + 0.8), p));
for (let i = 0; i <= N * 2; i++) {
const z = i % 2 ? YAMA : -YAMA, X = Math.cos(rd(a)) * R1, Y = Math.sin(rd(a)) * R1, x = X * C + z * Sn, zz = z * C - X * Sn, k = TOOI / (TOOI - zz); P.push({ x: x * k, y: Y * k, v: [x, Y, zz] });
if (i < N * 2) { const u = w[i >> 1]; a += T * u + 0.17 * (1 - u); }
}
g.save(); g.translate(KX, KY);
for (const k of [1, 2, 3]) { g.fillStyle = 'rgba(0,0,0,' + (0.17 - 0.05 * up) + ')'; g.beginPath(); g.moveTo(k * 3, k * 5); for (const e of P) g.lineTo(e.x * (1 + k * 0.006) + k * 3 + up * 16, e.y + k * 5 + up * (26 + k * 10)); g.closePath(); g.fill(); }
const sao = (e, h, fn) => { g.save(); g.rotate(Math.atan2(e.y, e.x)); g.scale(Math.hypot(e.x, e.y) / R1, h); fn(); g.restore(); };
const oyabone = (e) => { if (OYA && OYA.naturalWidth) sao(e, 1 - 0.4 * up, () => g.drawImage(OYA, -21, -19, 604, 38)); };
const hashi = [P[0], P[N * 2]]; if (Sn < -0.02) hashi.reverse(); oyabone(hashi[0]);
for (let j = 0; j < N; j++) sao(P[j * 2 + 1], 1 - 0.6 * up, () => {
g.beginPath(); for (const [x, y] of [[16, -5.5], [R0 + 14, -9.5], [R0 + 14, 9.5], [16, 5.5]]) g.lineTo(x, y); g.closePath(); g.fillStyle = '#1c110c'; g.fill(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 1; g.stroke();
g.beginPath(); g.moveTo(40, -4); g.lineTo(R0 + 10, -7); g.strokeStyle = SEN[C < 0 ? 1 : 0]; g.lineWidth = 1.8; g.stroke(); g.beginPath(); g.moveTo(60, 2); g.lineTo(R0 + 8, 4); g.strokeStyle = 'rgba(255,224,190,.16)'; g.lineWidth = 3; g.stroke();
});
const jun = Array.from({ length: N * 2 }, (_, i) => i); if (up > 0.02) jun.sort((i, j) => P[i].v[2] + P[i + 1].v[2] - P[j].v[2] - P[j + 1].v[2]);
for (const i of jun) {
let A = P[i], B = P[i + 1], n = i; const men = A.x * B.y - B.x * A.y < 0 ? 1 : 0; if (men) { [A, B] = [B, A]; n = N * 2 - 1 - i; }
const E = taira[n], F = taira[n + 1], u = w[i >> 1], K = KAMI[men]; if (!K) continue;
const V = A.v, W = B.v, o = [V[1] * W[2] - V[2] * W[1], V[2] * W[0] - V[0] * W[2], V[0] * W[1] - V[1] * W[0]], l = Math.hypot(...o) || 1, dot = (q) => (o[0] * q[0] + o[1] * q[1] + o[2] * q[2]) / l, hi = dot(HI) - HI[2], te = Math.pow(Math.max(0, dot(TSUYA)), 40);
g.save(); g.transform((A.x * F[1] - B.x * E[1]) / det, (A.y * F[1] - B.y * E[1]) / det, (B.x * E[0] - A.x * F[0]) / det, (B.y * E[0] - A.y * F[0]) / det, 0, 0);
const f = A0 + T * n; g.save(); g.rotate(rd(f + T / 2)); g.drawImage(K[n], R0 - 1 / S, -ph / 2 / S, pw / S, ph / S); g.restore();
hira(g, f - 0.04, f + T + 0.04); g.fillStyle = 'rgba(0,0,0,' + clamp(-hi * (0.5 + 0.35 * up) + (i % 2) * 0.4 * (1 - u), 0, 0.75).toFixed(3) + ')'; g.fill(); g.fillStyle = 'rgba(' + TERI[men] + clamp(hi * 0.16 + te * 0.11 + up * te * 0.3, 0, 0.5).toFixed(3) + ')'; g.fill();
hira(g, f, f + T, R1 - 2.5, R1); g.fillStyle = FUCHI[men]; g.fill(); hira(g, f, f + T, R0, R0 + 2); g.fill(); g.restore();
g.beginPath(); g.moveTo(B.x * R0 / R1, B.y * R0 / R1); g.lineTo(B.x, B.y); g.strokeStyle = i % 2 ? 'rgba(255,236,200,.26)' : 'rgba(0,0,0,.42)'; g.lineWidth = 1.5; g.stroke();
}
oyabone(hashi[1]);
g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fillStyle = '#2a1608'; g.fill(); const z = g.createRadialGradient(-4, -4, 1, 0, 0, 11); z.addColorStop(0, '#fff6d2'); z.addColorStop(0.45, '#e2b34e'); z.addColorStop(1, '#7d5218'); g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fillStyle = z; g.fill(); g.restore();
}

let p = 0.2, pm = 0.2, pv = 0, th = 0, tm = 0, tv = 0, dan = 0, ok = false, last = 0, from = null, owatta = false, oto = 0, dirty = true, raf = 0, machi = false; const t0 = performance.now();
function draw() {
if (!ok) return; g.setTransform(S, 0, 0, S, 0, 0); g.clearRect(0, 0, 1080, 1080); ougi(p, th);
env.layers[d.yami].style.opacity = ss(0.2, 0.75, (1 + Math.cos(rd(th))) / 2).toFixed(3);
}
function tick(now) {
raf = requestAnimationFrame(tick); if (document.hidden) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000); if (dt < 0.012) return; last = now;
if (dan === 0 && !from && !machi && pm < 0.3) pm = 0.2 + Math.max(0, Math.sin((now - t0) / 900)) * 0.04;
if (Math.abs(pm - p) + Math.abs(pv) < 0.0006 && Math.abs(tm - th) + Math.abs(tv) < 0.1) { if (!dirty) return; dirty = false; p = pm; th = tm; pv = tv = 0; } else dirty = true;
for (let i = 0; i < 2; i++) {
const h = dt / 2, e = 1 - Math.exp(-h * 24);
if (from) { const p1 = p + (pm - p) * e, t1 = th + (tm - th) * e; pv = (p1 - p) / h; tv = (t1 - th) / h; p = p1; th = t1; } else { pv += ((pm - p) * 46 - pv * 13) * h; p = clamp(p + pv * h, 0, 1); tv += ((tm - th) * 52 - tv * 12.6) * h; th += tv * h; }
}
draw();
const n = Math.floor(p * N); if (n !== oto && dan === 0 && (from || machi)) { oto = n; env.play('kotsu', 1.25 + n * 0.06); }
if (from || !machi) return;
if (dan === 0 ? p > 0.985 : Math.abs(th - tm) < 14) { machi = false; dan++; env.go(); }
}
Promise.all([...d.men, d.oya].map((n) => img(n).decode().catch(() => {}))).then(() => { OYA = img(d.oya); KAMI = d.men.map((n) => kiru(img(n))); ok = true; draw(); });
if (!env.reduced) raf = requestAnimationFrame(tick);
const kaku = (x, y) => Math.atan2(y * 10.8 - KY, x * 10.8 - KX) * 180 / Math.PI;
const oku = (x, y) => { from = { x, y, a: kaku(x, y), p: pm, t: tm }; };
function ugoku(x, y) {
if (!from) return; const dx = x - from.x;
if (dan === 0) { const k = kaku(x, y), far = Math.hypot(x * 10.8 - KX, y * 10.8 - KY) > 130 && k < 0 && from.a < 0; pm = clamp(from.p + (far ? (k - from.a) / (A1 - A0 - 8) : dx / 70), 0.03, 1); if (pm > 0.93) pm = 1; } else tm = from.t + clamp(dx / 52, -1, 1) * 180;
}
const at = (e) => { const r = env.stage.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
env.stage.addEventListener('pointerdown', (e) => { if (owatta) oku(...at(e)); }); env.stage.addEventListener('pointermove', (e) => { if (owatta) ugoku(...at(e)); });
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) env.stage.addEventListener(n, () => { if (owatta && from) { from = null; tm = Math.round(tm / 180) * 180; } });
const kaesu = (muki) => { tm = muki * 180; machi = true; env.play('kaze', 1.4); };
return {
ready(step) { if (step === 2) owatta = true; },
down(step, x, y) { oku(x, y); }, move(step, x, y) { ugoku(x, y); },
up(step, x, y, was) { from = null; if (dan === 0) { if (was && pm > 0.5) { pm = 1; machi = true; } return was; } if (!was) return false; if (Math.abs(tm) > 62) kaesu(Math.sign(tm)); else tm = 0; return true; },
auto() { from = null; if (dan === 0) { pm = 1; machi = true; } else kaesu(1); },
finish() { cancelAnimationFrame(raf); p = pm = 1; th = tm = 180; dan = 2; const f = () => (ok ? draw() : setTimeout(f, 60)); f(); },
};
}
