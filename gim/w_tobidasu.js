const PI = Math.PI, KAK = 0.593, S0 = Math.sin(KAK), C0 = Math.cos(KAK), F = 1800, W = 700, H = 480, AKE = 1.7, K = 0.86, MADO = [-150, -50, 50, 150], MZ = 428, MR = 37, BAN = [2, 0, 2, 7];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const TATE = [[0, 0, 600, 410, 0, 0, 70, 0], [610, 0, 400, 130, 0, 0, 118, 0], [0, 415, 460, 270, 0, 74, 120, 1], [610, 135, 400, 220, 0, 112, 158, 1], [470, 415, 140, 240, -272, 0, 146, 0], [620, 415, 140, 240, 272, 0, 146, 0]];

export function create(env) {
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [c, g] = sheet(1080 * K, 1080 * K), box = document.createElement('div'); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[env.d.mae]);
  const im = (n) => env.layers[n].querySelector('img'), [buhin, omote, naka, yuka] = ['buhin', 'omote', 'naka', 'yuka'].map(im);
  let kage = null, yk = null, yg = null, Z = 1, ok = false, raf = 0, last = 0, t = 0, step = 0, done = -1, p = 0, v = 0, goal = 0, ima = 0, held = false, ly = 0, kuchi = 0, kuchiM = 0, kuchiT = [], kaku = 0, mawaru = null, snd = 0, owari = false, dirty = true;

  const cam = () => { const u = ss(0, 1, ima); return { q: mix(1.1, 1, u), y: mix(420, 628, u) }; };
  const sha = (m, y, z) => { const s = F / (F - (y * S0 + z * C0)) * m.q; return [s, m.y - (y * C0 - z * S0) * s]; };
  function men(m, img, sx, sy, sw, sh, x, w, v0, h, d, th, ura = false, ox = 0, oy = 0) {
    const si = Math.sin(th), co = Math.cos(th), pt = (v) => sha(m, v * si, d + v * co), a = pt(v0), b = pt(v0 + h), n = clamp(Math.ceil(Math.abs(a[1] - b[1]) / 3.2), 1, 150); if (Math.abs(a[1] - b[1]) < 0.6) return;
    let A = a; for (let j = 0; j < n; j++) { const B = pt(v0 + h * (j + 1) / n), s = (A[0] + B[0]) / 2, y = Math.min(A[1], B[1]), r = ura ? j / n : 1 - (j + 1) / n; g.drawImage(img, sx, sy + sh * r, sw, sh / n, 540 + (x - w / 2) * s + ox, y - 0.3 + oy, w * s, Math.abs(A[1] - B[1]) + 0.9); A = B; }
  }
  const shikaku = (m, th, f) => { const a = sha(m, 0, 0), b = sha(m, H * Math.sin(th), H * Math.cos(th)), w = W / 2; g.beginPath(); g.moveTo(540 - w * a[0], a[1]); g.lineTo(540 + w * a[0], a[1]); g.lineTo(540 + w * b[0], b[1]); g.lineTo(540 - w * b[0], b[1]); g.closePath(); if (f) { g.fillStyle = f; g.fill(); } };
  function suji() {
    const k = yk.width / W; yg.setTransform(1, 0, 0, 1, 0, 0); yg.drawImage(yuka, 0, 0, yk.width, yk.height); yg.setTransform(k, 0, 0, k, 0, 0);
    MADO.forEach((x, i) => {
      const n = mawaru ? mawaru[i] : [7, 1, 4, 9][i], a = Math.floor(n), u = n - a; yg.save(); yg.beginPath(); yg.arc(x + W / 2, MZ, MR, 0, PI * 2); yg.clip(); yg.fillStyle = '#fffaf0'; yg.fillRect(x + W / 2 - 50, MZ - 50, 100, 100);
      for (const e of [0, 1]) { const q = (a + e) % 10; yg.drawImage(buhin, q * 70 * Z, 700 * Z, 70 * Z, 84 * Z, x + W / 2 - 31, MZ - 39 + (e - u) * 78, 62, 76); }
      const s = yg.createLinearGradient(0, MZ - MR, 0, MZ + MR); s.addColorStop(0, 'rgba(70,40,10,.4)'); s.addColorStop(0.3, 'rgba(70,40,10,0)'); s.addColorStop(1, 'rgba(70,40,10,.12)'); yg.fillStyle = s; yg.fillRect(x + W / 2 - 50, MZ - 50, 100, 100); yg.restore();
    });
  }
  function draw() {
    if (!ok) return; suji();
    const m = cam(), th = 0.05 + (AKE - 0.05) * ima + kaku, near = sha(m, 0, H), mae = th > KAK + 0.004; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(K, 0, 0, K, 0, 0);
    g.save(); g.shadowColor = 'rgba(70,38,0,.5)'; g.shadowBlur = 26 * K; g.shadowOffsetX = 10 * K; g.shadowOffsetY = 14 * K; shikaku(m, 0, '#fff6e2'); g.restore();
    men(m, yk, 0, 0, yk.width, yk.height, 0, W, 0, H, 0, 0, true);
    g.fillStyle = '#d9c8a2'; g.fillRect(540 - W / 2 * near[0], near[1], W * near[0], 5);
    if (!mae) {
      const b = sha(m, H * Math.sin(th), H * Math.cos(th)); g.save(); g.globalAlpha = 0.3 * (1 - ima); g.fillStyle = '#3c2400'; g.beginPath(); g.rect(540 - W / 2 * near[0], Math.min(b[1], near[1]) - 4, W * near[0], Math.max(0, near[1] - b[1]) + 4); g.fill(); g.restore();
      men(m, omote, 0, 0, omote.naturalWidth, omote.naturalHeight, 0, W, 0, H, 0, th, true); shikaku(m, th, 'rgba(255,250,220,' + (0.16 * ss(0, KAK, th)).toFixed(3) + ')'); g.fillStyle = '#f5ecd4'; g.fillRect(540 - W / 2 * b[0], b[1] - 1, W * b[0], 5); return;
    }
    const oki = ss(KAK, PI / 2, th), y0 = sha(m, 0, 0)[1];
    men(m, naka, 0, 0, naka.naturalWidth, naka.naturalHeight, 0, W, 0, H, 0, th); shikaku(m, th, 'rgba(50,30,40,' + (0.5 * (1 - oki)).toFixed(3) + ')');
    const o = g.createLinearGradient(0, y0 - 60, 0, y0 + 50); o.addColorStop(0, 'rgba(60,34,20,0)'); o.addColorStop(0.55, 'rgba(60,34,20,.36)'); o.addColorStop(1, 'rgba(60,34,20,0)'); g.fillStyle = o; g.fillRect(540 - W / 2 * m.q, y0 - 60, W * m.q, 110);
    g.fillStyle = 'rgba(60,34,20,.26)'; g.beginPath(); { const e = sha(m, 0, 128); g.ellipse(546, e[1] + 4, 262 * e[0], 24 * oki + 4, 0, 0, PI * 2); } g.fill();
    for (const [sx, sy, sw, sh, x, v0, d, up] of TATE) {
      const v1 = v0 + up * kuchi * 56, box = [sx * Z, sy * Z, sw * Z, sh * Z];
      g.globalAlpha = 0.24; men(m, kage, ...box, x, sw, v1, sh, d, th, false, 9, 8); g.globalAlpha = 1;
      men(m, buhin, ...box, x, sw, v1, sh, d, th);
    }
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 31) return;
    const dt = Math.min(0.05, (now - last) / 1000), mae = ima; last = now; t += dt;
    if (step === 0 && done < 0) {
      if (!held) { const g0 = goal > 0.5 ? 1 : 0.1 + Math.max(0, Math.sin(t * 2.4)) * 0.05; v += ((g0 - p) * (g0 > 0.5 ? 46 : 60) - v * (g0 > 0.5 ? 6.6 : 12)) * dt; p += v * dt; }
      ima += (clamp(p, 0, 1.12) - ima) * Math.min(1, dt * 16);
      if (mae < 0.34 && ima >= 0.34) env.play('poyon', 0.9); if (!held && goal > 0.5 && Math.abs(ima - 1) < 0.012 && Math.abs(v) < 0.06) { ima = p = 1; done = 0; env.go(); }
    }
    if (done >= 0 || owari) kaku = Math.sin(t * 1.3) * 0.012;
    kuchiT = kuchiT.filter(([at, to, s]) => { if (t < at) return true; kuchiM = to; if (s) env.play('hyoshigi', s); return false; });
    kuchi += (kuchiM - kuchi) * Math.min(1, dt * 26);
    if (mawaru && !mawaru.tomaru) {
      let nokori = 0; mawaru.forEach((n, i) => { const e = t - mawaru.t0, T = 1.2 + i * 0.55, u = clamp(e / T, 0, 1); if (u < 1) nokori++; const to = mawaru.to[i]; mawaru[i] = mix(mawaru.from[i], to, 1 - Math.pow(1 - u, 2.4)); if (u >= 1 && !mawaru.ok[i]) { mawaru[i] = to; mawaru.ok[i] = 1; env.play('kachi', 1 + i * 0.12); } });
      if (nokori && t - snd > 0.09) { snd = t; env.play('kotsu', 1.5); } if (!nokori) { mawaru.tomaru = true; done = 1; env.go(); }
    }
    draw();
  }
  const start = () => { if (!raf && ok && !env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const mawasu = () => { if (mawaru) return; const f = [7, 1, 4, 9]; mawaru = f.slice(); mawaru.from = f; mawaru.to = f.map((n, i) => n + 20 + i * 10 + ((BAN[i] - n + 100) % 10)); mawaru.ok = [0, 0, 0, 0]; mawaru.t0 = t; env.play('kasha', 1.2); };
  const kachi = () => { if (kuchiT.length || done >= 2) return; done = 2; [[0, 1], [0.22, 0, 1], [0.42, 1], [0.6, 0, 1.06], [0.78, 1], [0.94, 0, 1.12], [1.25, 1.15]].forEach(([a, k, s]) => kuchiT.push([t + a, k, s])); setTimeout(() => env.go(), 1500); };
  const finish = () => { owari = true; ima = p = 1; kuchi = kuchiM = 1.15; mawaru = BAN.slice(); mawaru.tomaru = true; if (ok) draw(); };
  Promise.all([buhin, omote, naka, yuka].map((i) => i.decode().catch(() => {}))).then(() => {
    Z = buhin.naturalWidth / 1040; ok = true; [yk, yg] = sheet(yuka.naturalWidth, yuka.naturalHeight); const [kc, kg] = sheet(buhin.naturalWidth, buhin.naturalHeight); kage = kc; kg.drawImage(buhin, 0, 0); kg.globalCompositeOperation = 'source-in'; kg.fillStyle = '#3a1c10'; kg.fillRect(0, 0, kc.width, kc.height);
    if (env.reduced) { if (owari) finish(); else { ima = 0.1; draw(); } } else { if (owari) finish(); start(); }
  });
  return {
    ready(s) { step = s; start(); },
    down(s, x, y) { if (done >= s) return; if (s === 0) { held = true; ly = y; v = 0; } },
    move(s, x, y) { if (done >= s) return; if (s === 0) { p = clamp(p + (ly - y) / 44, 0, 1.05); v = (ly - y) / 44 * 18; ly = y; } else if (s === 1) mawasu(); else if (s === 2) kachi(); },
    up(s, x, y, was) { held = false; if (done >= s) return true; if (s === 0) { if (was) goal = p > 0.42 ? 1 : 0; return was; } return was || (s === 1 ? !!mawaru : false); },
    auto(s) { if (s === 0) goal = 1; else if (s === 1) mawasu(); else if (s === 2) kachi(); },
    finish,
  };
}
