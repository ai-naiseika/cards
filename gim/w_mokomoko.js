const K = 0.8, CX = 540, GY = 892, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const TAMA = [];
for (let i = 0; i < 13; i++) TAMA.push([i / 13 * 360 + 8, 1, 0.54 + (i % 3) * 0.045, 0]);
for (let i = 0; i < 8; i++) TAMA.push([i / 8 * 360 + 30, 0.56, 0.62, 0]);
TAMA.push([0, 0, 0.8, 0]);
for (const [a, r] of [[16, 0.5], [164, 0.5], [46, 0.56], [134, 0.54], [74, 0.52], [106, 0.56]]) TAMA.push([a, 1, r, 1]);

export function create(env) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const front = (n) => { const m = env.layers[n]; env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null); };
  front(env.d.mae);
  const img = env.layers.buhin.querySelector('img'), kage = document.createElement('canvas'), q = kage.getContext('2d');
  const T = TAMA.map(([a, f, r, m], i) => ({ a: a * Math.PI / 180, f, r, m, n: i % 3, s: 0, v: 0, t: 0, x: 0, y: 0, ox: 0, oy: 0, vx: 0, vy: 0 }));
  let ok = false, raf = 0, last = 0, t = 0, mode = 'nozoku', off = 208, offT = 208, voff = 0, sq = 0, vsq = 0, rot = 0, rotT = 0, up = 0, upV = 0, upOn = false, kao = 0, finger = null, from = null, look = [0, 0], saidAt = 0, born = 0, busyUntil = 0;
  const mean = (k) => T.reduce((a, p) => a + p[k], 0) / T.length;

  function part(sx, sy, sw, sh, x, y, w, h) { const z = img.naturalWidth / 1080; g.drawImage(img, sx * z, sy * z, sw * z, sh * z, x, y, w, h); }
  const ball = (src, p, k) => { const r = p.R * 1.107 * k; g.drawImage(src, p.n * 270 * src.Z, 0, 270 * src.Z, 270 * src.Z, p.x - r, p.y - r, r * 2, r * 2); };

  function draw() {
    if (!ok) return;
    const m = mean('s'), fl = ss(0, 1, up), Z = mix(1.22, 1 - fl * 0.07, clamp(m, 0, 1)), breath = Math.sin(t * 2.1) * 0.012;
    const Rx = 126 * Z * (1 + fl * 0.2), Ry = 100 * Z * (1 - fl * 0.1), tall = Ry * (1 + 1.32 * m) + 52 * Z;
    const bob = Math.sin(t * 1.15) * 13 * fl, cx = CX + Math.sin(t * 0.6) * 12 * fl, foot = GY + off, cy = mix(foot - 26 * Z - tall, 468, fl) + bob;
    g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080);
    if (mode !== 'nozoku' && fl < 1) {
      const u = clamp(1 + off / 300 - fl, 0, 1), w = (150 + 230 * m) * (0.5 + 0.5 * u), s = g.createRadialGradient(0, 0, 0, 0, 0, 1); s.addColorStop(0, 'rgba(40,84,60,' + 0.42 * u + ')'); s.addColorStop(0.6, 'rgba(40,84,60,' + 0.26 * u + ')'); s.addColorStop(1, 'rgba(40,84,60,0)');
      g.save(); g.translate(CX + 14, GY + 4); g.scale(w, w * 0.17); g.fillStyle = s; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore();
    }
    g.save(); g.translate(cx, fl > 0.02 ? cy : foot); g.rotate(rot); g.scale(1 - sq * 0.75 - breath * 0.5, 1 + sq + breath); g.translate(-cx, -(fl > 0.02 ? cy : foot));
    const by = cy + tall - 62 * Z, sway = Math.sin(t * 1.9) * 0.16 * fl;
    for (const [dx, k, o] of [[-62, 0.82, 1], [58, 0.82, 0.4], [-96, 1, 0], [94, 1, 1.4]]) { g.save(); g.translate(cx + dx * Z * (1 + m * 0.55), by - (k < 1 ? 14 : 0)); g.rotate(sway + Math.sin(t * 1.9 - o) * 0.1 * fl + (dx / 900) * fl); g.scale(k * Z, k * Z); part(828, 4, 96, 158, -48, -58, 96, 158); g.restore(); }
    for (const p of T) {
      const gr = 1 + 1.32 * p.s;
      if (p.m) { const e = ss(0.12, 0.8, p.s); p.x = cx + Math.cos(p.a) * 168 * Z * (1.06 - e * 0.1); p.y = cy - tall * 0.16 + 26 + 26 * e + Math.sin(p.a) * (104 + 34 * e) * Z; p.R = Math.max(0.5, p.r * 118 * Z * e * (0.8 + 0.42 * p.s)); }
      else { const sy = Math.sin(p.a); p.x = cx + Math.cos(p.a) * Rx * p.f * gr; p.y = cy + sy * Ry * p.f * gr * (sy > 0 ? 1 - 0.34 * fl : 1 + 0.06 * fl); p.R = Math.max(1, p.r * 112 * Z * (1 + 1.02 * p.s) * (p.f === 1 ? 1 + fl * (sy > 0.2 ? -0.12 : p.n === 1 ? 0.34 : -0.08) : 1)); }
      p.x += p.ox; p.y += p.oy; if (fl < 1 && !p.m) p.y = Math.min(p.y, mix(foot - 12 - p.R * 0.92, p.y, fl));
    }
    for (const p of T) if (!p.m) ball(kage, p, 1 + 7 / p.R);
    for (const p of T) if (!p.m) ball(img, p, 1);
    const sh = g.createLinearGradient(cx - Rx, cy - tall * 0.8, cx + Rx * 1.2, cy + tall); sh.addColorStop(0, 'rgba(255,250,226,.34)'); sh.addColorStop(0.4, 'rgba(255,236,232,0)'); sh.addColorStop(1, 'rgba(146,104,160,' + (0.34 - fl * 0.12) + ')');
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = sh; g.fillRect(-200, -200, 1500, 1500); g.globalCompositeOperation = 'source-over';
    const fs = mix(0.9, 1, clamp(m, 0, 1)) * Z, fx = cx + look[0] * 12, fy = cy - mix(tall * 0.5 + 72 * Z, 24, ss(0, 0.8, m)) + look[1] * 8;
    g.save(); g.translate(fx, fy); g.scale(fs, fs); part(38, 324, 446, 296, -222, -176, 446, 296);
    const blink = kao === 0 && t % 3.4 < 0.13, n = blink ? 1 : kao; part(570 + (n % 2) * 250, 318 + (n > 1 ? 190 : 0), 190, 162, -95 + look[0] * 5, -68 + look[1] * 4, 190, 162); g.restore();
    for (const p of T) if (p.m && p.R > 3) { g.globalAlpha = 0.55; ball(kage, p, 1 + 5 / p.R); g.globalAlpha = 1; } for (const p of T) if (p.m && p.R > 3) ball(img, p, 1);
    if (mode === 'nozoku') for (const d of [-1, 1]) part(962, 26, 92, 80, CX + d * 158 - 46, 762 + (d > 0 ? 6 : 0) - clamp(208 - off, 0, 60) * 0.3, 92, 80);
    g.restore();
  }
  function step(dt) {
    t += dt;
    for (const p of T) {
      p.v += ((p.t - p.s) * 130 - p.v * 11) * dt; p.s += p.v * dt;
      p.vx += (-p.ox * 210 - p.vx * 12) * dt; p.vy += (-p.oy * 210 - p.vy * 12) * dt; p.ox += p.vx * dt; p.oy += p.vy * dt;
    }
    vsq += (-sq * 260 - vsq * 13) * dt; sq = clamp(sq + vsq * dt, -0.36, 0.34);
    if (mode === 'tobu') { voff += 4700 * dt; off += voff * dt; if (voff > 0 && off >= 0) { off = 0; mode = 'tatsu'; vsq = -5.4; for (const p of T) p.vy += 260; env.play('poyon'); env.go(); } }
    else if (mode === 'nozoku') { voff += ((offT - off) * 170 - voff * 17) * dt; off += voff * dt; }
    rot += (rotT - rot) * Math.min(1, dt * 9);
    const a = finger ? [clamp((finger[0] - 50) / 34, -1, 1), clamp((finger[1] - 50) / 34, -1, 1)] : [Math.sin(t * 0.7) * 0.5, 0]; look[0] += (a[0] - look[0]) * Math.min(1, dt * 7); look[1] += (a[1] - look[1]) * Math.min(1, dt * 7);
    if (upOn) { upV += ((1 - up) * 2.6 - upV * 3.2) * dt; up += upV * dt; }
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); const gap = now < busyUntil || finger ? 31 : 64;
    if (document.hidden || now - last < gap) return;
    let dt = Math.min(0.12, (now - last) / 1000); last = now; while (dt > 0) { step(Math.min(dt, 0.02)); dt -= 0.02; }
    draw();
  }
  const wake = (ms) => { busyUntil = Math.max(busyUntil, performance.now() + ms); };

  function jump() { if (mode !== 'nozoku') return; mode = 'tobu'; finger = null; rotT = 0; voff = -1980; vsq = 4.2; wake(3200); env.play('pyon'); setTimeout(() => front('fuda'), 300); }
  function pon() {
    if (mode !== 'tatsu') return; mode = 'pon'; finger = null; kao = 2; wake(9000); for (const p of T) { p.t = 1; p.v -= 2.6; } vsq = -2.2;
    setTimeout(() => {
      for (const p of T) { p.v += 4.6; const a = p.m ? -1 : 1; p.vx += Math.cos(p.a) * 900 * a * p.f; p.vy += Math.sin(p.a) * 900 * a * p.f; } vsq = 3.4; upOn = true;
      if (env.tsubu) { env.tsubu.emit({ fx: 'yuge', x: 50, y: 62, w: 84, h: 40, n: 34, c: ['#ffffff', '#fff1e6'] }); env.tsubu.emit({ fx: 'kira', x: 50, y: 46, w: 80, h: 66, n: 12 }); }
      env.go(); setTimeout(() => { kao = 3; }, 1500);
    }, 420);
  }
  function rub(x, y) {
    const X = x * 10.8, Y = y * 10.8, dx = X - from[0], dy = Y - from[1], l = Math.min(90, Math.hypot(dx, dy)); from = [X, Y]; if (l < 1) return;
    for (const p of T) { const u = 1 - Math.hypot(p.x - X, p.y - Y) / (150 + p.R); if (u > 0) { p.t = Math.min(1, p.t + l * u * 0.00165); p.vx += dx * u * 6; p.vy += dy * u * 6; } }
    const m = mean('t'), now = performance.now(); kao = m > 0.14 ? 1 : 0; rotT = clamp((X - CX) / 5200, -0.07, 0.07); wake(1500);
    if (now - saidAt > 300) { saidAt = now; env.play('fuwa', 0.9 + m * 0.7); }
    if (m > 0.86) pon();
  }
  img.decode().catch(() => {}).then(() => {
    const z = img.naturalWidth / 1080; img.Z = kage.Z = z; kage.width = Math.round(810 * z); kage.height = Math.round(270 * z); q.drawImage(img, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#a97f93'; q.fillRect(0, 0, kage.width, kage.height);
    ok = true; draw(); if (!env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); }
  });
  return {
    ready() {},
    down(s, x, y) { finger = [x, y]; from = [x * 10.8, y * 10.8]; born = y; },
    move(s, x, y) {
      finger = [x, y];
      if (s === 0 && mode === 'nozoku') { const l = (born - y) * 10.8; offT = 208 - (l > 0 ? 250 * (1 - Math.exp(-l / 230)) : Math.max(-60, l * 0.4)); rotT = clamp((x - 50) / 260, -0.14, 0.14); wake(900); }
      else if (s === 1 && mode === 'tatsu') rub(x, y);
    },
    up(s, x, y, was) {
      finger = null; rotT = 0; if (!was) return false;
      if (s === 0) { if (offT < 150) jump(); else offT = 208; wake(1600); return true; }
      if (mode === 'tatsu') { if (mean('t') > 0.66) pon(); else env.fuda({ ji: 'ふくらんできた', s: 'もっと、なでてみて', x: 50, y: 22, d: 2200 }); }
      return true;
    },
    auto(s) {
      finger = null; if (s === 0) { jump(); return; }
      wake(4000); kao = 1; T.forEach((p, i) => { const far = p.f * Math.abs(Math.cos(p.a)), low = Math.max(0, Math.sin(p.a)) * p.f; [0.3, 0.65, 1].forEach((q, j) => setTimeout(() => { p.t = Math.max(p.t, q); p.vx += (i % 2 ? 1 : -1) * 90; if (i % 9 === 0) env.play('fuwa', 0.9 + j * 0.2); }, 80 + j * 520 + (far + low * 0.5) * 260)); });
      setTimeout(pon, 2050);
    },
    finish() { mode = 'pon'; off = 0; kao = 3; up = 1; for (const p of T) p.s = p.t = 1; if (ok) draw(); else img.decode().then(() => setTimeout(draw, 0)).catch(() => {}); },
  };
}
