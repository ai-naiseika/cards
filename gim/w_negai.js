const K = 0.6, S = 648, TAU = 6.2832, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;

export function create(env) {
  const d = env.d, N = d.hito.length, box = document.createElement('div'), view = document.createElement('canvas'), g = view.getContext('2d'); view.width = view.height = S; view.className = 'nuri'; box.className = 'layer full'; box.appendChild(view); env.stage.insertBefore(box, env.layers[d.mae]);
  const oku = (n, x, y, s, o, r = 0) => { const b = env.boxes[n], e = env.layers[n].style; e.translate = ((x / 10.8 - b[0]) / b[2] * 100).toFixed(2) + '% ' + ((y / 10.8 - b[1]) / b[3] * 100).toFixed(2) + '%'; e.scale = s.toFixed(3); e.rotate = r.toFixed(2) + 'deg'; if (o != null) { e.opacity = '1'; env.layers[n].firstElementChild.style.opacity = o.toFixed(3); } };
  const AX = 150, AY = 300;
  const P = d.hito.map((n, i) => ({ n, nega: d.nega[i], a: i ? 0 : 1, to: i ? 0 : 1, x: d.mune[i][0], y: d.mune[i][1], tx: d.mune[i][0], ty: d.mune[i][1], h: 0, owari: false, hikaru: i ? 0 : 1 }));
  let ima = 0, raf = 0, last = 0, motsu = null, owari = -1, oto = 0, suzuT = 0, tsubu = [], t0 = performance.now(), tojiru = false, furi = 0, furiTo = 0, muki = 0, kazu = 0, fx0 = 0; const me = (i) => env.layers[d.nega[i]];
  for (let i = 0; i < N; i++) { me(i).firstElementChild.style.opacity = '0'; me(i).style.opacity = '1'; }

  const takasa = (i, x, y) => { const [mx, my] = d.mune[i], [ax, ay] = d.atsumaru[i]; return clamp((my - y) / (my - ay), 0, 1); };
  function tick(now) {
    raf = 0; if (tojiru) return; if (now - last < (owari >= N && !tsubu.length && now - suzuT > 3000 ? 62 : 31)) { run(); return; }
    const dt = Math.min(0.05, (now - last) / 1000), T = (now - t0) / 1000; last = now; g.clearRect(0, 0, S, S);
    P.forEach((p, i) => {
      p.a += clamp(p.to - p.a, -dt * 1.05, dt * 1.05); const u = ss(p.a), [bx, by, bs] = d.matsu[i], [tx, ty] = d.tatsu[i], s = i ? mix(bs, 1, u) : 1, x = i ? mix(bx, tx, u) : tx, y = i ? mix(by, ty, u) : ty, aruku = p.a > 0 && p.a < 1 ? Math.abs(Math.sin(p.a * 15)) * 7 * s : 0, rei = p.owari ? 0 : Math.sin(T * 1.5 + i) * 1.4;
      oku(p.n, x - AX, y - AY - aruku + rei, s, null, p.a > 0 && p.a < 1 ? Math.sin(p.a * 15) * 1.6 : 0);
      if (p.a < 1) { oku(p.nega, p.x - 120, p.y - 120, 0.01, 0); return; }
      p.hikaru = Math.min(1, p.hikaru + dt * 1.8); const q = 1 - Math.exp(-dt * (motsu === p ? 16 : 5.2)); p.x += (p.tx - p.x) * q; p.y += (p.ty - p.y) * q; p.h += (takasa(i, p.x, p.y) - p.h) * (1 - Math.exp(-dt * 8));
      const h = p.h, yure = Math.sin(T * 1.3 + i * 2) * 5 * h; oku(p.nega, p.x - 120, p.y - 120 + yure, mix(0.13, 1, Math.pow(h, 0.8)) * (1 + 0.02 * Math.sin(T * 2 + i)), ss((h - 0.05) / 0.45), (1 - h) * -10);
      akari(p.x, p.y + yure, h, T, p.hikaru, i);
      if (!p.owari && motsu === p && h > 0.04 && tsubu.length < 60) tsubu.push({ x: p.x + (Math.random() - 0.5) * 40, y: p.y + 20, r: 4 + Math.random() * 12 * (0.5 + h), t: now, i });
      if (p.owari && !p.tsuita && h > 0.93) { p.tsuita = true; suzuT = now; env.play('suzu', 1.1 + i * 0.12); owari = i; ima = i + 1; env.go(); }
    });
    tsubu = tsubu.filter((t) => now - t.t < 1500); g.globalCompositeOperation = 'lighter'; for (const t of tsubu) { const u = (now - t.t) / 1500; g.globalAlpha = 0.34 * (1 - u); g.fillStyle = IRO[t.i]; g.beginPath(); g.arc(t.x * K, (t.y + u * 14) * K, t.r * (0.5 + u) * K, 0, TAU); g.fill(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const q = (now - suzuT) / 1500; furi += (furiTo - furi) * (1 - Math.exp(-dt * 11)); env.layers[d.suzu].style.rotate = ((suzuT && q < 1 ? Math.sin(q * 22) * 2.2 * (1 - q) : 0) + furi).toFixed(2) + 'deg';
    run();
  }
  const IRO = ['#ffd468', '#c8ea8a', '#ffae74'], KASA = ['255,186,58', '168,222,84', '255,136,70'];
  function akari(x, y, h, T, a, i) {
    const X = x * K, Y = y * K, u = ss((h - 0.12) / 0.5), maru = (r, st) => { const q = g.createRadialGradient(X, Y, 0, X, Y, r); for (const [t, c, o] of st) q.addColorStop(t, 'rgba(' + c + ',' + (o * a).toFixed(3) + ')'); g.fillStyle = q; g.fillRect(X - r, Y - r, r * 2, r * 2); }, f = 1 + 0.07 * Math.sin(T * 3.1);
    maru(mix(70, 205, h) * f * K, [[0, KASA[i], mix(0.5, 0.08, u)], [0.5, KASA[i], mix(0.26, 0.5, u)], [1, KASA[i], 0]]);
    if (u < 1) maru(mix(34, 60, h) * f * K, [[0, '255,252,232', 1 - u], [0.4, '255,236,160', 0.9 * (1 - u)], [1, '255,206,96', 0]]);
  }
  function run() { if (!raf) raf = requestAnimationFrame(tick); }
  const noboru = (i) => { const p = P[i]; if (!p || p.owari) return; motsu = null; p.owari = true; p.a = Math.max(p.a, 0.75); p.to = 1; [p.tx, p.ty] = d.atsumaru[i]; env.play('nijimi', 1); run(); };
  if (!env.reduced) run();
  return {
    ready(step) { if (P[step]) { P[step].to = 1; run(); } },
    down(step, x, y) { if (step === N) { motsu = 'suzu'; fx0 = x; muki = kazu = 0; return; } const p = P[step]; if (!p || p.owari) return; p.to = 1; motsu = p; oto = performance.now(); },
    move(step, x, y) {
      if (motsu === 'suzu') { const t = clamp((fx0 - x) * 0.42, -8, 8), m = Math.sign(t - furiTo); if (Math.abs(t - furiTo) > 0.25 && m !== muki) { muki = m; kazu++; env.play('suzu', 0.8 + kazu * 0.06); } furiTo = t; if (kazu > 3 && owari < N) { owari = N; setTimeout(() => { furiTo = 0; env.go(); }, 200); } return; }
      if (!motsu || motsu.owari) return; const p = motsu; p.tx = clamp(x * 10.8, 90, 800); p.ty = clamp(y * 10.8 - 30, 120, d.mune[step][1]); const n = performance.now(); if (n - oto > 360) { oto = n; env.play('mizu', 0.8 + takasa(step, p.tx, p.ty) * 0.6); } if (takasa(step, p.tx, p.ty) > 0.9) noboru(step); run(); },
    up(step, x, y, was) {
      if (step === N) { motsu = null; furiTo = 0; if (!was) return false; if (owari < N && kazu) { owari = N; env.go(); } return owari >= N; }
      const p = P[step]; motsu = null; if (!p || !was) return false; if (p.owari) return true;
      if (takasa(step, p.tx, p.ty) > 0.3) noboru(step); else { [p.tx, p.ty] = d.mune[step]; p.kai = (p.kai || 0) + 1; if (p.kai > 1) noboru(step); }
      return true;
    },
    auto(step) { if (P[step]) noboru(step); else if (owari < N) { owari = N; env.go(); } },
    finish() { tojiru = true; cancelAnimationFrame(raf); P.forEach((p, i) => { oku(p.n, d.tatsu[i][0] - AX, d.tatsu[i][1] - AY, 1, null); oku(p.nega, d.atsumaru[i][0] - 120, d.atsumaru[i][1] - 120, 1, 1); }); },
  };
}
