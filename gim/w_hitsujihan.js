const CW = 260, CH = 185, CX = 112, FOOT = 180, ASHI = [-50, -26, 27, 51], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const JI = [];
for (let i = 0; i < 8; i++) JI.push([430, 180 + i * 95]);
for (const x of [220, 324, 536, 640]) JI.push([x, 285]);
for (const x of [120, 221, 324, 536, 640, 738]) JI.push([x, 475]);
for (const s of [-1, 1]) for (const [x, y] of [[90, 566], [162, 640], [234, 714], [304, 788]]) JI.push([430 + s * x, y]);
const N = JI.length, S = 0.72;

export function create(env) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div');
  c.width = c.height = 1080; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[env.d.mae]);
  const img = env.layers.buhin.querySelector('img'), yubi = env.stage.querySelector('#yubi');
  let Z = 1, ok = false, raf = 0, last = 0, t = 0, mode = 'osu', quiet = 0, done = 0, owari = false;
  const H = [], ato = [];
  const te = { x: 560, y: 440, z: 1, q: [], at: -9, hit: null };

  const part = (sx, sy, sw, sh, x, y, w, h) => g.drawImage(img, sx * Z, sy * Z, sw * Z, sh * Z, x, y, w, h);
  function sheep(h, s) {
    const n = h.i; g.save(); g.translate(h.x, h.y - h.hop); g.rotate(h.r); g.scale(h.muki * s, s);
    ASHI.forEach((x, k) => { g.save(); g.translate(x, -64); g.rotate(-h.f * (k % 2 ? -1 : 1)); part(420, 406, 40, 74, -20, -6, 40, 70); g.restore(); });
    part(n % 4 * CW, (n >> 2) * CH, CW, CH, -CX, -FOOT, CW, CH); g.restore();
  }
  function draw() {
    if (!ok) return;
    g.clearRect(0, 0, 1080, 1080);
    for (const a of ato) { const k = 1 - (t - a.t) / 2.6; if (k <= 0) continue; g.save(); g.globalAlpha = 0.34 * k; g.translate(a.x, a.y); g.rotate(a.a); part(280, 400, 120, 80, -13, -9, 26, 17); g.restore(); }
    for (const h of H.slice().sort((a, b) => a.y - b.y)) {
      const p = t - h.t0; if (p < 0.5 && mode === 'osu') {
        const k = (1 - p / 0.5) * 0.3, r = g.createRadialGradient(h.x, h.y - 66, 30, h.x, h.y - 66, 150); r.addColorStop(0, 'rgba(96,70,40,' + k + ')'); r.addColorStop(0.7, 'rgba(96,70,40,' + k * 0.5 + ')'); r.addColorStop(1, 'rgba(96,70,40,0)'); g.fillStyle = r; g.fillRect(h.x - 150, h.y - 216, 300, 300);
      }
      sheep(h, h.s);
    }
    if (te.z < 3) {
      const z = te.z, s = 1 + z * 0.22, o = clamp(3 - z, 0, 1); g.globalAlpha = o;
      const dx = te.x + 10 + z * 34, dy = te.y + 14 + z * 46, k = g.createRadialGradient(0, 0, 0.3, 0, 0, 1); k.addColorStop(0, 'rgba(50,28,12,' + (0.5 - z * 0.16) + ')'); k.addColorStop(0.62 - z * 0.12, 'rgba(50,28,12,' + (0.42 - z * 0.16) + ')'); k.addColorStop(1, 'rgba(50,28,12,0)');
      g.save(); g.translate(dx, dy); g.scale(150 + z * 12, 122 + z * 10); g.fillStyle = k; g.fillRect(-1, -1, 2, 2); g.restore();
      g.save(); g.translate(te.x, te.y); g.rotate(0.05 * z); g.scale(s, s); part(10, 375, 240, 200, -120, -100, 240, 200); g.restore(); g.globalAlpha = 1;
    }
  }
  function pon(x, y) {
    const n = H.length, i = (n * 5 + 3) % 8; env.play(n % 3 === 2 ? 'hangi' : 'pon', 0.86 + (n % 5) * 0.07);
    H.push({ i, f: 0.14, x: clamp(x, 110, 960), y: clamp(y + 66, 170, 850), s: 1, r: ((n * 37) % 11 - 5) * 0.022, muki: (n * 3) % 5 < 2 ? -1 : 1, hop: 0, t0: t, go: 0, to: null, ph: n * 1.7 });
  }
  function aruke() {
    mode = 'aruku'; const rest = JI.map((q, i) => i), pair = [];
    H.forEach((h, i) => JI.forEach((q, j) => pair.push([Math.hypot(h.x - q[0], h.y - q[1]), i, j]))); pair.sort((a, b) => a[0] - b[0]);
    for (const [d, i, j] of pair) { if (H[i].to || rest[j] < 0) continue; rest[j] = -1; const h = H[i]; h.to = JI[j]; h.d = d; h.ox = h.x; h.oy = h.y; h.go = t + 0.25 + (i % 7) * 0.09; h.ms = 1.5 + d / 560; if (Math.abs(h.to[0] - h.x) > 12) h.muki = h.to[0] > h.x ? 1 : -1; h.hoko = 0; }
    env.play('poyon', 1.2);
  }
  function step(dt) {
    t += dt;
    if (te.q.length && t > te.at) { const q = te.q.shift(); te.hit = { x: q[0], y: q[1], ox: te.x, oy: te.y, t0: t, d: q[2], did: false }; te.at = t + q[2]; }
    if (te.hit) { const k = te.hit, u = (t - k.t0) / k.d; if (u < 0.45) { const v = ss(0, 0.45, u); te.x = k.ox + (k.x - k.ox) * v; te.y = k.oy + (k.y - k.oy) * v; te.z = Math.max(0, 1 - v) + Math.sin(v * 3.14) * 0.15; } else { if (!k.did) { k.did = true; te.z = 0; te.x = k.x; te.y = k.y; pon(k.x, k.y); } te.z = ss(0.6, 1, u); if (u >= 1) te.hit = null; } }
    else if (mode === 'osu') { te.z = 1 + Math.sin(t * 2.4) * 0.12; if (H.length > 1 && !te.q.length && (quiet += dt) > 1.5) nokori(); }
    else te.z = Math.min(4, te.z + dt * 3.2);
    if (mode === 'nokori' && !te.q.length && !te.hit && t > te.at + 0.5) aruke();
    if (mode === 'aruku') {
      let all = 0;
      for (const h of H) {
        const u = clamp((t - h.go) / h.ms, 0, 1), v = u * u * (3 - 2 * u); h.x = h.ox + (h.to[0] - h.ox) * v; h.y = h.oy + (h.to[1] - h.oy) * v; h.s = 1 + (S - 1) * v;
        if (u > 0 && u < 1) { const w = t * 7 + h.ph; h.f = Math.cos(w) * 0.42; h.hop = Math.abs(Math.sin(w)) * 11; h.r = Math.sin(w) * 0.07; if (t - h.hoko > 0.24) { h.hoko = t; ato.push({ x: h.x, y: h.y - 4, a: Math.atan2(h.to[1] - h.oy, h.to[0] - h.ox) + 1.57, t }); } }
        else if (u >= 1) { if (h.f !== 0.14) { h.f = 0.14; h.hop = 0; h.r = 0; h.y = h.to[1]; if (all % 3 === 0) env.play('pon', 1 + (all % 8) * 0.08); } all++; }
      }
      if (all === N) { mode = 'naranda'; done = t; env.play('kirarin', 1); env.go(); }
    }
    if (mode === 'naranda') {
      const w = (t - done) * 1.1; H.forEach((h, i) => { const k = clamp(1 - Math.abs(w % 5 - (h.to[0] + h.to[1]) / 620) * 4.5, 0, 1); h.hop = Math.sin(k * 1.57) * 13; });
    }
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 31) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; step(dt); draw();
  }
  const start = () => { if (!raf && ok && !env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  function nokori() {
    if (mode !== 'osu') return; mode = 'nokori'; if (yubi) yubi.hidden = true;
    const P = H.map((h) => [h.x, h.y - 66]).concat(te.q, te.hit && !te.hit.did ? [[te.hit.x, te.hit.y]] : []), n = N - P.length;
    for (let i = 0; i < n; i++) { let b = null, bd = -1; for (let k = 0; k < 14; k++) { const r = (a) => { const v = Math.sin((i * 14 + k + 1) * a) * 43758.5; return v - Math.floor(v); }, q = [130 + r(12.99) * 800, 150 + r(78.23) * 630], d = Math.min(...P.map((p) => Math.hypot(p[0] - q[0], p[1] - q[1])), 400); if (d > bd) { bd = d; b = q; } } P.push(b); te.q.push([b[0], b[1], 0.17]); }
  }
  function osu(x, y) { if (mode !== 'osu') return; quiet = 0; if (yubi) yubi.hidden = true; te.q.push([clamp(x * 10.8, 110, 960), clamp(y * 10.8, 104, 784), te.q.length ? 0.2 : 0.34]); if (H.length + te.q.length + (te.hit && !te.hit.did ? 1 : 0) >= 14) nokori(); }
  H.push({ i: 6, f: 0.14, x: 236, y: 770, s: 1, r: -0.06, muki: 1, hop: 0, t0: -9, ph: 0 });
  img.decode().catch(() => {}).then(() => { Z = img.naturalWidth / 1040; ok = true; if (owari) finish(); else if (env.reduced) { draw(); } else start(); });
  function finish() { owari = true; H.length = 0; JI.forEach((q, n) => H.push({ i: (n * 5 + 3) % 8, f: 0.14, x: q[0], y: q[1], s: S, r: 0, muki: (n * 3) % 5 < 2 ? -1 : 1, hop: 0, t0: -9 })); mode = 'naranda'; te.z = 9; draw(); }
  let drag = null;
  return {
    ready() { start(); },
    down(step, x, y) { drag = [x, y]; },
    move(step, x, y) { if (step || !drag) return; if (Math.hypot(x - drag[0], y - drag[1]) > 15) { osu(x, y); drag = [x, y]; } },
    up(step, x, y, was) { if (step) return false; if (!was) osu(x, y); drag = null; return true; },
    auto(step) { if (step) { env.go(); return; } osu(50, 46); },
    finish,
  };
}
