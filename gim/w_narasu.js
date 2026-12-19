const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), N = 864, K = N / 1080, HAKU = 290;
const TAKASA = { '-2': 0.5, '-1': 0.5612, 0: 0.6674, 1: 0.7492, 2: 0.8409, 3: 1 };
const FUSHI = [[[0, 2], [1, 1], [0, 0.5], [1, 0.5], [2, 1], [3, 1], [2, 2], [1, 1], [1, 1], [0, 1], [1, 1], [2, 2]],
  [[0, 0.5], [0, 0.5], [-1, 0.5], [-1, 0.5], [-2, 0.5], [-2, 0.5], [-2, 1], [0, 0.5], [0, 0.5], [1, 0.5], [1, 0.5], [2, 2], [2, 0.5], [2, 0.5], [1, 1], [0, 0.5], [0, 0.5], [0, 0.5], [0, 0.5], [1, 0.5], [1, 0.5], [2, 0.5], [2, 0.5], [3, 2]],
  [[0, 2], [1, 1], [0, 0.5], [1, 0.5], [2, 1], [3, 1], [2, 1], [2, 1], [1, 1], [1, 1], [2, 1], [1, 1], [0, 3]]];
const ITO = [
  { x: 122, y: 166, e: 850, s: [[4, 318], [10, 526], [2, 728]], h: [[-22, 206], [20, 218], [-38, 416], [0, 428], [38, 414], [-36, 622], [2, 636], [38, 620], [-20, 828], [20, 840]], f: [888, 0.8] },
  { x: 300, y: 184, e: 906, s: [[1, 376], [9, 584], [14, 786]], h: [[-34, 250], [2, 262], [36, 246], [-38, 478], [0, 490], [38, 476], [-36, 684], [2, 696], [38, 682], [-20, 884], [20, 894]], f: [940, 0.72] },
  { x: 540, y: 190, e: 448, s: [[0, 326]], h: [[-24, 216], [24, 222], [-36, 424], [2, 434], [38, 422]] },
  { x: 780, y: 184, e: 906, s: [[6, 376], [5, 584], [12, 786]], h: [[-36, 246], [-2, 262], [34, 250], [-38, 476], [0, 490], [38, 478], [-38, 682], [-2, 696], [36, 684], [-20, 894], [20, 884]], f: [940, 0.72] },
  { x: 958, y: 166, e: 818, s: [[7, 318], [8, 526], [11, 726]], h: [[-20, 218], [22, 206], [-38, 414], [0, 428], [38, 416], [-38, 620], [-2, 636], [36, 622], [2, 822]] },
  { x: 540, y: 152, e: 152, s: [], h: [[-330, -22], [330, -22], [0, -34]].map(([a, b]) => [a, 152 + b]) },
];

