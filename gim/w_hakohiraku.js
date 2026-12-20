const { sin, cos, min, max, PI, hypot } = Math, clamp = (v, a, b) => max(a, min(b, v)), lerp = (a, b, u) => a + (b - a) * u, io = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, kan = (u, a, b) => clamp((u - a) / (b - a), 0, 1);
const A = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], wa = (a, s, b, c) => [a[0] * s + b[0] * c, a[1] * s + b[1] * c, a[2] * s + b[2] * c];
const R = PI / 180, HIKARI = [-0.42, 0.70, 0.58], KUSA = 0.5, NB = 7;

export function create(env) {
const { cam: [CY, CZ, TH, FW], T, at, net, yuka, z: [Z0, Z1, Z2, SI, Y0], oku, teipu: [TW, T1, T2, QM] } = env.d, st = env.stage, S = sin(TH), C = cos(TH), CAM = [0, CY, CZ], YUKA = -T;
const nl = hypot(...HIKARI), L0 = HIKARI.map((v) => v / nl), LS = Array.from({ length: NB }, (_, i) => { const a = i * 2.4, r = 0.085 * Math.sqrt(i / NB), v = [L0[0] + cos(a) * r, L0[1], L0[2] + sin(a) * r], l = hypot(...v); return v.map((x) => x / l); });
const box = document.createElement('div'); box.className = 'layer full'; box.style.zIndex = '0'; st.insertBefore(box, env.layers.tako);
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; Object.assign(c.style, { position: 'absolute', left: '0', top: '0', width: '100%', height: '100%' }); return c; };
const ita = (w, h, oya = box) => { const e = document.createElement('div'); Object.assign(e.style, { position: 'absolute', left: '0', top: '0', width: w + 'px', height: h + 'px', transformOrigin: '0 0', display: 'none' }); oya.appendChild(e); return { e, w, h }; };
let F = FW * Z0, SH = Y0, ok = false, raf = 0, mode = 'mae', now = [0, 0], drag = null, busy = false, ban = 0, hi = [0, 0, 0, 0, 0, 0], oto = 0;

const utsusu = (p, f, sh, m) => { const w = -p[1] * S - p[2] * C, v = p[1] * C - p[2] * S; return [(540 * w + f * p[0]) * m, ((540 + sh) * w - f * v) * m, w]; };
function oku_(q, O, U, V, zi, f = F, sh = SH, dx = 0, dy = 0, m = st.clientWidth / 1080) {
const o = utsusu(A(O, CAM, -1), f, sh, m), a = utsusu(U, f, sh, m), b = utsusu(V, f, sh, m), k = 1 / o[2], n = (v) => (v * k).toFixed(7); o[0] -= dx * m * o[2]; o[1] -= dy * m * o[2]; a[0] -= dx * m * a[2]; a[1] -= dy * m * a[2]; b[0] -= dx * m * b[2]; b[1] -= dy * m * b[2];
q.e.style.transform = 'matrix3d(' + [a[0] / q.w, a[1] / q.w, 0, a[2] / q.w, b[0] / q.h, b[1] / q.h, 0, b[2] / q.h].map(n).join() + ',0,0,1,0,' + [o[0], o[1], 0, o[2]].map(n).join() + ')';
q.e.style.display = ''; if (zi != null) q.e.style.zIndex = String(zi);
}

