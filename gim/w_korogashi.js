const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, RR = d.r, [HX, HY, HW, HH] = d.hako, [TX, TY, TW, TH] = d.hakoT, S = 0.8, img = (n) => env.layers[n].querySelector('img');
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [c1, g1] = sheet(1080 * S, 1080 * S), [c2, g2] = sheet(1080 * S, 1080 * S), box = document.createElement('div'), BON = env.layers[d.bon];
  for (const c of [c1, c2]) { c.className = 'nuri'; box.appendChild(c); } box.className = 'layer full'; env.stage.insertBefore(box, env.layers[d.mae]);
  for (const b of [box, BON]) b.style.transformOrigin = b === box ? '50% 51%' : '50% 50%';
  const MICHI = d.michi.map((p) => { const q = []; for (let i = 0; i < p.length - 1; i++) { const [a, b, c, e] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]]; for (let k = 0; k < 8; k++) { const t = k / 8, h = (m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - e[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + e[m]) * t * t * t); q.push([h(0), h(1), 0]); } } q.push([...p[p.length - 1], 0]); for (let i = 1; i < q.length; i++) q[i][2] = q[i - 1][2] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); return q; });
  const iru = (k, s) => { const q = MICHI[k]; let i = 1; while (i < q.length - 1 && q[i][2] < s) i++; const a = q[i - 1], b = q[i], t = (s - a[2]) / (b[2] - a[2] || 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const NAGA = MICHI.map((q) => q[q.length - 1][2]);

  const D = RR * 2, [cs, gs] = sheet(D, D), SZ = gs.createImageData(D, D), N = new Float32Array(D * D * 3), TERI = new Float32Array(D * D), RAMP = [[0, 46, 24, 6], [0.22, 112, 68, 16], [0.45, 190, 130, 40], [0.66, 240, 194, 92], [0.85, 255, 234, 170], [1, 255, 252, 236]];
  for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) {
    const i = y * D + x, u = (x + 0.5) / RR - 1, v = (y + 0.5) / RR - 1, q = u * u + v * v; if (q >= 1) { TERI[i] = -1; continue; } const z = Math.sqrt(1 - q); N[i * 3] = u; N[i * 3 + 1] = v; N[i * 3 + 2] = z;
    const rx = 2 * z * u, ry = 2 * z * v, rz = 2 * z * z - 1, mado = Math.exp(-(Math.pow(rx + 0.46, 2) + Math.pow(ry + 0.58, 2)) * 9), san = Math.abs(rx + 0.46) < 0.035 || Math.abs(ry + 0.58) < 0.035 ? 0.55 : 1;
    TERI[i] = 0.34 + 0.20 * rz - 0.22 * ry + 0.72 * mado * san + 0.30 * Math.exp(-Math.pow((rz + 0.42) / 0.13, 2)) - 0.26 * Math.exp(-Math.pow((rz - 0.02) / 0.22, 2)) - 0.16 * Math.pow(q, 6);
  }
  const EW = 256, EH = 128, HORI = new Float32Array(EW * EH);
  for (let j = 0; j < EH; j++) for (let i = 0; i < EW; i++) {
    const la = (j / EH - 0.5) * Math.PI, lo = i / EW * Math.PI * 2, y = Math.sin(la), r = Math.cos(la), x = r * Math.cos(lo), z = r * Math.sin(lo); let h = 0;
    const b = Math.abs(la); if (b < 0.10) h += 0.12 * (1 - b / 0.1); if (Math.abs(b - 0.135) < 0.032) h -= 0.42;
    if (y < -0.12) { const e = Math.abs(z); if (e < 0.062 || Math.hypot(z, la + 0.40) < 0.17) h = -1.5; else if (e < 0.115 || Math.hypot(z, la + 0.40) < 0.23) h += 0.26; }
    for (const [n, m, k] of [[4, 0.62, 1], [4, -0.62, 1]]) { const f = ((lo / (Math.PI * 2) * n + (m < 0 ? 0.5 : 0)) % 1 - 0.5) * Math.PI * 2 / n * Math.cos(m), w = la - m, q = Math.hypot(f, w), a = Math.atan2(w, f), P = 0.21 * (0.80 + 0.20 * Math.cos(a * 5)); if (h > -1) { if (Math.abs(q - P) < 0.035) h -= 0.40 * k; else if (q < P && q > 0.05) h += 0.13; else if (q <= 0.05) h -= 0.3; } }
    HORI[j * EW + i] = h;
  }
  let M = [0.96, 0.05, 0.27, 0.10, -0.95, -0.28, 0.24, 0.30, -0.92];
  const mawasu = (ax, ay, a) => { const c = Math.cos(a), s = Math.sin(a), o = []; for (let r = 0; r < 3; r++) { const x = M[r * 3], y = M[r * 3 + 1], z = M[r * 3 + 2], k = (ax * x + ay * y) * (1 - c); o.push(x * c + ay * z * s + ax * k, y * c - ax * z * s + ay * k, z * c + (ax * y - ay * x) * s); } M = o; };
  function suzu(g, x, y) {
    const o = SZ.data, [a, b, c, e, f, h, k, l, m] = M;
    for (let i = 0; i < D * D; i++) {
      const t = TERI[i]; if (t < 0) continue; const u = N[i * 3], v = N[i * 3 + 1], w = N[i * 3 + 2], X = a * u + b * v + c * w, Y = e * u + f * v + h * w, Z = k * u + l * v + m * w;
      let n = t + HORI[clamp(Math.floor((Math.asin(clamp(Y, -1, 1)) / Math.PI + 0.5) * EH), 0, EH - 1) * EW + (Math.floor((Math.atan2(Z, X) / (Math.PI * 2) + 1) * EW) % EW)] * (0.55 + 0.45 * w); n = clamp(n, 0, 1);
      let j = 1; while (j < 5 && RAMP[j][0] < n) j++; const p = RAMP[j - 1], q = RAMP[j], z = (n - p[0]) / (q[0] - p[0]); o[i * 4] = p[1] + (q[1] - p[1]) * z; o[i * 4 + 1] = p[2] + (q[2] - p[2]) * z; o[i * 4 + 2] = p[3] + (q[3] - p[3]) * z; o[i * 4 + 3] = clamp((1 - Math.sqrt(1 - w * w)) * RR * 1.2, 0, 1) * 255;
    }
    gs.putImageData(SZ, 0, 0); const P = [x + e * RR * 1.10, y + f * RR * 1.10, h];
    g.fillStyle = 'rgba(0,0,0,.30)'; for (const q of [0, 1, 2]) { g.beginPath(); g.ellipse(x + 16, y + 24, RR * (1.02 - q * 0.09), RR * (0.96 - q * 0.09), 0, 0, 7); g.fill(); }
    g.save(); g.globalAlpha = 0.16; g.translate(x, y + RR * 0.62); g.scale(1, -1); g.drawImage(cs, -RR, -RR); g.restore();
    const wa = () => { g.lineCap = 'round'; g.lineJoin = 'round'; for (const K of HIMO) { for (const [w, col, dx, dy] of [[9, 'rgba(0,0,0,.4)', 5, 8], [8, '#8c1511', 0, 0], [4.4, '#d8382a', -0.8, -1], [1.4, '#ff9c84', -1.6, -2]]) { g.beginPath(); K.forEach(([p, q], i) => g[i ? 'lineTo' : 'moveTo'](p + dx, q + dy)); g.strokeStyle = col; g.lineWidth = w; g.stroke(); } } const A = Math.atan2(f, e); for (const [w, col] of [[9, '#5a3409'], [6, '#d9a544'], [2, '#fff2c4']]) { g.beginPath(); g.ellipse(P[0], P[1], 13, 5 + 8 * Math.abs(h), A, 0, 7); g.strokeStyle = col; g.lineWidth = w; g.stroke(); } };
    if (h < 0.1) wa(); g.drawImage(cs, x - RR, y - RR); if (h >= 0.1) wa(); return P;
  }
  const FU = 8, HIMO = [0, 1].map(() => Array.from({ length: 9 }, () => null));
  const himo = (P) => HIMO.forEach((K, n) => { for (let i = 0; i < K.length; i++) if (!K[i]) K[i] = [P[0] - i * FU * (n ? 0.5 : 0.9), P[1] - i * FU * (n ? 0.9 : 0.45)]; K[0] = [P[0], P[1]]; for (let i = 1; i < K.length; i++) { const a = K[i - 1], b = K[i], x = b[0] - a[0] + (n ? 0.10 : -0.16), y = b[1] - a[1] - (n ? 0.22 : 0.10), l = Math.hypot(x, y) || 1; K[i] = [a[0] + x / l * FU, a[1] + y / l * FU]; } });

  const FW = 250, [cf, gf] = sheet(FW * S, FW * S), [cm, gm] = sheet(FW * S, FW * S), KIN = ['#ffdb8a', '#f3c264', '#fff0d0', '#d98f3c', '#ffe6a6'], [EX, EY, ER, EQ] = d.en;
  { const r = FW * S / 2; for (let i = 0; i < 5200; i++) { const a = Math.random() * 6.283, q = Math.sqrt(Math.random()) * r, k = 1 - ss(0.45, 1, q / r); if (Math.random() < k) { gm.globalAlpha = 0.35 + 0.5 * k; gm.fillRect(r + Math.cos(a) * q, r + Math.sin(a) * q, 1.6 + Math.random() * 2.4, 1.6 + Math.random() * 2.4); } } }
  let NAMI = [], TORI = null;
  const sen = (k, x) => { const q = (clamp(x, 60, 1019) - 60) / 30, i = Math.floor(q), p = d.sen[k]; return p[i] + (p[i + 1] - p[i]) * (q - i); };
  const naka = (x, y) => Math.pow((x - EX) / ER, 2) + Math.pow((y - EY) / EQ, 2) < 1;
  function maku(k, x, n = 95) {
    const im = NAMI[k]; if (!im) return; const y = sen(k, x), X = x - FW / 2, Y = y + 20 - FW / 2, [bx, by, bw] = d.hako[k], q = im.naturalWidth / bw;
    gf.globalCompositeOperation = 'source-over'; gf.clearRect(0, 0, FW, FW); gf.save(); gf.translate(FW * S / 2, FW * S / 2); gf.rotate(Math.random() * 6.3); gf.drawImage(cm, -FW * S / 2, -FW * S / 2); gf.restore();
    if (k && n) for (let i = -10; i < 10; i += 2) g1.clearRect((x + i) * S, (sen(k, x + i) - 5) * S, 2 * S + 0.6, 130 * S);
    for (let i = 0; i < n; i++) { const u = x - muki(k) * 66 + (Math.random() + Math.random() - 1) * 60, w = sen(k, u) + 5 - Math.log(1 - Math.random() * 0.97) * (i % 3 ? 12 : 36), z = 1 + Math.random() * 1.9; if (!naka(u, w)) continue; g1.fillStyle = KIN[(Math.random() * 5) | 0]; g1.globalAlpha = 0.55 + Math.random() * 0.45; g1.fillRect(u * S, w * S, z, z); }
    gf.globalCompositeOperation = 'source-in'; gf.drawImage(im, (X - bx) * q, (Y - by) * q, FW * q, FW * q, 0, 0, FW * S, FW * S); g1.globalAlpha = 0.8; g1.drawImage(cf, X * S, Y * S); g1.globalAlpha = 1;
  }
  const zenbu = (k) => { const [x, y, w, h] = d.hako[k]; if (NAMI[k]) g1.drawImage(NAMI[k], x * S, y * S, w * S, h * S); };

  let k = 0, s = 0, v = 0, kt = 0, mt = 0, dan = 0, from = null, oku = false, owatta = false, raf = 0, last = 0, t0 = performance.now(), mawari = 0, makuS = 0, shiage = [0, 0, 0], tori = -1, TEN = [], tsubu = [], P = null;
  const muki = (n) => (n === 1 ? -1 : 1);
  function egaku(now, dt) {
    const [x, y] = iru(k, clamp(s, 0, NAGA[k])); g2.setTransform(S, 0, 0, S, 0, 0); g2.clearRect(0, 0, 1080, 1080);
    const n = []; for (const p of tsubu) { p[4] -= dt; if (p[4] <= 0) continue; p[0] += p[2] * dt; p[1] += p[3] * dt; p[2] *= 0.95; p[3] = p[3] * 0.95 + 40 * dt; g2.globalAlpha = clamp(p[4] * 2.4, 0, 1); g2.fillStyle = p[6]; g2.fillRect(p[0], p[1], p[5], p[5]); n.push(p); } tsubu = n;
    if (tori >= 0 && tori < 2.2) { tori += dt; for (const [a, b, e, f, w] of TEN) { const u = ss(w * 0.5, 0.85 + w * 0.5, tori); if (u <= 0) continue; g2.globalAlpha = 1 - ss(1.5, 2.1, tori); g2.fillStyle = w > 0.5 ? '#ffe9b0' : '#f0bd55'; g2.fillRect(a + (e - a) * u + Math.sin(u * 5 + w * 9) * 26 * (1 - u), b + (f - b) * u - Math.sin(u * 3.14) * 60, 3.4, 3.4); } if (tori > 0.95) { g1.globalAlpha = 0.10; g1.drawImage(TORI, TX * S, TY * S, TW * S, TH * S); g1.globalAlpha = 1; } }
    for (let i = 0; i < 3; i++) if (shiage[i] > 0) { shiage[i] -= dt; g1.globalAlpha = 0.12; zenbu(i); g1.globalAlpha = 1; }
    g2.globalAlpha = 1; himo(P || [x, y]); P = suzu(g2, x, y); const T = 'perspective(1300px) rotateY(' + (kt * 4.2).toFixed(2) + 'deg)'; box.style.transform = BON.style.transform = T;
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 30) return; const dt = Math.min(0.05, (now - last) / 1000), m = muki(k), L = NAGA[k]; last = now;
    const q = from || oku ? mt : 0; kt += (q - kt) * (1 - Math.exp(-dt * 9));
    const e = s < 70 && !from && !oku ? 0 : s > L - 70 && !oku && !from ? L : null; let a = kt * m * 2500 - v * 1.5; if (e != null) a += (e - s) * 46 - v * 2.2; if (dan === 0 && !from && !oku && Math.abs(v) < 4) a += Math.sin((now - t0) / 480) * 170;
    v = clamp(v + a * dt, -1150, 1150); let z = v * dt; if (s + z < 0) { z = -s; if (v < -90) env.play('suzu', 1.2); v *= -0.35; } if (s + z > L) { z = L - s; if (v > 90) env.play('suzu', 0.9); v *= -0.35; }
    if (Math.abs(z) > 0.02) { const A = iru(k, s), B = iru(k, s + z), l = Math.hypot(B[0] - A[0], B[1] - A[1]); if (l > 0) mawasu(-(B[1] - A[1]) / l, (B[0] - A[0]) / l, l / RR); s += z; mawari += Math.abs(z); if (mawari > 190) { mawari = 0; env.play('suzu', 0.95 + Math.min(0.5, Math.abs(v) / 1600)); }
      while (s > makuS + 14 && k === dan) { makuS += 14; const [x, y] = iru(k, makuS); if (k === 0 || makuS > 90) { if (k && makuS < 105) for (let i = 8; i; i--) maku(k, x - muki(k) * 14 * i); maku(k, x); maku(k, x, 0); } for (let i = 0; i < 3 && tsubu.length < 110; i++) tsubu.push([x + (Math.random() - 0.5) * 90, y + 20 + (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 70, -40 - Math.random() * 90, 0.35 + Math.random() * 0.5, 2 + Math.random() * 3, Math.random() < 0.3 ? '#fff3cf' : '#f0bd55']); } }
    else if (dan > 0 && !from && !oku && Math.abs(q - kt) < 0.002 && Math.abs(v) < 1 && !tsubu.length && shiage.every((i) => i <= 0) && !(tori >= 0 && tori < 2.2)) return;
    egaku(now, dt);
    if (dan < 3 && k === dan && !from && s > L - 26) { shiage[k] = 0.9; oku = false; dan++; if (dan < 3) tsugi = 0.45; else { tori = 0; owatta = true; } env.go(); }
    if (tsugi > 0 && !from && (tsugi -= dt) <= 0 && Math.abs(v) < 60) { k++; s = 0; v = 0; makuS = 0; } else if (tsugi > -1 && tsugi <= 0 && k < dan && dan < 3) tsugi = 0.05;
  }
  let tsugi = -1;
  Promise.all([...d.nami, d.tori].map((n) => img(n).decode().catch(() => {}))).then(() => {
    NAMI = d.nami.map(img); TORI = img(d.tori); const [c, g] = sheet(TW >> 2, TH >> 2); g.drawImage(TORI, 0, 0, c.width, c.height); const o = g.getImageData(0, 0, c.width, c.height).data;
    for (let i = 0; i < 4000 && TEN.length < 260; i++) { const x = Math.floor(Math.random() * c.width), y = Math.floor(Math.random() * c.height); if (o[(y * c.width + x) * 4 + 3] > 120) TEN.push([TX + x * 4 + (Math.random() - 0.5) * 120, 470 + Math.random() * 60, TX + x * 4, TY + y * 4, Math.random()]); }
  });
  egaku(0, 0); if (!env.reduced) raf = requestAnimationFrame(tick);
  const pct = (e) => { const r = env.stage.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  env.stage.addEventListener('pointerdown', (e) => { if (owatta) { from = [pct(e)]; mt = 0; } }); env.stage.addEventListener('pointermove', (e) => { if (owatta && from) mt = clamp((pct(e) - from[0]) / 26, -1, 1); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) env.stage.addEventListener(n, () => { if (owatta) from = null; });
  const osu = () => { from = null; oku = true; mt = muki(k) * 0.62; };
  const junbi = () => { if (k < dan && dan < 3) { k++; s = 0; v = 0; makuS = 0; tsugi = -1; } };
  return {
    down(step, x) { junbi(); if (oku) return; from = [x]; mt = 0; },
    move(step, x) { if (from) mt = clamp((x - from[0]) / 26, -1, 1); },
    up(step, x, y, was) { if (!from) return true; from = null; if (!was) return false; osu(); return true; },
    auto() { junbi(); osu(); },
    finish() { cancelAnimationFrame(raf); k = 2; s = NAGA[2]; dan = 3; kt = 0; const f = () => { if (!TORI) return setTimeout(f, 60); for (let i = 0; i < 3; i++) { for (let x = 60; x < 1030; x += 14) maku(i, i === 1 ? 1090 - x : x); zenbu(i); } g1.drawImage(TORI, TX * S, TY * S, TW * S, TH * S); egaku(0, 0); }; f(); },
  };
}
