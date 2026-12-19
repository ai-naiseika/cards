const N = 32, K = 0.8, X0 = 196, Y0 = 176, PW = 806, PH = 694, HZ = 438, OWARI = [20, 0, N - 1];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const zure = (n) => { const v = Math.sin(n * 91.7) * 43758.5; return (v - Math.floor(v)) * 2 - 1; };
const SORA = [[0, [24, 33, 78], [52, 58, 116]], [6, [44, 50, 112], [214, 104, 84]], [12, [112, 104, 164], [246, 150, 78]], [20, [132, 182, 208], [251, 203, 116]], [31, [176, 218, 226], [253, 231, 168]]];
const iro = (i, w) => { let j = 0; while (j < SORA.length - 2 && SORA[j + 1][0] < i) j++; const a = SORA[j], b = SORA[j + 1], u = clamp((i - a[0]) / (b[0] - a[0]), 0, 1); return 'rgb(' + a[w].map((v, k) => Math.round(mix(v, b[w][k], u))).join(',') + ')'; };

export function create(env) {
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [c, g] = sheet(1080 * K, 1080 * K), box = document.createElement('div'); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[env.d.mae]);
  const img = env.layers.buhin.querySelector('img'), QW = Math.round(PW * K), QH = Math.round(PH * K), [kami, kg] = sheet(QW, QH), [tmp, tg] = sheet(QW, QH), memo = new Map();
  let Z = 1, ok = false, raf = 0, last = 0, t = 0, p = 0, v = 0, step = 0, done = -1, auto = false, held = false, touched = 0, lx = 0, sndAt = 0, owari = false, dirty = true;
  const F = new Array(N).fill(0);

  const part = (q, sx, sy, sw, sh, x, y, k = 1, r = 0) => { q.save(); q.translate(x, y); q.rotate(r); q.scale(k, k); q.drawImage(img, sx * Z, sy * Z, sw * Z, sh * Z, -sw / 2, -sh / 2, sw, sh); q.restore(); };
  function pic(i) {
    if (memo.has(i)) { const m = memo.get(i); memo.delete(i); memo.set(i, m); return m; }
    const [o, q] = memo.size >= 10 ? (() => { const k = memo.keys().next().value, m = memo.get(k); memo.delete(k); return [m, m.getContext('2d')]; })() : sheet(QW, QH);
    const z = (n) => zure(i * 13 + n) * 1.8, sy = mix(640, 214, i / (N - 1)), sx = 414 + z(1), kura = 1 - ss(3, 17, i);
    q.setTransform(1, 0, 0, 1, 0, 0); q.drawImage(kami, 0, 0);
    tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, QW, QH); tg.setTransform(K, 0, 0, K, 0, 0); part(tg, 0, 0, 780, 420, PW / 2 + z(2), 240 + z(3), 1, z(4) * 0.0016);
    tg.globalCompositeOperation = 'lighten'; const s = tg.createLinearGradient(0, 30, 0, HZ); s.addColorStop(0, iro(i, 1)); s.addColorStop(1, iro(i, 2)); tg.fillStyle = s; tg.fillRect(0, 0, PW, PH); tg.globalCompositeOperation = 'destination-in'; part(tg, 0, 0, 780, 420, PW / 2 + z(2), 240 + z(3), 1, z(4) * 0.0016); q.drawImage(tmp, 0, 0);
    q.setTransform(K, 0, 0, K, 0, 0);
    if (i < 10) { q.fillStyle = 'rgba(255,246,214,' + (1 - i / 10) + ')'; for (let k = 0; k < 26; k++) { const x = 50 + (zure(k + 3) + 1) * 350, y = 46 + (zure(k + 40) + 1) * 150, r = 1.6 + (k % 4) * 0.9 + zure(k + i * 7) * 0.5; q.beginPath(); q.moveTo(x - r * 2.2, y); q.quadraticCurveTo(x, y, x, y - r * 2.2); q.quadraticCurveTo(x, y, x + r * 2.2, y); q.quadraticCurveTo(x, y, x, y + r * 2.2); q.quadraticCurveTo(x, y, x - r * 2.2, y); q.fill(); } }
    if (i > 2) { const a = ss(3, 16, i) * 0.5, h = q.createRadialGradient(sx, sy, 60, sx, sy, 330); h.addColorStop(0, 'rgba(255,214,120,' + a + ')'); h.addColorStop(1, 'rgba(255,190,110,0)'); q.save(); q.beginPath(); q.rect(16, 30, PW - 32, HZ - 30); q.clip(); q.fillStyle = h; q.fillRect(0, 0, PW, HZ); q.restore(); }
    q.save(); q.beginPath(); q.rect(0, 0, PW, HZ + 150); q.clip(); part(q, 800, 0, 240, 240, sx, sy + z(5), 1.06, i * 0.035); q.restore();
    const ka = 0.35 + 0.65 * ss(5, 14, i); q.globalAlpha = ka; part(q, 310, 880, 300, 74, 180 + i * 3 + z(6), 288 + z(7), 1); part(q, 620, 880, 300, 74, 640 - i * 2 + z(8), 196 + i * 4.6 + z(9), 0.86); q.globalAlpha = 1;
    tg.globalCompositeOperation = 'source-over'; tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, QW, QH); tg.setTransform(K, 0, 0, K, 0, 0);
    tg.save(); tg.beginPath(); tg.rect(14, HZ - 14, PW - 28, 260); tg.clip(); part(tg, 0, 430, 1000, 260, 480 - i * 5 + z(10), HZ + 114 + z(11)); tg.restore();
    tg.globalCompositeOperation = 'source-atop'; tg.fillStyle = 'rgba(20,26,62,' + (0.72 * kura).toFixed(2) + ')'; tg.fillRect(0, 0, PW, PH);
    if (sy < 560) { tg.fillStyle = '#f8b45e'; for (let k = 0; k < 9; k++) { const y = HZ + 14 + k * 22, w = (34 + k * 9) * (0.7 + 0.3 * zure(i * 5 + k)) * ss(570, 430, sy), x = sx + zure(i * 3 + k * 7) * 16; tg.beginPath(); tg.moveTo(x - w, y); tg.quadraticCurveTo(x, y - 7, x + w, y); tg.quadraticCurveTo(x, y + 7, x - w, y); tg.fill(); } }
    q.drawImage(tmp, 0, 0, PW, PH);
    part(q, 800, 960, 110, 100, 120 + i * 13, HZ - 22 + Math.sin(i * 0.9) * 3, 0.86, Math.sin(i * 0.9 + 1) * 0.03);
    if (i >= 18) for (let k = 0; k < 3; k++) { const x = 900 - (i - 18) * 41 + k * 92, y = 152 + k * 46 - (i - 18) * 3.5, f = [0, 1, 2, 1][(i + k) % 4]; if (x < PW - 60) part(q, 310 + f * 160, 960, 160, 100, x, y, 0.86 - k * 0.07); }
    part(q, 0, 690, 300, 300, 132 + z(12), 524 + z(13), 1.06);
    q.save(); q.beginPath(); q.rect(14, 14, PW - 30, PH - 28); q.clip(); part(q, 800, 250, 240, 170, 664 + z(16), 712 + z(17), 1.3); q.restore();
    const kao = i < 8 ? 0 : i < 12 || i % 6 > 3 && i < 27 || i > 28 ? 1 : 2; part(q, 310 + kao * 200, 690, 200, 190, 684 + z(14), 518 + z(15), 1.08);
    if (kao === 2) { q.strokeStyle = '#cf3b29'; q.lineWidth = 5; q.lineCap = 'round'; for (const a of [-2.9, -2.5, -2.1]) { q.beginPath(); q.moveTo(590 + Math.cos(a) * 20, 442 + Math.sin(a) * 20); q.lineTo(590 + Math.cos(a) * (38 + (i % 2) * 8), 442 + Math.sin(a) * (38 + (i % 2) * 8)); q.stroke(); } }
    memo.set(i, o); return o;
  }
  function page(k, f) {
    const n = 36, ds = PW / n, im = pic(k); let x = 0, z = 0, mx = 0; const P = [], E = (x, z) => { const s = 1 + z / 3000, y = Y0 + PH / 2 * (1 - s) - z * 0.17; return [X0 + x, y, y + PH * s]; }, Q = [E(0, 0)];
    for (let j = 0; j < n; j++) { const a = Math.PI * ss(0, 1, clamp(f * 1.75 - (1 - (j + 0.5) / n) * 0.75, 0, 1)); x += Math.cos(a) * ds; z += Math.sin(a) * ds; P.push(a); Q.push(E(x, z)); mx = Math.max(mx, x); }
    const sh = Math.min(120, 30 + z * 0.3), q = g.createLinearGradient(X0 + mx - 6, 0, X0 + mx + sh, 0); q.addColorStop(0, 'rgba(30,24,40,' + 0.34 * ss(0, 0.2, f) * ss(1, 0.7, f) + ')'); q.addColorStop(1, 'rgba(30,24,40,0)'); g.fillStyle = q; g.fillRect(X0 + mx - 6, Y0, Math.min(sh + 6, X0 + PW - X0 - mx + 6 > 0 ? PW - mx + 6 : 0), PH);
    let m = 0; while (m < n && Q[m + 1][0] > Q[m][0]) m++;
    for (const [a, b, omote] of [[0, m, true], [m, n, false]]) {
      if (a === b) continue;
      g.save(); g.beginPath(); for (let j = a; j <= b; j++) g.lineTo(Q[j][0], Q[j][1]); for (let j = b; j >= a; j--) g.lineTo(Q[j][0], Q[j][2]); g.clip();
      for (let j = a; j < b; j++) {
        const [A, B] = [Q[j], Q[j + 1]], dx = Math.min(A[0], B[0]) - 0.4, l = Math.abs(B[0] - A[0]) + 1, y = Math.min(A[1], B[1]), ht = Math.max(A[2], B[2]) - y, sx = j * QW / n; if (l < 1.3) continue;
        g.drawImage(omote ? im : kami, sx, 0, QW / n, QH, dx, y, l, ht); if (!omote) { g.globalAlpha = 0.1; g.drawImage(im, sx, 0, QW / n, QH, dx, y, l, ht); g.globalAlpha = 1; }
        const d = omote ? Math.sin(P[j]) * 0.36 : 0.1 + Math.sin(P[j]) * 0.16; if (d > 0.01) { g.fillStyle = 'rgba(48,34,52,' + d.toFixed(3) + ')'; g.fillRect(dx, y, l, ht); }
      }
      g.restore();
    }
  }
  function draw() {
    if (!ok) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(K, 0, 0, K, 0, 0); g.translate(540, 540); g.rotate(-0.042); g.translate(-540, -540);
    let b = 0; while (b < N - 1 && F[b] > 0.004) b++;
    const L = Math.min(7, Math.round(b / 4)), R = Math.round((N - b) / 4); if (b) { g.fillStyle = 'rgba(20,30,28,.3)'; g.fillRect(X0 - PW - 20, Y0 + 12, PW + 20, PH + L * 2 + 4); for (let k = 0; k < L; k++) { g.fillStyle = k % 2 ? '#e4d9c0' : '#f7efdc'; g.fillRect(X0 - PW - k, Y0 + 2 * (L - k), PW, PH); } g.drawImage(kami, X0 - PW, Y0, PW, PH); g.fillStyle = 'rgba(48,34,52,.1)'; g.fillRect(X0 - PW, Y0, PW, PH); }
    g.fillStyle = 'rgba(16,30,28,.36)'; g.fillRect(X0 + 8, Y0 + 14, PW + 4 + R * 2, PH + R * 2); for (let k = R; k > 0; k--) { g.fillStyle = k % 2 ? '#dccfb2' : '#f7efdc'; g.fillRect(X0, Y0, PW + k * 2, PH + k * 2); }
    g.drawImage(pic(b), X0, Y0, PW, PH);
    const fly = []; for (let k = 0; k < b; k++) if (F[k] < 0.996) fly.push(k);
    for (const k of fly.filter((k) => F[k] >= 0.5)) page(k, F[k]); for (const k of fly.filter((k) => F[k] < 0.5).reverse()) page(k, F[k]);
    const s = g.createLinearGradient(X0 - 34, 0, X0 + 30, 0); s.addColorStop(0, 'rgba(48,34,52,0)'); s.addColorStop(0.5, 'rgba(48,34,52,.3)'); s.addColorStop(1, 'rgba(48,34,52,0)'); g.fillStyle = s; g.fillRect(X0 - 34, Y0, 64, PH);
    g.strokeStyle = '#c53727'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(X0 + 4, Y0 + 2); g.lineTo(X0 + 4, Y0 + PH - 2); for (const u of [0.07, 0.35, 0.65, 0.93]) { g.moveTo(X0 - 16, Y0 + PH * u); g.lineTo(X0 + 4, Y0 + PH * u); } g.stroke();
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 31) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    const back = step === 1, goal = OWARI[step], lim = step === 0 ? OWARI[0] : N - 1;
    if (done < step) {
      if (auto) v = (back ? -1 : 1) * mix(3, [7, 8, 9.5][step], ss(0, 0.8, t - touched)); else if (!held) { v *= Math.exp(-dt * 1.6); if (touched && t - touched > 1.3 && Math.abs(v) < 1) { auto = true; touched = t; } }
      if (!held) p = clamp(p + v * dt, 0, lim);
      if (back ? p <= 0.02 : p >= goal - 0.02) { p = goal; v = 0; done = step; auto = false; if (step === 0) env.play('kirarin', 1); env.go(); }
    }
    let mv = false; const i0 = Math.floor(p + 0.0001), sasoi = !owari && done < step && !held && Math.abs(v) < 0.3 && !auto;
    for (let k = 0; k < N - 1; k++) {
      let to = clamp(p - k, 0, 1); if (sasoi && k === (back ? i0 - 1 : i0)) to = back ? 1 - 0.13 - Math.sin(t * 2.6) * 0.05 : 0.17 + Math.sin(t * 2.6) * 0.06;
      const d = to - F[k]; if (Math.abs(d) < 0.002) { F[k] = to; continue; }
      const o = F[k]; F[k] += d * Math.min(1, dt * 8.5); mv = true; if ((o < 0.5) !== (F[k] < 0.5) && t - sndAt > 0.055) { sndAt = t; env.play('kasa', 0.95 + (k % 5) * 0.06); if (k === 12 && F[k] > 0.5) env.play('fue', 1.3); }
    }
    if (mv || dirty) { dirty = false; draw(); }
  }
  const start = () => { if (!raf && ok && !env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const finish = () => { owari = true; p = N - 1; F.fill(1, 0, N - 1); F[N - 1] = 0; if (ok) draw(); };
  img.decode().catch(() => {}).then(() => {
    Z = img.naturalWidth / 1040; ok = true;
    kg.fillStyle = '#fbf3df'; kg.fillRect(0, 0, QW, QH); for (let i = 0; i < 260; i++) { const x = (zure(i) + 1) / 2 * QW, y = (zure(i + 500) + 1) / 2 * QH, a = zure(i + 900) * 3.2; kg.strokeStyle = i % 3 ? 'rgba(170,140,90,.16)' : 'rgba(255,255,255,.7)'; kg.beginPath(); kg.moveTo(x, y); kg.quadraticCurveTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9, x + Math.cos(a + 0.6) * 18, y + Math.sin(a + 0.6) * 18); kg.stroke(); }
    if (owari || env.reduced) { if (!owari) draw(); else finish(); } else start();
  });
  return {
    ready(s) { step = s; v = 0; auto = false; held = false; touched = 0; start(); },
    down(s, x) { if (done >= s) return; held = true; lx = x; v = 0; auto = false; touched = t || 0.01; },
    move(s, x) { if (done >= s || !held) return; const d = (lx - x) * 0.27; lx = x; p = clamp(p + d, 0, s === 0 ? OWARI[0] : N - 1); v = mix(v, d * 30, 0.35); touched = t; },
    up(s, x, y, was) { held = false; touched = t || 0.01; v = clamp(v, -12, 12); if (was) return true; return done >= s; },
    auto(s) { if (done >= s) return; auto = true; touched = t; },
    finish,
  };
}
