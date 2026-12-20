const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const IRO = ['#ff2418', '#ff8a12', '#ffe030', '#34e04a', '#28d4f0', '#3a62ff', '#9a36ff'];

export function create(env) {
const d = env.d, X = d.x, [EX, EY, ER] = d.en, [, TY, TR] = d.tm, NK = d.n, CW = 540, TAU = Math.PI * 2;
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const layer = (c, blend, box) => { const e = document.createElement('div'); e.className = 'layer full'; c.className = 'nuri'; if (box) { c.style.left = box[0] / 10.8 + '%'; c.style.top = box[1] / 10.8 + '%'; c.style.width = box[2] / 10.8 + '%'; c.style.height = box[3] / 10.8 + '%'; } e.appendChild(c); if (blend) { e.style.mixBlendMode = 'screen'; e.style.mixBlendMode = blend; } env.stage.insertBefore(e, env.layers[d.mae] || null); return e; };
const pic = (n) => [...env.layers[n].querySelectorAll('img')].find((i) => !i.hidden), EN = pic('enban'), TM = pic('tama'), FN = pic('fune'); let FK = null;
const [hikari, hg] = sheet(CW, CW), BX = [X - 150, 0, 300, 720], [kazari, kg] = sheet(BX[2], BX[3]); layer(hikari, 'plus-lighter'); layer(kazari, '', BX);
const [FX, FY, FW, FH] = d.fn, FC = [520, 0, 560, 720], [funa, ng] = sheet(FC[2], FC[3]); layer(funa, 'plus-lighter', FC);

const SW = 64, SH = 20, [obi, og] = sheet(SW, SH); { const l = og.createLinearGradient(3, 0, SW - 3, 0); l.addColorStop(0, 'rgba(255,36,24,0)'); IRO.forEach((c, i) => l.addColorStop(0.1 + i * 0.8 / 6, c)); l.addColorStop(1, 'rgba(154,54,255,0)'); og.fillStyle = l; og.fillRect(0, 0, SW, SH); og.globalCompositeOperation = 'destination-in'; const v = og.createLinearGradient(0, 0, 0, SH); for (const [t, a] of [[0, 0], [0.22, 0.75], [0.5, 1], [0.78, 0.75], [1, 0]]) v.addColorStop(t, 'rgba(0,0,0,' + a + ')'); og.fillStyle = v; og.fillRect(0, 0, SW, SH); }
const tsubu = IRO.map((c) => { const [s, g] = sheet(24, 24), q = g.createRadialGradient(12, 12, 0, 12, 12, 12); q.addColorStop(0, c); q.addColorStop(0.45, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, 24, 24); return s; });

const CZ = 1.2, SC = 1092 / (4.2 - CZ), C = [0.558 + (X - 540) / SC, 1.35 - (TY - 484) / SC, CZ];
const ray = (f, e) => [Math.sin(f) * Math.cos(e), Math.sin(e), Math.cos(f) * Math.cos(e)];
const MEN = [[2, 0, -1], [0, 1.75, 1], [0, -2.4, -1], [1, 2.75, 1], [1, 0, -1]];
function ataru(v) {
let t = 1e9, m = null; for (const p of MEN) if (v[p[0]] * p[2] > 1e-4) { const q = (p[1] - C[p[0]]) / v[p[0]]; if (q < t) { t = q; m = p; } }
if (v[2] < 0) { const q = (0.49 - C[2]) / v[2], x = C[0] + v[0] * q, y = C[1] + v[1] * q; if (q < t && x > 0.48 && x < 1.72 && y < 0.573) return [q, [2, 0.49, -1]]; }
if (v[1] < 0) { const q = (0.573 - C[1]) / v[1], x = C[0] + v[0] * q, z = C[2] + v[2] * q; if (q < t && x > 0.48 && x < 1.72 && z < 0.49) return [q, [1, 0.573, -1]]; }
return [t, m];
}
const utsusu = (m, f, e) => { const v = ray(f, e), k = v[m[0]] * m[2]; if (k < 0.02) return null; const t = (m[1] - C[m[0]]) / v[m[0]], z = C[2] + v[2] * t; if (z > 3.5) return null; const s = 546 / (4.2 - z); return [270 + (C[0] + v[0] * t - 0.558) * s, 242 - (C[1] + v[1] * t - 1.35) * s]; };
let sd = 4127; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
const HK = Array.from({ length: 132 }, (_, i) => ({ f: i * 2.39996, e: (R() - 0.46) * 2.1 * (0.45 + R() * 0.55), p: R() * TAU, l: 0.044 + R() * 0.046, w: 0.015 + R() * 0.014, a: 0.55 + R() * 0.45, k: i / 132, h: R() * TAU }));

let th = 0.35, om = 0, ryo = 0.45, kazu = 0.5, g = 0, fade = 1, drag = null, mode = '', t0 = 0, p0 = 0, raf = 0, last = 0, ok = false, pend = false, Z = null, ZF = null, done = false, fa = 0, fp = 0, ato = 0;
const hirou = (im, b, w) => {
const Z = IRO.map(() => []), h = Math.round(w * b[3] / b[2]), [, t] = sheet(w, h); let px;
try { t.drawImage(im, 0, 0, w, h); px = t.getImageData(0, 0, w, h).data; } catch (e) { return Z; }
const iro = IRO.map((c) => { const n = parseInt(c.slice(1), 16), r = n >> 16, q = n >> 8 & 255, u = n & 255, m = r + q + u; return [r / m, q / m, u / m]; });
for (let i = 0; i < w * h; i++) if (px[i * 4 + 3] > 190) { const r = px[i * 4], q = px[i * 4 + 1], u = px[i * 4 + 2], lo = Math.min(r, q, u) * 0.85, m = r + q + u - lo * 3 || 1; let k = 0, kd = 9; iro.forEach((c, j) => { const s = Math.hypot((r - lo) / m - c[0], (q - lo) / m - c[1], (u - lo) / m - c[2]); if (s < kd) { kd = s; k = j; } }); Z[k].push([b[0] + (i % w + 0.5) / w * b[2], b[1] + (Math.floor(i / w) + 0.5) / h * b[3]]); }
for (const z of Z) for (let i = z.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)), q = z[i]; z[i] = z[j]; z[j] = q; }
return Z;
};
function yomu() { if (Z) return; const b = env.boxes.moji.map((v) => v * 10.8); Z = hirou(pic('moji') || pic(d.mae), b, 90).flat(); for (let i = Z.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)), q = Z[i]; Z[i] = Z[j]; Z[j] = q; } ZF = hirou(FN, d.fn, 96); }
const kabe = (x, y) => { if (x <= 850) return [x, y]; const k = 4.2 / (4.2 - Math.min(3.4, (x - 850) / 260)); return [540 + 310 * k, 484 + (y - 484) * k]; };
const SUSUMU = 372, fx0 = () => FX + fp * SUSUMU;
function fune(now) {
ng.clearRect(0, 0, FC[2], FC[3]); if (fa < 0.01) return; if (!FK) { const [a, b] = sheet(40, 45), [c, e] = sheet(500, 563); b.drawImage(FN, 2, 2, 36, 41); e.imageSmoothingQuality = 'high'; e.globalAlpha = 0.6; e.drawImage(a, 0, 0, 500, 563); e.globalAlpha = 1; e.drawImage(FN, 0, 0, 500, 563); FK = c; } const N = FW / 2, S = 500, T = 563, x0 = fx0(), a = env.reduced ? 0 : 1, yy = Math.sin(now / 760) * 4 * a, kt = Math.sin(now / 1130) * 0.020 * a; ng.globalAlpha = fa;
for (let i = 0; i < N; i++) { const u = i * 2, dy = yy + (u - FW / 2) * kt, p = kabe(x0 + u, FY + dy), q = kabe(x0 + u + 2, FY + dy), b = kabe(x0 + u, FY + FH + dy), l = Math.round(p[0] - FC[0]), r = Math.round(q[0] - FC[0]); if (r <= l || l > FC[2]) continue; ng.drawImage(FK, i / N * S, 0, S / N, T, l, p[1] - FC[1], r - l, b[1] - p[1]); }
}
function niji(am) {
const nokori = done || g > 0, nb = clamp(Math.abs(om) * 0.010, 0, 0.17) * (om < 0 ? -1 : 1);
for (let i = 0; i < HK.length; i++) {
const b = HK[i]; let a = b.a * am * ss(b.k - 0.12, b.k, kazu); if (nokori && i % 3) a *= 1 - ss(0, 0.25, g); if (a < 0.02) continue;
const f = b.f + th, hit = ataru(ray(f, b.e)), m = hit[1]; if (!m) continue;
const cl = b.l / Math.max(0.3, Math.cos(b.e)), dx = Math.cos(b.p), dy = Math.sin(b.p), c = utsusu(m, f, b.e), r = utsusu(m, f - dx * cl, b.e - dy * b.l), v = utsusu(m, f + dx * cl, b.e + dy * b.l), sg = dy > 0 ? -1 : 1, s = utsusu(m, f + sg * dy * b.w - nb, b.e - sg * dx * b.w); if (!c || !r || !v || !s) continue; a /= 1 + Math.abs(nb) * 5;
if (c[0] < -30 || c[0] > CW + 30 || c[1] < -30 || c[1] > CW + 30) continue;
if (m[0] === 2 && m[1] === 0) { const wx = C[0] + ray(f, b.e)[0] * hit[0] + 0.425, wy = C[1] + ray(f, b.e)[1] * hit[0] - 1.6; a *= ss(-0.02, 0.06, Math.max(Math.abs(wx) - 0.825, Math.abs(wy) - 0.8)); if (a < 0.02) continue; }
a *= 0.78 + 0.22 * Math.sin(f * 5 + b.h);
hg.globalAlpha = clamp(a, 0, 1); hg.setTransform((v[0] - r[0]) / SW, (v[1] - r[1]) / SW, (s[0] - c[0]) * 2 / SH, (s[1] - c[1]) * 2 / SH, r[0] - (s[0] - c[0]), r[1] - (s[1] - c[1])); hg.drawImage(obi, 0, 0);
}
hg.setTransform(1, 0, 0, 1, 0, 0); hg.globalAlpha = 1;
}
function atsumaru() {
if (g <= 0.001 || fade <= 0.01 || !ZF) return;
for (let i = 0; i < HK.length; i++) {
if (!(i % 3)) continue; const b = HK[i], f = b.f + th, hit = ataru(ray(f, b.e)); if (!hit[1]) continue;
const v = ray(f, b.e), mado = hit[1] === MEN[0] && Math.abs(C[0] + v[0] * hit[0] + 0.425) < 0.83 && Math.abs(C[1] + v[1] * hit[0] - 1.6) < 0.8;
for (let j = 0; j < 7; j++) {
const z = ZF[j]; if (!z.length) continue; const T = z[(i * 5 + j) % z.length], u = ss(0, 1, clamp(g * 1.5 - ((i * 13 + j * 5) % 29) / 58, 0, 1)), q = j / 3 - 1, o = mado ? [X / 2, TY / 2] : utsusu(hit[1], f + Math.cos(b.p) * b.l * q, b.e + Math.sin(b.p) * b.l * q) || [270 + Math.sin(f) * 420, 270 - Math.sin(b.e) * 460];
const a = i * 2.4 + u * 5, fx = 345 + Math.sin(a) * 70, fy = 175 + Math.cos(a) * 58, x = mix(mix(o[0], fx, u), mix(fx, T[0] / 2, u), u), y = mix(mix(o[1], fy, u), mix(fy, T[1] / 2, u), u), r = mix(5.5, 4.4, u);
if (x < -9 || y < -9 || x > CW + 9 || y > CW + 9) continue; hg.globalAlpha = fade * mix(0.9, 0.7, u) * ss(0, 0.06, g) * (x > 35 && x < 250 && y > 105 && y < 314 ? 0.3 : 1); hg.drawImage(tsubu[j], x - r, y - r, r * 2, r * 2);
}
}
hg.globalAlpha = 1;
}
function nokosu() {
if (ato <= 0.01 || !Z || !Z.length) return; const x0 = fx0(), n = Math.min(720, Z.length);
for (let i = 0; i < n; i++) { const T = Z[i], u = clamp((x0 - T[0] + 34 - (i % 7) * 5) / 66, 0, 1); if (u <= 0) continue; const e = ss(0, 1, u), q = kabe(x0 + 10 + (i % 11) * 12, 300 + (i % 13) * 15), x = mix(q[0], T[0], e) / 2, y = (mix(q[1], T[1], e) - Math.sin(u * 3.14) * 34) / 2, j = clamp(Math.floor((T[1] - 136) / 226 % 1 * 7), 0, 6), r = mix(5, 3.8, e); hg.globalAlpha = ato * ss(0, 0.5, u) * 0.7; hg.drawImage(tsubu[j], x - r, y - r, r * 2, r * 2); }
hg.globalAlpha = 1;
}
function tama(x, y, r, t) { const p = TAU / d.hen, u = ((t % p) + p) % p, i = Math.min(NK - 1, Math.floor(u / p * NK)), S = TM.naturalHeight, w = r * 1.13; kg.drawImage(TM, i * S, 0, S, S, x - w, y - w, w * 2, w * 2); }
function tsurushi() {
const cx = X - BX[0], c = Math.cos(th), s = Math.sin(th), w = Math.max(Math.abs(c), 0.012), at = Math.sign(s * c || 1) * Math.abs(s) * 7; kg.clearRect(0, 0, BX[2], BX[3]);
kg.lineCap = 'round'; for (const [k, q, o] of [['rgba(40,30,20,.75)', 3.2, 0.8], ['#f4ead2', 1.5, 0]]) { kg.strokeStyle = k; kg.lineWidth = q; kg.beginPath(); kg.moveTo(cx + o, -4); kg.lineTo(cx + o, EY - ER - 8); kg.moveTo(cx + o, EY + ER); kg.lineTo(cx + o, 690); kg.stroke(); }
kg.fillStyle = '#7a5420'; kg.beginPath(); kg.ellipse(cx - at, EY, ER * 0.975 * w + 1.5, ER * 0.975, 0, 0, 7); kg.fill(); kg.fillStyle = '#c99a48'; kg.beginPath(); kg.ellipse(cx - at * 0.4, EY, ER * 0.975 * w + 1.2, ER * 0.972, 0, 0, 7); kg.fill();
kg.save(); kg.translate(cx + at * 0.2, EY); kg.scale(c < 0 ? -w : w, 1); kg.drawImage(EN, -ER, -ER, ER * 2, ER * 2); kg.restore();
const te = Math.pow(Math.abs(Math.cos(th - 0.5)), 24); if (te > 0.03) { kg.save(); kg.globalCompositeOperation = 'source-atop'; kg.beginPath(); kg.ellipse(cx, EY, ER * w, ER, 0, 0, 7); kg.clip(); const l = kg.createLinearGradient(cx - ER, EY - ER, cx + ER, EY + ER); l.addColorStop(0.2, 'rgba(255,246,214,0)'); l.addColorStop(0.36, 'rgba(255,246,214,' + (0.34 * te).toFixed(3) + ')'); l.addColorStop(0.46, 'rgba(255,246,214,0)'); kg.fillStyle = l; kg.fillRect(cx - ER, EY - ER, ER * 2, ER * 2); kg.restore(); }
kg.fillStyle = '#c99a48'; kg.beginPath(); kg.arc(cx, EY - ER - 6, 5, 0, 7); kg.arc(cx, TY - TR - 5, 4, 0, 7); kg.arc(cx, TY + TR + 4, 3.5, 0, 7); kg.fill();
tama(cx, EY + ER + 22, 16, th + 0.2); tama(cx, TY, TR, th); tama(cx, TY + TR + 28, 20, th + 0.1);
}
function draw() {
if (!ok) return;
hg.globalCompositeOperation = 'source-over'; hg.clearRect(0, 0, CW, CW); hg.globalCompositeOperation = 'lighter';
niji(ryo); atsumaru(); nokosu(); tsurushi(); fune(performance.now());
}

