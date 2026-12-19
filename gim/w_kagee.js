const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (u) => u * u * (3 - 2 * u);
const N = 8, M0 = 1.2, DX = 216, DY = 110;

export function create(env) {
  const d = env.d, g = d.g, [ux, uy, uw, uh] = d.u, [kx, ky] = d.kubi, by = d.bou[1], KF = g.p * g.M, XF = g.f[0] + (g.c[0] - g.f[0]) * g.M, YF = g.f[1] + (g.c[1] - g.f[1]) * g.M;
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const img = (n) => [...env.layers[n].querySelectorAll('img')].find((i) => !i.hidden) || env.layers[n].querySelector('img') || env.layers[n];
  const [cv, c] = sheet(540, 540), [ks, k] = sheet(540, 354), [ps, p] = sheet(460, 440), [hs, h] = sheet(190, 96), QW = d.nuno / 2;
  const box = document.createElement('div'); box.className = 'layer full'; cv.className = 'nuri'; box.appendChild(cv); box.style.mixBlendMode = 'multiply'; env.stage.insertBefore(box, env.layers.hitsuji);
  const B = env.boxes.hitsuji, mx = (d.moji[0] - XF) / KF, my = (d.moji[1] - YF) / KF, mw = d.moji[2] / KF, mh = d.moji[3] / KF, qx = 100 / uw, qy = 100 / uh;
  hs.className = 'nuri'; hs.style.cssText = 'left:' + (mx - ux) * qx + '%;top:' + (my - uy) * qy + '%;width:' + mw * qx + '%;height:' + mh * qy + '%;filter:brightness(.62) saturate(1.5)'; env.layers.hitsuji.appendChild(hs);
  const kage = img('kagedou'), kubi = img('kagekubi');
  let t = 0, lat = 0, tilt = 0, nod = 0, ok = false, raf = 0, hold = null, dan = 0, busy = false, timer = 0, iki = 0, run = 0, note = -1;

  function draw() {
    if (!ok) return;
    const M = M0 * Math.pow(g.M / M0, t), far = 1 - t, fx = g.f[0] + DX * far + lat, fy = g.f[1], K = g.p * M, sx = fx + (g.c[0] - fx) * M, sy = fy + (g.c[1] - fy) * M;
    const ly = d.hi[1] + DY * far, a = tilt * Math.PI / 180, n = nod * Math.PI / 180;
    p.setTransform(1, 0, 0, 1, 0, 0); p.clearRect(0, 0, 460, 440); p.setTransform(2, 0, 0, 2, -ux * 2, -uy * 2);
    p.drawImage(kage, ux, uy, uw, uh); p.drawImage(img('moji'), mx, my, mw, mh);
    p.translate(kx, ky); p.rotate(-n); p.translate(-kx, -ky); p.drawImage(kubi, ux, uy, uw, uh);
    k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, 540, 354); k.globalCompositeOperation = 'lighter'; k.globalAlpha = 1 / N;
    const r = 0.7 + (M - 1) * 2.7;
    for (let i = 0; i < N; i++) {
      const q = i * 2.4, e = Math.sqrt((i + 0.5) / N) * r; k.setTransform(0.5, 0, 0, 0.5, (sx + Math.cos(q) * e) / 2, (sy + Math.sin(q) * e) / 2); k.scale(K, K); k.translate(0, by); k.rotate(-a); k.translate(0, -by); k.drawImage(ps, ux, uy, uw, uh);
    }
    const L = (x, y, R, sc, top, h2, A, Z, b) => { c.save(); c.beginPath(); c.rect(0, top, 540, h2); c.clip(); c.translate(x / 2, y / 2); c.scale(1, sc); const G = c.createRadialGradient(0, 0, 0, 0, 0, R / 2), m = (u) => 'rgb(' + A.map((v, i) => Math.round(mix(Z[i], v, u) * b)).join(',') + ')'; G.addColorStop(0, m(1)); G.addColorStop(0.3, m(0.86)); G.addColorStop(0.62, m(0.42)); G.addColorStop(1, m(0)); c.fillStyle = G; c.fillRect(-1200, -1600, 2400, 3200); c.restore(); };
    L(mix(fx, 540, t * 0.6), mix(560, 400, t), mix(640, 900, t), 0.86, 0, QW, [255, 226, 168], [46, 36, 84], mix(0.8, 1.02, t));
    L(fx, ly - 24, mix(560, 700, t), 0.52, QW, 540 - QW, [255, 232, 190], [58, 34, 58], 1);
    c.globalAlpha = 0.95; c.drawImage(ks, 0, 0); c.globalAlpha = 1;
    const ox = g.c[0], oy = 822, vx = (ox - fx) / (oy - ly || 1), y1 = d.nuno + 6, x1 = ox + (y1 - oy) * vx; c.fillStyle = 'rgba(34,14,34,.55)'; c.beginPath(); c.moveTo((ox - 46) / 2, oy / 2); c.lineTo((ox + 46) / 2, oy / 2); c.lineTo((x1 + 62) / 2, y1 / 2); c.lineTo((x1 - 62) / 2, y1 / 2); c.fill();
    const S = env.layers, f = 'brightness(' + mix(0.62, 1.02, t).toFixed(2) + ')', px = (kx * Math.cos(-a) - (ky - by) * Math.sin(-a)) - kx, py = (kx * Math.sin(-a) + (ky - by) * Math.cos(-a)) + by - ky;
    S.hitsuji.style.rotate = -tilt + 'deg'; S.kubi.style.translate = px * qx + '% ' + py * qy + '%'; S.kubi.style.rotate = -(tilt + nod) + 'deg'; S.hitsuji.style.filter = S.kubi.style.filter = f;
    const z = 1 + 0.3 * far, R = env.boxes.rousoku, A = env.boxes.akari; S.rousoku.style.translate = (DX * far + lat) / 10.8 / R[2] * 100 + '% ' + DY * far / 10.8 / R[3] * 100 + '%'; S.rousoku.style.scale = z; S.akari.style.translate = (DX * far + lat) / 10.8 / A[2] * 100 + '% ' + (DY * far - 14 * far) / 10.8 / A[3] * 100 + '%';
    const q = Math.floor(t * 7); if ((hold || busy) && dan === 0 && q !== note) { note = q; if (t > 0.05) env.play('fuwa', 1.5 - q * 0.1); }
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
  function go(ms, put, end) { const id = ++run, t0 = performance.now(), f = () => { if (id !== run) return; const u = Math.min(1, (performance.now() - t0) / ms); put(ss(u)); draw(); if (u < 1) requestAnimationFrame(f); else if (end) end(); }; f(); }
  let yubi = 0, machi = 0;
  const susumu = () => { if (yubi) machi = 1; else env.go(); }, hanasu = () => { yubi = 0; if (!machi) return false; machi = 0; env.go(); return true; };
  const matsu = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };
  function ikizuku(on) { clearInterval(iki); if (!on || env.reduced) return; const t0 = performance.now(); iki = setInterval(() => { if (document.hidden || hold || busy) return; const s = (performance.now() - t0) / 1000; lat = Math.sin(s * 1.3) * 5 + Math.sin(s * 3.1) * 1.6; req(); }, 83); }

  function chikai() {
    if (busy) return; busy = true; hold = null; clearTimeout(timer); const a = t, b = lat;
    go(mix(260, 2300, 1 - a), (u) => { t = mix(a, 1, u); lat = mix(b, 0, u); }, () => { dan = 1; busy = false; susumu(); ikizuku(true); });
  }
  function ojigi() {
    if (busy) return; busy = true; hold = null; clearTimeout(timer); ikizuku(false); const a = tilt, b = nod, l = lat;
    go(mix(120, 900, 1 - a / 15), (u) => { tilt = mix(a, 15, u); nod = mix(b, 30, u); lat = mix(l, 0, u); }, () => { env.play('suzu', 0.9); timer = setTimeout(() => go(900, (u) => { tilt = 15 * (1 - u); nod = 30 * (1 - u); }, () => { dan = 2; busy = false; susumu(); unazuku(); }), 420); });
  }
  function unazuku() { if (env.reduced) return; iki = setInterval(() => { if (!document.hidden && !busy) go(1300, (u) => { nod = Math.sin(u * Math.PI) * 11; }); }, 5200); }
  function ji() { const m = img('moji'); m.decode().catch(() => {}).then(() => { h.clearRect(0, 0, 190, 96); h.imageSmoothingQuality = 'high'; h.drawImage(m, 0, 0, 190, 96); req(); }); }
  Promise.all([kage.decode(), kubi.decode(), img('moji').decode()]).catch(() => {}).then(() => { ok = true; k.imageSmoothingQuality = p.imageSmoothingQuality = 'high'; ji(); draw(); });

  return {
    ready() { ji(); },
    down(step, x, y) { yubi = 1; if (busy) return; clearTimeout(timer); run++; ji(); hold = [x, y, t, tilt]; },
    move(step, x, y) {
      if (!hold || busy) return; const ax = x - hold[0], ay = y - hold[1];
      if (dan === 0) { t = clamp(hold[2] - ax * 0.032 - ay * 0.05, 0, 1); lat = clamp(ax * 5 + 108 * (t - hold[2]), -70, 70) * (1 - t * 0.5); req(); if (t >= 0.985) chikai(); }
      else if (dan === 1) { tilt = clamp(hold[3] - ax * 0.85 + ay * 0.25, 0, 15); nod = tilt * 2; req(); if (tilt >= 14.6) ojigi(); }
    },
    up(step, x, y, was) {
      if (hanasu() || busy) return true; if (!hold) { if (was) matsu(() => this.auto(), 2600); return was; } if (!was) { hold = null; return false; } hold = null;
      if (dan === 0) { if (t > 0.55) chikai(); else matsu(chikai, 2600); } else if (tilt > 5) ojigi(); else { const a = tilt, b = nod; go(260, (u) => { tilt = a * (1 - u); nod = b * (1 - u); }); matsu(ojigi, 2600); }
      return true;
    },
    auto() { if (dan === 0) chikai(); else ojigi(); },
    finish() { clearInterval(iki); clearTimeout(timer); run++; t = 1; lat = tilt = nod = 0; dan = 2; draw(); },
  };
}
