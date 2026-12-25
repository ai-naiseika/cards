const K = 0.8, TAU = 6.2832, KX = 720, KY = 132, SX = 278, SY = 572, NW = 440, RO = 180, ATARI = 0.15, CP = (KX / 10.8).toFixed(2) + '% 40.74%', INK = '#3b2846', clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, SEN = '#463660';

export function create(env) {
const d = env.d, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.buhin.querySelector('img'), A = env.layers[d.asa].querySelector('img');
c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
let ok = false, raf = 0, last = 0, t = 0, th = 0, tv = 0, ph = 0, pv = 0, n = 0, ut = 9, hold = null, au = 0, tobi = false, busy = 0, oto = 0, asa = 0, pop = 0; const Z = { r: 0, vr: 0, q: 0, vq: 0, h: [0, 0], vh: [0, 0] }, Y = { o: 0, y: 0, v: 0, x: 0, r: 0 }, wa = [];
const yuki = Array.from({ length: 34 }, (_, i) => [(i * 397) % 1080, (i * 613) % 1080, 3 + (i * 7) % 5, 34 + (i * 29) % 38, i * 1.7]);
const spr = (k, x, y, s = 1, sy = 1) => { const [bx, by, w, h] = d.b[k], z = B.naturalWidth / 1080; g.drawImage(B, (bx - w) * z, (by - h) * z, w * 2 * z, h * 2 * z, x - w * s, y - h * s * sy, w * 2 * s, h * 2 * s * sy); };
const sen = (p, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 4) g.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]); g.stroke(); };
const maru = (x, y, rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); };

