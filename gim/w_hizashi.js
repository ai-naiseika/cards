const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, PI = Math.PI;
const B0 = 430, BS = 0.8, HI = [0.12, 0.44], XO = 0.22, XA = -0.17, XK = -0.43;

export function create(env) {
const d = env.d, [CX, CY, CR] = d.w, [HZ, F, H, D, WY, WR, Y0] = d.k, YL = 1080 - Y0, FH = F * H, LY = env.layers;
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const layer = (c, blend, box, mae) => { const e = document.createElement('div'); e.className = 'layer full'; c.className = 'nuri'; if (box) { c.style.left = box[0] / 10.8 + '%'; c.style.top = box[1] / 10.8 + '%'; c.style.width = box[2] / 10.8 + '%'; c.style.height = box[3] / 10.8 + '%'; } e.appendChild(c); if (blend) { e.style.mixBlendMode = 'screen'; e.style.mixBlendMode = blend; } env.stage.insertBefore(e, LY[mae || 'andon']); return e; };
const img = (n) => LY[n].querySelector('img') || LY[n], G = img('garasu'), TT = img('tatami'), BH = img('buhin'), GS = 600, FW = 640, FH2 = Math.round(YL * FW / 1080);
const mado = [sheet(GS, GS), sheet(GS, GS)], yuka = [sheet(FW, FH2), sheet(FW, FH2)], moto = [sheet(GS, GS), sheet(GS, GS)], mid = [sheet(320, 320), sheet(320, 320)], tiny = [sheet(40, 40), sheet(40, 40)], [ex, eg] = sheet(GS, GS), [suji, sg] = sheet(216, 216), [ban, bg] = sheet(1080 * BS, Math.round((1080 - B0) * BS)), [hika, lg] = sheet(ban.width, ban.height);
const yoru = document.createElement('div'); yoru.className = 'layer full'; yoru.style.background = '#1b2550'; yoru.style.mixBlendMode = 'multiply'; env.stage.insertBefore(yoru, LY.andon);
layer(suji, 'plus-lighter');
const yE = [1, 0].map((i) => layer(yuka[i][0], 'plus-lighter', [0, Y0, 1080, YL])).reverse(), mE = [1, 0].map((i) => layer(mado[i][0], '', [CX - CR, CY - CR, CR * 2, CR * 2])).reverse();
layer(ban, '', [0, B0, 1080, 1080 - B0], 'fuda'); layer(hika, 'plus-lighter', [0, B0, 1080, 1080 - B0], 'fuda');

let su = -0.1, sv = -1.28, tu = su, tv = sv, p = 0, pt = 0, q = 0, qt = 0, akari = 0, dan = 0, busy = false, ok = false, note = -1, yubi = 0, machi = null, hold = null, raf = 0, last = 0, iki = 0, T = 1, A = 0;

const hitsuji = (n, o) => { const [x, y, s, m] = d[n], [cv, g] = sheet(o.W[0] * 1.25, o.W[1] * 1.25), [ut, uc] = sheet(cv.width, cv.height), [hc, h] = sheet(88, 66); h.imageSmoothingQuality = uc.imageSmoothingQuality = 'high'; return Object.assign({ b: d.b[n], u: s * 2 * WR / 1000, m, mx: (x - 500) / 500 * WR, mh: WY + WR - y / 500 * WR, x: 0, z: 0, y: 0, ph: 0.1, walk: 0, hop: 0, tilt: 0, nod: 0, me: 0, shippo: 0, th: 0, al: 0, cv, g, ut, uc, hc, h }, o); };
const oya = hitsuji('oya', { gy: 153, l: [56, 56], A: 34, kubi: [104, -34], eye: [53, -24, 6.6], W: [440, 330, 190, 168], iro: ['#ffcf70', '#ffa98c', '#ff93c6', '#ab9cff', '#7fd0f4'], asi: [[-40, 44, 0.5, 0, 1], [84, 44, 0.75, 1, 1], [-66, 42, 0, 0, 0], [58, 42, 0.25, 1, 0]] });
const ko = hitsuji('ko', { gy: 98, l: [35, 35], A: 20, kubi: [46, -26], eye: [39, -20, 6.2], W: [260, 250, 112, 142], iro: ['#7fe6c4', '#ffdc70', '#ffa486', '#ff93cc', '#b8a0ff'], asi: [[-18, 29, 0.5, 0, 1], [44, 29, 0.75, 1, 1], [-34, 28, 0, 0, 0], [28, 28, 0.25, 1, 0]] });
const futari = [oya, ko], R0 = BH;
function part(g, b, x, y, r) { const k = R0.naturalWidth / d.bw; g.save(); g.translate(x, y); g.rotate(r); g.drawImage(R0, b[0] * k, b[1] * k, b[2] * k, b[3] * k, -b[4], -b[5], b[2], b[3]); g.restore(); }
function ashi(g, s, [hx, hy, off, mae, oku], bob) {
const f = (s.ph + off) % 1, t = f < 0.6 ? 1 - 2 * f / 0.6 : -1 + 2 * ss(0.6, 1, f), up = f < 0.6 ? 0 : Math.sin((f - 0.6) / 0.4 * PI), k = mae ? 1 : -1, [a, b] = s.l, y0 = hy + bob;
let fx = hx + t * s.A * s.walk + k * s.hop * s.A * 1.5, fy = s.gy - up * s.walk * s.A * 0.5 - s.hop * s.A * (mae ? 1.15 : 0.6);
let dx = fx - hx, dy = fy - y0; const n = Math.hypot(dx, dy), l = clamp(n, 12, a + b - 0.2); dx *= l / n; dy *= l / n; fx = hx + dx; fy = y0 + dy;
const t1 = Math.atan2(-dx, dy) - k * Math.acos(clamp((a * a + l * l - b * b) / (2 * a * l), -1, 1)), kx = hx - Math.sin(t1) * a, ky = y0 + Math.cos(t1) * a;
part(g, oku ? s.b.w : s.b.l, kx, ky, Math.atan2(kx - fx, fy - ky)); part(g, oku ? s.b.v : s.b.u, hx, y0, t1);
}
function kumu(s) {
const g = s.g, [W, HH, ox, oy] = s.W, bob = (6 - Math.abs(Math.sin(s.ph * PI * 2)) * 4) * s.walk;
g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, s.cv.width, s.cv.height); g.setTransform(1.25 * s.m, 0, 0, 1.25, (s.m > 0 ? ox : W - ox) * 1.25, oy * 1.25); g.rotate(s.tilt);
for (const a of s.asi) ashi(g, s, a, bob);
if (s.b.o) part(g, s.b.o, -68, -12 + bob, s.shippo);
part(g, s.b.k, 0, bob, 0); g.translate(s.kubi[0], s.kubi[1] + bob); g.rotate(s.nod); part(g, s.b.a, 0, 0, 0);
const [ex0, ey0, r] = s.eye; g.lineCap = 'round'; g.strokeStyle = g.fillStyle = '#1d1b22'; g.lineWidth = r * 0.62; g.beginPath();
if (s.me < 0.35) { g.arc(ex0, ey0 - 2, r, 0.25, PI - 0.25); g.stroke(); } else { g.ellipse(ex0, ey0, r * 0.86, r * s.me, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex0 + r * 0.25, ey0 - r * 0.36 * s.me, r * 0.3, 0, 7); g.fill(); }
}
function someru(s, v) {
const g = s.g, w = s.cv.width, hh = s.cv.height, t = performance.now() / 2600, G2 = g.createLinearGradient(w * 0.1 * Math.sin(t), 0, w, hh * 0.5); s.iro.forEach((c, i) => G2.addColorStop(i / 4, c));
s.uc.globalCompositeOperation = 'copy'; s.uc.drawImage(s.cv, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = v; g.fillStyle = G2; g.fillRect(0, 0, w, hh); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(s.ut, 0, 0); g.globalCompositeOperation = 'source-over';
}
function utsusu(q, e, s, th, n) {
const [W, HH, ox, oy] = s.W, co = Math.cos(th), si = Math.sin(th), o = s.m > 0 ? ox : W - ox, base = oy + s.gy + 5, at = (h) => { const w = (h - 5) * s.u + s.y, z = D - s.z - w * co / T; if (z < 0.5) return null; const k = F / z; return [CX + (s.x + A * w * co / T) * k, HZ + (H - w * si) * k, k * s.u]; };
const r = e.height / HH, dan = (v) => Math.round(v * BS) / BS; let a = at(0), h0 = 0; for (let i = 1; i <= n; i++) { const h = base * i / n, b = at(h); if (!a || !b) return; const y0 = dan(a[1]), y1 = dan(b[1]); if (y0 === y1) continue; q.drawImage(e, 0, (base - h) * r, e.width, (h - h0) * r, a[0] - o * a[2], Math.min(y0, y1), W * a[2], Math.abs(y1 - y0)); a = b; h0 = h; }
}
function hikari() {
if (!ok) return; for (const g of [bg, lg]) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, ban.width, ban.height); g.setTransform(BS, 0, 0, BS, 0, -B0 * BS); }
for (const s of futari[0].z < futari[1].z ? futari : [ko, oya]) {
if (s.al < 0.01) continue; const up = Math.sin(s.th), tatsu = s.th > PI / 2 - 0.01, [W, HH, ox, oy] = s.W, k = F / (D - s.z) * s.u, x = CX + s.x * F / (D - s.z) - (s.m > 0 ? ox : W - ox) * k, y = HZ + (H - s.y) * F / (D - s.z) - (oy + s.gy) * k;
kumu(s); someru(s, 0.25 + 0.7 * up); s.h.globalCompositeOperation = s.uc.globalCompositeOperation = 'copy'; s.h.drawImage(s.cv, 0, 0, 88, 66); s.uc.drawImage(s.hc, 0, 0, s.ut.width, s.ut.height);
const put = (g, e) => { if (tatsu) g.drawImage(e, x, y, W * k, HH * k); else utsusu(g, e, s, s.th, 150); };
for (const g of [bg, lg]) { g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 0.92 * s.al; put(g, s.cv); g.globalCompositeOperation = 'source-over'; }
if (up > 0.3) { lg.globalAlpha = 0.5 * s.al * ss(0.3, 1, up); utsusu(lg, s.ut, s, 0, 120); }
if (up > 0.5) { lg.globalAlpha = 0.5 * s.al * ss(0.5, 1, up); lg.drawImage(s.ut, x - W * k * 0.06, y - HH * k * 0.06, W * k * 1.12, HH * k * 1.12); }
bg.globalAlpha = mix(0.16, 0.8, up * up) * s.al; put(bg, s.cv); lg.globalAlpha = mix(0.6, 0.16, up) * s.al; put(lg, s.cv);
}
bg.globalAlpha = lg.globalAlpha = 1;
}

