const K = 0.8, CX = 540, ES = [628, 548, 410], LIM = [150, 118, 330], HX = 152, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.className = 'nuri'; return [c, c.getContext('2d')]; };
  const [c, g] = sheet(1080 * K, 1080 * K), box = document.createElement('div'), m = env.layers[env.d.mae], B = env.layers.buhin.querySelector('img'), F = env.layers.futon.querySelector('img');
  box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  let ok = false, raf = 0, last = 0, t = 0, pt = 0, ph = 'neru', s = 0, E = ES[0], Ev = 0, Et = ES[0], D = 0, Dv = 0, Dt = 0, fx = CX, S = 500, Sv = 0, sq = 0, sqv = 0, kao = 0, hold = null, au = null, pop = 1, look = 0, cap = 0, busy = 0, said = 0, capOn = false;
  const te = [-1, 1].map((k) => ({ k, x: CX + k * HX, y: ES[0], vx: 0, vy: 0 }));
  const part = (sx, sy, sw, sh, x, y, w, h) => { const z = B.naturalWidth / 1080; g.drawImage(B, sx * z, sy * z, sw * z, sh * z, x, y, w === undefined ? sw : w, h === undefined ? sh : h); };
  const w = (x) => { const a = (x - fx) / 190, h = (k) => { const q = (x - CX - k * HX) / 74; return 0.84 * Math.exp(-q * q); }; return Math.exp(-a * a) * (1 - h(-1)) * (1 - h(1)) + 0.14; };
  const fuchi = (x) => { const u = (x - CX) / 540; return E + 34 * u * u + D * w(x) + Math.sin(t * 1.7) * 5 * (1 - u * u); };

  function boushi(q, sc) { q.scale(sc, sc); const z = B.naturalWidth / 1080; q.drawImage(B, 14 * z, 440 * z, 386 * z, 260 * z, -136, -220, 386, 260); }
  function kaburu() {
    if (capOn) return; capOn = true; const T = env.layers.tori, [k, q] = sheet(200, 160), st = k.style; T.appendChild(k);
    st.position = 'absolute'; st.left = env.d.cap[0] + '%'; st.top = env.d.cap[1] + '%'; st.width = env.d.cap[2] + '%'; st.height = 'auto'; q.translate(70, 130); q.rotate(0.06); boushi(q, 0.5);
  }
  function draw() {
    if (!ok) return;
    const asa = ph === 'asa' ? ss(2.9, 4.2, pt) : 0, nobi = ph === 'asa' ? ss(1.3, 1.9, pt) * (1 - ss(2.7, 3.1, pt)) : 0, iki = Math.sin(t * 1.7) * 0.014;
    g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080);
    const gl = g.createRadialGradient(CX, S, 60, CX, S, 360 + asa * 90); gl.addColorStop(0, 'rgba(255,224,130,' + (0.55 + asa * 0.3) + ')'); gl.addColorStop(0.5, 'rgba(255,190,110,' + (0.2 + asa * 0.16) + ')'); gl.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = gl; g.fillRect(0, 0, 1080, 1000);
    const shake = kao === 2 && D > 40 ? Math.sin(t * 66) * 2.6 : 0, sy = 1 + iki + sq + nobi * 0.13, sx = 1 - iki * 0.6 - sq * 0.8 - nobi * 0.07;
    g.save(); g.translate(CX + shake, S + 150); g.scale(sx, sy); g.translate(0, -150); g.rotate(asa * Math.sin(t * 1.1) * 0.04);
    part(0, 0, 420, 420, -210, -210); part(432 + (kao % 2) * 260, 22 + Math.floor(kao / 2) * 220, 256, 200, -128 + look * 9, -90, 256, 200);
    if (cap === 0) { g.save(); g.translate(4, -146); g.rotate(-0.06 + Math.sin(t * 1.7 - 0.8) * 0.025 + sq * 1.2); boushi(g, 1); g.restore(); }
    if (pop > 0 && kao === 0 && s === 0) { const r = (12 + 22 * (0.5 - 0.5 * Math.cos(t * 1.7))) * pop, bx = 24 + r * 0.8, by = 58, b = g.createRadialGradient(bx - r * 0.35, by - r * 0.4, 1, bx, by, r); b.addColorStop(0, 'rgba(255,255,255,.95)'); b.addColorStop(0.4, 'rgba(206,236,255,.5)'); b.addColorStop(1, 'rgba(140,196,240,.75)'); g.fillStyle = b; g.strokeStyle = '#6fa9cc'; g.lineWidth = 3; g.beginPath(); g.arc(bx, by, r, 0, 7); g.fill(); g.stroke(); }
    g.restore();
    if (E < 1120) {
      const zx = F.naturalWidth / 1080, zh = F.naturalHeight;
      for (let x = 0; x < 1080; x += 20) {
        const a = fuchi(x), b = fuchi(x + 20), k = (b - a) / 20; g.setTransform(K, k * K, 0, K, x * K, (a - 26) * K); g.drawImage(F, x * zx, 0, Math.min(20.8, 1080 - x) * zx, zh, 0, 0, Math.min(20.8, 1080 - x), 735);
        const sh = clamp(k * 0.5, -0.3, 0.42); if (Math.abs(sh) > 0.02) { g.fillStyle = sh > 0 ? 'rgba(20,16,70,' + sh + ')' : 'rgba(226,220,255,' + -sh * 0.6 + ')'; g.fillRect(0, 27, 20.6, 700); }
      }
      g.setTransform(K, 0, 0, K, 0, 0);
      const v = clamp(Math.abs(D) / 150, 0, 1); if (D > 14) for (const h of te) for (let i = 0; i < 3; i++) {
        const x0 = h.x + (fx - h.x) * 0.1, y0 = fuchi(h.x) + 26 + i * 20, x1 = mix(h.x, fx, 0.86), y1 = fuchi(fx) + 22 + i * 34; for (const [o, col, l] of [[0, 'rgba(24,18,78,', 5], [-5, 'rgba(255,250,255,', 3]]) { g.strokeStyle = col + v * (0.4 - i * 0.09) + ')'; g.lineWidth = l; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0 + o); g.quadraticCurveTo(mix(x0, x1, 0.5), mix(y0, y1, 0.36) + o, x1, y1 + o); g.stroke(); }
      }
    }
    for (const h of te) { g.save(); g.translate(h.x + shake, h.y); g.scale(h.k * (1 + v0() * 0.06), 1 - v0() * 0.05); if (asa || nobi) g.rotate(Math.sin(t * 5 + h.k) * 0.12); part(962, 16, 96, 92, -48, -44); g.restore(); }
    if (cap > 0 && cap < 1) { const u = cap, [x1, y1] = env.d.atama; g.save(); g.translate(mix(CX, x1, u), mix(S - 150, y1, u) - Math.sin(u * Math.PI) * 190); g.rotate(u * 6.35); boushi(g, mix(1, 0.5, u)); g.restore(); }
  }
  const v0 = () => clamp(D / 150, 0, 1);
  function step(dt) {
    t += dt; pt += dt;
    if (au) { au.u += dt / au.d; fx = CX + Math.sin(au.u * 3) * 26 - 10; Dt = LIM[s] * 0.94 * ss(0, 0.85, au.u); if (au.u >= 1) { au = null; hanasu(); } }
    const pull = hold || au; Dv += ((pull ? Dt : 0) - D) * (pull ? 240 : 330) * dt - Dv * (pull ? 22 : 12) * dt; D += Dv * dt;
    if (ph === 'neru') { Ev += ((Et - E) * 170 - Ev * 12) * dt; E += Ev * dt; } else if (E < 1200) { Ev += 2500 * dt; E += Ev * dt; }
    sqv += (-sq * 210 - sqv * 12) * dt; sq = clamp(sq + sqv * dt, -0.2, 0.2);
    const St = ph === 'asa' && pt > 2.9 ? 400 : 500 + clamp(D, 0, 200) * 0.14; Sv += ((St - S) * 34 - Sv * 9) * dt; S += Sv * dt;
    look += ((pull ? clamp((fx - CX) / 260, -1, 1) : ph === 'asa' ? Math.sin(t * 0.8) * 0.7 : 0) - look) * Math.min(1, dt * 8);
    for (const h of te) {
      let x = CX + h.k * HX, y = fuchi(CX + h.k * HX) + 10, k = 900, d = 46;
      if (ph !== 'neru') { const up = ph === 'asa' && pt > 1.3 && pt < 2.8; k = 110; d = 12; x = CX + h.k * (up ? 176 : 206); y = S + (up ? -196 : pt < 1.3 ? -70 : 52 + (h.k > 0 ? Math.sin(t * 4) * 16 : 0)); }
      h.vx += ((x - h.x) * k - h.vx * d) * dt; h.vy += ((y - h.y) * k - h.vy * d) * dt; h.x += h.vx * dt; h.y += h.vy * dt;
    }
    if (pop < 1) pop = Math.max(0, pop - dt * 9);
    if (ph === 'asa') {
      if (pt > 1.3 && kao === 3) { kao = 4; sqv = 1.6; env.play('fuwa', 0.8); }
      if (pt > 2.7 && kao === 4) { kao = 5; sqv = -2.6; env.play('pyon', 1.1); }
      if (pt > 2.7 && cap < 1) { cap = Math.min(1, cap + dt / 1.05); if (cap === 1) { kaburu(); env.play('pop'); } }
    }
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); const gap = now < busy || hold || au ? 31 : 64; if (document.hidden || now - last < gap) return;
    let dt = Math.min(0.12, (now - last) / 1000); last = now; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } draw();
  }
  const wake = (ms) => { busy = Math.max(busy, performance.now() + ms); };
  function tsukamu() { if (s === 0 && pop === 1) { pop = 0.99; env.play('pop', 1.3); } kao = s + 1; wake(3000); }
  function hanasu() {
    hold = null; wake(2600);
    if (s < 2) { s++; Et = ES[s]; Ev -= 500; sqv = -1.9; env.play('poyon', s > 1 ? 1.3 : 1); setTimeout(() => { if (ph === 'neru' && !hold && !au) kao = 0; }, 420); env.go(); return; }
    ph = 'asa'; pt = 0; kao = 3; E += D; D = Dv = 0; Ev = -120; sqv = 2.2; wake(6500); env.play('fuwa', 0.7); for (const h of te) h.vy = -900; env.go();
  }
  Promise.all([B.decode(), F.decode()]).catch(() => {}).then(() => { ok = true; draw(); if (!env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } });
  return {
    ready(i) { if (ph === 'neru') { s = i; Et = ES[i] || Et; } },
    down(i, x, y) { hold = [x * 10.8, y * 10.8]; fx = clamp(x * 10.8, 250, 830); Dt = 0; },
    move(i, x, y) {
      if (!hold || ph !== 'neru') return; const l = Math.max(0, y * 10.8 - hold[1]); if (kao !== s + 1 && l > 12) tsukamu();
      fx += (clamp(x * 10.8, 250, 830) - fx) * 0.3; Dt = LIM[s] * (1 - Math.exp(-l / LIM[s])); wake(600);
      const n = performance.now(); if (n - said > 260 && l > 20) { said = n; env.play('kyu', 0.7 + l / 500); }
      if (s === 2 && D > 150) hanasu();
    },
    up(i, x, y, was) {
      if (!was) { hold = null; return false; } if (ph !== 'neru') return true;
      if (D > 46) hanasu(); else { hold = null; kao = 0; env.fuda({ ji: 'もっと、下へ', s: 'ぎゅっと、ひっぱって', x: 50, y: 13, d: 1500 }); } return true;
    },
    auto() { hold = null; if (ph !== 'neru') return; tsukamu(); au = { u: 0, d: s === 2 ? 1 : 0.85 }; },
    finish() { ph = 'asa'; pt = 9; kao = 5; E = 1300; S = 400; D = 0; cap = 1; te.forEach((h) => { h.x = CX + h.k * 206; h.y = 452; }); const f = () => { draw(); kaburu(); }; if (ok) f(); else Promise.all([B.decode(), F.decode()]).then(() => setTimeout(f, 0)).catch(() => {}); },
  };
}
