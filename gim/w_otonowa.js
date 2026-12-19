const S = 600, TAU = Math.PI * 2, HIROGARI = 1500, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function create(env) {
  const { o, ko, suzu, mae, sora, ji, c, k } = env.d, L = env.layers, img = (n) => L[n].querySelector('img');
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), b = document.createElement('div'); cv.width = cv.height = S; cv.className = 'nuri'; b.className = 'layer full'; b.appendChild(cv); env.stage.insertBefore(b, L[mae]);
  let th = 0, om = 0, sz = 0, szo = 0, to = 0, x0 = 0, y0 = 0, kane = 0, lastK = 0, done = true, te = null, raf = 0, last = 0, wa = [], hira = null;

  function mado(n, r, uchi) {
    const e = img(n), w = env.stage.clientWidth, q = env.boxes[n] || [0, 0, 100, 100], p = (v) => (v * w / 100).toFixed(1) + 'px', a = uchi ? '#000' : 'transparent', z = uchi ? 'transparent' : '#000';
    const m = r == null ? '' : 'radial-gradient(circle ' + p(200) + ' at ' + p(c[0] - q[0]) + ' ' + p(c[1] - q[1]) + ',' + a + ' ' + p(Math.max(0, r - 9)) + ',' + z + ' ' + p(r) + ')';
    e.style.webkitMaskImage = m; e.style.maskImage = m;
  }
  function narasu(big) { kane++; lastK = performance.now(); env.play('suzu', 0.94 + (kane % 3) * 0.05); wa.push({ t: lastK, big }); }
  function egaku(now) {
    g.clearRect(0, 0, S, S); wa = wa.filter((w) => now - w.t < (w.big ? HIROGARI : 700));
    for (const w of wa) {
      const u = (now - w.t) / (w.big ? HIROGARI : 700), R = (w.big ? 118 * Math.pow(u, 1.25) : 8 + 16 * u) * S / 100, al = w.big ? 1 - Math.pow(u, 3) : 1 - u;
      for (let j = 0; j < 3; j++) { const r = R - j * (w.big ? 13 : 7); if (r < 4) continue; g.strokeStyle = j ? 'rgba(255,214,120,' + al * 0.6 + ')' : 'rgba(255,240,196,' + al + ')'; g.lineWidth = (w.big ? 5 : 3) - j; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + j * 0.7 + w.t; g.beginPath(); g.arc(c[0] * S / 100, c[1] * S / 100, r, a, a + 0.98 - j * 0.14); g.stroke(); } }
    }
  }
  function tick(now) {
    raf = 0; const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (te) { const u = (now - te.t) / 1300; to = u < 1 ? 5.4 * Math.sin(u * TAU * 2) : 0; if (u >= 1) { te = null; if (!done) akeru(te0); } }
    for (let i = 0; i < 2; i++) { const h = dt / 2, m = om; om += ((to - th) * (to || te ? 190 : 120) - om * (to || te ? 15 : 3.4)) * h; th += om * h; szo += ((-th * 1.5 - sz) * 150 - szo * 5) * h; sz += szo * h; if (m * om < 0 && Math.abs(th) > 1.8 && now - lastK > 210) { narasu(false); if (!done && !te && kane >= 3) akeru(te0); } }
    L[o].style.rotate = th.toFixed(2) + 'deg'; L[ko].style.rotate = (-th * k).toFixed(2) + 'deg'; L[suzu].style.rotate = sz.toFixed(2) + 'deg';
    if (hira) { const u = clamp((now - hira.t) / HIROGARI, 0, 1), n = hira.n; mado(n, 118 * Math.pow(u, 1.25), n === ji); if (u >= 1) { if (n === ji) mado(n, null); else L[n].style.visibility = 'hidden'; hira = null; } }
    egaku(now);
    if (document.hidden) return; if (te || hira || wa.length || to || Math.abs(th) + Math.abs(om) * 0.1 + Math.abs(sz) > 0.12) raf = requestAnimationFrame(tick); else for (const n of [o, ko, suzu]) L[n].style.rotate = '';
  }
  const okite = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  let te0 = 0;
  function akeru(step) { if (done) return; done = true; to = 0; const n = sora[step] || ji; hira = { n, t: performance.now() }; if (n === ji) mado(n, 0, true); narasu(true); env.go(); okite(); }

  const api = {
    ready(step) { te0 = step; kane = 0; done = false; to = 0; },
    down(step, x, y) { x0 = x; y0 = y; },
    move(step, x, y) { if (done) return; to = clamp(-((x - x0) + (y - y0) * 0.5) * 0.42, -7, 7); okite(); },
    up(step, x, y, was) { to = 0; okite(); return was && kane > 0; },
    auto(step) { te0 = step; done = false; kane = 0; te = { t: performance.now() }; okite(); },
    finish() { done = true; te = null; hira = null; wa = []; to = th = om = sz = szo = 0; g.clearRect(0, 0, S, S); for (const n of [o, ko, suzu]) L[n].style.rotate = ''; for (const n of sora) L[n].style.visibility = 'hidden'; mado(ji, null); },
  };
  return api;
}
