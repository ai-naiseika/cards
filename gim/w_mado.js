const K = 0.8, AKI = 2.12, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), RETU = [[0, 0, 0, 1, 1, 2, 2, 2, 2, 1], [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 1], [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 2, 2, 2], [0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2], [0, 0, 0, 1, 1, 2, 2, 2, 1, 1]], IRO = ['255,190,90', '255,180,176', '150,164,255', '255,232,190', '130,214,232'];

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.bu.querySelector('img');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const M = d.mado.map(([x, y, w, h], i) => ({ i, x, y, w, h, a: 0, v: 0, to: 0, aki: false, t: 0, yu: 0 }));
  let ok = false, last = 0, t = 0, ima = null, at = null, asa = 0, owari = false, kazu = 0, busy = 1, kyu = 0;
  const part = (n, x, y, w, h) => { const a = d.at[n], z = B.naturalWidth / d.W; g.drawImage(B, a[0] * z, a[1] * z, a[2] * z, a[3] * z, x, y, w, h); };

  function to(k, s, a) {
    const n = 10, W = k.w / 2 + 2, A = d.at['t' + k.i], z = B.naturalWidth / d.W, hx = k.x - s * (k.w / 2 + 2), ura = a > Math.PI / 2, yami = (1 - asa) * 0.34 + (ura ? 0.10 : 0) + 0.26 * Math.sin(a) * (s > 0 ? 0.4 : 1), P = (u) => { const q = 1 + 0.30 * u * Math.sin(a); return [hx + s * W * u * Math.cos(a) * (1 + 0.10 * u * Math.sin(a)), k.h / 2 * q + 2, u * Math.sin(a) * 12]; };
    for (let j = 0; j < n; j++) {
      const p = P(j / n), q = P((j + 1) / n), w = q[0] - p[0], h = p[1] * 2; if (Math.abs(w) < 0.15) continue;
      const sx = (A[0] + A[2] * j / n) * z, sw = A[2] / n * z, e = w > 0 ? 0.7 : -0.7; g.save(); g.beginPath(); g.moveTo(p[0], k.y + p[2] - p[1]); g.lineTo(q[0] + e, k.y + q[2] - q[1]); g.lineTo(q[0] + e, k.y + q[2] + q[1]); g.lineTo(p[0], k.y + p[2] + p[1]); g.clip();
      g.drawImage(B, sx, A[1] * z, sw, A[3] * z, Math.min(p[0], q[0] + e), k.y + p[2] - Math.max(p[1], q[1]), Math.abs(w + e), Math.max(p[1], q[1]) * 2); g.fillStyle = 'rgba(38,30,78,' + yami.toFixed(3) + ')'; g.fill(); g.restore();
    }
    const q = P(1), b = 4.5; g.fillStyle = 'rgba(255,244,226,' + (0.30 + asa * 0.3) + ')'; if (Math.abs(q[0] - hx) < W * 0.98) g.fillRect(q[0] - (s > 0 ? 0 : b), k.y + q[2] - q[1], b, q[1] * 2);
    return q;
  }
  function egaku() {
    if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080);
    for (const k of M) {
      const x0 = k.x - k.w / 2 - 1, y0 = k.y - k.h / 2 - 1, u = clamp(k.a / AKI, 0, 1), fr = RETU[k.i][Math.floor(k.t * 5) % RETU[k.i].length];
      g.save(); g.beginPath(); if (g.roundRect) g.roundRect(x0, y0, k.w + 2, k.h + 2, 10); else g.rect(x0, y0, k.w + 2, k.h + 2); g.clip();
      const hz = Math.sin(k.t * 31) * (k.yu > 0 ? 2 : 0), zm = 1.02 + 0.03 * k.yu; part('n' + k.i + (k.aki ? fr : 0), k.x - k.w / 2 * zm + hz, k.y - k.h / 2 * zm, k.w * zm, k.h * zm);
      if (k.i === 0 && k.aki) for (let j = 0; j < 3; j++) { const q = (k.t * 0.42 + j / 3) % 1, x = k.x - 30 + j * 30 + Math.sin(q * 7 + j) * 8, y = k.y + 44 - q * 100; g.strokeStyle = 'rgba(255,252,240,' + 0.62 * Math.sin(q * Math.PI) + ')'; g.lineWidth = 5 - q * 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 13); g.bezierCurveTo(x + 11, y + 6, x - 11, y - 4, x, y - 12); g.stroke(); }
      g.fillStyle = 'rgba(30,18,48,' + (0.5 * (1 - u)) + ')'; g.fillRect(x0, y0, k.w + 2, k.h + 2); const s = g.createLinearGradient(0, y0, 0, y0 + 26); s.addColorStop(0, 'rgba(30,14,40,.55)'); s.addColorStop(1, 'rgba(30,14,40,0)'); g.fillStyle = s; g.fillRect(x0, y0, k.w + 2, 26); g.restore();
      if (u > 0.02) {
        const r = k.w * 1.5, q = g.createRadialGradient(k.x, k.y + 20, k.w * 0.5, k.x, k.y + 20, r), o = u * (0.42 - asa * 0.30); q.addColorStop(0, 'rgba(' + IRO[k.i] + ',' + o + ')'); q.addColorStop(1, 'rgba(' + IRO[k.i] + ',0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.beginPath(); g.rect(k.x - r, k.y - r, r * 2, r * 2); g.rect(x0 + k.w + 2, y0, -k.w - 2, k.h + 2); g.fillStyle = q; g.fill('evenodd'); g.restore();
      }
      const tobi = k.aki || ima === k ? 0 : Math.max(0, Math.sin(t * 2 + k.i * 1.3) - 0.86) * 0.9, a = k.a + tobi;
      if (a < 0.6) { const o = 0.55 + 0.2 * Math.sin(t * 2.2 + k.i * 2); g.fillStyle = 'rgba(' + IRO[k.i] + ',' + o + ')'; g.fillRect(k.x - 2.4 - a * 8, k.y - k.h / 2 + 3, 4.8 + a * 16, k.h - 6); }
      if (a > 0.1) { g.fillStyle = 'rgba(24,14,44,.26)'; for (const s of [-1, 1]) { const q = k.x - s * (k.w / 2 + 2), l = s * (k.w / 2) * Math.cos(a); g.beginPath(); g.moveTo(q, k.y - k.h / 2 + 8); g.lineTo(q + l + 12, k.y - k.h / 2 + 20); g.lineTo(q + l + 12, k.y + k.h / 2 + 18); g.lineTo(q, k.y + k.h / 2 + 4); g.fill(); } }
      to(k, 1, a); to(k, -1, a);
    }
  }
  function akeru(k) {
    if (k.aki) return; k.aki = true; k.to = AKI; k.v += 3; k.t = 0; k.yu = 1; busy = 3; kazu++; ima = null;
    env.play(['yuge', 'ito', 'nori', 'sa', 'suzu'][k.i], 1); env.play('pon', 0.9 + kazu * 0.08); env.fuda({ ji: d.ji[k.i], x: 50, y: 21, d: 1500 });
    if (kazu >= 5) { owari = true; setTimeout(env.go, 900); } else env.go();
  }
  const tsugi = () => M[d.jun.find((i) => !M[i].aki)] || null;
  function erabu(x, y) { let b = null, bd = 1e9; for (const k of M) { const l = Math.max(Math.abs(x - k.x) / (k.w * 0.75), Math.abs(y - k.y) / (k.h * 0.8)); if (l < bd) { bd = l; b = k; } } return b && bd < 1 && !b.aki ? b : tsugi(); }
  function step(dt) {
    t += dt; busy = Math.max(0, busy - dt); if (owari && asa < 1) { asa = Math.min(1, asa + dt / 3); busy = Math.max(busy, 0.2); }
    for (const k of M) { k.t += dt; k.yu = Math.max(0, k.yu - dt * 2); k.v += ((k.to - k.a) * 70 - k.v * 9) * dt; k.a = clamp(k.a + k.v * dt, 0, 2.5); }
  }
  function tick(now) {
    requestAnimationFrame(tick); if (document.hidden || now - last < (busy || ima ? 31 : 80)) return;
    let dt = Math.min(0.12, (now - last) / 1000); last = now; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } egaku();
  }
  B.decode().catch(() => {}).then(() => { ok = true; egaku(); if (!env.reduced) { last = performance.now(); requestAnimationFrame(tick); } });

  return {
    down(i, x, y) { at = [x * 10.8, y * 10.8]; ima = null; },
    move(i, x, y) {
      if (!at || owari) return; x *= 10.8; y *= 10.8; if (!ima) { if (kyu > performance.now()) return; ima = erabu(at[0], at[1]); if (!ima) return; env.play('kyu', 0.8); }
      const l = Math.hypot(x - at[0], y - at[1]); ima.to = clamp(l / 105, 0, 1.5); busy = 1; if (l > 130) { kyu = performance.now() + 500; akeru(ima); at = [x, y]; }
    },
    up(i, x, y, was) { const k = ima; ima = null; if (!was) return false; at = null; if (k && !k.aki) { if (k.to > 0.5) akeru(k); else { k.to = 0; busy = 1; } } return true; },
    auto() { if (owari) return; const k = at ? erabu(at[0], at[1]) : tsugi(); at = null; if (k) akeru(k); else env.go(); },
    finish() { for (const k of M) { k.aki = true; k.a = k.to = AKI; k.t = 1.4; } asa = 1; owari = true; egaku(); },
  };
}
