const K = 0.8, SZ = 864, JI = 846, LEG = 84, W0 = 7, W1 = 26, INK = '#1b1918', SHIRO = '#fffdf7';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), bane = (u) => (u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(11 * u));
const KE = [0.5, 0.95, 0.35, 1.2, 0.7, 0.3, 0.85];
const TEHON = Array.from({ length: 150 }, (_, i) => { const a = 2.6 + i * 0.134, r = 168 - i * 0.96, b = 13 * Math.sin(i * 0.66); return [385 + Math.cos(a) * (r * 1.32 + b), 560 + Math.sin(a) * (r * 0.86 + b)]; });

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
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
  const [view, g] = sheet(SZ, SZ), [kami, kg] = sheet(SZ, SZ), box = document.createElement('div'), m = env.layers[d.mae], kao = env.layers[d.atama].querySelector('img');
  view.className = 'nuri'; box.className = 'layer full'; box.appendChild(view); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null); view.style.transformOrigin = '50% 78%';
  kg.scale(K, K); kg.fillStyle = INK;
  let S = [], now = null, from = null, ten = null, busy = false, B = null, timer = 0, raf = 0, job = null;
  function run(dur, f, end) { let t = 0, last = performance.now(); cancelAnimationFrame(raf); job = (n) => { raf = requestAnimationFrame(job); if (n - last < 30) return; t += document.hidden ? 0 : Math.min(0.06, (n - last) / 1000); last = n; f(Math.min(t, dur)); if (t >= dur) { cancelAnimationFrame(raf); if (end) end(); } }; raf = requestAnimationFrame(job); }
  const hito = () => { const done = new Set(); return (k, on, f) => { if (on && !done.has(k)) { done.add(k); f(); } }; };
  const miseru = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SZ, SZ); g.drawImage(kami, 0, 0); };
  const kesu = () => { const l = env.layers[d.shita]; l.style.transition = 'opacity .35s'; l.style.opacity = '0'; };

  function tsukuru() {
    const all = S.flatMap((s) => s.p), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const r = Math.max(34, (180 - Math.min(x1 - x0, y1 - y0)) / 2), w0 = x1 - x0 + r * 2, h0 = y1 - y0 + r * 2, s = clamp(Math.min(500 / w0, 350 / h0), 0.2, Math.max(1, Math.min(1.5, 250 / w0))), pad = 30, w = w0 * s + pad * 2, h = h0 * s + pad * 2;
    const put = (c) => { c.setTransform(K * s, 0, 0, K * s, K * (pad + (r - x0) * s), K * (pad + (r - y0) * s)); c.lineJoin = c.lineCap = 'round'; };
    const [ke, wg] = sheet(w * K, h * K), [mo, mg] = sheet(w * K, h * K);
    const moko = (col, e) => { wg.fillStyle = wg.strokeStyle = col; for (const { p } of S) { wg.beginPath(); p.forEach((q, i) => (i ? wg.lineTo(q[0], q[1]) : wg.moveTo(q[0], q[1]))); wg.lineWidth = r * 1.74 + e * 2; wg.stroke(); wg.fill(); let run = 1e9; p.forEach((q, i) => { if (i) run += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]); if (run < r * 0.95) return; run = 0; wg.beginPath(); wg.arc(q[0], q[1], r * (0.94 + 0.07 * Math.sin(i * 1.7)) + e, 0, 7); wg.fill(); }); } };
    put(wg); moko('#a59b90', 4.5 / s); moko(SHIRO, 0); wg.setTransform(1, 0, 0, 1, 0, 0); wg.globalCompositeOperation = 'source-atop'; const gr = wg.createLinearGradient(0, h * K * 0.55, 0, h * K); gr.addColorStop(0, 'rgba(214,180,160,0)'); gr.addColorStop(1, 'rgba(206,168,150,.5)'); wg.fillStyle = gr; wg.fillRect(0, 0, w * K, h * K);
    put(mg); mg.fillStyle = INK; for (const { p } of S) sen(mg, p);
    const N = 60, [, lg] = sheet(N, N); lg.drawImage(ke, 0, 0, N, N); const im = lg.getImageData(0, 0, N, N).data, col = (u) => { const i = clamp(Math.round((pad + (w - pad * 2) * u) / w * N), 0, N - 1); let a = -1, b = 0; for (let j = 0; j < N; j++) if (im[(j * N + i) * 4 + 3] > 90) { if (a < 0) a = j; b = j; } return [a / N * h - h / 2, (b + 1) / N * h - h / 2]; };
    const bw = w - pad * 2, bh = h - pad * 2, cx = (x0 + x1) / 2, right = Math.min(596, cx + bw / 2), nx = Math.max(60 + bw / 2, right - bw / 2);
    const hip = [0.2, 0.36, 0.64, 0.82].map((u) => [(u - 0.5) * bw, Math.max(bh * 0.1, col(u)[1] - 16)]), c9 = col(0.9);
    B = { ke, mo, w, h, bw, bh, from: [cx, (y0 + y1) / 2, 1 / s], x: nx, hip, atama: [bw / 2 - 26, clamp(c9[0] + 34, -bh / 2 + 10, bh * 0.2)], shippo: [-bw / 2 + 8, (col(0.06)[0] + col(0.06)[1]) / 2] };
  }
  function hitsuji({ x, dy = 0, t = 0, a = [1, 1, 1], sy = 1, rot = 0, kn = 0, kt = 0, kdy = 0, cho = 0, jit = 0 }) {
    g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080);
    const b = JI - 6 - LEG * t + dy, cy = b - B.bh / 2 * sy, P = (q) => [x + q[0] * (2 - sy), cy + q[1] * sy];
    if (dy > -2) { g.fillStyle = 'rgba(62,90,36,.26)'; g.beginPath(); g.ellipse(x + 20, JI + 8, B.bw * 0.52 + 30, 15, 0, 0, 7); g.fill(); }
    g.fillStyle = INK;
    [1, 3, 0, 2].forEach((i, j) => {
      const [hx, hy] = P(B.hip[i]), gy = JI - (j < 2 ? 9 : 0) + dy, u = a[0]; if (u <= 0.02) return;
      const kx = mix(hx + 34, hx + (i > 1 ? 5 : -5), t), ky = mix(gy - 22, (hy + gy) / 2, t), fx = mix(hx + 84, hx + 2, t), fy = mix(gy - 7, gy, t), q = [];
      for (let k = 0; k <= 12; k++) { const v = k / 12 * u, n = 1 - v; q.push([n * n * hx + 2 * n * v * kx + v * v * fx, n * n * hy + 2 * n * v * ky + v * v * fy, k > 10 ? 23 : 21 - k * 0.75, 0]); }
      sen(g, q);
    });
    if (a[2] > 0.02) { const [sx, sy2] = P(B.shippo), z = a[2], q = []; g.fillStyle = SHIRO; g.beginPath(); g.arc(sx - 12 * z, sy2, 24 * z, 0, 7); g.fill(); g.fillStyle = INK; for (let k = 0; k <= 14; k++) { const v = 5.2 - k * 0.27; q.push([sx - 12 * z + Math.cos(v) * 25 * z, sy2 + Math.sin(v) * 25 * z, (4 + 7 * Math.sin(k / 14 * 3.1)) * z, 0]); } sen(g, q); }
    g.save(); g.translate(x, cy); g.rotate(rot); g.scale(2 - sy, sy); g.drawImage(B.ke, -B.w / 2, -B.h / 2, B.w, B.h); if (jit) g.rotate(jit); g.drawImage(B.mo, -B.w / 2, -B.h / 2, B.w, B.h); g.restore();
    if (a[1] > 0.02) {
      const [ax, ay] = P(B.atama), hx = ax + mix(26, 0, t), hy = mix(Math.max(ay, JI - 94), ay, t) + kdy + dy * 0.2, z = 0.92 * a[1], W = kao.naturalWidth / 3, H = kao.naturalHeight;
      g.save(); g.translate(hx, hy); g.rotate(mix(0.1, 0, t) + kt); g.scale(z, z); if (W) g.drawImage(kao, kn * W, 0, W, H, -160, -160, 320, 300);
      if (cho > 0.02) { g.globalAlpha = 0.9; g.fillStyle = '#eef6f4'; g.strokeStyle = INK; g.lineWidth = 4.5; g.beginPath(); g.ellipse(20 + cho * 30, 46 + cho * 12, 4 + cho * 33, 4 + cho * 31, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(10 + cho * 30, 34 + cho * 12, cho * 8, cho * 5, -0.6, 0, 7); g.fill(); }
      g.restore();
    }
  }
  const neru = (t) => hitsuji({ x: B.x, sy: 1 + 0.018 * Math.sin(t * 2.1), kdy: -3 * Math.sin(t * 2.1), cho: 0.55 + 0.45 * Math.sin(t * 2.1 - 1.2) });

  function naru() {
    busy = true; clearTimeout(timer); tsukuru(); const one = hito(), [fx, fy, fs] = B.from; env.play('nijimi');
    run(2.5, (t) => {
      if (t < 0.95) {
        const f = seg(t, 0.55, 0.95), u = f * f, w = Math.sin(t * 46) * 0.05 * seg(t, 0.2, 0.5) * (1 - f), s = mix(fs, 1, u), y = mix(fy, JI - 6 - B.bh / 2, u), k = io(seg(t, 0, 0.45));
        g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); g.save(); g.translate(mix(fx, B.x, u), y); g.rotate(w); g.scale(s, s); g.save(); g.globalAlpha = k; g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); g.drawImage(B.ke, -B.w / 2, -B.h / 2, B.w, B.h); g.restore(); g.drawImage(B.mo, -B.w / 2, -B.h / 2, B.w, B.h); g.restore(); return;
      }
      one('a', true, () => env.play('land')); one('b', t > 1.2, () => env.play('pop', 1.2)); one('c', t > 1.42, () => env.play('poyon', 1.1)); one('d', t > 1.7, () => env.play('pop', 0.9));
      hitsuji({ x: B.x, sy: 1 - 0.2 * Math.exp(-5 * (t - 0.95)) * Math.cos(15 * (t - 0.95)), a: [bane(seg(t, 1.42, 2.1)), bane(seg(t, 1.7, 2.4)), bane(seg(t, 1.2, 1.8))] });
    }, () => { busy = false; env.go(); run(14, neru); });
  }
  function okiru() {
    if (busy) return; busy = true; const one = hito(); env.play('pop', 1.5);
    run(3, (t) => {
      const a = seg(t, 0.5, 0.75) * (1 - seg(t, 1.25, 1.45)), up = seg(t, 1.62, 2.2), st = bane(up), kn = t < 0.16 ? 0 : a > 0.4 ? 1 : 2, sh = seg(t, 2.25, 2.4) * (1 - seg(t, 2.7, 2.95));
      one('a', t > 0.5, () => env.play('fuwa', 0.9)); one('b', t > 1.62, () => env.play('pyon', 0.8)); one('c', t > 2.3, () => env.play('sa', 1.2));
      hitsuji({ x: B.x, t: Math.max(0, st), sy: 1 - 0.2 * Math.sin(seg(t, 1.42, 1.68) * 3.14) + 0.1 * Math.sin(up * 3.14) + 0.03 * a, kn, kt: -0.2 * a + 0.1 * Math.sin(t * 40) * sh, kdy: -34 * a - 12 * Math.sin(seg(t, 0.08, 0.36) * 3.14), rot: 0.07 * Math.sin(t * 40) * sh, jit: 0.04 * Math.sin(t * 40 + 1) * sh });
    }, () => { env.go(); tatsu(); view.animate([{ transform: 'none' }, { transform: 'scaleY(1.014)' }, { transform: 'none' }], { duration: 2600, iterations: Infinity, easing: 'ease-in-out' }); });
  }
  const tatsu = () => hitsuji({ x: B.x, t: 1, kn: 2 });
  function tehon(end) {
    kesu(); let s = hajime(...TEHON[0], 0), n = 1; S.push(s); env.play('pen');
    run(1.7, (t) => { const to = Math.round(io(t / 1.7) * (TEHON.length - 1)), i0 = s.p.length; for (; n <= to; n++) nobasu(s, ...TEHON[n], n * 18); if (s.p.length > i0) sen(kg, s.p, i0); if (n % 50 < 4) env.play('pen'); miseru(); }, () => { const i0 = s.p.length; owari(s); sen(kg, s.p, i0); miseru(); end(); });
  }
  return {
    down(step, x, y) { from = busy || step ? null : [x * 10.8, y * 10.8]; },
    move(step, x, y) {
      if (step) { okiru(); return; }
      if (!from) return; clearTimeout(timer); const t = performance.now();
      if (!now) { now = hajime(from[0], from[1], t); S.push(now); kesu(); env.play('pen'); }
      const i0 = now.p.length, v = now.sumi; nobasu(now, x * 10.8, y * 10.8, t); if (now.p.length > i0) { sen(kg, now.p, i0); miseru(); }
      if (Math.floor(now.sumi * 9) < Math.floor(v * 9)) env.play('pen', 0.95 + (1 - now.sumi) * 0.2);
    },
    up(step, x, y, was) {
      if (busy) return true;
      if (step) { if (was) okiru(); return was; }
      const p = from; from = null; if (!now && !S.length) return false;
      if (!now && p) { if (ten && Math.hypot(p[0] - ten[0], p[1] - ten[1]) < 60) return true; ten = p; now = hajime(p[0], p[1], 0); S.push(now); } else ten = null;
      if (now) { const i0 = now.p.length; owari(now); sen(kg, now.p, i0); miseru(); now = null; }
      clearTimeout(timer); timer = setTimeout(naru, 1000); return true;
    },
    auto(step) { if (step) okiru(); else if (busy) return; else if (S.length) naru(); else { busy = true; tehon(naru); } },
    finish() { clearTimeout(timer); cancelAnimationFrame(raf); kesu(); if (!S.length) { const s = hajime(...TEHON[0], 0); TEHON.forEach((q, i) => nobasu(s, ...q, i * 18)); owari(s); S.push(s); } if (!B) tsukuru(); (kao.decode ? kao.decode().catch(() => {}) : Promise.resolve()).then(tatsu); },
  };
}
