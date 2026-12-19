const lerp = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), one = (u) => Math.max(0, Math.min(1, u)), S = 0.8, AIDA = 5, SUMI = '#1a181a', USU = 'rgba(52,58,70,.62)';
function sen(P) {
  const q = [], at = (i) => P[Math.max(0, Math.min(P.length - 1, i))], l = [0], o = [];
  for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 14; k++) { const u = k / 14, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; q.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))); }
  q.push(P[P.length - 1]); for (let i = 1; i < q.length; i++) l.push(l[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  const L = l[l.length - 1], n = Math.max(1, Math.round(L / AIDA));
  for (let i = 0, k = 0; i <= n; i++) { const s = i / n * L; while (k < q.length - 2 && l[k + 1] < s) k++; const u = one((s - l[k]) / (l[k + 1] - l[k] || 1)); o.push([0, 1, 2].map((j) => lerp(q[k][j], q[k + 1][j], u))); }
  return o;
}
const kami = () => { const c = document.createElement('canvas'); c.width = c.height = 864; return c; };

export function create(env) {
  const d = env.d, c = kami(), g = c.getContext('2d'), M = kami(), m = M.getContext('2d'), box = document.createElement('div'); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const f = env.layers[d.mae]; env.stage.insertBefore(box, f && f.parentElement === env.stage ? f : null);
  const tako = env.layers.tako, E = tako.querySelector('img') || tako, [X0, Y0, R0] = d.st, TE = d.ito[0], NOBI = 30;
  const Q = []; d.q.forEach((P, k) => sen(P).forEach(([x, y, w]) => Q.push({ x, y, w, k }))); const N = Q.length - 1, ITO = sen(d.ito.map(([x, y]) => [x, y, 2]));
  const K = { x: X0, y: Y0, r: R0 }, T = { x: X0, y: Y0 }, O = Array.from({ length: 15 }, (_, i) => ({ x: X0 - i * 9, y: Y0 + d.han + 4 }));
  let ph = 0, p = 0, pt = 0, kaita = 0, busy = false, p0 = null, t0 = null, on = false, last = 0, ugoki = 0, jido = 0, oto = -1, kie = 1;

  const ato = (h, i, w) => {
    const a = Q[i], b = Q[i - 1]; if (a.k % 2 === 0) { h.fillStyle = SUMI; h.beginPath(); h.ellipse(a.x, a.y, w * 0.6, w * 0.46, 0.78, 0, 7); h.fill(); } else if (b) { h.strokeStyle = USU; h.lineWidth = 3.4; h.lineCap = 'butt'; h.beginPath(); h.moveTo(b.x, b.y); h.lineTo(a.x, a.y); h.stroke(); }
  };
  function ugoku(dt) {
    if (ph === 2) {
      if (jido) pt = one(pt + dt / 3000); p = pt - p < 0.0008 ? pt : p + (pt - p) * 0.24;
      const i = Math.round(p * N), h = Q[i]; if (h.k !== oto) { oto = h.k; if (h.k % 2 === 0) env.play('sa', 0.85 + h.k * 0.03); }
      const q = Q[Math.min(N, i + 6)], a = one(p * 14); K.x = lerp(K.x, h.x + (d.to[0] - Q[N].x) * one(p * 8 - 7), 0.45 + 0.4 * a); K.y = lerp(K.y, h.y - d.han, 0.45 + 0.4 * a); K.r = lerp(K.r, p >= 1 ? 0 : Math.max(-0.5, Math.min(0.5, (q.x - h.x) * 0.014)), 0.2);
      if (p >= 1 && Math.abs(K.r) < 0.02) owari(); return;
    }
    const b = performance.now() / 1000; K.x += (T.x + 10 * Math.sin(b * 1.7) - K.x) * 0.2; K.y += (T.y + 8 * Math.sin(b * 2.3) - K.y) * 0.2; K.r = lerp(K.r, Math.max(-0.5, Math.min(0.5, (T.x - K.x) * 0.006 + 0.07 * Math.sin(b * 2))), 0.2);
    if (ph === 0 && jido && Math.hypot(T.x - K.x, T.y - K.y) < 40) agatta();
    O[0].x = K.x - Math.sin(K.r) * d.han; O[0].y = K.y + Math.cos(K.r) * d.han;
    for (let i = 1; i < O.length; i++) { const a = O[i - 1], e = O[i]; e.x += -2.2 + 1.4 * Math.sin(b * 4 - i * 0.7); e.y += 4; if (e.y > 914) e.y = 914; const l = Math.hypot(e.x - a.x, e.y - a.y) || 1; e.x = a.x + (e.x - a.x) / l * 15; e.y = a.y + (e.y - a.y) / l * 15; }
  }
  function kaku() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 864, 864); g.globalAlpha = kie;
    if (ph === 2) {
      const i1 = Math.round(p * N), i0 = p >= 1 ? i1 : i1 - NOBI; m.setTransform(S, 0, 0, S, 0, 0); for (; kaita <= i0; kaita++) ato(m, kaita, Q[kaita].w); g.drawImage(M, 0, 0); g.setTransform(S, 0, 0, S, 0, 0); for (let i = kaita; i <= i1; i++) ato(g, i, Q[i].w * Math.max(0.1, io(one((i1 - i) / NOBI))));
    }
    g.setTransform(S, 0, 0, S, 0, 0); const bx = K.x + 2, by = K.y - 6, jx = lerp(TE[0], bx, 0.5), jy = lerp(TE[1], by, 0.5);
    g.strokeStyle = 'rgba(48,54,64,.72)'; g.lineWidth = 2; g.beginPath(); if (p >= 1) for (const q of ITO) g.lineTo(q[0], q[1]); else { g.moveTo(TE[0], TE[1]); g.quadraticCurveTo(jx - 46 * one((TE[1] - by) / 500), jy + 26, bx, by); } g.stroke();
    const ki = ph === 2 ? 1 - one(p * 9) : 1, t = ph === 2 ? Q[Math.round(p * N)] : null; g.strokeStyle = '#3a404c'; g.lineJoin = g.lineCap = 'round';
    if (t) { g.lineWidth = 4; g.beginPath(); g.moveTo(K.x - Math.sin(K.r) * d.han, K.y + Math.cos(K.r) * d.han); g.lineTo(t.x, t.y); g.stroke(); }
    if (ki > 0) { g.globalAlpha = kie * ki; for (let i = 1; i < O.length; i++) { g.lineWidth = 6.5 - i * 0.3; g.beginPath(); g.moveTo(O[i - 1].x, O[i - 1].y); g.lineTo(O[i].x, O[i].y); g.stroke(); } g.globalAlpha = kie; }
    g.translate(K.x, K.y); g.rotate(K.r); g.drawImage(E, d.b[0] - d.to[0], d.b[1] - d.to[1], d.b[2], d.b[3]);
  }
  function koma(now) { if (!on) return; if (now - last < 30) { requestAnimationFrame(koma); return; } const dt = Math.min(60, now - last); last = now; ugoku(dt); if (!on) return; kaku(); if (now - ugoki > 7000 && !jido) { on = false; return; } requestAnimationFrame(koma); }
  const okosu = () => { ugoki = performance.now(); if (!on && ph < 3) { on = true; last = ugoki - 33; tako.style.visibility = 'hidden'; requestAnimationFrame(koma); } };
  function agatta() { if (ph) return; ph = 1; jido = 0; busy = true; T.x = Q[0].x + 60; T.y = Q[0].y - d.han - 10; okosu(); env.go(); }
  function owari() {
    ph = 3; on = false; K.x = d.to[0]; K.y = d.to[1]; K.r = 0; ph = 2; kaku(); ph = 3; env.go(); tako.style.visibility = '';
    const a = performance.now(), k = (now) => { kie = 1 - one((now - a - 240) / 240); if (kie > 0 && kie < 1) { ph = 2; kaku(); ph = 3; } if (kie > 0) requestAnimationFrame(k); else kesu(); }; requestAnimationFrame(k);
  }
  const kesu = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 864, 864); };
  return {
    ready() { busy = false; p0 = null; jido = 0; },
    down(step, x, y) { if (busy) return; p0 = [x, y]; t0 = { x: T.x, y: T.y }; if (step === 0) env.play('kaze', 0.9); },
    move(step, x, y) {
      if (busy || !p0) return;
      if (step === 0) { T.x = Math.max(90, Math.min(960, t0.x + (x - p0[0]) * 12)); T.y = Math.max(110, Math.min(838, t0.y + (y - p0[1]) * 12)); } else { ph = 2; pt = one(pt + Math.hypot(x - p0[0], y - p0[1]) / 170); p0 = [x, y]; }
      okosu();
    },
    up(step, x, y, was) { const ima = !!p0; p0 = null; if (ima && was && !busy) { if (step === 0) { if (T.y < 600) agatta(); else this.auto(0); } else if (pt > 0.3) this.auto(1); } return was; },
    auto(step) { if (busy) return; busy = true; jido = 1; if (step === 0) { env.play('kaze', 0.9); T.x = 620; T.y = 400; } else ph = 2; okosu(); },
    finish() { on = false; ph = 3; kesu(); tako.style.visibility = ''; },
  };
}
