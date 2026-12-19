const S = 756, GR = 16, NEED = 0.58, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2;

export function create(env) {
  const { e, kumo, washi, baren, saki } = env.d, B = env.layers[baren], W = env.layers[washi], bb = env.boxes[baren], img = (n) => env.layers[n].querySelector('img');
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const kami = () => { const [c, g] = sheet(S, S), b = document.createElement('div'); b.className = 'layer full'; c.className = 'nuri'; b.appendChild(c); env.stage.insertBefore(b, B); return { c, g, b }; };
  const iro = kami(), sen = kami();
  let sd = 11, ok = false, cells = new Uint8Array(GR * GR), hit = 0, done = false, snd = 0, go1 = 0, ran = 0; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  const [ato, ag] = sheet(150, 150); ag.translate(75, 75); ag.fillStyle = 'rgba(0,0,0,.42)'; ag.beginPath(); ag.arc(0, 0, 70, 0, TAU); ag.fill(); ag.strokeStyle = 'rgba(0,0,0,.6)'; ag.lineWidth = 4; for (let r = 8; r < 70; r += 9) { ag.beginPath(); ag.arc(r * 0.06, 0, r, 0, TAU); ag.stroke(); }
  function osu(K, x, y, r) { K.g.globalCompositeOperation = 'destination-out'; K.g.save(); K.g.translate(x * S / 100, y * S / 100); K.g.rotate(R() * TAU); const q = r * S / 100; K.g.drawImage(ato, -q, -q, q * 2, q * 2); K.g.restore(); }
  function suru(K, x0, y0, x1, y1) {
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 2.6));
    for (let i = 1; i <= n; i++) osu(K, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 12);
    for (let j = 0; j < GR; j++) for (let i = 0; i < GR; i++) if (!cells[j * GR + i] && Math.hypot((i + 0.5) * 100 / GR - x1, (j + 0.5) * 100 / GR - y1) < 11) { cells[j * GR + i] = 1; hit++; }
    const now = performance.now(); if (now - snd > 240) { snd = now; env.play('baren', 0.9 + R() * 0.25); }
  }
  const oku = (x, y) => { const t = performance.now() / 70; B.style.translate = ((x + Math.cos(t) * 1.4 - bb[0] - bb[2] / 2) / bb[2] * 100) + '% ' + ((y + Math.sin(t) * 1.4 - bb[1] - bb[3] / 2) / bb[3] * 100) + '%'; };
  const shimau = (K) => { K.b.style.transition = 'opacity .7s'; K.b.style.opacity = '0'; setTimeout(() => { K.b.hidden = true; K.b.style.display = 'none'; }, 760); };
  const owari = (step) => { if (done) return; done = true; env.play('hangi', step ? 1 : 1.2); shimau(step ? iro : sen); setTimeout(() => { cells = new Uint8Array(GR * GR); hit = 0; done = false; env.go(); }, 560); };
  const kamiNo = (step) => (step ? iro : sen);

  const all = [...e, washi].map(img);
  Promise.all(all.map((i) => i.decode().catch(() => {}))).then(() => {
    const [c, g] = sheet(S, S), w = img(washi); g.fillStyle = '#fff'; g.fillRect(0, 0, S, S);
    for (const n of e) { const b = env.boxes[n] || [0, 0, 100, 100]; g.drawImage(img(n), b[0] * S / 100, b[1] * S / 100, b[2] * S / 100, b[3] * S / 100); }
    try { const D = g.getImageData(0, 0, S, S), p = D.data; for (let i = 0; i < p.length; i += 4) { const m = Math.max(p[i], p[i + 1], p[i + 2]); p[i] = 38; p[i + 1] = 34; p[i + 2] = 48; p[i + 3] = clamp((112 - m) * 5, 0, 255); } g.putImageData(D, 0, 0); } catch (er) { g.clearRect(0, 0, S, S); }
    iro.g.drawImage(w, 0, 0, S, S); iro.g.drawImage(c, 0, 0); sen.g.drawImage(w, 0, 0, S, S);
    for (const [x, y, r] of saki) for (let k = 0; k < 3; k++) osu(sen, x, y, r);
    W.style.visibility = 'hidden'; ok = true; if (env.reduced || ran) api.finish();
  });

  const KM = kumo.map((n) => { const b = env.boxes[n], w = Math.round(b[2] * 5), h = Math.round(b[3] * 5), [c, g] = sheet(w, h), [m, mg] = sheet(w, h); c.className = 'nuri'; return { n, b, w, h, c, g, m, mg, t: null }; });
  let TSUBU = null, lx = 20, ly = 60, tx = 20, ty = 60, raf = 0, last = 0, hikaru = false, rest = 0, dist = 0, tilt = null;
  function junbi() {
    TSUBU = [0, 1, 2].map(() => { const [c, g] = sheet(540, 400); g.fillStyle = '#fff'; for (let i = 0; i < 1500; i++) { const q = 1 + R() * R() * 2.6; g.globalAlpha = 0.5 + R() * 0.5; g.fillRect(R() * 540, R() * 400, q, q * (0.6 + R() * 0.6)); } return c; });
    for (const K of KM) {
      K.mg.drawImage(img(K.n), 0, 0, K.w, K.h);
      try { const D = K.mg.getImageData(0, 0, K.w, K.h), p = D.data; for (let i = 0; i < p.length; i += 4) { p[i + 3] = p[i + 3] * clamp((p[i] * 0.5 + p[i + 1] * 0.5 - 105) / 70, 0, 1); p[i] = p[i + 1] = p[i + 2] = 255; } K.mg.putImageData(D, 0, 0); } catch (er) { /* 画素を読めない時は、雲ぜんたいが光る */ }
      const A = K.mg.getImageData(0, 0, K.w, K.h).data; K.hoshi = []; for (let i = 0; i < 4000 && K.hoshi.length < 46; i++) { const x = R() * K.w | 0, y = R() * K.h | 0; if (A[(y * K.w + x) * 4 + 3] > 200) K.hoshi.push([x, y, 5 + R() * R() * 15, R() * TAU]); }
      env.layers[K.n].querySelector('img').parentElement.appendChild(K.c);
    }
  }
  function hikari() {
    for (const K of KM) {
      const { g, w, h } = K, x = (lx - K.b[0]) / K.b[2] * w, y = (ly - K.b[1]) / K.b[3] * h, q = 5, kx = 0.94, ky = 0.34;
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h);
      const obi = (r, st) => { const G = g.createLinearGradient(x - kx * r * q, y - ky * r * q, x + kx * r * q, y + ky * r * q); for (const [o, c] of st) G.addColorStop(o, c); return G; };
      g.fillStyle = obi(46, [[0, 'rgba(255,255,255,0)'], [0.2, 'rgba(176,226,255,.5)'], [0.34, 'rgba(255,196,226,.72)'], [0.46, 'rgba(255,255,255,.96)'], [0.54, 'rgba(255,255,255,.96)'], [0.66, 'rgba(255,236,170,.72)'], [0.8, 'rgba(190,240,214,.5)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(0, 0, w, h);
      const ph = lx * 0.16 + ly * 0.11; TSUBU.forEach((t, k) => { g.globalAlpha = 0.16 + 0.84 * Math.pow(Math.max(0, Math.cos(ph + k * 2.1)), 3); g.drawImage(t, 0, 0); });
      g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.fillStyle = obi(72, [[0, 'rgba(0,0,0,.12)'], [0.3, 'rgba(0,0,0,1)'], [0.7, 'rgba(0,0,0,1)'], [1, 'rgba(0,0,0,.12)']]); g.fillRect(0, 0, w, h); g.drawImage(K.m, 0, 0);
      g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fff';
      for (const [hx, hy, r, p] of K.hoshi || []) { const d = Math.abs((hx - x) * kx + (hy - y) * ky) / 5, a = Math.max(0, 1 - d / 26) * Math.max(0, Math.cos(ph * 1.7 + p)); if (a < 0.06) continue; const q2 = r * (0.5 + a * 0.8), n = q2 * 0.13; g.globalAlpha = Math.min(1, a * 1.5); g.beginPath(); g.moveTo(hx, hy - q2); g.lineTo(hx + n, hy - n); g.lineTo(hx + q2, hy); g.lineTo(hx + n, hy + n); g.lineTo(hx, hy + q2); g.lineTo(hx - n, hy + n); g.lineTo(hx - q2, hy); g.lineTo(hx - n, hy - n); g.fill(); }
    }
  }
  function tick(now) {
    raf = 0; if (document.hidden || !hikaru) return;
    if (now - last > 32) {
      const dt = Math.min(0.06, (now - last) / 1000); last = now;
      if (now - rest > 1800) { if (tilt) { tx = 50 + tilt[0] * 60; ty = 60 + tilt[1] * 40; } else if (now - rest < 16000) { const t = (now - rest) / 1000; tx = 50 + Math.sin(t * 0.75 - 1.2) * 58; ty = 62 + Math.sin(t * 0.5) * 20; } }
      const k = 1 - Math.exp(-dt * 7), dx = (tx - lx) * k, dy = (ty - ly) * k;
      if (Math.abs(dx) + Math.abs(dy) > 0.03) { lx += dx; ly += dy; hikari(); } else if (now - rest > 16000 && !tilt) return;
    }
    raf = requestAnimationFrame(tick);
  }
  const okite = () => { if (hikaru && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const terasu = (x, y) => { tx = x; ty = y; rest = performance.now(); okite(); };
  const tsukeru = () => { if (hikaru) return; if (!TSUBU) junbi(); hikaru = true; rest = performance.now() - 1800; hikari(); okite(); };
  const yubi = (ev) => { if (!hikaru) return; const t = ev.touches ? ev.touches[0] : ev, r = env.stage.getBoundingClientRect(); if (t) terasu((t.clientX - r.left) / r.width * 100, (t.clientY - r.top) / r.height * 100); };
  env.stage.addEventListener('touchmove', yubi, { passive: true }); env.stage.addEventListener('mousemove', yubi, { passive: true });
  let moto = null; addEventListener('deviceorientation', (ev) => { if (ev.gamma == null || ev.beta == null || !hikaru) return; if (!moto) moto = [ev.gamma, ev.beta]; tilt = [clamp((ev.gamma - moto[0]) / 24, -1, 1), clamp((ev.beta - moto[1]) / 24, -1, 1)]; okite(); });
  document.addEventListener('visibilitychange', okite);

  let px = 0, py = 0;
  const api = {
    ready(step) { if (step === 2) { go1 = 0; dist = 0; tsukeru(); } },
    down(step, x, y) { px = x; py = y; dist = 0; if (step < 2 && ok) oku(x, y); },
    move(step, x, y) {
      if (step === 2) { dist += Math.hypot(x - px, y - py); px = x; py = y; terasu(x, y); if (dist > 110 && !go1) { go1 = 1; setTimeout(() => env.go(), 500); } return; }
      if (!ok || done) return; suru(kamiNo(step), px, py, x, y); px = x; py = y; oku(x, y); if (hit / (GR * GR) > NEED) owari(step);
    },
    up(step, x, y, was) { if (step === 2 && was && dist > 30 && !go1) { go1 = 1; setTimeout(() => env.go(), 500); } return was; },
    auto(step) {
      const t0 = performance.now(), T = 1700; let a = null;
      const f = (now) => {
        const u = clamp((now - t0) / T, 0, 1);
        if (step === 2) terasu(4 + 92 * u, 58 + Math.sin(u * 6) * 22);
        else if (ok && !done) { const x = 50 + 44 * Math.sin(u * Math.PI * 6.5), y = 8 + 84 * u; if (a) suru(kamiNo(step), a[0], a[1], x, y); a = [x, y]; oku(x, y); }
        if (u < 1) requestAnimationFrame(f); else if (step === 2) env.go(); else owari(step);
      };
      requestAnimationFrame(f);
    },
    finish() { ran = 1; for (const K of [iro, sen]) K.b.style.display = 'none'; W.style.visibility = 'hidden'; if (ok && !TSUBU) { junbi(); lx = 46; ly = 66; hikari(); } },
  };
  return api;
}
