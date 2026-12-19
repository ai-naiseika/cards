const K = 0.8, TAU = 6.2832, HX = 540, HY = 480, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, frac = (v) => v - Math.floor(v);
const ASHI = [
  { r: [425, 440], h: [238, 345], z: [175, 455], c: [-30, 130], n: '羽根つき', s: '羽根はトンボの形。蚊よけのおまじないだったとも', o: ['hyoshigi', 1.3] },
  { r: [412, 505], h: [150, 600], z: [130, 680], c: [10, 90], n: '福笑い', s: '「笑う門には福来る」。笑って福を呼びこむ願いだとか', o: ['paper', 1] },
  { r: [438, 560], h: [195, 845], z: [215, 915], c: [40, 95], n: 'こま', s: '長く元気に回りつづけるこまは、新春の縁起物', o: ['puru', 1.1] },
  { r: [492, 590], h: [385, 955], z: [420, 985], c: [50, 60], n: 'すごろく', s: '江戸時代に、庶民の楽しみとして広まりました', o: ['kotsu', 1.2] },
  { r: [588, 590], h: [700, 955], z: [660, 985], c: [-50, 60], n: 'お手玉', s: 'ひとつ、ふたつ、みっつ。落とさないでね', o: ['posu', 1.2] },
  { r: [642, 560], h: [893, 850], z: [865, 915], c: [-40, 95], n: 'だるま', s: '倒れてもすぐ起き上がる、「七転び八起き」の縁起物', o: ['pon', 0.9] },
  { r: [668, 505], h: [925, 605], z: [950, 685], c: [-10, 90], n: 'かるた', s: 'ポルトガルから来たカード遊びがもとといわれます', o: ['paper', 1.5] },
  { r: [655, 440], h: [850, 345], z: [905, 455], c: [30, 130], n: '凧あげ', s: '子どもの成長を祝い、幸せを祈ってあげたとも', o: ['fuwa', 1.2] },
];
const IRO = ['#ea4f50', '#fff3d0', '#f8ca52', '#fff3d0'], SEN = '#8a3346';
const NARABI = [[[-34, 46, 0.4], [36, 62, -0.5], [-8, 70, 1], [44, 22, -0.6]], [[-28, 8, 0.9], [8, -38, -0.3], [34, 30, 2.6], [-14, 44, 0.4]], [[30, -30, -0.7], [-36, 34, 0.5], [4, 50, -0.4], [0, -8, 3]], [[-30, -14, 0], [30, -14, 0], [0, 14, 0], [0, 48, 0]]];

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.buhin.querySelector('img');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const F = ASHI.map((o, i) => ({ o, i, x: o.z[0], y: o.z[1], vx: 0, vy: 0, on: 0, a: 0, t: 0, p: [] }));
  const G = { x: HX, y: HY, s: 1, vx: 0, vy: 0, vs: 0 };
  let ok = false, raf = 0, last = 0, t = 0, dan = 0, kazu = 0, hold = null, busy = 0, tsugi = 0, aida = 0.5, sumi = 0, look = [0, 0], me = [0, 0], hiku = 0, ha = 0, au = 0, tobi = 0, wa = 0, ito = [HX, 1120], mitsu = 0;
  const spr = (n, x, y, s, r = 0, sx = 1, sy = 1) => { const [bx, by, w, h] = d.b[n], z = B.naturalWidth / 1080; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); g.drawImage(B, (bx - w) * z, (by - h) * z, w * 2 * z, h * 2 * z, -w, -h, w * 2, h * 2); g.restore(); };
  const sen = (pts, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0], pts[1]); if (pts.length > 4) g.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else g.lineTo(pts[2], pts[3]); g.stroke(); };

  const ASOBI = [
    (x, y, a, q) => { const p = frac(q / 0.95), r = mix(-2.5, -0.42, a) - a * 0.42 * Math.exp(-p * 7) * Math.cos(p * 9); spr('hagoita', x + Math.sin(r) * 92, y - Math.cos(r) * 92, 0.86, r); const hy = q > 0 ? -206 - 4 * 112 * p * (1 - p) : -160; spr('hane', x + mix(40, -78, a), y + mix(40, hy, a), 0.86, q > 0 ? p * TAU : 2.6); },
    (x, y, a, q) => { const X = x - 4, Y = y - 84, r = Math.sin(t * 2.2) * 0.05 * a + (1 - a) * 0.16; spr('daishi', X, Y, 0.95, r); const k = Math.floor(q / 1.15), u = ss(0, 0.42, frac(q / 1.15) * 1.15), P = NARABI[q > 0 ? (k + 3) % 4 : 0], N = NARABI[k % 4]; g.save(); g.translate(X, Y); g.rotate(r); ['me', 'me', 'hana', 'kuchi'].forEach((n, i) => { const A = q > 0 ? P[i] : N[i], b = N[i]; spr(n, mix(A[0], b[0], u), mix(A[1], b[1], u) - Math.sin(u * 3.1416) * 18, 0.86, mix(A[2], b[2], u)); }); g.restore(); },
    (x, y, a, q) => {
      const r = mix(1.15, Math.sin(q * 6.5) * 0.07, a); g.save(); g.translate(x, y - 8); g.rotate(r); g.translate(0, -88 * 0.95); g.scale(0.95, 0.95); spr('koma', 0, 0, 1); const w = q * 15; g.save(); g.translate(0, -8); g.scale(1, 0.27); g.beginPath(); g.arc(0, 0, 91, 0, TAU); g.fillStyle = SEN; g.fill(); for (let i = 0; i < 8; i++) { g.fillStyle = IRO[i % 4]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 84, w + i * TAU / 8, w + (i + 1.04) * TAU / 8); g.fill(); } g.fillStyle = '#3f93cf'; g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fill(); g.restore(); sen([0, -10, 0, -44], 22, SEN); sen([0, -10, 0, -44], 12, '#f8ca52'); g.restore();
    },
    (x, y, a, q) => { const p = frac(q / 1.5), f = Math.min(1, p / 0.72), k = Math.floor(q / 1.5); spr('sai' + (q > 0 ? (f < 1 ? Math.floor(f * 7) + k : k + 7) % 3 : 1), x - 6, y - 50 - (q > 0 ? 4 * 165 * f * (1 - f) : 0), 0.92, q > 0 ? f * TAU * 1.25 - TAU * 0.25 * ss(0.8, 1, f) : 0.1); },
    (x, y, a, q) => { [[-34, -24], [34, -24], [0, -74]].forEach(([dx, dy], i) => { const w = (q / 1.25 + i / 3) * TAU; spr('te' + i, x + mix(dx, Math.cos(w) * 74, a), y + mix(dy, -112 - Math.sin(w) * 88, a), 0.88, a * w); }); },
    (x, y, a, q) => { const p = q % 2.7, r = q > 0 ? 1.15 * Math.exp(-p * 1.5) * Math.cos(p * 6.4) : Math.sin(t) * 0.04; spr('daruma', x + r * 40, y - 84 - Math.abs(r) * 4, 0.86, r); },
    (x, y, a, q) => { const p = frac(q / 1.35), f = Math.min(1, p / 0.66), n = q > 0 ? f : 0; spr('fudaE', x + 14, y - 66, 0.92, 0.2 + Math.sin(t * 2) * 0.04); spr('fudaJi', x - 30 - Math.sin(n * 3.1416) * 26, y - 62 - 4 * 118 * n * (1 - n), 0.92, -0.16 - n * TAU, 1, 1); },
    (x, y, a, q) => { const X = x + mix(26, 44 + Math.sin(t * 1.7) * 22, a), Y = y + mix(-70, -206 + Math.cos(t * 2.3) * 12, a), r = Math.sin(t * 1.7 + 0.6) * 0.14; sen([x, y, x + 34, mix(y, Y, 0.4), X, Y + 30], 4, '#b5485a'); spr('kodako', X, Y, 0.84, r); },
  ];
  function ashiE(f) {
    const o = f.o, L = Math.hypot(f.x - o.r[0], f.y - o.r[1]), ux = o.r[0] - HX, uy = o.r[1] - HY + 30, ul = Math.hypot(ux, uy), yu = Math.sin(t * 2.1 + f.i * 1.3) * 12, p1 = [o.r[0] + ux / ul * L * 0.42, o.r[1] + uy / ul * L * 0.42 + yu], p2 = [f.x + o.c[0] * clamp(L / 240, 0.4, 1.3), f.y + o.c[1] * clamp(L / 240, 0.4, 1.3) - yu * 0.5], P = f.p, n = 15;
    for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; P[i] = [v * v * v * o.r[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * f.x, v * v * v * o.r[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * f.y, 74 - 44 * Math.pow(u, 0.8)]; }
    g.lineCap = 'round'; for (const [w0, w1, k, col] of [[13, 1, 0, SEN], [0, 1, 0, '#d55a62'], [0, 0.8, 0.09, '#fa8a74'], [0, 0.2, 0.25, '#ffc4b0']]) { g.strokeStyle = col; for (let i = 1; i <= n; i++) { const A = P[i - 1], C = P[i], w = C[2]; g.lineWidth = w * w1 + w0; g.beginPath(); g.moveTo(A[0] - w * k, A[1] - w * k * 1.1); g.lineTo(C[0] - w * k, C[1] - w * k * 1.1); g.stroke(); } }
    const mk = f.i < 4 ? 1 : -1; for (let i = 5; i <= n; i += 2) { const A = P[i - 1], C = P[i], l = Math.hypot(C[0] - A[0], C[1] - A[1]) || 1, nx = -(C[1] - A[1]) / l * mk, ny = (C[0] - A[0]) / l * mk, w = C[2]; g.fillStyle = '#ffe6da'; g.strokeStyle = '#c94e5a'; g.lineWidth = 3; g.beginPath(); g.arc(C[0] - nx * w * 0.2, C[1] - ny * w * 0.2, w * 0.15 + 1, 0, TAU); g.fill(); g.stroke(); }
  }
  function kao() {
    const gyu = hiku > 24, pa = tobi && t - tobi < 1.5, niko = !pa && sumi, hima = !kazu && !gyu; g.save(); g.translate(HX, HY); g.scale(0.87, 0.87); g.rotate(wa); spr('atama', 0, 0, 1, 0, 1 + hiku * 0.0006, 1 - hiku * 0.0006); g.lineCap = 'round'; g.lineJoin = 'round';
    for (const k of [-1, 1]) {
      const x = k * 68 + me[0] * 12, y = 8 + me[1] * 9; g.strokeStyle = g.fillStyle = '#43202e'; g.lineWidth = 11;
      if (gyu) { g.beginPath(); g.moveTo(x + k * 20, y - 18); g.lineTo(x - k * 14, y); g.lineTo(x + k * 20, y + 16); g.stroke(); }
      else if (niko) { g.beginPath(); g.arc(x, y + 14, 25, 3.5, 5.92); g.stroke(); }
      else { const h = pa ? 36 : hima ? 25 : (t % 3.4 < 0.12 ? 4 : 28); g.save(); if (hima) { g.beginPath(); g.rect(x - 40, y - 4, 80, 60); g.clip(); } g.beginPath(); g.ellipse(x, y, pa ? 28 : 21, h, 0, 0, TAU); g.fill(); g.restore(); if (hima) { g.lineWidth = 8; g.beginPath(); g.moveTo(x - 29, y - 4); g.lineTo(x + 29, y - 4); g.stroke(); } if (h > 5) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 8, y + (hima ? 7 : -11), hima ? 5 : 9, 0, TAU); if (pa) g.arc(x + 9, y + 13, 6, 0, TAU); g.fill(); } }
    }
    const X = me[0] * 14, Y = 70 + me[1] * 8; if (hima) { g.strokeStyle = SEN; g.lineWidth = 8; g.beginPath(); g.moveTo(X - 18, Y + 4); g.quadraticCurveTo(X - 8, Y - 8, X, Y + 2); g.quadraticCurveTo(X + 8, Y + 12, X + 18, Y); g.stroke(); }
    else if (niko) { g.fillStyle = '#7a2036'; g.strokeStyle = SEN; g.lineWidth = 7; g.beginPath(); g.moveTo(X - 34, Y - 12); g.quadraticCurveTo(X, Y - 2, X + 34, Y - 12); g.quadraticCurveTo(X + 28, Y + 34, X, Y + 34); g.quadraticCurveTo(X - 28, Y + 34, X - 34, Y - 12); g.fill(); g.stroke(); g.fillStyle = '#ff8c92'; g.beginPath(); g.ellipse(X, Y + 23, 15, 9, 0, 0, TAU); g.fill(); }
    else { const s = pa ? 1.25 : gyu ? 0.8 : 1; for (const [r, col] of [[34, SEN], [27, '#ea4f50'], [13, '#7a2036']]) { g.fillStyle = col; g.beginPath(); g.ellipse(X, Y, r * s, r * 0.92 * s, 0, 0, TAU); g.fill(); } }
    g.restore();
  }
  const soto = (x, y) => [G.x + (x - HX) * G.s, G.y + (y - HY) * G.s], uchi = (x, y) => [HX + (x - G.x) / G.s, HY + (y - G.y) / G.s];
  function draw() {
    if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); const kb = soto(HX, 712);
    sen([kb[0], kb[1], mix(kb[0], ito[0], 0.4) - 14, mix(kb[1], ito[1], 0.6), ito[0], ito[1]], 5, '#b5485a'); if (ito[1] < 1100) { sen([ito[0], ito[1], ito[0] - 8, 1110], 5, '#b5485a'); g.fillStyle = SEN; g.beginPath(); g.arc(ito[0], ito[1], 17, 0, TAU); g.fill(); g.fillStyle = '#f8ca52'; g.beginPath(); g.arc(ito[0], ito[1], 11, 0, TAU); g.fill(); }
    g.save(); g.translate(G.x, G.y); g.scale(G.s, G.s); g.translate(-HX, -HY);
    for (const f of F) ashiE(f); for (const f of F) ASOBI[f.i](f.x, f.y, f.a, f.on ? f.t : 0);
    kao(); for (const k of [-1, 1]) sen([HX + k * 96, 566, HX + k * 70, 640, HX, 712], 4.5, '#b5485a'); g.restore();
  }
  const hanashi = (f) => { if (t < mitsu) return; mitsu = t + 1; env.fuda({ ji: f.o.n, s: f.o.s, x: 50, y: f.i % 7 ? 12 : 89, d: 2400 }); };
  function hajime(f, yubi) {
    look = [clamp((f.o.h[0] - HX) / 300, -1, 1), clamp((f.o.h[1] - HY) / 300, -1, 1)]; f.vy -= 380; busy = performance.now() + 6000; if (yubi) hanashi(f); if (f.on) { env.play('poyon', 1.1); return; }
    f.on = 1; f.t = 0; kazu++; env.play(f.o.o[0], f.o.o[1]); env.play('poyon', 0.8 + kazu * 0.06); tsugi = t + (yubi ? 2.1 : aida); if (kazu === 8) sumi = t;
  }
  const ateru = (X, Y, R, nozoku) => { let b = null, bd = R; for (const f of F) { if (f === nozoku) continue; let q = Math.hypot(X - f.x, Y - f.y + 80) - 30; for (let i = 6; i < f.p.length; i++) q = Math.min(q, Math.hypot(X - f.p[i][0], Y - f.p[i][1])); if (q < bd) { bd = q; b = f; } } return b; };
  function tobu() { if (tobi) return; tobi = t; hold = null; au = 0; ha = 0; busy = performance.now() + 5000; for (const f of F) f.vy += 900; env.go(); }
  function step(dt) {
    t += dt; if (dan === 0 && kazu && kazu < 8 && !(hold && hold.f) && t > tsugi) { aida = 0.42; hajime(F.find((f) => !f.on), false); }
    if (sumi && dan === 0 && !hold && t > sumi + 0.9) { dan = 1; env.go(); }
    if (au) { au += dt; ha = ss(0, 0.5, au) * 150; ito = [mix(ito[0], HX, dt * 8), 730 + ha * 1.05]; if (au > 0.75) tobu(); }
    hiku += (ha - hiku) * Math.min(1, dt * 18); if (!au && !(hold && hold.ito)) ito = [mix(ito[0], HX - 40, Math.min(1, dt * 6)), mix(ito[1], 1130, Math.min(1, dt * 9))];
    const ta = tobi ? t - tobi : 0, ty = tobi ? (ta < 0.5 ? 330 : 598) : HY + hiku * 0.62, ts = tobi ? 0.84 : 1, k = tobi ? (ta < 0.5 ? 46 : 22) : 120, dd = tobi ? 6.5 : 13; G.vy += ((ty + Math.sin(t * 1.5) * 9 - G.y) * k - G.vy * dd) * dt; G.vs += ((ts - G.s) * 30 - G.vs * 9) * dt; const dy = G.vy * dt; G.y += dy; G.s += G.vs * dt; G.x = HX + Math.sin(t * 0.9) * 8; wa = Math.sin(t * 1.2) * 0.035 + clamp(G.vy * 0.00005, -0.1, 0.1);
    for (const f of F) {
      f.a += ((f.on ? 1 : 0) - f.a) * Math.min(1, dt * 7); if (f.on) f.t += dt; const o = f.o, w = t * (f.on ? 3.4 : 1.4) + f.i * 1.7; let x = mix(o.z[0], o.h[0], f.a) + Math.sin(w) * (f.on ? 8 : 4), y = mix(o.z[1], o.h[1], f.a) + Math.cos(w * 1.2) * (f.on ? 8 : 4), kk = 150, dk = 9;
      if (hold && hold.f === f) { [x, y] = uchi(hold.x, hold.y); y += 30; kk = 420; dk = 30; }
      f.vx += ((x - f.x) * kk - f.vx * dk) * dt; f.vy += ((y - f.y) * kk - f.vy * dk) * dt; f.x += f.vx * dt; f.y += f.vy * dt - dy * 0.35;
    }
    me[0] += (look[0] * (sumi ? 0 : 1) - me[0]) * Math.min(1, dt * 8); me[1] += (look[1] * (sumi ? 0 : 1) - me[1]) * Math.min(1, dt * 8);
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < (now < busy || hold || au ? 31 : 47)) return;
    let dt = Math.min(0.12, (now - last) / 1000); last = now; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } draw();
  }
  B.decode().catch(() => {}).then(() => { ok = true; draw(); if (!env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } });
  return {
    ready(i) { if (i) dan = i; },
    down(i, x, y) { const X = x * 10.8, Y = y * 10.8, f = ateru(...uchi(X, Y), i ? 60 : 95); hold = { x: X, y: Y, f, ito: i === 1 && !f, y0: Y }; if (f) hajime(f, true); else if (i === 1) ito = [X, Math.max(Y, 700)]; },
    move(i, x, y) {
      if (!hold) return; hold.x = x * 10.8; hold.y = y * 10.8; busy = performance.now() + 2500;
      if (hold.ito) { ha = clamp((hold.y - hold.y0) * 0.95, 0, 190); ito = [hold.x, Math.max(700, hold.y)]; return; }
      const [X, Y] = uchi(hold.x, hold.y); if (hold.f && Math.hypot(X - hold.f.o.h[0], Y + 30 - hold.f.o.h[1]) > 165) { hold.mae = hold.f; hold.f = null; env.play('poyon', 1.3); }
      if (!hold.f) { const f = ateru(X, Y, 70, hold.mae); if (f) { hold.f = f; if (!f.on || i) hajime(f, true); } }
    },
    up(i, x, y, was) {
      const h = hold; hold = null; if (!h) return false; if (h.f || (kazu && !i)) return true; if (!was) { ha = 0; return false; }
      if (i === 1) { if (hiku > 55) tobu(); else { ha = 0; env.fuda({ ji: 'もっと、ぐいっと', s: '下へ引いて、はなして', x: 50, y: 12, d: 1500 }); } } else env.fuda({ ji: '足に、さわって', s: 'どの足からでも', x: 50, y: 12, d: 1500 }); return true;
    },
    auto(i) { hold = null; busy = performance.now() + 5000; if (i === 1) { if (!tobi) au = 0.001; } else { aida = 0.24; tsugi = t; if (!kazu) hajime(F[0], false); } },
    finish() { kazu = 8; sumi = tobi = 0.001; t = 5.1; dan = 2; Object.assign(G, { y: 598, s: 0.84 }); for (const f of F) Object.assign(f, { on: 1, a: 1, t: 3.6 + f.i * 0.21, x: f.o.h[0], y: f.o.h[1] }); if (ok) draw(); },
  };
}