export function create(env) {
  const d = env.d, st = env.stage, pic = (n) => env.layers[n].querySelector('img'), [MW, MH, MX, MY] = d.masu, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [view, g] = sheet(N, N), [hikari, hg] = sheet(128, 128), img = { suzu: pic(d.suzu), hana: pic(d.hana) }, kage = {}, box = document.createElement('div'); let mae = env.layers[d.mae]; while (mae && mae.parentElement !== st) mae = mae.parentElement;
  box.className = 'layer full'; view.className = 'nuri'; box.appendChild(view); st.insertBefore(box, mae || null); for (const n of [d.suzu, d.hana]) env.layers[n].style.display = 'none';
  const G = hg.createRadialGradient(64, 64, 4, 64, 64, 64); [[0, 'rgba(255,232,160,.95)'], [0.45, 'rgba(255,190,90,.5)'], [1, 'rgba(255,170,70,0)']].forEach((e) => G.addColorStop(...e)); hg.fillStyle = G; hg.fillRect(0, 0, 128, 128);

  const ito = ITO.map((o, i) => Object.assign({ a: 0, v: 0, i }, o)), suzu = []; ito.forEach((o) => o.s.forEach(([c, y]) => suzu.push({ o, c, x: o.x, y, r: 0, w: 0, g: 0, n: 1, hiroi: 84 })));
  suzu.push({ x: 540, y: 660, r: 0, w: 0, g: 0, n: 1, hiroi: 152, big: true });
  const hana = ito.flatMap((o) => o.h.map(([dx, y], i) => ({ o, x: o.x + dx, y, c: (o.i * 2 + i * 5 + (i > 4 ? 1 : 0)) % 6, r: (i * 1.7 + o.i) % 6.28, t: -1 })));
  let raf = 0, prev = 0, t = 0, saigo = performance.now(), ok = false, dan = 0, n = 0, owari = false, auto = 0, machi = [], tsugi = 0, mae2 = null, moto = [0, 0], sasoi = 0, yubi = false, matsu = 0;

  const iti = (o, x, y) => { const l = y - o.y; return [x + Math.sin(o.a) * l, o.y + Math.cos(o.a) * l]; };
  const yurasu = (b, k) => { const s = b.x < 540 ? 1 : -1; b.w += s * 3.1 * k; if (b.o) b.o.v += s * 0.2 * k; };
  function narasu(b) {
    if (owari || n >= FUSHI[dan].length) { yurasu(b, 0.6); return; }
    env.play('chin', TAKASA[FUSHI[dan][n][0]]); n++; mae2 = b; b.g = 1; b.n = 0; yurasu(b, 1); saigo = performance.now();
    const f = hana.filter((h) => h.t < 0).sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y))[0]; if (f) f.t = 0;
    if (n >= FUSHI[dan].length) { const s = dan; owari = true; auto = 0; machi = []; setTimeout(() => { if (owari && dan === s) env.go(); }, 760); }
  }
  let michi = []; const tonari = () => { const b = mae2 || suzu[0]; michi.push(b); if (michi.length > 7) michi.shift(); return suzu.filter((s) => !michi.includes(s)).sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y))[0]; };
  function hitoride() { if (!auto || owari) return; if (document.hidden) { auto = setTimeout(hitoride, 500); return; } const i = n; narasu(tonari()); if (!owari) auto = setTimeout(hitoride, FUSHI[dan][i][1] * HAKU); }
  const tsuzuki = (ms) => { clearTimeout(matsu); matsu = setTimeout(() => { if (yubi || auto || owari) return; machi = []; auto = 1; hitoride(); }, ms); };
  const chikai = (x, y) => suzu.map((b) => [Math.hypot(b.x - x, b.y - y) - b.hiroi, b]).sort((p, q) => p[0] - q[0])[0];

  const utsu = (m, sx, sy, sw, sh, x, y, r, k, ox, oy, kg) => { const q = kg ? kage[m] : img[m], z = kg ? 0.25 : q.naturalWidth / (m === 'suzu' ? 1000 : 600); g.setTransform(K, 0, 0, K, (x + (kg ? 13 : 0)) * K, (y + (kg ? 22 : 0)) * K); g.rotate(r); g.scale(k, k); g.drawImage(q, sx * z, sy * z, sw * z, sh * z, -ox, -oy, sw, sh); };
  function draw() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, N, N);
    for (const kg of [1, 0]) {
      g.setTransform(K, 0, 0, K, kg ? 13 * K : 0, kg ? 22 * K : 0); g.globalAlpha = kg ? 0.34 : 1; g.lineWidth = 5; g.lineCap = 'round'; g.strokeStyle = kg ? '#3a0414' : '#efc25a'; g.beginPath(); for (const o of ito) if (o.s.length) { g.moveTo(o.x, o.y); g.lineTo(...iti(o, o.x, o.e)); } g.stroke();
      if (!kg) for (const b of suzu) if (b.g > 0.02) { const [x, y] = b.o ? iti(b.o, b.x, b.y) : [b.x, b.y], r = b.big ? 270 : 148; g.setTransform(K, 0, 0, K, 0, 0); g.globalAlpha = b.g; g.drawImage(hikari, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; }
      for (const o of ito) if (o.f) { const [x, y] = iti(o, o.x, o.f[0] - 60 * o.f[1]); utsu('suzu', 3 * MW, 2 * MH, MW, MH, x, y, o.a * 1.6, o.f[1], MX, 34, kg); }
      utsu('suzu', 3 * MW, 2 * MH, MW, MH, 540, 797, ito[2].a * 2 + suzu[suzu.length - 1].r * 0.5, 0.95, MX, 34, kg);
      for (const b of suzu) if (b.o) { const [x, y] = iti(b.o, b.x, b.y - 88); utsu('suzu', (b.c % 5) * MW, Math.floor(b.c / 5) * MH, MW, MH, x, y, b.o.a + b.r, 1, MX, MY, kg); }
      for (const h of hana) if (h.t >= 0) { const u = clamp(h.t / 0.5, 0, 1), s = 0.8 * (1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2), [x, y] = iti(h.o, h.x, h.y); if (s > 0.02) utsu('hana', h.c * 100, 0, 100, 100, x, y, h.r - (1 - u) * 2, s, 50, 50, kg); }
    }
    g.setTransform(K, 0, 0, K, 0, 0); g.strokeStyle = '#ffe6a6'; for (const b of suzu) if (b.n < 1) { const [x, y] = b.o ? iti(b.o, b.x, b.y) : [b.x, b.y]; g.globalAlpha = (1 - b.n) * 0.9; g.lineWidth = 7 * (1 - b.n) + 1; g.beginPath(); g.arc(x, y, (b.big ? 160 : 70) + b.n * 92, 0, 7); g.stroke(); } g.globalAlpha = 1;
    const B = suzu[suzu.length - 1]; for (const l of d.ookii) { const i = pic(l); i.style.transformOrigin = '50% 11%'; i.style.transform = Math.abs(B.r) > 0.001 ? 'rotate(' + (B.r * 14).toFixed(2) + 'deg)' : 'none'; }
  }

  function okiru() { saigo = performance.now(); if (!raf && ok && !env.reduced) { prev = saigo; raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (now - prev < 30) return;
    const dt = Math.min(0.05, (now - prev) / 1000), nagai = (now - saigo) / 1000, iki = clamp(26 - nagai, 0, 1); prev = now; t += dt;
    if (machi.length && now > tsugi) { narasu(machi.shift()); tsugi = now + 105; }
    for (const o of ito) { if (!o.s.length) continue; const m = Math.sin(t * 1.1 + o.i * 1.3) * 0.016 * iki; o.v += ((m - o.a) * 15 - o.v * 1.15) * dt; o.a += o.v * dt; }
    for (const b of suzu) { for (let k = 0; k < 2; k++) { b.w += (-b.r * 95 - b.w * 4.6) * dt / 2; b.r += b.w * dt / 2; } b.g *= Math.exp(-dt * 2.3); b.n = Math.min(1, b.n + dt * 1.5); }
    for (const h of hana) if (h.t >= 0) h.t += dt;
    if (!owari && !auto && !yubi && dan < 3 && nagai > 1.6 && now > sasoi) { sasoi = now + 950; const b = suzu[Math.floor(t * 5.3) % suzu.length]; b.g = Math.max(b.g, 0.55); yurasu(b, 0.3); }
    draw(); if (iki <= 0) { cancelAnimationFrame(raf); raf = 0; }
  }
  const yomu = (i) => i.decode().catch(() => new Promise((r) => { i.onload = i.onerror = r; i.src = i.src; }));
  Promise.all(Object.values(img).map(yomu)).then(() => {
    if (!img.suzu.naturalWidth || !img.hana.naturalWidth) return; ok = true;
    for (const [m, w, h] of [['suzu', 1000, 630], ['hana', 600, 100]]) { const [c, k] = sheet(w / 4, h / 4); k.drawImage(img[m], 0, 0, c.width, c.height); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#3a0414'; k.fillRect(0, 0, c.width, c.height); kage[m] = c; }
    draw(); okiru();
  });
  return {
    ready(step) { clearTimeout(matsu); dan = step; n = 0; owari = false; auto = 0; machi = []; michi = []; okiru(); },
    down(step, x, y) { clearTimeout(matsu); okiru(); yubi = true; if (!ok || auto || owari) return; const [l, b] = chikai(x * 10.8, y * 10.8); moto = [x * 10.8, y * 10.8]; if (l < 30) narasu(b); },
    move(step, x, y) {
      okiru(); if (!ok || auto || owari) return; const px = x * 10.8, py = y * 10.8, [l, b] = chikai(px, py), q = Math.hypot(px - moto[0], py - moto[1]), ato = machi[machi.length - 1] || mae2; for (const o of ito) if (Math.abs(o.x - px) < 110) o.v += clamp((px - moto[0]) * 0.00016, -0.02, 0.02);
      if (machi.length < 6 && ((l < 0 && b !== ato && q > 24) || q > 130)) { moto = [px, py]; machi.push(b); }
    },
    up(step, x, y, was) { yubi = false; const l = FUSHI[dan] ? FUSHI[dan].length : 0; if (was && !auto && !owari) tsuzuki(machi.length * 105 + (l - n - machi.length <= Math.max(4, l * 0.3) ? HAKU : 3200)); return was; },
    auto(step) { okiru(); yubi = false; if (!ok) { env.go(); return; } if (auto || owari) return; machi = []; auto = setTimeout(hitoride, n ? FUSHI[dan][n - 1][1] * HAKU : 0); },
    finish() { clearTimeout(auto); clearTimeout(matsu); auto = 0; owari = true; dan = 3; for (const h of hana) h.t = 1; for (const b of suzu) { b.r = b.w = b.g = 0; b.n = 1; } for (const o of ito) o.a = o.v = 0; cancelAnimationFrame(raf); raf = 0; if (ok) draw(); },
  };
}
