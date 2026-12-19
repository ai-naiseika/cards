const lerp = (a, b, u) => a + (b - a) * u, one = (u) => Math.max(0, Math.min(1, u)), io = (u) => u * u * (3 - 2 * u), ss = (a, b, v) => io(one((v - a) / (b - a))), S = 0.8, SHIRO = '#f5f3eb';

export function create(env) {
  const d = env.d, L = env.layers, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'); c.width = c.height = 864; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const f = L[d.mae]; env.stage.insertBefore(box, f && f.parentElement === env.stage ? f : null);
  const E = (n) => L[n].querySelector('img') || L[n], ori = (n, a) => { g.globalAlpha = a; g.drawImage(E(n), ...d.b[n]); g.globalAlpha = 1; };
  const tsubu = document.createElement('canvas'); tsubu.width = tsubu.height = 32; { const t = tsubu.getContext('2d'), q = t.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, 'rgba(250,249,244,1)'); q.addColorStop(0.5, 'rgba(250,249,244,.9)'); q.addColorStop(1, 'rgba(250,249,244,0)'); t.fillStyle = q; t.fillRect(0, 0, 32, 32); }
  const pt = (x, y, r, a) => { g.globalAlpha = a; g.drawImage(tsubu, x - r, y - r, r * 2, r * 2); };
  const F = [], K = [], J = [];
  let dan = 0, p = 0, pt0 = 0, kaze = 0, busy = false, jido = null, p0 = null, on = false, last = 0, fure = 0, oto = 0, ooi = 0, mj = 1, te = 0;

  const michi = (Q) => { const n = Q.length; g.beginPath(); g.moveTo((Q[0][0] + Q[n - 1][0]) / 2, (Q[0][1] + Q[n - 1][1]) / 2); for (let i = 0; i < n; i++) { const a = Q[i], b = Q[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); };
  const tsumori = () => d.dan.map(([a, b], i) => { const q = one((p - i * 0.06) / 0.86), u = io(q); return { q, P: a.map((v, k) => [lerp(v[0], b[k][0], u) + 5 * (1 - u) * Math.sin(k * 2.4 + i), lerp(v[1], b[k][1], u) + (k > 6 ? 46 * u * (1 - u) * Math.sin(k * 2.1 + i * 2) : 0)]) }; });
  const ue = (x, T) => { let y = 892 + 60 * Math.abs(Math.sin(x * 12.9)); for (const { P } of T) for (let k = 0; k < 6; k++) if (x >= P[k][0] && x < P[k + 1][0]) y = Math.min(y, lerp(P[k][1], P[k + 1][1], (x - P[k][0]) / (P[k + 1][0] - P[k][0])) + 8); return y; };
  function edaTe(v) {
    te = v; const q = v * Math.PI / 180, x = d.eda[2] - d.eda[0], y = d.eda[3] - d.eda[1]; L.eda.style.rotate = L.ey.style.rotate = v ? v.toFixed(2) + 'deg' : '';
    L.dai.style.translate = v ? ((Math.cos(q) - 1) * x - Math.sin(q) * y) / d.b.dai[2] * 100 + '% ' + (Math.sin(q) * x + (Math.cos(q) - 1) * y) / d.b.dai[3] * 100 + '%' : '';
  }
  function jiTsubu() {
    const b = d.b.moji, w = Math.round(b[2] / 3), h = Math.round(b[3] / 3), o = document.createElement('canvas'), t = o.getContext('2d', { willReadFrequently: true }), Z = []; o.width = w; o.height = h;
    try { t.drawImage(E('moji'), 0, 0, w, h); const m = t.getImageData(0, 0, w, h).data; for (let i = 0; i < w * h; i++) if (m[i * 4 + 3] > 120) Z.push(i); } catch (e) { Z.length = 0; }
    const n = 760; for (let i = 0; i < n; i++) { const z = Z.length ? Z[Math.floor((i + Math.random()) / n * Z.length)] : Math.floor(Math.random() * w * h); J.push({ x: b[0] + (z % w + Math.random()) * 3, y: b[1] + (Math.floor(z / w) + Math.random()) * 3, u: 60 + Math.random() * 960, v: 40 + Math.random() * 640, r: 5 + Math.random() * 3.4, t: Math.random() * 0.55, m: 40 + Math.random() * 110, a: Math.random() * 6.3 }); }
  }

  function kaku(dt) {
    g.setTransform(S, 0, 0, S, 0, 0); g.clearRect(0, 0, 1080, 1080); const T = tsumori(), s = dt / 33;
    if (ooi) {
      ori('ey', ss(0.25, 1, p));
      g.save(); g.beginPath(); g.rect(0, 0, 1080, 1080); if (p < 1) for (const [, b] of d.dan) { g.moveTo(b[0][0], b[0][1]); for (const v of b) g.lineTo(v[0], v[1]); g.closePath(); } g.clip('evenodd'); ori('ato', p < 1 ? ss(0.2, 1, p) : 1); g.restore();
      if (p < 1) for (const { q, P } of T) {
        if (q <= 0) continue; const y0 = P[3][1], y1 = P[9][1]; g.globalAlpha = one(q * 5); g.fillStyle = SHIRO; g.shadowColor = SHIRO; g.shadowBlur = 5; michi(P); g.fill(); g.shadowBlur = 0;
        const k = g.createLinearGradient(0, y0, 0, Math.max(y1, y0 + 8)); k.addColorStop(0.4, 'rgba(74,82,100,0)'); k.addColorStop(1, 'rgba(74,82,100,' + (0.34 * q * q).toFixed(3) + ')'); g.fillStyle = k; g.fill(); g.globalAlpha = 1;
      }
    }
    const A = (dan === 0 ? 0.5 + fure * 2.6 : dan < 3 ? 0.35 : 0) * s; for (let a = A; a > 0; a--) if (F.length < 170 && Math.random() < a) { const z = Math.random(); F.push({ x: -80 + Math.random() * 1240, y: -10, z, r: 3 + z * 7, v: 5 + z * 8, a: Math.random() * 6.3 }); }
    fure *= 0.94; kaze *= 0.95;
    for (let i = F.length - 1; i >= 0; i--) { const e = F[i]; e.a += 0.07 * s; e.x += (kaze * (0.5 + e.z) + Math.sin(e.a) * 1.1) * s; e.y += e.v * (1 + fure * 0.8) * s; if (e.y > ue(e.x, T)) F.splice(i, 1); else pt(e.x, e.y, e.r, 0.62 + 0.38 * e.z); }
    for (let i = K.length - 1; i >= 0; i--) {
      const e = K[i]; e.t -= dt; if (e.t < 0) { e.v += 1.5 * s; e.y += e.v * s; e.q += e.w * s; }
      const j = ue(e.x, T) - 14; if (e.y > j) { for (let n = 0; n < 5 && F.length < 190; n++) F.push({ x: e.x + (Math.random() - 0.5) * e.b, y: j - 18 - Math.random() * 46, z: Math.random(), r: 4 + Math.random() * 5, v: 1.6 + Math.random() * 2, a: Math.random() * 6 }); K.splice(i, 1); continue; }
      g.globalAlpha = 1; g.save(); g.translate(e.x, e.y); g.rotate(e.q); const u = one((e.y - e.y0) / 240), w = e.b * (1 - 0.3 * u), h = e.h * (1 + 0.7 * u); g.fillStyle = SHIRO; michi([[-w, h * 0.3], [-w * 0.6, -h * 0.8], [w * 0.1, -h], [w * 0.7, -h * 0.6], [w, h * 0.4], [w * 0.4, h * 0.9], [-w * 0.3, h * 0.6]]); g.fill(); g.restore();
    }
    if (dan === 2 && mj > 0) for (const e of J) {
      const q = one((p - e.t) / 0.45); if (q <= 0) continue; const u = io(q), w = Math.sin(u * 3.1416) * e.m; pt(lerp(e.u, e.x, u) + Math.cos(e.a + u * 5) * w, lerp(e.v, e.y, u) + Math.sin(e.a + u * 5) * w, e.r, mj * one(q * 6));
    }
    g.globalAlpha = 1;
  }
  function koma(now) {
    if (!on) return; if (now - last < 30) { requestAnimationFrame(koma); return; }
    const dt = Math.min(60, now - last); last = now;
    if (jido) { const [a, t0, ms] = jido; pt0 = lerp(a, 1, one((now - t0) / ms)); fure = Math.max(fure, dan === 0 ? 0.7 : 0); }
    const q = pt0 - p < 0.002 ? pt0 : p + (pt0 - p) * 0.3; p = q;
    if (dan !== 1 && Math.floor(p * 4) > oto) { oto = Math.floor(p * 4); env.play('fuwa', 0.74 + oto * 0.09); }
    kaku(dt); if (p >= 1 && !p0 && !busy) owari(); if (!F.length && !K.length && dan > 2) { on = false; keshi(); return; } requestAnimationFrame(koma);
  }
  const okosu = () => { if (!on) { on = true; last = performance.now() - 33; requestAnimationFrame(koma); } }, keshi = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 864, 864); };
  function owari() {
    busy = true; jido = null; env.go();
    if (dan === 0) setTimeout(() => { ooi = 0; }, 130);
    else { const a = performance.now(), k = (now) => { mj = 1 - one((now - a - 420) / 420); if (mj > 0) requestAnimationFrame(k); else dan = 3; }; requestAnimationFrame(k); }
  }
  function hanasu() {
    busy = true; const a = te, t0 = performance.now(), k = (now) => { const q = one((now - t0) / 420); edaTe(q < 1 ? a * Math.cos(q * 7) * (1 - q) : 0); if (q < 1) requestAnimationFrame(k); }; requestAnimationFrame(k);
    for (const [x, y, b, h] of d.kata) K.push({ x, y: y - te * 8, y0: y, b, h, v: -3 - Math.random() * 3, q: 0, w: (Math.random() - 0.5) * 0.03, t: 40 + Math.random() * 320 }); okosu(); env.go();
  }
  return {
    ready(step) { dan = step; p = pt0 = 0; oto = 0; busy = false; jido = null; p0 = null; if (step === 2 && !J.length) jiTsubu(); if (step === 1) p = pt0 = 0.999; },
    down(step, x, y) { if (busy) return; p0 = [x, y, y]; if (step === 0) { ooi = 1; env.play('kaze', 1.1); } if (step === 1) env.play('kachi', 0.7); okosu(); },
    move(step, x, y) {
      if (busy || !p0) return; if (step === 1) { edaTe(-Math.max(-1.5, Math.min(7, (y - p0[2]) * 0.42))); return; }
      const l = Math.hypot(x - p0[0], y - p0[1]); kaze = Math.max(-16, Math.min(16, kaze + (x - p0[0]) * 0.5)); fure = Math.min(1, fure + l * 0.02); pt0 = one(pt0 + l / (step ? 110 : 190)); p0 = [x, y, p0[2]]; okosu();
    },
    up(step, x, y, was) { const ima = !!p0; p0 = null; if (ima && was && !busy) { if (step === 1) { if (te < -1.2) hanasu(); else this.auto(1); } else if (pt0 > 0.25 && pt0 < 1) jido = [pt0, performance.now(), 2400 * (1 - pt0)]; } return was; },
    auto(step) {
      if (busy) return; p0 = null; okosu();
      if (step === 1) { const t0 = performance.now(), a = te, k = (now) => { const q = one((now - t0) / 520); edaTe(lerp(a, -5, io(q))); if (q < 1) requestAnimationFrame(k); else hanasu(); }; busy = true; requestAnimationFrame(k); return; }
      if (step === 0) ooi = 1; jido = [pt0, performance.now(), (step ? 1900 : 2700) * (1 - pt0) + 200];
    },
    finish() { on = false; dan = 3; F.length = K.length = 0; edaTe(0); keshi(); },
  };
}