function hizashi(i) {
const v = sv, x = (su + 1) * GS / 2, y = (1 - sv) * GS / 2, rise = ss(-1.25, 0.1, v), wg = mado[i][1], yg = yuka[i][1], grey = (a) => { const n = Math.round(255 * a); return 'rgb(' + n + ',' + n + ',' + n + ')'; };
wg.globalCompositeOperation = 'source-over'; const gr = wg.createRadialGradient(x, y, 0, x, y, GS * 0.95); gr.addColorStop(0, grey(mix(0.72, 1, rise))); gr.addColorStop(0.45, grey(mix(0.46, 0.95, rise))); gr.addColorStop(1, grey(mix(0.29, 0.74, rise))); wg.fillStyle = gr; wg.fillRect(0, 0, GS, GS);
wg.globalCompositeOperation = 'multiply'; wg.drawImage(moto[i][0], 0, 0); wg.globalCompositeOperation = 'lighter';
for (const [r, a, n] of [[GS * 0.36, 0.5, 1], [GS * 0.1, 1, 3]]) {
eg.globalCompositeOperation = 'source-over'; eg.clearRect(0, 0, GS, GS); eg.drawImage(moto[i][0], 0, 0); eg.globalCompositeOperation = 'destination-in';
const c = eg.createRadialGradient(x, y, n > 1 ? r * 0.62 : 0, x, y, r); c.addColorStop(0, 'rgba(0,0,0,1)'); c.addColorStop(1, 'rgba(0,0,0,0)'); eg.fillStyle = c; eg.fillRect(0, 0, GS, GS);
wg.globalAlpha = a * mix(0.55, 1, rise); for (let j = 0; j < n; j++) wg.drawImage(ex, 0, 0);
}
wg.globalAlpha = 1; wg.globalCompositeOperation = 'destination-in'; wg.beginPath(); wg.arc(GS / 2, GS / 2, GS / 2 - 1, 0, 7); wg.fill();
T = mix(0.6, 0.95, clamp((v + 1) / 1.44, 0, 1)); A = -su * 0.8; const saki = mix(-0.2, 2.7, ss(-1.2, 0.3, v));
yg.globalCompositeOperation = 'source-over'; yg.globalAlpha = 1; yg.fillStyle = '#000'; yg.fillRect(0, 0, FW, FH2); const c = YL / FH2, e = FW / 1080;
for (let j = 0; j < FH2; j++) {
const di = FH / (Y0 + (j + 0.5) * c - HZ), z = D - di, h = z * T, gy = (WY + WR - h) / (2 * WR), a = ss(0, 0.5, saki - z); if (gy < 0 || gy >= 1 || a <= 0) continue;
const s = F / di, w = 2 * WR * s * e, x0 = (CX + (A * z - WR) * s) * e;
yg.globalAlpha = a; yg.drawImage(mid[i][0], 0, gy * 319, 320, 1, x0, j, w, 1.4); yg.globalAlpha = a * clamp(z * 0.26, 0, 0.5); yg.drawImage(tiny[i][0], 0, gy * 39, 40, 1, x0, j, w, 1.4);
}
yg.globalCompositeOperation = 'lighter'; yg.globalAlpha = 0.5; yg.drawImage(yuka[i][0], 0, 0); yg.globalAlpha = 1; yg.globalCompositeOperation = 'multiply'; yg.drawImage(TT, 0, 0, FW, FH2);
yg.globalCompositeOperation = 'destination-in'; yg.globalAlpha = mix(0.35, 1, rise); yg.fillRect(0, 0, FW, FH2); yg.globalAlpha = 1;
if (i) return;
sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, 216, 216); sg.globalCompositeOperation = 'lighter'; sg.globalAlpha = 0.06 * rise;
for (let j = 1; j < 18; j++) {
const z = j * 0.11, s = F / (D - z) * 0.2, top = WY + WR - z * T, n = clamp(top / (2 * WR), 0, 1); if (n <= 0 || z > saki) break;
sg.drawImage(tiny[1][0], 0, 0, 40, 40 * n, CX * 0.2 + (A * z - WR) * s, HZ * 0.2 + (H - top) * s, 2 * WR * s, 2 * WR * n * s);
}
sg.globalAlpha = 1;
}
function heya() {
const r = ss(-1.25, 0.1, sv); yoru.style.opacity = (mix(0.82, 0.5, r) - 0.16 * akari).toFixed(3);
LY.andon.style.filter = LY.kabin.style.filter = 'brightness(' + (mix(0.3, 0.62, r) + 0.16 * akari).toFixed(2) + ')';
}
function okosu() {
const a = ss(0.02, 0.3, p), b = ss(0.12, 0.85, p); yE[0].style.opacity = 1 - a; yE[1].style.opacity = a; mE[0].style.opacity = 1 - b;
[[oya, 0, 0.8], [ko, 0.2, 1]].forEach(([s, f, t]) => { const v = clamp((p - f) / (t - f), 0, 1); s.z = s.mh / T; s.x = s.mx + A * s.z; s.th = ss(0, 1, v) * PI / 2; s.al = ss(0, 0.16, v); s.me = ss(0.75, 1, v); s.nod = mix(s === oya ? 0.3 : -0.12, 0, v); s.shippo = Math.sin(p * 30) * 0.3; });
}
function aruku(dq) {
oya.x = mix(XO, XA, q); oya.ph += dq * (XO - XA) / (oya.u * oya.A * 2 / 0.6); ko.x = mix(XK, 0.5, q); ko.z = mix(1.95, 1.66, ss(0.55, 1, q)); const h = Math.abs(Math.sin(q * 5 * PI)); ko.y = h * 0.055; ko.hop = h * 0.7; ko.tilt = -Math.sin(q * 10 * PI) * 0.1; ko.shippo = h * 0.5;
const n = Math.floor(q * 5); if (n !== note && q < 0.98) { note = n; env.play('chin', [1, 1.12, 1.26, 1.5, 1.68][n]); }
}

