const S = 180, BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;
const TX = 112, TY = 94;

const yomu = (im, n = 3) => im.decode().catch(() => { if (n && !im.naturalWidth) return new Promise((r) => { setTimeout(r, 600); }).then(() => { im.src = im.getAttribute('src'); return yomu(im, n - 1); }); });
const mamoru = (q) => { const f = q.drawImage.bind(q); q.drawImage = (im, ...a) => { if (im.naturalWidth !== 0) f(im, ...a); }; return q; };

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const c = sheet(S, S), g = mamoru(c.getContext('2d')), box = document.createElement('div'); g.imageSmoothingEnabled = false;
  c.className = 'nuri'; c.style.imageRendering = 'pixelated'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[d.mae] || null);
  const IMG = ['kin', 'shishi', 'yaku', 'kuchi', 'jie'].map((n) => env.layers[n].querySelector('img')), [KIN, SHI, YAKU, KUCHI, JIE] = IMG;
  let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const paint = (w, h, f) => { const q = sheet(w, h), z = q.getContext('2d'), m = z.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const e = f(x, y); if (e) { m.data[i] = e[0]; m.data[i + 1] = e[1]; m.data[i + 2] = e[2]; m.data[i + 3] = 255; } } z.putImageData(m, 0, 0); return q; };
  const MOYA = [[24, 14, 48], [52, 26, 92], [92, 46, 132], [132, 80, 168]], P2 = Math.PI * 2 / 240;
  const moya = (k) => paint(240, S, (x, y) => { const n = 0.5 + 0.2 * Math.sin(x * P2 * 3 + 2 * Math.sin(y * 0.05)) + 0.17 * Math.sin(x * P2 * 5 + y * 0.09 + 1) + 0.13 * Math.sin(x * P2 * 9 - y * 0.13) + (y < 60 ? (60 - y) / 110 : y > 130 ? (y - 130) / 90 : 0) - [0, 0.24, 0.46][k]; return n + by(x, y) * 0.3 > 0.56 && MOYA[Math.max(0, Math.min(3, Math.floor((1.25 - n + by(x, y) * 0.22) * 4)))]; });
  let KIRI = [], SHIRO = null;

  let k = 0, mode = 'deru', mt = 0, T = 0, hp = 3, kt = 9, atari = true, matu = 0, yoyaku = 0, isogi = false, hata = 0, yure = 0, koi = 1, sugu = 0, ok = false, raf = 0, tm = 0, last = 0, hoshi = [], kemu = [], kami = [];
  const go2 = (m) => { mode = m; mt = 0; hata = 0; };
  const chiru = (x, y, n, v, C) => { for (let i = 0; i < n; i++) { const a = R() * 6.28, q = v * (0.4 + R() * 0.8); hoshi.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - 20, t: 0, c: C[i % C.length], r: 1 + (i % 3) }); } };
  const kamu = () => { kt = 0; atari = false; matu = 0; env.play('kachi', 0.85 + R() * 0.2); };
  const hajimeru = () => { if (mode === 'matu') { if (k < 3) { go2('tatakau'); yoyaku = 0; kamu(); } else { go2('gabu'); env.play('kachi', 0.6); } sugu = performance.now(); } else isogi = true; };
  const maku = (n) => { for (let i = 0; i < n; i++) kami.push({ x: R() * S, y: -R() * 120, v: 16 + R() * 16, p: R() * 6, c: i % 4 }); };

  function susumu(dt) {
    T += dt; mt += dt; kt += dt; yure = Math.max(0, yure - dt);
    const mokuhyo = k >= 3 || (k === 2 && mode === 'fuku' && hata) ? 0 : 1 - (k + (mode === 'fuku' && hata ? 1 : 0)) / 3; koi += (mokuhyo - koi) * Math.min(1, dt * 3);
    if (mode === 'deru') {
      if (mt - dt < 0.34 && mt >= 0.34) { env.play('taiko', 1.2); for (const x of [-14, 0, 14]) kemu.push({ x: TX + 28 + x, y: 152, vx: x * 1.4, vy: -6, t: 0, r: 5 }); }
      if (mt > 0.6) { go2('matu'); if (isogi) { isogi = false; hajimeru(); } }
    } else if (mode === 'tatakau') {
      matu += dt; if (kt > 0.46 && (yoyaku || matu > 1.05)) { yoyaku = 0; kamu(); }
      if (!atari && kt > 0.15) {
        atari = true; hp--; yure = 0.24; env.play('hit8', 1.1 - hp * 0.14); chiru(TX + 20, TY + 26, 9 + (3 - hp) * 4, 70, ['#ffffff', '#ffe060', '#ff7c54']);
        if (hp === 0) { go2('fuku'); env.play('taiko', 0.8); }
      }
    } else if (mode === 'fuku') {
      if (mt > 0.55 && !hata) {
        hata = 1; env.play('kirarin', 0.9 + k * 0.12); chiru(TX + 28, TY + 28, 18, 90, ['#fff6bc', '#ffd848', '#ffffff', '#ff9cb0']); for (let i = 0; i < 14; i++) { const a = i * 0.45; kemu.push({ x: TX + 28 + Math.cos(a) * 12, y: TY + 30 + Math.sin(a) * 12, vx: Math.cos(a) * 34, vy: Math.sin(a) * 26 - 12, t: 0, r: 8 }); }
        env.go(); const [ji, hito] = d.fuku[k]; env.fuda({ ji, s: hito, x: 50, y: 99.6, d: 2200 });
      }
      if (mt > (isogi ? 2.7 : 3.1)) { k++; go2(k < 3 ? 'deru' : 'kao'); kt = 9; hp = 3; if (k < 3) env.play('puru', 0.8); }
    } else if (mode === 'kao') {
      if (mt > 0.7 && !hata) { hata = 1; env.play('taiko', 0.9); yure = 0.15; }
      if (mt > 1.1) { go2('matu'); if (isogi) { isogi = false; hajimeru(); } }
    } else if (mode === 'gabu') {
      if (mt > 0.62 && !hata) { hata = 1; yure = 0.4; env.play('hit8', 0.7); env.play('taiko', 0.7); env.go(); maku(34); }
      if (mt > 1.75) go2('owari');
    } else if (mt < 12 && kami.length < 40 && R() < dt * 4) maku(1);
    hoshi = hoshi.filter((p) => { p.t += dt; p.vy += 120 * dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.t < 0.8; }); kemu = kemu.filter((p) => { p.t += dt; p.x += p.vx * dt * (1 - p.t); p.y += p.vy * dt; return p.t < 0.75; });
    kami = kami.filter((p) => { p.y += p.v * dt; p.x += Math.sin(T * 2 + p.p) * 10 * dt; return p.y < 184; });
  }

  const maru = (x, y, r, col) => { g.fillStyle = col; for (let b = -Math.ceil(r); b <= r; b++) { const w = Math.sqrt(Math.max(0, r * r - b * b)); if (w > 0.4) g.fillRect(Math.round(x - w), Math.round(y + b), Math.round(w * 2), 1); } };
  const kage = (x, y, w) => { g.fillStyle = '#5c0c20'; for (let b = -3; b < 4; b++) { const q = Math.round(w * Math.sqrt(1 - (b / 4) ** 2)); for (let a = -q; a < q; a++) if (by(a + 99, b + 9) < 0.7) g.fillRect(Math.round(x) + a, y + b, 1, 1); } };
  const teki = (n, st, x, y, src = YAKU) => g.drawImage(src, st * 56, n * 60, 56, 60, Math.round(x), Math.round(y), 56, 60);
  const moyaE = (v, dx) => { if (!KIRI.length || v <= 0.02) return; const q = v > 0.84 ? [0, 1] : v > 0.5 ? [1, (v - 0.5) / 0.34] : v > 0.16 ? [2, 1] : [2, v / 0.16], o = Math.floor(T * 6 + dx) % 240; if (q[0] === 1 && q[1] < 1) { g.drawImage(KIRI[2], -o, 0); g.drawImage(KIRI[2], 240 - o, 0); } g.globalAlpha = clamp(q[1], 0, 1); g.drawImage(KIRI[q[0]], -o, 0); g.drawImage(KIRI[q[0]], 240 - o, 0); g.globalAlpha = 1; };
  const tomo = () => [[0, 84, 66, 0], [2, 126, 65, 1.6], [1, 121, 97, 0.8]].forEach(([n, x, y, p]) => { const q = Math.abs(Math.sin(T * 3 + p)) * 7; kage(x + 28, y + 59, 20 - q); teki(n, 2, x, y - q); });
  function egaku() {
    const yx = yure > 0 ? Math.round(Math.sin(T * 90) * yure * 9) : 0, yy = yure > 0 ? Math.round(Math.cos(T * 70) * yure * 7) : 0;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(KIN, 0, 0);
    moyaE(koi, 0); g.setTransform(1, 0, 0, 1, yx, yy);
    if (k < 3) {
      const st = mode === 'fuku' ? (hata ? 2 : 1) : mode === 'tatakau' && atari && kt < 0.42 ? 1 : 0, yo = mode === 'deru' ? (Math.min(1, mt / 0.34) ** 2 - 1) * 150 : 0, h = mode === 'fuku' && hata ? (mt < 2.4 ? Math.abs(Math.sin((mt - 0.55) * 5.2)) * -12 : -Math.sin(Math.min(1, (mt - 2.4) / 0.6) * Math.PI) * 26) : 0, fx = mode === 'fuku' && mt > 2.4 ? ((mt - 2.4) / 0.6) ** 2 * 90 : 0;
      const oki = st === 1 ? 5 : 0, yu = mode === 'matu' || mode === 'tatakau' ? Math.round(Math.sin(T * 3.4) * 2) : 0, x = TX + oki + fx + (st === 0 ? Math.round(Math.sin(T * 1.7) * 2) : 0), y = TY + yo + h + yu * (k === 0 ? 1 : 0.5);
      kage(TX + 28 + fx, 154, 22 + yo * 0.08 + h * 0.4); if (st === 0 && mode !== 'deru') for (let i = 0; i < 5; i++) { const u = (T * 0.5 + i / 5) % 1; maru(x + 10 + i * 9 + Math.sin(T * 2 + i) * 3, y + 12 - u * 22, 4 * (1 - u), i % 2 ? '#3c1c6c' : '#6c3ca8'); }
      const shiro = mode === 'fuku' && !hata && Math.floor(mt * 16) % 2; teki(k, st, x + (st === 1 && mode === 'fuku' ? Math.round(Math.sin(T * 50) * 2) : 0), y, shiro && SHIRO ? SHIRO : YAKU);
      if (st === 0 && mode !== 'deru') for (let i = 0; i < 2; i++) { const u = (T * 0.55 + i * 0.5) % 1, px = Math.round(TX + 2 - u * 34), py = Math.round(TY + 24 - u * 22 + Math.sin(u * 12 + i) * 3); g.fillStyle = k === 0 ? '#e8ecff' : k === 1 ? '#e03c44' : '#88c8f0'; if (k === 0) { const z = 4 + Math.round(u * 4); g.fillRect(px, py, z, 1); g.fillRect(px, py + z - 1, z, 1); for (let q = 1; q < z - 1; q++) g.fillRect(px + z - 1 - q, py + q, 1, 1); } else if (k === 1) { g.fillRect(px, py, 2, 6); g.fillRect(px, py + 8, 2, 2); } else { g.fillRect(px, py, 1, 1); g.fillRect(px - 1, py + 1, 3, 3); } }
    } else if (mode !== 'kao' && (mode === 'owari' || hata)) tomo();
    if (k < 3 || (mode === 'kao' && mt < 0.5)) {
      const u = kt < 0.15 ? ss(kt / 0.15) : kt < 0.24 ? 1 : kt < 0.46 ? 1 - ss((kt - 0.24) / 0.22) : 0, f = kt < 0.15 ? 2 : kt < 0.3 ? 3 : mode === 'fuku' ? Math.floor(mt * 5) % 2 : Math.floor(T * 2.4) % 2, deru = mode === 'kao' ? (mt / 0.5) ** 2 * -120 : 0, hop = mode === 'fuku' && hata && mt < 2 ? Math.abs(Math.sin(mt * 6)) * 5 : 0, x = 4 + u * 38 + deru, y = 78 - Math.sin(u * Math.PI * 0.5) * 12 * (kt < 0.46 ? 1 : 0) - hop;
      kage(46 + u * 38 + deru, 158, 42); g.drawImage(SHI, f * 104, 0, 104, 84, Math.round(x), Math.round(y), 104, 84);
    } else {
      const aku = mode === 'gabu' ? (mt < 0.62 ? 1 : 0) : mode === 'owari' ? 1 : mode === 'matu' ? (T * 1.8 % 1 < 0.5 ? 1 : 0) : 0, e = ss((mt - 0.45) / 0.35), x = mode === 'owari' || (mode === 'gabu' && hata) ? 2 : 42, y = mode === 'kao' ? mix(190, 62, e) : mode === 'owari' || (mode === 'gabu' && hata) ? 70 : 62 - (mode === 'gabu' ? ss(mt / 0.3) * 6 : 0);
      kage(x + 48, 172, 44); g.drawImage(SHI, aku * 96, 84, 96, 104, x, Math.round(y), 96, 104);
    }
    for (const p of kemu) maru(p.x, p.y, p.r * (1 - p.t / 0.75), p.t < 0.2 ? '#a470dc' : p.t < 0.45 ? '#6c3ca8' : '#3c1c6c');
    if (kt > 0.13 && kt < 0.3 && k < 3) { g.fillStyle = '#ffffff'; for (let i = 0; i < 12; i++) { const a = i * 0.524 + 0.2, r0 = 22 + (i % 2) * 5, r1 = r0 + 10 + (kt - 0.13) * 90; for (let r = r0; r < r1; r++) g.fillRect(Math.round(TX + 24 + Math.cos(a) * r), Math.round(TY + 28 + Math.sin(a) * r), 2, 1); } }
    for (const p of hoshi) { g.fillStyle = p.c; const x = Math.round(p.x), y = Math.round(p.y), r = p.t > 0.5 ? 1 : p.r; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); }
    if (mode === 'fuku' && mt < 0.9) g.drawImage(JIE, 72, 0, 86, 44, 48, Math.round(44 - ss(mt / 0.12) * 4 + Math.sin(mt * 60) * 1.5 * (mt < 0.3 ? 1 : 0)), 86, 44);
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (mode !== 'owari' && !(mode === 'gabu' && hata)) {
      for (let i = 0; i < 3; i++) { const on = i < k || (i === k && mode === 'fuku' && mt > 0.8); g.drawImage(JIE, on ? 26 : 0, 49, 24, 30, 5 + i * 25, 5 + Math.round(Math.sin(T * 2 + i) * 0.8), 24, 30); }
      if (k < 3 && !(mode === 'fuku' && hata)) { g.fillStyle = '#1c1030'; g.fillRect(100, 7, 74, 31); g.fillStyle = '#e0a020'; g.fillRect(101, 8, 72, 29); g.fillStyle = '#2c1850'; g.fillRect(102, 9, 70, 27); g.drawImage(JIE, 0, k * 16, 70, 16, 102, 10, 70, 16); for (let i = 0; i < 3; i++) { const x = 105 + i * 22; g.fillStyle = '#0c0818'; g.fillRect(x, 27, 20, 6); if (i < hp) { g.fillStyle = hp === 1 ? '#ff5c4c' : '#ffd848'; g.fillRect(x + 1, 28, 18, 4); g.fillStyle = '#fff6bc'; g.fillRect(x + 1, 28, 18, 1); } } }
    }
    for (const p of kami) { g.fillStyle = ['#ffffff', '#e43c34', '#58c088', '#fff6bc'][p.c]; g.fillRect(Math.round(p.x), Math.round(p.y), 2 + (Math.sin(T * 5 + p.p) > 0 ? 1 : 0), 2); }
    if (mode === 'gabu' && mt > 0.3) { const u = mt < 0.62 ? ((mt - 0.3) / 0.32) ** 2 : mt < 1.15 ? 1 : 1 - ss((mt - 1.15) / 0.5), q = Math.round((1 - u) * 104) - (mt > 0.62 && mt < 1.15 ? Math.round(Math.abs(Math.sin(mt * 34)) * -2) : 0); g.drawImage(KUCHI, 0, 0, 180, 100, 0, -4 - q, 180, 100); g.drawImage(KUCHI, 0, 100, 180, 100, 0, 84 + q, 180, 100); if (mt > 0.62 && mt < 1.2) g.drawImage(JIE, 72, 0, 86, 44, 47, 66, 86, 44); }
  }
  function owari() { k = 3; koi = 0; go2('owari'); mt = 20; T = 1; kt = 9; hoshi = []; kemu = []; kami = []; raf = -1; if (ok) egaku(); }
  function koma(now) {
    raf = 0; const dt = Math.min(0.2, (now - last) / 1000); last = now;
    if (!document.hidden) { if (KIRI.length < 3) KIRI.push(moya(KIRI.length)); for (let r = dt; r > 0.0005; r -= 1 / 30) susumu(Math.min(r, 1 / 30)); egaku(); }
    tm = setTimeout(() => { raf = requestAnimationFrame(koma); }, document.hidden ? 400 : (mode === 'matu' && !kemu.length) || (mode === 'owari' && mt > 5) ? 74 : 20);
  }
  const okosu = () => { if (ok && !env.reduced && !raf) { clearTimeout(tm); raf = requestAnimationFrame(koma); } };
  Promise.all(IMG.map((e) => yomu(e))).then(() => { SHIRO = sheet(168, 180); const z = mamoru(SHIRO.getContext('2d')); z.drawImage(YAKU, 0, 0); z.globalCompositeOperation = 'source-atop'; z.fillStyle = '#fff6e0'; z.fillRect(0, 0, 168, 180); ok = true; last = performance.now(); if (raf === -1) owari(); else okosu(); });
  if (!env.reduced) env.stage.addEventListener('pointerdown', () => { if (mode !== 'tatakau' || performance.now() - sugu < 60) return; if (kt > 0.4) kamu(); else yoyaku = 1; });
  return {
    ready() { okosu(); },
    down() {},
    move() {},
    up(step, x, y, was) { if (was) hajimeru(); return was; },
    auto() { hajimeru(); okosu(); },
    finish: owari,
  };
}
