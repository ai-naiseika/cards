const S = 180, BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;
const UX = 90, UY = 118, CX = 32, CY = 9;
const HAYASA = [1.2, 0.82], JIDOU = [0.5, 0.36];

const yomu = (im, n = 3) => im.decode().catch(() => { if (n && !im.naturalWidth) return new Promise((r) => { setTimeout(r, 600); }).then(() => { im.src = im.getAttribute('src'); return yomu(im, n - 1); }); });
const mamoru = (q) => { const f = q.drawImage.bind(q); q.drawImage = (im, ...a) => { if (im.naturalWidth !== 0) f(im, ...a); }; return q; };

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const c = sheet(S, S), g = mamoru(c.getContext('2d')), box = document.createElement('div'); g.imageSmoothingEnabled = false;
  c.className = 'nuri'; c.style.imageRendering = 'pixelated'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[d.mae] || null);
  const IMG = ['butai', 'hito', 'mono'].map((n) => env.layers[n].querySelector('img')), [BUTAI, HITO, MONO] = IMG;
  let sd = 11; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const paint = (w, h, f) => { const q = sheet(w, h), z = q.getContext('2d'), m = z.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const e = f(x, y); if (e) { m.data[i] = e[0]; m.data[i + 1] = e[1]; m.data[i + 2] = e[2]; m.data[i + 3] = 255; } } z.putImageData(m, 0, 0); return q; };
  const IRO = [[[12, 10, 16], [28, 24, 32], [52, 48, 60]], [[124, 44, 16], [184, 76, 24], [224, 112, 40], [248, 156, 76]], [[12, 52, 36], [24, 84, 56], [40, 124, 80], [80, 168, 112]]];
  const MAKU = () => paint(S, 121, (x, y) => { const q = IRO[Math.floor(x / 20) % 3], f = (x % 10) / 10, v = 0.88 - Math.abs(f - 0.36) * 1.25 - (y > 112 ? 0.2 : 0) + 0.08 * Math.sin(y * 0.06 + x * 0.1); return y > 118 && (x % 10) > 6 ? null : q[clamp(Math.floor((v + (by(x, y) - 0.5) * 0.2) * q.length), 0, q.length - 1)]; });
  const HI = () => paint(S, 172, (x, y) => { if (y < 9) return null; const r = y < 121 ? Math.hypot(x - 90, y - 88) / 62 : Math.hypot((x - 90) / 74, (y - 146) / 24) * 1.02, e = by(x, y); if (r > 0.94 + e * 0.1) return null; return y < 121 ? (r + e * 0.16 < 0.5 ? [244, 188, 136] : r + e * 0.16 < 0.78 ? [212, 144, 124] : [168, 100, 112]) : e < 0.95 - r * 0.6 && [255, 228, 160]; });
  let maku = null, hi = null;

  let mode = 'matu', mt = 0, T = 0, k = 0, n = 0, dan = 0, rt = 0, kt = 9, pittari = 0, han = -1, hanT = 9, yure = 0, haneru = 9, u = 0, uMe = 0, x0 = 0, sawari = false, isogi = false, ato = 0, naka = false, ok = false, raf = 0, tm = 0, last = 0;
  let hoshi = [], yuge = [], tobu = [], hana = [], kin = [];
  const go2 = (m) => { mode = m; mt = 0; ato = 0; };
  const chiru = (x, y, m, v, C) => { for (let i = 0; i < m; i++) { const a = R() * 6.28, q = v * (0.4 + R() * 0.8); hoshi.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q * 0.7 - 34, t: 0, c: C[i % C.length], r: 1 + (i % 2) }); } };
  const moku = (x, y, m, v) => { for (let i = 0; i < m; i++) { const a = i / m * 6.28; yuge.push({ x: x + Math.cos(a) * 8, y: y + Math.sin(a) * 4, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.5 - 10, t: 0, r: 4 + R() * 3 }); } };
  const tsuku = (h) => {
    kt = 0; rt = 0; n++; han = h; hanT = 0; kin.push(h === 0); yure = h === 0 ? 0.22 : 0.12; env.play('taiko', h === 2 ? 1.35 : 1); env.play('puru', 0.8 + n * 0.04);
    if (h === 0) { pittari++; env.play('coin8', 0.9 + pittari * 0.08); chiru(UX, 106, 16, 92, ['#fff4b0', '#ffd860', '#ffffff', '#ff9cac']); } else if (h === 2) haneru = 0; else chiru(UX, 106, 7, 60, ['#ffffff', '#ffd4d8']);
    moku(UX, 110, 7, 34); dan++; if (dan === 3) go2('yosi');
  };
  const hantei = (e) => (Math.abs(e) < 0.18 ? 0 : Math.abs(e) < 0.45 ? 1 : 2);
  const osu = () => {
    if (mode === 'matu') { dan = 0; const h = hantei(rt > 1.5 ? 0 : 1.2 - rt); go2('tsuku'); tsuku(h === 2 ? 1 : h); }
    else if (mode === 'tsuku') { if (rt > 0.26) tsuku(hantei(HAYASA[k] - rt)); }
    else if (mode === 'tsukami') { go2('nobiru'); env.play('puru', 0.6); }
    else if (mode === 'narabu') { go2('maku'); env.play('hyoshigi', 1); }
    else isogi = true;
  };
  const tsugi = (m) => { go2(m); if (isogi) { isogi = false; osu(); } };
  const huru = (m) => { for (let i = 0; i < m; i++) hana.push({ x: R() * S, y: -8 - R() * 130, v: 15 + R() * 17, p: R() * 6, c: i % 5 }); };
  const ochiru = (t, i) => (mt - i * 0.42 - 0.1) / 0.3 + t;

  function susumu(dt) {
    T += dt; mt += dt; kt += dt; hanT += dt; haneru += dt; yure = Math.max(0, yure - dt);
    if (mode === 'matu') { rt += dt; if (rt > 1.75) rt = 0; }
    else if (mode === 'tsuku') { const a = rt; rt += dt; if (a < HAYASA[k] / 2 && rt >= HAYASA[k] / 2) env.play('pico', 0.7); if (rt > HAYASA[k] + JIDOU[k]) tsuku(3); }
    else if (mode === 'yosi') {
      if (k === 1 && !ato && mt > 0.55) { ato = 1; han = 4; hanT = 0; haneru = 0; env.play('kirarin', 1); chiru(UX, 100, 20, 96, ['#fff4b0', '#ffd860', '#ffffff']); }
      if (ato < 2 && mt > (k ? 1.25 : 0.75)) { ato = 2; env.go(); const [ji, s] = d.fuda[k]; env.fuda({ ji: k || !pittari ? ji : 'ぴったり ' + pittari + '回！', s, x: 50, y: 97.4, d: 2600 }); }
      if (mt > (k ? 2.1 : 1.5)) { k++; rt = 0; tsugi(k < 2 ? 'matu' : 'tsukami'); }
    } else if (mode === 'tsukami') { uMe = sawari ? uMe : 0.05 + 0.05 * Math.sin(T * 3); u += (uMe - u) * Math.min(1, dt * 12); if (u > 0.96) chigiru(); }
    else if (mode === 'nobiru') { u += dt * (0.5 + u * 1.4); if (u >= 1) chigiru(); }
    else if (mode === 'katachi') {
      if (!ato && mt > 0.2) { ato = 1; env.play('kirarin', 1.1); moku(24, 70, 10, 44); moku(156, 70, 10, 44); chiru(24, 66, 10, 70, ['#ffffff', '#ff9cac']); chiru(156, 66, 10, 70, ['#ffffff', '#78a8ec']); }
      if (ato === 1 && mt > 0.95) { ato = 2; yure = 0.14; env.go(); env.play('taiko', 1.2); d.chizu.forEach(([x, y, s], i) => tobu.push({ x0: s ? 156 : 24, y0: 62, x1: CX + x, y1: CY + y, s, t: -0.25 - i * 0.16 })); }
      if (ato === 2 && mt > 1.5) { ato = 3; const [ji, s] = d.fuda[2]; env.fuda({ ji, s, x: 50, y: 97.4, d: 12000 }); }
      if (mt > 3.4) tsugi('narabu');
    } else if (mode === 'maku') { if (!naka && mt > 0.6) { naka = true; tobu = []; hi = hi || HI(); env.play('hyoshigi', 1.25); } if (mt > 1.25) go2('kasane'); }
    else if (mode === 'kasane') {
      for (let i = 0; i < 3; i++) if (ato === i && ochiru(0, i) >= 1) { ato++; yure = 0.16; env.play('taiko', [0.8, 1, 1.3][i]); moku(UX, [124, 106, 90][i], 8, 46 - i * 10); if (i === 2) { chiru(UX, 80, 22, 100, ['#fff4b0', '#ffd860', '#ffffff', '#ff9cac']); huru(26); env.go(); } }
      if (mt > 2) go2('owari');
    } else if (mode === 'owari' && mt < 12 && hana.length < 30 && R() < dt * 4) huru(1);
    for (const p of tobu) { const a = p.t; p.t += dt; if (a < 0.5 && p.t >= 0.5) { env.play('pico', p.s ? 1.1 : 0.85); chiru(p.x1, p.y1, 3, 30, ['#ffffff', '#ffd860']); } }
    hoshi = hoshi.filter((p) => { p.t += dt; p.vy += 150 * dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.t < 0.75; }); yuge = yuge.filter((p) => { p.t += dt; p.x += p.vx * dt * (1 - p.t); p.y += p.vy * dt; return p.t < 0.7; });
    hana = hana.filter((p) => { p.y += p.v * dt; p.x += Math.sin(T * 2 + p.p) * 9 * dt; return p.y < 184; });
  }
  function chigiru() { u = 1; go2('katachi'); env.play('hit8', 1.2); yure = 0.2; chiru(UX, 116, 8, 60, ['#ffffff', '#ece8f4']); }

  const maru = (x, y, r, col) => { g.fillStyle = col; for (let b = -Math.ceil(r); b <= r; b++) { const w = Math.sqrt(Math.max(0, r * r - b * b)); if (w > 0.4) g.fillRect(Math.round(x - w), Math.round(y + b), Math.round(w * 2), 1); } };
  const kage = (x, y, w) => { g.fillStyle = '#5c2c14'; for (let b = -3; b < 4; b++) { const q = Math.round(w * Math.sqrt(1 - (b / 4) ** 2)); for (let a = -q; a < q; a++) if (by(a + 99, b + 9) < 0.6) g.fillRect(Math.round(x) + a, Math.round(y) + b, 1, 1); } };
  const mo = (sx, sy, w, h, x, y) => g.drawImage(MONO, sx, sy, w, h, Math.round(x), Math.round(y), w, h);
  const nishi = (s, x, y) => { kage(x + 26, y + 84, 15); g.drawImage(HITO, s * 64, 0, 64, 90, Math.round(x), Math.round(y), 64, 90); };
  const higashi = (s, x, y) => { kage(x + 66 - (s === 1 ? 8 : 0), y + 84, 15); g.drawImage(HITO, s < 3 ? s * 96 : 192, s < 3 ? 90 : 0, 96, 90, Math.round(x), Math.round(y), 96, 90); };
  const wa = (rx, ry, col, f) => { for (const [e, dy] of [['#1c0c1c', 1], [col, 0]]) { g.fillStyle = e; const m = Math.round(rx * 3.2); for (let i = 0; i < m; i++) { const a = i / m * 6.2832; g.fillRect(Math.round(UX + Math.cos(a) * rx) - (f >> 1), Math.round(UY - 2 + Math.sin(a) * ry) + dy, f, 2); } } };
  const mochi = () => {
    const s = n < 2 ? 0 : n < 5 ? 1 : 2, q = kt < 0.4 ? Math.sin(Math.min(1, kt / 0.4) * Math.PI) * (kt < 0.12 ? 1 : 0.8) : 0, o = 0.84 + Math.min(n, 6) * 0.03, w = Math.round(44 * (o + q * 0.16)), h = Math.round(22 * (o - q * 0.4)), y = haneru < 0.6 ? Math.sin(haneru / 0.6 * Math.PI) * 30 : 0;
    g.drawImage(MONO, 60 + s * 46, 0, 44, 20, Math.round(UX - w / 2), Math.round(UY + 5 - h - y), w, h);
  };
  const obi = (a, b, uu, ue) => {
    for (let x = Math.round(a); x <= b; x++) { const t = (x - a) / (b - a), e = Math.abs(t * 2 - 1), h0 = 17 * Math.sqrt(Math.max(0.12, 1 - e * e)), h1 = 4 + 9 * e ** 2.2, h = Math.max(2, Math.round(mix(h0, h1, ss(uu * 1.25)))), yc = mix(UY + 4 - h / 2, 118 - ue + Math.sin(t * Math.PI) * (3 + Math.sin(T * 22) * 1.4), ss(uu * 1.6)), y = Math.round(yc - h / 2); g.fillStyle = '#241018'; g.fillRect(x, y - 1, 1, h + 2); g.fillStyle = '#ffffff'; g.fillRect(x, y, 1, h); if (h > 4) { g.fillStyle = '#d0c8dc'; g.fillRect(x, y + h - 2, 1, 2); } }
  };
  const hata = (v) => { const h = Math.round(96 * v); if (h > 1) g.drawImage(MONO, 112, 98 + 96 - h, 116, h, CX, CY, 116, h); };
  function egaku() {
    const yx = yure > 0 ? Math.round(Math.sin(T * 90) * yure * 10) : 0, yy = yure > 0 ? Math.round(Math.cos(T * 70) * yure * 8) : 0;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(BUTAI, 0, 0); const uki = (p) => -Math.round(Math.abs(Math.sin(T * 3.2 + p)) * 1.6);
    if (!naka) {
      g.setTransform(1, 0, 0, 1, yx, yy);
      const ka = mode === 'katachi', chi = ka || mode === 'narabu' || mode === 'maku', hiku = mode === 'tsukami' || mode === 'nobiru' || (ka && mt < 0.2);
      if (chi) hata(ka ? ss((mt - 0.5) / 0.45) : 1);
      for (const p of tobu) if (p.t > 0) { const v = clamp(p.t / 0.5, 0, 1), b = p.t > 0.5 ? Math.abs(Math.sin(Math.min(1, (p.t - 0.5) / 0.35) * Math.PI)) * 4 : 0; mo(p.s ? 149 : 136, 22, 11, 10, mix(p.x0, p.x1, v) - 5, mix(p.y0, p.y1, v) - Math.sin(v * Math.PI) * 18 - b - 5); }
      kage(UX, 151, 30); if (hiku || chi) { const e = hiku ? ss(u) : 1, ue = hiku ? Math.round(ss(u * 2.2) * 12) : Math.round((1 - ss((mt - 0.2) / 0.3)) * (ka ? 12 : 0)), lx = mix(22, -4, e), rx = mix(70, 92, e), fu = u > 0.3 && hiku ? Math.round(Math.sin(T * 40) * u) : 0;
        mo(0, 0, 56, 40, UX - 28, UY - 6);
        if (hiku) { nishi(0, lx + fu, 64 - ue); higashi(3, rx - fu, 64 - ue); if (ka) { const z = 1 - mt / 0.2; obi(lx + 49, lx + 60 + z * 26, 1, ue); obi(rx + 32 - z * 26, rx + 43, 1, ue); } else if (u < 0.12) mochi(); else obi(lx + 49, rx + 43, u, ue); }
        else { const a = mode === 'narabu' ? uki(0) : -Math.round(Math.abs(Math.sin(mt * 6)) * 5), b = mode === 'narabu' ? uki(1.5) : -Math.round(Math.abs(Math.cos(mt * 6)) * 5); nishi(2, lx, 64 - ue + a); higashi(2, rx, 64 - ue + b); mo(60, 22, 36, 26, lx + 8, 46 - ue + a); mo(98, 22, 36, 26, rx + 49, 51 - ue + b); }
      } else {
        const B = mode === 'tsuku' ? HAYASA[k] : 1.2, v = rt / B, te = mode === 'yosi' ? (k && mt > 0.55 ? 2 : 1) : v > 0.28 && v < 0.74 ? 0 : 1, ki = mode === 'yosi' && k && mt > 0.55 ? 2 : kt < 0.24 ? 1 : 0, hop = mode === 'yosi' && mt > 0.5 ? Math.abs(Math.sin(mt * 7)) * 6 : 0;
        mo(0, 0, 56, 40, UX - 28, UY - 6); if (mode !== 'yosi') wa(31, 12, '#b06870', 2); mochi();
        nishi(te, 20, 64 + (te ? uki(0) : 0) - hop - (haneru < 0.4 && han === 2 ? Math.sin(haneru / 0.4 * Math.PI) * 10 : 0)); higashi(ki, 72, 64 + (ki ? 0 : uki(1)) - hop);
        if (mode !== 'yosi') { const z = clamp(1 - v, 0, 1), chika = Math.abs(v - 1) * B < 0.18; wa(31 + z * 54, 12 + z * 34, chika ? '#ffd860' : '#ffffff', chika ? 3 : 2); }
        for (let i = 0; i < 6; i++) { const x = 55 + i * 12 + (i > 2 ? 4 : 0), b = i === n - 1 && kt < 0.3 ? -Math.round(Math.sin(kt / 0.3 * Math.PI) * 4) : 0; if (i < n) mo(kin[i] ? 186 : 136, 22, 11, kin[i] ? 11 : 10, x - 5, 14 + b); else { maru(x + 0.5, 19, 4, '#7c3c5c'); maru(x + 0.5, 19, 2.6, '#401c38'); } }
        if (kt < 0.3) for (let i = 0; i < 6; i++) maru(UX + (i - 2.5) * (8 + kt * 46), UY - 16 - Math.sin(kt / 0.3 * Math.PI) * (12 + (i % 2) * 9), i % 2 ? 2 : 1.6, '#ffffff');
      }
      for (const p of yuge) maru(p.x, p.y, p.r * (1 - p.t / 0.7), p.t < 0.25 ? '#ffffff' : p.t < 0.48 ? '#f0d8e0' : '#b88898');
      if (hanT < 0.85 && han >= 0 && !hiku && !chi) { const e = Math.min(1, hanT / 0.1); mo(0, 84 + han * 22, 110, 22, 35, 48 - e * 8 - (hanT > 0.6 ? (hanT - 0.6) * 30 : 0)); }
    } else {
      if (hi && (mode === 'kasane' || mode === 'owari') && (mode === 'owari' || ato > 2)) { g.globalAlpha = 0.78 + 0.1 * Math.sin(T * 2); g.drawImage(hi, 0, 0); g.globalAlpha = 1; } g.setTransform(1, 0, 0, 1, yx, yy);
      const oki = mode === 'owari' || ato > 2, a = oki ? -Math.round(Math.abs(Math.sin(T * 4)) * 4) : uki(0), b = oki ? -Math.round(Math.abs(Math.cos(T * 4)) * 4) : uki(1);
      nishi(oki ? 2 : 1, -2, 56 + a); higashi(2, 90, 56 + b); kage(UX, 153, 36); mo(144, 46, 76, 28, 52, 126);
      [[0, 50, 64, 28, 58, 102], [66, 50, 48, 22, 66, 87], [116, 50, 26, 24, 77, 69]].forEach(([sx, sy, w, h, x, y], i) => { const v = mode === 'owari' ? 9 : mode === 'kasane' ? ochiru(0, i) : -1; if (v < 0) return; const q = v > 1 && v < 2.4 ? Math.sin((v - 1) / 1.4 * Math.PI) * 0.2 : 0, hh = Math.round(h * (1 - q)), ww = Math.round(w * (1 + q * 0.5)); g.drawImage(MONO, sx, sy, w, h, Math.round(x - (ww - w) / 2), Math.round(y + h - hh - (v < 1 ? (1 - v * v) * 130 : 0)), ww, hh); });
      for (const p of yuge) maru(p.x, p.y, p.r * (1 - p.t / 0.7), p.t < 0.3 ? '#ffffff' : '#f0d8e0');
    }
    for (const p of hoshi) { g.fillStyle = p.c; const x = Math.round(p.x), y = Math.round(p.y), r = p.t > 0.45 ? 1 : p.r; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); }
    for (const p of hana) { if (p.c < 2) { g.fillStyle = p.c ? '#ff9cac' : '#ffffff'; g.fillRect(Math.round(p.x), Math.round(p.y), 2 + (Math.sin(T * 5 + p.p) > 0 ? 1 : 0), 2); } else mo(162 + (p.c - 2) * 12, 22, 11, 11, p.x - 5, p.y - 5); }
    if (mode === 'maku' && maku) { g.setTransform(1, 0, 0, 1, 0, 0); const x = mt < 0.5 ? Math.round((1 - ss(mt / 0.5)) * S) : mt > 0.72 ? -Math.round(ss((mt - 0.72) / 0.5) * S) : 0; g.drawImage(maku, x, 6); }
  }
  function owari() { naka = true; k = 2; go2('owari'); mt = 20; T = 1; kt = 9; yure = 0; hoshi = []; yuge = []; tobu = []; hana = []; hi = hi || HI(); raf = -1; if (ok) egaku(); }
  function koma(now) {
    raf = 0; const dt = Math.min(0.2, (now - last) / 1000); last = now;
    if (!document.hidden) { if (!maku && T > 0.3) maku = MAKU(); for (let r = dt; r > 0.0005; r -= 1 / 30) susumu(Math.min(r, 1 / 30)); egaku(); }
    tm = setTimeout(() => { raf = requestAnimationFrame(koma); }, document.hidden ? 400 : mode === 'matu' ? 40 : ((mode === 'tsukami' && !sawari) || mode === 'narabu' || (mode === 'owari' && mt > 5)) ? 74 : 20);
  }
  const okosu = () => { if (ok && !env.reduced && !raf) { clearTimeout(tm); raf = requestAnimationFrame(koma); } };
  Promise.all(IMG.map((e) => yomu(e))).then(() => { ok = true; last = performance.now(); if (raf === -1) owari(); else okosu(); });
  let sugu = 0;
  if (!env.reduced) env.stage.addEventListener('pointerdown', () => { if (mode === 'tsuku' && performance.now() - sugu > 60) osu(); });
  return {
    ready() { okosu(); },
    down(step, x) { if (mode === 'matu') { sugu = performance.now(); osu(); } else { sawari = true; x0 = x; uMe = u; } },
    move(step, x) { if (sawari) uMe = clamp(Math.abs(x - x0) / 30, 0, 1); },
    up(step, x, y, was) { if (was && sawari && mode !== 'tsuku') osu(); sawari = false; return was; },
    auto() { if (mode !== 'tsuku') osu(); okosu(); },
    finish: owari,
  };
}
