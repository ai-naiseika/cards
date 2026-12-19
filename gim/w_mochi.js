const K = 0.8, TAU = 6.2832, HX = 540, HY = 560, BY = 655, TX = 790, TY = 214, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, SEN = '#7d4a52', ME = '#4a2430';

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.buhin.querySelector('img');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const H = { x: HX, y: HY, s: 1, vx: 0, vy: 0, vs: 0, q: 0, vq: 0 }, S = { q: 0, vq: 0 }, M = { x: HX, y: 600, vx: 0, vy: 0 }, O = { x: HX, y: 0, vx: 0, vy: 0, r: 0 };
  let ok = false, raf = 0, last = 0, t = 0, pt = 0, ph = 'ie', hold = null, au = 0, busy = 0, oto = 0, kaeri = false, me = [0, 0], koku = 0, usaT = -1;
  const spr = (a, x, y, s, r = 0, sx = 1, sy = 1) => { const z = B.naturalWidth / d.haba; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); g.drawImage(B, (a[0] - a[2]) * z, (a[1] - a[3]) * z, a[2] * 2 * z, a[3] * 2 * z, -a[2], -a[3], a[2] * 2, a[3] * 2); g.restore(); };

  function katachi(rx, ry) { g.beginPath(); g.moveTo(-rx, ry * 0.22); g.bezierCurveTo(-rx, -ry * 0.72, -rx * 0.58, -ry, 0, -ry); g.bezierCurveTo(rx * 0.58, -ry, rx, -ry * 0.72, rx, ry * 0.22); g.bezierCurveTo(rx, ry * 0.86, rx * 0.66, ry, 0, ry); g.bezierCurveTo(-rx * 0.66, ry, -rx, ry * 0.86, -rx, ry * 0.22); g.closePath(); }
  function omochi(rx, ry, s = 1) {
    katachi(rx, ry); g.lineWidth = 13 / Math.max(1, s * 0.62); g.strokeStyle = SEN; g.stroke(); g.save(); g.scale(1, ry / rx); const q = g.createRadialGradient(-rx * 0.34, -rx * 0.42, rx * 0.1, -rx * 0.12, -rx * 0.14, rx * 1.28); g.restore();
    q.addColorStop(0, '#ffffff'); q.addColorStop(0.52, '#fff8f2'); q.addColorStop(0.78, '#f0d9e2'); q.addColorStop(0.93, '#dcbcd2'); q.addColorStop(1, '#ffdcc0'); g.save(); katachi(rx, ry); g.clip(); g.scale(1, ry / rx); g.fillStyle = q; g.fillRect(-rx * 1.1, -rx * 1.1, rx * 2.2, rx * 2.2); g.restore();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(-rx * 0.46, -ry * 0.62, rx * 0.17, ry * 0.085, -0.34, 0, TAU); g.fill(); g.beginPath(); g.arc(-rx * 0.68, -ry * 0.36, rx * 0.032, 0, TAU); g.fill();
  }
  function obi(fuchi) {
    const L = Math.hypot(H.x - HX, H.y - HY), n = 20, wm = 22 + 150 * Math.exp(-L / 190), A = [], C = []; if (L < 12 || (ph === 'gyu' && L < 90)) return;
    for (let i = 0; i <= n; i++) {
      const u = i / n, v = 1 - u, ne = ss(0, 0.4, u), x = v * v * HX + 2 * v * u * M.x + u * u * H.x, y = v * v * BY + 2 * v * u * M.y + u * u * H.y, dx = (2 * v * (M.x - HX) + 2 * u * (H.x - M.x)) * ne, dy = 2 * v * (M.y - BY) + 2 * u * (H.y - M.y), l = Math.hypot(dx, dy) || 1;
      const w = (wm + (150 - wm) * Math.pow(v, 3.4)) * mix(1, H.s, ss(0, 1, u)) + (112 * H.s - wm * H.s) * Math.pow(u, 5) + Math.sin(u * 9 - t * 9) * 3 * u * v * Math.min(1, L / 200); A.push([x - dy / l * w, y + dx / l * w, w, -dy / l, dx / l]); C.push([x + dy / l * w, y - dx / l * w, w, dy / l, -dx / l]);
    }
    const michi = (k1, k2) => { g.beginPath(); A.forEach((p, i) => { const k = k1 * ss(0.04, 0.45, i / n), x = p[0] - p[3] * p[2] * k, y = p[1] - p[4] * p[2] * k; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); for (let i = n; i >= 0; i--) { const p = C[i], k = k2 * ss(0.04, 0.45, i / n); g.lineTo(p[0] - p[3] * p[2] * k, p[1] - p[4] * p[2] * k); } g.closePath(); };
    g.lineJoin = 'round'; michi(0, 0); if (fuchi) { g.lineWidth = 13; g.strokeStyle = SEN; g.stroke(); return; } g.fillStyle = '#ffe0c8'; g.fill(); const hidari = A[10][0] < C[10][0]; michi(...(hidari ? [0, 0.1] : [0.1, 0])); g.fillStyle = '#dfc2d6'; g.fill(); michi(...(hidari ? [0, 0.42] : [0.42, 0])); g.fillStyle = '#f5e4ea'; g.fill(); michi(...(hidari ? [0.06, 0.78] : [0.78, 0.06])); g.fillStyle = '#fffaf6'; g.fill();
  }
  function kao() {
    const L = Math.hypot(H.x - HX, H.y - HY), gyu = ph === 'gyu' && pt > 0.3 && H.s > 1.5, kira = ph === 'tsuki' && koku > 0, maru = !gyu && (L > 60 || (ph === 'gyu' && pt < 0.3)), niko = kaeri && !gyu && !maru; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = ME;
    for (const k of [-1, 1]) {
      const x = k * 58 + me[0] * 9, y = -6 + me[1] * 7; const q = g.createRadialGradient(k * 98, 30, 2, k * 98, 30, 34); q.addColorStop(0, 'rgba(255,116,128,.7)'); q.addColorStop(1, 'rgba(255,116,128,0)'); g.fillStyle = q; g.beginPath(); g.ellipse(k * 98, 30, 34, 25, 0, 0, TAU); g.fill(); g.lineWidth = 9;
      if (gyu) { g.beginPath(); g.moveTo(x + k * 17, y - 15); g.lineTo(x - k * 12, y); g.lineTo(x + k * 17, y + 13); g.stroke(); }
      else if (niko) { g.beginPath(); g.arc(x, y + 11, 20, 3.5, 5.92); g.stroke(); }
      else { const h = maru ? 23 : t % 3.6 < 0.12 ? 3 : 19; g.fillStyle = ME; g.beginPath(); g.ellipse(x, y, maru ? 18 : 14, h, 0, 0, TAU); g.fill(); if (h > 4) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 6, y - 8, kira ? 8 : 6, 0, TAU); g.fill(); g.beginPath(); g.arc(x + 6, y + 8, kira ? 5 : 2.5, 0, TAU); g.fill(); } }
    }
    const X = me[0] * 11, Y = 32 + me[1] * 5; g.lineWidth = 7;
    if (maru) { g.fillStyle = '#b8465c'; g.beginPath(); g.ellipse(X, Y + 4, 11, 14 + Math.min(8, L * 0.03), 0, 0, TAU); g.fill(); g.lineWidth = 5; g.stroke(); }
    else if (niko) { g.fillStyle = '#b8465c'; g.beginPath(); g.moveTo(X - 21, Y - 7); g.quadraticCurveTo(X, Y, X + 21, Y - 7); g.quadraticCurveTo(X + 16, Y + 23, X, Y + 23); g.quadraticCurveTo(X - 16, Y + 23, X - 21, Y - 7); g.fill(); g.lineWidth = 5; g.stroke(); }
    else { g.beginPath(); g.moveTo(X - 18, Y); g.quadraticCurveTo(X - 10, Y + (gyu ? -7 : 13), X, Y); g.quadraticCurveTo(X + 10, Y + (gyu ? 7 : 13), X + 18, Y); g.stroke(); }
  }
  function draw() {
    if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); const iki = Math.sin(t * 1.9) * 0.012;
    if (usaT < 0) { const p = koku ? ss(0, 0.5, koku) : 0; spr(d.usa, 902, 116 - p * 14 - Math.abs(Math.sin(koku * 9)) * 9 * p, 0.36, 0.16 + Math.sin(t * 1.3) * 0.03); }
    obi(true); g.save(); g.translate(HX, 752); g.scale(1 - S.q * 0.7 - iki, 1 + S.q + iki); g.translate(0, -78); omochi(222, 84); g.restore();
    obi(false);
    const sy = 1 + H.q + iki, sx = 1 - H.q * 0.75 - iki; if (O.y < -40 || H.s < 1.4) daidaiE(sy);
    g.save(); g.translate(H.x, H.y + 108 * H.s); g.scale(H.s * sx, H.s * sy); g.translate(0, -108); omochi(172, 106, H.s); kao(); g.restore();
    if (O.oki === 2) daidaiE(sy);
    if (usaT >= 0) { const u = clamp(usaT / 0.62, 0, 1), b = usaT > 0.62 ? Math.exp(-(usaT - 0.62) * 5) * Math.cos((usaT - 0.62) * 17) * 0.2 : 0, X = mix(420, 178, u), Y = mix(-140, 878, u * u); g.fillStyle = 'rgba(88,36,48,' + 0.34 * u + ')'; g.beginPath(); g.ellipse(186, 994, 84 * u, 14 * u, 0, 0, TAU); g.fill(); g.save(); g.translate(X, Y + 112); g.rotate((1 - u) * 5 + Math.sin(t * 1.5) * 0.02 * u); spr(d.usa, 0, -112 * (1 - b), 1.02, 0, 1 + b * 0.7, 1 - b); g.restore(); }
  }
  function daidaiE(sy) { if (O.oki === 1) spr(d.dai, O.x, O.y, 1, O.r); else if (O.oki !== 2 || H.s < 1.4) spr(d.dai, O.x, H.y + 108 * H.s - (108 + 106 + 34) * H.s * sy + O.y, 0.94 * H.s, O.r); }
  const wake = (ms) => { busy = Math.max(busy, performance.now() + ms); };
  function tsuki() { if (ph !== 'ie') return; ph = 'tsuki'; pt = koku = 0; wake(5000); env.play('fuwa', 1.3); }
  function kaeru() { ph = 'gyu'; pt = 0; hold = null; au = 0; wake(7500); O.oki = 2; H.vx = H.vy = H.vs = 0; env.go(); }
  function pon() { hold = null; au = 0; wake(2600); H.vq = -2; S.vq = -1.4; }
  const bane = (o, k, v, to, kk, dd, dt) => { o[v] += ((to - o[k]) * kk - o[v] * dd) * dt; o[k] += o[v] * dt; };
  function step(dt) {
    t += dt; pt += dt; if (usaT >= 0) usaT += dt; const L = Math.hypot(H.x - HX, H.y - HY);
    let x = HX, y = HY, s = 1, k = 150, dd = 6.4;
    if (au) { au += dt; const u = ss(0, 1, au / 1.05); [x, y] = dan ? [mix(HX, 700, u), mix(HY, 300, u)] : [mix(HX, 262, u), mix(HY, 350, u)]; if (au > 1.25) { if (dan) tsuki(); else { pon(); env.go(); } au = 0; } k = 320; dd = 26; }
    else if (hold) { [x, y] = [hold.x, hold.y]; k = 420; dd = 30; }
    if (hold || au || ph === 'tsuki') s = mix(1, 0.34, ss(520, 190, H.y));
    if (ph === 'tsuki') {
      x = TX; y = TY + Math.sin(t * 2.4) * 6; s = 0.3; k = 46; dd = 11; if (Math.hypot(H.x - TX, H.y - TY) < 26 && !koku) { koku = 0.001; env.play('kirarin', 1.2); env.fuda({ ji: 'お月さまに、とどいた！', x: 36, y: 12, d: 1700 }); }
      if (koku) { koku += dt; if (koku > 1.2 && !ate) kaeru(); }
    }
    if (ph === 'gyu') {
      if (pt < 0.34) { const u = pt / 0.34, e = u * u; H.x = mix(TX, HX, u); H.y = mix(TY, 590, u); H.s = mix(0.3, 3.15, e); H.q = 0.12; H.vq = 0; } else if (pt < 1) { if (!gyuT) { gyuT = true; H.q = -0.2; H.vq = -1.6; H.s = 3.15; } H.y = 590 + (pt - 0.34) * 70; bane(H, 'q', 'vq', -0.08, 240, 7, dt); } else { ph = 'ie'; kaeri = true; H.vs = -9; H.vq = 4; H.vy = -300; S.vq = -3; }
      if (ph === 'gyu') { M.x = mix(HX, H.x, 0.5); M.y = 600; return; }
    }
    if (kaeri) { const k2 = pt - 1; if (O.oki === 2 && k2 > 0.35) { O.oki = 1; O.x = HX + 130; O.y = -120; O.vy = 0; O.r = -3; } if (O.oki === 1) { O.vy += 2600 * dt; O.y += O.vy * dt; O.x += (H.x - O.x) * dt * 3.6; O.r *= 1 - dt * 3.2; if (O.y > H.y - 138) { O.oki = 0; O.x = H.x; O.y = 0; O.vy = 0; O.r = 0; H.vq = -3; S.vq = -1.4; } } if (usaT < 0 && k2 > 1.1) usaT = 0; }
    bane(H, 'x', 'vx', x, k, dd, dt); bane(H, 'y', 'vy', y, k, dd, dt); bane(H, 's', 'vs', s, hold || au || ph === 'tsuki' ? 60 : 90, hold || au || ph === 'tsuki' ? 14 : 9, dt);
    if (ph === 'ie' && !hold && !au && H.y > HY + 26) { H.y = HY + 26; if (H.vy > 120) { H.vq -= H.vy * 0.004; S.vq -= H.vy * 0.0026; } H.vy *= -0.35; }
    bane(H, 'q', 'vq', clamp(Math.hypot(H.vx, H.vy) / 5200, 0, 0.16) * (hold || au ? 1 : 0), 230, 6.6, dt); H.q = clamp(H.q, -0.3, 0.34); bane(S, 'q', 'vq', clamp(-L / 5200, -0.07, 0), 210, 6.4, dt); S.q = clamp(S.q, -0.22, 0.22);
    bane(M, 'x', 'vx', mix(HX, H.x, ph === 'tsuki' ? 0.34 : 0.45), 90, 7, dt); bane(M, 'y', 'vy', mix(BY, H.y, 0.55) + (ph === 'tsuki' ? -40 : 0), 90, 7, dt);
    if (!O.oki) { bane(O, 'x', 'vx', H.x, 260, 13, dt); O.r = clamp((O.x - H.x) * 0.006, -0.5, 0.5); O.y = clamp(H.vy * 0.02, -34, 6) * H.s; }
    const a = ph === 'tsuki' ? [0.7, -0.8] : hold || au ? [clamp((H.x - HX) / 200, -1, 1), clamp((H.y - HY) / 200, -1, 0.4)] : [usaT > 0.6 ? -0.7 : Math.sin(t * 0.7) * 0.5, 0]; me[0] += (a[0] - me[0]) * Math.min(1, dt * 7); me[1] += (a[1] - me[1]) * Math.min(1, dt * 7);
  }
  let dan = 0, gyuT = false, ate = false;
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < (now < busy || hold || au || ph !== 'ie' ? 31 : 64)) return;
    let dt = Math.min(0.12, (now - last) / 1000); last = now; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } draw();
  }
  B.decode().catch(() => {}).then(() => { ok = true; draw(); if (!env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } });
  return {
    ready(i) { dan = Math.min(i, 1); },
    down(i, x, y) { if (ph !== 'ie') return; hold = { x: H.x, y: H.y, x0: x * 10.8, y0: y * 10.8 }; wake(1500); },
    move(i, x, y) {
      if (!hold) return; const X = x * 10.8 - hold.x0, Y = y * 10.8 - hold.y0, l = Math.hypot(X, Y); hold.x = clamp(HX + X, 60, 1020); hold.y = clamp(HY + Y, 110, 740); wake(1500); const n = performance.now(); if (l > 24 && n - oto > 300) { oto = n; env.play('kyu', 0.7 + l / 500); }
      if (i === 1 && hold.y < 345) { hold = null; ate = true; tsuki(); }
    },
    up(i, x, y, was) {
      if (ate) { ate = false; return true; } if (!was) { hold = null; return false; } if (ph !== 'ie') return true; const L = Math.hypot(H.x - HX, H.y - HY); pon();
      if (i === 0 && L > 70) env.go(); else env.fuda(i ? { ji: 'お月さままで、もうすこし', s: '上へ、ぐーんと', x: 36, y: 12, d: 1600 } : { ji: 'もっと、びよーん', x: 50, y: 11, d: 1300 }); if (i) env.play('poyon'); return true;
    },
    auto(i) { hold = null; ate = false; dan = Math.min(i, 1); if (ph === 'ie' && !au) { au = 0.001; wake(3500); env.play('kyu', 0.9); } },
    finish() { ph = 'ie'; kaeri = true; usaT = 9; t = 1; O.oki = 0; Object.assign(H, { x: HX, y: HY, s: 1, q: 0 }); Object.assign(O, { x: HX, y: 0, r: 0 }); if (ok) draw(); },
  };
}