const susumu = () => { if (!pend) return; pend = false; env.go(); };
function koma(now) {
raf = 0; const dt = clamp((now - last) / 1000, 0, 0.06); last = now;
if (!drag || drag.step === 2) { th += om * dt; om *= Math.exp(-dt * (mode === 'yowai' ? 0.62 : mode === 'tomaru' ? 2.2 : 0.75)); }
if (mode === 'tsuyoi' && Math.abs(om) < 3.4) { mode = 'funa'; t0 = now; yomu(); env.play('kirarin', 0.8); }
if (!drag && Math.abs(om) < 0.16) om = 0.16 * (om < 0 ? -1 : 1) * Math.cos(now / 2600);
if (mode === 'funa') { om *= Math.exp(-dt * 1.6); const u = clamp((now - t0) / 1900, 0, 1); g = u; fa = ss(0.72, 1, u); if (u >= 1) { mode = 'ukabu'; t0 = now; susumu(); } }
else if (mode === 'ukabu') fade = 1 - ss(0, 700, now - t0);
else if (mode === 'okuru') { const u = clamp((now - t0) / (2300 * (1 - p0) + 200), 0, 1); fp = mix(p0, 1, u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)); if (u >= 1) { mode = 'owari'; done = true; t0 = now; susumu(); } }
else if (mode === 'modoru') { fp = Math.max(0, fp - dt * 0.9); if (!fp) mode = 'ukabu'; }
if (mode === 'owari') ato = 1 - ss(250, 1150, now - t0);
draw(); tsugi();
}
const isogu = () => drag || Math.abs(om) > 0.6 || /funa|okuru|modoru/.test(mode) || (mode === 'ukabu' && fade > 0) || (mode === 'owari' && ato > 0);
function tsugi() { if (raf || env.reduced || !ok) return; raf = 1; setTimeout(() => requestAnimationFrame(koma), isogu() ? 20 : fa ? 45 : 75); }
function hajiku(v, step) { const s = v < 0 ? -1 : 1, lo = step ? 12 : 5.5; om = s * clamp(Math.abs(v), lo, step ? 19 : 9); ryo = 1; kazu = step ? 1.2 : 0.62; mode = step ? 'tsuyoi' : 'yowai'; env.play('garasu', step ? 1.12 : 0.94); if (step) setTimeout(() => env.play('chin', 1.5), 240); }
Promise.all([EN.decode(), TM.decode(), FN.decode()]).catch(() => {}).then(() => { ok = true; last = performance.now(); draw(); tsugi(); });
return {
ready(step) { if (step === 1) setTimeout(yomu, 400); },
down(step, x, y) { drag = { step, x, y, px: x, t: performance.now(), v: 0, n: 0 }; if (step < 2) om *= 0.2; },
move(step, x, y) {
if (!drag || pend || step !== drag.step) return; const now = performance.now();
if (step < 2) { const q = (x - drag.px) * 10.8 / (ER * 0.8), dt = Math.max(8, now - drag.t) / 1000; th += q; drag.v = mix(drag.v, q / dt, 0.5); om = clamp(drag.v, -8, 8); ryo = Math.max(ryo, mix(0.45, 1, clamp(Math.abs(x - drag.x) / 12, 0, 1))); drag.px = x; drag.t = now; const k = Math.floor(Math.abs(x - drag.x) / 7); if (k > drag.n) { drag.n = k; env.play('chin', [1, 1.12, 1.26, 1.5][k % 4]); } return; }
if (mode === 'okuru' || mode === 'owari') return; mode = 'hiku'; fade = 0; ato = 1; fp = clamp((x - drag.x) * 10.8 / SUSUMU, 0, 0.94); const k = Math.floor(fp * 9); if (k > drag.n) { drag.n = k; env.play('chin', [1, 1.12, 1.26, 1.5, 1.68, 2][k % 6]); }
},
up(step, x, y, was) {
const q = drag; drag = null; if (!was || !q || q.step !== step) return false; if (pend) return true;
if (step < 2) { hajiku(Math.abs(q.v) > 0.5 ? q.v : x - q.x, step); pend = true; if (!step) setTimeout(susumu, 900); return true; }
if (mode !== 'hiku') return true; if (fp > 0.22) { mode = 'okuru'; p0 = fp; t0 = performance.now(); pend = true; } else mode = 'modoru'; return true;
},
auto(step) { drag = null; if (pend) return; pend = true; if (step < 2) { hajiku(step ? 15 : 7, step); if (!step) setTimeout(susumu, 1300); return; } yomu(); mode = 'okuru'; p0 = fp; ato = 1; fade = 0; fa = 1; t0 = performance.now(); env.play('chin', 1.26); },
finish() { om = 0; g = 1; fade = 0; ato = 0; fa = 1; fp = 1; done = true; mode = 'owari'; t0 = -9999; kazu = 1.2; ryo = 1; th = 0.12; draw(); },
};
}
