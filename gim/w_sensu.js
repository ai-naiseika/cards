const N = 9, S = 0.8, rd = (d) => d * Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, [KX, KY] = d.ka, [R0, R1] = d.r, [A0, A1] = d.a, [HX, HY, HW, HH] = d.hako, T = (A1 - A0) / N / 2, PX = (n) => Math.round(n * S);
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, img = (n) => env.layers[n].querySelector('img');
  const [c, g] = sheet(PX(1080), PX(1080)), box = document.createElement('div'); c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers[d.mae]);
  const hira = (q, a, b, r0 = R0, r1 = R1) => { q.beginPath(); q.arc(KX, KY, r1, rd(a), rd(b)); q.arc(KX, KY, r0, rd(b), rd(a), true); q.closePath(); };
  const pw = PX(R1 - R0) + 2, ph = Math.ceil(2 * R1 * Math.tan(rd(T / 2 + 0.16)) * S) + 2;
  const kiru = (im) => Array.from({ length: N * 2 }, (_, i) => { const [k, q] = sheet(pw, ph), m = A0 + T * (i + 0.5); q.setTransform(S, 0, 0, S, 1 - R0 * S, ph / 2); q.rotate(rd(-m)); q.translate(-KX, -KY); q.drawImage(im, HX, HY, HW, HH); q.globalCompositeOperation = 'destination-in'; hira(q, m - T / 2 - 0.12, m + T / 2 + 0.12); q.fill(); return k; });
  let KAMI = [], OYA = null, ITA = [];
  const oyabone = (q, a) => { if (!OYA || !OYA.naturalWidth) return; q.save(); q.translate(KX, KY); q.rotate(rd(a)); q.drawImage(OYA, -21, -19, 604, 38); q.restore(); };
  function ougi(q, p, men) {
    const w = []; let a = A0, end; for (let j = 0; j < N; j++) { const u = ss(j / (N + 0.8), (j + 1.8) / (N + 0.8), p); w.push(u); }
    end = A0 + w.reduce((s, u) => s + 2 * (T * u + 0.17 * (1 - u)), 0);
    q.fillStyle = 'rgba(0,0,0,.17)'; for (const k of [5, 9, 14]) { q.save(); q.translate(k * 0.6, k); hira(q, A0 - 1, end + 1, 30, R1 + 2); q.fill(); q.restore(); }
    oyabone(q, A0 - 0.5);
    for (let j = 0; j < N; j++) {
      const m = a + T * w[j], u = (r, s) => [KX + Math.cos(rd(m)) * r - Math.sin(rd(m)) * s, KY + Math.sin(rd(m)) * r + Math.cos(rd(m)) * s]; a += 2 * (T * w[j] + 0.17 * (1 - w[j]));
      q.beginPath(); [u(16, -5.5), u(R0 + 14, -9.5), u(R0 + 14, 9.5), u(16, 5.5)].forEach((e) => q.lineTo(...e)); q.closePath(); q.fillStyle = '#1c110c'; q.fill(); q.strokeStyle = 'rgba(0,0,0,.6)'; q.lineWidth = 1; q.stroke();
      q.beginPath(); q.moveTo(...u(40, -4)); q.lineTo(...u(R0 + 10, -7)); q.strokeStyle = men ? '#aebfd4' : '#d9ad55'; q.lineWidth = 1.8; q.stroke(); q.beginPath(); q.moveTo(...u(60, 2)); q.lineTo(...u(R0 + 8, 4)); q.strokeStyle = 'rgba(255,224,190,.16)'; q.lineWidth = 3; q.stroke();
    }
    a = A0;
    for (let i = 0; i < N * 2; i++) {
      const u = w[i >> 1], t = T * u + 0.17 * (1 - u), m = a + t / 2, K = KAMI[men]; if (K) { q.save(); q.translate(KX, KY); q.rotate(rd(m)); q.scale(1, Math.tan(rd(t / 2)) / Math.tan(rd(T / 2))); q.drawImage(K[i], R0 - 1 / S, -ph / 2 / S, pw / S, ph / S); q.restore(); }
      hira(q, a, a + t); q.fillStyle = i % 2 ? 'rgba(0,0,0,' + (0.15 + 0.5 * (1 - u)).toFixed(3) + ')' : 'rgba(255,240,214,' + (0.035 + 0.10 * Math.sin(u * 3.14)).toFixed(3) + ')'; q.fill();
      a += t; const C = Math.cos(rd(a)), D = Math.sin(rd(a)); q.beginPath(); q.moveTo(KX + C * R0, KY + D * R0); q.lineTo(KX + C * R1, KY + D * R1); q.strokeStyle = i % 2 ? 'rgba(255,236,200,.26)' : 'rgba(0,0,0,.42)'; q.lineWidth = 1.5; q.stroke();
    }
    hira(q, A0, a, R1 - 2.5, R1); q.fillStyle = men ? '#c9d6e6' : '#e7bf66'; q.fill(); hira(q, A0, a, R0, R0 + 2); q.fill();
    oyabone(q, a + 0.4);
    q.beginPath(); q.arc(KX, KY, 13, 0, 7); q.fillStyle = '#2a1608'; q.fill(); const z = q.createRadialGradient(KX - 4, KY - 4, 1, KX, KY, 11); z.addColorStop(0, '#fff6d2'); z.addColorStop(0.45, '#e2b34e'); z.addColorStop(1, '#7d5218'); q.beginPath(); q.arc(KX, KY, 11, 0, 7); q.fillStyle = z; q.fill();
  }
  const M = 44, X0 = HX - 10, XW = HW + 20, BW = XW / M;
  function kaesu(th) {
    const C = Math.cos(rd(th)), Sn = Math.sin(rd(th)), men = C < 0 ? 1 : 0, I = ITA[men], up = Math.abs(Sn), L = []; if (!I) return;
    for (let i = 0; i < M; i++) { const a = X0 + i * BW - KX, b = a + BW, z = (i % 2 ? 9 : -9), f = (x, q) => { const k = 1900 / (1900 - x * Sn); return [(x * C + q * Sn) * k, k]; }, [p, k] = f(a, z), [r, l] = f(b, -z); L.push([(a + b) / 2 * Sn, Math.min(p, r), Math.abs(r - p) + 0.9, (k + l) / 2, men ? M - 1 - i : i]); }
    L.sort((p, q) => p[0] - q[0]); const yc = 620 - up * 26;
    for (const [, x, w, k, i] of L) g.drawImage(I, PX(X0 + i * BW), 0, PX(BW) + 1, I.height, KX + x * (1 + up * 0.03), yc - (620 - HY + 20) * k, w, (I.height / S) * k);
    const h = ((th % 180) + 180) % 180, s = Math.exp(-Math.pow((h - 34) / 15, 2)) + Math.exp(-Math.pow((h - 146) / 15, 2)); g.globalCompositeOperation = 'source-atop';
    g.fillStyle = 'rgba(0,0,0,' + (0.46 * Math.pow(up, 5)).toFixed(3) + ')'; g.fillRect(0, 0, 1080, 1080); const m = KX + (h < 90 ? -1 : 1) * (Math.abs(C) - 0.55) * 1150, q = g.createLinearGradient(m - 190, 0, m + 190, 130), e = men ? 'rgba(220,234,255,' : 'rgba(255,238,196,'; q.addColorStop(0, e + '0)'); q.addColorStop(0.5, e + (0.5 * s).toFixed(3) + ')'); q.addColorStop(1, e + '0)'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1080);
    g.globalCompositeOperation = 'destination-over'; g.fillStyle = 'rgba(0,0,0,.22)'; if (up > 0.04) for (const q of [0, 1, 2]) { g.beginPath(); g.ellipse(KX + 14, 660 + q * 8 + up * 60, Math.max(1, 520 * Math.abs(C) * (1 - q * 0.05)), 210 - q * 20, 0, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over';
  }
  let p = 0.2, pm = 0.2, th = 0, tm = 0, dan = 0, ok = false, raf = 0, last = 0, from = null, owatta = false, oto = 0, dirty = true, t0 = performance.now(), machi = false;
  function draw() {
    if (!ok) return; g.setTransform(S, 0, 0, S, 0, 0); g.clearRect(0, 0, 1080, 1080);
    if (p < 0.9995 || !ITA[0]) ougi(g, p, 0); else kaesu(th);
    env.layers[d.yami].style.opacity = ss(0.25, 0.8, (1 - Math.cos(rd(th))) / 2).toFixed(3);
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 30) return; const dt = Math.min(0.06, (now - last) / 1000); last = now;
    if (dan === 0 && !from && !machi && pm < 0.3) pm = 0.2 + Math.max(0, Math.sin((now - t0) / 900)) * 0.04;
    const a = (pm - p) * (1 - Math.exp(-dt * 14)), b = (tm - th) * (1 - Math.exp(-dt * (from ? 14 : 6.5)));
    if (Math.abs(a) < 0.0003 && Math.abs(b) < 0.05 && !dirty) return; dirty = false; p = pm - p < 0.0004 && pm === 1 ? 1 : p + a; th = Math.abs(tm - th) < 0.08 ? tm : th + b; draw();
    const n = Math.floor(p * N); if (n !== oto && dan === 0 && (from || machi)) { oto = n; env.play('kotsu', 1.25 + n * 0.06); }
    if (from) return;
    if (machi && dan === 0 && p > 0.985) { machi = false; pm = 1; dan = 1; env.go(); } else if (machi && dan > 0 && dan < 3 && Math.abs(th - 180 * dan) < 40) { machi = false; dan++; env.go(); }
  }
  Promise.all([d.omote, d.ura, d.oya].map((n) => img(n).decode().catch(() => {}))).then(() => {
    OYA = img(d.oya); KAMI = [kiru(img(d.omote)), kiru(img(d.ura))]; ok = true;
    ITA = [0, 1].map((m) => { const [k, q] = sheet(PX(XW), PX(KY + 36 - HY + 20)); q.setTransform(S, 0, 0, S, -X0 * S, -(HY - 20) * S); ougi(q, 1, m); return k; }); draw();
  });
  if (!env.reduced) raf = requestAnimationFrame(tick);
  const kaku = (x, y) => Math.atan2(y * 10.8 - KY, x * 10.8 - KX) * 180 / Math.PI;
  const oku = (x, y) => { from = { x, y, a: kaku(x, y), p: pm, t: tm }; };
  function ugoku(x, y) {
    if (!from) return; const dx = x - from.x;
    if (dan === 0) { const k = kaku(x, y), far = Math.hypot(x * 10.8 - KX, y * 10.8 - KY) > 130 && k < 0 && from.a < 0; pm = clamp(from.p + (far ? (k - from.a) / (A1 - A0 - 8) : dx / 70), 0.03, 1); if (pm > 0.93) pm = 1; } else tm = from.t + clamp(dx / 52, -1, 1) * 180;
  }
  const hanasu = () => { const k = Math.round(tm / 180); from = null; return k; };
  const kimeru = (k) => { tm = k * 180; env.play('kaze', 1.4); };
  const at = (e) => { const r = env.stage.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
  env.stage.addEventListener('pointerdown', (e) => { if (owatta) oku(...at(e)); }); env.stage.addEventListener('pointermove', (e) => { if (owatta) ugoku(...at(e)); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) env.stage.addEventListener(n, () => { if (owatta && from) tm = hanasu() * 180; });
  return {
    ready(step) { if (step === 3) owatta = true; },
    down(step, x, y) { oku(x, y); }, move(step, x, y) { ugoku(x, y); },
    up(step, x, y, was) { if (dan === 0) { from = null; if (was && pm > 0.5) { pm = 1; machi = true; } return was; } if (!was) { from = null; return false; } const b = 180 * (dan - 1), m = tm - b; hanasu(); if (Math.abs(m) > 62) { if (m < 0) th += 360; tm = b + 180; machi = true; env.play('kaze', 1.4); } else tm = b; return true; },
    auto() { from = null; machi = true; if (dan === 0) pm = 1; else kimeru(dan); },
    finish() { cancelAnimationFrame(raf); p = pm = 1; th = tm = 0; dan = 3; const f = () => (ok ? draw() : setTimeout(f, 60)); f(); },
  };
}
