const fin = (v, lo, hi, d) => (Number.isFinite(v) && v >= lo && v <= hi ? v : d);
const TAU = Math.PI * 2, MAX = 150;
const KIND = {
  kin: { g: 0.09, sway: 0.03, size: 0.008, life: 2.6, spread: 0.1, c: ['#ffe9a8', '#f3c552', '#fff6d8', '#d79a2a'] },
  kira: { g: 0, sway: 0, size: 0.034, life: 0.9, spread: 0, c: ['#fff8dc', '#ffe9a8'] },
  hana: { g: 0.11, sway: 0.1, size: 0.02, life: 5.2, spread: 0.05, c: ['#f7b6c4', '#f294ab', '#fde3e8'] },
  kami: { g: 0.26, sway: 0.08, size: 0.02, life: 3.2, spread: 0.5, c: ['#d33a3f', '#f3c552', '#fffaf0', '#2f7f6f'] },
  yuki: { g: 0.09, sway: 0.05, size: 0.009, life: 8, spread: 0.02, c: ['#ffffff'] },
  hi: { g: -0.22, sway: 0.06, size: 0.006, life: 1.8, spread: 0.12, c: ['#ffd27a', '#ff9a3a', '#fff0c0'] },
  yuge: { g: -0.07, sway: 0.03, size: 0.07, life: 2.8, spread: 0.02, c: ['#ffffff'] },
  wa: { g: 0, sway: 0, size: 0.3, life: 1.5, spread: 0, c: ['#ffe9a8'] },
  sumi: { g: 0.02, sway: 0, size: 0.012, life: 1.4, spread: 0.5, c: ['#1d1a17', '#3a3530'] },
};
const HEX = /^#[0-9a-f]{6}$/i;

export function create(env) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.className = 'tsubu'; env.stage.insertBefore(c, env.stage.querySelector('.hint'));
  let ps = [], raf = 0, last = 0, W = 1, H = 1, K = 1, amb = [], acc = [], step = 0;
  const size = () => { const r = env.stage.getBoundingClientRect(); K = Math.min(2, devicePixelRatio || 1); W = r.width || 1; H = r.height || 1; c.width = Math.round(W * K); c.height = Math.round(H * K); };
  size(); new ResizeObserver(size).observe(env.stage);
  const rnd = (a, b) => a + Math.random() * (b - a);
  function emit(a) {
    const T = Object.prototype.hasOwnProperty.call(KIND, a.fx) ? KIND[a.fx] : null; if (!T) return;
    const cs = Array.isArray(a.c) && a.c.length && a.c.every((x) => HEX.test(x)) ? a.c : T.c, n = Math.round(fin(a.n, 1, 90, 18)), x = fin(a.x, -40, 140, 50), y = fin(a.y, -40, 140, 50), w = fin(a.w, 0, 160, 10), h = fin(a.h, 0, 160, 10), v = fin(a.v, 0, 5, 1), k = fin(a.s, 0.2, 6, 1), life = fin(a.life, 0.2, 14, T.life);
    for (let i = 0; i < n && ps.length < MAX; i++) {
      const an = rnd(0, TAU), sp = T.spread * v * rnd(0.3, 1);
      ps.push({ f: a.fx, x: (x + rnd(-w, w) / 2) / 100, y: (y + rnd(-h, h) / 2) / 100, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - (a.fx === 'kami' ? 0.35 * v : 0), g: T.g * rnd(0.7, 1.3), sway: T.sway, s: T.size * k * rnd(0.6, 1.3), t: a.fx === 'kira' ? -rnd(0, life * 0.8) : 0, life: life * rnd(0.75, 1.2), r: rnd(0, TAU), w: rnd(-4, 4), ph: rnd(0, TAU), c: cs[Math.floor(Math.random() * cs.length)] });
    }
    run();
  }
  function draw(p) {
    const u = p.t / p.life, s = p.s * W; if (u < 0 || u >= 1) return;
    g.save(); g.translate(p.x * W, p.y * H); g.fillStyle = g.strokeStyle = p.c;
    const fade = Math.min(1, u * 8) * Math.min(1, (1 - u) * 2.4);
    if (p.f === 'kira') { const z = Math.sin(u * Math.PI) * s; g.globalAlpha = Math.sin(u * Math.PI); g.globalCompositeOperation = 'lighter'; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? z * 0.12 : (k % 4 ? z * 0.62 : z); g.lineTo(Math.cos(k * TAU / 8 - Math.PI / 2) * r, Math.sin(k * TAU / 8 - Math.PI / 2) * r); } g.fill(); }
    else if (p.f === 'kin') { const b = Math.abs(Math.cos(p.r)); g.globalAlpha = fade * (0.35 + 0.65 * b); g.rotate(p.ph); g.scale(1, 0.25 + 0.75 * b); g.beginPath(); g.moveTo(-s, -s * 0.5); g.lineTo(s * 0.4, -s); g.lineTo(s, s * 0.3); g.lineTo(-s * 0.3, s); g.fill(); }
    else if (p.f === 'hana') { g.globalAlpha = fade; g.rotate(p.r); g.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.r * 0.7))); g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s * 1.2, 0, -s * 0.7, -s, 0, -s * 0.75); g.bezierCurveTo(s * 0.7, -s, s * 1.2, 0, 0, s); g.fill(); }
    else if (p.f === 'kami') { g.globalAlpha = Math.min(1, (1 - u) * 4); g.rotate(p.r); g.scale(1, Math.cos(p.r * 1.7)); g.fillRect(-s * 0.6, -s * 0.4, s * 1.2, s * 0.8); }
    else if (p.f === 'wa') { g.globalAlpha = (1 - u) * 0.8; g.lineWidth = Math.max(0.8, (1 - u) * 3.2); g.beginPath(); g.arc(0, 0, s * (1 - (1 - u) ** 3), 0, TAU); g.stroke(); }
    else { g.globalAlpha = fade * (p.f === 'yuge' ? 0.22 : 0.95); const r = p.f === 'yuge' ? s * (0.5 + u) : s, q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, p.c); q.addColorStop(p.f === 'sumi' ? 0.8 : 0.35, p.c); q.addColorStop(1, p.c + '00'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); }
    g.restore();
  }
  function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = 0;
    const on = amb.length && !document.hidden;
    if (now - last < 30) { if (ps.length || on) raf = requestAnimationFrame(tick); return; }
    const dt = Math.min(0.06, (now - last) / 1000); last = now;
    amb.forEach((a, i) => { acc[i] += dt * fin(a.rate, 0.1, 40, 4); while (acc[i] >= 1) { acc[i]--; emit(Object.assign({}, a, { n: 1 })); } });
    for (const p of ps) { p.t += dt; if (p.t < 0) continue; p.ph += dt * 2.2; p.r += p.w * dt; p.vx *= 1 - 1.6 * dt; p.vy += (p.g - p.vy) * Math.min(1, 1.8 * dt); p.x += (p.vx + Math.sin(p.ph) * p.sway) * dt; p.y += p.vy * dt; }
    ps = ps.filter((p) => p.t < p.life && p.y < 1.2);
    g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, W, H); for (const p of ps) draw(p);
    if (ps.length || on) raf = requestAnimationFrame(tick);
  }
  const all = (Array.isArray(env.furu) ? env.furu : []).slice(0, 4).filter((a) => a && typeof a === 'object');
  return {
    emit,
    at(n) { step = n; amb = all.filter((a) => step >= fin(a.from, 0, 12, 0) && step < fin(a.to, 0, 99, 99)); acc = amb.map(() => 0); if (amb.length) run(); },
    get count() { return ps.length; },
  };
}
