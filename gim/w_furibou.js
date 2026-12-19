const K = 0.8, SZ = 864, ANA = 567, NAGA = 430, YUKA = 1024, TAU = Math.PI * 2, MB = [60, 46, 960, 770], MY = 428;
const BU = { bou: [15, 22, 122, 456, 75, 250], ko: [28, 634, 324, 52, 190, 660], shigami: [140, 226, 275, 342, 340, 420], owarai: [500, 232, 280, 324, 640, 400], shaka: [686, 38, 372, 140, 870, 96], deta: [560, 560, 480, 160, 800, 640], jara: [176, 756, 800, 194, 560, 850] };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), bane = (u) => (u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(11 * u)), rnd = (a, b) => a + Math.random() * (b - a);
const FURI = 230, DERU = 8, ZENBU = 2, HIKAE = 1.1;

export function create(env) {
  const view = document.createElement('canvas'), g = view.getContext('2d'), box = document.createElement('div'), im = (n) => env.layers[n].querySelector('img'), teI = im('te'), bu = im('bu'), moji = im('moji'), fuda = env.layers[env.d.mae];
  view.width = view.height = SZ; view.className = 'nuri'; box.className = 'layer full'; box.appendChild(view); env.stage.insertBefore(box, fuda); g.imageSmoothingQuality = 'high';
  const ban = [0, 1, 2, 4, 5, 6, 7, 9][Math.floor(Math.random() * 8)], yomu = Promise.all([teI, bu, moji].map((i) => (i.decode ? i.decode().catch(() => {}) : 0)));
  let T = 0, raf = 0, last = 0, te = [0, 0], moku = [0, 0], saki = null, michi = 0, kazu = 0, L = 34, v = 0, nuke = 0, zenbu = 0, sumi = 0, hitori = false, itsu = 0, dan = 0, shaka = [], ko = [], fudaT = 0, saware = false, machi = 0, hane = -9, oto = -9, nuX = 0, nuY = 0, kai = new Set();

  function part(n, x, y, s = 1, r = 0, a = 1, sx = 1) { const [bx, by, w, h, cx, cy] = Array.isArray(n) ? n : BU[n], k = bu.naturalWidth / 1080; if (!k || a <= 0 || s <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(r); g.scale(s * sx, s); g.drawImage(bu, bx * k, by * k, w * k, h * k, bx - cx, by - cy, w, h); g.restore(); }
  const bango = (x, y, s, a = 1) => { const c = 210 + (ban % 5) * 90, d = 66 + Math.floor(ban / 5) * 90; part([c - 44, d - 44, 88, 88, c, d], x, y, s, 0, a); };
  const kage = (x, y, r, a) => { g.fillStyle = 'rgba(40,20,70,' + a + ')'; g.beginPath(); g.ellipse(x, y, r, r * 0.16, 0, 0, TAU); g.fill(); };
  function bou(x, saki2, hitsu, sx) { part('bou', x, saki2 - NAGA / 2); bango(x, saki2 - 106, 1); if (hitsu) part('shigami', x, saki2 - 300, 1, 0, 1, sx); }
  function egaku() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SZ, SZ); g.setTransform(K, 0, 0, K, 0, 0); const z = zenbu ? T - zenbu : -1, n = nuke ? T - nuke : -1;
    const noboru = zenbu ? io(seg(z, 0.75, 1.5)) * 1150 : 0;
    if (zenbu) for (const q of ko) if (q.y < 900) kobou(q, z);
    if (zenbu && !sumi) for (let i = 0; i < 4; i++) {
      const u = seg(z, 0.3 + i * 0.17, 0.85 + i * 0.17); if (u <= 0) continue; const e = 1 - (1 - u) * (1 - u), x = 180 + i * 240, s = mix(0.15, 1, e), k = moji.naturalWidth / MB[2], d = u >= 1 ? Math.sin(seg(z, 0.85 + i * 0.17, 1.1 + i * 0.17) * Math.PI) * 14 : 0; if (!k) continue;
      g.save(); g.translate(mix(540, x, e), mix(ANA, MY, e) - Math.sin(e * Math.PI) * 60 + d); g.rotate((1 - e) * (i % 2 ? 5 : -5)); g.scale(s, s); g.drawImage(moji, (60 + i * 240 - MB[0]) * k, 0, 240 * k, moji.naturalHeight, -120, MB[1] - MY, 240, MB[3]); g.restore();
    }
    if (noboru < 1140) {
      const r = te[0] / 1500; g.save(); g.translate(540 + te[0], 300 + te[1] - noboru); g.rotate(r); g.translate(-540, -300); if (teI.naturalWidth) g.drawImage(teI, -135, 60, 1350, 975);
      g.save(); g.beginPath(); g.rect(400, ANA, 280, 620); g.clip(); if (!nuke) bou(540, ANA + L, true, mix(0.72, 0.9, seg(L, 250, 330))); else if (!zenbu) for (const [x, l] of [[520, 20], [562, 34], [540, 46]]) part('ko', x, ANA - 150 + l * (0.5 + Math.min(kazu, 3) * 0.8) + Math.abs(Math.sin(michi / 60 + x)) * 8, 1, -Math.PI / 2); g.restore(); g.restore();
    }
    if (nuke) {
      const f = seg(n, 0, 0.24), b = seg(n, 0.24, 0.62), haneru = Math.sin(b * Math.PI) * 120, w = zenbu ? io(seg(z, 0.5, 0.9)) : 0, x = mix(mix(540 + nuX, 400, io(b)), 345, w), y = mix(mix(nuY, YUKA, f * f) - haneru, 992, w) - Math.sin(w * Math.PI) * 140; kage(x, mix(1030, 1000, w), 110, 0.35);
      if (w < 0.5) bou(x, y, true, 1 + Math.sin(seg(n, 0.2, 0.5) * Math.PI) * 0.16 - te[0] / 1400); else { const o = T - Math.max(sumi, hane), h = sumi && o < 4 ? Math.abs(Math.sin(o * 6)) * 30 * Math.exp(-o) : 0; part('bou', x, y - NAGA / 2); bango(x, y - 106, 1); part('owarai', x - 132, y - 140 - h); }
      if (n < 1.1) part('deta', 760, 790, bane(Math.min(1, n * 2.6)), -0.08, 1 - seg(n, 0.85, 1.1));
    }
    if (zenbu) for (const q of ko) if (q.y >= 900) kobou(q, z);
    for (const s of shaka) { const q = T - s.t; part('shaka', s.x, s.y - q * 50, bane(Math.min(1, q * 4)) * 0.9, s.r, 1 - seg(q, 0.35, 0.6)); } shaka = shaka.filter((s) => T - s.t < 0.6);
    if (zenbu && z < 1.2) part('jara', 735, 680, 0.8 * bane(Math.min(1, z * 2.4)), -0.06, 1 - seg(z, 0.95, 1.2));
  }
  function kobou(q, z) { const u = seg(z, q.o, q.o + q.d); if (u <= 0) return; const s = 4 * u * (1 - u), x = mix(540 + te[0], q.x, u), y = mix(ANA, q.y, u * u) - s * q.h, w = q.j ? seg(T, q.j, q.j + 0.45) : 1, m = w < 1 ? Math.sin(w * Math.PI) : 0; part('ko', w < 1 ? mix(q.x0, q.x, w) : x, y - m * (q.jh || 0), 1, mix(q.a + q.k, q.a, u) + m * (q.jr || 0)); }

  function fudaBan() {
    const c = document.createElement('canvas'), b = c.getContext('2d'), d = document.createElement('div'), k = bu.naturalWidth / 1080, [x, y] = env.d.ban; c.width = c.height = 120; c.className = 'nuri'; d.className = 'layer'; d.style.cssText = 'left:' + (x - 65) / 10.8 + '%;top:' + (y - 65) / 10.8 + '%;width:12.04%;height:12.04%';
    b.drawImage(bu, (166 + (ban % 5) * 90) * k, (22 + Math.floor(ban / 5) * 90) * k, 88 * k, 88 * k, 0, 0, 120, 120); d.appendChild(c); fuda.after(d); if (!env.reduced) d.animate([{ opacity: 0, transform: 'scale(1.8)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 260, easing: 'ease-in' });
  }

  function kuzusu(e) {
    if (e.type === 'pointermove' && !e.buttons) return; const b = env.stage.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 1080, y = (e.clientY - b.top) / b.height * 1080; let n = 0;
    for (const q of ko) if (!(T - q.j < 0.4) && Math.hypot(x - clamp(x, q.x - 110, q.x + 110), y - q.y) < 95) { q.j = T; q.jh = rnd(40, 150); q.jr = rnd(-0.7, 0.7); q.x0 = q.x; q.x = clamp(q.x + (q.x < x ? -1 : 1) * rnd(6, 50), 170, 920); n++; }
    if (y > 650 && Math.abs(x - 230) < 150 && T - hane > 0.6) { hane = T; env.play('poyon', 1.3); }
    if (n && T - oto > 0.14) { oto = T; env.play('kasha', rnd(0.9, 1.3)); } ugokasu();
  }

  function furu(dx, dy) {
    michi += Math.hypot(dx, dy); const k = Math.floor(michi / FURI); if (k <= kazu || zenbu) return; kazu = k; env.play('kasha', 0.85 + (kazu % 2) * 0.2 + kazu * 0.02);
    const m = kazu % 2 ? -1 : 1; shaka.push({ t: T, x: 540 + m * 290, y: 150 + (kazu % 3) * 30, r: m * 0.14 });
    if (!dan && nuke) return; if (!dan && kazu >= DERU) { nuke = T; nuX = te[0]; nuY = ANA + L; env.play('pon', 1.2); } else if (!dan) v += 14;
    else if (kazu >= ZENBU) { zenbu = T; saki = null; moku = [0, 0]; env.play('kasha', 0.6); for (let i = 0; i < 38; i++) { const x = 545 + (Math.random() + Math.random() - 1) * 378, te2 = x < 600, y = te2 ? rnd(958, 986) : 975 - rnd(0, 190) * (1 - Math.abs(x - 600) / 420), m2 = te2 ? 0.26 : Math.min(0.75, (1040 - y) / 156), a = Math.asin(rnd(-m2, m2)) + (Math.random() < 0.5 ? Math.PI : 0); ko.push({ x, y, a, o: rnd(0, 0.85), d: rnd(0.45, 0.7), h: rnd(20, 190), k: rnd(-5, 5) }); } ko.sort((a, b) => a.y - b.y); }
  }
  const hitokoto = () => env.fuda({ ji: '一二三四五六七八九十'[ban] + '番が、出ました', s: '札にも、同じ番号がつきます', x: 72, y: 90, d: 3600 });

  function ugokasu() { itsu = T; if (raf) return; last = performance.now(); raf = requestAnimationFrame(koma); }
  function koma(now) {
    raf = requestAnimationFrame(koma); if (now - last < 30) return; const dt = document.hidden ? 0 : Math.min(0.06, (now - last) / 1000); T += dt; last = now; const one = (k, on, f) => { if (on && !kai.has(k)) { kai.add(k); f(); } };
    const ugoku = !zenbu && saware && (dan || !nuke);
    if (ugoku && !saki && !hitori && T - itsu > HIKAE) { hitori = true; itsu = T; }
    if (hitori && ugoku) { const a = (T - itsu) * 15, x = Math.sin(a) * 92, y = Math.sin(a * 2) * 16, o = te; te = [x, y]; furu((x - o[0]) * 1.35, 0); } else te = [mix(te[0], moku[0], 0.5), mix(te[1], moku[1], 0.5)];
    const ato = 34 + Math.min(kazu, 7) * 42; v = v * 0.72 + (ato - L) * 0.16; if (!nuke) L += v;
    if (nuke) { const n = T - nuke; one('toku', n > 0.24, () => env.play('kotsu', 1.1)); one('poyo', n > 0.62, () => env.play('poyon', 1.3)); one('go', n > 0.9 && (!saki || n > 4), () => { hitori = false; saki = null; moku = [0, 0]; env.go(); hitokoto(); }); }
    if (zenbu) { const z = T - zenbu; for (let i = 0; i < 5; i++) one('j' + i, z > i * 0.16, () => env.play('kasha', 0.7 + i * 0.13)); for (let i = 0; i < 4; i++) one('b' + i, z > 0.85 + i * 0.17, () => env.play('kotsu', 0.8 + i * 0.12)); one('gg', z > 1.75, () => { sumi = T; for (const k of ['pointerdown', 'pointermove']) env.stage.addEventListener(k, kuzusu); env.go(); }); }
    if (sumi && !fudaT && Number(getComputedStyle(fuda).opacity) > 0.95) { fudaT = T; fudaBan(); env.play('hangi', 1.1); }
    if (!sumi || T - Math.max(sumi, fudaT, itsu) < 4) egaku(); if (fudaT ? T - Math.max(fudaT, itsu) > 3 : nuke && !dan && kai.has('go') && T - nuke > 1.6 && Math.abs(te[0]) + Math.abs(te[1]) < 1) { cancelAnimationFrame(raf); raf = 0; }
  }
  const tsugi = () => { if (!dan && kai.has('go')) { dan = 1; michi = kazu = 0; saware = false; machi = performance.now() + 1500; } };
  yomu.then(() => { if (!raf) egaku(); });
  return {
    ready(step) { if (step) tsugi(); },
    down(step, x, y) { if (step) tsugi(); saki = [x * 10.8, y * 10.8, x * 10.8, y * 10.8]; },
    move(step, x, y) { if (zenbu || (kai.has('go') && !dan) || performance.now() < machi) { saki = null; return; } if (!saki) saki = [x * 10.8, y * 10.8, x * 10.8, y * 10.8]; hitori = false; saware = true; const px = x * 10.8, py = y * 10.8; moku = [clamp(px - saki[0], -130, 130), clamp(py - saki[1], -70, 90)]; furu(px - saki[2], py - saki[3]); if (saki) { saki[2] = px; saki[3] = py; } ugokasu(); },
    up(step, x, y, was) { if (step) tsugi(); saki = null; moku = [0, 0]; if (zenbu || (nuke && !dan)) return true; if (was) { saware = true; ugokasu(); if (performance.now() < machi) itsu += 1.6; } return was; },
    auto(step) { if (step) tsugi(); saki = null; if (zenbu || (nuke && !dan)) return; ugokasu(); saware = hitori = true; },
    finish() { cancelAnimationFrame(raf); yomu.then(() => { dan = 1; nuke = 1; kazu = ZENBU - 1; michi = FURI * kazu; furu(FURI, 0); zenbu = 1; sumi = 1; shaka = []; T = 99; egaku(); fudaBan(); }); },
  };
}
