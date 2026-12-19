const N = 24, lerp = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), pop = (u) => 1 + 2.1 * Math.pow(u - 1, 3) + 1.1 * Math.pow(u - 1, 2), one = (u) => Math.max(0, Math.min(1, u));
function sen(P) {
  const q = [], at = (i) => P[Math.max(0, Math.min(P.length - 1, i))];
  for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 14; k++) { const u = k / 14, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; q.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))); }
  q.push(P[P.length - 1]); const l = [0]; for (let i = 1; i < q.length; i++) l.push(l[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  const o = []; for (let i = 0, k = 0; i <= N; i++) { const s = i / N * l[l.length - 1]; while (k < q.length - 2 && l[k + 1] < s) k++; const u = (s - l[k]) / (l[k + 1] - l[k] || 1); o.push([0, 1, 2].map((j) => lerp(q[k][j], q[k + 1][j], one(u)))); }
  return o;
}
function fude(g, P, sd, dy, kasure, sumi) {
  const n = P.length - 1, S = [[], []], T = [];
  for (let i = 0; i <= n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; T.push([-(b[1] - a[1]) / l, (b[0] - a[0]) / l]); for (const s of [0, 1]) { const w = P[i][2] / 2 * (1 + 0.06 * Math.sin(i * 2.3 + sd * (s + 1)) + 0.05 * Math.sin(i * 5.7 + sd * 3 + s)) * (s ? -1 : 1); S[s].push([P[i][0] + T[i][0] * w, P[i][1] + dy + T[i][1] * w]); } }
  g.fillStyle = sumi; g.beginPath(); S[0].concat(S[1].reverse()).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill();
  for (const i of [0, n]) { g.beginPath(); g.ellipse(P[i][0], P[i][1] + dy, P[i][2] * 0.6, P[i][2] * 0.47, 0.78, 0, 7); g.fill(); }
  if (P[0][2] < 16) return; g.strokeStyle = 'rgba(243,236,220,.75)'; g.lineCap = 'round';
  for (let k = 0; k < 5; k++) { const t = Math.sin(k * 12.9 + sd) * 0.8, i0 = Math.round(n * (1 - kasure * (0.35 + 0.65 * Math.abs(Math.sin(k * 7.7 + sd * 2))))); if (i0 > n - 2) continue; g.lineWidth = 0.8 + 1.2 * Math.abs(Math.sin(k * 3.1 + sd)); g.beginPath(); for (let i = i0; i <= n; i++) { const w = P[i][2] / 2 * t, x = P[i][0] + T[i][0] * w, y = P[i][1] + dy + T[i][1] * w; if (i === i0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); }
}

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), box = document.createElement('div'), g = c.getContext('2d'); c.width = c.height = 864; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const m = env.layers[d.mae]; env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const A = d.a.map(sen), B = d.b.map(sen), [X, Y, R, r1] = d.hi, GO = [78, 78, 196, 78, 110], FUKA = d.y + 76 - Y;
  let u = 0, v = 0, deta = 0, kie = 1, py = null, u0 = 0, busy = false, raf = 0, oto = 0;
  function draw() {
    raf = 0; g.setTransform(0.8, 0, 0, 0.8, 0, 0); g.clearRect(0, 0, 1080, 1080); if (kie <= 0) return; g.globalAlpha = kie;
    const dy = (1 - u) * FUKA, cy = Y + dy, kage = 0.42 * (1 - io(u));
    if (kage > 0.004) {
      const q = g.createRadialGradient(X, Math.min(cy, d.y), 40, X, Math.min(cy, d.y), 720), a = (k) => 'rgba(22,24,52,' + (kage * k).toFixed(3) + ')'; q.addColorStop(0, a(1 - 0.75 * deta)); q.addColorStop(0.45, a(1 - 0.28 * deta)); q.addColorStop(1, a(1)); g.fillStyle = q; g.fillRect(0, 0, 1080, 1080);
    }
    if (!deta) return;
    g.save(); g.beginPath(); g.rect(0, 0, 1080, d.y - 1 + 400 * io(v)); g.clip();
    g.globalAlpha = kie * deta; g.fillStyle = '#c93d2c'; g.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40 * 6.2832, r = lerp(R - 4, r1, io(v)) * (1 + 0.008 * Math.sin(t * 3 + 1) + 0.006 * Math.sin(t * 7)); g.lineTo(X + Math.cos(t) * r, cy + Math.sin(t) * r); } g.fill();
    const e = (i) => pop(one(v * 1.5 - i * 0.11)), sumi = (i) => { const q = Math.round(lerp(GO[i], 26, one(v * 2))); return 'rgb(' + q + ',' + (q - 2) + ',' + (q - 1) + ')'; };
    for (const i of [0, 1, 3]) fude(g, A[i].map((p, k) => [0, 1, 2].map((j) => lerp(p[j], B[i][k][j], e(i)))), i * 5 + 2, dy, 0.34 * v, sumi(i));
    g.restore(); g.globalAlpha = kie * one(u * 2.4 - 1.2);
    const s = one(u * 2.4 - 1.4); if (s > 0) fude(g, A[2].map((p, k) => [lerp(lerp(A[2][0][0], p[0], s), B[2][k][0], e(2)), lerp(p[1], B[2][k][1], e(2)), lerp(p[2], B[2][k][2], e(2))]), 7, 0, 0.3 * v, sumi(2));
    g.globalAlpha = kie; if (v > 0) fude(g, A[4].map((p, k) => [0, 1, 2].map((j) => lerp(p[j], B[4][k][j], e(4)))), 13, 0, 0.6 * v, sumi(4));
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function tween(ms, f, end) { const t0 = performance.now(); let last = 0; const k = (now) => { const q = one((now - t0) / ms); if (q < 1 && now - last < 22) { requestAnimationFrame(k); return; } last = now; f(q); draw(); if (q < 1) requestAnimationFrame(k); else if (end) end(); }; requestAnimationFrame(k); }
  const nobori = () => { if (oto < Math.floor(u * 4)) { oto = Math.floor(u * 4); env.play('fuwa', 0.8 + oto * 0.1); } };
  function tan() { if (busy === 2) return; busy = 2; u = 1; env.play('nijimi', 1.1); tween(1050, (q) => { v = q; }, () => { env.play('sa', 0.85); env.go(); setTimeout(() => tween(260, (q) => { kie = 1 - q; }), 420); }); }
  draw();
  return {
    ready(step) { if (step === 1 && !deta) tween(900, (q) => { if (!busy) deta = io(q); }, () => { deta = 1; }); },
    down(step, x, y) { py = y; u0 = u; },
    move(step, x, y) { if (busy || py == null) return; deta = 1; u = one(Math.max(u, u0 + (py - y) / 32)); nobori(); if (u >= 1) tan(); else req(); },
    up(step, x, y, was) { py = null; return was; },
    auto() { if (busy) return; busy = true; const a = u; tween(1700 * (1 - a) + 200, (q) => { deta = 1; u = lerp(a, 1, io(q)); nobori(); }, tan); },
    finish() { kie = 0; draw(); },
  };
}
