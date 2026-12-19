const S = 180, TOMARU = [0, 178, 338, 540, 1016], KUU = [1.9, 1.7, 1.8, 2.7];
const HIKOKI = 338, EKI = 540, TSUKI = 1070;
const METER = [0, 3776, 10000, 400000, 380000000];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;
const noboru = (u) => 1 - (1 - clamp(u, 0, 1) ** 1.6) ** 2.4;

const yomu = (im, n = 3) => im.decode().catch(() => { if (n && !im.naturalWidth) return new Promise((r) => { setTimeout(r, 600); }).then(() => { im.src = im.getAttribute('src'); return yomu(im, n - 1); }); });
const mamoru = (q) => { const f = q.drawImage.bind(q); q.drawImage = (im, ...a) => { if (im.naturalWidth !== 0) f(im, ...a); }; return q; };

export function create(env) {
  const d = env.d, c0 = document.createElement('canvas'), g = mamoru(c0.getContext('2d')), box = document.createElement('div'); c0.width = c0.height = S; g.imageSmoothingEnabled = false;
  c0.className = 'nuri'; c0.style.imageRendering = 'pixelated'; box.className = 'layer full'; box.appendChild(c0); env.stage.insertBefore(box, env.layers[d.mae] || null);
  const IMG = ['sora', 'tako', 'mono', 'tsuki'].map((n) => env.layers[n].querySelector('img')), [SORA, TAKO, MONO, TSU] = IMG;
  let sd = 11; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const HOSHI = Array.from({ length: 70 }, () => [Math.floor(R() * S), R() * 190, R() * 6, R() < 0.16 ? 2 : 1]);

  let k = 0, mode = 'matu', mt = 0, T = 0, c = 0, vc = 0, yoyaku = null, hata = 0, dx = 0, dy = 0, kao = 0, maware = 9, katamuki = 0, ox = 0, oy = 0, sawari = false, ok = false, raf = 0, tm = 0, last = 0, kumo = [], suji = [], kira = [], tamari = 0;
  const GO = (m) => { mode = m; mt = 0; hata = 0; };
  const SHIPPO = [-13, 13].map((x) => Array.from({ length: 15 }, (_, i) => ({ x: 112 + x, y: 100 + i * 3, px: 112 + x, py: 100 + i * 3 })));
  const tobu = () => { GO('noboru'); kao = 1; env.play('jump8', 1 + k * 0.1); env.play('kaze', 1.1); };
  const hajiku = (tsuyosa) => { if (mode !== 'matu') { yoyaku = tsuyosa; return; } sawari = false; if (tsuyosa < 0.3) { GO('yobu'); kao = 1; env.play('puru', 0.8); } else tobu(); };
  const basho = () => [112 + ss((c - 900) / 100) * 4 + Math.sin(T * 1.1) * 4 + dx, (k === 4 ? 92 : k === 0 && mode !== 'noboru' ? 62 : 70) + Math.sin(T * 1.7) * 3 + dy];
  const hajikeru = (x, y, n, C) => { for (let i = 0; i < n; i++) { const a = R() * 6.28, q = 30 + R() * 60; kira.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, t: 0, c: C[i % C.length] }); } };

  function susumu(dt) {
    T += dt; mt += dt; maware += dt; const c1 = c; let mx = 0, my = 0;
    if (mode === 'yobu') { my = Math.sin(Math.min(1, mt / 0.75) * Math.PI) * 26; mx = Math.sin(mt * 16) * 4; if (mt > 0.8) tobu(); }
    if (mode === 'noboru') {
      const u = mt / KUU[k]; c = mix(TOMARU[k], TOMARU[k + 1], noboru(u)); my = -34 * Math.sin(Math.min(1, u * 1.15) * Math.PI) ** 0.8; mx = Math.sin(T * 9) * 3 * (1 - u);
      if (u > 0.86 && !hata) {
        hata = 1; kao = 2; if (k < 3) env.go(); const q = d.koko[k]; env.fuda({ ji: q[0], s: q[1], x: 50, y: 97.4, d: 2300 }); if (k === 0) env.play('taiko', 1.1); else if (k === 1) env.play('shizuku', 1.4); else env.play('kirarin', 1.1);
        const [x, y] = basho(); hajikeru(x, y, 14, ['#ffffff', '#ffe060', '#ff8468', '#90e0ff']);
      }
      if (u >= 1) { k++; GO(k === 4 ? 'owari' : 'tuita'); }
    }
    if (mode === 'tuita' && mt > (yoyaku === null ? 0.3 : 1.5)) { GO('matu'); if (yoyaku !== null) { const q = yoyaku; yoyaku = null; hajiku(q); } }
    if (mode === 'owari' && mt > 1.7 && !hata) { hata = 1; env.go(); }
    if (mode === 'owari' && mt < 2.2) { const a = (mt - dt) % 0.8, b = mt % 0.8; if (a < 0.4 && b >= 0.4) env.play('taiko', 1.5); }
    vc = (c - c1) / dt;
    dx += ((sawari ? ox : mx) - dx) * Math.min(1, dt * 12); dy += ((sawari ? oy : my) - dy) * Math.min(1, dt * 12); katamuki += (clamp(Math.sin(T * 1.1 + 1) * 3 + dx * 0.5 + (mode === 'yobu' ? Math.sin(mt * 14) * 6 : 0), -8, 8) - katamuki) * Math.min(1, dt * 8);
    tamari += Math.abs(c - c1); while (tamari > 24) { tamari -= 24; if (c > 60 && c < 420) kumo.push({ x: k ? R() * 210 - 46 : R() < 0.4 ? R() * 30 - 50 : 104 + R() * 60, y: -30, s: R() < 0.5 ? 0 : 1, v: 1.2 + R() * 0.7, m: R() < 0.4 }); else if (c < 900) suji.push({ x: R() * S, y: -20, n: 8 + R() * 20 }); }
    for (const p of kumo) { p.y += (c - c1) * p.v + 8 * dt; p.x += (p.x > 64 ? 1 : -1) * (p.m ? 90 : 14) * dt * (1 - clamp(vc / 60, 0, 1)); } kumo = kumo.filter((p) => p.y < 190 && p.x > -66 && p.x < 184); for (const p of suji) p.y += (c - c1) * 2 + 60 * dt; suji = suji.filter((p) => p.y < 200);
    for (const p of kira) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt + (c - c1) * 0.5; p.vx *= 1 - dt * 2; p.vy *= 1 - dt * 2; } kira = kira.filter((p) => p.t < 0.8);
    const [bx, by] = basho(); SHIPPO.forEach((P, j) => { P[0].x = bx + (j ? 12 : -12) + katamuki * -0.6; P[0].y = by + 22; for (let i = 1; i < P.length; i++) { const p = P[i], vx = (p.x - p.px) * 0.9, vy = (p.y - p.py) * 0.9; p.px = p.x; p.py = p.y; p.x += vx + (Math.sin(T * 5 + i * 0.7 + j * 2) * 34 - 26) * dt * dt * 8; p.y += vy + (60 + Math.max(0, vc) * 0.8) * dt * dt * 6; } for (let q = 0; q < 3; q++) for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], ex = b.x - a.x, ey = b.y - a.y, l = Math.hypot(ex, ey) || 1, f = (l - 3) / l; b.x -= ex * f; b.y -= ey * f; } });
  }

  const e = (im, sx, sy, w, h, x, y) => { x = Math.round(x); y = Math.round(y); if (y < S && y + h > 0 && x < S && x + w > 0) g.drawImage(im, sx, sy, w, h, x, y, w, h); };
  const Y = (takasa) => S - (takasa - c);
  function egaku() {
    g.fillStyle = '#060818'; g.fillRect(0, 0, S, S); const yo = Math.round(840 - S - c); if (yo > -S) g.drawImage(SORA, 0, yo, S, S, 0, 0, S, S);
    if (c > 400) { const lim = 840 - 266; for (const [x, y, p, r] of HOSHI) { const sy = Math.round((y + c * 0.35) % 190) - 5; if (c + S - sy < lim) continue; const b = Math.sin(T * 2.2 + p); g.fillStyle = b > 0.5 ? '#ffffff' : b > -0.4 ? '#a8b8f0' : '#5c6cb8'; g.fillRect(x, sy, r, r); if (r > 1 && b > 0.5) { g.fillRect(x - 1, sy, 4, 1); g.fillRect(x, sy - 1, 1, 4); } } }
    const hiku = mode === 'noboru' || sawari ? 1 : 0; e(MONO, hiku * 30, 0, 30, 42, 30, Y(48));
    if (c > 100 && c < 620) { const x = Math.round(16 + Math.sin(T * 0.7) * 4 + (mode === 'noboru' && k === 2 ? mt * 34 : 0)), y = Math.round(Y(HIKOKI + 78) + Math.sin(T * 1.3) * 2); g.fillStyle = '#ffffff'; for (let q = 0; q < x + 4; q++) for (let b = -3; b < 4; b++) if (Math.abs(b) < 1.4 + (x - q) * 0.05 && ((q * 5 + b * 3 + 40) % 8) / 8 > (x - q) / 90 + Math.abs(b) * 0.1) g.fillRect(q, y + 27 + b, 1, 1); e(MONO, (T % 1.2 < 0.14 ? 1 : 0) * 72, 48, 72, 38, x, y); }
    if (c > 300 && c < 800) { const x = 2 + Math.sin(T * 0.5) * 2, y = Y(EKI + 126); e(MONO, (T % 1.6 < 0.2 ? 1 : 0) * 84, 88, 84, 40, x, y); e(MONO, 144 + (Math.floor(T * 3) % 2) * 18, 52, 18, 24, x + 52 + Math.sin(T * 0.9) * 2, y + 41 + Math.sin(T * 1.1) * 2); }
    if (c > 560) { const y = Y(TSUKI); e(TSU, 0, 0, 180, 300, 0, y); const u = (T % 0.8) / 0.8, tsuku = k === 4 && mode === 'owari' ? (u > 0.5 && u < 0.85 ? 1 : 0) : 0; e(MONO, 60, 0, 34, 46, 2, y - 62); e(MONO, tsuku * 88, 130, 88, 56, 6, y - 34); e(MONO, 94 + (Math.floor(T * 2.5) % 2) * 30, 0, 30, 46, 150, y - 22); }
    for (const p of suji) { g.fillStyle = c > 480 ? '#8ca0f0' : '#ffffff'; g.fillRect(Math.round(p.x), Math.round(p.y), 1, Math.round(p.n * clamp(vc / 160, 0.2, 1.4))); }
    const KU = (p) => e(MONO, p.s ? 64 : 0, p.s ? 190 : 188, p.s ? 40 : 64, p.s ? 24 : 28, p.x, p.y); for (const p of kumo) if (!p.m) KU(p);
    const [x, y] = basho(), tuki = c > 925, hx = tuki ? 25 : 56, hy = tuki ? Y(TSUKI) - 57 : Math.min(Y(hiku ? 30 : 33), 200); g.fillStyle = c < 120 ? '#6c5848' : '#f4ecd8';
    let lx = -99, ly = -99; for (let i = 0; i <= 130; i++) { const u = i / 130, px = Math.round(mix(hx, x, u)), py = Math.round(mix(hy, y + 8, u) + Math.sin(u * Math.PI) * 17); if (px !== lx || py !== ly) g.fillRect(px, py, 1, 1); lx = px; ly = py; }
    SHIPPO.forEach((P, j) => P.forEach((p, i) => { if (i < 1) return; g.fillStyle = '#281430'; g.fillRect(Math.round(p.x) - 2, Math.round(p.y) - 1, 5, 4); })); SHIPPO.forEach((P, j) => P.forEach((p, i) => { g.fillStyle = Math.floor(i / 2) % 2 ? '#fff4e0' : j ? '#3c80dc' : '#e83c38'; g.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 3, 3); }));
    const w = maware < 0.5 ? Math.cos(maware / 0.5 * Math.PI * 2) : 1, hw = Math.max(2, Math.round(48 * Math.abs(w))); for (let r = 0; r < 52; r += 2) g.drawImage(TAKO, kao * 48, r, 48, 2, Math.round(x - hw / 2 - (r - 26) / 26 * katamuki * 0.7), Math.round(y - 26) + r, hw, 2);
    for (const p of kumo) if (p.m) KU(p);
    for (const p of kira) { g.fillStyle = p.c; const a = Math.round(p.x), b = Math.round(p.y), r = p.t < 0.45 ? 1 : 0; g.fillRect(a - r, b, r * 2 + 1, 1); g.fillRect(a, b - r, 1, r * 2 + 1); }
    if (mode !== 'owari' || !hata) takasa();
    if (c < 940) { const ue = 14, sita = 126, f = (i) => sita - i * (sita - ue) / 4, u = mode === 'noboru' ? noboru(mt / KUU[k]) : 0; g.fillStyle = '#20182c'; g.fillRect(168, ue, 3, sita - ue); g.fillStyle = '#2c4c98'; g.fillRect(169, ue, 1, sita - ue); g.fillStyle = '#ffc838'; g.fillRect(169, Math.round(f(k + u)), 1, Math.round(sita - f(k + u))); for (let i = 0; i < 5; i++) g.drawImage(MONO, 108 + i * 12, i <= k + u + 0.02 ? 190 : 203, 11, 11, 164, Math.round(f(i)) - 5, 11, 11); const m = Math.round(f(k + u)); if (u > 0.02 && u < 0.98) { g.fillStyle = '#20182c'; g.fillRect(165, m - 4, 9, 9); g.fillStyle = '#e83c38'; g.fillRect(166, m - 3, 7, 7); g.fillStyle = '#ffffff'; g.fillRect(168, m - 1, 3, 3); } }
  }
  function takasa() {
    const n = mode === 'noboru' ? clamp(noboru(mt / KUU[k]) / 0.9, 0, 1) : 0, a = METER[k], b = METER[Math.min(4, k + 1)], v = Math.round(a ? a * (b / a) ** n : b * n * n), s = v.toLocaleString('en-US'); let x = 5;
    for (const q of s) { if (q === ',') { e(MONO, 100, 216, 6, 18, x - 1, 5); x += 4; } else { e(MONO, q * 10, 216, 10, 18, x - 1, 5); x += 8; } } e(MONO, 106, 216, 14, 18, x + 1, 5);
  }
  function owari() { k = 4; c = TOMARU[4]; GO('owari'); hata = 1; mt = 20; T = 0.5; kao = 2; sawari = false; kumo = []; suji = []; kira = []; for (let i = 0; i < 60; i++) susumu(1 / 30); raf = -1; if (ok) egaku(); }
  function koma(now) {
    raf = 0; const dt = Math.min(0.2, (now - last) / 1000); last = now;
    if (!document.hidden) { for (let r = dt; r > 0.0005; r -= 1 / 30) susumu(Math.min(r, 1 / 30)); egaku(); }
    tm = setTimeout(() => { raf = requestAnimationFrame(koma); }, document.hidden ? 400 : (mode === 'matu' && !sawari && !kumo.length) || (mode === 'owari' && mt > 3) ? 56 : 20);
  }
  const okosu = () => { if (ok && !env.reduced && !raf) { clearTimeout(tm); raf = requestAnimationFrame(koma); } };
  Promise.all(IMG.map((im) => yomu(im))).then(() => { ok = true; last = performance.now(); if (raf === -1) owari(); else { for (let i = 0; i < 40; i++) susumu(1 / 30); okosu(); } });
  if (!env.reduced) env.stage.addEventListener('pointerdown', () => { if (mode === 'noboru' && mt > 0.25 && maware > 0.55) { maware = 0; const [x, y] = basho(); hajikeru(x, y, 10, ['#ffe060', '#ffffff']); env.play('coin8', 1.3); } });
  let p0 = null;
  return {
    ready(i) { if (!i) kao = 0; okosu(); },
    down(step, x, y) { p0 = [x, y, performance.now()]; if (mode === 'matu') { sawari = true; ox = oy = 0; kao = 0; } okosu(); },
    move(step, x, y) { if (p0 && sawari) { ox = clamp((x - p0[0]) * 0.7, -24, 24); oy = clamp((y - p0[1]) * 0.9, -30, 26); } },
    up(step, x, y, was) { sawari = false; if (!was || !p0) return was; const h = p0[1] - y, t = (performance.now() - p0[2]) / 1000; hajiku(Math.max(h / 30, h / 60 / Math.max(0.08, t))); p0 = null; return was; },
    auto() { hajiku(0.8); okosu(); },
    finish: owari,
  };
}
