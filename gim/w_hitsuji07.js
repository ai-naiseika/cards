const N = 26, lerp = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), pop = (u) => 1 + 2.1 * Math.pow(u - 1, 3) + 1.1 * Math.pow(u - 1, 2);
function sen(P) {
  const q = [], at = (i) => P[Math.max(0, Math.min(P.length - 1, i))];
  for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 14; k++) { const u = k / 14, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; q.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))); }
  q.push(P[P.length - 1]); const l = [0]; for (let i = 1; i < q.length; i++) l.push(l[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  const o = []; for (let i = 0, k = 0; i <= N; i++) { const s = i / N * l[l.length - 1]; while (k < q.length - 2 && l[k + 1] < s) k++; const u = (s - l[k]) / (l[k + 1] - l[k] || 1); o.push([0, 1, 2].map((j) => lerp(q[k][j], q[k + 1][j], Math.min(1, u)))); }
  o.len = l[l.length - 1]; return o;
}
const mix = (A, B, u) => A.map((p, i) => [0, 1, 2].map((j) => lerp(p[j], B[i][j], u)));
function cut(P, u) { const m = u * N, k = Math.floor(m), o = P.slice(0, k + 1); if (k < N) { const f = m - k; o.push([0, 1, 2].map((j) => lerp(P[k][j], P[k + 1][j], f))); } return o; }
function fude(g, P, sd, kasure) {
  const n = P.length - 1; if (n < 1) return; const S = [[], []], T = [];
  for (let i = 0; i <= n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; T.push([-(b[1] - a[1]) / l, (b[0] - a[0]) / l]); for (const s of [0, 1]) { const w = P[i][2] / 2 * (1 + 0.05 * Math.sin(i * 2.3 + sd * (s + 1)) + 0.04 * Math.sin(i * 5.7 + sd * 3 + s)) * (s ? -1 : 1); S[s].push([P[i][0] + T[i][0] * w, P[i][1] + T[i][1] * w]); } }
  g.globalCompositeOperation = 'source-over'; g.beginPath(); S[0].concat(S[1].reverse()).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill();
  for (const i of [0, n]) { g.beginPath(); g.ellipse(P[i][0], P[i][1], P[i][2] * 0.6, P[i][2] * 0.47, 0.78, 0, 7); g.fill(); }
  g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round';
  for (let k = 0; k < 9; k++) { const t = Math.sin(k * 12.9 + sd) * 0.86, i0 = Math.round(n * (1 - kasure * (0.35 + 0.65 * Math.abs(Math.sin(k * 7.7 + sd * 2))))); if (i0 > n - 2) continue; g.lineWidth = 0.8 + 1.8 * Math.abs(Math.sin(k * 3.1 + sd)); g.setLineDash([26 + k * 9, 5 + k * 2, 60, 9]); g.beginPath(); for (let i = i0; i <= n; i++) { const w = P[i][2] / 2 * t, x = P[i][0] + T[i][0] * w, y = P[i][1] + T[i][1] * w; if (i === i0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); }
  g.setLineDash([]); g.globalCompositeOperation = 'source-over';
}

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), box = document.createElement('div'), g = c.getContext('2d'); c.width = c.height = 864; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const m = env.layers[d.mae]; env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const A = d.a.map(sen), B = d.b.map(sen), C = d.c.map(sen), M = d.m.map(sen).concat(C.slice(2)), H = d.h.map(sen), HL = H.reduce((a, q) => a + q.len, 0), T = sen(d.t), KS = [0.35, 0.35, 0.45, 0.45, 0.6, 0.55], KO = [27, 27, 27, 120, 62, 27];
  let pose = null, koi = 0, tate = 0, hen = 0, shita = 0, py = 0, p0 = null, last = -1, busy = false, raf = 0;
  function draw() {
    raf = 0; g.setTransform(0.8, 0, 0, 0.8, 0, 0); g.clearRect(0, 0, 1080, 1080);
    if (shita > 0) { g.fillStyle = 'rgba(80,84,92,' + (0.15 * shita).toFixed(3) + ')'; H.forEach((P, i) => fude(g, P, i + 3, 0)); }
    g.fillStyle = '#1b1818';
    if (pose) pose.forEach((P, i) => { const v = Math.round(lerp(KO[i], 27, koi)); g.fillStyle = 'rgb(' + v + ',' + (v - 3) + ',' + (v - 3) + ')'; fude(g, P, i * 5 + 2, KS[i]); }); else if (tate > 0) fude(g, cut(T, tate), 27, KS[5] * tate);
    let s = hen * HL; H.forEach((P, i) => { if (s > 6) fude(g, cut(P, Math.min(1, s / P.len)), i * 4 + 31, [0.1, 0.6, 0.35, 0.1][i]); s -= P.len; });
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function tween(ms, f, end) { const t0 = performance.now(), k = (now) => { const u = Math.max(0, Math.min(1, (now - t0) / ms)); f(u); draw(); if (u < 1) requestAnimationFrame(k); else if (end) end(); }; requestAnimationFrame(k); }
  const morph = (X, Y, ms, e, end) => tween(ms, (u) => { pose = X.map((P, i) => mix(P, Y[i], e(Math.max(0, Math.min(1, u * 1.5 - i * 0.1))))); }, end);
  const hitsuji = () => { if (busy) return; busy = true; env.layers.sen.style.visibility = 'hidden'; tate = 1; pose = A.concat([T]); draw(); env.go(); morph(A.concat([T]), B.concat([T]), 1150, pop); tween(420, (u) => { koi = u; }); };
  const sho = () => { if (busy) return; busy = true; hen = 1; shita = 0; env.play('nijimi', 1.2); morph(M, C, 520, io, () => { env.go(); setTimeout(() => { pose = null; tate = hen = 0; draw(); }, 620); }); };
  const kaku = (u) => { const n = H.findIndex((_, i) => u * HL <= H.slice(0, i + 1).reduce((a, q) => a + q.len, 0)); if (n !== last && n >= 0) { last = n; env.play('sa', 0.95 + n * 0.06); } hen = u; };
  return {
    ready(step) { busy = false; last = -1; if (step === 1 && pose) morph(B.concat([T]), M, 700, io, () => { if (!busy) tween(400, (u) => { shita = busy ? 0 : u; }); }); },
    down(step, x, y) { py = y - tate * 40; p0 = [x, y]; if (step === 0) env.play('sa', 0.9); },
    move(step, x, y) {
      if (busy || !p0) return;
      if (step === 0) { tate = Math.max(tate, Math.min(1, (y - py) / 40)); if (tate >= 1) hitsuji(); else req(); }
      else { kaku(Math.min(1, hen + Math.hypot(x - p0[0], y - p0[1]) / 76)); p0 = [x, y]; if (hen >= 1) sho(); else req(); }
    },
    up(step, x, y, was) { p0 = null; return was; },
    auto(step) { if (step === 0) { env.play('sa', 0.9); const a = tate; tween(620, (u) => { tate = lerp(a, 1, io(u)); }, hitsuji); } else { const a = hen; tween(1900 * (1 - a) + 200, (u) => { kaku(lerp(a, 1, u)); }, sho); } },
    finish() { env.layers.sen.style.visibility = 'hidden'; pose = null; koi = 1; tate = hen = shita = 0; draw(); },
  };
}
