const S = 180, BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const SORA = [['#080c2a', '#0d1338', '#131c4a', '#1b285e', '#263878', '#344c94'], ['#10123c', '#1c1c54', '#30286c', '#4c3884', '#70509c', '#9a6cae'], ['#242664', '#40347e', '#6c4690', '#a05c98', '#d47c94', '#f4a48c'], ['#4c5aa8', '#7a6cb0', '#b484ac', '#e8988c', '#ffb474', '#ffd88c'], ['#58a4dc', '#86c0e4', '#bcdce4', '#f4ecc8', '#ffe49c', '#ffd070']];

const yomu = (im, n = 3) => im.decode().catch(() => { if (n && !im.naturalWidth) return new Promise((r) => { setTimeout(r, 600); }).then(() => { im.src = im.getAttribute('src'); return yomu(im, n - 1); }); });
const mamoru = (q) => { const f = q.drawImage.bind(q); q.drawImage = (im, ...a) => { if (im.naturalWidth !== 0) f(im, ...a); }; return q; };

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const c = sheet(S, S), g = mamoru(c.getContext('2d')), box = document.createElement('div'); g.imageSmoothingEnabled = false;
  c.className = 'nuri'; c.style.imageRendering = 'pixelated'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[d.mae] || null);
  const [TOOI, MICHI, MONO] = ['tooi', 'michi', 'mono'].map((n) => env.layers[n].querySelector('img'));
  const taka = (x) => { let h = d.jimen[0][1]; for (const [a, b] of d.jimen) if (x >= a) h = b; return h; };
  const CM = d.haba - S, N = d.mono.length, SAKI = d.hako - 44;
  let sd = 5; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), paint = (w, h, f) => { const q = sheet(w, h), k = q.getContext('2d'), im = k.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const p = f(x, y); if (p) { im.data[i] = p[0]; im.data[i + 1] = p[1]; im.data[i + 2] = p[2]; im.data[i + 3] = p[3] == null ? 255 : p[3]; } } k.putImageData(im, 0, 0); return q; };
  const sora = SORA.map((C) => { const q = C.map(rgb); return paint(S, 150, (x, y) => q[clamp(Math.floor(y / 140 * 5 + by(x, y)), 0, 5)]); });
  const maru = paint(84, 84, (x, y) => { const r = Math.hypot(x - 41.5, y - 41.5); return r < 24 + by(x, y) * 17 ? [0, 0, 0] : null; }), akari = sheet(84, 84), ag = mamoru(akari.getContext('2d'));
  const hasira = paint(124, 124, (x, y) => { const u = Math.abs(x - 61.5) / (21 + (124 - y) * 0.32); return u < 1 && by(x, y) < (1.25 - u) * (0.35 + y / 190) ? (u < 0.5 ? [255, 252, 220] : [255, 232, 130]) : null; });
  const hosi = Array.from({ length: 46 }, () => [Math.floor(R() * S), Math.floor(R() * 96), R() * 9, R() < 0.14]);

  const tsubu = [];
  for (let i = 0, x = 58; x < SAKI - 8; x += 11, i++) { if (d.mono.some((m) => Math.abs(m - x) < 20)) continue; const u = i % 8, h = taka(x) - 15 - (u > 2 && u < 8 ? Math.sin((u - 2) / 6 * Math.PI) * 24 : 0); tsubu.push({ x, y: Math.round(Math.min(h, taka(x + 8) - 15)), on: true }); }

  let x = 34, y = taka(34), vx = 0, vy = 0, muki = 1, ji = true, cam = 0, s = 0, mode = 'aruku', mt = 0, yubi = null, sawatta = false, matu = 0, auto = false, asi = 0, saki = 34, aketa = 0, motsu = 0, oto = 0, otoT = 0, T = 0, hi = 0, ok = false, raf = 0, tm = 0, last = 0, tobi = [], hana = [], fubuki = [], saigo = false;
  const iro = ['#fff8d0', '#ffd84c', '#ff9c3c', '#ffffff'];
  const pati = (px, py, n, v, up = 0) => { for (let i = 0; i < n; i++) { const a = R() * 6.283, q = v * (0.4 + R() * 0.8); hana.push({ x: px, y: py, vx: Math.cos(a) * q, vy: Math.sin(a) * q - up, t: 0, d: 0.4 + R() * 0.5, c: iro[i % 4], g: up ? 150 : 40 }); } };
  const huru = (n) => { for (let i = 0; i < n; i++) fubuki.push({ x: R() * S, y: -4 - R() * 110, v: 15 + R() * 17, p: R() * 6, c: ['#ffffff', '#ff7c98', '#ffe878', '#4cc0b0', '#a080e8'][i % 5] }); };
  const pyon = (v = 148) => { if (!ji || mode !== 'aruku') return; vy = -v; ji = false; env.play('jump8', 0.9 + R() * 0.15); };
  const mark = (k) => [61 + k * 29, 17];

  const sorou = (ms) => env.fuda({ ji: d.sorou[0], s: d.sorou[1], x: 50, y: 99.6, d: ms });

  function susumu(dt) {
    T += dt; otoT += dt; mt += dt;
    const goal = s < N ? d.mono[s] : SAKI; let dir = 0;
    if (mode === 'aruku') {
      if (yubi) { const q = cam + yubi[0] * 1.8 - x; dir = Math.abs(q) > 8 ? Math.sign(q) : 0; matu = 0; } else if (auto) dir = 1; else if (sawatta && (matu += dt) > 0.7) auto = true;
      if (Math.abs(goal - x) < 3 && ji) { mode = s < N ? 'toru' : 'hako'; mt = 0; dir = 0; if (s < N) { vy = -120; ji = false; env.play('jump8', 1.2); } }
    }
    vx += clamp(dir * 60 - vx, -420 * dt, 420 * dt); if (mode !== 'aruku') vx = 0;
    if (dir) muki = dir;
    if (ji && dir && taka(x + dir * 13) < y - 1) pyon(taka(x + dir * 13) < y - 7 ? 160 : 138);
    const nx = clamp(x + vx * dt, 18, goal); if (taka(nx + muki * 3) >= y - 2) x = nx;
    vy += 430 * dt; y += vy * dt; const t = taka(x); if (y >= t) { if (!ji && vy > 60 && mode === 'aruku') pati(x, t, 3, 14, 10); y = t; vy = 0; ji = true; } else if (y < t - 1) ji = false;
    asi += Math.abs(vx) * dt; saki = Math.max(saki, x);
    cam += (clamp((mode === 'hako' ? d.haba : x + muki * 16) - 84, 0, CM) - cam) * (1 - Math.exp(-dt * 4.5));
    for (const p of tsubu) if (p.on && Math.abs(p.x - x) < 11 && Math.abs(p.y - (y - 20)) < 20) { p.on = false; motsu++; oto = otoT < 0.9 ? oto + 1 : 0; otoT = 0; env.play('pico', 0.8 + Math.min(oto, 14) * 0.06); pati(p.x, p.y, 4, 22); }
    if (mode === 'toru') {
      if (mt > 0.3 && s >= 0 && !tobi[s]) { tobi[s] = { t: -0.95 }; pati(x, y - 48, 16, 46); const k = s; env.go(); env.fuda({ ji: d.ji[k][0], s: d.ji[k][1], x: 50, y: 99.6, d: 3600 }); }
      if (mt > 1.25) { mode = 'aruku'; s++; matu = 0; }
    }
    if (mode === 'hako') {
      tobi.forEach((p, k) => { if (!p.h && mt > 0.35 + k * 0.4) { p.h = 1; p.t = 0; } else if (p.h === 1 && p.t >= 0.45) { p.h = 2; env.play('pico', 0.8 + k * 0.25); if (k === N - 1) sorou(2600); const [a, b] = ana(k); pati(a + cam, b, 8, 26); } });
      if (mt > 3.1 && !aketa) { aketa = T; muki = 1; env.go(); sorou(1900); const n = Math.min(60, 12 + motsu); for (let i = 0; i < n; i++) hana.push({ x: d.hako + (R() - 0.5) * 30, y: taka(d.hako) - 26, vx: (R() - 0.5) * 76, vy: -90 - R() * 90, t: -i * 0.022, d: 1.5, kin: i, g: 150 }); huru(34); }
      if (aketa) { hi = ss((T - aketa) / 1.7); if (T - aketa < 12 && fubuki.length < 24 && R() < dt * 5) huru(1); }
    }
    for (const p of tobi) if (p) p.t += dt;
    fubuki = fubuki.filter((p) => { p.y += p.v * dt; p.x += Math.sin(T * 2 + p.p) * 10 * dt; return p.y < 146; });
    hana = hana.filter((p) => { p.t += dt; if (p.t < 0) return true; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.t < p.d; });
  }
  const ana = (k) => [d.hako - 12.5 + k * 12.5 - cam, taka(d.hako) - 46 + 32.5 + 1];

  const kin = (px, py, f) => { const w = [7, 5, 1, 5][f & 3], a = Math.round(px - w / 2); g.fillStyle = '#7a3c10'; g.fillRect(a - 1, py - 3, w + 2, 7); g.fillRect(a, py - 4, w, 9); g.fillStyle = '#f0a020'; g.fillRect(a, py - 3, w, 7); g.fillStyle = '#ffe070'; g.fillRect(a, py - 3, Math.max(1, w - 2), 5); if (w > 4) { g.fillStyle = '#c87818'; g.fillRect(a + (w >> 1), py - 2, 1, 4); g.fillStyle = '#ffffff'; g.fillRect(a + 1, py - 2, 1, 2); } };
  const moto = (k, px, py) => g.drawImage(MONO, k * 24, 40, 24, 24, Math.round(px - 12), Math.round(py - 12), 24, 24);
  const kage = sheet(72, 24), ran1 = paint(56, 28, (x, y) => { const u = x % 28, e = Math.min(u, 27 - u, y, 27 - y), kado = Math.min(u, 27 - u) + Math.min(y, 27 - y); return kado < 2 ? null : e < 1 || kado < 3 ? [26, 16, 48] : e < 2 ? (u + y < 27 ? [255, 214, 92] : [160, 96, 28]) : x > 27 ? [112, 72, 148] : [40, 32, 78]; });
  function egaku() {
    const C = Math.round(cam), ph = clamp((saki - 34) / (SAKI - 34), 0, 1) * 3 + hi, k = Math.min(3, Math.floor(ph)), a = Math.round((ph - k) * 10) / 10, asa = Math.round(clamp((ph - 0.6) / 2.6, 0, 1) * 12) / 12;
    g.globalAlpha = 1; g.drawImage(sora[k], 0, 0); if (a) { g.globalAlpha = a; g.drawImage(sora[k + 1], 0, 0); }
    const yoru = clamp(1.7 - ph, 0, 1); if (yoru > 0.02) for (const [hx, hy, p, big] of hosi) { const t = Math.sin(T * 1.6 + p) * 0.5 + 0.5; g.globalAlpha = yoru * (0.35 + 0.65 * t); g.fillStyle = big ? '#fff4c0' : '#c8d4ff'; g.fillRect(hx, hy, 1, 1); if (big && t > 0.6) { g.fillRect(hx - 1, hy, 3, 1); g.fillRect(hx, hy - 1, 1, 3); } }
    g.globalAlpha = 1;
    if (hi > 0) { g.drawImage(MONO, 176, 40, 60, 60, 15, Math.round(140 - hi * 58), 60, 60); }
    for (const k of [0, 1]) { const ox = Math.round(C * (k ? 0.2 : 0.06)); const oy = 72 - k * 6; g.drawImage(TOOI, ox, k * 168, S, 84, 0, oy, S, 84); if (asa) { g.globalAlpha = asa; g.drawImage(TOOI, ox, k * 168 + 84, S, 84, 0, oy, S, 84); g.globalAlpha = 1; } }
    const H = d.takasa; g.drawImage(MICHI, C, 0, S, H, 0, d.mx, S, H); if (asa) { g.globalAlpha = asa; g.drawImage(MICHI, C, H, S, H, 0, d.mx, S, H); g.globalAlpha = 1; }
    g.fillStyle = asa > 0.5 ? '#fffbe8' : '#c8dcff'; for (let i = 0; i < 12; i++) { const q = T * 0.8 + i * 1.7, n = Math.floor(q), hx = 200 + ((n * 47 + i * 61) % 190) - C, hy = 116 + ((n * 13 + i * 7) % 22); if (hx > -8 && hx < S && taka(hx + C) > hy + 1 && q - n < 0.6) g.fillRect(hx, hy, q - n < 0.2 || q - n > 0.4 ? 3 : 7, 1); }
    const sx = Math.round(x - C), sy = Math.round(y), tx = sx + muki * 13, ty = sy - 17;
    if (asa < 0.9) { const mx = tx - 42, my = ty - 42 - d.mx, yy = Math.max(0, -my); ag.globalCompositeOperation = 'source-over'; ag.clearRect(0, 0, 84, 84); ag.drawImage(maru, 0, 0); ag.globalCompositeOperation = 'source-in'; ag.drawImage(MICHI, C + mx, H + my + yy, 84, 84 - yy, 0, yy, 84, 84 - yy); if (H + my + yy + 84 > H * 2) ag.clearRect(0, H - my, 84, 84); g.globalAlpha = (1 - asa) * 0.9; g.drawImage(akari, mx, my + d.mx); g.globalAlpha = 1; }
    const fx = d.hako - C; if (fx < S + 30) { const by0 = taka(d.hako) - 45, yure = mode === 'hako' && mt > 1.75 && !aketa ? Math.round(Math.sin(mt * 60) * (mt > 2.5 ? 1.4 : 0.8)) : 0; g.drawImage(MONO, aketa ? 124 : 72, 40, 52, 46, fx - 26 + yure, by0, 52, 46);
      if (aketa && T - aketa < 2.4) { const q = T - aketa, n = clamp(q / 0.25, 0, 1) * (by0 + 18); g.globalAlpha = clamp((2.4 - q) / 1.6, 0, 1); g.drawImage(hasira, 0, 124 - n, 124, n, fx - 62, by0 + 18 - n, 124, n); g.globalAlpha = 1; } }
    const f = Math.floor(T * 9); tsubu.forEach((p, i) => { if (p.on && p.x - C > -6 && p.x - C < S + 6) kin(p.x - C, p.y, f + i); });
    for (let i = 0; i < N; i++) { const p = tobi[i]; if (!p && !(mode === 'toru' && i === s)) { const mx = d.mono[i] - C, my = taka(d.mono[i]) - 46 + Math.round(Math.sin(T * 2.6 + i) * 2); if (mx > -14 && mx < S + 14) { g.globalAlpha = 0.5; g.fillStyle = '#fff2b0'; const r = 15 + Math.round(Math.sin(T * 5)); for (let q = 0; q < 8; q++) { const z = q * 0.7854 + T * 0.7; g.fillRect(Math.round(mx + Math.cos(z) * r), Math.round(my + Math.sin(z) * r), 2, 2); } g.globalAlpha = 1; moto(i, mx, my); } } }
    for (const p of hana) if (p.t >= 0) { if (p.kin != null) kin(p.x - C, Math.round(p.y), Math.floor(p.t * 12) + p.kin); else { g.fillStyle = p.c; const r = p.t < p.d * 0.5 ? 2 : 1; g.fillRect(Math.round(p.x - C), Math.round(p.y), r, r); } }
    for (const p of fubuki) { const b = Math.sin(T * 6 + p.p); g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), b > 0.4 ? 4 : b > -0.4 ? 3 : 1, 3); }
    const fr = aketa ? (Math.floor(T * 2.2) % 5 ? 5 : 6) : mode === 'toru' ? 5 : !ji ? 4 : Math.abs(vx) > 8 ? Math.floor(asi / 6.5) % 4 : Math.sin(T * 1.3) > 0.94 ? 6 : 1, hop = aketa && Math.floor(T * 4.4) % 2 ? 2 : 0;
    g.save(); g.translate(sx, 0); g.scale(muki, 1); g.drawImage(MONO, fr * 40, 0, 40, 40, -18, sy - 37 - hop, 40, 40); g.restore();
    const ran = 1 - clamp((mt - 0.3) / 0.4, 0, 1) * (mode === 'hako' ? 1 : 0);
    for (let i = 0; i < N; i++) {
      const [mx, my] = mark(i), p = tobi[i], iru = p && !p.h && p.t >= 0.5;
      if (ran > 0 || (p && !p.h)) { g.globalAlpha = Math.max(ran, 0.01); g.drawImage(ran1, iru ? 28 : 0, 0, 28, 28, mx - 14, my - 14, 28, 28); if (!iru) g.drawImage(kage, i * 24, 0, 24, 24, mx - 12, my - 12, 24, 24); g.globalAlpha = 1; }
      if (!p) { if (mode === 'toru' && i === s) moto(i, sx, sy - 50); continue; }
      if (p.h === 1) { const [ax, ay] = ana(i), u = ss(p.t / 0.45); moto(i, mx + (ax - mx) * u, my + (ay - my) * u - Math.sin(u * 3.14) * 26); }
      else if (p.h === 2) { const [ax, ay] = ana(i); moto(i, ax, ay); }
      else if (p.t < 0) moto(i, sx, sy - 50); else { const u = ss(p.t / 0.5); moto(i, sx + (mx - sx) * u, sy - 50 + (my - sy + 50) * u); }
    }
  }
  function owari() {
    s = N; x = saki = SAKI; y = taka(x); cam = CM; mode = 'hako'; mt = 9; aketa = 0.01; hi = 1; T = 12; for (const p of tsubu) p.on = false; tobi = d.mono.map(() => ({ t: 1, h: 2 })); saigo = true; if (ok) egaku();
  }
  function koma(now) {
    raf = 0; const dt = Math.min(0.2, (now - last) / 1000); last = now;
    if (!document.hidden) { for (let r = dt; r > 0.0005; r -= 1 / 30) susumu(Math.min(r, 1 / 30)); egaku(); }
    const isogu = (mode === 'aruku' && (yubi || auto || !ji)) || mode === 'toru' || (mode === 'hako' && !aketa) || (aketa && T - aketa < 4) || hana.length || fubuki.length;
    tm = setTimeout(() => { raf = requestAnimationFrame(koma); }, document.hidden ? 400 : isogu ? 20 : 74);
  }
  const okosu = () => { if (ok && !saigo && !env.reduced && !raf) { clearTimeout(tm); raf = requestAnimationFrame(koma); } };
  const hanasu = () => { if (yubi) { yubi = null; matu = 0; } };
  Promise.all([TOOI, MICHI, MONO].map((e) => yomu(e))).then(() => {
    const q = mamoru(kage.getContext('2d')); q.drawImage(MONO, 0, 40, 72, 24, 0, 0, 72, 24); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(40,32,78,.74)'; q.fillRect(0, 0, 72, 24);
    ok = true; last = performance.now(); egaku(); okosu();
  });
  if (!env.reduced) { addEventListener('pointerup', hanasu); addEventListener('pointercancel', hanasu); env.stage.addEventListener('pointerdown', () => { if (mode === 'aruku' && (auto || Math.abs(vx) > 20)) pyon(); }); }
  return {
    ready() { auto = false; sawatta = !!yubi; matu = 0; okosu(); },
    down(step, px, py) { yubi = [px, py]; okosu(); },
    move(step, px, py) { if (yubi && yubi[2] == null) yubi[2] = yubi[1]; const b = yubi ? yubi[2] : py; if (b - py > 9) { pyon(); yubi = [px, py, py]; } else yubi = [px, py, Math.max(b, py)]; sawatta = true; auto = false; okosu(); },
    up(step, px, py, was) { hanasu(); if (was) sawatta = true; return was; },
    auto() { auto = true; okosu(); },
    finish: owari,
  };
}
