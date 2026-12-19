const K = 0.8, SZ = 864, KX = 250, KY = 225, KW = 580, KH = 660, IN = [286, 296, 794, 800], W0 = 7, W1 = 26, INK = '#1b1918', SHIRO = '#fffdf7', IRO = [[244, 183, 58], [226, 84, 56], [84, 168, 146], [242, 160, 146]], U = 5;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), bane = (u) => (u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(11 * u));
const KE = [0.5, 0.95, 0.35, 1.2, 0.7, 0.3, 0.85];
const REN = [[318, 344, 0.5], [566, 296, 0.39], [762, 240, 0.3], [900, 178, 0.235], [944, 116, 0.18], [872, 80, 0.14], [792, 68, 0.108], [728, 64, 0.084], [680, 66, 0.064]];
const HITO = [[0, 240, 236, 846, 0.1, 74], [240, 240, 236, 640, 0, 52], [480, 240, 224, 428, 0.18, 34]];
const en = (cx, cy, rx, ry, n, a0, da) => Array.from({ length: n + 1 }, (_, i) => [cx + Math.cos(a0 + i / n * da) * rx, cy + Math.sin(a0 + i / n * da) * ry]);
const TEHON = [en(540, 548, 196, 196, 60, -1.57, 6.5), en(462, 524, 42, 46, 12, 3.3, 2.85), en(618, 524, 42, 46, 12, 3.3, 2.85), en(540, 590, 106, 86, 16, 0.1, 2.95).concat([[490, 606], [540, 612], [600, 602], [650, 592]])];

