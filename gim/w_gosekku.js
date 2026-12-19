const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), io = (u) => u * u * (3 - 2 * u), T = Math.PI / 180, K = 0.9, HABA = 4, AGE = 150;

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), box = document.createElement('div'), g = c.getContext('2d');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const BU = env.layers.bu.querySelector('img') || env.layers.bu, m = env.layers.moji, m0 = m.parentElement.parentElement === env.stage ? m.parentElement : m;
  env.stage.insertBefore(box, m0.parentElement === env.stage ? m0 : null);
  let th = 0, dan = 0, age = 0, ok = false, raf = 0, drag = null, busy = false, yoru = 0, ugoki = []; const tobu = [0, 0, 0], tubu = [0, 0, 0], NA = ['dai', 'sho', 'dd'];

  const e = (n, x, y, w, h) => { const a = d.at[n]; g.drawImage(BU, a[0], a[1], a[2], a[3], x, y, w, h); };
  function kabe(rr, y0, y1, na, kage) {
    for (let i = 0; i < 5; i++) {
      const al = i * 72 + th, n = Math.cos(al * T); if (d.D * n <= rr * Math.cos(36 * T) + 0.02) continue;
      const a = d.at[na(i)], x0 = rr * Math.sin((al - 36) * T), z0 = rr * Math.cos((al - 36) * T), dx = rr * Math.sin((al + 36) * T) - x0, dz = rr * Math.cos((al + 36) * T) - z0, p = (u) => d.F / (d.D - z0 - dz * u), l = x0 * p(0), r = (x0 + dx) * p(1);
      for (let x = l; x < r - 0.01; x += HABA) { const f = (q) => { const k = q / d.F; return clamp((k * (d.D - z0) - x0) / (dx + k * dz), 0, 1); }, u = f(x), w = Math.min(HABA, r - x), v = f(x + w), s = p((u + v) / 2); g.drawImage(BU, a[0] + u * a[2], a[1], Math.max(0.3, (v - u) * a[2]), a[3], 540 + x, d.hy - y1 * s, w + 0.7, (y1 - y0) * s); }
      const k = clamp(0.5 * (0.8 - Math.cos((al + 37) * T)), 0, 0.5) * kage, A = p(0), B = p(1);
      g.beginPath(); g.moveTo(540 + l, d.hy - y1 * A); g.lineTo(541 + r, d.hy - y1 * B); g.lineTo(541 + r, d.hy - y0 * B); g.lineTo(540 + l, d.hy - y0 * A); g.closePath(); g.fillStyle = 'rgba(45,18,0,' + k.toFixed(3) + ')'; g.fill();
      g.strokeStyle = 'rgba(60,28,6,.42)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(540 + l, d.hy - y1 * A); g.lineTo(540 + l, d.hy - y0 * A); g.stroke();
    }
  }
  function itamen(rr, y, iro) { g.fillStyle = iro; g.beginPath(); for (let i = 0; i < 5; i++) { const q = (i * 72 + th + 36) * T, s = d.F / (d.D - rr * Math.cos(q)); g.lineTo(540 + rr * Math.sin(q) * s, d.hy - y * s); } g.fill(); }
  const koma = () => Math.round((((th % 12) + 12) % 12) / 3) % 4;
  function happa(x, y, s, mae) { const f = (th + 348) * T, q = Math.sin(f); if ((Math.cos(f) >= 0) !== mae) return; const P = d.P.ha; g.save(); g.translate(x, y); g.scale((q < 0 ? -1 : 1) * Math.max(0.16, Math.abs(q)) * s, s); e('ha', P[0] - d.hp[0], P[1] - d.hp[1], P[2], P[3]); g.restore(); }
  function tsumiki(i) {
    const v = tobu[i], n = NA[i], O = d.P['oki_' + n], Q = d.P[n + 0], bx = Q[0] + Q[2] / 2, by = d.ue[i];
    if (!v) { e('oki_' + n, O[0], O[1], O[2], O[3]); if (i === 2) { happa(d.oki[0], d.oki[1], 1, true); happa(d.oki[0], d.oki[1], 1, false); } return; }
    const a = d.moto[i], x = a[0] + (bx - a[0]) * v, y = a[1] + (by - a[1]) * v - 1080 * v * (1 - v), s = a[2] + (1 - a[2]) * v, q = 1 - 0.16 * Math.sin(Math.PI * tubu[i]), up = i === 2 ? age : 0;
    g.save(); g.translate(x, y - up); g.scale(s * (2 - q), s * q); g.rotate(Math.sin(v * Math.PI) * (i ? 0.2 : -0.16)); const t = () => happa(0, -d.ao, 1, i === 2 && Math.cos((th + 348) * T) >= 0);
    if (i === 2 && Math.cos((th + 348) * T) < 0) happa(0, -d.ao, 1, false); e(n + koma(), Q[0] - bx, Q[1] - by, Q[2], Q[3]); if (i === 2) t(); g.restore();
  }
  function fuda() {
    const y0 = d.ana, n = 8, h = (age + 14) / n, w = 43;
    for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, a = s * 5, b = -s * 5, y = y0 - age - 8 + i * h; g.fillStyle = i === 1 ? '#d63c2a' : i % 2 ? '#e6d8ba' : '#fffaf0'; g.beginPath(); g.moveTo(540 - w + a, y); g.lineTo(540 + w + a, y); g.lineTo(540 + w + b, y + h + 0.6); g.lineTo(540 - w + b, y + h + 0.6); g.closePath(); g.fill(); g.strokeStyle = 'rgba(90,50,20,.25)'; g.lineWidth = 1; g.stroke(); }
  }
  function draw() {
    if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); g.imageSmoothingQuality = 'high';
    for (let i = 0; i < 3; i++) if (!tobu[i] && i < 2) tsumiki(i);
    if (age > 1) fuda(); for (let i = 2; i >= 0; i--) if (tobu[i] > 0.5) tsumiki(i);
    const M = (i) => 'men' + i, H = () => 'rim', r = d.R * 1.05; itamen(r, d.h, '#7d5228'); itamen(r, -d.h, '#a8773f'); kabe(d.R, -d.h, d.h, M, 1); kabe(r, -d.h - d.fu, -d.h + 0.01, H, 0.9); kabe(r, d.h - 0.01, d.h + d.fu, H, 0.9);
    for (let i = 0; i < 3; i++) if (tobu[i] > 0 && tobu[i] <= 0.5) tsumiki(i); if (!tobu[2]) tsumiki(2);
  }
  let mae = 0; const loop = (now) => { raf = 0; if (now - mae > 28) { mae = now; for (const q of ugoki.slice()) { if (q.t0 === null) q.t0 = now; const u = clamp((now - q.t0) / q.ms, 0, 1); q.f(u); if (u === 1) { ugoki.splice(ugoki.indexOf(q), 1); q.end && q.end(); } } draw(); } if (ugoki.length) raf = requestAnimationFrame(loop); };
  const req = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const susumu = (ms, f, end) => { if (env.reduced) ms = 1; ugoki.push({ t0: null, ms, f, end }); req(); };
  function haneru(i) { env.play('poyon', 1 + i * 0.16); susumu(560, (u) => { tobu[i] = Math.max(0.001, u); }, () => { env.play(i === 2 ? 'kotsu' : 'posu', 1 + i * 0.12); susumu(230, (u) => { tubu[i] = u; }); }); }
  function tsugi(ms) { busy = true; const a = th, b = -72 * (dan + 1); env.play('kotsu', 0.9 + dan * 0.06); susumu(ms, (u) => { th = a + (b - a) * io(u); }, () => { th = b; const i = dan++; busy = false; env.play('kachi', 1 + i * 0.08); env.go(); if (i < 3) setTimeout(() => { if (!tobu[i]) haneru(i); }, env.reduced ? 0 : 260); }); }
  const hiku = (ms) => { busy = true; const a = age; env.play('posu', 1.5); susumu(ms, (u) => { age = a + (AGE - a) * io(u); }, () => { busy = false; env.go(); mawaru(); }); };
  const mawaru = () => { if (env.reduced || yoru) return; yoru = setInterval(() => { if (document.hidden) return; th -= 0.4; if (th < -1008) { th = -1008; clearInterval(yoru); } req(); }, 50); };
  BU.decode().catch(() => {}).then(() => { ok = true; draw(); });
  return {
    ready() {},
    down(step, x, y) { if (!busy) drag = [x, y, 0]; },
    move(step, x, y) {
      if (!drag || busy) return;
      if (step < 4) { const a = clamp((x - drag[0]) * 2.3, -71, 14); if (Math.floor(a / 12) !== Math.floor(drag[2] / 12)) env.play('kachi', 1.3); drag[2] = a; th = -72 * dan + a; } else { age = clamp((drag[1] - y) * 10.8, 0, AGE); drag[2] = -age; }
      req();
    },
    up(step, x, y, was) {
      if (!drag || busy) return false; const a = drag[2]; drag = null; if (!was) return false;
      if (step < 4) { if (a < -22) tsugi(150 + 420 * (1 + a / 72)); else { const b = th; susumu(200, (u) => { th = b + (-72 * dan - b) * io(u); }); } } else if (a < -50) hiku(120 + 380 * (1 + a / AGE)); else { const b = age; susumu(200, (u) => { age = b * (1 - io(u)); }); }
      return true;
    },
    auto(step) { drag = null; if (busy) return; if (step < 4) tsugi(850); else hiku(700); },
    finish() { clearInterval(yoru); ugoki = []; th = -288; dan = 4; age = AGE; tobu.fill(1); tubu.fill(0); busy = true; draw(); mawaru(); },
  };
}
