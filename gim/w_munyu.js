const K = 0.8, TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, nameraka = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae], img = (n) => env.layers[n].querySelector('img'), B = img('bu'), UE = img('bg'), MA = img('bgm'), NA = img('bgn');
  c.width = c.height = Math.round(1080 * K); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const owari = [false, false, false, false], KA = d.kaku * Math.PI / 180, MUKI = [1, -1];
  let ok = false, last = 0, t = 0, dan = 0, at = null, F = null, au = false, oto = 0, n = 0, nT = 0, a0 = -0.2, mawari = 0, q = 0, qT = 0, michi = 0, nose = 0, yure = 0, vy = 0, oshi = 0, dd = 0, puff = [], kakeru = 0, pos = null, tobu = 0;
  const zoom = () => { const e = nameraka((q - 0.1) / 0.9); return [mix(1, d.yoru[0], e), d.yoru[1] * e, d.yoru[2] * e]; }, modosu = (x, y) => { const [z, a, b] = zoom(); return [(x * 10.8 - a) / z, (y * 10.8 - b) / z]; };
  const part = (k, x, y, w, h, s0, s1) => { const a = d.at[k], z = B.naturalWidth / d.W, u = s0 || 0, v = s1 === undefined ? 1 : s1; g.drawImage(B, a[0] * z, (a[1] + a[3] * u) * z, a[2] * z, a[3] * (v - u) * z, x, y, w, h); };
  const kaku = (v) => Math.PI / 2 - (Math.PI / 2 - KA) * nameraka(v / 0.62), yuka = (o, v) => [540 + o[0], 540 + o[1] * Math.sin(kaku(v))];
  const sunpo = (o, v) => { const f = Math.pow(v, 1.25), R = o[2] * (1 - 0.12 * f), h = 5.5 + f * o[3] * 0.56, k = kaku(v), y0 = 6 + f * o[3] * 0.43, e = Math.hypot(R * Math.sin(k), h * Math.cos(k)), u = y0 * Math.cos(k); return { R, ue: e + u, sita: e - u, taka: (y0 + h) * Math.cos(k) }; };
  const q2 = () => clamp(q * 1.2 - 0.2, 0, 1), tsubu = () => clamp(oshi + yure, -0.22, 0.5);

  function mochi(o, na, KO, v, x, y, pu) {
    let i = 0; while (i < KO.length - 2 && v > KO[i + 1]) i++; const u = clamp((v - KO[i]) / (KO[i + 1] - KO[i]), 0, 1), S = sunpo(o, v), V = o[4], H = S.ue + S.sita;
    const e = (k, a) => { const s = sunpo(o, KO[k]), kx = S.R / s.R, ky = H / (s.ue + s.sita) * (1 - 0.62 * pu), h = V * ky, top = y + S.sita - (V * 0.52 + s.sita) * ky, w = V * kx, N = Math.abs(pu) > 0.01 ? 16 : 1; g.globalAlpha = a; for (let j = 0; j < N; j++) { const p = (j + 0.5) / N, W = N > 1 ? w * (1 + pu * 0.62 * Math.sin(Math.PI * Math.pow(p, 1.5))) : w; part(na + (k + 1), x - W / 2, top + h * j / N, W, h / N + (N > 1 ? 0.8 : 0), j / N, (j + 1) / N); } g.globalAlpha = 1; };
    e(i, 1); if (u > 0.01) e(i + 1, u); return S.taka * (1 - 0.62 * pu);
  }
  const kage = (x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(rx, ry); const G = g.createRadialGradient(0, 0, 0.5, 0, 0, 1); G.addColorStop(0, 'rgba(12,34,24,' + a + ')'); G.addColorStop(1, 'rgba(12,34,24,0)'); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };
  function nuu(o, na, s, muki, s0) {
    const [x, y] = yuka(o, 0), V = o[4], X = x - V / 2, Y = y - V * 0.52, a = s0 + muki * n * TAU; kage(x + 9, y + 10, o[2] + 12, o[2] + 10, 0.4); part(na + '0', X, Y, V, V);
    if (n > 0) { g.save(); g.beginPath(); g.moveTo(x, y); g.arc(x, y, V, s0, a, muki < 0); g.closePath(); if (n >= 1) { g.beginPath(); g.rect(X, Y, V, V); } g.clip(); part(na + '1', X, Y, V, V); g.restore(); }
    if (n >= 1 && tobu >= 1) return; const iki = Math.sin(n * s * Math.PI), r = o[2] + 10 + iki * 24, P = [x + Math.cos(a) * r, y + Math.sin(a) * r], L = [x + Math.cos(a - muki * 0.06) * (o[2] - 8), y + Math.sin(a - muki * 0.06) * (o[2] - 8)], k = nameraka(tobu), w = a + muki * (Math.PI / 2 - 0.5) + Math.PI, T = [P[0] + k * 120, P[1] - k * 260], E = [T[0] + Math.cos(w) * 106, T[1] + Math.sin(w) * 106];
    g.globalAlpha = 1 - k; if (n > 0 && n < 1) { const M = [(L[0] + E[0]) / 2 + Math.cos(a) * 54, (L[1] + E[1]) / 2 + Math.sin(a) * 54 + 10]; g.lineCap = 'round'; for (const [dx, dy, C, W] of [[4, 6, 'rgba(10,30,20,.3)', 6], [0, 0, '#b43c32', 6], [-1, -1.4, 'rgba(255,190,170,.5)', 1.6]]) { g.strokeStyle = C; g.lineWidth = W; g.beginPath(); g.moveTo(L[0] + dx, L[1] + dy); g.quadraticCurveTo(M[0] + dx, M[1] + dy, E[0] + dx, E[1] + dy); g.stroke(); } }
    g.save(); g.translate(T[0], T[1]); g.rotate(w); part('hari', -4, -7, 130, 16); g.restore(); g.globalAlpha = 1;
  }
  function egaku() {
    if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); const A = kaku(q), k = Math.sin(A), s2 = q2(), [z, ox, oy] = zoom(), D = A * 180 / Math.PI; g.setTransform(K * z, 0, 0, K * z, K * ox, K * oy);
    if (q > 0) for (const [im, e, ue, a] of [[NA, d.kaku, 610, 1], [MA, d.naka, 610, nameraka((D - 37) / 13)], [UE, 90, 540, nameraka((D - 71) / 14)]]) if (a > 0) { const r = k / Math.sin(e * Math.PI / 180); g.globalAlpha = a; g.drawImage(im, 0, 540 - ue * r, 1080, 1080 * r); g.globalAlpha = 1; }
    if (q < 1) { const [x, y] = yuka(d.wata, q), v = Math.pow(1 - q, 0.6); kage(x + 16 * v, y + 12 * v, 128 * v, 96 * v * k, 0.5); part('yama', x - 130 * v, y - 130 * v, 260 * v, 210 * v); }
    if (q <= 0) { nuu(d.s, 's', d.ns, MUKI[1], Math.PI - a0); nuu(d.b, 'b', d.nb, MUKI[0], a0); } else {
      const [x, y] = yuka(d.b, q), Z = yuka(d.s, q), pu = tsubu(), S = sunpo(d.b, q), s = sunpo(d.s, s2), N = nameraka(nose), up = S.taka * (1 - 0.62 * pu) - 8;
      const P = pos && N < 1 ? pos : [mix(Z[0], x + 6, N), mix(Z[1], y - up, N) - Math.sin(N * Math.PI) * 130], uku = clamp((Z[1] - P[1]) / 200, 0, 1);
      if (N < 1) kage(P[0] + 26 + uku * 50, Z[1] + (pos ? uku * 20 : 0) + 8, s.R * 1.12, s.R * k * 1.05, 0.42 * (1 - uku * 0.6) * (1 - N));
      if (N < 0.02 && !pos) mochi(d.s, 's', d.komas, s2, P[0], P[1], yure * 0.6);
      kage(x + 34 * q + 8, y + 10, S.R * (1.14 + pu * 0.3), S.R * k * 1.12, 0.5); mochi(d.b, 'b', d.koma, q, x, y, pu * (N > 0.9 ? 1 : 0.6));
      if (N >= 0.02 || pos) { if (N > 0.5) kage(x + 18, y - up + 6, s.R * 1.06, s.R * k * 1.1, 0.34 * N); const h = mochi(d.s, 's', d.komas, s2, P[0], P[1], N > 0.9 ? pu * 0.9 : 0); if (dd > 0) { const f = dd < 0.5 ? (1 - dd * dd * 4) * 420 : Math.abs(Math.sin((dd - 0.5) * TAU)) * 26 * (1 - dd), Y = P[1] - h + 22 - f; if (f < 60) kage(P[0] + 10, P[1] - h + 18, 62, 24, 0.3); part('daidai', P[0] - 92, Y - 148, 196, 196); } }
    }
    for (const p of puff) { const u = nameraka(p.u), w = 170 * (1 - u * 0.3) * p.s; g.save(); g.globalAlpha = u > 0.7 ? (1 - u) / 0.3 : 1; g.translate(mix(p.x, p.X, u), mix(p.y, p.Y, u) - Math.sin(u * Math.PI) * 90); g.rotate(p.r + u * 2); part('wata', -w / 2, -w * 0.45, w, w * 0.89); g.restore(); }
    if (dan === 1 && at && F && !owari[1]) part('wata', F[0] - 84, F[1] - 96, 168, 150);
  }

  function wata(x, y) { const [X, Y] = yuka(d.b, q); puff.push({ x, y, X, Y: Y - 60, u: 0, s: 0.7 + (puff.length % 3) * 0.18, r: puff.length * 1.7 }); if (puff.length > 9) puff.shift(); }
  function susumu() {
    if (dan === 0 && !owari[0] && n >= 1) { owari[0] = true; au = false; env.go(); }
    if (dan === 1 && !owari[1] && q >= 1) { owari[1] = true; au = false; at = F = null; vy = 2.6; env.go(); }
  }
  function noseru() { if (owari[2]) return; owari[2] = true; kakeru = 0.001; at = F = null; if (env.reduced) { nose = 1; pos = null; dd = 1; env.go(); egaku(); } }
  function pon() { if (owari[3]) return; owari[3] = true; at = F = null; vy = -5.5; yure += oshi; oshi = 0; env.go(); if (env.reduced) { yure = 0; egaku(); } }
  function step(dt) {
    t += dt; if (au && dan === 0) nT = Math.min(1, nT + dt * 0.55); if (au && dan === 1) { qT = Math.min(1, qT + dt * 0.5); michi += dt * 900; const [x, y] = yuka(d.wata, q); while (michi > 190) { michi -= 190; wata(x, y - 40); } }
    const b = n; n = Math.min(nT, n + dt * 1.1); oto += (n - b) * d.nb / 2; if (oto > 1) { oto -= 1; env.play('ito', 0.95 + n * 0.4); } if (n >= 1) tobu = Math.min(1, tobu + dt * 2.2);
    const a = q; q = Math.min(qT, q + dt * 0.8); if (Math.floor(q * 6) > Math.floor(a * 6)) { vy = 1.6; env.play('poyon', 0.8 + q * 0.5); }
    if (kakeru > 0 && nose < 1) { kakeru += dt; if (pos) { const [x, y] = yuka(d.b, 1), Y = y - sunpo(d.b, 1).taka + 8, k = Math.min(1, dt * 12); pos[0] += (x + 6 - pos[0]) * k; pos[1] += (Y - pos[1]) * k; if (Math.hypot(pos[0] - x - 6, pos[1] - Y) < 5) { pos = null; nose = 1; } } else nose = Math.min(1, nose + dt * 1.3); if (nose >= 1) { pos = null; vy = 4.4; env.play('poyon', 0.8); dd = 0.001; env.go(); } }
    if (dd > 0 && dd < 1) { const e = dd; dd = Math.min(1, dd + dt * 1.25); if (e < 0.5 && dd >= 0.5) { vy += 2.4; env.play('pon', 1.1); } }
    const T = dan === 3 && at && F && !owari[3] ? clamp((F[1] - at[1]) / 300, -0.1, 0.5) : 0; oshi += (T - oshi) * Math.min(1, dt * 20); vy += (-yure * 300 - vy * 6.5) * dt; yure += vy * dt; for (const p of puff) p.u += dt * 1.9; puff = puff.filter((p) => p.u < 1); susumu();
  }
  const ugoku = () => at || au || n < nT || q < qT || puff.length || (kakeru > 0 && dd < 1) || Math.abs(yure) + Math.abs(vy) > 0.004 || (n >= 1 && tobu < 1);
  function tick(u) { requestAnimationFrame(tick); if (document.hidden || u - last < 31) return; let dt = Math.min(0.12, (u - last) / 1000); last = u; if (!ugoku()) return; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } egaku(); }
  const sugu = () => { if (!env.reduced || !ok) return; n = nT; q = qT; if (n >= 1) tobu = 1; susumu(); egaku(); };
  Promise.all([B, UE, MA, NA].map((i) => i.decode().catch(() => {}))).then(() => { ok = true; egaku(); if (!env.reduced) { last = performance.now(); requestAnimationFrame(tick); } });

  const kakudo = (p) => { const [x, y] = yuka(d.b, 0); return Math.atan2(p[1] - y, p[0] - x); };
  return {
    ready(i) { dan = i; if (i === 3) egaku(); },
    down(i, x, y) { at = modosu(x, y); F = null; if (i === 0 && n === 0) a0 = kakudo(at); if (i === 2 && !owari[2]) pos = null; },
    move(i, x, y) {
      if (!at || owari[i]) return; [x, y] = modosu(x, y); const p = F || at, l = Math.hypot(x - p[0], y - p[1]); F = [x, y];
      if (i === 0) { let a = kakudo(F) - kakudo(p); a -= Math.round(a / TAU) * TAU; if (n === 0 && !mawari && a) { mawari = 1; MUKI[0] = a < 0 ? -1 : 1; MUKI[1] = -MUKI[0]; } nT = Math.min(1, nT + Math.max(Math.abs(a) / TAU, l / 2000)); }
      if (i === 1) { qT = Math.min(1, qT + l / 1900); michi += l; if (michi > 240) { michi = 0; wata(x, y - 20); } }
      if (i === 2) { const Z = yuka(d.s, 1), [X, Y] = yuka(d.b, 1), up = Y - sunpo(d.b, 1).taka + 8; pos = [Z[0] + (x - at[0]) * 1.06, Math.min(Z[1], Z[1] + (y - at[1]) * 1.06 - Math.min(60, l * 2 + 30))]; if (Math.hypot(pos[0] - X, pos[1] - up) < 110) noseru(); }
      if (i === 3 && y - at[1] > 150) pon();
      sugu(); if (env.reduced) egaku();
    },
    up(i, x, y, was) { at = F = null; if (!was) return false; if (i === 2) noseru(); if (i === 3) pon(); sugu(); return true; },
    auto(i) { dan = i; at = F = null; if (owari[i]) return; if (i === 2) noseru(); else if (i === 3) { oshi = env.reduced ? 0 : 0.42; pon(); } else if (env.reduced) { if (i) qT = 1; else nT = 1; sugu(); } else au = true; },
    finish() { owari.fill(true); n = nT = q = qT = nose = dd = tobu = 1; pos = null; puff = []; oshi = yure = vy = 0; egaku(); },
  };
}
