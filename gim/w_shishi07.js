const lerp = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), one = (u) => Math.max(0, Math.min(1, u)), S = 0.8, PARTS = ['ato', 'mae', 'dou', 'tate', 'ago', 'kao', 'me'];
function sen(P, N) {
  const q = [], at = (i) => P[Math.max(0, Math.min(P.length - 1, i))], l = [0], o = [];
  for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 14; k++) { const u = k / 14, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; q.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))); }
  q.push(P[P.length - 1]); for (let i = 1; i < q.length; i++) l.push(l[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  for (let i = 0, k = 0; i <= N; i++) { const s = i / N * l[l.length - 1]; while (k < q.length - 2 && l[k + 1] < s) k++; const u = one((s - l[k]) / (l[k + 1] - l[k] || 1)); o.push([0, 1, 2].map((j) => lerp(q[k][j], q[k + 1][j], u))); }
  return o;
}
const kami = () => { const c = document.createElement('canvas'); c.width = c.height = 864; return c; };

export function create(env) {
  const d = env.d, c = kami(), g = c.getContext('2d'), M = kami(), m = M.getContext('2d'), box = document.createElement('div'); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const f = env.layers[d.mae]; env.stage.insertBefore(box, f && f.parentElement === env.stage ? f : null);
  const E = {}; for (const n of PARTS) E[n] = env.layers[n].querySelector('img') || env.layers[n];
  const miseru = (v) => { for (const n of PARTS) env.layers[n].style.visibility = v ? '' : 'hidden'; };
  const K = sen(d.dou, 60), T = K.map((p, i) => { const a = K[Math.max(0, i - 1)], b = K[Math.min(60, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  let p = 0, busy = false, x0 = null, raf = 0, oto = 0;

  function hitofude() {
    raf = 0; m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, 864, 864); m.setTransform(S, 0, 0, S, 0, 0); m.lineCap = 'butt';
    for (let k = 0; k < 46; k++) {
      const t = (k / 45 - 0.5) * 1.34, e = one(p * 1.16 - 0.09 * Math.abs(Math.sin(k * 7.3)) - 0.1 * t * t) * 60, n = Math.floor(e); if (e < 1) continue;
      const q = (v) => { const i = Math.min(59, Math.floor(v)), u = v - i, w = lerp(K[i][2], K[i + 1][2], u) * t; return [lerp(K[i][0], K[i + 1][0], u) + lerp(T[i][0], T[i + 1][0], u) * w, lerp(K[i][1], K[i + 1][1], u) + lerp(T[i][1], T[i + 1][1], u) * w]; };
      for (const [w, z] of [[11, 0], [6, 2.2], [2.4, 4]]) { const v = Math.min(60, e + (e < 60 ? z : 0)); m.lineWidth = w; m.beginPath(); for (let i = 0; i <= n; i++) m.lineTo(...q(i)); m.lineTo(...q(v)); m.stroke(); }
    }
    m.globalCompositeOperation = 'source-in'; const b = d.b.dou; m.drawImage(E.dou, b[0], b[1], b[2], b[3]);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 864, 864); g.drawImage(M, 0, 0);
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(hitofude); };
  function tween(ms, draw, end) { const t0 = performance.now(); let last = -99; const k = (now) => { const t = Math.max(0, now - t0); if (t < ms && now - last < 30) { requestAnimationFrame(k); return; } last = now; draw(Math.min(t, ms)); if (t < ms) requestAnimationFrame(k); else if (end) end(); }; requestAnimationFrame(k); }
  const kesu = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 864, 864); };

  function ikiru(q) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 864, 864);
    const ox = Math.round(q.x * S), at = (n, px, py, r, sx, dy) => { const b = d.b[n]; g.setTransform(S, 0, 0, S, ox, (q.y + dy) * S); g.translate(px, py); g.rotate(r); g.scale(sx, 1); g.translate(-px, -py); g.drawImage(E[n], b[0], b[1], b[2], b[3]); };
    const nami = (x) => q.w * Math.sin(q.f - x * 0.011) * one((x - 380) / 360);
    at('ato', 870, 694, (1 - q.s[1]) * 0.5, q.s[1], nami(870) * 0.5); at('mae', 570, 694, (1 - q.s[0]) * 0.5, q.s[0], nami(570) * 0.5);
    const b = d.b.dou, i = E.dou, W = Math.round(b[2] * S), x1 = Math.round(b[0] * S) + ox, n = 5; g.setTransform(1, 0, 0, 1, 0, 0);
    for (let x = 0; x < W; x += n) { const w = Math.min(n, W - x); if (x1 + x > 864 || x1 + x + w < 0) continue; const u = nami(b[0] + x / S), z = 1 + u * 0.0016; g.drawImage(i, x / W * i.naturalWidth, 0, w / W * i.naturalWidth, i.naturalHeight, x1 + x, (b[1] + q.y + u) * S, w, b[3] * S * z); }
    at('tate', 400, 480, q.h, 1, 0); at('ago', d.p[0], d.p[1], q.r - q.a, 1, 0); at('kao', d.p[0], d.p[1], q.r, 1, 0); at('me', d.p[0], d.p[1], q.r, 1, 0);
  }
  const kachi = (t, list) => list.reduce((a, s) => a + (t > s && t < s + 300 ? Math.sin((t - s) / 300 * Math.PI) : 0), 0);
  function odoru(end) {
    miseru(false); tween(2500, (t) => { const e = one(t / 240) * one((2500 - t) / 420), b = t / 1000; ikiru({ x: 0, y: -26 * e * Math.abs(Math.sin(b * 4.9)), r: e * (0.07 * Math.sin(b * 9.8) + (t < 520 ? 0.05 * Math.sin(b * 46) : 0)) + 0.1 * e * one((t - 900) / 300), a: 0.27 * kachi(t, [840, 1160, 1480]), h: e * 0.12 * Math.sin(b * 9.8 - 0.9), w: 24 * e, f: b * 9.8, s: [1 - 0.3 * e * (0.5 - 0.5 * Math.cos(b * 9.8)), 1 - 0.3 * e * (0.5 + 0.5 * Math.cos(b * 9.8))] }); }, () => { miseru(true); requestAnimationFrame(kesu); if (end) end(); });
  }
  function kakeru() {
    miseru(false); tween(2450, (t) => { const b = t / 1000, hiku = 46 * Math.sin(one(t / 260) * Math.PI), x = t < 950 ? hiku - 1180 * Math.pow(one((t - 200) / 750), 1.9) : 1180 * Math.pow(1 - one((t - 950) / 1050), 2.2), e = one(t / 200) * one((2450 - t) / 420), hi = one((2150 - t) / 300);
      ikiru({ x, y: -44 * e * hi * Math.abs(Math.sin(b * 9)), r: e * (0.06 - 0.1 * Math.sin(b * 18)), a: 0.1 * e + 0.25 * kachi(t, [2020, 2210]), h: 0.2 * e * hi + 0.06 * e * Math.sin(b * 18), w: 30 * e, f: b * 16, s: [1 - 0.42 * e * hi * (0.5 - 0.5 * Math.cos(b * 18)), 1 - 0.42 * e * hi * (0.5 + 0.5 * Math.cos(b * 18))] }); }, () => { miseru(true); requestAnimationFrame(kesu); });
  }
  function owari() { if (busy === 2) return; busy = 2; p = 1; hitofude(); env.go(); setTimeout(kesu, 50); }
  function tenjou() {
    busy = true; const [x, y] = d.me; tween(460, (t) => { const u = t / 460, yy = lerp(y - 330, y, u * u); g.setTransform(S, 0, 0, S, 0, 0); g.clearRect(0, 0, 1080, 1080); g.fillStyle = '#171414'; g.beginPath(); g.moveTo(x, yy - 30 - 14 * u); g.bezierCurveTo(x + 5, yy - 12, x + 15, yy - 4, x + 15, yy + 6); g.arc(x, yy + 6, 15, 0, 3.1416); g.bezierCurveTo(x - 15, yy - 4, x - 5, yy - 12, x, yy - 30 - 14 * u); g.fill(); }, () => { kesu(); env.go(); setTimeout(() => odoru(), 440); });
  }
  const hashiru = () => { if (busy) return; busy = true; env.go(); kakeru(); };
  return {
    ready() { busy = false; x0 = null; oto = 0; },
    down(step, x) { x0 = x; if (step === 0) env.play('sa', 0.8); },
    move(step, x) {
      if (busy || x0 == null) return;
      if (step === 0) { p = Math.max(p, one((x - x0) / 44)); if (p > 0.5 && !oto) { oto = 1; env.play('sa', 0.92); } if (p >= 1) { busy = true; hitofude(); } else req(); } else if (step === 2 && x0 - x > 16) hashiru();
    },
    up(step, x, y, was) {
      const ima = x0 != null; x0 = null;
      if (step === 0 && p >= 1) owari(); else if (ima && was && !busy && (step > 0 || p > 0.15)) this.auto(step);
      return was;
    },
    auto(step) { if (busy) return; if (step === 0) { env.play('sa', 0.8); busy = true; const a = p; tween(760, (t) => { p = lerp(a, 1, io(t / 760)); hitofude(); }, owari); } else if (step === 1) tenjou(); else hashiru(); },
    finish() { miseru(true); kesu(); },
  };
}
