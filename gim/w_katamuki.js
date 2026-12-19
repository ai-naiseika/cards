const N = 5, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const { ita, ana, jiku, a, b } = env.d, W = Math.round(ita[2] * 0.9), H = Math.round(ita[3] * 0.9), sheet = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
  const [c, g] = sheet(), box = document.createElement('div'), J = env.layers[jiku]; c.className = 'nuri'; box.className = 'layer'; box.appendChild(c);
  ['left', 'top', 'width', 'height'].forEach((k, i) => { box.style[k] = ita[i] / 10.8 + '%'; });
  env.stage.insertBefore(box, J.nextSibling); box.style.transformOrigin = '50% 50%'; J.style.transformOrigin = '50% ' + (ita[1] + ita[3] / 2) / 10.8 + '%';
  let A = [], B = [];
  const wake = (im) => {
    let sd = 11; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647, S = Array.from({ length: N }, sheet), M = S.map(([, q]) => q.createImageData(W, H));
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { const m = M[Math.floor(R() * N)].data; for (let j = 0; j < 4; j++) { const i = ((y + (j >> 1)) * W + x + (j & 1)) * 4 + 3; if (i < m.length) m[i] = 255; } }
    return S.map(([k, q], i) => { q.putImageData(M[i], 0, 0); q.globalCompositeOperation = 'source-in'; q.drawImage(im, 0, 0, W, H); return k; });
  };
  let t = -1, mokuhyo = -1, awase = 0, raf = 0, last = 0, from = null, t0 = performance.now(), dan = 0, ok = false, owatta = false, oto = 0, kata = null, kata0 = null;
  function draw() {
    const k = 'perspective(1000px) rotateY(' + (t * 9).toFixed(2) + 'deg)'; J.style.transform = box.style.transform = k; if (!ok) return;
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H);
    const x = W * (0.5 - t * 0.62), q = g.createLinearGradient(x - W * 0.24, 0, x + W * 0.24, H * 0.22); q.addColorStop(0, 'rgba(255,214,190,0)'); q.addColorStop(0.42, 'rgba(255,222,200,.22)'); q.addColorStop(0.58, 'rgba(255,222,200,.17)'); q.addColorStop(1, 'rgba(255,214,190,0)'); g.globalAlpha = 1; g.fillStyle = q; g.fillRect(W * 0.016, H * 0.028, W * 0.968, H * 0.912);
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse((ana[0] - ita[0]) * 0.9, (ana[1] - ita[1]) * 0.9, ana[2] * 0.9, ana[3] * 0.9, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over';
    const f = awase * (1 - ss(0.35, 0.9, Math.abs(t)));
    for (let i = 0; i < N; i++) { const o = (i - 2) * 0.17; g.globalAlpha = Math.max(f, 1 - ss(-0.62 + o, 0.16 + o, t)); if (g.globalAlpha > 0.01) g.drawImage(A[i], 0, 0); g.globalAlpha = Math.max(f, ss(-0.16 + o, 0.62 + o, t)); if (g.globalAlpha > 0.01) g.drawImage(B[i], 0, 0); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-atop'; const y = W * (0.5 + t * 0.5), r = g.createLinearGradient(y - W * 0.2, 0, y + W * 0.2, -H * 0.2); r.addColorStop(0, 'rgba(255,250,226,0)'); r.addColorStop(0.5, 'rgba(255,250,226,.42)'); r.addColorStop(1, 'rgba(255,250,226,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 30) return;
    const dt = Math.min(0.06, (now - last) / 1000), s = (now - t0) / 1000; last = now;
    const m = from ? mokuhyo : kata != null && owatta ? kata : owatta ? Math.sin(s * 0.5) * 0.3 : dan === 0 ? -0.9 + Math.sin(s * 1.3) * 0.1 : mokuhyo + Math.sin(s * 1.3) * 0.05, e = (m - t) * (1 - Math.exp(-dt * (from ? 13 : 3.6))), aw = (dan > 1 ? 1 : 0) - awase;
    if (Math.abs(e) < 0.0006 && Math.abs(aw) < 0.004) return; t += e; awase += aw * (1 - Math.exp(-dt * 4)); draw();
    const n = Math.round(t * 4); if (from && n !== oto) { oto = n; env.play('chin', 1 + n * 0.07); }
  }
  const susumu = () => { if (dan > 1) return; dan++; from = null; mokuhyo = dan === 1 ? 0.94 : 0; t0 = performance.now(); env.go(); };
  Promise.all([a, b].map((n) => env.layers[n].querySelector('img')).map((im) => im.decode().catch(() => {}).then(() => wake(im)))).then(([p, q]) => { A = p; B = q; ok = true; draw(); });
  draw(); if (!env.reduced) raf = requestAnimationFrame(tick);
  const ugoku = (x) => { if (!from) return; mokuhyo = clamp(from[1] + (x - from[0]) / 21, -1, 1); };
  const pct = (e) => { const r = env.stage.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  env.stage.addEventListener('pointerdown', (e) => { if (owatta) { from = [pct(e), t]; mokuhyo = t; } }); env.stage.addEventListener('pointermove', (e) => { if (owatta) ugoku(pct(e)); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) env.stage.addEventListener(n, () => { if (owatta && from) { from = null; t0 = performance.now(); } });
  if (!env.reduced) addEventListener('deviceorientation', (e) => { if (e.gamma == null) return; if (kata0 == null) kata0 = e.gamma; kata = clamp((e.gamma - kata0) / 20, -1, 1); });
  return {
    ready() {},
    down(step, x) { from = [x, t]; mokuhyo = t; },
    move(step, x) { ugoku(x); },
    up(step, x, y, was) { from = null; if (!was) return false; if (dan === 0 ? mokuhyo > -0.35 : mokuhyo < 0.62) susumu(); else mokuhyo = dan ? 0.94 : -0.9; return true; },
    auto() { from = null; const p = dan === 0 ? 1 : 0, d0 = dan, h = performance.now(), f = () => { if (dan !== d0) return; if (performance.now() - h > 1500) susumu(); else { from = [0, t]; mokuhyo = p; requestAnimationFrame(f); } }; f(); },
    progress(step, p) { if (step === 2 && p > 0.9) owatta = true; },
    finish() { cancelAnimationFrame(raf); t = 0; dan = 2; awase = 1; draw(); },
  };
}
