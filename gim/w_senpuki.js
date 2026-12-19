const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), so = (u) => 1 - Math.pow(1 - u, 3), K = 0.8, HAYA = [0, 0.55, 1.5, 3.1], NS = 72;

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), box = document.createElement('div'), g = c.getContext('2d');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers.moji);
  const BU = env.layers.bu.querySelector('img') || env.layers.bu;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const iro = Array.from({ length: NS }, (_, i) => ({ t: rnd(), v: 300 + rnd() * 320, a: rnd() * 1.5 - 1.15, w: 26 + rnd() * 34, p: rnd() * 7, q: 3 + rnd() * 6, c: i % d.kami.length }));
  let dan = 0, ka = d.kaku[0], mawari = 0, haya = 0, ok = false, raf = 0, last = 0, T = 0, drag = null, busy = false, U = [0, 0, 0, 0], agaru = [0, 0, 0, 0], mai = 0, kesu = 0, suberu = 0, suberuT = 0, owari = false;

  const e = (n, w, h) => { const a = d.at[n]; g.drawImage(BU, a[0], a[1], a[2], a[3], -w / 2, -h / 2, w, h); };
  function ita(x, y, s, yaw, pitch, roll) { const C = Math.cos, N = Math.sin, a = C(yaw) * C(roll) + N(yaw) * N(pitch) * N(roll), b = C(pitch) * N(roll), p = -C(yaw) * N(roll) + N(yaw) * N(pitch) * C(roll), q = C(pitch) * C(roll); g.setTransform(K * s * a, K * s * b, K * s * p, K * s * q, K * x, K * y); return C(yaw) * C(pitch) > 0; }
  function obi(x, y, n, ph, col, tsuyo) { g.setTransform(K, 0, 0, K, 0, 0); g.strokeStyle = col; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y); for (let i = 1; i <= n; i++) g.lineTo(x + i * 9 * tsuyo + Math.sin(T * 9 + ph - i * 0.9) * 5, y + i * 12 * (1 - tsuyo * 0.45) + Math.cos(T * 8 + ph - i * 0.8) * 4 * tsuyo); g.stroke(); }
  function takoNo(i) {
    const u = U[i], [X, Y, R] = d.tako[i], [x0, y0] = d.neru, v = so(clamp(u, 0, 1)), kaze = haya * 0.5, tt = T * (2.2 + i * 0.3) + i * 1.7, ura = i === 3 && !mai ? 1 : 1 - io(clamp(u * 1.6 - 0.6, 0, 1)) * (mai ? 1 : 0);
    return { x: lerp(x0 + i * 5, X, v) + Math.sin(v * Math.PI) * 70 + Math.sin(tt) * 9 * v * kaze * (1 - kesu), y: lerp(y0 - i * 9, Y, v) - Math.sin(v * Math.PI) * 60 + Math.cos(tt * 1.3) * 8 * v * kaze * (1 - kesu), yaw: ura * Math.PI * (i === 3 ? 1 : 3), pitch: lerp(1.28 - (dan ? Math.abs(Math.sin(T * 7 + i)) * 0.16 * (i + 1) * 0.5 : 0), 0, v) + Math.sin(tt * 1.7) * 0.10 * v * (1 - kesu), roll: lerp(0.12 * (i - 1.5), R, v) + Math.sin(tt * 1.1) * 0.06 * v * (1 - kesu), u: v };
  }
  function draw(now) {
    raf = 0; if (!ok) return; if (document.hidden) { last = 0; req(); return; } if (now - last < 30) { req(); return; }
    const dt = last ? Math.min(0.06, (now - last) / 1000) : 0.03; last = now; T += dt; haya += (HAYA[dan] - haya) * Math.min(1, dt * 1.6); mawari += haya * dt;
    for (let i = 0; i < 4; i++) if (agaru[i]) { if (agaru[i] > 1) agaru[i] = Math.max(1, agaru[i] - dt); else U[i] = Math.min(1, U[i] + dt * (i === 3 && !mai ? 0.62 : 0.72)); }
    if (mai) mai += dt; if (suberuT) suberu = Math.min(1, suberu + dt * 1.1);
    g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); g.imageSmoothingQuality = 'high';
    const h = d.hub, w = d.P.hane[2], fast = clamp((haya - 0.9) / 1.1, 0, 1); g.setTransform(K * h[2], K * h[3], K * h[4], K * h[5], K * h[0], K * h[1]);
    if (fast < 1) { g.save(); g.globalAlpha = 1 - fast; g.rotate(mawari * Math.PI * 2); e('hane', w, w); g.restore(); } if (fast > 0) { g.save(); g.globalAlpha = fast; e('hayai', w, w); g.globalAlpha = fast * 0.20; g.rotate(mawari * 1.9); e('hane', w, w); g.restore(); }
    const A = d.P.ami; g.setTransform(K, 0, 0, K, K * (A[0] + A[2] / 2), K * (A[1] + A[3] / 2)); e('ami', A[2], A[3]); g.setTransform(K, 0, 0, K, K * d.tm[0], K * d.tm[1]); g.rotate(ka); e('tsumami', d.P.tsumami[2], d.P.tsumami[3]);
    if (mai) shikishi(0);
    if (kesu < 1) renDako(); if (mai) shikishi(1); if (suberu) fuda();
    if (mai && kesu < 1 && owari) kesu = Math.min(1, kesu + dt * 3);
    req();
  }
  function renDako() {
    g.globalAlpha = 1 - kesu; const Q = [0, 1, 2, 3].map(takoNo), P = [d.ito]; for (let i = 0; i < 4; i++) if (Q[i].u > 0.02) { const o = Q[3], f = (i + 1) / 4, k = clamp(Q[i].u * 2.5, 0, 1); P.push([lerp(lerp(d.ito[0], o.x, f), Q[i].x, k), lerp(lerp(d.ito[1], o.y, f) + Math.sin(f * Math.PI) * 30, Q[i].y, k)]); }
    if (P.length > 1) { g.setTransform(K, 0, 0, K, 0, 0); g.strokeStyle = '#8e2416'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...P[0]); for (let i = 1; i < P.length - 1; i++) g.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); g.lineTo(...P[P.length - 1]); g.stroke(); }
    for (let i = 0; i < 4; i++) { const q = Q[i], [W, H] = [d.P.ura[2], d.P.ura[3]], hara = 54; if (q.u > 0.05 || dan) for (const s of [-1, 1]) obi(q.x + s * hara * Math.cos(q.yaw), q.y + hara * Math.cos(q.pitch) + s * hara * q.roll, q.u > 0.05 ? 7 : 3, i * 2 + s, d.tako[i][3], clamp(haya * 0.4, 0.1, 0.8)); const omo = ita(q.x, q.y, 1, q.yaw, q.pitch, q.roll); e(omo && (q.u > 0.02 || mai) ? 'omote' + i : 'ura', W, H); }
    g.globalAlpha = 1;
  }
  function shikishi(mae) {
    for (let i = mae; i < NS; i += 2) { const p = iro[i], t = mai - p.t * 4.2; if (t < 0 || t > 3) continue; const x = d.hub[0] + 60 + p.v * t, y = d.hub[1] + Math.sin(p.a) * p.v * t * 0.8 + Math.sin(t * 3 + p.p) * 40, f = Math.cos(t * p.q + p.p), [A, B] = d.kami[p.c]; g.setTransform(K, 0, 0, K, K * x, K * y); g.rotate(p.p + t * 1.3); g.scale(1, Math.abs(f) * 0.92 + 0.08); g.fillStyle = f > 0 ? A : B; g.fillRect(-p.w / 2, -p.w / 2, p.w, p.w * 0.8); }
  }
  function fuda() {
    const v = io(suberu), P = [d.ito].concat(d.tako), x = Math.min(3, v / 0.55 * 3), i = Math.min(3, Math.floor(4 - x)), f = 4 - x - i, a = P[i], b = P[Math.min(4, i + 1)], w = clamp((v - 0.55) / 0.45, 0, 1), s = d.P.fuda[3] * 0.42;
    g.setTransform(K, 0, 0, K, K * lerp(lerp(a[0], b[0], f), d.oku[0], so(w)), K * (lerp(lerp(a[1], b[1], f) + s, d.oku[1], io(w)) - Math.sin(w * Math.PI) * 30)); g.rotate(Math.sin(v * 12) * 0.3 * (1 - w) - 0.07 * w); e('fuda', d.P.fuda[2], d.P.fuda[3]);
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function tsugi(step) {
    busy = true; dan = step + 1; const k0 = ka, t0 = performance.now(); env.play('kachi', 0.9 + dan * 0.12); const k = (now) => { const u = clamp((now - t0) / 140, 0, 1); ka = lerp(k0, d.kaku[dan], u); if (u < 1) requestAnimationFrame(k); }; requestAnimationFrame(k); env.play('kaze', 0.7 + dan * 0.2);
    if (step === 0) setTimeout(() => { busy = false; env.go(); }, 900);
    if (step === 1) { setTimeout(() => { agaru[3] = 1; env.play('paper'); }, 500); setTimeout(() => { busy = false; env.go(); }, 2300); }
    if (step === 2) { mai = 0.001; U[3] = Math.min(U[3], 0.9); setTimeout(() => { agaru = [1.5, 1.28, 1.06, 1]; env.play('kaze', 1.2); for (let i = 0; i < 3; i++) setTimeout(() => env.play('paper', 1.1 + i * 0.1), 200 + i * 230); }, 500); setTimeout(() => { owari = true; busy = false; env.go(); }, 3000); }
  }
  const tsuru = () => { busy = true; env.play('paper', 1.2); suberuT = 1; setTimeout(() => { dan = 1; env.go(); }, 1150); };
  const muki = (x, y) => Math.atan2(x * 10.8 - d.tm[0], d.tm[1] - y * 10.8);
  BU.decode().catch(() => {}).then(() => { ok = true; req(); });
  return {
    ready() {},
    down(step, x, y) { if (!busy) drag = step < 3 ? [muki(x, y), 0] : [y, 0]; },
    move(step, x, y) {
      if (!drag || busy) return; if (step === 3) { drag[1] = clamp((y - drag[0]) / 9, 0, 1); if (drag[1] >= 1) { drag = null; tsuru(); } return; }
      const m = muki(x, y); let v = m - drag[0]; v -= Math.round(v / Math.PI / 2) * Math.PI * 2; drag[0] = m; ka = clamp(ka + v, d.kaku[0], d.kaku[step + 1]); if (ka > lerp(d.kaku[step], d.kaku[step + 1], 0.8)) { drag = null; tsugi(step); }
    },
    up(step, x, y, was) { if (busy) { drag = null; return true; } if (!drag || !was) return false; drag = null; if (step < 3) ka = d.kaku[step]; return true; },
    auto(step) { drag = null; if (busy) return; if (step < 3) tsugi(step); else tsuru(); },
    finish() { dan = 1; haya = HAYA[1]; ka = d.kaku[3]; U = [1, 1, 1, 1]; mai = 99; owari = true; kesu = 1; suberu = suberuT = 1; busy = true; if (env.reduced) { last = 0; cancelAnimationFrame(raf); raf = 0; draw(performance.now()); cancelAnimationFrame(raf); raf = 0; } else req(); },
  };
}
