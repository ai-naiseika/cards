const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, [CX, CY] = d.c, RR = d.r, TAU = Math.PI * 2, RC = RR + 8, NL = RR + 14, SS = 0.82, M = d.masu, SUZU = d.shu.length - 1;
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
  const BX = [CX - RR - 10, CY - RR - 10, RR * 2 + 20, RR * 2 + 20], HW = 136, [mado, mg] = sheet(BX[2] * SS, BX[3] * SS), [kire, kg] = sheet(HW * 2 * SS, (NL + 6) * SS);
  { const e = document.createElement('div'); e.className = 'layer full'; mado.className = 'nuri'; mado.style.left = BX[0] / 10.8 + '%'; mado.style.top = BX[1] / 10.8 + '%'; mado.style.width = BX[2] / 10.8 + '%'; mado.style.height = BX[3] / 10.8 + '%'; mado.style.borderRadius = '50%'; e.appendChild(mado); env.stage.insertBefore(e, env.layers.wa); }
  const WA = env.layers.wa, img = env.layers.kakera.querySelector('img'), [bu, bg] = sheet(M * d.retsu * SS, M * Math.ceil(d.shu.length / d.retsu) * SS);

  const KZ = 84, P = Array.from({ length: KZ }, (_, i) => { const k = i < 9 ? SUZU : i < 24 ? SUZU - 3 + i % 3 : Math.floor(Math.random() * (SUZU - 3)), a = Math.random() * TAU, q = Math.sqrt(Math.random()) * (RC - 50); return { k, r: d.shu[k] * 1.1, x: Math.cos(a) * q, y: Math.sin(a) * q, vx: 0, vy: 0, a: Math.random() * TAU, px: 0, py: 0 }; });
  P.sort((a, b) => (a.k === SUZU) - (b.k === SUZU));
  let hayasa = 0;
  function susumu(om, dt, yowa) {
    hayasa = 0; const k = 1 - Math.exp(-3 * dt), g = 1050 * dt * yowa;
    for (const p of P) { p.vx += (-om * p.y - p.vx) * k; p.vy += (om * p.x - p.vy) * k + g; p.px = p.x; p.py = p.y; p.x += p.vx * dt; p.y += p.vy * dt; }
    for (let n = 0; n < 3; n++) {
      for (let i = 0; i < KZ; i++) { const p = P[i]; for (let j = i + 1; j < KZ; j++) { const q = P[j], x = q.x - p.x, y = q.y - p.y, m = p.r + q.r; if (x > m || x < -m || y > m || y < -m) continue; const e = x * x + y * y; if (e >= m * m || e < 0.01) continue; const s = Math.sqrt(e), o = (m - s) / s * 0.42; p.x -= x * o; p.y -= y * o; q.x += x * o; q.y += y * o; } }
      for (const p of P) { const s = Math.hypot(p.x, p.y), m = RC - p.r * 0.8; if (s > m) { p.x *= m / s; p.y *= m / s; } }
    }
    for (const p of P) {
      let x = (p.x - p.px) / dt, y = (p.y - p.py) / dt; const s = Math.hypot(x, y); if (s > 1500) { x *= 1500 / s; y *= 1500 / s; } p.vx = x * yowa; p.vy = y * yowa;
      const u = x + om * p.y, v = y - om * p.x, w = Math.hypot(p.x, p.y) || 1; p.a += (om + (-u * p.y + v * p.x) / w / p.r * -0.35) * dt; hayasa = Math.max(hayasa, s);
    }
  }
  for (let i = 0; i < 70; i++) susumu(0, 0.033, 1);

  let th = 0, om = 0, drag = null, muki = 1, tama = 0, oto = 0, otoT = 0, raf = 0, last = 0, ok = false, jido = null, mode = '', t0 = 0, iro = 0, iroM = 0, shizuka = 0, deru = false;
  const HI = [['#fff6cf', '#ffdf9a', '#ffb7c9', '#d8a8ff', '#a9b6ff'], ['#fff9e4', '#fff0f2', '#f2e2ff', '#dbe4ff', '#d6f2ff']];
  const hex = (a, b, u) => 'rgb(' + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u))).join(',') + ')';
  function egaku(half) {
    const T = Math.tan(half), g = kg; g.setTransform(SS, 0, 0, SS, HW * SS, 3 * SS); g.globalCompositeOperation = 'source-over'; g.clearRect(-HW, -3, HW * 2, NL + 6); g.save();
    const kata = (m) => { g.beginPath(); g.moveTo(-m, -3); g.lineTo(m, -3); g.lineTo(T * NL + m, NL); g.lineTo(-T * NL - m, NL); g.closePath(); }; kata(6); g.clip();
    const l = g.createRadialGradient(0, 0, 0, 0, 0, NL); HI[0].forEach((c, i) => l.addColorStop(i / 4, hex(c, HI[1][i], iro))); g.fillStyle = l; g.fillRect(-HW, -3, HW * 2, NL + 6); g.globalCompositeOperation = 'multiply';
    for (const p of P) {
      const h = M * 0.5; if (p.y < -h || Math.abs(p.x) - T * Math.max(0, p.y) > h) continue; if (p.k === SUZU) g.globalCompositeOperation = 'source-over';
      const c = Math.cos(p.a) * SS, s = Math.sin(p.a) * SS, m = M * SS; g.setTransform(c, s, -s, c, (HW + p.x) * SS, (3 + p.y) * SS); g.drawImage(bu, p.k % d.retsu * m, Math.floor(p.k / d.retsu) * m, m, m, -h, -h, M, M);
    }
    g.restore(); g.globalCompositeOperation = 'destination-in'; kata(1.3); g.fill();
  }
  function kagami(now) {
    const t = now - t0, [A, B, C, D] = d.tane; let n = 12, e = 1, half = Math.PI / 12;
    if (mode === 'tane') { if (t < C) e = 1 - ss(A, B, t); else { n = 16; e = ss(C, D, t); } half = mix(Math.PI / 12, Math.PI / 16, ss(C - 450, C, t)); if (t > D) mode = 'owari'; }
    if (mode === 'owari') { n = 16; e = 1; half = Math.PI / 16; }
    egaku(half); const g = mg; g.setTransform(SS, 0, 0, SS, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, BX[2], BX[3]);
    if (e < 1) { g.fillStyle = '#120b20'; g.beginPath(); g.arc(BX[2] / 2, BX[3] / 2, RR + 6, 0, TAU); g.fill(); }
    for (let i = n - 1; i >= 0; i--) {
      const k = i % 2 ? (i + 1) / 2 : -i / 2, a = k * half * 2 * e, f = k % 2 ? -1 : 1, c = Math.cos(a) * SS, s = Math.sin(a) * SS; g.setTransform(c * f, s * f, -s, c, BX[2] / 2 * SS, BX[3] / 2 * SS); g.drawImage(kire, -HW, -3, HW * 2, NL + 6);
      if (e < 1) { g.globalAlpha = Math.min(1, (1 - e) * 4); g.strokeStyle = i ? '#1a1228' : '#d4daf2'; g.lineWidth = i ? 2.4 : 5; const x = Math.sin(half) * RR, y = Math.cos(half) * RR; g.beginPath(); g.moveTo(-x, y); g.lineTo(0, 0); g.lineTo(x, y); g.stroke(); g.globalAlpha = 1; }
    }
    WA.style.rotate = (th * 180 / Math.PI).toFixed(2) + 'deg';
  }
  function koma(now) {
    raf = 0; const dt = clamp((now - last) / 1000, 0.008, 0.06); last = now;
    if (jido) { const u = (now - jido.t) / jido.s; om = jido.v * Math.sin(Math.PI * clamp(u, 0, 1)); if (u >= 1) { const f = jido.f; jido = null; f(); } } else if (drag) { om = mix(om, clamp(tama / dt, -7, 7), 0.6); } else om *= Math.exp(-dt * 3.2);
    const z = drag ? tama : om * dt; tama = 0; th += z; oto += Math.abs(z); shizuka = Math.abs(om) > 0.05 || drag ? 0 : shizuka + dt;
    if (oto > 0.4 && now - otoT > 170) { oto = 0; otoT = now; deru = !deru; if (deru) env.play('suzu', 0.95 + Math.random() * 0.5); else env.play('chin', 1.3 + Math.random() * 0.9); }
    iro += (iroM - iro) * (1 - Math.exp(-dt * 1.6)); const w = drag ? z / dt : om, y = 1 - ss(1.2, 2.6, shizuka) * 0.6; susumu(w, dt / 2, y); susumu(w, dt / 2, y); kagami(now); tsugi();
  }
  function tsugi() { if (raf || env.reduced || !ok || (!drag && !jido && mode !== 'tane' && shizuka > 0.5 && (hayasa < 14 || shizuka > 3))) return; raf = 1; setTimeout(() => requestAnimationFrame(koma), 16); }
  const okosu = () => { shizuka = 0; if (!raf) last = performance.now(); tsugi(); };
  const hajime = () => { if (ok || !img.naturalWidth) return; bg.drawImage(img, 0, 0, bu.width, bu.height); ok = true; last = performance.now(); kagami(last); shizuka = 0.6; };
  img.addEventListener('load', hajime); img.decode().catch(() => {}).then(hajime);

  let mawashita = 0;
  const watasu = (step) => { mawashita = 0; if (step === 1) { mode = 'tane'; t0 = performance.now(); } env.go(); okosu(); };
  return {
    ready(step) { mawashita = 0; if (step === 1) iroM = 1; },
    down(step, x, y) { if (jido || mode) return; drag = [x * 10.8 - CX, y * 10.8 - CY]; tama = 0; okosu(); },
    move(step, x, y) {
      if (!drag) return; const u = x * 10.8 - CX, v = y * 10.8 - CY, a = drag[0], b = drag[1], s = Math.hypot(u - a, v - b); if (s < 0.5) return;
      let z = (a * v - b * u) / Math.pow(Math.max(170, Math.hypot(a, b)), 2); if (Math.abs(z) > 0.004) muki = Math.sign(z); const ue = s / RR * 0.4; if (Math.abs(z) < ue) z = muki * ue; z = clamp(z, -0.5, 0.5); drag = [u, v]; tama += z; mawashita += Math.abs(z); okosu();
    },
    up(step, x, y, was) { const on = !!drag; drag = null; if (on && was && mawashita > 0.55) watasu(step); okosu(); return on && was; },
    auto(step) { drag = null; if (jido || mode) return; if (!ok) { watasu(step); return; } jido = { t: performance.now(), s: 1700, v: step ? -1.9 : 1.9, f: () => watasu(step) }; okosu(); },
    finish() { mode = 'owari'; iro = iroM = 1; if (ok) kagami(0); },
  };
}
