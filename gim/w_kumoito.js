const K = 0.8, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u;

export function create(env) {
const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return [c, c.getContext('2d')]; };
const [c, g] = sheet(1080 * K, 1080 * K), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.bu.querySelector('img'); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
const nobasu = (T, S) => { const o = []; for (const [a, b, y] of T) { const n = Math.round(Math.abs(b - a) / S) + 1; for (let i = 0; i < n; i++) o.push([n > 1 ? mix(a, b, i / (n - 1)) : a, y]); } return o; };
const TM = nobasu(d.tm, d.me[0]), KM = nobasu(d.km, d.wa[0]), [, , TW, TH] = d.at.tori, [, , KW, KH] = d.at.kumo, TX = d.o[0] - TW / 2, TY = d.o[1] - TH / 2, KX = d.ku[0] - KW / 2, KY = d.ku[1] - KH / 2;
const [tc, tg] = sheet(TW * K, TH * K), [kc, kg] = sheet(KW * K, KH * K), owari = [false, false, false, false];
let ok = false, last = 0, t = 0, dan = 0, s = 0, sT = 0, s0 = 0, nt = 0, nk = 0, at = null, F = null, nagare = 0, S = [586, 446], au = false, deki = 0, tare = 0, hiki = [0, 0], hv = [0, 0], tobi = 0, hane = 0, naru = 0, warau = 0, ochi = 0;
const HASHI = KM.map(([x, y], i) => [!KM.some(([a, b], j) => j > i && Math.abs(a - x) < 16 && y - b < 30), !KM.some(([a, b]) => b === y && a < x && x - a < 34), !KM.some(([a, b]) => b === y && a > x && a - x < 34)]);
const part = (G, n, x, y, w, h) => { const a = d.at[n], z = B.naturalWidth / d.W; G.drawImage(B, a[0] * z, a[1] * z, a[2] * z, a[3] * z, x, y, w || a[2], h || a[3]); };
const iro = (u) => { const I = d.iro; let i = 1; while (i < I.length - 1 && u > I[i][0]) i++; const [a, p] = I[i - 1], [b, q] = I[i], v = clamp((u - a) / (b - a), 0, 1); return 'rgb(' + p.map((k, j) => Math.round(mix(k, q[j], v))).join(',') + ')'; };

