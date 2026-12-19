const HIRAKU = 1500, KATA = 5, TAU = 6.2832, ease = (u) => 1 - Math.pow(1 - u, 2.6);

export function create(env) {
  const d = env.d, sheet = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const fude = env.layers[d.fude], fb = env.boxes[d.fude] || [0, 0, 100, 100];
  let sd = 20270108; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const HANA = Array.from({ length: KATA }, () => {
    const [a, ag] = sheet(200), [b, bb] = sheet(200), w = [5, 9, 17, 31].map((n, i) => [n, R() * TAU, [0.07, 0.06, 0.045, 0.028][i] * (0.6 + R() * 0.8)]);
    const P = (k) => { const q = new Path2D(); for (let i = 0; i <= 180; i++) { const t = i / 180 * TAU, r = 80 * k * (1 + w.reduce((v, [n, p, m]) => v + Math.sin(t * n + p) * m, 0)); q.lineTo(100 + Math.cos(t) * r, 100 + Math.sin(t) * r); } q.closePath(); return q; };
    for (const [k, o] of [[1, 0.3], [0.97, 0.4], [0.93, 0.6], [0.87, 1]]) { ag.globalAlpha = o; ag.fill(P(k)); }
    for (const [lw, o, k] of [[3, 0.75, 0.98], [9, 0.3, 0.95], [20, 0.14, 0.88]]) { bb.globalAlpha = o; bb.lineWidth = lw; bb.stroke(P(k)); }
    return [a, b];
  });
  let oto = 0, px = null, tomaru = 0;

  function men(n, K, masu, en) {
    const wrap = env.layers[n], img = wrap.querySelector('img'), [X, Y, BW, BH] = env.boxes[n].map((v) => v * 10.8), W = Math.round(BW * K), H = Math.round(BH * K), nx = Math.ceil(BW / masu), ny = Math.ceil(BH / masu), M = new Uint8Array(nx * ny);
    const [view, g] = sheet(W, H), [base, bg] = sheet(W, H), [fuchi, fg] = en ? sheet(W, H) : [], [koi, kg] = en ? sheet(W, H) : [];
    view.className = 'nuri'; wrap.appendChild(view); img.style.visibility = 'hidden';
    let ok = false, hana = [], raf = 0, last = 0, hit = 0, owari = 0;
    img.decode().catch(() => {}).then(() => { if (en) { kg.drawImage(img, 0, 0, W, H); kg.globalCompositeOperation = 'multiply'; kg.drawImage(img, 0, 0, W, H); } ok = true; run(); });
    const put = (c, f, u, q) => { const s = f.r * (0.22 + 0.78 * ease(u)) / 80; c.setTransform(Math.cos(f.a) * s, Math.sin(f.a) * s, -Math.sin(f.a) * s, Math.cos(f.a) * s, f.x, f.y); c.drawImage(HANA[f.k][q], -100, -100); };
    const clear = (c) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); };
    function draw(now) {
      raf = 0; if (!ok) return;
      if (now - last < 31) { run(); return; } last = now;
      clear(g); if (en) clear(fg);
      hana = hana.filter((f) => { if (now < f.t + HIRAKU) return true; put(bg, f, 1, 0); return false; });
      g.drawImage(base, 0, 0);
      for (const f of hana) { const u = (now - f.t) / HIRAKU; if (u < 0) continue; put(g, f, u, 0); if (en) { fg.globalAlpha = Math.min(1, (1 - u) * 1.6); put(fg, f, u, 1); } }
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.drawImage(img, 0, 0, W, H);
      if (en) { fg.setTransform(1, 0, 0, 1, 0, 0); fg.globalAlpha = 1; fg.globalCompositeOperation = 'source-in'; fg.drawImage(koi, 0, 0); g.globalCompositeOperation = 'source-atop'; g.drawImage(fuchi, 0, 0); }
      if (hana.length) run(); else if (owari === 1) { owaru(); setTimeout(() => env.go(), 60); }
    }
    function run() { if (!raf && owari < 2) raf = requestAnimationFrame(draw); }
    function owaru() { owari = 2; cancelAnimationFrame(raf); img.style.visibility = ''; view.remove(); }
    const T = {
      saku(x, y, r, wait = 0) {
        hana.push({ x: (x - X) * K, y: (y - Y) * K, r: r * K / 0.8, a: R() * TAU, k: (R() * KATA) | 0, t: performance.now() + wait });
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (!M[j * nx + i] && Math.hypot(X + (i + 0.5) * masu - x, Y + (j + 0.5) * masu - y) < r * 0.9) { M[j * nx + i] = 1; hit++; }
        run();
      },
      umeru() {
        if (owari) return; owari = 1; clearTimeout(tomaru); env.play('mizu', 0.9);
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (!M[j * nx + i]) T.saku(X + (i + 0.2 + R() * 0.6) * masu, Y + (j + 0.2 + R() * 0.6) * masu, masu * (1.1 + R() * 0.35), R() * 700);
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) T.saku(X + (i + 0.5) * BW / 4, Y + (j + 0.5) * BH / 4, Math.max(BW, BH) * 0.2, 400 + R() * 500);
      },
      owaru, get hit() { return hit / (nx * ny); }, get owari() { return owari; }, get n() { return hana.length; },
    };
    return T;
  }
  const A = [men(d.e, 0.5, 90, true), men(d.kao, 0.7, 60, false)];

  const motsu = (x, y) => { if (fude) fude.style.translate = ((x - d.saki[0]) / 10.8 / fb[2] * 100) + '% ' + ((y - d.saki[1]) / 10.8 / fb[3] * 100) + '%'; };
  function nuru(T, x, y, r) {
    if (T === A[0]) motsu(x, y); const l = px ? Math.hypot(x - px[0], y - px[1]) : 99; if (l < r * 0.5 || T.n > 70) return;
    const n = Math.min(6, Math.max(1, Math.round(l / r / 0.7))), [x0, y0] = px || [x, y], t = performance.now();
    for (let i = 1; i <= n; i++) T.saku(x0 + (x - x0) * i / n + (R() - 0.5) * r * 0.3, y0 + (y - y0) * i / n + (R() - 0.5) * r * 0.3, r * (0.75 + R() * 0.65));
    px = [x, y]; if (t - oto > 320) { oto = t; env.play('nijimi', 0.9 + R() * 0.4); }
  }
  function auto(T, ms, at, r) {
    if (T.owari) return; clearTimeout(tomaru); px = null; const t0 = performance.now(), f = (now) => { if (T.owari) return; const u = Math.min(1, (now - t0) / ms); nuru(T, ...at(u), r); if (u < 1) requestAnimationFrame(f); else T.umeru(); }; requestAnimationFrame(f);
  }
  const ATO = [90, 64], IPPAI = [0.7, 0.4];
  return {
    ready(step) { if (step === 0 && !A[0].hit) A[0].saku(d.saki[0] - 26, d.saki[1] - 8, 74, 500); },
    down(step, x, y) { clearTimeout(tomaru); px = [x * 10.8, y * 10.8]; },
    move(step, x, y) { const T = A[step]; if (!T || T.owari) return; nuru(T, x * 10.8, y * 10.8, ATO[step]); if (T.hit > IPPAI[step]) T.umeru(); },
    up(step, x, y, was) { const T = A[step]; px = null; if (!T || !was) return false; if (!T.owari && T.hit > 0.16) tomaru = setTimeout(T.umeru, step ? 900 : 2600); return true; },
    auto(step) { if (step === 0) auto(A[0], 2300, (u) => [540 + Math.sin(u * 9.4) * 430, 985 - u * 860 + Math.cos(u * 18.8) * 40], 90); else auto(A[1], 700, (u) => [330 + u * 300, 720 - u * 210], 64); },
    finish() { for (const T of A) T.owaru(); },
  };
}