function ugoku(ms, put, end) { let t = 0, l = performance.now(); const f = (now) => { const dt = Math.min(50, now - l); if (dt < 28 && t + dt < ms) { requestAnimationFrame(f); return; } l = now; t += dt; put(Math.min(ms, t)); if (t < ms) requestAnimationFrame(f); else if (end) end(); }; requestAnimationFrame(f); }
const iku = (f) => { machi = null; env.go(); f(); }, susumu = (f) => { if (yubi) machi = f; else iku(f); };
const oikake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tsugi); } };
function tsugi(now) {
raf = 0; const dt = Math.min(0.05, (now - last) / 1000); if (dt < 0.028) { raf = requestAnimationFrame(tsugi); return; } last = now; const k = 1 - Math.exp(-dt * 10); let mada = false;
if (dan === 0 && !busy) { su += (tu - su) * k; sv += (tv - sv) * k; hizashi(0); heya(); const n = Math.floor((sv + 1.1) * 5); if (n !== note && n >= 0) { note = n; env.play('chin', [0.75, 0.84, 1, 1.12, 1.26, 1.5, 1.68, 2][clamp(n, 0, 7)]); } mada = Math.abs(tv - sv) + Math.abs(tu - su) > 0.004; if (sv > 0.5) { noboru(); return; } }
if (dan === 1 && !busy) { p += (pt - p) * k; if (pt - p < 0.004) p = pt; okosu(); hikari(); const n = Math.floor(p * 5); if (n > note) { note = n; env.play('kirarin', 0.8 + n * 0.1); } if (p >= 1) deru(); else mada = p !== pt; }
if (dan === 2 && !busy) { const v = Math.min((qt - q) * 5, 0.62) * dt, w = clamp(v / dt / 0.4, 0, 1); q = Math.min(1, q + v); oya.walk += (w - oya.walk) * 0.3; aruku(v); if (q > 0.995) tsuita(); else mada = qt - q > 0.002 || oya.walk > 0.02; hikari(); }
if (mada) oikake(); else if (!busy) ikizuku();
}
function noboru() {
if (busy || dan !== 0) return; busy = true; const a = su, b = sv; env.play('garasu', 1);
ugoku(mix(500, 2200, clamp((HI[1] - b) / 1.7, 0, 1)), (t) => { const u = ss(0, 1, t / mix(500, 2200, clamp((HI[1] - b) / 1.7, 0, 1))); su = mix(a, HI[0], u); sv = mix(b, HI[1], u); hizashi(0); heya(); }, () => { hizashi(1); dan = 1; note = -1; busy = false; okosu(); susumu(ikizuku); });
}
function deru() {
busy = true; const x0 = oya.x, z0 = oya.z, x1 = ko.x, z1 = ko.z; let a = 0;
if (env.tsubu) { env.tsubu.emit({ fx: 'kira', x: 59, y: 37, w: 26, h: 16, n: 12 }); env.tsubu.emit({ fx: 'kira', x: 37, y: 44, w: 12, h: 9, n: 6 }); }
const tobu = (s, t, f, n, xa, za, xb, zb, h) => { const u = clamp((t - f) / n, 0, 1), c = t < f ? ss(f - 220, f, t) : ss(f + n + 200, f + n, t); s.x = mix(xa, xb, u); s.z = mix(za, zb, u); s.y = 4 * h * u * (1 - u); s.hop = Math.sin(u * PI); s.tilt = -0.2 * Math.cos(u * PI) * s.hop * s.m; s.nod = u > 0 && u < 1 ? -0.1 : c * 0.16; };
ugoku(2700, (t) => {
tobu(oya, t, 260, 620, x0, z0, 0.28, 1.55, 0.26); tobu(ko, t, 900, 560, x1, z1, XK, 1.95, 0.24); if (t > 1500) { const u = (t - 1500) / 1100, w = clamp(Math.min(u, 1 - u) * 6, 0, 1); oya.x = mix(0.28, XO, clamp(u, 0, 1)); oya.walk = w * 0.8; oya.ph += 0.012 * w; }
if (t > 1900) { const h = Math.abs(Math.sin(clamp((t - 1900) / 700, 0, 1) * 2 * PI)); ko.y = h * 0.05; ko.hop = h * 0.4; ko.shippo = h * 0.6; }
const n = t > 1460 ? 4 : t > 900 ? 3 : t > 880 ? 2 : t > 260 ? 1 : 0; if (n !== a) { a = n; env.play(n === 1 || n === 3 ? 'pyon' : 'garasu', [0, 0.9, 0.9, 1.3, 1.4][n]); } hikari();
}, () => { oya.walk = 0; ko.y = ko.hop = 0; dan = 2; note = -1; busy = false; susumu(ikizuku); });
}
function tsuita() {
busy = true; q = 1; oya.walk = 0; dan = 3; const M = LY.moji.style;
susumu(() => ugoku(3000, (t) => {
const r = ss(0, 1500, t) * 175; M.maskImage = M.webkitMaskImage = t < 1500 ? 'radial-gradient(circle at 98% 70%,#000 ' + (r - 34).toFixed(1) + '%,transparent ' + r.toFixed(1) + '%)' : 'none';
akari = ss(100, 1500, t); heya(); oya.nod = -0.2 * ss(0, 700, t); const u = clamp((t - 1500) / 640, 0, 1); ko.y = 4 * 0.15 * u * (1 - u); ko.hop = Math.sin(u * PI); ko.tilt = -0.22 * Math.cos(u * PI) * ko.hop; ko.nod = -0.28 * ss(1200, 1500, t); hikari();
}, () => { busy = false; ikizuku(); }));
}
function ikizuku() {
clearInterval(iki); if (env.reduced) return; const t0 = performance.now(), no = oya.nod, nk = ko.nod, p0 = p;
iki = setInterval(() => {
if (document.hidden || busy || raf || hold) return; const t = (performance.now() - t0) / 1000;
if (dan === 1) { if (p0 < 0.05) { p = 0.035 + 0.035 * Math.sin(t * 2.4 - 1.5); okosu(); } else return; }
if (dan > 1) { const m = t % 3.7 > 3.5 ? 0.1 : 1; oya.me = m; ko.me = t % 2.9 > 2.72 ? 0.1 : 1; oya.nod = no + Math.sin(t * 1.1) * 0.05; ko.nod = nk + Math.sin(t * 1.7) * 0.07; ko.shippo = 0.2 + Math.sin(t * 7) * 0.28 * (Math.sin(t * 0.9) > 0 ? 1 : 0); }
if (dan) hikari();
}, 100);
}
function saigo() { clearInterval(iki); su = HI[0]; sv = HI[1]; p = q = akari = 1; dan = 3; busy = false; if (ok) { hizashi(0); hizashi(1); } okosu(); oya.z = 1.55; aruku(0); ko.y = ko.hop = ko.tilt = 0; oya.nod = -0.2; ko.nod = -0.28; heya(); hikari(); }
Promise.all([G.decode(), TT.decode(), BH.decode()]).catch(() => {}).then(() => {
if (!G.naturalWidth || !TT.naturalWidth || !BH.naturalWidth) return; ok = true; const k = GS / (2 * WR);
for (const i of [1, 0]) {
const g = moto[i][1]; g.drawImage(G, 0, 0, GS, GS);
if (!i) for (const s of futari) { const z = [s.me, s.nod]; s.me = 0; s.nod = s === oya ? 0.3 : -0.12; kumu(s); [s.me, s.nod] = z; const [W, HH, ox, oy] = s.W, u = s.u * k; g.drawImage(s.cv, (s.mx + WR) * k - (s.m > 0 ? ox : W - ox) * u, (WY + WR - s.mh) * k - (oy + s.gy) * u, W * u, HH * u); }
mid[i][1].imageSmoothingQuality = tiny[i][1].imageSmoothingQuality = 'high'; mid[i][1].drawImage(moto[i][0], 0, 0, 320, 320); tiny[i][1].drawImage(mid[i][0], 0, 0, 40, 40);
}
if (dan === 3 && !busy) saigo(); else { hizashi(0); heya(); if (dan) { hizashi(1); hikari(); } }
});
okosu(); heya();

return {
ready() {},
down(step, x, y) { yubi = 1; hold = [x, y]; },
move(step, x, y) {
if (!hold || busy) return; const dx = x - hold[0], dy = y - hold[1]; hold = [x, y];
if (dan === 0) { tu = clamp(tu + dx * 0.03, -0.7, 0.7); tv = clamp(tv - dy * 0.068, -1.28, 0.62); oikake(); }
if (dan === 1) { pt = Math.min(1, pt + Math.hypot(dx, dy) / 62); oikake(); }
if (dan === 2) { qt = clamp(qt - dx / 30, q, 1); oikake(); }
},
up(step, x, y, was) {
yubi = 0; hold = null; if (machi) { iku(machi); return true; } if (!was) return busy;
if (busy) return true; if (dan === 0 && tv > -0.45) noboru(); if (dan === 1 && pt > 0.45) { pt = 1; oikake(); } if (dan === 2 && qt > 0.3) { qt = 1; oikake(); } return true;
},
auto() { hold = null; if (busy) return; if (dan === 0) noboru(); else if (dan === 1) { pt = 1; oikake(); } else if (dan === 2) { qt = 1; oikake(); } },
finish: saigo,
};
}
