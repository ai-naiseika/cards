const K = 0.8, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.bu.querySelector('img');
  c.width = c.height = Math.round(1080 * K); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const owari = [false, false, false], part = (n, x, y, w, h) => { const a = d.at[n], z = B.naturalWidth / d.W; g.drawImage(B, a[0] * z, a[1] * z, a[2] * z, a[3] * z, x, y, w || a[2], h || a[3]); };
  const inu = [['r', d.r, 'a', [1, -0.1]], ['l', d.l, 'un', [-1, -0.16]]].map(([na, P, koe, k]) => ({ na, P, koe, k, u: 0, T: 0, q: 0, qv: 0, z: 0, v: 0, fu: 0, ko: 0, koeru: false }));
  let ok = false, last = 0, t = 0, dan = 0, at = null, F = null, au = 0, yuki = [], th = 0, tv = 0, mae = 0, furi = 0, tobira = 0, hiraku = false, michi = 0;

  function komainu(k) {
    const a = d.at[k.na + '0'], [w, h] = [a[2], a[3]], i = Math.min(2, Math.floor(k.u)), f = clamp((k.u - i) * 1.6 - 0.3, 0, 1), iki = Math.sin(t * 2 + k.P[0]) * 0.006;
    g.save(); g.translate(k.P[0] + w / 2 + Math.sin(t * 46) * k.fu * 7, k.P[1] + h * 0.93 - k.z); g.rotate(Math.sin(t * 39) * k.fu * 0.03); g.scale(1 - k.q * 0.6, 1 + k.q + iki); part(k.na + i, -w / 2, -h * 0.93); if (f > 0) { g.globalAlpha = f; part(k.na + (i + 1), -w / 2, -h * 0.93); } g.restore();
    if (k.ko > 0) {
      const [X, Y] = [k.P[0] + w / 2, k.P[1] + h * 0.34], b = d.at[k.koe], e = k.ko < 1 ? k.ko * (2.6 - 1.6 * k.ko) : 1 + Math.sin(t * 2.4 + k.P[0]) * 0.014, cx = clamp(X + k.k[0] * (w * 0.36 + b[2] / 2), b[2] / 2 + 4, 1076 - b[2] / 2), cy = Y + k.k[1] * h - 34;
      g.save(); g.lineCap = 'round'; for (let j = -1; j < 2; j++) { const A = (k.k[0] > 0 ? 0 : Math.PI) + j * 0.5 * k.k[0] - 0.3 * k.k[0], r = w * 0.27, l = 24 * Math.min(1, k.ko); for (const [o, C, W] of [[2, 'rgba(50,60,90,.35)', 6], [0, '#fff8e8', 6]]) { g.strokeStyle = C; g.lineWidth = W; g.beginPath(); g.moveTo(X + Math.cos(A) * r + o, Y + Math.sin(A) * r + o); g.lineTo(X + Math.cos(A) * (r + l) + o, Y + Math.sin(A) * (r + l) + o); g.stroke(); } }
      g.translate(cx, cy); g.rotate(k.k[0] * 0.10); g.scale(e, e); part(k.koe, -b[2] / 2, -b[3] / 2); g.restore();
    }
  }
  function egaku() {
    if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); const [x, y, w, h] = d.to;
    if (tobira > 0) {
      const u = tobira * 2; g.save(); g.globalAlpha = clamp(u, 0, 1); part('t1', x, y, w, h); if (u > 1) { g.globalAlpha = clamp(u - 1, 0, 1); part('t2', x, y, w, h); } g.restore();
      const X = x + w / 2, Y = y + h * 0.5, a = tobira * (0.5 + Math.sin(t * 2.2) * 0.05), q = g.createRadialGradient(X, Y, 10, X, Y, 270); q.addColorStop(0, 'rgba(255,214,120,' + a + ')'); q.addColorStop(0.4, 'rgba(255,196,96,' + a * 0.4 + ')'); q.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = q; g.fillRect(X - 270, Y - 270, 540, 540);
    }
    g.save(); g.translate(d.suzu[0], d.suzu[1]); g.rotate(th); part('suzu', -d.sj[0], -d.sj[1]); g.restore();
    komainu(inu[1]); komainu(inu[0]);
    for (const p of yuki) { const a = clamp(p.l * 3, 0, 1); g.fillStyle = 'rgba(120,138,170,' + a * 0.3 + ')'; g.beginPath(); g.arc(p.x + 2, p.y + 3, p.r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,' + a + ')'; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
  }

  const koboreru = (k, n) => { for (let i = 0; i < n; i++) { const s = Math.random() - 0.5; yuki.push({ x: k.P[0] + d.at.r0[2] * (0.5 + s * 0.6), y: k.P[1] + 40 + Math.random() * 70, vx: s * 260, vy: -60 - Math.random() * 150, r: 3 + Math.random() * 8, l: 0.9 }); } if (yuki.length > 60) yuki.splice(0, yuki.length - 60); };
  function nade(k, l) {
    const b = k.T; k.T = Math.min(2, k.T + l / 300); k.fu = Math.min(1, k.fu + l / 90); if (Math.floor(b * 4) !== Math.floor(k.T * 4) || (b < 2 && k.T >= 2)) { koboreru(k, 5); env.play('sa', 1.1 + k.T * 0.2); }
  }
  function koe(i) { const k = inu[i]; if (owari[i]) return; owari[i] = true; au = 0; at = F = null; k.T = 3; k.koeru = true; koboreru(k, 14); if (env.reduced) { k.u = 3; k.ko = 1; yuki = []; env.go(); egaku(); } }
  function ake() { if (owari[2]) return; owari[2] = true; au = 0; hiraku = true; env.go(); if (env.reduced) { tobira = 1; th = 0; egaku(); } }
  function step(dt) {
    t += dt;
    if (au && dan < 2) { au += dt; nade(inu[dan], dt * 620); }
    if (au && dan === 2) { au += dt; tv += Math.cos(au * 9.4) * 34 * dt; if (au > 1.5) ake(); }
    inu.forEach((k, i) => {
      k.u += clamp(k.T - k.u, -dt * 4, dt * (k.koeru ? 7 : 4)); k.fu = Math.max(0, k.fu - dt * 3.4); if (!k.koeru && k.u >= 1.98 && k.T >= 2) koe(i);
      if (k.koeru && k.u >= 2.6 && !k.ko) { k.ko = 0.001; k.v = 460; k.qv = 1.7; env.play(i ? 'poyon' : 'pyon', i ? 0.7 : 1.1); env.go(); } if (k.ko > 0 && k.ko < 1) k.ko = Math.min(1, k.ko + dt * 3);
      k.v -= 2300 * dt; k.z += k.v * dt; if (k.z < 0) { if (k.v < -240) k.qv = -1.4; k.z = 0; k.v = 0; } k.qv += (-k.q * 260 - k.qv * 12) * dt; k.q = clamp(k.q + k.qv * dt, -0.14, 0.14);
    });
    const hold = dan === 2 && at && F && !owari[2]; if (hold) { const T = clamp((at[0] - F[0]) / 190, -0.62, 0.62); tv += ((T - th) * 240 - tv * 15) * dt; } else tv += (-th * 46 - tv * 1.6) * dt; th = clamp(th + tv * dt, -0.7, 0.7);
    if (Math.abs(tv) > 1.1 && Math.sign(tv) !== mae) { mae = Math.sign(tv); furi++; env.play('suzu', 0.92 + (furi % 3) * 0.08); if (dan === 2 && !owari[2]) for (const k of inu) if (k.z === 0) k.v = 210; }
    if (hiraku && tobira < 1) { tobira = Math.min(1, tobira + dt * 1.1); if (tobira >= 1) for (const k of inu) k.v = 420; }
    for (const p of yuki) { p.l -= dt; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; } yuki = yuki.filter((p) => p.l > 0);
  }
  function tick(n) { requestAnimationFrame(tick); const isogu = at || au || yuki.length || Math.abs(tv) > 0.03 || (hiraku && tobira < 1) || inu.some((k) => k.z > 0 || k.T - k.u > 0.01 || Math.abs(k.qv) > 0.05 || (k.ko > 0 && k.ko < 1)); if (document.hidden || n - last < (isogu ? 31 : 64)) return; let dt = Math.min(0.12, (n - last) / 1000); last = n; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } egaku(); }
  B.decode().catch(() => {}).then(() => { ok = true; egaku(); if (!env.reduced) { last = performance.now(); requestAnimationFrame(tick); } });

  return {
    ready(i) { dan = i; },
    down(i, x, y) { dan = i; at = [x * 10.8, y * 10.8]; F = null; michi = 0; },
    move(i, x, y) {
      if (!at || owari[i]) return; x *= 10.8; y *= 10.8; const p = F || at, l = Math.hypot(x - p[0], y - p[1]); F = [x, y]; michi += l;
      if (i < 2) { nade(inu[i], l); if (env.reduced) { inu[i].u = inu[i].T; inu[i].fu = 0; yuki = []; if (inu[i].T >= 2) koe(i); else egaku(); } } else { if (env.reduced) { th = clamp((at[0] - F[0]) / 190, -0.62, 0.62); egaku(); } if (michi > 760) ake(); }
    },
    up(i, x, y, was) { const kono = !!at; at = F = null; if (!was) return false; if (!kono) return true; if (i === 2) ake(); else if (!owari[i]) { if (env.reduced) koe(i); else au = 0.001; } return true; },
    auto(i) { dan = i; at = F = null; if (owari[i]) return; if (!env.reduced) { au = 0.001; if (i === 2) tv += 2.6; } else if (i === 2) ake(); else koe(i); },
    finish() { owari.fill(true); for (const k of inu) { k.u = k.T = 3; k.ko = 1; k.koeru = true; k.z = k.q = k.fu = 0; } yuki = []; tobira = 1; th = tv = 0; hiraku = true; egaku(); },
  };
}
