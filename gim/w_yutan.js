const K = 0.62, S = Math.round(1080 * K), OBI = 2, ORI = 96, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const wrap = env.layers[d.nuno], img = wrap.querySelector('img'), [BX, BY, BW, BH] = env.boxes[d.nuno].map((v) => v * 10.8 * K), w = Math.round(BW), h = Math.round(BH), SUSO = d.suso * K;
  const box = document.createElement('div'), [view, g] = sheet(S, S), [omote, og] = sheet(w, h), [ura, ug] = sheet(w, h); box.className = 'layer full'; view.className = 'nuri'; box.appendChild(view); env.stage.insertBefore(box, env.layers[d.mae]);
  const mid = (d.oku[0] + d.oku[1]) / 2; let cx = mid, o = 0, v = 0, to = 0, ok = false, raf = 0, last = 0, motsu = null, kai = 0, owari = false, oto = -1000;
  img.decode().catch(() => {}).then(() => {
    og.drawImage(img, 0, 0, w, h); ug.drawImage(omote, 0, 0);
    ug.globalCompositeOperation = 'source-atop'; ug.fillStyle = 'rgba(226,214,160,.62)'; ug.fillRect(0, 0, w, h);
    ok = true; wrap.style.visibility = 'hidden'; draw();
  });
  const agaru = (x) => { const r = Math.abs(x - cx) / (150 + o * 0.42); return r > 2.4 ? 0 : o * Math.pow(0.5 + 0.5 * Math.cos(Math.min(1, r / 1.62) * Math.PI), 0.72); };
  function draw() {
    g.clearRect(0, 0, S, S); if (!ok) return;
    if (o < 1) { g.drawImage(omote, BX, BY); return; }
    for (let i = 0; i < w; i += OBI) {
      const x = BX + i, a = agaru(x / K) * K, ori = Math.min(a * 0.6, ORI * K), hiku = a - ori, fy = SUSO - a;
      if (a < 1) { g.drawImage(omote, i, 0, OBI, h, x, BY, OBI, h); continue; }
      const n = fy - BY, m = a * 0.05; if (n > 0) g.drawImage(omote, i, 0, OBI, n + hiku, x, BY - m, OBI, n + m);
      const nami = ori * (1 + 0.06 * Math.sin(x / 13) + 0.05 * Math.sin(x / 29)), y0 = SUSO - BY;
      g.globalAlpha = 0.3; g.fillStyle = '#12352f'; g.fillRect(x, fy - nami - 7, OBI, 8); g.globalAlpha = 1;
      g.save(); g.translate(x, fy); g.scale(1, -1); g.drawImage(ura, i, y0 - nami, OBI, nami + 6, 0, 0, OBI, nami + 6); g.restore();
      g.globalAlpha = 0.34; g.fillStyle = '#fff3cf'; g.fillRect(x, fy - nami * 0.62, OBI, nami * 0.3);
      g.globalAlpha = 0.42; g.fillStyle = '#3a4a2e'; g.fillRect(x, fy - 4.5, OBI, 5); g.globalAlpha = 0.16; g.fillStyle = '#2a1c22'; for (const q of [9, 18, 30]) g.fillRect(x, fy, OBI, Math.min(a, q)); g.globalAlpha = 1;
    }
    g.save(); g.globalCompositeOperation = 'source-atop'; g.strokeStyle = '#163f34'; g.lineCap = 'round';
    for (const [s, b, l] of [[-1, 0.55, 0.5], [-1, 0.95, 0.8], [1, 0.5, 0.55], [1, 0.9, 0.85], [1, 1.25, 1]]) { const X = cx + s * (150 + o * 0.42) * b, y = d.suso - agaru(X), u = Math.min(1, o / 200); g.globalAlpha = 0.3 * u; g.lineWidth = 5 * K; g.beginPath(); g.moveTo((X + s * 6) * K, (y - 84) * K); g.quadraticCurveTo((X + s * 40 * l) * K, (y - 150) * K, (X + s * 24 * l) * K, (y - 190 - o * 0.1) * K); g.stroke(); }
    g.restore();
  }
  function tick(now) {
    raf = 0; if (now - last < 31) { run(); return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    v += ((to - o) * (motsu ? 260 : 70) - v * (motsu ? 30 : 12.5)) * dt; o = Math.max(0, o + v * dt);
    draw(); if (Math.abs(v) > 1.5 || Math.abs(to - o) > 0.8) run();
  }
  function run() { if (!raf) raf = requestAnimationFrame(tick); }
  const nuno = (p) => { const n = performance.now(); if (n - oto > 420) { oto = n; env.play('fuwa', p); } };
  function akeru(ms) { if (owari) return; owari = true; motsu = null; to = d.hiraku; const x0 = cx, t0 = performance.now(), f = (now) => { const u = Math.min(1, (now - t0) / 700); cx = x0 + (mid - x0) * u * u * (3 - 2 * u); run(); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); nuno(0.8); setTimeout(() => env.go(), ms); }
  return {
    down(step, x, y) { if (owari) return; motsu = [y * 10.8 + (to > 0 ? to : 0)]; if (o < 2) cx = clamp(x * 10.8, d.oku[0], d.oku[1]); },
    move(step, x, y) { if (!motsu || owari) return; const t = clamp(motsu[0] - y * 10.8, 0, d.hiraku + 26); if (Math.abs(t - to) > 16) nuno(0.9 + t / 900); to = t; cx += (clamp(x * 10.8, d.oku[0], d.oku[1]) - cx) * 0.12; run(); },
    up(step, x, y, was) { motsu = null; if (!was) return false; if (owari) return true; kai++; if (to > d.hiraku * 0.5 || (kai > 1 && to > 30)) akeru(700); else { to = 0; nuno(0.7); run(); } return true; },
    auto() { akeru(1000); },
    finish() { cancelAnimationFrame(raf); owari = true; cx = mid; o = to = d.hiraku; v = 0; draw(); },
  };
}
