const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, RAD = Math.PI / 180;
const N = 900, K = N / 1080, M = 480, MS = 220, KIZAMI = 6, HABA = 8.7;
const IRO = { kin: ['#d7a02f', '#fff2bd'], aka: ['#cd2a2b', '#ffc0ae'], shiro: ['#f6efe3', '#ffffff'] }, CHO = [540, 664], F0 = [782, 842], TSURU = [566, 694];
const wa = (c, d, R, al, o) => { const a = (d + o * al) * RAD, b = (d - o * al) * RAD, p = [c, [c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R], [c[0] + Math.cos(b) * R, c[1] + Math.sin(b) * R], c]; return Array.from({ length: 33 }, (_, i) => { const t = i / 32, w = 1 - t; return [0, 1].map((n) => w * w * w * p[0][n] + 3 * w * w * t * p[1][n] + 3 * w * t * t * p[2][n] + t * t * t * p[3][n]); }); };
const nagare = (q) => { const o = []; for (let i = 0; i + 1 < q.length; i++) { const a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], e = q[Math.min(q.length - 1, i + 2)]; for (let k = 0; k < 14; k++) { const u = k / 14; o.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - e[n]) * u * u + (3 * b[n] - a[n] - 3 * c[n] + e[n]) * u * u * u))); } } o.push(q[q.length - 1]); return o; };
function wake(p, m) { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const o = [], L = s[s.length - 1]; let j = 0; for (let i = 0; i < m; i++) { const v = L * i / m; while (s[j + 1] < v) j++; const u = (v - s[j]) / (s[j + 1] - s[j] || 1); o.push([mix(p[j][0], p[j + 1][0], u), mix(p[j][1], p[j + 1][1], u)]); } return o; }
const MARU = Array.from({ length: 17 }, (_, i) => Math.exp(-((i - 8) ** 2) / 17)), MARUSUM = MARU.reduce((a, b) => a + b);
function katachi(shiro, aka) {
  const s = shiro.flat(), a = aka.flat(), p = [...wake(s, MS), ...wake(a, M - MS), a[a.length - 1]], g = (i) => (i < 0 ? [2 * p[0][0] - p[-i][0], 2 * p[0][1] - p[-i][1]] : i > M ? [2 * p[M][0] - p[2 * M - i][0], 2 * p[M][1] - p[2 * M - i][1]] : p[i]);
  return p.map((_, i) => { let x = 0, y = 0; for (let k = 0; k < 17; k++) { const q = g(i + k - 8); x += q[0] * MARU[k]; y += q[1] * MARU[k]; } return [x / MARUSUM, y / MARUSUM]; });
}
function magari(p) { const h = [], ds = []; let a = 0; for (let i = 0; i < M; i++) { const x = p[i + 1][0] - p[i][0], y = p[i + 1][1] - p[i][1], b = Math.atan2(y, x); ds.push(Math.hypot(x, y)); h.push(i ? Math.atan2(Math.sin(b - a), Math.cos(b - a)) : b); a = b; } return { h, ds, c: naka(p) }; }
const naka = (p) => { let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (const [x, y] of p) { a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); e = Math.max(e, y); } return [(a + c) / 2, (b + e) / 2, c - a, e - b]; };
function mazeru(A, B, f, T) {
  const na = ss(0, 0.35, T); let h = 0, x = 0, y = 0; const p = [[0, 0]]; for (let i = 0; i < M; i++) { const u = f(i / M), s = mix(A.ds[i], B.ds[i], u); h += mix(A.nh ? mix(A.h[i], A.nh[i], na) : A.h[i], B.h[i], u); x += Math.cos(h) * s; y += Math.sin(h) * s; p.push([x, y]); }
  const c = naka(p), k = ss(0, 1, T), u = ss(0, 0.25, T) * ss(1, 0.8, T), s = mix(1, Math.min(1, 940 / Math.max(c[2], c[3])), u), o = [0, 1].map((n) => { const v = mix(A.c[n], B.c[n], k), r = Math.min(490, c[n + 2] * s / 2); return mix(v, clamp(v, 50 + r, 1030 - r), u); });
  for (const q of p) { q[0] = o[0] + (q[0] - c[0]) * s; q[1] = o[1] + (q[1] - c[1]) * s; } return p;
}
function cho(hiki, F) {
  const v = [F[0] - CHO[0], F[1] - CHO[1]], s2 = clamp(1 - hiki / 520, 0.2, 1), s1 = clamp(1 - (hiki - 380) / 900, 0.3, 1), e = 78 + hiki * 0.55;
  return katachi([nagare([[190, 918], [250, 872], [330, 926], [430, 856], [502, 748], CHO]), wa(CHO, 170, 490, 25, -1), wa(CHO, 213, 385, 22, -1)], [wa(CHO, 10, 490 * s1, 25, 1), wa(CHO, -33, 385 * s2, 22, 1), nagare([CHO, [CHO[0] + v[0] * 0.24 - 6, CHO[1] + v[1] * 0.45], [CHO[0] + v[0] * 0.56, CHO[1] + v[1] * 0.86], F, [F[0] + e, F[1] + 16 + hiki * 0.1]])]);
}
function tsuru(f, dy = 0) {
  const c = [TSURU[0], TSURU[1] + dy], k = (x, y, u = 1) => [x, y + dy + f * 16 * u], a = (u, v) => mix(u, v, f);
  return katachi([nagare([k(104, 356), k(142, 342), k(198, 338), k(240, 368), k(254, 436), k(290, 534, 0.7), k(382, 626, 0.4), k(482, 674, 0), c]), wa(c, a(-121, -158), a(470, 430), 21, 1)], [wa(c, a(-92, -62), 535, 21, 1), wa(c, a(-66, -34), 485, 18, 1), wa(c, a(-42, -10), 400, 18, 1), wa(c, a(-18, 10), 275, 20, 1), nagare([c, k(690, 692, 0), k(806, 724, -0.6), k(936, 782, -1)])]);
}
const MIZU = magari((() => { let x = 0, y = 0; const p = [[0, 0]]; for (let i = 0; i < M; i++) { const h = 2 * Math.sin(Math.PI * 6 * (i + 0.5) / M); x += Math.cos(h) * 8; y += Math.sin(h) * 8; p.push([x, y]); } const c = naka(p); return p.map((q) => [q[0] - c[0] + 540, q[1] - c[1] + 560]); })());