const hajime = (x, y, t) => ({ p: [[x, y, W1 * 0.4, 0]], q: [x, y], m: [x, y], w: W1 * 0.5, sumi: 1, k: 0, v: 0, t });
function nobasu(s, x, y, t) {
  const dx = (x - s.q[0]) * 0.75, dy = (y - s.q[1]) * 0.75, l = Math.hypot(dx, dy); if (l < 4 || s.p.length > 1400) return;
  s.v = mix(s.v, l / Math.max(8, t - s.t), 0.4); s.t = t; s.sumi = Math.max(0, s.sumi - l / 5200);
  const w = mix(W1, W0, clamp(s.v / 3, 0, 1)) * (1 + 0.36 * Math.cos(2 * Math.atan2(dy, dx) - 3.4)) * (1 + 0.14 * Math.sin(s.sumi * 62)), w0 = s.w, k0 = s.k; s.w = mix(s.w, w, clamp(l / 50, 0.1, 0.6)); s.k = mix(s.k, clamp((1 - s.sumi) * 0.4 + (s.v - 1.8) * 0.2, 0, 0.72), 0.3);
  const c = s.q, e = [c[0] + dx, c[1] + dy], m = [(c[0] + e[0]) / 2, (c[1] + e[1]) / 2], n = Math.max(1, Math.ceil(Math.hypot(m[0] - s.m[0], m[1] - s.m[1]) / 6));
  for (let i = 1; i <= n; i++) { const u = i / n, v = 1 - u; s.p.push([v * v * s.m[0] + 2 * u * v * c[0] + u * u * m[0], v * v * s.m[1] + 2 * u * v * c[1] + u * u * m[1], mix(w0, s.w, u), mix(k0, s.k, u)]); }
  s.q = e; s.m = m;
}
function owari(s) {
  const a = s.p[Math.max(0, s.p.length - 4)], [x, y, w, k] = s.p[s.p.length - 1], l = Math.hypot(x - a[0], y - a[1]);
  if (s.p.length < 3) s.p.push([x + 5, y + 6, W1 * 0.95, 0], [x + 9, y + 13, W1 * 0.8, 0], [x + 10, y + 20, 3, 0]);
  else if (s.v > 0.5 && l > 0) for (let i = 1; i <= 6; i++) s.p.push([x + (x - a[0]) / l * i * w * 0.4, y + (y - a[1]) / l * i * w * 0.4, w * (1 - i / 6.2), k]);
  else s.p.push([x + 1, y + 1, w * 1.1, 0]);
}
function sen(g, p, i0 = 1) {
  g.beginPath(); if (i0 === 1) g.arc(p[0][0], p[0][1], p[0][2] / 2, 0, 7);
  for (let i = i0; i < p.length; i++) {
    const a = p[i - 1], b = p[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l / 2, ny = dx / l / 2;
    const obi = (s, e) => { g.moveTo(a[0] + nx * a[2] * s, a[1] + ny * a[2] * s); g.lineTo(b[0] + nx * b[2] * s, b[1] + ny * b[2] * s); g.lineTo(b[0] + nx * b[2] * e, b[1] + ny * b[2] * e); g.lineTo(a[0] + nx * a[2] * e, a[1] + ny * a[2] * e); g.closePath(); };
    if (b[3] < 0.12) { obi(-1, 1); g.moveTo(b[0] + b[2] / 2, b[1]); g.arc(b[0], b[1], b[2] / 2, 0, 7); } else for (let k = 0; k < 7; k++) if (b[3] + 0.16 * Math.sin(i * 0.5 + k * 2.1) < KE[k]) obi(k * 2 / 7 - 1, (k + 1.2) * 2 / 7 - 1);
  }
  g.fill();
}

export function create(env) {
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
  const [view, g] = sheet(SZ, SZ), [sumi, sg] = sheet(KW * K, KH * K), box = document.createElement('div'), m = env.layers[env.d.mae], kami = env.layers.tako.querySelector('img'), hito = env.layers.hito.querySelector('img');
  view.className = 'nuri'; box.className = 'layer full'; box.appendChild(view); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null); g.imageSmoothingQuality = 'high';
  sg.setTransform(K, 0, 0, K, -KX * K, -KY * K); sg.fillStyle = INK;
  let S = [], now = null, from = null, ten = null, busy = false, timer = 0, raf = 0, iro = null, naka = [540, 548], tk = null, dy0 = 0;
  function run(dur, f, end) { let t = 0, last = performance.now(); cancelAnimationFrame(raf); const job = (n) => { raf = requestAnimationFrame(job); if (n - last < 30) return; t += document.hidden ? 0 : Math.min(0.06, (n - last) / 1000); last = n; f(Math.min(t, dur)); if (t >= dur) { cancelAnimationFrame(raf); if (end) end(); } }; raf = requestAnimationFrame(job); }
  const hajimeru = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SZ, SZ); g.setTransform(K, 0, 0, K, 0, 0); };
  function temoto(u = 0, dy = 0) {
    hajimeru(); g.translate(0, dy); if (kami.naturalWidth) g.drawImage(kami, KX, KY, KW, KH);
    if (iro && u > 0) { g.save(); g.beginPath(); g.arc(naka[0], naka[1], 20 + 620 * u, 0, 7); g.clip(); g.globalAlpha = Math.min(1, u * 1.6); g.drawImage(iro, KX + 5, KY + 6, KW, KH); g.restore(); }
    g.drawImage(sumi, KX, KY, KW, KH);
  }
  function nuru() {
    const N = KW / U, M = KH / U, [, a] = sheet(N, M); a.drawImage(sumi, 0, 0, N, M); const im = a.getImageData(0, 0, N, M), px = im.data, ban = new Int16Array(N * M), kabe = (i) => px[i * 4 + 3] > 70, hiro = [0, 0];
    const hirogeru = (i0, n) => { const st = [i0]; ban[i0] = n; let c = 0; while (st.length) { const i = st.pop(), x = i % N; c++; for (const [j, ok] of [[i - 1, x > 0], [i + 1, x < N - 1], [i - N, i >= N], [i + N, i < N * M - N]]) if (ok && !ban[j] && !kabe(j)) { ban[j] = n; st.push(j); } } return c; };
    hirogeru(0, 1); for (let i = 0; i < N * M; i++) if (!ban[i] && !kabe(i)) hiro.push(hirogeru(i, hiro.length));
    const jun = hiro.map((c, n) => [c, n]).filter(([c, n]) => n > 1 && c > 26).sort((p, q) => q[0] - p[0]), bango = {}; jun.forEach(([, n], i) => { bango[n] = IRO[i < 2 ? i : 1 + i % 3]; });
    for (let i = 0; i < N * M; i++) { let n = ban[i]; if (!n) for (const j of [i - 1, i + 1, i - N, i + N]) if (bango[ban[j]]) n = ban[j]; const c = bango[n], o = i * 4; if (c) { px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 214 + 34 * Math.sin(i % N * 0.21 + n) * Math.sin(i / N * 0.17); } else px[o + 3] = 0; }
    a.putImageData(im, 0, 0); iro = a.canvas;
    const ps = S.flatMap((s) => s.p), xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]); naka = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
    if (!jun.length) { const r = 170, x = clamp(naka[0], IN[0] + r, IN[2] - r), y = clamp(naka[1], IN[1] + r, IN[3] - r), [c, b] = sheet(KW * K, KH * K); b.setTransform(K, 0, 0, K, -KX * K, -KY * K); b.fillStyle = 'rgb(' + IRO[1] + ')'; b.beginPath(); for (let i = 0; i <= 40; i++) { const q = i / 40 * 6.283; b.lineTo(x + Math.cos(q) * (r + 4 * Math.sin(q * 3)), y + Math.sin(q) * (r + 4 * Math.cos(q * 2))); } b.fill(); iro = c; }
  }
  function shimiru() {
    busy = true; clearTimeout(timer); nuru(); env.play('nijimi');
    run(1, (t) => temoto(io(t)), () => { const [c, b] = sheet(KW * K, KH * K); b.drawImage(kami, 0, 0, c.width, c.height); b.drawImage(iro, 5 * K, 6 * K, c.width, c.height); b.drawImage(sumi, 0, 0); tk = c; busy = false; env.play('kirarin'); env.go(); });
  }

  function tako(x, y, s, r, t) {
    g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s);
    for (const e of [-1, 1]) for (const [w, c] of [[34, INK], [20, e < 0 ? '#d9472f' : '#f2b632']]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(e * 230 + Math.sin(t * 3.2 - i * 0.7 + e) * i * 5 - i * 7, KH / 2 - 10 + i * 27); g.stroke(); }
    g.drawImage(tk, -KW / 2, -KH / 2, KW, KH); g.restore();
  }
  const ito = (p, q, sag, w) => { g.strokeStyle = INK; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo((p[0] + q[0]) / 2 + sag * 0.4, (p[1] + q[1]) / 2 + sag, q[0], q[1]); g.stroke(); };
  function sora(t) {
    hajimeru(); const u = seg(t, 0, 1.45), e = io(u), yu = Math.exp(-Math.max(0, t - 4) * 0.12), n1 = 1 - e;
    const P = REN.map(([x, y, s], i) => { const a = bane(seg(t, 1.55 + i * 0.13, 2.35 + i * 0.13)), q = REN[Math.max(0, i - 1)]; return [mix(q[0], x, a) + Math.sin(t * 1.5 - i * 0.8) * 5 * yu, mix(q[1], y, a) + Math.cos(t * 1.9 - i * 0.7) * (9 - i * 0.6) * yu, i ? s * a : s, 0.05 * Math.sin(t * 1.7 - i * 0.6) * yu + 0.1]; });
    P[0] = [n1 * n1 * 540 + 2 * n1 * e * 900 + e * e * P[0][0], n1 * n1 * (555 + dy0) + 2 * n1 * e * -190 + e * e * P[0][1], mix(1, REN[0][2], io(seg(t, 0.1, 1.45))), mix(0, P[0][3], e) + Math.sin(u * 3.14) * 0.5];
    const H = HITO.map(([, , , x, o, up], i) => { const a = seg(t, 0.65 + o, 1.95 + o), b = 1 - (1 - a) * (1 - a), f = seg(t, 3.1 + i * 0.13, 3.7 + i * 0.13), v = Math.abs(Math.sin(t * 11 + i * 1.3)) * 15 * (1 - f); return [mix(x - 900, x, b), 1012 - v - up * bane(f) - Math.sin(t * 2.2 - i * 0.7) * 6 * f * yu, Math.sin(t * 11 + i) * 0.03 * (1 - f) - 0.1 * io(f) + 0.05 * Math.sin(t * 5 + i) * f * yu, f]; });
    if (t > 0.7) { const h = H[0], c = Math.cos(h[2]), s = Math.sin(h[2]), te = [h[0] - 54 * c + 186 * s, h[1] - 186 * c - 54 * s]; ito([P[0][0] + 10, P[0][1] + 20], te, mix(120, 34, seg(t, 1, 3.2)), 3.6); for (let i = 1; i < P.length; i++) if (t > 1.6 + i * 0.13) ito(P[i - 1], P[i], 10, 2.6 - i * 0.18); }
    for (let i = P.length - 1; i >= 0; i--) if (P[i][2] > 0.01) tako(...P[i], t);
    const k = hito.naturalWidth / 720; if (k && t > 0.6) HITO.forEach(([sx, w, fy], i) => { const [x, y, r, f] = H[i]; g.fillStyle = 'rgba(96,66,20,' + (0.3 - 0.14 * f) + ')'; g.beginPath(); g.ellipse(x, 1018, 66 - 18 * f, 9, 0, 0, 7); g.fill(); g.save(); g.translate(x, y); g.rotate(r); g.drawImage(hito, sx * k, 0, w * k, hito.naturalHeight, -w / 2, -fy, w, 250); g.restore(); });
  }
  function ageru() {
    if (busy) return; busy = true; env.go(); env.play('kaze', 1.1); const kai = new Set(), one = (k, on, n, p) => { if (on && !kai.has(k)) { kai.add(k); env.play(n, p); } };
    run(26, (t) => { one('a', t > 0.72, 'nori', 1.1); REN.forEach((_, i) => { if (i) one(i, t > 1.6 + i * 0.13, 'pop', 0.8 + i * 0.09); }); one('b', t > 3.1, 'pyon', 0.9); one('c', t > 3.3, 'pyon', 1.1); one('d', t > 3.45, 'pyon', 1.35); sora(t); });
  }

  function hiku(L2, end) {
    const all = L2.flatMap((p, i) => p.map((q) => [i, q])); let n = 0, s = null, li = -1; env.play('pen');
    const susumu = (to) => { for (; n < to; n++) { const [i, q] = all[n]; if (i !== li) { if (s) { const i0 = s.p.length; owari(s); sen(sg, s.p, i0); } s = hajime(q[0], q[1], n * 18); S.push(s); li = i; if (i) env.play('pen', 1 + i * 0.06); } else { const i0 = s.p.length; nobasu(s, q[0], q[1], n * 18); if (s.p.length > i0) sen(sg, s.p, i0); } } if (n >= all.length && s) { const i0 = s.p.length; owari(s); sen(sg, s.p, i0); s = null; } };
    if (!end) { susumu(all.length); return; } run(2.1, (t) => { susumu(Math.round(t / 2.1 * all.length)); temoto(); }, end);
  }
  const naka2 = (x, y) => [clamp(x * 10.8, IN[0], IN[2]), clamp(y * 10.8, IN[1], IN[3])];
  if (kami.decode) kami.decode().then(() => { if (!S.length && !tk) temoto(); }).catch(() => {});
  return {
    down(step, x, y) { from = busy ? null : step ? [x, y] : naka2(x, y); },
    move(step, x, y) {
      if (!from || busy) return;
      if (step) { dy0 = clamp((y - from[1]) * 10.8, -150, 24); temoto(1, dy0); if (dy0 < -118) ageru(); return; }
      clearTimeout(timer); const t = performance.now(); if (!now) { now = hajime(from[0], from[1], t); S.push(now); env.play('pen'); }
      const i0 = now.p.length, v = now.sumi; nobasu(now, ...naka2(x, y), t); if (now.p.length > i0) { sen(sg, now.p, i0); temoto(); }
      if (Math.floor(now.sumi * 9) < Math.floor(v * 9)) env.play('pen', 0.95 + (1 - now.sumi) * 0.2);
    },
    up(step, x, y, was) {
      if (busy) return true; if (step) { if (was) ageru(); return was; }
      const p = from; from = null; if (!now && !S.length) return false;
      if (!now && p) { if (ten && Math.hypot(p[0] - ten[0], p[1] - ten[1]) < 60) return true; ten = p; now = hajime(p[0], p[1], 0); S.push(now); } else ten = null;
      if (now) { const i0 = now.p.length; owari(now); sen(sg, now.p, i0); temoto(); now = null; }
      clearTimeout(timer); timer = setTimeout(shimiru, 1500); return true;
    },
    auto(step) { if (busy) return; if (step) { ageru(); return; } if (S.length) { shimiru(); return; } busy = true; hiku(TEHON, shimiru); },
    finish() { clearTimeout(timer); cancelAnimationFrame(raf); Promise.all([kami, hito].map((i) => (i.decode ? i.decode().catch(() => {}) : 0))).then(() => { if (!S.length) hiku(TEHON); if (!tk) { nuru(); const [c, b] = sheet(KW * K, KH * K); b.drawImage(kami, 0, 0, c.width, c.height); b.drawImage(iro, 5 * K, 6 * K, c.width, c.height); b.drawImage(sumi, 0, 0); tk = c; } sora(30); }); },
  };
}
