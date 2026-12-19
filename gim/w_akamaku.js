const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => u * u * (3 - 2 * u), TAU = Math.PI * 2;

export function create(env) {
  const d = env.d, [KX, KY, KW, KH, KR] = d.kami, A = env.layers[d.maku], B = env.boxes[d.maku], home = [(B[0] + B[2] / 2) * 10.8, (B[1] + B[3] / 2) * 10.8];
  const box = document.createElement('div'), cv = document.createElement('canvas'), g = cv.getContext('2d'); box.className = 'layer full'; cv.className = 'nuri'; cv.width = 1000; cv.height = Math.round(1000 * KH / KW);
  cv.style.cssText = 'left:' + (KX - KW / 2) / 10.8 + '%;top:' + (KY - KH / 2) / 10.8 + '%;width:' + KW / 10.8 + '%;height:' + KH / 10.8 + '%;transform:rotate(' + KR + 'deg)'; box.style.mixBlendMode = 'multiply'; box.appendChild(cv); env.stage.insertBefore(box, env.layers[d.moji]);
  env.layers[d.moji].style.mixBlendMode = 'multiply'; A.style.mixBlendMode = 'multiply';
  const ito = document.createElement('div'); ito.className = 'layer'; ito.style.cssText = 'left:' + d.ito[0] / 10.8 + '%;top:' + d.ito[1] / 10.8 + '%;height:2px;background:#fff;opacity:.85;transform-origin:0 50%'; env.stage.insertBefore(ito, env.layers.fuda);
  const M = env.layers[d.moji], img = (n) => [...n.querySelectorAll('img')].find((i) => !i.hidden) || n.querySelector('img'), zen = (w, h, s) => { const b = document.createElement('div'), c = document.createElement('canvas'); b.className = 'layer full'; c.className = 'nuri'; c.width = w; c.height = h; if (s) c.style.cssText = s; b.style.mixBlendMode = 'multiply'; b.appendChild(c); return [b, c.getContext('2d')]; };
  const [koi, kg] = zen(900, 900), [hiro, hg] = zen(560, Math.round(560 * (KH + 24) / (KW + 24)), 'left:' + (KX - KW / 2 - 12) / 10.8 + '%;top:' + (KY - KH / 2 - 12) / 10.8 + '%;width:' + (KW + 24) / 10.8 + '%;height:' + (KH + 24) / 10.8 + '%;transform:rotate(' + KR + 'deg)');
  env.stage.insertBefore(koi, M); env.stage.insertBefore(hiro, A); for (const i of M.querySelectorAll('img')) i.style.opacity = 0.34;
  img(M).decode().catch(() => {}).then(() => kg.drawImage(img(M), 0, 0, 900, 900));

  (function gocha() {
    const k = 1000 / KW, H = KH; let s = 13; const R = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    g.scale(k, k); g.beginPath(); g.rect(0, 0, KW, KH); g.clip(); g.globalCompositeOperation = 'multiply'; g.lineCap = g.lineJoin = 'round';
    const sen = (c, w, n, f) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= n; i++) { const p = f(i / n); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } g.stroke(); };
    const AKA = 'rgb(255,84,78)', DAI = 'rgb(255,150,44)', MOMO = 'rgb(255,120,170)', FUJI = 'rgb(255,152,236)';
    for (let j = 0; j < 95; j++) { const x = R() * KW, y = R() * H, a = Math.floor(R() * 4) * 0.785 + R() * 0.3, l = 34 + R() * 60; sen(['rgb(255,206,96)', 'rgb(255,176,196)', 'rgb(255,190,130)', 'rgb(255,196,236)'][j % 4], 20, 8, (t) => [x + Math.cos(a) * l * t, y + Math.sin(a) * l * t + Math.sin(t * 2.6) * 10 * (j % 3)]); }
    for (let j = 0; j < 9; j++) { const y = (j + 0.35) * H / 8.6, r = 30 + R() * 12, n = 9 + Math.floor(R() * 3), q = R() * 6; sen(j % 2 ? AKA : MOMO, 9, 420, (t) => { const a = t * n * TAU + q; return [t * (KW + 80) - 40 + Math.cos(a) * r * 1.2, y + Math.sin(a) * r + Math.sin(t * 5 + q) * 14]; }); }
    for (let j = 0; j < 13; j++) { const x = (j + 0.2) * KW / 12.4, q = R() * 6, w = 12 + R() * 10; sen(j % 2 ? DAI : FUJI, 9, 160, (t) => [x + Math.sin(t * 15 + q) * w + t * 16, t * (H + 40) - 20]); }
    for (let j = 0; j < 46; j++) { const x = R() * KW, y = R() * H, r = 12 + R() * 26, n = 1.4 + R(), q = R() * 6; sen([AKA, DAI, MOMO, FUJI][j % 4], 8, 50, (t) => [x + Math.cos(q + t * n * TAU) * r * (1 - t * 0.7), y + Math.sin(q + t * n * TAU) * r * (1 - t * 0.7)]); }
    for (let j = 0; j < 150; j++) { const x = R() * KW, y = R() * H, a = R() * 6, l = 14 + R() * 30; sen([AKA, DAI, MOMO, AKA, FUJI][j % 5], 7.5, 6, (t) => [x + Math.cos(a) * l * t, y + Math.sin(a) * l * t + Math.sin(t * 3.1) * 8]); }
  })();

  let yubi = 0, machi = 0;
  const susumu = () => { if (yubi) machi = 1; else env.go(); }, hanasu = () => { yubi = 0; if (!machi) return false; machi = 0; env.go(); return true; };
  let x = d.hajime[0], y = d.hajime[1], tx = x, ty = y, vx = 0, hold = null, raf = 0, last = 0, FW = 248, FH = 131, mita = [], busy = false, timer = 0, dwell = 0, t0 = performance.now(), kage = 0;
  const nokori = () => d.mato.map((m, i) => i).filter((i) => !mita.includes(i));
  function put(now) {
    const yure = hold || env.reduced ? 0 : Math.sin((now - t0) / 900) * 1.2, r = KR + clamp(vx * 0.5, -9, 9) + yure;
    A.style.translate = (x - home[0]) / 10.8 / B[2] * 100 + '% ' + (y - home[1]) / 10.8 / B[3] * 100 + '%'; A.style.rotate = r - KR + 'deg';
    katachi(x, y, FW, FH, r * Math.PI / 180, 0);
  }
  function katachi(cx, cy, w, h, a, s) {
    const C = Math.cos(a), S = Math.sin(a), p = (u, v) => [cx + u * w * C - v * h * S, cy + u * w * S + v * h * C]; koi.style.clipPath = 'polygon(' + [[-1, -1], [1, -1], [1, 1], [-1, 1]].map((q) => p(...q).map((v) => (v / 10.8).toFixed(2) + '%').join(' ')).join(',') + ')';
    const [hx, hy] = p(s, 1), dx = hx - d.ito[0], dy = hy - d.ito[1]; ito.style.width = Math.hypot(dx, dy) / 10.8 + '%'; ito.style.rotate = Math.atan2(dy, dx) + 'rad';
  }
  function hirogeru(ms) {
    cancelAnimationFrame(raf); raf = -1; const i = img(A), k = 560 / (KW + 24), a = KR * Math.PI / 180, x0 = x, y0 = y, t1 = performance.now(); if (ms) env.play('kasha', 0.8);
    const f = () => {
      const u = ms ? ss(Math.min(1, (performance.now() - t1) / ms)) : 1, cx = x0 + (KX - x0) * u, cy = y0 + (KY - y0) * u, w = FW + (KW / 2 - FW) * u, h = FH + (KH / 2 - FH) * u, X = (cx - KX) * Math.cos(a) + (cy - KY) * Math.sin(a), Y = (cy - KY) * Math.cos(a) - (cx - KX) * Math.sin(a);
      hg.setTransform(k, 0, 0, k, 280, 280 * (KH + 24) / (KW + 24)); hg.clearRect(-KW, -KH, KW * 2, KH * 2); hg.save(); hg.beginPath(); hg.rect(X - w, Y - h, w * 2, h * 2); hg.clip(); hg.translate(X, Y); hg.scale(w / FW * 1.08, h / FH * 1.08); hg.rotate(-a); hg.drawImage(i, -B[2] * 5.4, -B[3] * 5.4, B[2] * 10.8, B[3] * 10.8); hg.restore();
      hg.strokeStyle = 'rgb(120,8,14)'; hg.lineWidth = 9; hg.lineJoin = 'round'; hg.strokeRect(X - w, Y - h, w * 2, h * 2); katachi(cx, cy, w, h, a, -0.84 * u); A.style.visibility = 'hidden'; if (u < 1) requestAnimationFrame(f);
    }; f();
  }
  function mitsuketa(i) {
    if (busy) return; busy = true; hold = null; mita.push(i); clearTimeout(timer); [tx, ty] = d.mato[i]; env.play('kirarin', mita.length === 1 ? 1 : 1.2); if (env.tsubu) env.tsubu.emit({ fx: 'kira', x: tx / 10.8, y: ty / 10.8, w: 46, h: 24, n: 12 });
    setTimeout(() => { busy = false; susumu(); }, 900); if (mita.length === d.mato.length) setTimeout(() => hirogeru(1100), 1900);
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 30) return; const dt = Math.min(0.06, (now - last) / 1000); last = now;
    const k = 1 - Math.exp(-dt * (hold ? 15 : 6)), mx = (tx - x) * k, my = (ty - y) * k; x += mx; y += my; vx += (mx / dt / 60 - vx) * 0.3; if (Math.abs(vx) < 0.01) vx = 0; put(now);
    if (hold && !busy && mita.length < d.mato.length) { const i = nokori().find((n) => Math.abs(x - d.mato[n][0]) < 66 && Math.abs(y - d.mato[n][1]) < 52); if (i == null) dwell = 0; else if ((dwell += dt) > 0.34) { dwell = 0; mitsuketa(i); } }
  }
  function jibun() {
    const n = nokori(); if (busy || !n.length) return; hold = null; clearTimeout(timer); const i = n.sort((a, b) => Math.hypot(d.mato[a][0] - x, d.mato[a][1] - y) - Math.hypot(d.mato[b][0] - x, d.mato[b][1] - y))[0], a = [x, y], s = performance.now(), ms = 1500; busy = true; env.play('fuwa', 1.1);
    const f = () => { const u = ss(Math.min(1, (performance.now() - s) / ms)); tx = a[0] + (d.mato[i][0] - a[0]) * u; ty = a[1] + (d.mato[i][1] - a[1]) * u - Math.sin(u * Math.PI) * 40; if (u < 1) requestAnimationFrame(f); else { busy = false; setTimeout(() => mitsuketa(i), 420); } }; f();
  }
  put(0); if (!env.reduced) raf = requestAnimationFrame(tick);

  return {
    ready() {},
    down(step, px, py) { yubi = 1; if (busy) return; clearTimeout(timer); const X = px * 10.8, Y = py * 10.8, on = Math.abs(X - x) < B[2] * 5.4 && Math.abs(Y - y) < B[3] * 5.4; hold = on ? [X - x, Y - y] : [0, 40]; dwell = 0; kage = 0; },
    move(step, px, py) { if (!hold || busy) return; if (!kage) { kage = 1; env.play('kasha', 1.1); } tx = clamp(px * 10.8 - hold[0], 60, 1020); ty = clamp(py * 10.8 - hold[1], 60, 960); },
    up(step, px, py, was) { if (hanasu() || busy) return true; if (!hold) { if (was) timer = setTimeout(jibun, 2600); return was; } if (!was) { hold = null; return false; } hold = null; timer = setTimeout(jibun, 2600); return true; },
    auto() { jibun(); },
    finish() { mita = d.mato.map((m, i) => i); [x, y] = [tx, ty] = home; vx = 0; img(A).decode().catch(() => {}).then(() => hirogeru(0)); },
  };
}