function suzuE(x, y) {
const biri = ut < 1.3 ? Math.sin(t * 74) * 7 * Math.exp(-ut * 2.6) : 0, me = ut < 1.25 ? 2 : asa ? 3 : hold || au ? 1 : 0, S = d.zs[0];
g.save(); g.translate(x + biri, y - 26); g.rotate(Z.r + th * 0.85); g.scale(1 - Z.q * 0.75, 1 + Z.q); g.scale(S, S); g.translate(0, -78);
const M = g.getTransform().inverse(), loc = (wx, wy) => M.transformPoint(new DOMPoint(wx * K, wy * K)), u = ss(0.2, 0.7, asa), f = Math.sin(t * 9) * 5;
for (const k of [-1, 1]) {
const a = loc(x + k * RO, y - 24), b = loc(SX + k * RO, KY + 8), s = (-6 - a.y) / (b.y - a.y), rx = a.x + (b.x - a.x) * s;
const hx = rx + (k * 124 - rx) * u, hy = -6 + (-66 + f * k + 6) * u;
for (const [w, col] of [[33, SEN], [24, '#ffd052']]) sen([k * 80, 26, (k * 80 + hx) / 2 + k * 4, (26 + hy) / 2 + 12, hx, hy], w, col);
maru(hx, hy, 17.5, 17.5, SEN); maru(hx, hy, 13, 13, '#ffd052'); maru(hx - 3.5, hy - 4.5, 4.5, 4.5, '#fff6c8');
const fx = k * 44 + (Math.sin(t * 3 + k) * 3 - tv * 6) / S;
for (const [w, col] of [[36, SEN], [27, '#ffd052']]) sen([k * 40, 72, k * 42, 104, fx, 126], w, col);
g.lineWidth = 4; g.strokeStyle = SEN; g.fillStyle = '#ea4f50'; g.beginPath(); g.ellipse(fx, 146, 20, 6.5, 0, 0, TAU); g.fill(); g.stroke();
g.fillStyle = '#fffaf2'; g.lineWidth = 5; g.beginPath(); g.ellipse(fx, 134, 17, 12.5, k * 0.15, 0, TAU); g.fill(); g.stroke();
sen([fx - 8, 127, fx - 3, 133, fx, 138], 4, '#ea4f50'); sen([fx + 8, 127, fx + 3, 133, fx, 138], 4, '#ea4f50');
}
spr('suzu', 0, d.zs[1], 1 / S);
for (const k of [0, 1]) {
const m = k ? 1 : -1, e = Z.h[k] * 0.25; g.beginPath(); g.moveTo(m * 2, -96); g.quadraticCurveTo(m * 18 + e * 0.4, -80, m * 26 + e, -56); g.lineTo(m * 36 + e, -64); g.lineTo(m * 46 + e, -54); g.quadraticCurveTo(m * 38 + e * 0.4, -84, m * 16, -100); g.closePath();
g.fillStyle = '#ea4f50'; g.fill(); g.strokeStyle = SEN; g.lineWidth = 4.5; g.lineJoin = 'round'; g.stroke();
}
for (const k of [-1, 1]) {
const X = k * 38, yy = -2, q = g.createRadialGradient(k * 64, 20, 1, k * 64, 20, 24); q.addColorStop(0, 'rgba(255,112,122,.72)'); q.addColorStop(1, 'rgba(255,112,122,0)'); g.fillStyle = q; g.beginPath(); g.arc(k * 64, 20, 24, 0, TAU); g.fill();
if (me === 2) { g.strokeStyle = INK; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.62 * k + t * 10 * k, r = 2 + i * 0.7; g.lineTo(X + Math.cos(a) * r, yy + Math.sin(a) * r); } g.stroke(); }
else if (me === 3 || (me === 0 && t % 3.3 < 0.12)) { g.strokeStyle = INK; g.lineWidth = me === 3 ? 7 : 5.5; g.lineCap = 'round'; g.beginPath(); if (me === 3) g.arc(X, yy + 10, 15, 3.6, 5.82); else { g.moveTo(X - 14, yy + 2); g.quadraticCurveTo(X, yy + 9, X + 14, yy + 2); } g.stroke(); }
else {
const rx = me === 1 ? 16 : 15, ry = me === 1 ? 19 : 17;
g.save(); g.fillStyle = INK; g.beginPath(); g.ellipse(X, yy, rx, ry, 0, 0, TAU); g.fill(); g.clip(); g.fillStyle = 'rgba(160,120,210,.55)'; g.beginPath(); g.ellipse(X, yy + ry * 0.62, rx * 0.72, ry * 0.42, 0, 0, TAU); g.fill(); g.restore();
maru(X - rx * 0.32, yy - ry * 0.4, rx * 0.38, rx * 0.38, '#fff'); maru(X + rx * 0.34, yy + ry * 0.36, rx * 0.17, rx * 0.17, 'rgba(255,255,255,.85)'); if (me === 1) maru(X + rx * 0.3, yy - ry * 0.5, rx * 0.13, rx * 0.13, '#fff');
sen([X + k * rx * 0.72, yy - ry * 0.72, X + k * rx * 0.98, yy - ry * 0.9, X + k * rx * 1.2, yy - ry * 1.02], 4, INK);
}
}
if (me === 2) sen([-14, 26, -7, 18, 0, 26, 7, 34, 14, 26], 5, INK);
else if (me === 1) { g.fillStyle = '#a8324a'; g.strokeStyle = INK; g.lineWidth = 4.5; g.beginPath(); g.ellipse(0, 25, 8, 9.5, 0, 0, TAU); g.fill(); g.stroke(); maru(0, 29, 4.5, 4.5, '#ff8c92'); }
else {
const w = me === 3 ? 17 : 10, h = me === 3 ? 19 : 12, kuchi = () => { g.beginPath(); g.moveTo(-w, 19); g.quadraticCurveTo(0, 24, w, 19); g.quadraticCurveTo(w * 0.8, 19 + h, 0, 19 + h); g.quadraticCurveTo(-w * 0.8, 19 + h, -w, 19); g.closePath(); };
g.save(); kuchi(); g.fillStyle = '#a8324a'; g.fill(); g.clip(); maru(0, 19 + h, w * 0.62, w * 0.62, '#ff8c92'); g.restore(); kuchi(); g.strokeStyle = INK; g.lineWidth = 4.5; g.lineJoin = 'round'; g.stroke();
}
if (Y.o === 2) yukiE(0, -150, 0.6, 0); g.restore();
}
function yukiE(x, y, s, r) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.beginPath(); g.moveTo(-58, 22); g.quadraticCurveTo(-66, -12, -34, -20); g.quadraticCurveTo(-14, -46, 14, -32); g.quadraticCurveTo(48, -36, 56, -4); g.quadraticCurveTo(68, 22, 44, 24); g.quadraticCurveTo(26, 12, 10, 26); g.quadraticCurveTo(-12, 14, -28, 26); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = SEN; g.stroke(); g.fillStyle = '#c9c4ea'; g.fill(); g.save(); g.clip(); g.translate(-5, -9); g.scale(0.98, 0.94); g.fillStyle = '#fff'; g.fill(); g.restore(); g.restore(); }
function draw() {
if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); const yo = 1 - ss(0, 1, asa);
if (yo < 1) { const q = g.createRadialGradient(KX, 430, 80, KX, 430, 420); q.addColorStop(0, 'rgba(255,240,180,' + 0.6 * (1 - yo) + ')'); q.addColorStop(1, 'rgba(255,240,180,0)'); g.fillStyle = q; g.fillRect(200, 0, 880, 900); }
for (const w of wa) {
if (w.u < 0) continue; const R = 170 + w.u * w.v, a = clamp(1 - w.u / w.l, 0, 1); for (const [lw, col] of w.kin ? [[46, 'rgba(255,226,130,' + 0.35 * a + ')'], [15, 'rgba(255,250,214,' + a + ')']] : [[26, 'rgba(255,220,140,' + 0.22 * a + ')'], [7, 'rgba(255,240,190,' + 0.9 * a + ')']]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.arc(KX, 440, R, 0, TAU); g.stroke(); }
}
g.save(); g.translate(KX, KY); g.rotate(ph + (ut < 1.5 ? Math.sin(t * 60) * 0.006 * Math.exp(-ut * 2.4) : 0)); sen([-24, 0, 0, 24, 0, 46, 0, 24, 24, 0], 15, SEN); sen([-24, 0, 0, 24, 0, 46, 0, 24, 24, 0], 7, '#8a7fae'); spr('kane', 0, 348); const hi = Math.exp(-ut * 1.6); if (hi > 0.03) { g.globalAlpha = hi * 0.7; const q = g.createRadialGradient(0, 372, 10, 0, 372, 190); q.addColorStop(0, '#fff2b0'); q.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = q; g.fillRect(-190, 180, 380, 380); g.globalAlpha = 1; } const s = 1 + Math.sin(Math.min(1, pop) * Math.PI) * 0.34; spr('k' + (105 + n), 0, 366, s * (n === 3 ? 1.05 : 1)); g.restore();
const x = SX + Math.sin(th) * NW, y = SY - NW * (1 - Math.cos(th)); for (const k of [-RO, RO]) { sen([SX + k, KY + 8, SX + k, KY + 8, x + k, y - 24], 17, SEN); sen([SX + k, KY + 8, SX + k, KY + 8, x + k, y - 24], 8, '#f3e6cc'); }
spr('shumoku', x, y); suzuE(x - 4, y);
if (Y.o === 1 || Y.o === 3) yukiE(Y.x, Y.y, 1, Y.r);
if (yo > 0.02) { g.fillStyle = 'rgba(255,255,255,' + 0.85 * yo + ')'; g.beginPath(); for (const [x0, y0, r, v, w] of yuki) { const X = (x0 + Math.sin(t * 0.7 + w) * 26 + 1080) % 1080, yy = (y0 + t * v) % 1080; if (yy < 26) continue; g.moveTo(X + r, yy); g.arc(X, yy, r, 0, TAU); } g.fill(); }
}
const wake = (ms) => { busy = Math.max(busy, performance.now() + ms); };
function goon() {
n++; ut = 0; pop = 0; tobi = false; wake(5200); pv += 0.62; Z.vr += 1.6; Z.vq -= 3.4; env.play('taiko', n === 3 ? 0.5 : 0.56); env.play('chime', n === 3 ? 0.62 : 0.5);
for (let i = 0; i < 3; i++) wa.push({ u: -i * 0.2, v: 520, l: 1.6, kin: false });
if (n === 2) Object.assign(Y, { o: 1, x: SX - 4, y: 70, v: 0, r: 0 }); if (n === 3) { asa = 0.0001; wa.push({ u: 0, v: 860, l: 1.7, kin: true }); if (Y.o === 2) Object.assign(Y, { o: 3, x: SX + 10, y: SY - 322, v: -900, r: 0 }); A.style.clipPath = 'circle(0px at ' + CP + ')'; env.play('kirarin', 0.9); } env.go();
}
const hanasu = () => { hold = null; au = 0; tobi = true; wake(2600); env.play('fuwa', 0.8); };
function step(dt) {
t += dt; ut += dt; pop += dt * 2.6; const pull = hold ? hold.th : au ? -0.36 * ss(0, 0.75, au) : 0; if (au) { au += dt; if (au > 0.95) hanasu(); }
const tv0 = tv; if (hold || au) { tv += ((pull - th) * 320 - tv * 30) * dt; } else tv += (-Math.sin(th) * (tobi ? 34 : 17) - tv * (tobi ? 0.1 : 1.5)) * dt; th += tv * dt;
if (th > ATARI) { th = ATARI; if (tobi && n < 3 && tv > 0.5) { tv *= -0.42; goon(); } else tv = -Math.abs(tv) * 0.35; } if (tobi && Math.abs(th) < 0.02 && Math.abs(tv) < 0.05) tobi = false;
pv += (-ph * 30 - pv * 1.3) * dt; ph += pv * dt * 0.42; const a = (tv - tv0) / dt;
Z.vr += (-Z.r * 130 - Z.vr * 7 - clamp(a, -30, 30) * 0.35) * dt; Z.r = clamp(Z.r + Z.vr * dt, -0.16, 0.16); Z.vq += (-Z.q * 200 - Z.vq * 8 + (hold || au ? 14 : 0)) * dt; Z.q = clamp(Z.q + Z.vq * dt, -0.2, 0.2);
for (const k of [0, 1]) { Z.vh[k] += (-Z.h[k] * 60 - Z.vh[k] * 4 - clamp(a, -40, 40) * 34 + Math.sin(t * 1.6 + k) * 60) * dt; Z.h[k] = clamp(Z.h[k] + Z.vh[k] * dt, -70, 70); }
for (const w of wa) w.u += dt; while (wa.length && wa[0].u > wa[0].l) wa.shift();
if (Y.o === 1 && ut > 0.45) { Y.v += 2600 * dt; Y.y += Y.v * dt; Y.x = SX - 4 + Math.sin(th) * NW; if (Y.y > SY - 322) { Y.o = 2; Z.vq -= 3; } }
if (Y.o === 3) { Y.v += 2600 * dt; Y.y += Y.v * dt; Y.x -= 330 * dt; Y.r -= 5 * dt; if (Y.y > 1180) Y.o = 0; }
if (asa && asa < 1) { asa = Math.min(1, asa + dt / 1.55); A.style.clipPath = asa < 1 ? 'circle(' + (170 + asa * 1.55 * 860) / 10.8 * 1 + '% at ' + CP + ')' : 'none'; }
}
function tick(now) {
raf = requestAnimationFrame(tick); if (document.hidden || now - last < (now < busy || hold || au || tobi ? 31 : asa ? 64 : 47)) return;
let dt = Math.min(0.12, (now - last) / 1000); last = now; while (dt > 0) { step(Math.min(dt, 0.01)); dt -= 0.01; } draw();
}
B.decode().catch(() => {}).then(() => { ok = true; draw(); if (!env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } });
return {
ready() {},
down(i, x) { if (tobi && n === i) return; hold = { x: x * 10.8, th0: th, th }; wake(1500); },
move(i, x) { if (!hold) return; hold.th = clamp(hold.th0 + (x * 10.8 - hold.x) / NW * 1.05, -0.38, 0.06); const q = performance.now(); if (hold.th < -0.06 && q - oto > 340) { oto = q; env.play('kyu', 0.6 - hold.th * 0.6); } },
up(i, x, y, was) { if (!was) { hold = null; return false; } if (!hold) return true; if (th < -0.15) hanasu(); else { hold = null; env.fuda({ ji: 'もっと、ひいて', s: '左へ、ぐーっと', x: 30, y: 87, d: 1400 }); } return true; },
auto() { hold = null; if (!tobi && n < 3) { au = 0.001; wake(3000); } },
finish() { n = 3; asa = 1; t = 2; ut = 9; pop = 1; if (ok) draw(); },
};
}
