const K = 0.8, SZ = 864, HX = 540, HY = 490, TAU = Math.PI * 2;
const P = { me: [10, 4, 240, 226, 130, 125], me2: [270, 4, 240, 226, 390, 125], me3: [530, 4, 240, 226, 650, 125], hana: [762, 4, 316, 170, 920, 90], warai: [8, 226, 484, 306, 250, 290], kuchi: [508, 226, 484, 160, 750, 290], hunya: [504, 412, 172, 110, 590, 440], haha: [690, 400, 386, 100, 880, 450], hakushon: [10, 534, 1060, 184, 540, 620], kagami: [50, 738, 260, 320, 180, 860], hatena: [346, 776, 150, 168, 420, 860] };
const BU = [{ n: 'me', h: [140, -78], o: [118, 968], r: [210, 170], w: 110 }, { n: 'me', m: -1, h: [-140, -78], o: [322, 968], r: [210, 170], w: 110 }, { n: 'hana', h: [0, 44], o: [546, 976], r: [160, 190], w: 130 }, { n: 'kuchi', h: [0, 130], o: [858, 968], r: [96, 170], w: 200 }];
const KAO = [[[176, 60, 0.3], [-120, -120, -0.15], [70, -90, 0.35], [-40, 160, -0.16]], [[-60, -130, -0.2], [-190, 30, 0.3], [130, -10, -0.3], [50, 170, 0.14]], [[130, 90, 0.2], [-150, 70, 0.2], [0, -150, 0.1], [20, -20, Math.PI]]];
const seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), io = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t, pop = (t) => (t >= 1 ? 1 : 1 - Math.exp(-5 * t) * Math.cos(9 * t));

