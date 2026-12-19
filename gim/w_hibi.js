const K = 0.8, SZ = 864, C = [540, 520], R = 337, INK = '#1b1918', MB = [190, 170, 700, 700], TAU = Math.PI * 2;
const BU = { heiki: [15, 20, 190, 190, 110, 130], bikkuri: [205, 20, 190, 190, 300, 130], niko: [395, 20, 190, 190, 490, 130], kizuchi: [5, 232, 470, 420, 140, 370], kotsu: [630, 14, 400, 156, 830, 92], mishi: [510, 206, 540, 180, 780, 294], hiraita: [484, 396, 590, 206, 775, 498] };
const DAI0 = [540, 486, 1.25], DAI1 = [430, 936, 1];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), bane = (u) => (u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(11 * u)), rnd = (a, b) => a + Math.random() * (b - a);

const menseki = (P) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const naka = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
const fuchi = (P, x, y) => Math.min(...P.map((a, i) => { const b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], u = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(x - a[0] - dx * u, y - a[1] - dy * u); }));
function hashiru(P, h, a) {
  const pts = []; let p = h, s = Math.random() < 0.5 ? -1 : 1;
  for (let n = 0; n < 60; n++) {
    const b = a + s * rnd(0.16, 0.62), l = rnd(20, 54), q = [p[0] + Math.cos(b) * l, p[1] + Math.sin(b) * l]; let best = null; s = -s;
    for (let i = 0; i < P.length; i++) {
      const c = P[i], d = P[(i + 1) % P.length], rx = q[0] - p[0], ry = q[1] - p[1], sx = d[0] - c[0], sy = d[1] - c[1], k = rx * sy - ry * sx; if (Math.abs(k) < 1e-9) continue;
      const t = ((c[0] - p[0]) * sy - (c[1] - p[1]) * sx) / k, u = ((c[0] - p[0]) * ry - (c[1] - p[1]) * rx) / k;
      if (t > 1e-6 && t <= 1 && u >= 0 && u < 1 && (!best || t < best.t)) best = { t, i, u, at: [p[0] + rx * t, p[1] + ry * t] };
    }
    if (best) { pts.push(best.at); return { pts, i: best.i, u: best.u }; }
    pts.push(q); p = q;
  }
  return null;
}
function wakeru(P, h, muki) {
  const rs = muki.map((a) => hashiru(P, h, a)); if (rs.some((r) => !r)) return null; rs.sort((a, b) => a.i + a.u - b.i - b.u); const N = P.length;
  const P2 = rs.map((r, m) => {
    const q = rs[(m + 1) % rs.length], A = r.pts[r.pts.length - 1], B = q.pts[q.pts.length - 1], o = [[h[0], h[1], 1]]; r.pts.slice(0, -1).forEach((p) => o.push([p[0], p[1], 1])); o.push([A[0], A[1], P[r.i][2]]);
    if (!(q.i === r.i && q.u > r.u)) { let j = r.i; do { j = (j + 1) % N; o.push(P[j]); } while (j !== q.i); }
    o.push([B[0], B[1], 1]); q.pts.slice(0, -1).reverse().forEach((p) => o.push([p[0], p[1], 1])); return o;
  });
  return { P2, rs, min: Math.min(...P2.map(menseki)) };
}
const yoi = (P, h, n) => { let best = null; for (let i = 0; i < 60; i++) { const a = rnd(0, TAU), w = wakeru(P, h, n === 3 ? [a, a + rnd(1.8, 2.4), a + rnd(3.9, 4.5)] : [a, a + rnd(2.7, 3.6)]); if (w && (!best || w.min > best.min)) best = w; } return best; };
const eda = (p, a, n) => { const o = [p]; let q = p; for (let i = 0; i < n; i++) { const b = a + (i % 2 ? -1 : 1) * rnd(0.2, 0.6), l = rnd(16, 40); q = [q[0] + Math.cos(b) * l, q[1] + Math.sin(b) * l]; o.push(q); } return o; };

