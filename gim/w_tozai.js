const PI = Math.PI, K = 0.86, HABA = 2600, NISHI = 0, S = 1.1, MIE = 1080 / S, HIGASHI = HABA - MIE, HAJIME = 800, TOP = 134, TAKASA = 720, TH = TAKASA * S, OBI = 10, JI = [[0, 720, 84], [1, 720, 230], [2, 2258, 84], [3, 2258, 230]];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [c, g] = sheet(1080 * K, 1080 * K), [sc, sg] = sheet(1080 * K, TH * K), box = document.createElement('div'); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[env.d.mae]);
  const nuno = env.layers.nuno.querySelector('img'), buhin = env.layers.buhin.querySelector('img');
  let ZN = 1, ZB = 1, ok = false, raf = 0, last = 0, t = 0, step = 0, done = -1, ox = HAJIME, v = 0, goal = null, held = false, lx = 0, kaze = 1, aruku = 0, muki = 1, tomari = 9, pika = [null, null, null, null], mon = 0, monTo = 0, monT = 9, tobi = -1, oto = 0, matsu = -1;
  const hashi = (s) => s === 0 ? NISHI : HIGASHI;
  const B = (q, x, y, w, h, dx, dy, dw, dh) => q.drawImage(buhin, x * ZB, y * ZB, w * ZB, h * ZB, dx, dy, dw, dh);

  function tako(q, x, y, s, rot, kage, shippo) {
    q.save(); q.translate(x, y); q.rotate(rot); q.scale(s, s);
    for (const e of [-1, 1]) {
      const n = 10, P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([e * 128 + Math.sin(t * 3.1 + e - u * 4.2) * 30 * u - rot * 160 * u, 270 + u * shippo]); }
      q.beginPath(); P.forEach(([a, b], i) => i ? q.lineTo(a - 11, b) : q.moveTo(a - 11, b)); P.reverse().forEach(([a, b]) => q.lineTo(a + 11, b)); q.closePath(); q.fillStyle = '#f7f2e3'; q.fill(); q.lineWidth = 5; q.strokeStyle = '#24497a'; q.stroke(); P.forEach(([a, b], i) => { if (i % 2) { q.fillStyle = '#cc4030'; q.fillRect(a - 9, b - 7, 18, 14); } });
    }
    if (kage) { q.shadowColor = 'rgba(20,45,70,.42)'; q.shadowBlur = 26 * K; q.shadowOffsetX = 14 * K; q.shadowOffsetY = 24 * K; } B(q, 0, 0, 610, 604, -305, -302, 610, 604); q.shadowColor = 'transparent';
    const u = clamp(monT / 0.42, 0, 1), i = u < 0.5 ? mon : monTo, w = Math.abs(Math.cos(u * PI)) * 168 * (tobi >= 0 ? 1 - ss(tobi * 2.4) : 1); if (w > 1) B(q, 620 + i * 110, 0, 104, 104, -w / 2, 22, w, 168);
    q.restore();
  }
  function draw() {
    if (!ok) return; const q = sg; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, sc.width, sc.height); q.setTransform(K * S, 0, 0, K * S, 0, 0);
    const a = clamp(ox, 0, HIGASHI), over = ox - a; q.drawImage(nuno, a * ZN, 0, MIE * ZN, TAKASA * ZN, -over, 0, MIE, TAKASA);
    JI.forEach(([i, x, y], j) => { const p = pika[j]; if (p == null) return; const u = clamp((t - p) / 0.16, 0, 1), s = mix(1.7, 1, u * u); if (x - ox > MIE || x - ox < -160) return; q.globalAlpha = u; B(q, 620 + (i % 2) * 155, 110 + (i >> 1) * 155, 150, 150, x - ox + 75 - 75 * s, y + 75 - 75 * s, 150 * s, 150 * s); q.globalAlpha = 1; });
    const ko = tomari > 0.25 ? 1 : Math.floor(aruku / 44) % 2, m = tomari > 0.5 ? -1 : muki, hx = 498, hy = 660 - (ko ? 5 : 0), tx = 372, ty = 222 + Math.sin(t * 1.5) * 10, rot = Math.sin(t * 1.15) * 0.05 + clamp(v * 0.00016, -0.22, 0.22);
    if (tobi < 0) { const px = hx + m * 78, py = hy - 133; q.strokeStyle = '#24497a'; q.lineWidth = 2.6; q.beginPath(); q.moveTo(tx, ty + 30); q.quadraticCurveTo(mix(tx, px, 0.5) - 20, mix(ty, py, 0.5) + 60, px, py); q.stroke(); tako(q, tx, ty, 0.46, rot, false, 190); }
    q.save(); q.translate(hx, hy); q.scale(-m, 1); B(q, 620 + ko * 160, 424, 150, 186, -84, -182, 150, 186); q.restore();
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(K, 0, 0, K, 0, 0); const A = 5 + kaze * 12, gr = g.createLinearGradient(0, 0, 1080, 0), suso = [];
    const nami = (x) => Math.sin(x * 0.0071 - t * 2.1) + 0.55 * Math.sin(x * 0.0163 - t * 3.3 + 1);
    for (let x = 0; x < 1080; x += OBI) { const dy = nami(x) * A; g.drawImage(sc, x * K, 0, OBI * K, TH * K, x, TOP, OBI + 0.8, TH + dy); suso.push([x, TOP + TH + dy]); }
    for (let i = 0; i <= 27; i++) { const x = i * 40, k = Math.cos(x * 0.0071 - t * 2.1) + 0.8 * Math.cos(x * 0.0163 - t * 3.3 + 1), e = clamp(k * (0.045 + kaze * 0.045), -0.14, 0.15); gr.addColorStop(i / 27, e > 0 ? 'rgba(28,56,92,' + e.toFixed(3) + ')' : 'rgba(255,255,255,' + (-e).toFixed(3) + ')'); }
    g.beginPath(); g.moveTo(0, TOP); for (const [x, y] of suso) g.lineTo(x, y); g.lineTo(1080, suso[suso.length - 1][1]); g.lineTo(1080, TOP); g.closePath(); g.fillStyle = gr; g.fill(); if (tobi >= 0) { g.fillStyle = 'rgba(247,242,227,' + (0.42 * ss(tobi)).toFixed(3) + ')'; g.fill(); }
    if (tobi >= 0) { const u = clamp(tobi, 0, 1), e = 1 - Math.pow(1 - u, 3), h = Math.sin(u * PI) * 34; tako(g, mix(tx * S, 540, e), mix(TOP + ty * S, 556, e) - h, mix(0.46 * S, 1.2, e) + Math.sin(u * PI) * 0.1, (1 - e) * -0.5 + Math.sin(u * PI) * 0.16, true, mix(190, 118, e)); }
  }
  const osu = (j) => { if (pika[j] == null) { pika[j] = t; env.play('pon', [1.05, 0.9, 1.2, 1.02][j]); } };
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 31) return;
    const dt = Math.min(0.05, (now - last) / 1000), mae = ox; last = now; t += dt; monT += dt;
    if (step < 2 && done < step) {
      const e = hashi(step);
      if (!held) { if (goal != null) v += ((goal - ox) * 9 - v * 5.6) * dt; else v *= Math.exp(-dt * 4); v = clamp(v, -1500, 1500); ox += v * dt; if (step === 0 ? ox < 0 : ox > HIGASHI) { ox = e; v = 0; } }
      if (Math.abs(ox - e) < 3 && matsu < 0) { matsu = t; mon = monTo; monTo = step + 1; monT = 0; env.play('hyoshigi', 1 + step * 0.1); }
      if (matsu >= 0) { if (t > matsu + 0.2) osu(step * 2); if (t > matsu + 0.55) osu(step * 2 + 1); if (t > matsu + 1.15) { done = step; matsu = -1; goal = null; held = false; mon = monTo; env.go(); } }
    }
    const d = ox - mae; if (Math.abs(d) > 0.6) { muki = d < 0 ? -1 : 1; aruku += Math.abs(d); tomari = 0; if (aruku - oto > 88) { oto = aruku; env.play('kotsu', 1.25 + (aruku % 3) * 0.06); } } else tomari += dt;
    kaze += (clamp(Math.abs(d) / dt / 900, 0.12, 1) - kaze) * dt * 3;
    if (tobi >= 0 && tobi < 1) { tobi = Math.min(1, tobi + dt / 0.95); if (tobi >= 1) { done = 2; env.go(); } }
    draw();
  }
  const start = () => { if (!raf && ok && !env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const hiku = () => { if (tobi < 0) { tobi = 0; env.play('kaze', 1.1); env.play('kasa', 0.9); } };
  const finish = () => { ox = HIGASHI; pika = [-9, -9, -9, -9]; mon = monTo = 2; monT = 9; tobi = 1; done = 3; if (ok) draw(); };
  Promise.all([nuno, buhin].map((i) => i.decode().catch(() => {}))).then(() => { ZN = nuno.naturalWidth / HABA; ZB = buhin.naturalWidth / 1040; ok = true; draw(); start(); });
  return {
    ready(s) { step = s; start(); },
    down(s, x) { if (done < s && s < 2 && matsu < 0) { held = true; goal = null; lx = x; v = 0; } },
    move(s, x) {
      if (done >= s) return; if (s === 2) { hiku(); return; } if (s > 2 || !held) return;
      const d = (lx - x) * 16.4; lx = x; v = d * 12; ox = clamp(ox + d, s === 0 ? 0 : -20, s === 0 ? HAJIME + 60 : HIGASHI); if (Math.abs(ox - hashi(s)) < 3) held = false;
    },
    up(s, x, y, was) { const h = held; held = false; if (done >= s) return true; if (s < 2 && (h && was || matsu >= 0)) { if (Math.abs(ox - hashi(s)) < (s ? HIGASHI : HAJIME) * 0.66) goal = hashi(s); return true; } return was; },
    auto(s) { if (s < 2) goal = hashi(s); else if (s === 2) hiku(); },
    finish,
  };
}
