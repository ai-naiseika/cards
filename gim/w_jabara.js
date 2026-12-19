const PI = Math.PI, K = 0.86, W = 380, H = 560, N = 12, F = 3000, HX = 150, SX = 1244;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const MICHI = (x) => x < 430 ? 500 : x > 646 ? 428 : 500 - clamp((x - 412) / 216, 0, 1) * 72;

export function create(env) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'); c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[env.d.mae]);
  const I = ['omote', 'ura', 'buhin'].map((n) => env.layers[n].querySelector('img')), Z = [1, 1, 1];
  let ok = false, raf = 0, last = 0, t = 0, step = 0, done = -1, held = false, lx = 0, ly = 0, matsu = -1, owaru = 0, oto = 0;
  const A = { o: 0, og: 0, ov: 0, b: 0, bg: 0, bv: 0, x: HX, xg: HX, muki: 1, aruku: 0, tomari: 9, hiki: 0, hikiG: 0, hv: 0, yure: 0, yv: 0, so: 0, sv: 0, yuki: -1 }, C = { x: 0, s: 1.5, y: 540, z: 0 };

  const HASHI = () => 1.12 + A.b * 0.2;
  const kaku = (i) => { const n = i >> 1, u = ss(clamp((A.o - n * 0.6) / 1.8, 0, 1)), d = (0.2 + A.so * 0.5 + Math.sin(A.o / 3 * PI) * 0.5) * (1 - 0.72 * ss(A.b * 2 - 0.6)), hashi = i === 0 || i === 5; if (i % 2) return hashi ? mix(0, HASHI(), ss(A.o - 2)) : d * ss(A.o); return i ? mix(PI, -d, u) : mix(PI, -HASHI(), u); };
  function ori() { const P = [[0, 0]]; for (let i = 0; i < 6; i++) { const a = kaku(i), p = P[i]; P.push([p[0] - W * Math.cos(a), p[1] + W * Math.sin(a) + (Math.abs(a) > 1.6 ? 3 : 0)]); } return P; }
  function utsusu(P) {
    const cx = (P[1][0] + P[5][0]) / 2, b = A.b * PI, co = Math.cos(b), si = Math.sin(b);
    return P.map(([x, z]) => { const X = (x - cx) * co - z * si, Zz = (x - cx) * si + z * co; return [X, Zz]; });
  }
  const X = ([x, z]) => 540 + (x * F / (F + z) - C.x) * C.s, T = ([, z]) => H * C.s * F / (F + z);
  function men(i, p, q) {
    const ura = X(q) > X(p), l = ura ? p : q, r = ura ? q : p, a = Math.atan2(r[1] - l[1], r[0] - l[0]); let im = null, sx = 0, sw = W;
    if (i === 0 || i === 5) { if (ura) { im = 2; if (i) { sx = 190; sw = 190; } } } else if (ura) { if (A.b > 0) { im = 1; sx = (i - 1) * W; } } else { im = 0; sx = (i - 1) * W; }
    const xa = X(l), xb = X(r), ha = T(l) / 2, hb = T(r) / 2, kg = clamp(a * 0.42, -0.34, 0.34), kado = () => { g.beginPath(); g.moveTo(xa, C.y - ha); g.lineTo(xb, C.y - hb); g.lineTo(xb, C.y + hb); g.lineTo(xa, C.y + ha); g.closePath(); }, hen = (x) => { kado(); g.fillStyle = x; g.fill(); };
    if (xb - xa < 0.6) return; g.save(); kado(); g.clip();
    for (let k = 0; k < N; k++) {
      const e = [mix(l[0], r[0], k / N), mix(l[1], r[1], k / N)], f = [mix(l[0], r[0], (k + 1) / N), mix(l[1], r[1], (k + 1) / N)], x0 = X(e), x1 = X(f), h = Math.max(T(e), T(f)); if (x1 < -4 || x0 > 1084) continue;
      if (im == null) { g.fillStyle = '#e8d9ad'; g.fillRect(x0, C.y - h / 2, x1 - x0 + 1.8, h); } else { const z = Z[im]; g.drawImage(I[im], (sx + sw * k / N) * z, 0, Math.min(sw / N * (1 + 1.8 / Math.max(1, x1 - x0)), sw - sw * k / N) * z, H * z, x0, C.y - h / 2, x1 - x0 + 1.8, h); }
    }
    g.restore();
    if (kg > 0.01) hen('rgba(52,36,84,' + kg.toFixed(3) + ')'); else if (kg < -0.01) hen('rgba(255,255,255,' + (-kg * 0.4).toFixed(3) + ')');
    g.strokeStyle = 'rgba(70,52,96,.3)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(xb, C.y - hb); g.lineTo(xb, C.y + hb); g.stroke();
  }
  function ten(P, x) { const i = Math.min(3, Math.floor(x / W)), u = x / W - i; return [mix(P[i + 1][0], P[i + 2][0], u), mix(P[i + 1][1], P[i + 2][1], u)]; }
  const yoko = (P, x) => { const p = ten(P, x); return p[0] * F / (F + p[1]); };
  function draw() {
    if (!ok) return; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(K, 0, 0, K, 0, 0);
    const P = utsusu(ori()), m = []; for (let i = 0; i < 6; i++) m.push([i, (P[i][1] + P[i + 1][1]) / 2]);
    const uki = Math.sin(A.b * PI) * 60 + 10, xs = P.map(X), x0 = Math.min(...xs), x1 = Math.max(...xs); g.fillStyle = 'rgba(48,34,82,.13)'; for (const d of [0.5, 0.8, 1.1]) g.fillRect(x0 + uki * d * 0.5, C.y - H * C.s / 2 + uki * d, x1 - x0, H * C.s);
    m.sort((a, b) => b[1] - a[1]); for (const [i] of m) men(i, P[i], P[i + 1]);
    if (A.b < 0.999) return;
    const e2 = (x, y) => { const p = ten(P, x), v = C.s * F / (F + p[1]); return [X(p), C.y + (y - H / 2) * v, v]; }, B = (x, y, w, h, dx, dy, dw, dh) => g.drawImage(I[2], x * Z[2], y * Z[2], w * Z[2], h * Z[2], dx, dy, dw, dh), [bx, by, bs] = e2(1330, 222);
    g.save(); g.translate(bx, by); g.rotate(A.yure); g.scale(bs, bs); B(550, 300, 60, 250, -15, 48 + A.hiki * 12, 30, 124); B(390, 300, 150, 170, -35, -12 + A.hiki * 8, 70, 79); g.restore();
    if (A.yuki >= 0) for (let i = 0; i < 46; i++) {
      const n = (i * 37) % 46, m = i % 3, u = A.yuki - 0.1 - m * 0.16 - (n % 7) * 0.022, x = [1176, 1400, 1288][m] + n * [1.9, 2.2, 1.6][m], r = 3 + (i * 5) % 8, y = 212 + (n % 5) * 5 + 560 * u * u; if (u <= 0) continue;
      const c2 = clamp((y - 424) / 300, 0, 1), [sx, sy, v] = e2(x + (n % 11 - 5) * c2 * 5, Math.min(y, 424) - Math.sin(c2 * PI) * (6 + n % 9)); g.globalAlpha = 1 - c2; g.fillStyle = i % 4 ? '#fbf6e9' : '#cfdae6'; g.beginPath(); g.ellipse(sx, sy, r * v, r * v * 0.84, n, 0, 2 * PI); g.fill(); g.globalAlpha = 1;
    }
    const ko = A.tomari > 0.2 ? 0 : Math.floor(A.aruku / 26) % 2, [hx, hy, hs] = e2(A.x, MICHI(A.x) + 5); g.save(); g.translate(hx, hy); g.scale(hs * 0.86 * A.muki, hs * 0.86); g.fillStyle = 'rgba(52,66,95,.28)'; g.beginPath(); g.ellipse(6, 0, 36, 5, 0, 0, 2 * PI); g.fill(); B(390 + ko * 230, 0, 225, 285, -84, -188 - ko * 3, 150, 190); g.restore();
  }
  function camera(dt) {
    const O = utsusu(ori()), P = O.map(([x, z]) => [x * F / (F + z), F / (F + z)]), a = Math.min(...P.map((p) => p[0])), b = Math.max(...P.map((p) => p[0])), h = Math.max(...P.map((p) => p[1])), f = dt ? 1 - Math.exp(-dt * 14) : 1;
    let s = Math.min(1.5, 1000 / (b - a), 900 / (H * h)), x = (a + b) / 2, y = 540;
    if (C.z > 0) { const z = ss(C.z), mx = yoko(O, clamp(A.x + 70, 322, 1198)); s = mix(s, 1.68, z); x = mix(x, mx, z); }
    if (owaru > 0) { const u = ss(owaru); s = mix(1.68, 1000 / (b - a), u); x = mix(yoko(O, clamp(A.x + 70, 322, 1198)), (a + b) / 2, u); y = mix(540, 742, u); }
    if (C.z > 0.98 || owaru > 0) { C.s = s; C.x = x; C.y = y; } else { C.s += (s - C.s) * f; C.x += (x - C.x) * f; C.y += (y - C.y) * f; }
  }
  const bane = (v, g2, vv, k, d, dt) => { vv += ((g2 - v) * k - vv * d) * dt; return [v + vv * dt, vv]; };
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 31) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    const oo = A.o; [A.o, A.ov] = bane(A.o, A.og, A.ov, held ? 40 : 7, held ? 11 : 5, dt); A.o = clamp(A.o, 0, 3); if (Math.floor(oo * 2 + 0.5) !== Math.floor(A.o * 2 + 0.5)) env.play('kasa', 0.9 + A.o * 0.12);
    [A.so, A.sv] = bane(A.so, (held && step === 0 ? 0.25 : 0) + (done < 0 && !held ? Math.sin(t * 2) * 0.05 : 0), A.sv, 90, 5, dt); A.so = clamp(A.so, -0.5, 1.6);
    if (step === 0 && done < 0 && A.og >= 3 && A.o > 2.93) { if (matsu < 0) { matsu = t; held = false; A.sv = 9; env.play('poyon', 0.8); } if (t > matsu + 0.75) { done = 0; matsu = -1; env.go(); } }
    if (step >= 1 && done < 1) { [A.b, A.bv] = bane(A.b, A.bg, A.bv, 46, 13, dt); A.b = clamp(A.b, 0, 1); if (A.bg >= 1 && A.b > 0.985) { A.b = 1; held = false; done = 1; matsu = t; env.play('posu', 0.9); env.go(); } }
    if (done === 1 && matsu >= 0 && C.z === 0 && (t > matsu + 1.8 || A.xg > HX)) { matsu = -1; C.z = 0.001; }
    if (C.z > 0 && C.z < 1) C.z = Math.min(1, C.z + dt / 1.1);
    const mae = A.x; if (step === 2) { const d = clamp(A.xg - A.x, -270 * dt, 270 * dt); if (C.z > 0.5) A.x += d; if (Math.abs(A.x - mae) > 0.4) { A.muki = A.x < mae ? -1 : 1; A.aruku += Math.abs(A.x - mae); A.tomari = 0; if (A.aruku - oto > 52) { oto = A.aruku; env.play('kotsu', 1.15 + (oto % 3) * 0.05); } } else A.tomari += dt; if (done < 2 && C.z >= 1 && A.x >= SX - 1) { if (matsu < 0) matsu = t; if (t > matsu + 0.3) { matsu = -1; done = 2; held = false; env.go(); } } } else A.tomari += dt;
    if (A.yuki >= 0 && A.yuki < 3) A.yuki += dt;
    [A.hiki, A.hv] = bane(A.hiki, A.hikiG, A.hv, 170, 11, dt); [A.yure, A.yv] = bane(A.yure, 0, A.yv, 60, 1.6, dt);
    if (step === 3 && done < 3 && matsu >= 0) { if (t > matsu + 0.5 && oto !== -1) { oto = -1; A.yv += 1.8; env.play('suzu', 1.06); } if (t > matsu + 1.5) { owaru = Math.min(1, owaru + dt / 0.9); if (owaru >= 1) { done = 3; matsu = -1; env.go(); } } }
    camera(dt); draw();
  }
  const start = () => { if (!raf && ok && !env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const narasu = () => { if (matsu >= 0 || done >= 3 || C.z < 1) return; matsu = t; held = false; A.hikiG = 0; A.yv = 2.6; A.yuki = 0; env.play('suzu', 0.92); env.play('sa', 0.7); };
  const owari = () => { Object.assign(A, { o: 3, og: 3, b: 1, bg: 1, x: SX, xg: SX, hiki: 0, hikiG: 0, so: 0 }); C.z = 1; owaru = 1; done = 4; if (ok) { camera(0); draw(); } };
  Promise.all(I.map((i) => i.decode().catch(() => {}))).then(() => { Z[0] = I[0].naturalWidth / 1520; Z[1] = I[1].naturalWidth / 1520; Z[2] = I[2].naturalWidth / 860; ok = true; if (done >= 4) owari(); else { camera(0); draw(); } start(); });
  return {
    ready(s) { step = s; start(); },
    down(s, x, y) { if (done >= s || (matsu >= 0 && s !== 2)) return; held = true; lx = x; ly = y; },
    move(s, x, y) {
      if (!held || done >= s) return; const dx = x - lx, dy = y - ly; lx = x; ly = y;
      if (s === 0) { A.og = clamp(A.og - dx / 15, 0, 3); } else if (s === 1) { A.bg = clamp(A.bg + Math.abs(dx) / 62, 0, 1); } else if (s === 2) A.xg = clamp(A.xg - dx * 8.6, HX, SX);
      else if (s === 3) { A.hikiG = clamp(A.hikiG + dy / 9, 0, 1.6); A.yv += dx * 0.02; if (A.hikiG >= 1) narasu(); }
    },
    up(s, x, y, was) { held = false; if (!was || done >= s) return false; if (s === 0) A.og = Math.round(A.og); if (s === 1) A.bg = A.bg > 0.45 ? 1 : 0; if (s === 2 && A.xg > SX - 90) A.xg = SX; if (s === 3 && matsu < 0) A.hikiG = 0; return false; },
    auto(s) { if (done >= s) return; held = false; if (s === 0) A.og = 3; if (s === 1) A.bg = 1; if (s === 2) A.xg = SX; if (s === 3) { A.hikiG = 1; setTimeout(narasu, 220); } },
    finish: owari,
  };
}
