const K = 0.6, S = 648, mix = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, [HX, HY] = d.hi, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const kira = env.layers[d.kira].querySelector('img'), kb = env.boxes[d.kira].map((v) => v * 10.8 * K), hiS = env.layers[d.hiS];
  env.layers[d.kira].style.visibility = 'hidden';
  const yami = document.createElement('div'); yami.className = 'layer full'; yami.style.background = '#8d7fb6'; yami.style.mixBlendMode = 'multiply';
  const box = document.createElement('div'), [view, g] = sheet(S, S), [men, mg] = sheet(S, S); box.className = 'layer full'; view.className = 'nuri'; box.appendChild(view);
  const m = env.layers[d.mae]; env.stage.insertBefore(yami, m); env.stage.insertBefore(box, m);
  const [gyo, gg] = sheet(128, 4), gr = gg.createLinearGradient(0, 0, 128, 0); for (const [o, a] of [[0, 0], [0.22, 0.55], [0.36, 1], [0.64, 1], [0.78, 0.55], [1, 0]]) gr.addColorStop(o, 'rgba(0,0,0,' + a + ')'); gg.fillStyle = gr; gg.fillRect(0, 0, 128, 4);
  let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const TEN = Array.from({ length: 90 }, () => [Math.pow(R(), 0.7), (R() + R() - 1) * 1.1, R() * 7, 0.6 + R()]);
  const W = [d.a, d.b].map((o, i) => ({ el: env.layers[o.l], bw: env.boxes[o.l][2] * 10.8, bh: env.boxes[o.l][3] * 10.8, x0: o.x, y: o.y, x: i ? 1290 : o.x, to: i ? 1290 : o.x, on: i ? 0 : 1, aruku: 0, muki: 0 }));
  let hi = 0.12, hiTo = 0.12, hutoi = 1, raf = 0, last = 0, motsu = null, zure = 0, ido = 0, owari = -1, oto = 0, taiki = 0, yori = 0, moto = null, t0 = performance.now();

  function michi(w, T) {
    const n = 92, a = w.on * mix(0.5, 1, hi); if (a <= 0.01) return; mg.globalAlpha = a;
    for (let i = 0; i < n; i++) {
      const u = i / n, t = u * u * 0.6 + u * 0.4, y = mix(HY, w.y - 4, t), x = mix(HX, w.x, t) + Math.sin(T * 2.3 + i * 1.9) * (1 + t * 9) + Math.sin(T * 1.3 + i * 0.7) * t * 8, h = mix(9, 78 * hutoi, Math.pow(t, 0.8)) * (0.86 + 0.2 * Math.sin(i * 2.7 + T * 1.9));
      mg.drawImage(gyo, (x - h * 1.5) * K, y * K, h * 3 * K, Math.max(1.6, (w.y - HY) / n * (0.5 + t) * K * 1.6));
    }
  }
  function kage(x, y, h, r) {
    const dx = (x - HX) / (y - HY), l = h * 0.62; g.beginPath(); g.moveTo((x - r) * K, (y - 5) * K); g.lineTo((x + r) * K, (y - 5) * K); g.quadraticCurveTo((x + dx * l + r * 1.9) * K, (y + l * 0.7) * K, (x + dx * l + r * 0.9) * K, (y + l) * K); g.lineTo((x + dx * l - r * 0.9) * K, (y + l) * K); g.quadraticCurveTo((x + dx * l - r * 1.9) * K, (y + l * 0.7) * K, (x - r) * K, (y - 5) * K); g.fill();
  }
  function draw(now) {
    raf = 0; if (owari === 9) return;
    if (now - last < (owari === 2 && Math.abs(W[1].to - W[1].x) < 1 ? 62 : 31)) { run(); return; }
    const dt = Math.min(0.06, (now - last) / 1000), T = (now - t0) / 1000; last = now;
    hi += (hiTo - hi) * (1 - Math.exp(-dt * 1.6)); hutoi += ((owari === 2 ? 2.1 : 1 + yori) - hutoi) * (1 - Math.exp(-dt * (motsu ? 6 : 2)));
    for (const w of W) {
      const v = clamp((w.to - w.x) * 5, -330, 330) * dt; w.x += v; w.aruku += Math.abs(v); w.muki += (clamp(v * 0.5, -2.4, 2.4) - w.muki) * 0.2; w.on = w.x > 1130 ? 0 : 1;
      w.el.style.translate = ((w.x - w.x0) / w.bw * 100).toFixed(2) + '% ' + (-Math.abs(Math.sin(w.aruku / 26)) * 5 / w.bh * 100).toFixed(2) + '%'; w.el.style.rotate = (w.muki + Math.sin(w.aruku / 26) * 1.1 * Math.min(1, Math.abs(v) * 0.6)).toFixed(2) + 'deg';
    }
    hiS.style.translate = '0 ' + ((1 - ss(hi)) * 46).toFixed(2) + '%'; yami.style.opacity = (0.72 * (1 - ss(hi))).toFixed(3);
    mg.globalAlpha = 1; mg.globalCompositeOperation = 'source-over'; mg.clearRect(0, 0, S, S); for (const w of W) michi(w, T);
    mg.globalAlpha = 1; mg.globalCompositeOperation = 'source-in'; mg.drawImage(kira, kb[0], kb[1], kb[2], kb[3]);
    g.clearRect(0, 0, S, S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(men, 0, 0);
    g.globalCompositeOperation = 'lighter'; const r = mix(110, 330, hi) * K, cy = (306 + (1 - ss(hi)) * 101) * K, q = g.createRadialGradient(HX * K, cy, 0, HX * K, cy, r); q.addColorStop(0, 'rgba(255,214,150,' + (0.5 * hi + 0.1).toFixed(2) + ')'); q.addColorStop(0.35, 'rgba(255,190,130,' + (0.2 * hi).toFixed(2) + ')'); q.addColorStop(1, 'rgba(255,190,130,0)'); g.fillStyle = q; g.fillRect(0, 0, S, HY * K);
    g.fillStyle = '#fffdf2'; g.globalCompositeOperation = 'source-over';
    for (const w of W) if (w.on) for (const [t, s, p, z] of TEN) { const b = Math.sin(T * 3.1 * z + p) * 1.6 - 0.6; if (b <= 0) continue; g.globalAlpha = Math.min(1, b) * mix(0.5, 1, hi); const x = mix(HX, w.x, t) + s * mix(9, 62 * hutoi, t), y = mix(HY + 3, w.y - 10, t), l = mix(3, 17, t) * z; g.beginPath(); g.ellipse(x * K, y * K, l * K, mix(0.9, 2.6, t) * K, 0, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#5b4a86'; g.globalAlpha = 0.16 + 0.22 * hi; const [A, B] = W; kage(A.x - 50, A.y, 320, 34); kage(A.x + 82, A.y, 210, 22); if (B.on) { kage(B.x - 30, B.y, 280, 28); kage(B.x + 114, B.y, 120, 20); }
    g.globalAlpha = 1; run();
  }
  function run() { if (!raf) raf = requestAnimationFrame(draw); }
  const susumu = (step, ms) => { if (owari >= step) return; owari = step; motsu = null; clearTimeout(taiki); setTimeout(() => env.go(), ms); };
  const ashi = () => { const n = performance.now(); if (n - oto > 380) { oto = n; env.play('sa', 0.7 + R() * 0.3); } };
  const yobu = () => { W[1].to = Math.min(W[1].to, 800); hiTo = Math.max(hiTo, 0.74); };
  kira.decode().catch(() => {}).then(() => { if (env.reduced) return; run(); });
  return {
    ready(step) { if (step === 1) W[0].to = Math.min(W[0].to, 430); },
    down(step, x) { x *= 10.8; motsu = step === 1 || (W[1].on && Math.abs(x - W[1].x) < Math.abs(x - W[0].x)) ? W[1] : W[0]; if (step === 2) { motsu = owari < 2 ? W[0] : null; moto = moto || [W[0].x, W[1].x]; zure = x; } else { if (motsu === W[1] && W[1].x > 1130) W[1].x = 1120; zure = clamp(motsu.x - x, -90, 90); } clearTimeout(taiki); },
    move(step, x) {
      if (!motsu || owari >= step) return; x = clamp(x, 0, 100);
      if (step === 2) { const q = x * 10.8; yori = clamp(yori + Math.abs(q - zure) / 215, 0, 1); zure = q; W.forEach((w, i) => (w.to = mix(moto[i], d.narabu[i], yori))); hiTo = mix(0.74, 1, yori); ashi(); if (yori >= 1) susumu(2, 500); run(); return; }
      const [a, b] = motsu === W[0] ? [130, W[1].on ? W[1].x - 250 : 880] : [W[0].x + 250, 930], t = clamp(x * 10.8 + zure, a, b);
      ido += Math.abs(t - motsu.to); motsu.to = t; ashi(); if (step === 0) hiTo = clamp(0.12 + ido / 2200, 0.12, 0.5); else hiTo = Math.max(hiTo, 0.74);
    },
    up(step, x, y, was) {
      if (!was) return false; motsu = null; if (step === 2) { if (owari >= 2) return true; return false; }
      if (step === 0) { if (ido > 260) taiki = setTimeout(() => susumu(0, 0), 900); } else { yobu(); susumu(1, 1100); }
      return true;
    },
    auto(step) {
      motsu = null; clearTimeout(taiki); env.play('sa', 0.8);
      if (step === 0) { if (owari >= 0) return; hiTo = 0.5; W[0].to = 800; setTimeout(() => { W[0].to = 330; }, 1700); susumu(0, 3200); }
      else if (step === 1) { yobu(); susumu(1, 2100); }
      else { if (owari >= 2) return; hiTo = 1; W[0].to = d.narabu[0]; W[1].to = d.narabu[1]; susumu(2, 1500); }
    },
    finish() { cancelAnimationFrame(raf); W[0].x = W[0].to = d.narabu[0]; W[1].x = W[1].to = d.narabu[1]; hi = hiTo = 1; hutoi = 2.1; kira.decode().catch(() => {}).then(() => { last = 0; draw(performance.now()); cancelAnimationFrame(raf); owari = 9; }); },
  };
}
