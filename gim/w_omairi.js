const S = 180, BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;
const SX = 32, HY = 93, KOX = 64, KOY = 60, KAI = [1, 2, 2, 1];
const FUDA = [0, 0, 1, 1, 0];

const yomu = (im, n = 3) => im.decode().catch(() => { if (n && !im.naturalWidth) return new Promise((r) => { setTimeout(r, 600); }).then(() => { im.src = im.getAttribute('src'); return yomu(im, n - 1); }); });
const mamoru = (q) => { const f = q.drawImage.bind(q); q.drawImage = (im, ...a) => { if (im.naturalWidth !== 0) f(im, ...a); }; return q; };

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const c = sheet(S, S), g = mamoru(c.getContext('2d')), box = document.createElement('div'); g.imageSmoothingEnabled = false;
  c.className = 'nuri'; c.style.imageRendering = 'pixelated'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[d.mae] || null);
  const IMG = ['niwa', 'waku', 'hito', 'mono'].map((n) => env.layers[n].querySelector('img')), [NIWA, WAKU, HITO, MONO] = IMG;
  let sd = 23; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const paint = (w, h, f) => { const q = sheet(w, h), z = q.getContext('2d'), m = z.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const e = f(x, y); if (e) { m.data[i] = e[0]; m.data[i + 1] = e[1]; m.data[i + 2] = e[2]; m.data[i + 3] = 255; } } z.putImageData(m, 0, 0); return q; };
  const NIJIMI = () => paint(S, 146, (x, y) => { const r = Math.hypot(x - 100, y - 150); return by(x, y) > 0.06 + r / 180 ? (r < 74 ? [255, 240, 176] : r < 118 ? [252, 208, 112] : [236, 156, 100]) : null; });
  const YUKA = () => paint(S, 25, (x, y) => (by(x, y) < 1.05 - Math.abs(x - 90) / 84 - y / 60 ? (y < 9 ? [255, 224, 136] : [236, 164, 84]) : null));
  let nijimi = null, yuka = null;

  let mode = 'matu', mt = 0, T = 0, k = 0, m = 0, b = 0, b0 = 0, inuB = 0, komaB = 0, ox = 0, oxT = 0, muki = 0, naru = 0, naruT = 9, hazumi = 0, dekita = 0, dekiT = 9, saku = [-1, -1], mezame = 9, kx = 41, te = 9, hikari = 0, ato = 0;
  let hold = false, p0 = null, isogi = false, ok = false, raf = 0, tm = 0, last = 0, yure = 0, kira = [], yukidama = [], hana = [];
  const YUKI = Array.from({ length: 30 }, () => ({ x: R() * S, y: R() * 146, v: 9 + R() * 13, p: R() * 6, r: R() < 0.3 ? 2 : 1 }));
  const GO = (q) => { mode = q; mt = 0; ato = 0; };
  const chiru = (x, y, n, v, C) => { for (let i = 0; i < n; i++) { const a = R() * 6.28, q = v * (0.4 + R() * 0.8); kira.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - 20, t: 0, c: C[i % C.length], r: 1 + (i % 2) }); } };
  const narasu = () => { naru++; naruT = 0; hazumi = 1; env.play('suzu', 0.82 + (naru % 2) * 0.1); chiru(SX, 40, 6, 70, ['#ffdc68', '#fff8c0', '#ffffff']); };
  const suru = () => { if (k === 0) { GO('furu'); } else if (k === 2) utsu(); else { b0 = b; GO('rei'); } };
  const utsu = () => { GO('haku'); te = 0; yure = 0.12; dekita++; dekiT = 0; saku[m] = 0; env.play('kasa', 0.5); chiru(100, 105, 14, 100, ['#ffffff', '#ffdc68', '#ff88a0']); const tx = m ? 148 : 30; for (let i = 0; i < 26; i++) yukidama.push({ x: tx + (R() - 0.5) * 44, y: 32 + R() * 40, v: 10 + R() * 30, t: -R() * 0.15, r: 1 + Math.floor(R() * 3) }); };
  const osu = () => { if (mode === 'matu') suru(); else if (mode !== 'owari') isogi = true; };
  const uke = () => k !== 2 || (mode === 'kata' && ato === 2);
  const matu = () => { GO('matu'); if (isogi) { isogi = false; suru(); } };

  function susumu(dt) {
    T += dt; mt += dt; naruT += dt; dekiT += dt; te += dt; mezame += dt; yure = Math.max(0, yure - dt); hazumi *= Math.exp(-dt * 1.7); for (const i of [0, 1]) if (saku[i] >= 0) saku[i] += dt;
    if (mode === 'matu') { if (hold && p0 && (k === 1 || k === 3)) { b += (p0.v - b) * Math.min(1, dt * 16); if (p0.v >= 1 && b > 0.9) { p0 = null; hold = false; suru(); } } else { b += (0 - b) * Math.min(1, dt * 9); if (m && mt > 1.5) suru(); } }
    else if (mode === 'furu') { oxT = Math.sin(mt * 9.4) * 24; if (Math.floor(mt * 9.4 / Math.PI + 0.5) > ato) { ato++; narasu(); } if (naru >= 3 && mt > 0.9) { oxT = 0; GO('kata'); } }
    else if (mode === 'rei') { b = mt < 0.24 ? mix(b0, 1, ss(mt / 0.24)) : mt < 0.74 ? 1 : 1 - ss((mt - 0.74) / 0.34); if (!ato && mt > 0.2) { ato = 1; dekita++; dekiT = 0; env.play('pico', m ? 0.94 : 0.84); } if (mt > 1.1) { b = 0; m++; if (m < KAI[k]) matu(); else GO('kata'); } }
    else if (mode === 'haku') { if (mt > 0.5) { m++; if (m < 2) matu(); else GO('kata'); } }
    else if (mode === 'kata') {
      if (!ato && mt > (k === 0 ? 0.2 : 0.05)) { ato = 1; if (k === 0) { mezame = 0; env.play('puru', 1.1); for (const x of [56, 144]) { chiru(x, 76, 9, 60, ['#ffffff', '#d4dcf0']); } } if (k === 3) { env.play('kirarin', 1); chiru(100, 120, 24, 120, ['#ffdc68', '#fff8c0', '#ffffff']); } }
      if (ato === 1 && mt > (k === 2 ? 0.7 : 0.45)) { ato = 2; if (k < 3) env.go(); const [ji, s] = d.fuda[k]; env.fuda({ ji, s, x: 50, y: 97.4, d: 2600 }); }
      if (k < 3 && mt > 1.15) { k++; m = 0; matu(); } else if (k === 3 && mt > 3) { env.go(); GO('owari'); }
    }
    if (k === 3 && (mode === 'kata' || mode === 'owari')) hikari = Math.min(1, hikari + dt * 1.3);
    if (mode === 'owari' && mt < 12 && hana.length < 26 && R() < dt * 5) hana.push({ x: 16 + R() * 148, y: 20, v: 14 + R() * 12, p: R() * 6, c: 1 });
    ox += (oxT - ox) * Math.min(1, dt * 14); inuB += (b - inuB) * Math.min(1, dt * 7); komaB += (b - komaB) * Math.min(1, dt * 4.4); kx += ((k === 0 && mode !== 'kata' ? 41 + ox * 0.45 : KOX) - kx) * Math.min(1, dt * (k === 0 && mode !== 'kata' ? 14 : 6));
    for (const p of YUKI) { p.y += p.v * dt; p.x += Math.sin(T + p.p) * 5 * dt; if (p.y > 146) { p.y = 14; p.x = R() * S; } }
    yukidama = yukidama.filter((p) => { p.t += dt; if (p.t > 0) { p.v += 160 * dt; p.y += p.v * dt; } return p.y < 114; }); kira = kira.filter((p) => { p.t += dt; p.vy += 130 * dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.t < 0.75; });
    hana = hana.filter((p) => { p.y += p.v * dt; p.x += Math.sin(T * 2 + p.p) * 10 * dt; return p.y < 146; });
    for (const i of [0, 1]) if (saku[i] > 0.3 && saku[i] - dt <= 0.3) { env.play('kirarin', 1.2 + i * 0.15); for (let j = 0; j < 12; j++) hana.push({ x: (i ? 148 : 30) + (R() - 0.5) * 44, y: 32 + R() * 36, v: 10 + R() * 14, p: R() * 6, c: 1 }); }
  }

  const mo = (sx, sy, w, h, x, y) => g.drawImage(MONO, sx, sy, w, h, Math.round(x), Math.round(y), w, h);
  const kage = (x, y, w) => { g.fillStyle = '#4868a8'; for (let a = -3; a < 4; a++) { const q = Math.round(w * Math.sqrt(1 - (a / 4) ** 2)); for (let i = -q; i < q; i++) if (by(i + 99, a + 9) < 0.55) g.fillRect(Math.round(x) + i, y + a, 1, 1); } };
  const NAWA = ['#d84038', '#ffffff', '#d84038', '#ffdc68'];
  function suzu() {
    const nigiru = k === 0 && mode !== 'kata', hx = Math.round(kx + 7), yr = Math.sin(T * 9) * hazumi * 8, sx = Math.sin(naruT * 22) * Math.max(0, 1 - naruT / 0.6) * 3 + ox * 0.08;
    for (let p = 0; p < 2; p++) for (let y = 48; y < 124; y++) { const u = (y - 48) / (HY - 48), x = Math.round(nigiru ? (u < 1 ? mix(SX + sx, hx, u) : hx - (hx - SX) * Math.min(1, (u - 1) * 1.4) * 0.5 - ox * (u - 1) * 0.5) : SX + sx + yr * (y - 48) / 70), w = y > 114 ? 3 + Math.floor((y - 114) / 4) : 2; if (!p) { g.fillStyle = '#1c0e18'; g.fillRect(x - w - 1, y, w * 2 + 3, y === 123 ? 2 : 1); } else if (y > 112) { g.fillStyle = (x + y) % 3 ? '#d84038' : '#942430'; g.fillRect(x - w, y, w * 2 + 1, 1); if (y < 115) { g.fillStyle = '#ffdc68'; g.fillRect(x - w, y, w * 2 + 1, 1); } } else for (let a = -w; a <= w; a++) { g.fillStyle = NAWA[((Math.floor((y + a) / 4) % 4) + 4) % 4]; g.fillRect(x + a, y, 1, 1); } }
    mo(180, 0, 28, 30, SX - 14 + sx, 21); if (naruT < 0.3) { g.fillStyle = '#fff8c0'; for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const r = 18 + naruT * 26; for (let j = 0; j < 5; j++) g.fillRect(Math.round(SX + sx + q * (r + j)), Math.round(36 + (i - 1) * (8 + j * 1.2)), 2, 1); } }
  }
  function ko() {
    const kiku = mode === 'kata' || mode === 'owari', s = k === 0 && mode !== 'kata' ? 1 : b > 0.7 ? 3 : b > 0.22 ? 2 : k === 2 ? (te < 0.42 || (kiku && mt < 0.8) ? 5 : kiku ? 0 : 4) : k === 3 && kiku ? (mode === 'kata' || T % 2.4 < 1.5 ? 6 : 0) : 0;
    const hop = k === 0 && mode === 'kata' ? Math.abs(Math.sin(mt * 9)) * 4 * Math.max(0, 1 - mt) : k === 3 && kiku ? Math.abs(Math.sin(T * 5)) * (mode === 'kata' ? 4 : 2) : s === 5 && te < 0.12 ? 1 : 0; g.drawImage(HITO, (s % 4) * 72, Math.floor(s / 4) * 78, 72, 78, Math.round(kx), Math.round(KOY - hop), 72, 78);
  }
  function egaku() {
    g.globalAlpha = 1; g.drawImage(NIWA, 0, 0); const kiku = k === 3 && (mode === 'kata' || mode === 'owari'), yx = yure > 0 ? Math.round(Math.sin(T * 90) * yure * 14) : 0;
    if (hikari > 0) { nijimi = nijimi || NIJIMI(); g.globalAlpha = ss(hikari) * (0.7 + 0.12 * Math.sin(T * 2.2)); g.drawImage(nijimi, 0, 0); g.globalAlpha = 1; }
    for (const i of [0, 1]) { const q = saku[i], sk = q > 0.3 ? 1 : 0, f = q >= 0 && q < 0.5 ? Math.round(Math.sin(q * 60) * 2) : 0, h = sk && q < 0.7 ? Math.round(Math.sin((q - 0.3) / 0.4 * Math.PI) * 5) : 0; g.drawImage(MONO, i * 112 + sk * 56, 86, 56, 84, (i ? 122 : 2) + f, 28 - h, 56, 84 + h); }
    for (const i of [0, 1]) { const s = mezame > 8 && k === 0 ? 0 : komaB > 0.5 ? 2 : 1, f = mezame < 0.5 ? Math.round(Math.sin(mezame * 50) * 1.6) : 0, hop = kiku ? Math.abs(Math.sin(T * 5 + 1 + i)) * 3 : 0; kage(i ? 144 : 56, 111, 17); mo(i * 96 + s * 32, 42, 32, 42, (i ? 128 : 40) + f, 70 - hop); }
    for (const p of yukidama) if (p.t > 0) { g.fillStyle = p.r > 2 ? '#ffffff' : '#d4dcf0'; g.fillRect(Math.round(p.x), Math.round(p.y), p.r, p.r); }
    for (const p of YUKI) { g.fillStyle = p.r > 1 ? '#ffffff' : '#b8d0ec'; g.fillRect(Math.round(p.x), Math.round(p.y), p.r, p.r); }
    g.setTransform(1, 0, 0, 1, yx, 0); kage(kx + 36, 136, 22); ko(); mo(168, 190, 72, 28, 64, 130); const iu = kiku ? 3 : k === 2 && te > 0.08 && te < 0.5 ? 2 : inuB > 0.5 ? 1 : k === 0 && (naruT < 0.5 || mode === 'kata') ? 3 : 0, ih = iu === 3 ? Math.abs(Math.sin(T * 7)) * 3 : 0; mo(iu * 44, 0, 44, 40, 123, 109 - ih); g.setTransform(1, 0, 0, 1, 0, 0);
    for (const p of hana) { g.fillStyle = Math.sin(T * 5 + p.p) > 0 ? '#ff88a0' : '#ffd0d8'; g.fillRect(Math.round(p.x), Math.round(p.y), 2 + (Math.sin(T * 5 + p.p) > 0 ? 1 : 0), 2); }
    if (k === 2 && te < 0.16) { g.fillStyle = '#ffffff'; const r = 17 + te * 120; for (let i = 0; i < 40; i++) { const a = i * 0.15708; g.fillRect(Math.round(100 + Math.cos(a) * r), Math.round(107 + Math.sin(a) * r), 2, 2); } }
    const up = kiku ? ss(mode === 'owari' ? 1 : (mt - 2.2) / 0.5) * 44 : 0; if (up < 44) FUDA.forEach((f, i) => { const now = i === dekita && k > 0 && mode === 'matu', hz = i === dekita - 1 && dekiT < 0.35 ? -Math.sin(dekiT / 0.35 * Math.PI) * 4 : now ? Math.abs(Math.sin(T * 4)) * 2 : 0; mo(f * 36 + (i < dekita ? 18 : 0), 176, 18, 22, 70 + i * 17, 20 + hz - up); });
    suzu(); if (k === 0 && mode !== 'kata') g.drawImage(HITO, 75, 28, 9, 11, Math.round(kx) + 3, KOY + 28, 9, 11);
    g.drawImage(WAKU, 0, 0);
    if (hikari > 0) { yuka = yuka || YUKA(); g.globalAlpha = ss(hikari) * (0.6 + 0.12 * Math.sin(T * 2.2)); g.drawImage(yuka, 0, 151); g.globalAlpha = 1; }
    if (mode === 'owari') { const v = ss((mt - 0.2) / 0.9), hop = v < 1 ? Math.abs(Math.sin(mt * 11)) * 3 : 0; mo(194, 42, 46, 48, mix(182, 97, v), 127 - hop); }
    for (const p of kira) { g.fillStyle = p.c; const x = Math.round(p.x), y = Math.round(p.y), r = p.t > 0.45 ? 1 : p.r; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); }
  }
  function owari() { k = 3; m = 0; GO('owari'); mt = 20; T = 0.6; b = inuB = komaB = 0; ox = oxT = 0; hazumi = 0; dekita = 5; saku = [9, 9]; hikari = 1; kx = KOX; kira = []; yukidama = []; hana = []; raf = -1; if (ok) egaku(); }
  function koma(now) {
    raf = 0; const dt = Math.min(0.2, (now - last) / 1000); last = now;
    if (!document.hidden) { for (let r = dt; r > 0.0005; r -= 1 / 30) susumu(Math.min(r, 1 / 30)); egaku(); }
    tm = setTimeout(() => { raf = requestAnimationFrame(koma); }, document.hidden ? 400 : (mode === 'matu' && !hold && mt > 1 && !m) || (mode === 'owari' && mt > 5) ? 70 : 20);
  }
  const okosu = () => { if (ok && !env.reduced && !raf) { clearTimeout(tm); raf = requestAnimationFrame(koma); } };
  Promise.all(IMG.map((e) => yomu(e))).then(() => { ok = true; last = performance.now(); if (raf === -1) owari(); else okosu(); });
  if (!env.reduced) env.stage.addEventListener('pointerdown', () => { if (k === 2 && (mode === 'matu' || mode === 'haku')) osu(); });
  return {
    ready() { okosu(); },
    down(step, x, y) { hold = true; p0 = { x, y, v: 0 }; muki = 0; },
    move(step, x, y) {
      if (!p0) return; p0.v = clamp((y - p0.y) / 20, 0, 1);
      if (k === 0 && mode === 'matu') { const q = clamp((x - SX / 1.8) * 1.8, -26, 26), s = q > 9 ? 1 : q < -9 ? -1 : 0; oxT = q; if (s && s !== muki) { muki = s; narasu(); if (naru >= 4) { oxT = 0; hold = false; p0 = null; GO('kata'); } } }
    },
    up(step, x, y, was) { if (was && p0 && uke()) osu(); hold = false; p0 = null; return was; },
    auto() { if (uke() || (mode === 'matu' && mt > 0.2)) osu(); okosu(); },
    finish: owari,
  };
}
