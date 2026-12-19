const N = 46, NOKORU = 8, lerp = (a, b, u) => a + (b - a) * u, out = (u) => 1 - Math.pow(1 - u, 3);

export function create(env) {
  const { nami, hi, iro } = env.d, c = document.createElement('canvas'), box = document.createElement('div'), g = c.getContext('2d');
  c.width = c.height = 756; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const m = env.layers[env.d.mae]; env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const P = Array.from({ length: N }, (_, i) => {
    const t = (i + R()) / N * (nami.length - 1), k = Math.min(nami.length - 2, t | 0), [ax, ay] = nami[k], [bx, by] = nami[k + 1], x = lerp(ax, bx, t - k), y = lerp(ay, by, t - k), far = 40 + R() * 190, a = -1.5 + t / nami.length * 1.35 + (R() - 0.5) * 0.7;
    return { x0: x, y0: y, x: Math.max(24, Math.min(1056, x + Math.cos(a) * far)), y: Math.max(30, y + Math.sin(a) * far), r: 5 + R() * 9, p: R() * 7, at: -1, i };
  });
  const body = new Path2D('M-30 -2C-24 -15 -6 -17 8 -10C14 -15 25 -15 29 -7L37 -4L29 -1C26 10 8 15 -6 11C-18 9 -34 8 -46 13C-42 6 -36 2 -30 -2Z');
  let t0 = -1, last = 0, raf = 0, n = 0, gone = false;

  function tori(x, y, s, a, w, f) {
    g.save(); g.translate(x, y); g.scale(f * s, s); g.rotate(a); g.lineJoin = 'round'; g.lineWidth = 2.6; g.strokeStyle = iro[1];
    const wing = (dx, q) => { const u = new Path2D(), h = -w * 42 * q; u.moveTo(dx + 10, -5); u.quadraticCurveTo(dx + 4, h * 0.75 - 4, dx - 20, h - 2); u.quadraticCurveTo(dx - 17, h * 0.45, dx - 13, 2); u.closePath(); g.fillStyle = iro[2]; g.fill(u); g.stroke(u); g.beginPath(); g.moveTo(dx - 2, -3); g.lineTo(dx - 13, h * 0.72); g.strokeStyle = iro[0]; g.stroke(); g.strokeStyle = iro[1]; };
    wing(4, 0.8); g.fillStyle = iro[0]; g.fill(body); g.stroke(body); wing(-3, 1);
    g.fillStyle = iro[1]; g.beginPath(); g.arc(22, -6, 2.6, 0, 7); g.fill(); g.restore();
  }
  function one(p, T) {
    if (p.at < 0) {
      const u = out(Math.min(1, T / 0.75 + 0.001)), x = lerp(p.x0, p.x, u), y = lerp(p.y0, p.y, u) + Math.sin(T * 1.4 + p.p) * 4;
      g.beginPath(); g.arc(x, y, p.r * Math.min(1, u * 1.6), 0, 7); g.fillStyle = iro[0]; g.fill(); g.lineWidth = 2.2; g.strokeStyle = iro[1]; g.stroke(); return;
    }
    const q = T - p.at, w = Math.sin(q * 17 + p.p), open = Math.min(1, q / 0.35), s = (0.5 + p.r / 18) * (0.35 + 0.65 * out(open));
    if (p.i < NOKORU) {
      const k = p.i / NOKORU * 6.283 + T * 0.32, u = out(Math.min(1, q / 2.4)), tx = hi[0] + Math.cos(k) * (hi[2] * 1.75 + p.r * 3), ty = hi[1] - 34 + Math.sin(k) * hi[2] * 0.72 + Math.sin(T * 1.1 + p.p) * 12, f = Math.sin(k) > 0 ? -1 : 1;
      tori(lerp(p.x, tx, u), lerp(p.y, ty, u) - Math.sin(u * 3.14) * 70, s * 0.9, -0.12 * f * Math.cos(k), w * open, u < 0.55 ? 1 : f); return;
    }
    const v = q * q * 130 + q * 120, x = p.x + v * (0.85 + p.r / 40), y = p.y - v * (0.34 + (p.p % 1) * 0.3) + Math.sin(q * 3 + p.p) * 16;
    if (x < 1150 && y > -70) tori(x, y, s, -0.34, w * open, 1);
  }
  function draw(now) {
    raf = 0; if (t0 < 0) return;
    if (!document.hidden && now - last > 31) { last = now; const T = Math.max(0, now - t0) / 1000; g.setTransform(0.7, 0, 0, 0.7, 0, 0); g.clearRect(0, 0, 1080, 1080); for (const p of P) one(p, T); }
    raf = requestAnimationFrame(draw);
  }
  const sec = () => (performance.now() - t0) / 1000;
  const fly = (p, wait = 0) => { if (p.at >= 0) return; p.at = sec() + wait; n++; };
  const all = () => { if (gone) return; gone = true; env.play('kaze'); for (const p of P) fly(p, R() * 0.7); setTimeout(() => env.go(), 500); };
  function rub(x, y) { for (const p of P) if (p.at < 0 && Math.hypot(p.x - x * 10.8, p.y - y * 10.8) < 62) { fly(p); env.play('shizuku', 1.2 + R() * 0.5); } if (n > N * 0.55) all(); }
  return {
    ready() { if (t0 < 0) { t0 = performance.now(); raf = requestAnimationFrame(draw); env.play('nami', 1.3); } },
    down(step, x, y) { rub(x, y); },
    move(step, x, y) { if (!gone) rub(x, y); },
    up(step, x, y, was) { if (n > 4) all(); return n > 0 && was; },
    auto() { all(); },
    finish() { cancelAnimationFrame(raf); t0 = 0; gone = true; g.setTransform(0.7, 0, 0, 0.7, 0, 0); g.clearRect(0, 0, 1080, 1080); for (const p of P) { p.at = 0; if (p.i < NOKORU) one(p, 4); } },
  };
}