const MEN = [[1 + 2 * T, 1 + T], [1, 1], [1 + T, 1], [1 + T, 1], [1, 1], [1, 1]], UE = ['atama', 'plain', 'plain', 'yoko', 'plain', 'mae'], SAKASA = [1, 0, 0, 0, 1, 1];
const KUCHI = [[0, 1, 3], [], [0, 2, 3], [0, 1, 2], [1, 3], [1, 2, 3]], NAMI = [[0], [], [0, 2], [0, 2], [], [2]];
const men = MEN.map(([w, h], i) => { const m = {}; for (const k of ['uchi', 'soto']) { const q = m[k] = ita(w * 260, h * 260); q.c = cv(w * 340, h * 340); q.k = cv(44, 44); q.e.append(q.c, q.k); } m.kuchi = KUCHI[i].map((s) => { const q = ita(s % 2 ? h * 260 : w * 260, 12); q.s = s; q.c = cv(q.w, 12); q.k = cv(1, 1); q.e.append(q.c, q.k); return q; }); return m; });
const yk = [-2.9, 3.6, -4, 2.3], KW = 260, KH = 252, kage = ita(325, 315, env.layers.yuka); kage.k = cv(KW, KH); kage.e.append(kage.k);
const NT = 20, tp = Array.from({ length: NT }, (_, i) => { const q = ita(40, 24); q.c = cv(40, 24); q.u = cv(40, 24); q.k = cv(1, 1); q.e.append(q.c, q.u, q.k); return q; });
const pic = (n) => env.layers[n].querySelector('img');
function nuru() {
const TA = pic('tako'), BU = pic('bu'), [cx, ny, U1] = net, sx = TA.naturalWidth / env.d.takoW, bx = BU.naturalWidth / env.d.buW;
const kara = [[-0.5 - T, -1 - T], [-0.5, 0], [-1.5 - T, 0], [0.5, 0], [-0.5, 1], [-0.5, 2]];
const bu = (q, n, c = q.c) => { const a = at[n], g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(BU, a[0] * bx, a[1] * bx, a[2] * bx, a[3] * bx, 0, 0, c.width, c.height); };
men.forEach((m, i) => { const [w, h] = MEN[i]; m.uchi.c.getContext('2d').drawImage(TA, (cx + kara[i][0] * U1) * sx, (ny + kara[i][1] * U1) * sx, w * U1 * sx, h * U1 * sx, 0, 0, m.uchi.c.width, m.uchi.c.height); bu(m.soto, UE[i]); m.kuchi.forEach((q) => bu(q, NAMI[i].includes(q.s) ? 'nami' : 'suji')); });
const a = at.teipu; tp.forEach((q, i) => { q.c.getContext('2d').drawImage(BU, a[0] * bx, (a[1] + a[3] * i / NT) * bx, a[2] * bx, a[3] / NT * bx, 0, 0, 40, 24); const g = q.u.getContext('2d'); g.drawImage(q.c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#f3d9cd'; g.fillRect(0, 0, 40, 24); });
ok = true;
}

function katachi(step, u) {
const v = u - 1, p = { lid: 90, l: 90, r: 90, a1: 90, f: 90, up: 0, q: 0 }, HO = -118;
if (step === 0) { p.q = QM * kan(u, 0, 0.56); p.lid = 90 - 28 * io(kan(u, 0.5, 1)); if (v > 0) { const w = kan(v, 0.04, 0.52); p.lid = lerp(62, HO, w * w) + (v > 0.52 ? 13 * sin(kan(v, 0.52, 1) * PI) * (1 - v) * 1.6 : 0); } } else p.lid = HO;
if (step === 1) { const ba = v > 0 ? sin(v * PI * 2) * 5 * (1 - v) : 0; p.r = 90 * (1 - io(kan(u, 0, 0.66))) + ba; p.l = 90 * (1 - io(kan(u, 0.34, 1))) + ba; } else if (step > 1) p.l = p.r = 0;
if (step === 2) { const w = min(1, u); p.f = 90 * (1 - w * w * (1.6 - 0.6 * w)) + (v > 0 ? 9 * sin(min(1, v * 2) * PI) * (1 - v) : 0); } else if (step > 2) p.f = 0;
if (step >= 3) p.up = step > 3 ? 1 : min(1, u);
p.z = step === 0 ? Z0 : step === 1 ? lerp(Z0, Z1, io(u)) : step === 2 ? lerp(Z1, Z2, io(u)) : Z2; p.y = step === 0 ? Y0 : step === 1 ? lerp(Y0, 0, io(u)) : 0;
return p;
}
function narabe(p) {
const e = p.up, deg = TH / R, a1 = lerp(90, deg, io(kan(e, 0, 0.66))), a2 = e ? lerp(90, deg, io(kan(e, 0.22, 0.92))) : 90, ta = TH * io(kan(e, 0.2, 0.95)), yaw = env.d.yaw * (1 - io(kan(e, 0.05, 0.8)));
const X = [cos(yaw), 0, sin(yaw)], mae = [-sin(yaw), 0, cos(yaw)], Y = wa([0, 1, 0], cos(ta), mae, -sin(ta)), N = wa(mae, cos(ta), [0, 1, 0], sin(ta));
const O = A([0, cos(a1 * R) + cos(a2 * R), 0], mae, lerp(-0.5, oku, io(e))), ori = (D, a) => [wa(D, cos(a * R), N, sin(a * R)), wa(N, cos(a * R), D, -sin(a * R))];
const kubi = A(O, Y), w = kan(e, 0.66, 1), [Yh, Nh] = ori(Y, e ? lerp(p.lid, 0, w * w * (3 - 2 * w)) : p.lid), [Dr, Nr] = ori(X, p.r), [Dl, Nl] = ori([-X[0], 0, -X[2]], p.l);
const kudaru = (a) => [wa([0, -1, 0], cos(a * R), mae, sin(a * R)), wa(mae, cos(a * R), [0, 1, 0], sin(a * R))], [Dk, Nk] = kudaru(a1), [Ds, Ns] = kudaru(a2 + p.f), hiza = A(O, Dk), ue = [-Y[0], -Y[1], -Y[2]];
F = FW * (e ? lerp(Z2, 1, io(e)) : p.z); SH = e ? SI * io(e) : p.y;
return [[A(A(kubi, Yh, 1 + T), X, -0.5 - T), X, Yh.map((v) => -v), Nh], [A(kubi, X, -0.5), X, ue, N], [A(A(kubi, X, -0.5), Dl, 1 + T), Dl.map((v) => -v), ue, Nl], [A(kubi, X, 0.5), Dr, ue, Nr], [A(O, X, -0.5), X, Dk, Nk], [A(hiza, X, -0.5), X, Ds, Ns]].map(([o, U, V, n], i) => { const [w, h] = MEN[i], a = A(o, U, w), c = A(a, V, h); return { o, U, V, n, w, h, k: [o, a, c, A(o, V, h)], cz: A(o, c).map((v) => v / 2), na: dot(n, A(CAM, o, -1)) > 0 }; });
}
function junban(P) {
const soba = (i, j) => { const a = P[i], s = a.na ? 1 : -1, h = P[j].k.map((q) => dot(a.n, A(q, a.o, -1)) * s); return h.every((v) => v < 0.02) ? 1 : h.every((v) => v > -0.02) ? -1 : 0; };
const saki = (i, j) => { const a = soba(i, j), b = soba(j, i); return a === 1 && b !== 1 ? true : b === 1 && a !== 1 ? false : a === -1 && b !== -1 ? false : b === -1 && a !== -1 ? true : null; };
const out = [], nokori = [0, 1, 2, 3, 4, 5]; while (nokori.length) { let k = nokori.findIndex((i) => nokori.every((j) => j === i || saki(i, j) !== true)); if (k < 0) k = 0; out.push(nokori.splice(k, 1)[0]); } return out;
}
function kageru(g, W, H, o, U, V, n, w, h, P, me) {
g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(W / w, 0, 0, H / h, 0, 0); g.globalCompositeOperation = 'lighter';
for (const l of LS) {
const nl_ = dot(n, l); if (nl_ < 0.03) continue; g.beginPath();
P.forEach((c, i) => {
if (i === me) return; const q = c.k.map((a) => A(a, o, -1)), t = q.map((a) => dot(a, n)), z0 = 0.012, r = [];
for (let a = 0; a < 4; a++) { const b = (a + 1) % 4; if (t[a] > z0) r.push(A(q[a], l, -t[a] / nl_)); if ((t[a] > z0) !== (t[b] > z0)) { const s = (z0 - t[a]) / (t[b] - t[a]), m = wa(q[a], 1 - s, q[b], s); r.push(A(m, l, -z0 / nl_)); } }
if (r.length < 3) return; const p = r.map((a) => [dot(a, U), dot(a, V)]); let s = 0; p.forEach((a, k) => { const b = p[(k + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; }); if (s < 0) p.reverse(); p.forEach((a, k) => (k ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1]))); g.closePath();
});
g.fillStyle = 'rgba(34,16,12,' + (1 / NB) + ')'; g.fill();
}
}
const teru = (n) => (KUSA + 0.07 * n[1] + (1 - KUSA) * max(0, dot(n, L0)) / MOTO) , MOTO = dot([0, S, C], L0), kuro = (c, a) => { const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(34,16,12,' + clamp(a, 0, 0.9) + ')'; return g; };

function egaku() {
raf = 0; if (!ok || mode === 'ato') return;
const [step, u] = now, p = katachi(step, u), P = narabe(p), J = junban(P), kurai = 0.5 * io(kan(p.lid, 10, 90)) * io(kan(p.f, 20, 90)) * io(kan(p.l + p.r, 40, 180));
if (step) env.layers.yuka.style.transform = 'translate(0%,' + (SH / yuka[3] * 100) + '%) rotate(0deg) scale(' + F / FW + ',' + F / FW + ')';
P.forEach((f, i) => {
const m = men[i], z = J.indexOf(i) * 4 + 1, [q, hoka] = f.na ? [m.uchi, m.soto] : [m.soto, m.uchi], n = f.na ? f.n : f.n.map((v) => -v); hoka.e.style.display = 'none';
let o = f.o, U = f.U, V = f.V; if (!f.na) { o = A(o, f.n, -T); if (SAKASA[i]) { o = A(o, V, f.h); V = V.map((v) => -v); } else { o = A(o, U, f.w); U = U.map((v) => -v); } }
const [w, h] = [f.w, f.h]; oku_(q, o, U.map((v) => v * w), V.map((v) => v * h), z + 1);
const t = teru(n), nd = max(0, dot(n, L0)), g = q.k.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0);
if (nd > 0.03) { kageru(g, 44, 44, o, U, V, n, w, h, P, i); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in'; g.globalAlpha = clamp((t - KUSA) / t, 0, 1); g.fillRect(0, 0, 44, 44); g.globalAlpha = 1; } else g.clearRect(0, 0, 44, 44);
const gg = kuro(q.k, 1 - t + (f.na ? kurai * (i === 1 || i === 4 ? 1 : 0.8) : 0)); gg.fillRect(0, 0, 44, 44);
if (f.na) kado(gg, i, p); if (hi[i]) { gg.fillStyle = 'rgba(255,246,214,' + hi[i] + ')'; gg.fillRect(0, 0, 44, 44); }
if (i === 0) { const b = step === 0 ? 7 * sin(kan(u, 1.04, 1.52) * PI) : 0; m.uchi.e.style.filter = b > 0.3 ? 'blur(' + b.toFixed(1) + 'px)' : ''; }
for (const e of m.kuchi) {
const [a, b, d] = e.s === 0 ? [f.o, f.U, f.V.map((v) => -v)] : e.s === 2 ? [A(f.o, f.V, h), f.U, f.V] : e.s === 3 ? [f.o, f.V, f.U.map((v) => -v)] : [A(f.o, f.U, w), f.V, f.U];
if (dot(d, A(CAM, a, -1)) <= 0) { e.e.style.display = 'none'; continue; } const le = e.s % 2 ? h : w; oku_(e, a, b.map((v) => v * le), f.n.map((v) => -v * T), z); const ke = kuro(e.k, 1.02 - teru(d)); ke.clearRect(0, 0, 1, 1); ke.fillRect(0, 0, 1, 1);
}
});
maku(p, P, P[0].na ? J.indexOf(0) * 4 : 60); yukakage(P);
}
function kado(g, i, p) {
const sumi = (x0, y0, x1, y1, a) => { if (a <= 0.01) return; const G = g.createLinearGradient(x0, y0, x1, y1); G.addColorStop(0, 'rgba(34,16,12,' + a + ')'); G.addColorStop(1, 'rgba(34,16,12,0)'); g.fillStyle = G; g.fillRect(0, 0, 44, 44); }, k = (a) => 0.42 * clamp(a / 90, 0, 1), s = p.up ? k(90 * (1 - p.up)) : k(90);
if (i === 1) { sumi(0, 0, 18, 0, k(p.l)); sumi(44, 0, 26, 0, k(p.r)); sumi(0, 44, 0, 24, s); } else if (i === 2) sumi(44, 0, 24, 0, k(p.l)); else if (i === 3) sumi(0, 0, 20, 0, k(p.r)); else if (i === 4) { sumi(0, 0, 0, 22, s); sumi(0, 44, 0, 26, k(p.f)); } else if (i === 5) sumi(0, 0, 0, 18, k(p.f));
}
function yukakage(P) {
const [x0, x1, z0, z1] = yk, g = kage.k.getContext('2d'); kageru(g, KW, KH, [x0, YUKA, z0], [1, 0, 0], [0, 0, 1], [0, 1, 0], x1 - x0, z1 - z0, P, -1);
g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in'; g.globalAlpha = 0.74; g.fillRect(0, 0, KW, KH); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
oku_(kage, [x0, YUKA, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], null, FW, 0, yuka[0], yuka[1]);
}
function maku(p, P, zi) {
if (p.lid < -20 || mode === 'ato') { tp.forEach((q) => { q.e.style.display = 'none'; }); return; }
const mae = P[5], fu = P[0], LT = T1 + T2, q0 = p.q, X = mae.U, up = mae.V, e0 = A(A(fu.o, fu.U, fu.w / 2), fu.n, -T - 0.006);
const basho = (s) => (s < T1 ? [A(A(A(mae.o, X, 0.5), up, 1 + T - T1 + s), mae.n, -T - 0.006), up, mae.n.map((v) => -v)] : [A(e0, fu.V, s - T1), fu.V, fu.n.map((v) => -v)]);
const pts = [], ds = LT / NT, i0 = Math.ceil(q0 / ds - 1e-6), [b, t, n] = basho(q0), am = Math.atan2(n[1], -t[1]); let x = b;
for (let i = i0; i <= NT; i++) pts[i] = basho(ds * i)[0];
for (let i = i0 - 1, d = 0; i >= 0; i--) { const l = d ? ds : max(0.004, q0 - i * ds); d += l; const a = min(am, d / 0.05) - 0.5 * max(0, d - 0.12); x = A(A(x, t, -cos(a) * l), n, sin(a) * l); pts[i] = x; }
tp.forEach((q, i) => { const V = A(pts[i + 1], pts[i], -1), l = hypot(...V) || 1, N = [V[2] * X[1] - V[1] * X[2], V[0] * X[2] - V[2] * X[0], V[1] * X[0] - V[0] * X[1]].map((v) => v / l), ura = dot(N, A(CAM, pts[i], -1)) < 0; q.c.style.display = ura ? 'none' : ''; q.u.style.display = ura ? '' : 'none'; oku_(q, A(pts[i], X, -TW / 2), X.map((v) => v * TW), V.map((v) => v * 1.04), zi + (zi === 60 && i < i0 ? NT - i : 0)); const g = kuro(q.k, 1.05 - teru(ura ? N.map((v) => -v) : N)); g.clearRect(0, 0, 1, 1); g.fillRect(0, 0, 1, 1); });
}

const req = () => { if (!raf) raf = requestAnimationFrame(egaku); };
const mise = (s, u) => { now = [s, u]; req(); };
function ugoku(ms, fn, end) { const t0 = performance.now(), me = ++ban; let pr = 0; const k = (t) => { if (me !== ban) return; const u = clamp((t - t0) / ms, 0, 1); if (t - pr > 24 || u === 1) { pr = t; fn(u); egaku(); } if (u < 1) requestAnimationFrame(k); else if (end) end(); }; requestAnimationFrame(k); }
const NARU = [[0.1, 'kasa', 9], [0.14, 'zawa', 4], [0.2, 'paper', 3], [0.2, 'kasa', 4]];
function naru(step, u) { const [, n, k] = NARU[step], i = Math.floor(u * k); if (i > oto) { oto = i; env.play(n, 0.9 + i * 0.05); } }
let yubi = false, machi = null;
const tsugi = () => { const f = () => { if (machi !== f) return; machi = null; busy = false; env.go(); if (now[0] === 3) setTimeout(kesu, 160); }; machi = f; if (yubi) setTimeout(f, 1500); else f(); };
function oeru(step) {
busy = true; const u0 = min(1, now[1]);
ugoku(max(80, (1 - u0) * (step === 3 ? 900 : 620)), (w) => { now = [step, lerp(u0, 1, step === 3 ? io(w) : w)]; naru(step, now[1]); }, () => {
oto = 0;
if (step === 0) { env.play('hakoake', 1); setTimeout(() => env.play('posu', 0.9), 500); ugoku(760, (w) => { now = [0, 1 + w]; }, tsugi); }
else if (step === 1) { env.play('kotsu', 1); ugoku(360, (w) => { now = [1, 1 + w]; }, tsugi); }
else if (step === 2) { env.play('posu', 0.8); ugoku(420, (w) => { now = [2, 1 + w]; }, tsugi); }
else { env.play('hyoshigi', 1); let k = -1; ugoku(820, (w) => { const i = min(5, Math.floor(w * 6.6)); if (i !== k) { k = i; env.play('kachi', 0.9 + i * 0.08); } hi = hi.map((_, j) => 0.5 * max(0, 1 - Math.abs(w * 6.6 - j - 0.5) * 1.1)); }, () => { hi = hi.map(() => 0); egaku(); tsugi(); }); }
});
}
const kesu = () => { mode = 'ato'; box.style.display = 'none'; };
const MUKI = [(x, y) => -y / 34, (x) => Math.abs(x) / 24, (x, y) => y / 24, (x, y) => -y / 36];
function matsu(im, n = 0) { return im.decode().catch(() => new Promise((r) => setTimeout(r, 400)).then(() => (n < 40 ? matsu(im, n + 1) : null))); }
Promise.all(['tako', 'bu', 'yuka'].map((n) => matsu(pic(n)))).then(() => { nuru(); egaku(); });
addEventListener('resize', req);
return {
ready(step) { if (!busy && step < 4) { oto = 0; mise(step, 0); } },
down(step, x, y) { yubi = true; drag = busy ? null : [x, y, 0]; },
move(step, x, y) { if (busy) return; if (!drag) drag = [x, y, 0]; ban++; const u = clamp(MUKI[step](x - drag[0], y - drag[1]), 0, 1); drag[2] = u; naru(step, u); mise(step, u); if (u >= 1) { drag = null; oeru(step); } },
up(step, x, y, was) { yubi = false; if (machi) setTimeout(machi, 0); if (busy || (was && !drag)) { drag = null; return true; } if (!was) { drag = null; return false; } const u = drag[2]; drag = null; if (u > 0.4) oeru(step); else { oto = 0; ugoku(260, (w) => { now = [step, u * (1 - io(w))]; }); } return true; },
auto(step) { drag = null; yubi = false; oeru(step); },
finish() { ban++; kesu(); kage.e.style.display = 'none'; },
};
}