export function create(env) {
  const st = env.stage, view = document.createElement('canvas'), g = view.getContext('2d'), box = document.createElement('div'); view.width = view.height = N;
  let mae = env.layers[env.d.mae]; while (mae && mae.parentElement !== st) mae = mae.parentElement; box.className = 'layer full'; view.className = 'nuri'; box.appendChild(view); st.insertBefore(box, mae || null);
  let mode = 'cho', p = cho(0, F0), hiki = 0, F = F0, moto = null, A = null, T = 0, wn = 0, kao = 0, uki = 0, f = 0, fase = 0, chikara = 0, nade = 0, ato = 0, raf = 0, prev = 0, t = 0, saigo = 0;
  const C = magari(tsuru(0));

  function draw() {
    g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); g.lineJoin = 'round'; g.lineCap = 'butt';
    const nx = [], ny = [], w = []; for (let i = 0; i <= M; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(M, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = i / M; nx.push(-(b[1] - a[1]) / l); ny.push((b[0] - a[0]) / l); w.push(HABA * mix(1 + 0.5 * ss(0.035, 0, u), mix(0.1, 1, ss(0, 0.034, u)), kao) * (1 + mix(0.5, 1.7, kao) * ss(0.935, 1, u))); }
    const hon = (c, a, b, dx = 0, dy = 0, o = 0) => { for (let i = a; i <= b; i++) { const k = (c - 2) * w[i] + o, x = p[i][0] + nx[i] * k + dx, y = p[i][1] + ny[i] * k + dy; if (i === a) g.moveTo(x, y); else g.lineTo(x, y); } };
    for (const [lw, al] of [[54, 0.07], [42, 0.09]]) { g.beginPath(); hon(2, 4, M - 8, 8 + uki * 16, 14 + uki * 28); g.lineWidth = lw; g.strokeStyle = 'rgba(70,52,90,' + al + ')'; g.stroke(); }
    const kage = (a) => { if (a >= M) return; g.beginPath(); hon(2, Math.max(a, 5), Math.max(6, Math.min(M, a + KIZAMI)), 4, 7); g.lineWidth = HABA * 5.2; g.strokeStyle = 'rgba(48,20,40,.3)'; if (a < M - 30) g.stroke(); };
    kage(0); kage(KIZAMI);
    for (let a = 0; a < M; a += KIZAMI) {
      kage(a + KIZAMI * 2); const b = Math.min(M, a + KIZAMI + 1), m = Math.min(M, a + 3), shiro = a < MS - 3, li = nx[m] * -0.53 + ny[m] * -0.85, s = Math.abs(li), ko = clamp(w[m] / HABA, 0.3, 1);
      g.beginPath(); for (let c = 0; c < 5; c++) hon(c, a, b); g.lineWidth = HABA * 1.16 * ko; g.strokeStyle = shiro ? '#a98c55' : '#6e1414'; g.stroke();
      for (const [iro, cs] of [[IRO[shiro ? 'shiro' : 'aka'], [1, 2, 3]], [IRO.kin, [0, 4]]]) {
        g.beginPath(); for (const c of cs) hon(c, a, b); g.lineWidth = HABA * 0.86 * ko; g.strokeStyle = iro[0]; g.stroke();
        g.beginPath(); for (const c of cs) hon(c, a, b, 0, 0, li * HABA * 0.24); g.lineWidth = HABA * 0.3 * ko; g.globalAlpha = 0.18 + 0.8 * s * s * s; g.strokeStyle = iro[1]; g.setLineDash([7, 1.6]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      }
    }
    if (kao > 0.02) atama(nx, ny); obi();
  }
  function atama(nx, ny) {
    const q = (i, o) => [p[i][0] - nx[i] * o, p[i][1] - ny[i] * o]; g.globalAlpha = ss(0, 1, kao); g.beginPath(); g.moveTo(...q(0, 0)); for (let i = 1; i <= 8; i++) g.lineTo(...q(i, 2.2 + i * 1.15)); for (let i = 8; i >= 1; i--) g.lineTo(...q(i, -2.2 - i * 1.15)); g.closePath(); g.fillStyle = '#54402c'; g.fill();
    const maru = (i, o, a, b, iro) => { const c = q(i, o), h = Math.atan2(-nx[i], ny[i]); g.beginPath(); g.ellipse(c[0], c[1], a, b, h, 0, 7); g.fillStyle = iro; g.fill(); }; maru(15, 17, 19 * kao, 9.5 * kao, '#8e1518'); maru(15, 18.5, 17.5 * kao, 8 * kao, '#e0322f'); maru(14, 21, 8 * kao, 2.2, '#ffb7a6'); maru(12, 1, 4.6, 4.6, '#2a1c18'); maru(12, 2.4, 1.5, 1.5, '#ffffff'); g.globalAlpha = 1;
  }
  function obi() {
    const a = p[MS - 12], b = p[MS + 12], c = p[MS]; g.save(); g.translate((a[0] + b[0] + c[0] * 4) / 6, (a[1] + b[1] + c[1] * 4) / 6); g.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); const s = g.createLinearGradient(0, -31, 0, 31); [[0, '#a8741a'], [0.22, '#f6d67c'], [0.4, '#fff3c4'], [0.62, '#dba63a'], [1, '#8f5f12']].forEach((e) => s.addColorStop(...e));
    g.fillStyle = 'rgba(48,20,40,.34)'; g.beginPath(); g.roundRect(-15, -26, 38, 64, 9); g.fill(); g.fillStyle = s; g.beginPath(); g.roundRect(-20, -32, 40, 64, 9); g.fill(); g.fillStyle = 'rgba(120,74,10,.55)'; for (const x of [-7.6, 5.6]) g.fillRect(x, -31, 2, 62); g.fillStyle = 'rgba(255,250,220,.75)'; g.fillRect(-19, -26, 1.8, 52); g.restore();
  }

  function okiru() { saigo = performance.now(); if (!raf && !env.reduced) { prev = saigo; raf = requestAnimationFrame(tick); } }
  function musubu() { if (mode !== 'cho') return; mode = 'musubu'; A = magari(p); A.nh = A.h.slice(); for (let n = 0; n < 90; n++) { const q = A.nh; A.nh = q.map((v, i) => (i < 2 || i > M - 2 ? (i === 1 ? (v * 3 + q[2]) / 4 : i === M - 1 ? (v * 3 + q[M - 2]) / 4 : v) : (q[i - 1] + v * 2 + q[i + 1]) / 4)); } T = 0; wn = 0; okiru(); env.play('fuwa'); }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (now - prev < 30) return;
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now; t += dt;
    if (mode === 'cho') { if (!moto) { hiki = Math.max(0, hiki - dt * 900); F = [mix(F[0], F0[0], dt * 9), mix(F[1], F0[1], dt * 9)]; } p = cho(hiki, [F[0] + Math.sin(t * 2.1) * 3, F[1] + Math.sin(t * 1.7) * 4]); }
    if (mode === 'musubu') {
      T += dt / (T < 1 ? 1.35 : 2.7); const u2 = T - 1; uki = ss(0, 0.5, T) - ss(1.7, 2, T);
      if (T < 1) { const w = 0.8, e = ss(0, 1, T) * 0.6 + T * 0.4; p = mazeru(A, MIZU, (u) => ss(0, 1, (e * (1 + w) - (1 - u)) / w), T); } else {
        const w = 0.6, e = clamp(u2 * 0.75 + ss(0, 1, u2) * 0.25, 0, 1); p = mazeru(MIZU, C, (u) => ss(0, 1, (e * (1 + w) - u) / w), u2); kao = ss(0.3, 0.6, u2);
        while (wn < 5 && e * (1 + w) - w * 0.8 > [0.4, 0.58, 0.72, 0.84, 0.95][wn]) { env.play('ito', 0.9 + wn * 0.14); wn++; }
      }
      if (T >= 2) { mode = 'tsuru'; kao = 1; uki = 0; fase = 0; chikara = 0.5; env.go(); }
    } else if (mode === 'tsuru') {
      chikara = Math.max(0.1, chikara - dt * 0.42); fase += dt * (2 + chikara * 8); const iki = ato ? 1 : 1 - ss(22, 26, (now - saigo) / 1000); f = (0.5 - 0.5 * Math.cos(fase)) * chikara * iki; uki = chikara * 0.5 * iki; p = tsuru(f, -uki * 26);
      if (ato && now > ato) { ato = 0; env.go(); }
      if (!iki) { cancelAnimationFrame(raf); raf = 0; }
    }
    draw();
  }
  function habataku() { okiru(); if (ato || mode !== 'tsuru') return; ato = performance.now() + 1500; chikara = 1.15; env.play('fuwa', 1.2); if (env.tsubu) env.tsubu.emit({ fx: 'kira', x: 54, y: 46, w: 56, h: 36, n: 12 }); }
  draw(); okiru();
  return {
    ready() { nade = 0; moto = null; okiru(); },
    down(step, x, y) { okiru(); moto = [x * 10.8, y * 10.8]; if (mode === 'cho') env.play('ito', 0.9); },
    move(step, x, y) {
      okiru(); const px = x * 10.8, py = y * 10.8; if (!moto) moto = [px, py];
      if (step === 0 && mode === 'cho') { F = [clamp(F0[0] + px - moto[0], 420, 1040), clamp(F0[1] + py - moto[1], 690, 1050)]; hiki = Math.max(hiki, clamp((Math.hypot(F[0] - CHO[0], F[1] - CHO[1]) - 306) * 2.6, 0, 640)); if (hiki > 600) musubu(); }
      if (step === 1 && mode === 'tsuru' && !ato) { const l = Math.hypot(px - moto[0], py - moto[1]); moto = [px, py]; nade += l; fase += l / 46; chikara = Math.min(1.1, Math.max(0.6, chikara) + l / 220); if (nade > 900) habataku(); }
    },
    up(step, x, y, was) { moto = null; if (was) { if (step === 0) musubu(); else habataku(); } return was; },
    auto(step) { moto = null; if (step === 0) musubu(); else habataku(); },
    finish() { mode = 'tsuru'; kao = 1; uki = f = 0; ato = 0; p = tsuru(0); cancelAnimationFrame(raf); raf = 0; draw(); },
  };
}
