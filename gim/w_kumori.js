const K = 0.6, S = 648, MASU = 24, TAU = 6.2832, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const wrap = env.layers[d.kumori], img = wrap.querySelector('img'), kb = env.boxes[d.kumori].map((v) => v * 10.8 * K), doR = env.layers[d.doR], dw = env.boxes[d.doR][2] * 10.8, [MX, MY, MW, MH] = d.mado;
  const box = document.createElement('div'), [view, g] = sheet(S, S), [men, m] = sheet(S, S), [ten, t] = sheet(S, S), [fuchi, f] = sheet(S, S); box.className = 'layer full'; view.className = 'nuri'; box.appendChild(view); env.stage.insertBefore(box, env.layers[d.mae]);
  let sd = 11; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (const c of [m, f]) { c.lineCap = c.lineJoin = 'round'; c.setTransform(K, 0, 0, K, 0, 0); } m.fillRect(MX, MY, MW, MH);
  const fuita = new Set(); let ok = false, px = null, nagasa = 0, kawaki = false, shizuku = [], tomari = [], hiku = 0, hikuTo = 0, modoru = 0, raf = 0, last = 0, owari = -1, taiki = 0, oto = 0, kawari = true, hajime = 0;
  img.decode().catch(() => {}).then(() => { ok = true; wrap.style.visibility = 'hidden'; kawari = true; run(); });

  const sen = (c, pts, w) => { c.lineWidth = w; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (pts.length === 1) c.lineTo(pts[0][0] + 0.1, pts[0][1]); c.stroke(); };
  function fuku(a, b, w) {
    f.globalCompositeOperation = 'source-over'; f.strokeStyle = '#fff'; sen(f, [a, b], w + 10);
    m.globalCompositeOperation = 'destination-out'; m.strokeStyle = '#000'; m.globalAlpha = 0.5; sen(m, [a, b], w + 5); m.globalAlpha = 1; sen(m, [a, b], w - 2);
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14)); for (let i = 0; i <= n; i++) for (const q of [-0.3, 0.3]) fuita.add(((a[0] + (b[0] - a[0]) * i / n + q * w) / 1080 * MASU | 0) + ((a[1] + (b[1] - a[1]) * i / n + q * w) / 1080 * MASU | 0) * MASU);
    nagasa += Math.hypot(b[0] - a[0], b[1] - a[1]); kawari = true; run();
  }
  const tareru = (x, y, l) => { if (!kawaki && shizuku.length < 16 && y < MY + MH - 60) shizuku.push({ x, y, y1: Math.min(MY + MH - 20, y + l), w: 5 + R() * 4, v: 0, p: R() * 7, t: performance.now() + R() * 500 }); };
  function kaku(x, y, w) {
    x = clamp(x, MX + 8, MX + MW - 8); y = clamp(y, MY + 8, MY + MH - 12); const a = px ? px.p : [x, y]; fuku(a, [x, y], w);
    px = px || { hiku: [x, y], l: 0 }; px.p = [x, y]; px.l += Math.hypot(x - a[0], y - a[1]); if (y > px.hiku[1]) px.hiku = [x, y];
    if (px.l > 330) { tareru(px.hiku[0], px.hiku[1] + w * 0.4, 60 + R() * 170); px.l = 0; px.hiku = [x, y]; }
    const n = performance.now(); if (n - oto > 300) { oto = n; env.play('kyu', 0.75 + R() * 0.5); }
  }
  const hanasu = (w) => { if (px) { tareru(px.hiku[0], px.hiku[1] + w * 0.4, 90 + R() * 190); env.play('shizuku', 0.8 + R() * 0.3); } px = null; };
  const mieta = () => { const [x, y, r] = d.tako; let n = 0, a = 0; for (let j = 0; j < MASU; j++) for (let i = 0; i < MASU; i++) if (Math.hypot((i + 0.5) * 45 - x, (j + 0.5) * 45 - y) < r) { a++; if (fuita.has(j * MASU + i)) n++; } return n / a; };

  function draw(now) {
    raf = 0; if (!ok) return; if (now - last < 31) { run(); return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now; let ugoku = false;
    for (const s of shizuku) { ugoku = true; if (now < s.t) continue; s.v += ((Math.sin(now / 190 + s.p) > -0.25 ? 250 : 14) - s.v) * Math.min(1, dt * 7); const y = Math.min(s.y1, s.y + s.v * dt), x = s.x + Math.sin(y / 23 + s.p) * 0.5; m.globalCompositeOperation = 'destination-out'; m.globalAlpha = 1; m.strokeStyle = '#000'; sen(m, [[s.x, s.y - 2], [x, y]], s.w); s.x = x; s.y = y; kawari = true; }
    const nokori = []; for (const s of shizuku) { if (s.y < s.y1 - 0.5) nokori.push(s); else tomari.push(s); } if (modoru > 0) tomari = []; shizuku = nokori;
    if (modoru > 0) { modoru -= dt; m.globalCompositeOperation = 'source-over'; m.globalAlpha = 0.14; m.fillRect(MX, MY, MW, MH); m.globalAlpha = 1; f.globalCompositeOperation = 'destination-out'; f.globalAlpha = 0.14; f.fillStyle = '#000'; f.fillRect(0, 0, 1080, 1080); f.globalAlpha = 1; kawari = ugoku = true; }
    if (Math.abs(hikuTo - hiku) > 0.4) { hiku += (hikuTo - hiku) * (1 - Math.exp(-dt * 6.5)); ugoku = kawari = true; } else hiku = hikuTo;
    if (kawari) {
      kawari = false; doR.style.translate = (-hiku / dw * 100).toFixed(2) + '% 0';
      const c = Math.round(d.saku * K), q = Math.round(hiku * K); g.clearRect(0, 0, S, S); g.save(); g.beginPath(); g.rect(MX * K, 0, S, S); g.clip();
      for (const [x0, w, dx] of [[0, c, 0], [c, S - c, -q]]) {
        t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, S, S); t.drawImage(men, x0, 0, w, S, x0 + dx, 0, w, S); t.globalCompositeOperation = 'source-in'; t.drawImage(img, kb[0], kb[1], kb[2], kb[3]);
        t.globalCompositeOperation = 'source-atop'; t.globalAlpha = 0.5; t.drawImage(fuchi, x0, 0, w, S, x0 + dx, 0, w, S); t.globalAlpha = 1; g.drawImage(ten, 0, 0);
      }
      g.restore();
      g.save(); g.scale(K, K); for (const s of shizuku.concat(tomari)) if (now > s.t) { g.save(); if (s.x > d.saku) g.translate(-hiku, 0); tsubu(g, s); g.restore(); } g.restore();
    }
    if (ugoku) run();
  }
  function tsubu(c, s) { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const r = s.w * 0.95; c.fillStyle = 'rgba(38,86,140,.62)'; c.beginPath(); c.ellipse(s.x, s.y, r, r * 1.35, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(214,236,252,.85)'; c.beginPath(); c.ellipse(s.x, s.y + r * 0.5, r * 0.66, r * 0.6, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(s.x - r * 0.35, s.y - r * 0.5, r * 0.26, 0, TAU); c.fill(); }
  function run() { if (!raf) raf = requestAnimationFrame(draw); }
  const susumu = (step, ms) => { if (owari >= step) return; owari = step; clearTimeout(taiki); setTimeout(() => env.go(), ms); };
  function akeru(ms) { if (owari >= 2) return; hikuTo = d.akeru; modoru = 1.1; env.play('kasha', 0.6); env.play('kaze', 1); run(); susumu(2, ms); }

  const wa = (x, y, r, a0, a1, n, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * r, y + Math.sin(a) * ry]; });
  const HITSUJI = [Array.from({ length: 67 }, (_, i) => { const a = -1.57 + i / 66 * TAU, r = 128 + 20 * Math.abs(Math.sin(a * 5)); return [300 + Math.cos(a) * r, 430 + Math.sin(a) * r * 0.92]; }), [[160, 392], [136, 404], [118, 424], [110, 448]], [[440, 392], [464, 404], [482, 424], [490, 448]], wa(240, 436, 24, 3.3, 6.12, 8), wa(360, 436, 24, 3.3, 6.12, 8), wa(300, 474, 30, 0.3, 2.84, 8, 24)];
  function tehon(list, w, ms, e) {
    kawaki = !!e; const all = list.reduce((a, l) => a + l.length, 0); let i = 0, j = 0, n = 0; const t0 = performance.now(), fr = (now) => {
      const to = Math.min(all, Math.ceil((now - t0) / ms * all)); while (n < to) { kaku(list[i][j][0], list[i][j][1], w); n++; if (++j >= list[i].length) { hanasu(w); j = 0; i++; } } if (n < all) requestAnimationFrame(fr); else if (e) { kawaki = false; tareru(196, 522, 120); tareru(392, 528, 70); } }; requestAnimationFrame(fr);
  }
  return {
    down(step, x, y) { clearTimeout(taiki); hajime = x * 10.8; if (step < 2 && owari < step) kaku(x * 10.8, y * 10.8, 50); },
    move(step, x, y) {
      if (owari >= step) return; if (step === 2) { hikuTo = clamp(Math.abs(hajime - x * 10.8), 0, d.akeru); run(); return; }
      kaku(x * 10.8, y * 10.8, 50); if (step === 0 && fuita.size > MASU * MASU * 0.4) susumu(0, 500); if (step === 1 && mieta() > 0.5) susumu(1, 250);
    },
    up(step, x, y, was) {
      if (step < 2) hanasu(50); if (!was) return false; if (owari >= step) return true;
      if (step === 2) { if (hikuTo > 90) akeru(500); else { hikuTo = 0; run(); } } else if (step === 0) { if (nagasa > 380) taiki = setTimeout(() => susumu(0, 0), 1300); } else if (mieta() > 0.16) susumu(1, 350); else taiki = setTimeout(() => susumu(1, 0), 4200);
      return true;
    },
    auto(step) {
      clearTimeout(taiki); if (owari >= step) return;
      if (step === 0) { if (nagasa < 200) { nagasa = 999; tehon(HITSUJI, 30, 1900, true); susumu(0, 2700); } else susumu(0, 300); }
      else if (step === 1) { const [x, y] = d.tako; tehon([Array.from({ length: 40 }, (_, i) => [x + Math.sin(i * 0.75) * 120, y - 130 + i * 7.6])], 62, 1000); susumu(1, 1300); }
      else akeru(650);
    },
    finish() { cancelAnimationFrame(raf); owari = 2; hiku = hikuTo = d.akeru; shizuku = []; kawari = true; last = 0; draw(performance.now()); },
  };
}