function hibi(g, pts, w0, w1, p) {
  const L = pts.length - 1, e = L * clamp(p, 0, 1); if (e <= 0) return; const l = [], r = [];
  for (let i = 0; i <= Math.ceil(e); i++) { const k = Math.min(i, e), j = Math.min(L - 1, Math.floor(k)), a = pts[j], b = pts[j + 1], u = k - j, x = mix(a[0], b[0], u), y = mix(a[1], b[1], u), o = pts[Math.max(0, j - (u ? 0 : 1))], d = Math.hypot(b[0] - o[0], b[1] - o[1]) || 1, w = (i >= e && p < 1 ? 0.4 : mix(w0, w1, k / L) * (i % 2 ? 1.18 : 0.8)) / 2, nx = -(b[1] - o[1]) / d * w, ny = (b[0] - o[0]) / d * w; l.push([x + nx, y + ny]); r.push([x - nx, y - ny]); }
  g.beginPath(); l.concat(r.reverse()).forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill();
}

export function create(env) {
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
  const [view, g] = sheet(SZ, SZ), box = document.createElement('div'), mae = env.layers[env.d.mae], img = env.layers.mochi.querySelector('img'), bu = env.layers.bu.querySelector('img'), WAN = env.d.wan;
  view.className = 'nuri'; box.className = 'layer full'; box.appendChild(view); env.stage.insertBefore(box, mae && mae.parentElement === env.stage ? mae : null); g.imageSmoothingQuality = 'high';
  let T = 0, raf = 0, last = 0, P = [], uchi = [], suji = [], kake = null, aku = 0, te = null, ten = null, tobu = 0, owari = 0;
  const marui = () => Array.from({ length: 48 }, (_, i) => [C[0] + Math.cos(i / 48 * TAU) * R, C[1] + Math.sin(i / 48 * TAU) * R, 0]);
  const yomu = Promise.all([img, bu].map((i) => (i.decode ? i.decode().catch(() => {}) : 0)));

  function part(n, x, y, s = 1, r = 0, a = 1) { const [bx, by, w, h, cx, cy] = BU[n], k = bu.naturalWidth / 1080; if (!k || a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(r); g.scale(s, s); g.drawImage(bu, bx * k, by * k, w * k, h * k, bx - cx, by - cy, w, h); g.restore(); }
  const maru = (x, y, r, a, ry = r) => { g.fillStyle = 'rgba(80,36,8,' + a + ')'; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, TAU); g.fill(); };
  function omochi(c, t) { c.drawImage(img, ...MB); c.save(); c.beginPath(); c.arc(C[0], C[1], 330, 0, TAU); c.clip(); c.fillStyle = INK; for (const s of suji) hibi(c, s.p, s.w, s.e, seg(t, s.t, s.t + s.d)); c.restore(); }
  function kakera(Q) {
    const xs = Q.map((p) => p[0]), ys = Q.map((p) => p[1]), x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 14, w0 = Math.max(...xs) + 34 - x0, h0 = Math.max(...ys) + 46 - y0, [c, b] = sheet(w0 * K, h0 * K), cx = Q.reduce((s, p) => s + p[0], 0) / Q.length, cy = Q.reduce((s, p) => s + p[1], 0) / Q.length, dx = cx - C[0], dy = cy - C[1], l = Math.hypot(dx, dy) || 1;
    const michi = (ox, oy) => { b.beginPath(); Q.forEach((p) => b.lineTo(p[0] + ox, p[1] + oy)); b.closePath(); }; b.setTransform(K, 0, 0, K, -x0 * K, -y0 * K); b.lineJoin = 'round';
    michi(10, 30); b.fillStyle = 'rgba(80,24,8,.3)'; b.fill(); michi(0, 17); b.fillStyle = '#ddd5c4'; b.fill(); b.strokeStyle = INK; b.lineWidth = 11; b.stroke(); b.save(); michi(0, 0); b.clip(); b.fillStyle = '#fffdf7'; b.fillRect(x0, y0, w0, h0); omochi(b, 1e9); b.restore();
    b.fillStyle = INK; const N = Q.length, s0 = Math.max(0, Q.findIndex((p, i) => p[2] && !Q[(i + N - 1) % N][2])); let run = [];
    for (let i = 0; i <= N; i++) { const q = Q[(s0 + i) % N]; run.push(q); if (!q[2] || i === N) { if (run.length > 1) hibi(b, run, 11, 9, 1); run = []; } }
    return { c, x0, y0, w0, h0, cx, cy, hx: cx + dx / l * 74, hy: cy + dy / l * 74, r: Math.max(...Q.map((p) => Math.hypot(p[0] - cx, p[1] - cy))), m: rnd(0.05, 0.12) * (Math.random() < 0.5 ? -1 : 1), t: 0, wan: 0 };
  }
  function egaku() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SZ, SZ); g.setTransform(K, 0, 0, K, 0, 0); const u = uchi[uchi.length - 1], U0 = uchi[0], at = u ? T - u.t : -1;
    if (!kake) { const f = at > 0.13 ? Math.exp(-(at - 0.13) * 11) * Math.cos((at - 0.13) * 60) : 0, b = uchi.length > 2 && at > 0.35 ? Math.sin(T * 90) * 3.5 : 0; maru(C[0] + 10, C[1] + 26, 334, 0.3); g.save(); g.translate(C[0] + b, C[1] + f * 7); g.scale(1 + f * 0.022, 1 - f * 0.022); g.translate(-C[0], -C[1]); if (img.naturalWidth) omochi(g, T); g.restore(); }
    else {
      const e = bane(seg(T, aku, aku + 1.1));
      for (const k of kake.slice().sort((a, b) => a.t - b.t)) {
        let x = mix(k.cx, k.hx, e), y = mix(k.cy, k.hy, e), s = 1 + Math.sin(seg(T, aku, aku + 0.4) * Math.PI) * 0.06, r = k.m * e;
        if (te && te.k === k) { x = te.x; y = te.y; s = 1.04; k.from = [x, y]; }
        if (k.t) {
          const v = seg(T, k.t, k.t + 0.5), q = io(v), f = k.from || [x, y], W = WAN[k.wan], n = seg(T, k.t + 0.5, k.t + 1.3); x = mix(f[0], W[0], q); y = mix(f[1], W[1], q) - Math.sin(v * Math.PI) * 90; s = mix(1, Math.min(0.62, 106 / k.r), q) * (1 + 0.16 * Math.sin(v * Math.PI)); r += k.m * 2 * q;
          if (v >= 1) { for (const o of [0, 0.22]) { const z = seg(n, o, o + 0.7); if (z > 0 && z < 1) { g.strokeStyle = 'rgba(225,160,140,' + (1 - z) * 0.9 + ')'; g.lineWidth = 6 * (1 - z) + 1; g.beginPath(); g.ellipse(W[0], W[1], 56 + 46 * z, 54 + 44 * z, 0, 0, TAU); g.stroke(); } } y += Math.sin(n * 9) * 5 * (1 - n); s *= 1 + Math.sin(n * 9) * 0.05 * (1 - n); }
        }
        g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.drawImage(k.c, k.x0 - k.cx, k.y0 - k.cy, k.w0, k.h0); g.restore();
      }
    }
    const j = U0 ? seg(T, U0.t + 0.13, U0.t + 0.75) : 0, up = Math.sin(j * Math.PI), hop = owari ? Math.abs(Math.sin((T - owari) * 5)) * 26 * Math.exp(-(T - owari) * 0.8) : 0, x = mix(DAI0[0], DAI1[0], j), y = mix(DAI0[1], DAI1[1], j), s = mix(DAI0[2], DAI1[2], j);
    maru(x + 5, y + 78 * s, 62 * s * (1 - 0.4 * up), 0.28, 12 * s); part(owari ? 'niko' : j > 0 ? 'bikkuri' : 'heiki', x, y - up * 250 - hop, s, -j * TAU + Math.sin(T * 2) * 0.03);
    if (!U0) part('kizuchi', 398, 944, 0.8, -0.705);
    else if (!kake && at < 0.75) { const d = seg(at, 0, 0.13), k = 1 - d * d + io(seg(at, 0.26, 0.5)); part('kizuchi', u.x + 80 * k, u.y - 118 * k, 1 + 0.16 * k, 0.4 * k, 1 - seg(at, 0.5, 0.75)); }
    if (u && at > 0.13 && !kake) {
      const q = at - 0.13, b = seg(q, 0, 0.25); part(uchi.length > 2 ? 'mishi' : 'kotsu', 540, 100, bane(Math.min(1, q * 3)), -0.05, 1 - seg(q, 0.55, 0.8)); g.strokeStyle = INK; g.lineCap = 'round';
      if (b < 1) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + u.x, o = 96 + 60 * b, o2 = o + 38 * (1 - b); g.lineWidth = 12 * (1 - b); g.beginPath(); g.moveTo(u.x + Math.cos(a) * o, u.y + Math.sin(a) * o); g.lineTo(u.x + Math.cos(a) * o2, u.y + Math.sin(a) * o2); g.stroke(); }
    }
    if (kake && T - aku < 1.55) part('hiraita', 690, 893, bane(Math.min(1, (T - aku) * 2.4)), 0, 1 - seg(T, aku + 1.3, aku + 1.55));
  }

  function tataku(x, y) {
    const n = uchi.length, u = uchi[n - 1]; if (n > 2 || kake || (u && T - u.t < 0.3)) return; const m = Math.min(1, 258 / (Math.hypot(x - C[0], y - C[1]) || 1)); let h = [C[0] + (x - C[0]) * m, C[1] + (y - C[1]) * m];
    const kizu = (p, w, e, o, d) => suji.push({ p, w, e, t: T + 0.13 + o, d });
    if (n < 2) {
      let Q = P[0]; if (n) for (let i = 0; i < 900; i++) { const r = Math.sqrt(i) * 15, q = [h[0] + Math.cos(i * 2.4) * r, h[1] + Math.sin(i * 2.4) * r]; if (Math.hypot(q[0] - C[0], q[1] - C[1]) > 262) continue; const f = P.find((c) => menseki(c) > Math.PI * R * R * 0.3 && naka(c, ...q) && fuchi(c, ...q) > 30); if (f) { h = q; Q = f; break; } }
      const w = yoi(Q, h, n ? 2 : 3); if (!w) return; P = P.filter((c) => c !== Q).concat(w.P2);
      for (const r of w.rs) { const z = [h].concat(r.pts); kizu(z, 17, 8, 0, 0.3); for (let i = 1; i < z.length - 1; i++) if (Math.random() < 0.42) kizu(eda(z[i], Math.atan2(z[i][1] - h[1], z[i][0] - h[0]) + (Math.random() < 0.5 ? -1 : 1) * rnd(0.6, 1.2), 2 + Math.floor(rnd(0, 3))), 7, 1, 0.3 * i / z.length, 0.22); }
    } else for (let i = 0; i < 7; i++) kizu(eda(h, i / 7 * TAU + rnd(-0.2, 0.2), 3 + Math.floor(rnd(0, 4))), 13, 1, 0, 0.3);
    uchi.push({ x: h[0], y: h[1], t: T, on: false });
  }
  function tsugi() {
    if (uchi.length !== 1) { tataku(C[0] + rnd(-130, 130), C[1] + rnd(-40, 150)); return; }
    const c = P.slice().sort((a, b) => menseki(b) - menseki(a))[0]; tataku(c.reduce((s, q) => s + q[0], 0) / c.length, c.reduce((s, q) => s + q[1], 0) / c.length);
  }
  function hiraku() {
    kake = P.map(kakera); let best = 1e9, b = null; aku = T; env.stage.removeEventListener('pointerdown', osu);
    const narabi = (a, r) => { if (!r.length) { const s = a.reduce((v, w, i) => v + Math.hypot(kake[i].cx - WAN[w][0], kake[i].cy - WAN[w][1]), 0); if (s < best) { best = s; b = a; } } r.forEach((w) => narabi(a.concat(w), r.filter((q) => q !== w))); };
    narabi([], [0, 1, 2, 3]); kake.forEach((k, i) => { k.wan = b[i]; });
  }
  function osu(e) { const b = env.stage.getBoundingClientRect(); tataku((e.clientX - b.left) / b.width * 1080, (e.clientY - b.top) / b.height * 1080); }
  function hajimeru(p) { if (uchi.length) return; P = [marui()]; env.stage.addEventListener('pointerdown', osu); if (p) tataku(p[0], p[1]); else tsugi(); ugokasu(); }

  function ugokasu() { if (raf) return; last = performance.now(); raf = requestAnimationFrame(koma); }
  function koma(n) {
    raf = requestAnimationFrame(koma); if (n - last < 30) return; T += document.hidden ? 0 : Math.min(0.06, (n - last) / 1000); last = n; const u = uchi[uchi.length - 1];
    if (u && !u.on && T - u.t >= 0.13) { u.on = true; env.play('kotsu', 0.92 + uchi.length * 0.1); if (uchi.length === 1) env.play('pyon', 1.2); env.play(uchi.length > 2 ? 'garasu' : 'kachi', 0.8); }
    if (!kake && u) { if (uchi.length < 3 && T - u.t > 1.25) tsugi(); else if (uchi.length > 2 && T - u.t > 0.95) { hiraku(); env.play('pon', 0.9); env.play('hakoake', 1.1); env.go(); } }
    if (tobu && !owari) { let all = true; for (const k of kake) { if (!k.ok && T >= k.t + 0.5) { k.ok = true; env.play('mizu', 1 + 0.12 * k.wan); } all = all && k.ok; } if (all) { owari = T; env.play('poyon', 1.2); env.go(); } }
    egaku(); if ((kake && !tobu && !te && T - aku > 1.6) || (owari && T - owari > 6)) { cancelAnimationFrame(raf); raf = 0; }
  }
  function okuru(k0) { tobu = T; te = null; kake.sort((a, b) => (b === k0) - (a === k0)); kake.forEach((k, i) => { k.t = T + 0.01 + i * 0.3; }); env.play('fuwa', 1.1); ugokasu(); }
  const dore = ([x, y]) => kake.slice().sort((a, b) => Math.hypot(a.hx - x, a.hy - y) - Math.hypot(b.hx - x, b.hy - y))[0];
  yomu.then(() => { if (!raf && !kake) egaku(); });
  return {
    down(step, x, y) { ten = [x * 10.8, y * 10.8]; te = null; },
    move(step, x, y) { if (!step || !kake || tobu || !ten) return; if (!te) { te = { k: dore(ten) }; env.play('poyon', 1.3); ugokasu(); } te.x = te.k.hx + x * 10.8 - ten[0]; te.y = te.k.hy + y * 10.8 - ten[1]; },
    up(step, x, y, was) {
      if (!step) { if (uchi.length) return true; if (was) hajimeru([x * 10.8, y * 10.8]); return was; }
      if (!kake || tobu) return true; if (!te) return false;
      const k = te.k, d = WAN.map((w, i) => [Math.hypot(w[0] - x * 10.8, w[1] - y * 10.8), i]).sort((a, b) => a[0] - b[0])[0]; if (d[0] < 230) { kake.find((q) => q.wan === d[1]).wan = k.wan; k.wan = d[1]; } okuru(k); return true;
    },
    auto(step) { if (!step) hajimeru(ten); else if (kake && !tobu) okuru(ten ? dore(ten) : kake[0]); },
    finish() { cancelAnimationFrame(raf); yomu.then(() => { P = [marui()]; uchi = []; suji = []; [[470, 560], [640, 430], [520, 470]].forEach(([x, y]) => { tataku(x, y); T += 2; }); hiraku(); T += 3; tobu = T; kake.forEach((k) => { k.t = T; }); T += 3; owari = T - 20; egaku(); }); },
  };
}