export function create(env) {
  const d = env.d, view = document.createElement('canvas'), g = view.getContext('2d'), box = document.createElement('div'), mae = env.layers[d.mae];
  view.width = view.height = SZ; view.className = 'nuri'; box.className = 'layer full'; box.appendChild(view); env.stage.insertBefore(box, mae && mae.parentElement === env.stage ? mae : null);
  const im = {}; for (const n of ['bg', 'page', 'atama', 'buhin', 'waku']) im[n] = env.layers[n].querySelector('img');
  const b = BU.map((u) => ({ u, x: u.h[0], y: u.h[1], r: 0, s: 1, on: true, t: -9 }));
  let ba = 'hana', t = 0, raf = 0, last = 0, kosuri = 0, hx = 0, te = null, ox = 0, oy = 0, lx = 0, ly = 0, nokori = 0, jidou = false, done = 0;

  function buhin(n, x, y, r, sx, sy) {
    const p = P[n], i = im.buhin, k = i.naturalWidth / 1080; if (!k) return;
    g.save(); g.translate(x, y); g.rotate(r || 0); g.scale(sx == null ? 1 : sx, sy == null ? (sx == null ? 1 : Math.abs(sx)) : sy); g.drawImage(i, p[0] * k, p[1] * k, p[2] * k, p[3] * k, p[0] - p[4], p[1] - p[5], p[2], p[3]); g.restore();
  }
  function kao(f, v, e1) {
    for (const e of e1 ? [e1] : [b[3], b[2], b[0], b[1]]) {
      if (!e1 && !e.on) continue;
      const me = e.u.n === 'me', ku = e.u.n === 'kuchi', m = e.u.m || 1, a = Math.max(0, t - e.t), q = a < 0.6 ? 1 + 0.22 * Math.exp(-7 * a) * Math.cos(20 * a) : 1;
      let n = e.u.n, sx = m * e.s * q, sy = e.s * (2 - q);
      if (me && f && f !== 'tobu') n = f === 'wa' ? 'me2' : 'me3';
      if (ku && (f === 'mu' || f === 'tobu')) n = 'hunya'; if (ku && f === 'wa') { n = 'warai'; sy *= 0.42 + 0.4 * v; sx *= 0.9; }
      if (!me && !ku && f === 'mu') { sx *= 1 + 0.12 * v; sy *= 1 + 0.16 * v; }
      buhin(n, e.x, e.y, e.r, sx, sy);
    }
  }
  const atama = () => { if (im.atama.naturalWidth) g.drawImage(im.atama, -460, -380, 920, 740); };
  const at = (x, y, s, r, fn) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); fn(); g.restore(); };
  const zen = (i) => { if (i.naturalWidth) g.drawImage(i, 0, 0, 1080, 1080); };

  function sen(x, y, r0, n, c) { g.fillStyle = c; for (let i = 0; i < n; i++) { const a = (i + (i * 7 % 5) * 0.12) / n * TAU, w = 0.018 + (i % 3) * 0.01; g.beginPath(); g.moveTo(x + Math.cos(a) * (r0 + (i * 13 % 40)), y + Math.sin(a) * (r0 + (i * 13 % 40))); g.lineTo(x + Math.cos(a - w) * 420, y + Math.sin(a - w) * 420); g.lineTo(x + Math.cos(a + w) * 420, y + Math.sin(a + w) * 420); g.fill(); } }
  function koma(i, u, q) {
    if (u <= 0) return;
    const [x, y, w, h] = d.koma[i]; g.save(); g.globalAlpha *= Math.min(1, u * 3);
    const s = 0.9 + 0.1 * pop(u * 1.2); g.translate(x + w / 2, y + h / 2); g.scale(s, s); g.translate(-x - w / 2, -y - h / 2); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.fillStyle = ['#f7dc94', '', '#d5e6d2', '#f9d778'][i]; g.fillRect(x, y, w, h);
    if (i === 0) {
      sen(x + 244, y + 190, 170, 34, '#e9b94a'); const o = b.map((e) => [e.x, e.y, e.r, e.s]); b.forEach((e, j) => { e.x = [408, -420, 70, 0][j]; e.y = [40, -130, -330, 120][j]; e.r = [0.6, -0.5, 0.3, 0][j]; });
      at(x + 244, y + 214, 0.46, -0.04, () => { atama(); kao('tobu', 1); }); b.forEach((e, j) => { [e.x, e.y, e.r, e.s] = o[j]; }); buhin('hakushon', x + 244, y + 366, -0.05, 0.44);
    } else if (i === 2) {
      at(x + 96, y + 232, 0.56, 0.05, atama); at(x + 96, y + 232, 0.56, 0.05, () => kao('', 0));
      g.fillStyle = '#eef4f2'; g.beginPath(); g.arc(x + 338, y + 186, 126, 0, TAU); g.fill(); g.save(); g.clip(); at(x + 338, y + 196, 0.35, 0, () => { g.scale(-1, 1); atama(); kao('', 0); }); g.restore(); buhin('kagami', x + 338, y + 186, 0, 1.25); buhin('hatena', x + 182, y + 62, Math.sin(q * 5) * 0.14, 0.72);
    } else {
      sen(x + 244, y + 220, 215, 40, '#f2a43c'); const v = 0.5 + 0.5 * Math.sin(q * 15), yo = Math.abs(Math.sin(q * 7.5)) * 12;
      at(x + 232, y + 222 - yo, 0.56, Math.sin(q * 7.5) * 0.05, () => { atama(); kao('wa', v); }); buhin('haha', x + 122, y + 46 + yo * 0.3, -0.08, 0.6); buhin('haha', x + 134, y + 384 - yo * 0.3, 0.05, 0.62);
    }
    g.restore(); g.restore(); waku(i, u);
  }
  function waku(i, u) { const w = im.waku, k = w.naturalWidth / 1080, [x, y, W, H] = d.koma[i], m = 15; if (!k) return; g.save(); g.globalAlpha = Math.min(1, u * 3); g.drawImage(w, (x - m) * k, (y - m) * k, (W + m * 2) * k, (H + m * 2) * k, x - m, y - m, W + m * 2, H + m * 2); g.restore(); }
  function yonkoma() {
    const z = io(seg(t, 0, 0.75)), [x, y, w, h] = d.koma[1]; zen(im.page);
    g.save(); g.beginPath(); g.rect(mix(0, x, z), mix(0, y, z), mix(1080, w, z), mix(1080, h, z)); g.clip(); const s = mix(1, 0.56, z); g.translate(mix(540, x + w / 2, z), mix(540, y + h / 2 - 2, z)); g.scale(s, s); g.translate(-HX, -mix(540, 470, z)); zen(im.bg); at(HX, HY, 1, 0, () => { atama(); kao('', 0); }); g.restore();
    waku(1, seg(t, 0.5, 0.8)); koma(0, seg(t, 0.7, 1.15), t); koma(2, seg(t, 1.25, 1.7), t); koma(3, seg(t, 2.1, 2.5), t);
  }

  function oki() {
    const q = ba === 'kushami' ? t : -1, su = seg(q, 0, 0.5), ha = seg(q, 0.5, 0.6), s = 1 + 0.07 * io(su) + (ha ? 0.12 * Math.exp(-5 * (q - 0.5)) - 0.07 : 0), dy = -22 * io(su) * (1 - ha) + ha * 60 * Math.exp(-6 * (q - 0.5));
    const mu = ba === 'hana' ? Math.min(1, kosuri / 40) : su;
    g.save(); g.translate(HX + (ba === 'hana' ? hx * 0.12 : 0), HY + dy); g.scale(s, s); atama();
    if (q < 0.55) kao(mu > 0.12 ? 'mu' : '', ba === 'hana' ? mu * (0.6 + 0.4 * Math.sin(t * 24)) : 1);
    g.restore();
    if (q >= 0.55) {
      b.forEach((e, i) => { const a = seg(q, 0.55 + i * 0.05, 1.45 + i * 0.1), o = e.u.o, x0 = HX + e.u.h[0], y0 = HY + e.u.h[1] + 40, hane = Math.abs(Math.sin(seg(q, 1.45 + i * 0.1, 1.8 + i * 0.1) * Math.PI)) * 34; buhin(e.u.n, mix(x0, o[0], a) + (i % 2 ? -1 : 1) * 60 * Math.sin(a * Math.PI), mix(y0, o[1], a * a) - 4 * a * (1 - a) * 420 - hane, (1 - a) * (i % 2 ? -7 : 7) * Math.min(1, a * 4), (e.u.m || 1) * mix(1, 0.78, a), mix(1, 0.78, a)); if (a >= 1 && e.t < 0) { e.t = 0; env.play('pon', 0.85 + i * 0.12); } });
      const u = seg(q, 0.55, 0.75), k = 1 - seg(q, 1.25, 1.5); if (k) { g.save(); g.globalAlpha = k; buhin('hakushon', 540, 760 + u * 130, -0.07, 0.4 + 0.58 * pop(u * 1.3)); g.restore(); }
      if (q > 2.05) { ba = 'oki'; b.forEach((e) => { e.x = e.u.o[0] - HX; e.y = e.u.o[1] - HY; e.s = 0.78; e.r = 0; e.on = false; e.t = -9; }); t = 0; env.go(); }
    } else if (ba === 'oki') {
      const kaku = (e, i) => { const q = (t * 1.6 - i * 0.55) % 5, h = e.on || e === te || jidou || t < 0.9 || q > Math.PI ? 0 : Math.max(0, Math.sin(q)) * 16; at(HX, HY - h, 1, 0, () => kao('', 0, e)); };
      b.forEach((e, i) => { if (e !== te) kaku(e, i); }); if (te) kaku(te, 0);
    }
  }

  function egaku() { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SZ, SZ); g.setTransform(K, 0, 0, K, 0, 0); if (ba === 'yonkoma') yonkoma(); else oki(); }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (now - last < 31) return; const dt = document.hidden ? 0 : Math.min(0.06, (now - last) / 1000), t0 = t; t += dt; last = now; if (!dt) return;
    const at = (s) => t0 < s && t >= s;
    if (ba === 'hana' && t > 0.5) { tomaru(); }
    if (ba === 'kushami') { if (at(0.5)) env.play('pon', 0.75); if (at(0.54)) env.play('kaze', 1.5); }
    if (ba === 'oki') {
      for (const e of b) if (e.to) { const a = io(seg(t, e.to[3], e.to[3] + 0.42)); e.x = mix(e.fr[0], e.to[0], a); e.y = mix(e.fr[1], e.to[1], a) - Math.sin(a * Math.PI) * 60; e.r = mix(0, e.to[2], a); e.s = mix(0.78, 1, a); if (a >= 1) { e.to = null; oku(e); } }
      if (nokori && t > nokori) { ba = 'yonkoma'; t = 0; env.play('paper', 0.9); }
    }
    if (ba === 'yonkoma') { if (at(0.75) || at(1.3)) env.play('pen', 1); if (at(2.1)) env.play('hyoshigi', 1); if (at(2.3)) env.play('ponpon', 1.1); if (!done && t > 3) { done = 1; env.go(); } if (t > 7.5) tomaru(); }
    egaku();
  }
  const ugoku = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }, tomaru = () => { cancelAnimationFrame(raf); raf = 0; };
  function kushami() { if (ba !== 'hana') return; ba = 'kushami'; t = 0; env.play('fue', 0.7); ugoku(); }
  function oku(e) { const r = e.u.r, q = Math.hypot(e.x / r[0], e.y / r[1]); if (q > 1) { e.x /= q; e.y /= q; } e.s = 1; e.on = true; e.t = t; env.play('poyon', 0.8 + b.filter((v) => v.on).length * 0.12); if (b.every((v) => v.on && !v.to) && !nokori) nokori = t + 0.75; }
  for (const i of Object.values(im)) if (i.decode) i.decode().then(egaku).catch(() => {});

  return {
    ready(step) { if (step === 1) ugoku(); },
    down(step, x, y) {
      lx = x * 10.8; ly = y * 10.8; if (step !== 1 || ba !== 'oki' || jidou || nokori) return;
      let best = null, bd = 1e9; for (const e of b) { const q = Math.hypot(lx - HX - e.x, ly - HY - e.y) / e.u.w + (e.on ? 0.6 : 0); if (q < bd && (!e.on || q < 1.5)) { bd = q; best = e; } }
      te = best; if (te) { te.on = false; ox = Math.max(-60, Math.min(60, te.x + HX - lx)); oy = Math.max(-50, Math.min(50, te.y + HY - ly)); }
    },
    move(step, x, y) {
      const X = x * 10.8, Y = y * 10.8, dx = X - lx, m = Math.hypot(dx, Y - ly) / 10.8; lx = X; ly = Y;
      if (step === 0 && ba === 'hana') { kosuri += m; hx = Math.max(-160, Math.min(160, X - HX)); t = 0; if (Math.floor(kosuri / 9) !== Math.floor((kosuri - m) / 9)) env.play('sa', 1 + kosuri / 90); ugoku(); if (kosuri > 46) kushami(); }
      if (step === 1 && te) { te.x = X + ox - HX; te.y = Y + oy - HY; te.s = 1; te.r = mix(te.r, Math.max(-0.5, Math.min(0.5, dx * 0.02)), 0.25); ugoku(); }
    },
    up(step, x, y, was) {
      if (step === 0) { if (!was && ba === 'hana') return false; kushami(); return true; }
      const e = te; te = null; if (ba !== 'oki' || nokori) return true; if (!was) { if (e && e.s === 1) e.on = true; return jidou; }
      if (e) { e.r = Math.max(-0.28, Math.min(0.28, e.r)); oku(e); } return true;
    },
    auto(step) {
      if (step === 0) { kushami(); return; }
      if (ba !== 'oki' || jidou) return; jidou = true; const k = KAO[Math.floor(Math.random() * KAO.length)]; let j = 0;
      b.forEach((e, i) => { if (e.on) return; e.fr = [e.x, e.y]; e.to = [...k[i], t + 0.1 + j++ * 0.36]; }); if (!j) nokori = t + 0.3; ugoku();
    },
    finish() { if (ba === 'yonkoma') return; KAO[0].forEach((v, i) => Object.assign(b[i], { x: v[0], y: v[1], r: v[2], s: 1, on: true })); ba = 'yonkoma'; t = 5.02; tomaru(); egaku(); },
  };
}