function amu() {
const n = Math.round(s * TM.length), k = Math.round(s * KM.length), z = B.naturalWidth / d.W, a = d.at.tori, [w, h] = d.me;
for (; nt < n; nt++) { const x = TM[nt][0] - TX - w / 2 - 1, y = TM[nt][1] - TY - h / 2 - 5; tg.drawImage(B, (a[0] + x) * z, (a[1] + y) * z, (w + 2) * z, (h + 7) * z, x * K, y * K, (w + 2) * K, (h + 7) * K); if (nt - naru > 13) { naru = nt; env.play('ito', 0.9 + s * 0.5); } }
for (; nk < k; nk++) { const [x, y] = KM[nk]; kg.globalCompositeOperation = 'destination-out'; kg.beginPath(); kg.arc((x - KX) * K, (y - KY) * K, 17 * K, 0, 7); kg.fill(); kg.fillRect((x - KX - 14) * K, (y - KY + 2) * K, 28 * K, 40 * K); const [ue, hi, mi] = HASHI[nk]; if (ue) kg.fillRect((x - KX - 18) * K, (y - KY - 42) * K, 36 * K, 44 * K); if (hi) kg.fillRect((x - KX - 46) * K, (y - KY - 14) * K, 46 * K, 60 * K); if (mi) kg.fillRect((x - KX) * K, (y - KY - 14) * K, 46 * K, 60 * K); }
if (s >= 1) kg.clearRect(0, 0, kc.width, kc.height);
}
const sena = () => Math.max(0, d.sena - (KM[Math.min(nk, KM.length - 1)][1] - d.ku[1]));
function ito(P, col, w) {
g.lineCap = g.lineJoin = 'round'; g.save(); g.translate(5, 9); g.strokeStyle = 'rgba(28,34,60,.26)'; g.lineWidth = w; g.stroke(P); g.restore(); g.strokeStyle = col; g.lineWidth = w; g.stroke(P);
g.save(); g.lineCap = 'butt'; g.setLineDash([2.6, 6]); g.lineDashOffset = -nagare; g.strokeStyle = 'rgba(110,50,50,.30)'; g.lineWidth = w * 0.86; g.stroke(P); g.translate(-1.2, -1.8); g.lineDashOffset = -nagare + 4; g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = w * 0.34; g.stroke(P); g.restore();
}
const suji = (a, b, f, sag) => {
const p = new Path2D(); p.moveTo(a[0], a[1]); if (!f) p.bezierCurveTo(a[0] - 6, a[1] + sag, b[0] + 6, b[1] + sag, b[0], b[1]); else { const x = (b[0] - a[0]) * 0.24, y = (b[1] - a[1]) * 0.24; p.bezierCurveTo(a[0], a[1] + 46, f[0] - x, f[1] - y, f[0], f[1]); p.bezierCurveTo(f[0] + x, f[1] + y, b[0], b[1] + 46, b[0], b[1]); } return p;
};
function tori(x, y) {
const n = 30, fl = Math.sin(t * (4.4 + tobi * 7)), A = (26 + tobi * 34) * Math.min(1, deki), sw = tc.width / n; g.save(); g.translate(x, y); g.rotate(Math.sin(t * 1.3) * 0.03 + hiki[0] * 0.0012);
for (let i = 0; i < n; i++) { const u0 = i / n * 2 - 1, u = (i + 0.5) / n * 2 - 1, w = Math.pow(Math.max(0, Math.abs(u) - 0.17), 1.4), k = 1 - 0.09 * (1 - fl) * Math.min(1, deki) * Math.abs(u); g.drawImage(tc, i * sw, 0, sw, tc.height, u0 * TW / 2 * k, -TH / 2 - fl * A * w * 1.6, TW / n * k + 1, TH); }
if (deki) { const q = clamp(deki * 2.4 - 0.4, 0, 1), k = q < 1 ? q * (1.6 - 0.6 * q) : 1; if (k > 0) { g.save(); g.translate(0, -98); g.scale(k, k); part(g, 'kao', -55, -34); g.restore(); } }
g.restore();
}
function hitsuji(by) {
const u = clamp(deki / 1.4, 0, 1), e = u * u * (3 - 2 * u), buru = deki > 0.5 && deki < 1.5 ? Math.sin(deki * 62) * 2.6 * (1 - Math.abs(deki - 1) * 2) : 0, w = Math.max(0, Math.min(1, warau * 3)), kage = (b, y) => { g.shadowColor = 'rgba(28,40,70,.35)'; g.shadowBlur = b * K; g.shadowOffsetX = y * 0.5 * K; g.shadowOffsetY = y * K; };
g.save(); g.translate(d.ku[0] + d.karui[0] * e + buru, d.ku[1] + by + d.karui[1] * e - Math.sin(u * Math.PI) * 16); g.rotate(Math.sin(t * 21) * 0.012 * w);
g.save(); kage(12, 11); part(g, 'hada', d.hada[0] - d.at.hada[2] / 2, d.hada[1] - d.at.hada[3] / 2); if (nk < KM.length) g.drawImage(kc, -KW / 2, -KH / 2 + ochi, KW, KH); g.restore();
g.save(); g.translate(d.kao[0], d.kao[1]); g.rotate(Math.sin(t * 1.1) * 0.05 + Math.sin(t * 15) * 0.05 * w); kage(7, 6); const nikori = w > 0.3 || (deki > 1.5 && t % 4.2 < 2.6); part(g, nikori ? 'hk1' : 'hk0', -d.at.hk0[2] / 2, -d.at.hk0[3] / 2); g.restore(); g.restore();
}
function egaku() {
if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); const by = Math.sin(t * 1.4) * 5, O = [d.o[0] + hiki[0] * 0.35, d.o[1] + (deki ? Math.sin(t * 1.7) * 9 * Math.min(1, deki) + hiki[1] * 0.3 - hane * 30 : 0)];
const hop = deki && deki < 1.6 ? Math.abs(Math.sin(deki * 6)) * 14 * (1 - deki / 1.6) : 0, [kx, ky] = d.ko, te = [d.te[0], d.te[1] - hop];
g.fillStyle = 'rgba(40,40,24,.32)'; g.beginPath(); g.ellipse(kx + 8, ky + 121, 58, 10, 0, 0, 7); g.fill(); g.save(); g.translate(kx, ky + 125 - hop); g.rotate(Math.sin(t * 1.6) * 0.014); part(g, 'ko', -95, -250); g.restore();
hitsuji(by);
if (deki) {
for (const k of [-1, 1]) { const P = new Path2D(), x = O[0] + k * 66, y = O[1] + 158; P.moveTo(x, y); for (let i = 1; i <= 9; i++) P.lineTo(x + k * i * 2 + Math.sin(t * 5 - i * 0.8 + k) * i * 1.8, y + i * 10 * Math.min(1, deki)); ito(P, iro(0.04), 7); }
const b = [O[0], O[1] + 116], u = clamp(deki / 0.8, 0, 1), e = u * u * (3 - 2 * u), q = [mix(KM[KM.length - 1][0], te[0], e), mix(KM[KM.length - 1][1], te[1], e) - Math.sin(e * Math.PI) * 60], P = new Path2D();
if (dan === 3 && F && at) ito(suji(b, q, F, 0), iro(1), 8); else { P.moveTo(b[0], b[1]); P.quadraticCurveTo(d.sag[0], mix(d.sag[1] - 110, d.sag[1], tare) + hiki[1] * 0.4, q[0], q[1]); ito(P, iro(1), 8); }
}
g.save(); g.shadowColor = 'rgba(28,40,70,.4)'; g.shadowBlur = 12 * K; g.shadowOffsetX = 6 * K; g.shadowOffsetY = 12 * K; if (deki) { g.shadowColor = 'transparent'; tori(O[0], O[1]); } else if (nt) g.drawImage(tc, TX, TY, TW, TH); g.restore();
if (!deki) {
const e = KM[Math.min(nk, KM.length - 1)], E = [e[0], e[1] + by + 6 + ochi]; ito(suji(E, S, F, s || sT ? 110 : 120), iro(s), 9);
if (s > 0 || sT > 0) { g.save(); g.translate(S[0], S[1]); g.rotate(2.45 + Math.sin(nagare * 0.11) * 0.16); part(g, 'kagi', -8, -13); g.restore(); }
}
}
function kansei() { tg.clearRect(0, 0, tc.width, tc.height); const a = d.at.tori, z = B.naturalWidth / d.W; tg.drawImage(B, a[0] * z, a[1] * z, a[2] * z, a[3] * z, 0, 0, tc.width, tc.height); kg.clearRect(0, 0, kc.width, kc.height); nk = KM.length; nt = TM.length; deki = Math.max(deki, 0.001); }
function susumu() { if (dan < 3 && !owari[dan] && s >= d.goal[dan] - 1e-4) { owari[dan] = true; au = false; if (dan === 2) { at = F = null; kansei(); tobi = 1; } env.go(); } }
function kui() { if (owari[3]) return; owari[3] = true; tobi = 1.4; hane = 1; hv = [0, 0]; env.play('pyon', 0.8); env.go(); if (env.reduced) { tare = 1; egaku(); } }
function step(dt) {
t += dt; if (au && dan < 3) sT = Math.min(d.goal[dan], sT + dt * 0.36);
const b = s; s = Math.min(sT, s + dt * 0.9); warau = s > b ? Math.min(0.6, warau + dt * 3) : Math.max(0, warau - dt); nagare += (s - b) * 2600; if (s > b) amu(); ochi += (sena() - ochi) * Math.min(1, dt * 9); const q = TM[Math.min(nt, TM.length - 1)]; if (sT > 0) for (const i of [0, 1]) S[i] += (q[i] - S[i]) * Math.min(1, dt * 22);
if (deki) deki += dt; tobi = Math.max(0, tobi - dt * 0.5); hane = Math.max(0, hane - dt * 1.3); if (owari[3]) tare = Math.min(1, tare + dt / 1.2);
const T = dan === 3 && at && F && !owari[3] ? [F[0] - at[0], F[1] - at[1]] : [0, 0]; for (const i of [0, 1]) { hv[i] += ((T[i] - hiki[i]) * 130 - hv[i] * 13) * dt; hiki[i] += hv[i] * dt; } susumu();
}
function tick(n) { requestAnimationFrame(tick); if (document.hidden || n - last < (at || au || s < sT || (deki && deki < 3) || tobi ? 31 : 48)) return; let dt = Math.min(0.12, (n - last) / 1000); last = n; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } egaku(); }
const sugu = () => { if (!env.reduced || !ok) return; s = sT; amu(); ochi = sena(); if (nt) S = TM[Math.min(nt, TM.length - 1)].slice(); susumu(); if (deki) deki = 2; egaku(); };
B.decode().catch(() => {}).then(() => { ok = true; part(kg, 'kumo', 0, 0, kc.width, kc.height); if (deki) kansei(); egaku(); if (!env.reduced) { last = performance.now(); requestAnimationFrame(tick); } });

return {
ready(i) { dan = i; },
down(i, x, y) { at = [x * 10.8, y * 10.8]; F = null; s0 = sT; },
move(i, x, y) {
if (!at || owari[i]) return; x *= 10.8; y *= 10.8; const p = F || at; if (i < 3) sT = Math.min(d.goal[i], sT + Math.hypot(x - p[0], y - p[1]) / 2200); F = [x, y];
if (i === 3) { tobi = Math.max(tobi, 0.6); if (Math.hypot(x - at[0], y - at[1]) > 120) { at = F = null; kui(); } } sugu();
},
up(i, x, y, was) { at = F = null; if (!was) return false; if (i === 3) kui(); else if (!owari[i]) sT = clamp(sT, Math.min(d.goal[i], s0 + 0.09), d.goal[i]); sugu(); return true; },
auto(i) { at = F = null; if (owari[i]) return; if (i === 3) kui(); else if (env.reduced) { sT = d.goal[i]; sugu(); } else au = true; },
finish() { owari.fill(true); s = sT = 1; tare = 1; if (ok) kansei(); deki = 3; egaku(); },
};
}
