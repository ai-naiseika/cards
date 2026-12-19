const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), K = 0.9, R90 = Math.PI / 2, MOTO = 4;

export function create(env) {
  const d = env.d, [cy, cz, fy, fz, F] = d.cam, uy = -fz, uz = fy, c = document.createElement('canvas'), box = document.createElement('div'), g = c.getContext('2d');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const BU = env.layers.bu.querySelector('img') || env.layers.bu, m = env.layers.moji, m0 = m.parentElement.parentElement === env.stage ? m.parentElement : m;
  env.stage.insertBefore(box, m0.parentElement === env.stage ? m0 : null);
  let a = 0, zx = 0, zy = 0, nage = 0, kado = 0, aku = 0, fuda = 0, akari = 0, yure = 0, ex = 0, ey = 0, hibi = 0, ok = false, raf = 0, drag = null, busy = false, ugoki = [], URA = null;

  const utsu = (Y, Z) => { const p = Y - cy, q = Z - cz, z = p * fy + q * fz; return [540 - F * (p * uy + q * uz) / z, F / z]; };
  const SAKAI = Math.atan2(cy, cz);
  const e = (n, x, y, w, h) => { const q = d.at[n]; g.drawImage(BU, q[0], q[1], q[2], q[3], x, y, w, h); };
  function ita(n, oku, tojita) {
    const P = d.P[n], q = d.at[n], k = q[3] / P[3], ura = !tojita && a < SAKAI, s = Math.sin(a), co = Math.cos(a); if (a === R90 && !tojita) { e(n, P[0], P[1], P[2], P[3]); return; }
    const taka = (y) => { const t = (540 - y) / F; return tojita ? cz + cy * (uy - t * fy) / (uz - t * fz) : cy + (oku - cz) * (t * fz - uz) / (uy - t * fy); }, img = ura ? URA : BU, j = ura ? 0.5 : 1;
    let h0 = taka(P[1]), [y0, b0] = utsu(h0 * s, oku + h0 * co);
    for (let y = 0; y < P[3]; y += MOTO) {
      const dy = Math.min(MOTO, P[3] - y), h1 = taka(P[1] + y + dy), [y1, b1] = utsu(h1 * s, oku + h1 * co), h = (h0 + h1) / 2, b = (b0 + b1) / 2 / (tojita ? utsu(0, h) : utsu(h, oku))[1];
      g.drawImage(img, q[0] * j, (q[1] + y * k) * j, q[2] * j, dy * k * j, 540 + (P[0] - 540) * b, Math.min(y0, y1) - 0.3, P[2] * b, Math.abs(y1 - y0) + 0.6); h0 = h1; y0 = y1; b0 = b1;
    }
  }
  function suzu() {
    const P = d.P.suzu, Q = d.P.o, [x, y0] = d.jiku, y = y0 + ey * 0.16, L = d.o[0] - y0, bx = x - Math.sin(yure) * L, by = y + Math.cos(yure) * L, tx = x + ex, ty = d.o[1] + ey, n = Math.hypot(tx - bx, ty - by), k = n / (d.o[1] - d.o[0]);
    g.save(); g.translate(bx, by); g.rotate(-Math.atan2(tx - bx, ty - by)); g.scale(1 / Math.sqrt(Math.max(1, k)), k); e('o', Q[0] - x, Q[1] - d.o[0], Q[2], Q[3]); g.restore();
    g.save(); g.translate(x, y); g.rotate(yure); e('suzu', P[0] - x, P[1] - y0, P[2], P[3]); g.restore();
    if (hibi > 0) { g.save(); g.translate(x, y + L * 0.6); g.strokeStyle = 'rgba(255,246,190,' + hibi + ')'; g.lineWidth = 7; g.lineCap = 'round'; for (const s of [0, Math.PI]) for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0, 0, 62 + i * 26 + (1 - hibi) * 22, s - 0.42, s + 0.42); g.stroke(); } g.restore(); }
  }
  function tobira() {
    if (!aku) { ita('tobira', d.oku.tobira); return; } const q = d.at.tobira, w = q[2] / 2, f = aku * 1.9, s = Math.sin(f), co = Math.cos(f), [l, r, y0, y1] = d.door, W = (r - l) / 2, N = 12;
    const G = g.createRadialGradient(540, (y0 + y1) / 2, 8, 540, (y0 + y1) / 2, 130); G.addColorStop(0, 'rgba(255,252,220,' + aku + ')'); G.addColorStop(1, 'rgba(255,205,70,' + 0.85 * aku + ')'); g.fillStyle = G; g.fillRect(l, y0, r - l, y1 - y0);
    for (const m of [0, 1]) for (let i = 0; i < N; i++) {
      const X = (u) => (m ? r - W * u * co * (1 + 0.2 * u * s) : l + W * u * co * (1 + 0.2 * u * s)), a0 = X(i / N), a1 = X((i + 1) / N), b = 1 + 0.2 * (i + 0.5) / N * s, h = (y1 - y0) * b, x = Math.min(a0, a1) - 0.4, dx = Math.abs(a1 - a0) + 0.8, y = y0 - (h - y1 + y0) * 0.35;
      g.drawImage(BU, q[0] + w * (m ? 2 - (i + 1) / N : i / N), q[1], w / N, q[3], x, y, dx, h); g.fillStyle = co < 0 ? 'rgba(70,34,8,.5)' : 'rgba(60,24,0,' + 0.35 * s + ')'; g.fillRect(x, y, dx, h);
    }
  }
  function yozora() { if (!akari) return; const G = g.createLinearGradient(0, 40, 0, 560); G.addColorStop(0, 'rgba(22,28,104,' + 0.6 * akari + ')'); G.addColorStop(1, 'rgba(70,50,120,' + 0.45 * akari + ')'); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = G; g.fillRect(0, 0, 1080, 1080); g.globalCompositeOperation = 'lighter'; const [x, y, r] = d.tsuki; g.fillStyle = 'rgba(236,206,112,' + 0.95 * akari + ')'; g.beginPath(); g.ellipse(x, y, r, r * 0.985, 0, 0, 7); g.fill(); g.restore(); }
  function kuraku() {
    if (!akari) return; g.fillStyle = 'rgba(22,22,74,' + 0.38 * akari + ')'; g.fillRect(0, 0, 1080, 1080);
    const [x, y, r] = d.tsuki, G = g.createRadialGradient(x, y, r * 0.9, x, y, r * 1.9); G.addColorStop(0, 'rgba(255,226,140,' + 0.34 * akari + ')'); G.addColorStop(1, 'rgba(255,226,140,0)');
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = G; g.fillRect(x - r * 1.9, y - r * 1.9, r * 3.8, r * 3.8); g.fillStyle = 'rgba(64,50,12,' + 0.9 * akari + ')'; g.beginPath(); g.ellipse(x, y, r, r * 0.985, 0, 0, 7); g.fill(); g.restore();
  }
  function hikari() {
    if (!aku) return; const [l, r, y0, y1] = d.door, [hx, hy, hr, hb] = d.hako, W = (r - l) / 2 * Math.min(1, aku * 1.3), y = lerp(y1, d.yuka[2][1], Math.min(1, aku * 1.1)), z = W + (y - y1) * 0.5, my = (y0 + y1) / 2;
    g.save(); g.beginPath(); g.rect(0, 0, 1080, 1080); g.rect(hx, hy, hr - hx, hb - hy); g.clip('evenodd'); g.globalCompositeOperation = 'lighter';
    const G = g.createLinearGradient(0, y1 - 10, 0, y + 4); G.addColorStop(0, 'rgba(255,190,70,' + 0.7 * aku + ')'); G.addColorStop(0.7, 'rgba(255,170,60,' + 0.45 * aku + ')'); G.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = G;
    for (const k of [1, 0.86, 0.72]) { g.beginPath(); g.moveTo(540 - W * k, y1 - 8); g.lineTo(540 + W * k, y1 - 8); g.lineTo(540 + z * k, y + 4); g.lineTo(540 - z * k, y + 4); g.fill(); g.globalAlpha = 0.45; }
    const H = g.createRadialGradient(540, my, 20, 540, my, 300); H.addColorStop(0, 'rgba(255,190,80,' + 0.55 * aku + ')'); H.addColorStop(0.4, 'rgba(255,160,60,' + 0.2 * aku + ')'); H.addColorStop(1, 'rgba(255,150,50,0)'); g.globalAlpha = 1; g.fillStyle = H; g.fillRect(240, my - 300, 600, 600); g.restore();
  }
  const tatsu = (n, u) => { if (u <= 0) return; const P = d.P[n], y = d.ashi; g.save(); g.translate(0, y); g.scale(1, u); e(n, P[0], P[1] - y, P[2], P[3]); g.restore(); };
  function zeni() {
    const u = nage, x = lerp(d.zeni[0] + zx, 540, u), y = lerp(d.zeni[1] + zy, d.hako[1] + 34, u) - 200 * Math.sin(Math.PI * u), t = 0.62 * Math.cos(u * 12.6) || 0.1, r = 58 * (1 - 0.22 * u);
    g.save(); g.translate(x, y); if (u) g.rotate(u * 1.2); if (!u) { g.fillStyle = 'rgba(25,15,5,.32)'; g.beginPath(); g.ellipse(12, 9 - zy * 0.6, r * 0.9, r * 0.52, 0, 0, 7); g.fill(); }
    g.scale(1, Math.abs(t) < 0.12 ? 0.12 : t); g.fillStyle = '#8a5a1c'; g.beginPath(); g.arc(0, t < 0 ? -11 : 11, r * 0.89, 0, 7); g.fill(); e('zeni', -r, -r, r * 2, r * 2); g.restore();
  }
  function slip() {
    const y = lerp(d.fuda[0], d.fuda[1], io(fuda)), z = lerp(0.35, 1, fuda); g.save(); g.translate(540, y); g.rotate(Math.sin(fuda * 9) * 0.12 * (1 - fuda)); g.scale(z, z); g.shadowColor = 'rgba(40,20,5,.45)'; g.shadowBlur = 14; g.shadowOffsetY = 8;
    g.fillStyle = '#fffaf0'; g.fillRect(-40, -74, 80, 148); g.shadowColor = 'transparent'; g.fillStyle = '#d63c2a'; g.fillRect(-40, -44, 80, 18); g.beginPath(); g.arc(0, -59, 5, 0, 7); g.fill(); g.restore();
  }
  function draw() {
    if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); g.imageSmoothingQuality = 'high'; const s = Math.sin(a), O = d.oku;
    env.layers.kage.style.opacity = String(clamp(s * s * s, 0, 1));
    if (s < 0.999) { g.fillStyle = 'rgba(30,18,4,' + 0.55 * (1 - s) + ')'; g.beginPath(); d.yuka.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill(); }
    const J = ['mori', 'haiden', 'tobira', 'kohai', 'suzu', 'o', 'mae'];
    if (a < SAKAI) { if (a > 0.03) for (const n of ['mae', 'kohai', 'haiden', 'mori']) ita(n, O[n]); ita('hyoshi', 0, true); return; }
    ita('sora', 0); yozora(); for (const n of J) { if (n === 'mae' && nage > 0.62 && nage < 1) zeni(); if (n === 'tobira') tobira(); else if (a !== R90 || (n !== 'suzu' && n !== 'o')) ita(n, O[n]); }
    tatsu('kadoL', kado); tatsu('kadoR', kado); kuraku(); if (a === R90) { hikari(); suzu(); }
    if (akari) { g.fillStyle = 'rgba(255,246,205,' + akari + ')'; d.hoshi.forEach(([x, y], i) => { const q = clamp(akari * 2.2 - i * 0.12, 0, 1) * (i % 3 ? 3.6 : 5.4); g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? q * 0.5 : q * 1.9, f = k * Math.PI / 4; g.lineTo(x + Math.cos(f) * r, y + Math.sin(f) * r); } g.fill(); }); g.save(); g.globalCompositeOperation = 'lighter'; for (const [x, y] of d.akari) { const G = g.createRadialGradient(x, y, 4, x, y, 110); G.addColorStop(0, 'rgba(255,190,90,' + 0.95 * akari + ')'); G.addColorStop(0.3, 'rgba(255,150,50,' + 0.34 * akari + ')'); G.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = G; g.fillRect(x - 110, y - 110, 220, 220); } g.restore(); }
    if (a === R90 && nage <= 0.62) zeni(); if (fuda) slip();
  }
  let mae = 0; const loop = (now) => { raf = 0; if (now - mae > 28) { mae = now; for (const q of ugoki.slice()) { if (q.t0 === null) q.t0 = now; const u = clamp((now - q.t0) / q.ms, 0, 1); q.f(u); if (u === 1) { ugoki.splice(ugoki.indexOf(q), 1); if (q.end) q.end(); } } draw(); } if (ugoki.length) raf = requestAnimationFrame(loop); };
  const req = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const susumu = (ms, f, end) => { ugoki.push({ t0: null, ms: env.reduced ? 1 : ms, f, end }); req(); };
  const hazumu = (u) => 1 - Math.exp(-5.5 * u) * Math.cos(11 * u) * (1 - u);

  function hiraku(ms) { busy = true; const b = a; env.play('paper', 0.9); susumu(ms, (u) => { a = lerp(b, R90, Math.pow(u, 1.6)); }, () => { env.play('hako', 0.9); env.play('posu', 1.2); susumu(520, (u) => { a = R90 + 0.085 * Math.exp(-3.4 * u) * Math.sin(u * 12.56) * (1 - u); }, () => { a = R90; busy = false; env.go(); }); }); }
  function narasu() {
    busy = true; const x0 = ex, y0 = ey, r0 = yure, m = x0 < 0 ? -1 : 1, len = d.o[1] - d.jiku[1]; [0, 260, 520, 860].forEach((t, i) => setTimeout(() => env.play('suzu', 1 + (i % 2) * 0.12), env.reduced ? 0 : t));
    susumu(2300, (u) => { const t = u * 2.3, f = (q) => (q < 0 ? 0 : 0.62 * Math.exp(-1.25 * q) * Math.sin(9 * q) * (1 - u)); yure = r0 * Math.exp(-9 * t) + m * f(t); ex = x0 * Math.exp(-8 * t) - len * 1.15 * Math.sin(m * f(t - 0.07)); ey = y0 * Math.exp(-8 * t) * Math.cos(13 * t); hibi = Math.max(0, 0.9 * Math.exp(-1.6 * t) * Math.abs(Math.sin(9 * t))); akari = io(clamp((u - 0.15) / 0.4, 0, 1)); }, () => { yure = ex = ey = hibi = 0; akari = 1; });
    setTimeout(() => { busy = false; env.go(); }, env.reduced ? 0 : 1400);
  }
  function nageru() { busy = true; env.play('kaze', 1.5); susumu(720, (u) => { nage = u; }, () => { nage = 1; env.play('kachi', 1.5); env.play('kotsu', 1.6); env.play('posu', 1.3); susumu(620, (u) => { kado = hazumu(u); }, () => { kado = 1; }); busy = false; env.go(); }); }
  function akeru(ms) { busy = true; const b = aku; env.play('hakoake', 0.9); susumu(ms, (u) => { aku = lerp(b, 1, io(u)); }, () => { env.play('paper', 1.4); susumu(620, (u) => { fuda = Math.max(0.01, u); }, () => { busy = false; env.go(); }); }); }
  const hikiyose = (x, y) => { ex = x; ey = y; yure = -x * 0.0042; };
  const modosu = (f) => susumu(220, (u) => f(1 - io(u)));
  BU.decode().catch(() => {}).then(() => { const i = document.createElement('canvas'), q = i.getContext('2d'); i.width = BU.naturalWidth / 2; i.height = BU.naturalHeight / 2; q.drawImage(BU, 0, 0, i.width, i.height); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#a87a42'; q.fillRect(0, 0, i.width, i.height); URA = i; ok = true; draw(); });
  return {
    ready() {},
    down(step, x, y) { if (!busy) drag = [x, y, 0]; },
    move(step, x, y) {
      if (!drag || busy) return; const u = drag[2];
      if (step === 0) { drag[2] = clamp((drag[1] - y) / 54, 0, 1); a = drag[2] * 1.45; if ((u > 0.36) !== (drag[2] > 0.36)) env.play('kasa', 1); }
      else if (step === 1) { drag[2] = clamp((drag[1] - y) / 12, 0, 1); zx = clamp(x - drag[0], -14, 14) * 10.8; zy = clamp(y - drag[1], -12, 3) * 10.8; }
      else if (step === 2) { drag[2] = clamp(Math.hypot(x - drag[0], Math.max(0, y - drag[1])) / 10, 0, 1); hikiyose(clamp(x - drag[0], -12, 12) * 10.8, clamp(y - drag[1], -2, 8.5) * 10.8); }
      else { drag[2] = clamp(Math.abs(x - drag[0]) / 15, 0, 1); aku = drag[2] * 0.86; }
      req();
    },
    up(step, x, y, was) {
      if (busy) { drag = null; return true; } if (!drag || !was) return false; const u = drag[2]; drag = null;
      if (step === 0) { if (u > 0.3) hiraku(160 + 620 * (1 - u)); else { const b = a; modosu((k) => { a = b * k; }); } }
      else if (step === 1) { if (u > 0.35) nageru(); else { const b = zx, f = zy; modosu((k) => { zx = b * k; zy = f * k; }); } }
      else if (step === 2) { if (u > 0.4) narasu(); else { const b = ex, f = ey; modosu((k) => hikiyose(b * k, f * k)); } }
      else if (u > 0.35) akeru(160 + 300 * (1 - u)); else { const b = aku; modosu((k) => { aku = b * k; }); }
      return true;
    },
    auto(step) { drag = null; if (busy) return; if (step === 0) hiraku(1150); else if (step === 1) nageru(); else if (step === 2) { busy = true; susumu(420, (u) => hikiyose(84 * io(u), 86 * io(u)), narasu); } else akeru(520); },
    finish() { ugoki = []; a = R90; nage = kado = aku = fuda = akari = 1; yure = ex = ey = hibi = 0; busy = true; draw(); },
  };
}
