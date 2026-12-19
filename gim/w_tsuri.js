const S = 180, BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;
const ITO = 92, SOKO = 84, OMOSA = [30, 40, 50, 60, 66];

const yomu = (im, n = 3) => im.decode().catch(() => { if (n && !im.naturalWidth) return new Promise((r) => { setTimeout(r, 600); }).then(() => { im.src = im.getAttribute('src'); return yomu(im, n - 1); }); });
const mamoru = (q) => { const f = q.drawImage.bind(q); q.drawImage = (im, ...a) => { if (im.naturalWidth !== 0) f(im, ...a); }; return q; };

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const c = sheet(S, S), g = mamoru(c.getContext('2d')), box = document.createElement('div'); g.imageSmoothingEnabled = false;
  c.className = 'nuri'; c.style.imageRendering = 'pixelated'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[d.mae] || null);
  const [SORA, UMI, UO, MONO] = ['sora', 'umi', 'uo', 'mono'].map((n) => env.layers[n].querySelector('img')), N = d.haba.length;
  let sd = 9; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const nuri = (col, a) => { const q = sheet(444, 211), k = mamoru(q.getContext('2d')); k.drawImage(UO, 0, 0); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = a; k.fillStyle = col; k.fillRect(0, 0, 444, 211); return q; };
  let KAGE = null, HIKARI = null, KASA = [], AKARI = [];
  const paint = (w, h, f) => { const q = sheet(w, h), z = q.getContext('2d'), m = z.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const e = f(x, y); if (e) { m.data[i] = e[0]; m.data[i + 1] = e[1]; m.data[i + 2] = e[2]; m.data[i + 3] = 255; } } z.putImageData(m, 0, 0); return q; };
  const akari = (k) => paint(220, 220, (x, y) => { const r = Math.hypot(x - 110, y - 110) / (100 + k * 5), v = 1.15 - r - by(x, y) * 0.55; return r < 1 && v > 0 && (v > 0.36 ? [255, 232, 144] : v > 0.18 ? [216, 224, 152] : [120, 192, 160]); });
  const kasa = (k) => paint(190, 190, (x, y) => { const r = Math.hypot(x - 95, y - 95) - 40 - k * 1.5, i = r < 10 ? 0 : r < 23 ? 1 : r < 40 ? 2 : 3; return i < 3 && by(x, y) < [0.9, 0.52, 0.2][i] && [[255, 252, 220], [255, 244, 188], [255, 236, 170]][i]; });

  let s = 0, mode = 'matu', mt = 0, T = 0, fu = 1, hari = 0, yubi = null, saki = 0, auto = false, matu = 0, f = 0, oto = 0, fx = 150, fy = 60, fm = -1, cam = 0, asa = 0, hata = 0, ok = false, raf = 0, tm = 0, last = 0, hi = null, hane = [], awa = [], fubuki = [], saigo = false;
  const gyo = Array.from({ length: 9 }, (_, i) => ({ x: R() * 200, y: 24 + (i % 3) * 5 + R() * 8 + (i > 5 ? 34 : 0), v: i > 5 ? -7 : 9, p: R() * 6 }));
  const sibuki = (x, n, v) => { for (let i = 0; i < n; i++) hane.push({ x: x + (R() - 0.5) * 12, y: 0, vx: (R() - 0.5) * v * 0.9, vy: -v * (0.4 + R() * 0.8), t: 0, c: ['#ffffff', '#d0f4ec', '#7cd0c4', '#fff0c0'][i % 4], r: R() < 0.5 ? 2 : 1 }); env.play('mizu', 0.8 + R() * 0.3); };
  const huru = (m) => { for (let i = 0; i < m; i++) fubuki.push({ x: R() * S, y: -4 - R() * 110, v: 15 + R() * 17, p: R() * 6, c: ['#ffffff', '#ff7c98', '#ffe878', '#8ce0d0', '#b49cf0'][i % 5] }); };
  const go2 = (m) => { mode = m; mt = 0; };

  function susumu(dt) {
    if (s > 2 && AKARI.length < 3) AKARI.push(akari(AKARI.length)); else if (s === N && KASA.length < 3) KASA.push(kasa(KASA.length));
    T += dt; mt += dt;
    const ooki = d.haba[Math.min(s, N - 1)], y0 = SOKO - (s < N ? 0 : -14);
    if (mode === 'matu') {
      const u = clamp(mt / 1.5, 0, 1); fx = s < N ? mix(172, ITO + ooki * 0.32, ss(u)) + Math.sin(mt * 3) * 3 : ITO; fy = y0 + Math.sin(mt * 2.2) * 4; fm = -1;
      if (mt > 1.7 || (mt > 0.5 && saki > 0.4)) { go2('hiku'); fu = 1; f = 0; hari = 0; env.play('puru', 1.3); }
    } else if (mode === 'hiku') {
      matu = yubi ? 0 : matu + dt;
      if (auto || matu > 1.5) { saki += dt * (Math.sin(mt * 5) > -0.2 ? 62 : 8); }
      const n = Math.min(saki, dt * 150); saki -= n; hari = clamp(hari + n * 0.021 - dt * 0.85, 0, 1.15);
      if (hari >= 1.1) { f = 0.45; hari = 0.7; saki = 0; env.play('hit8', 1.5); }
      if (f > 0) { f -= dt; fu = Math.min(1, fu + dt * 0.16); } else fu = clamp(fu - n / OMOSA[s] + (n ? 0 : dt * 0.02), 0, 1);
      oto += n; if (oto > 7) { oto = 0; env.play('pico', 0.55 + (1 - fu) * 1.1); }
      fx = ITO + Math.sin(mt * (f > 0 ? 24 : 7)) * (f > 0 ? 5 : 3) * fu; fy = mix(0, y0, fu);
      if (s === N) asa = Math.max(asa, (1 - fu) * 0.55);
      if (fu <= 0.01) {
        yubi = null; hari = 0; auto = false; sibuki(ITO, s < N ? 14 + s * 7 : 44, s < N ? 62 + s * 9 : 120);
        if (s < N) { go2('haneru'); env.play('jump8', 1.25 - s * 0.14); } else { go2('hinode'); hi = 0; huru(34); }
        env.go(); if (s < N) { const [ji, hito] = d.ji[s]; env.fuda({ ji, s: hito, x: 50, y: 99.6, d: 3400 }); }
      }
    } else if (mode === 'haneru') {
      const u = mt < 0.5 ? mt / 0.5 * 0.45 : mt < 1.15 ? 0.45 + (mt - 0.5) / 0.65 * 0.1 : 0.55 + (mt - 1.15) / 0.5 * 0.45; fx = mix(ITO, ITO + 34, u); fy = -Math.sin(u * Math.PI) * (44 - s * 4) + 6; fm = 1;
      if (mt > 1.65) { sibuki(fx, 12 + s * 5, 50 + s * 6); go2('sodatsu'); }
    } else if (mode === 'sodatsu') {
      const u = ss(mt / 0.9); fx = mix(ITO + 34, 116, u); fy = mix(6, 58, u); fm = 1; if (R() < dt * 7) awa.push({ x: fx - 10, y: fy, t: 0 });
      if (s < N - 1 && mt > 0.9 && mt - dt <= 0.9) { env.play('kirarin', 0.8 + s * 0.12); for (let i = 0; i < 10; i++) awa.push({ x: fx + (R() - 0.5) * ooki, y: fy + (R() - 0.5) * 14, t: 0 }); }
      if (mt > (s < N - 1 ? 2 : 1.3)) { s++; go2('matu'); saki = 0; fx = 190; }
    } else {
      hi = ss(mt / 2.2); cam = ss(mt / 1.8) * 58; asa = Math.max(asa, hi);
      if (mt > 2.3 && !hata) { hata = 1; sibuki(158, 22, 70); }
      if (mt > 3 && mt < 12 && fubuki.length < 24 && R() < dt * 5) huru(1);
    }
    for (const p of gyo) { p.x += p.v * dt * (1 + 0.3 * Math.sin(T + p.p)); if (p.x > 190) p.x = -10; if (p.x < -10) p.x = 190; }
    if (R() < dt * 0.9) awa.push({ x: R() * S, y: 108, t: 0 });
    awa = awa.filter((p) => { p.t += dt; p.y -= dt * 17; return p.y > 3; }); fubuki = fubuki.filter((p) => { p.y += p.v * dt; p.x += Math.sin(T * 2 + p.p) * 10 * dt; return p.y < 124; }); hane = hane.filter((p) => { p.t += dt; p.vy += 190 * dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.y < 5; });
  }

  const uo = (k, n, x, y, m, src) => { const w = d.haba[n] + 8; g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(m, 1); g.drawImage(src, k * 74, d.tate[n], w, w, -(w >> 1), -(w >> 1), w, w); g.restore(); };
  const tate = (h, w, y) => { g.fillRect(Math.round(h), y, w, 1); };
  function egaku() {
    const Y = Math.round(62 + cam), hx0 = Math.round(mix(ITO, 112, hi || 0)) - 42, hy0 = Math.round(Y - mix(-42, 34, hi || 0)) - 42, a = Math.round(clamp(asa, 0, 1) * 12) / 12, nami = (x) => Math.round(Math.sin(x * 0.11 + T * 1.9) * 1.1 + Math.sin(x * 0.05 - T * 1.2) * 0.8);
    g.globalAlpha = 1; g.drawImage(SORA, 0, 0, S, 130, 0, Y - 128, S, 130); if (a) { g.globalAlpha = a; g.drawImage(SORA, 0, 130, S, 130, 0, Y - 128, S, 130); g.globalAlpha = 1; }
    if (hi != null) { if (KASA.length) { g.globalAlpha = hi * 0.85; g.drawImage(KASA[[0, 1, 2, 1][Math.floor(T * 2.5) % 4] % KASA.length], hx0 - 53, hy0 - 53); g.globalAlpha = 1; } g.drawImage(MONO, 0, 70, 84, 84, hx0, hy0, 84, 84); for (const p of fubuki) { g.fillStyle = p.c; const b = Math.sin(T * 6 + p.p); g.fillRect(Math.round(p.x), Math.round(p.y), b > 0.4 ? 4 : b > -0.4 ? 3 : 1, 3); } }
    for (let x = 0; x < S; x += 4) { const y = Y + nami(x); g.drawImage(UMI, x, 0, 4, 124, x, y, 4, 124); if (a) { g.globalAlpha = a; g.drawImage(UMI, x, 124, 4, 124, x, y, 4, 124); g.globalAlpha = 1; } g.fillStyle = a > 0.5 ? '#fffbe0' : '#ffc8a0'; g.fillRect(x, y, 4, 1); g.fillStyle = a > 0.5 ? '#ffd880' : '#78c8b8'; if (Math.sin(x * 0.7 + T * 2) > 0) g.fillRect(x + 1, y + 2, 3, 1); }
    g.fillStyle = a > 0.4 ? '#fff8c8' : '#9ce0d0'; for (let i = 0; i < 4; i++) { const h = 26 + i * 44 + Math.sin(T * 0.3 + i) * 8, w = 7 + i % 2 * 5; g.globalAlpha = 0.1 + 0.08 * a; for (let y = 4; y < 92; y++) if (by(i, y) > y / 100) tate(h - y * 0.34, w, Y + y); } g.globalAlpha = 1;
    if (hi != null && hi < 1) { const top = Math.max(0, Y + 2 - hy0); g.globalAlpha = 1 - hi; g.drawImage(AKARI[0], 0, top + 68, 220, 152 - top, hx0 - 68, hy0 + top, 220, 152 - top); if (top < 84) g.drawImage(MONO, 0, 70 + top, 84, 84 - top, hx0, hy0 + top, 84, 84 - top); g.globalAlpha = 1; }
    if (hi != null) for (let y = 1; y < 46; y += 2) { const w = (10 + y * 0.5) * hi * (0.7 + 0.3 * Math.sin(T * 3 + y)); g.fillStyle = y % 4 === 1 ? '#fffbe0' : '#ffd060'; tate(112 - w + Math.sin(T * 2 + y) * 3, Math.round(w * 2), Y + y); }
    for (const [x, h, p] of [[56, 34, 0], [61, 24, 1], [66, 40, 2], [136, 30, 3], [104, 22, 4], [152, 38, 5]]) for (let i = 0; i < h; i++) { const q = x + Math.sin(T * 1.3 + p + i * 0.16) * i * 0.1, w = i > h - 4 ? 1 : 2 + ((i >> 2) % 2); g.fillStyle = a > 0.5 ? (i % 4 ? '#3c9c74' : '#90dc90') : (i % 4 ? '#1c6860' : '#3c9c80'); tate(q, w, Y + 114 - i); }
    for (const p of gyo) { const y = Math.round(Y + p.y + Math.sin(T * 1.5 + p.p) * 2), x = Math.round(p.x), m = p.v > 0 ? 1 : -1; g.fillStyle = a > 0.5 ? '#fff4d0' : '#8cd8d0'; for (const [k, h] of [[3, 1], [2, 3], [1, 3], [0, 3], [-1, 1], [-2, 3]]) g.fillRect(x + k * m, y - (h >> 1), 1, h); g.fillStyle = '#12405c'; g.fillRect(x + 2 * m, y, 1, 1); }
    g.fillStyle = '#d8fff4'; for (const p of awa) { const r = p.t % 2 < 1 ? 2 : 3, x = Math.round(p.x + Math.sin(p.t * 4) * 2), y = Math.round(Y + p.y); g.fillRect(x, y - 1, r - 1, 1); g.fillRect(x - 1, y, 1, r - 1); g.fillRect(x, y + r - 1, r - 1, 1); g.fillRect(x + r - 1, y, 1, r - 1); }
    if (s === N && mode !== 'hinode') {
      const yy = Math.round(Y + fy + 20); const top = Math.max(0, Y + 2 - (yy + 22 - 110)), h = Math.min(84, S - yy + 20); if (top < 220) g.drawImage(AKARI[Math.floor(T * 5) % 3], 0, top, 220, 220 - top, Math.round(fx - 110), yy + 22 - 110 + top, 220, 220 - top); if (h > 0) g.drawImage(MONO, 0, 70, 84, h, Math.round(fx - 42), yy - 20, 84, h);
    }
    const hiku = mode === 'hiku' && (hari > 0.12 || f > 0), bob = Math.round(Math.sin(T * 1.6) * 1.2), F = mode === 'hinode' || mode === 'haneru' ? 2 : hiku ? 1 : 0, bx = 2 - (hiku ? 1 : 0), B = Y - 50 + bob, te = [[51, 34], [46, 35], [51, 21]][F], k = mode === 'hiku' ? 0.25 + hari * 0.75 : 0, tx = ITO - k * 9, ty = Y - 44 + k * 20 + bob;
    const turu = mode === 'matu' || mode === 'hiku'; if (turu || mode === 'sodatsu') {
      const ax = bx + te[0], ay = B + te[1]; for (let i = 0; i <= 44; i++) { const u = i / 44, px = mix(mix(ax, ax + 22, u), mix(ax + 22, tx, u), u), py = mix(mix(ay, Y - 52 + bob, u), mix(Y - 52 + bob, ty, u), u); g.fillStyle = '#3a1830'; g.fillRect(Math.round(px), Math.round(py) + 1, 1, 1); g.fillStyle = u < 0.5 ? '#c87c40' : '#ffcf80'; g.fillRect(Math.round(px), Math.round(py), u < 0.4 ? 2 : 1, 1); }
      const hy = turu ? Y + (mode === 'hiku' ? fy - (s < N ? d.haba[s] * 0.42 : 18) : SOKO - 8) : Y + 8, hx = mode === 'hiku' ? fx : ITO + Math.sin(T) * 1.5; g.fillStyle = f > 0 || hari > 0.75 ? (Math.floor(T * 14) % 2 ? '#ff4848' : '#ffb0a0') : '#f4fffa'; for (let y = Math.round(ty); y < hy; y++) { const u = (y - ty) / Math.max(1, hy - ty); tate(mix(tx, hx, u) + Math.sin(u * 3.14) * (mode === 'hiku' ? 0 : 4) * Math.cos(T), 1, y); }
      if (mode === 'matu') { g.fillStyle = '#e8f4f4'; g.fillRect(Math.round(hx), Math.round(hy), 1, 5); g.fillRect(Math.round(hx) - 3, Math.round(hy) + 5, 3, 1); g.fillRect(Math.round(hx) - 4, Math.round(hy) + 3, 1, 2); g.fillStyle = '#ff7090'; g.fillRect(Math.round(hx) - 1, Math.round(hy) + 2, 3, 3); }
    }
    const kk = Math.floor(T * (f > 0 ? 14 : 6)) % 2;
    if (s < N) {
      if (mode === 'matu') { uo(kk, s, fx, Y + fy, -1, KAGE); if (mt > 1.5) { const x = ITO - 20, y = Y + SOKO - 18; g.fillStyle = '#241030'; g.fillRect(x - 2, y - 2, 8, 17); g.fillStyle = '#ffe060'; g.fillRect(x, y, 4, 8); g.fillRect(x, y + 10, 4, 3); } }
      else if (mode === 'hiku') uo(2 + kk, s, fx, Y + fy, 1, fu > 0.35 ? KAGE : UO);
      else if (mode === 'haneru') { uo(mt < 0.5 ? 4 : mt < 1.15 ? kk : 5, s, fx, Y + fy, 1, UO); if (mt > 0.3) for (let i = 0; i < 8; i++) { const z = i * 0.785 + T, r = 22 + d.haba[s] * 0.35 + Math.sin(T * 6) * 2; g.fillStyle = i % 2 ? '#ffffff' : '#ffe478'; const x = Math.round(fx + Math.cos(z) * r), y = Math.round(Y + fy + Math.sin(z) * r * 0.8); if (y < Y - 2) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } } }
      else { const q = mt > 0.9 && s < N - 1 ? Math.floor((mt - 0.9) * 10) : -1, big = q >= 0 && (q % 2 === 1 || q > 6); if (mt > 0.12) uo(kk, s + (big ? 1 : 0), fx, Y + fy, 1, q >= 0 && q < 8 ? HIKARI : KAGE); }
    } else if (hata) {
      const fy1 = Y + 38 - Math.min(1, (mt - 2.3) / 0.35) * 38 + Math.round(Math.sin(T * 2.2) * 1.5), p = mt < 3.1 ? 2 + kk : 2;
      for (const [y, h, src, al] of [[0, Y + 2, UO, 1], [Y + 2, S, KAGE, 0.7]]) { g.save(); g.beginPath(); g.rect(0, y, S, h); g.clip(); g.globalAlpha = al; uo(p, N - 1, 157, fy1, -1, src); g.restore(); }
    }
    g.drawImage(MONO, F * 72, 0, 72, 66, bx, B, 72, 54 - bob); g.fillStyle = a > 0.5 ? '#fffbe0' : '#d0f4ec'; for (let x = 8; x < 64; x += 3) if (Math.sin(x + T * 5) > -0.3) g.fillRect(x, Y + 3 + nami(x), 2, 1);
    for (const p of hane) { g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(Y + p.y), p.r, p.r); }
    const ran = mode === 'hinode' ? clamp(1.8 - mt, 0, 1) : 1; if (ran > 0) { g.globalAlpha = ran; for (let i = 0; i <= N; i++) { const x = 155, y = 155 - i * 22, iru = i < s || mode === 'hinode' || (i === s && (mode === 'haneru' || mode === 'sodatsu') && mt > 0.5); g.drawImage(ran1, iru ? 22 : i === s ? 44 : 0, 0, 22, 20, x, y, 22, 20); if (i === N && mode === 'hinode') g.drawImage(MONO, 90, 70, 16, 16, x + 3, y + 2, 16, 16); else if (i < N) { g.globalAlpha = ran * (iru ? 1 : 0.22); g.drawImage(MONO, 90 + i * 25, 92, 18 + i * 2, 18 + i * 2, x + 2 - i, y + 1 - i, 18 + i * 2, 18 + i * 2); } else { g.fillStyle = '#ffe060'; for (const [a1, b1, w1, h1] of [[8, 5, 6, 2], [7, 6, 2, 3], [13, 6, 2, 4], [10, 9, 4, 2], [10, 11, 2, 2], [10, 14, 2, 2]]) g.fillRect(x + a1, y + b1, w1, h1); } g.globalAlpha = ran; } g.globalAlpha = 1; }
  }
  const ran1 = (() => { const q = sheet(66, 20), k = q.getContext('2d'); [['#12304c', '#4c88a0'], ['#1c6c80', '#ffe078'], ['#12304c', '#ffffff']].forEach(([u, w], i) => { k.fillStyle = '#0c1c34'; k.fillRect(i * 22 + 1, 0, 20, 20); k.fillRect(i * 22, 1, 22, 18); k.fillStyle = w; k.fillRect(i * 22 + 1, 1, 20, 18); k.fillStyle = u; k.fillRect(i * 22 + 2, 2, 18, 16); }); return q; })();
  function owari() { s = N; go2('hinode'); mt = 9; hi = 1; cam = 58; asa = 1; hata = 1; T = 3; while (KASA.length < 3) KASA.push(kasa(KASA.length)); hane = []; fubuki = []; awa = []; saigo = true; if (ok) egaku(); }
  function koma(now) {
    raf = 0; const dt = Math.min(0.2, (now - last) / 1000); last = now;
    if (!document.hidden) { for (let r = dt; r > 0.0005; r -= 1 / 30) susumu(Math.min(r, 1 / 30)); egaku(); }
    tm = setTimeout(() => { raf = requestAnimationFrame(koma); }, document.hidden ? 400 : (mode === 'hinode' && mt > 4) || (mode === 'hiku' && !yubi && !auto && matu < 1.5 && f <= 0) ? 74 : 20);
  }
  const okosu = () => { if (ok && !saigo && !env.reduced && !raf) { clearTimeout(tm); raf = requestAnimationFrame(koma); } };
  Promise.all([SORA, UMI, UO, MONO].map((e) => yomu(e))).then(() => { KAGE = nuri('#1c6480', 0.5); HIKARI = nuri('#ffffff', 0.94); ok = true; last = performance.now(); if (saigo) owari(); else { egaku(); okosu(); } });
  const hanasu = () => { yubi = null; matu = Math.min(matu, 0.6); };
  if (!env.reduced) { addEventListener('pointerup', hanasu); addEventListener('pointercancel', hanasu); }
  return {
    ready() { auto = false; saki = 0; okosu(); },
    down(step, x, y) { yubi = y; okosu(); },
    move(step, x, y) { if (yubi == null) return; if (y < yubi) saki = Math.min(40, saki + yubi - y); yubi = y; okosu(); },
    up(step, x, y, was) { hanasu(); return was; },
    auto() { auto = true; if (mode === 'matu') mt = Math.max(mt, 1); okosu(); },
    finish: owari,
  };
}
