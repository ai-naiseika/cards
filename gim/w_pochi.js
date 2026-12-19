const PI = Math.PI, K = 0.86, OMOTE = [0, 0, 380, 560], URA = [390, 0, 380, 560], BERI = [0, 570, 380, 150], MOCHI = [[390, 570, 440, 200, 1.1], [0, 730, 320, 150, 1.06], [330, 772, 170, 158, 0.86]], OKU = [[540, 802], [538, 604], [546, 470]], NAGASA = [0.95, 0.6, 0.5];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'); c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[env.d.mae]);
  const buhin = env.layers.buhin.querySelector('img'), kage = document.createElement('canvas');
  let Z = 1, ok = false, raf = 0, last = 0, t = 0, step = 0, done = -1, held = false, lx = 0, ly = 0, muki = 0, furi = 0, ata = 0, auto = -1, kaeri = 0, michi = 0;
  const F = { x: 540, y: 506, r: 0, s: 1.42, vx: 0, gx: 540, gr: 0, vr: 0, ura: 0 }, M = MOCHI.map(() => ({ t: -1, y: 0, v: 0, ochi: false, p: 0, pv: 0, tsuku: false }));
  const naka = { x: 0, v: 0 };
  const B = (b, x, y, w, h) => g.drawImage(buhin, b[0] * Z, b[1] * Z, b[2] * Z, b[3] * Z, x, y, w, h);

  function fukuroUra() { if (F.ura < 0.5) B(BERI, -190, -320, 380, 150); }
  function fukuroOmote() {
    const n = F.ura < 0.5; B(n ? OMOTE : URA, -190, -280, 380, 560); if (!n) return;
    const nokori = M[0].t < 0 ? 1 : M[1].t < 0 ? 0.62 : M[2].t < 0 ? 0.3 : 0; if (nokori <= 0) return;
    const saka = Math.cos(F.r) < 0 ? -1 : 1, bx = naka.x, by = saka * (150 - 40 * nokori) - (M[0].t >= 0 && M[0].t < 1 ? 60 : 0), R = 150 * Math.sqrt(nokori) + 30; g.save(); g.beginPath(); g.rect(-186, -278, 372, 556); g.clip();
    let q = g.createRadialGradient(bx + 26 * saka, by + 34 * saka, R * 0.5, bx + 10 * saka, by + 14 * saka, R * 1.18); q.addColorStop(0, 'rgba(120,60,40,0)'); q.addColorStop(0.72, 'rgba(120,60,40,.2)'); q.addColorStop(1, 'rgba(120,60,40,0)'); g.fillStyle = q; g.fillRect(-190, -280, 380, 560);
    q = g.createRadialGradient(bx - 44 * saka, by - 46 * saka, 4, bx - 30 * saka, by - 30 * saka, R * 0.72); q.addColorStop(0, 'rgba(255,255,255,.3)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-190, -280, 380, 560); g.restore();
  }
  function mochi(i) {
    const m = M[i], [, , w, h, k] = MOCHI[i], [ox, oy] = OKU[i]; if (m.t < 0) return;
    const W = w * k, H = h * k, u = clamp(m.t / NAGASA[i], 0, 1), guchi = F.y + 280 * F.s;
    let x = ox, y, sx = 1, sy = 1, r = 0;
    if (!m.ochi && i === 2) { x = mix(F.x + Math.sin(F.r) * 150 * F.s, ox, u); y = mix(F.y - Math.cos(F.r) * 150 * F.s + H / 2, oy, u) - 300 * u * (1 - u); r = (1 - u) * 2.6; m.y = y; }
    else if (!m.ochi) { const e = 0.16 * ss(u * 3) + 0.84 * Math.pow(u, 2.6), semai = Math.min(1, 300 * F.s / W); x = mix(F.x, ox, ss(u)); sx = mix(semai, semai * 1.04, u); sy = mix(1.35, 1.62, ss(u)); y = guchi + mix(-30, H * sy + 8, e); if (y > oy) { const n = (oy - y) / H + sy; sx *= Math.min(1.5, sy / n); sy = n; y = oy; m.p = (1 - n) / 0.62; } m.y = y; }
    else { const s = i === 2 ? m.p * 0.4 : m.p; sx = 1 + s * 0.5; sy = 1 - s * 0.62; y = m.y; }
    g.save(); g.translate(x, y); if (r) { g.translate(0, -H / 2); g.rotate(r); g.translate(0, H / 2); } g.scale(sx, sy); if (m.tsuku) { g.fillStyle = 'rgba(90,30,20,.22)'; g.beginPath(); g.ellipse(8, -H * 0.03, W * 0.46, H * 0.07, 0, 0, 2 * PI); g.fill(); } B(MOCHI[i], -W / 2, -H * 0.985, W, H); g.restore();
  }
  function draw() {
    if (!ok) return; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(K, 0, 0, K, 0, 0);
    const wide = F.ura > 0 && F.ura < 1 ? Math.max(0.03, Math.abs(Math.cos(F.ura * PI))) : 1, oki = () => { g.translate(F.x, F.y); g.rotate(F.r); g.scale(F.s * wide, F.s); };
    const uki = done >= 2 || F.ura > 0.5 ? 0.45 : 1; g.save(); g.translate(16 * uki, 26 * uki); oki(); g.globalAlpha = 0.3; g.drawImage(kage, -210, -300, 420, 600); g.restore();
    const deteru = M.map((m) => m.t >= 0 && !m.ochi);
    if (F.ura > 0.5) { g.save(); oki(); fukuroOmote(); g.restore(); }
    M.forEach((m, i) => { if (!deteru[i]) mochi(i); });
    if (F.ura <= 0.5) { g.save(); oki(); fukuroUra(); g.restore(); M.forEach((m, i) => { if (deteru[i]) mochi(i); }); g.save(); oki(); fukuroOmote(); g.restore(); }
  }
  const mae = (i) => { if (M[i].t < 0) { M[i].t = 0; env.play(i === 2 ? 'pop' : 'poyon', [0.7, 0.9, 1.2][i]); } };
  function ugoku(dt) {
    for (let i = 0; i < 3; i++) {
      const m = M[i], oy = OKU[i][1]; if (m.t < 0) continue; m.t += dt;
      if (!m.ochi && m.t >= NAGASA[i]) { m.ochi = true; m.v = 420; if (i < 2) env.play('pon', 0.8 + i * 0.2); }
      if (!m.ochi) continue;
      if (!m.tsuku) { m.v += 3600 * dt; m.y = Math.min(oy, m.y + m.v * dt); if (m.y >= oy) { m.tsuku = true; m.pv = [8, 6.5, 4][i]; env.play('posu', [0.6, 0.8, 1.3][i]); if (i === 0) env.play('taiko', 0.75); for (let j = 0; j < i; j++) M[j].pv += 2.4; } }
      else { m.y = oy; m.pv += (-210 * m.p - 9 * m.pv) * dt; m.p = clamp(m.p + m.pv * dt, -0.3, 0.46); }
    }
    for (const i of [1, 2]) if (M[i].tsuku) { let d = 0; for (let j = 0; j < i; j++) d += M[j].p * [0.62 * 220, 0.62 * 159][j]; M[i].y = OKU[i][1] + d; }
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 31) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    if (auto >= 0 && done < step) { auto += dt; if (step !== 1) { F.gx = 540 + Math.sin(auto * 11) * 120 * (auto < 1.3 ? 1 : 0); if (auto > 0.25 * (furi + 1)) { furi++; env.play('kasa', 0.95 + furi * 0.05); } } else F.gr = -PI * ss(auto / 0.9); }
    const ax = (F.gx - F.x) * 120 - F.vx * 13; if (michi < 0.85) { F.vx += ax * dt; F.x += F.vx * dt; }
    if (done < 2) { const yure = clamp(F.vx * 0.00028, -0.3, 0.3) * (step > 0 ? -1 : 1) + (held || auto >= 0 ? 0 : Math.sin(t * 1.4) * 0.012); F.vr += ((F.gr + yure - F.r) * 150 - F.vr * 15) * dt; F.r += F.vr * dt; naka.v += ((-F.vx * 0.09 - naka.x) * 90 - naka.v * 6) * dt; naka.x = clamp(naka.x + naka.v * dt, -70, 70); }
    if (step === 0 && done < 0 && furi >= 4) { if (kaeri === 0) { F.gx = 540; held = false; auto = -1; } kaeri += dt; if (kaeri > 0.35) { done = 0; kaeri = 0; furi = 0; env.go(); } }
    if (step === 1 && done < 1) {
      if (!held && auto < 0) F.gr = Math.abs(F.gr) > 1.5 || M[0].t >= 0 ? Math.sign(F.gr || -1) * PI : 0;
      const u = clamp(Math.abs(F.r) / PI, 0, 1); F.y += (mix(506, 306, u) - F.y) * dt * 9; F.s += (mix(1.42, 0.92, u) - F.s) * dt * 9;
      if (Math.abs(Math.abs(F.r) - PI) < 0.06 && F.y < 322) { held = false; mae(0); } if (M[0].t > 2.1) { done = 1; auto = -1; furi = 0; env.go(); }
    }
    if (step === 2 && done < 2) {
      if (furi >= 3) { if (michi === 0) { F.gx = 540; held = false; auto = -1; } michi += dt; mae(1); if (michi > 1.2) mae(2); const u = ss((michi - 0.1) / 0.5), w = ss((michi - 0.85) / 0.4); if (michi < 2) { F.y = mix(306, 238, u) - 66 * w; F.s = mix(0.92, 0.74, u); if (w > 0) { F.x = 540 + 190 * w; F.r = Math.sign(F.gr || -1) * PI + 0.62 * w; } } }
      if (michi > 2) { const u = clamp((michi - 2) / 0.8, 0, 1), e = ss(u), m = Math.sign(F.gr || -1); F.r = mix(m * PI + 0.62, m * 2 * PI, e); F.x = mix(730, 540, e); F.s = mix(0.74, 1.36, e); F.y = mix(172, 421, e) - Math.sin(u * PI) * 20; F.ura = e; if (u >= 1) { F.r = 0; done = 2; env.play('posu', 0.9); env.go(); } }
    }
    ugoku(dt); draw();
  }
  const start = () => { if (!raf && ok && !env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const owari = () => { Object.assign(F, { x: 540, gx: 540, y: 421, r: 0, s: 1.36, ura: 1 }); M.forEach((m, i) => Object.assign(m, { t: 9, ochi: true, tsuku: true, y: OKU[i][1], p: 0, pv: 0 })); done = 3; if (ok) draw(); };
  const furu = (x) => { const d = x - lx; if (Math.abs(d) < 4) return; const m = Math.sign(d); if (m !== muki) { muki = m; furi++; env.play('kasa', 0.9 + furi * 0.05); env.play('poyon', 1.15 + (furi % 3) * 0.1); } F.gx = clamp(F.gx + d * 10.8, 350, 730); lx = x; };
  buhin.decode().catch(() => {}).then(() => {
    Z = buhin.naturalWidth / 880; kage.width = 210; kage.height = 300; const k = kage.getContext('2d'); k.filter = 'blur(5px)'; k.fillStyle = '#4a1414'; k.fillRect(10, 10, 190, 280); ok = true; if (done >= 3) owari(); else draw(); start();
  });
  return {
    ready(s) { step = s; start(); },
    down(s, x, y) { if (done >= s || s > 2 || michi > 0 || auto >= 0 || (s === 1 && M[0].t >= 0)) return; held = true; lx = x; ly = y; muki = 0; },
    move(s, x, y) {
      if (!held || done >= s) return; if (s !== 1) { furu(x); return; }
      const X = x * 10.8 - F.x, Y = y * 10.8 - F.y, dx = (x - lx) * 10.8, dy = (y - ly) * 10.8; lx = x; ly = y; F.gr = clamp(F.gr + (X * dy - Y * dx) / Math.max(X * X + Y * Y, 48000), -PI, PI); ata += Math.hypot(dx, dy); if (ata > 160) { ata = 0; env.play('kasa', 1); }
      if (Math.abs(F.gr) > 2.2) { F.gr = Math.sign(F.gr) * PI; held = false; }
    },
    up(s, x, y, was) { held = false; if (was && s !== 1) F.gx = 540; return false; },
    auto(s) { if (done < s && auto < 0 && s < 3) { held = false; auto = 0; } },
    finish: owari,
  };
}
