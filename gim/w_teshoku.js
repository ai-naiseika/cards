const S = 0.8, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rd = (a) => a * Math.PI / 180, wrap = (a) => ((a + 180) % 360 + 360) % 360 - 180;

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.className = 'nuri'; return [c, c.getContext('2d')]; };
  const [c1, g1] = sheet(1080 * S, 1080 * S), [c2, g2] = sheet(1080 * S / 2, 1080 * S / 2), b1 = document.createElement('div'), b2 = document.createElement('div'), TE = env.layers[d.te];
  b1.className = b2.className = 'layer full'; b1.appendChild(c1); b2.appendChild(c2); env.stage.insertBefore(b1, env.layers[d.mae]); env.stage.insertBefore(b2, TE.nextSibling);
  let E = null, a = -90, to = -90, v = 0, dan = 0, held = false, owatta = false, raf = 0, last = 0, t0 = performance.now(), yure = 0, mae = null, machi = 0, sawatta = 0;
  const basho = () => [d.c[0] - d.r[0] * Math.cos(rd(a)), d.c[1] - d.r[1] * Math.sin(rd(a))];
  function kao() {
    if (!E) return; const s = Math.sin(rd(a)), q = Math.asin(clamp(s, -1, 1)) * 180 / Math.PI, migi = Math.cos(rd(a)) < 0; let i = 0; while (i < d.kaku.length - 2 && d.kaku[i + 1] <= q) i++;
    const k = clamp((q - d.kaku[i]) / (d.kaku[i + 1] - d.kaku[i]), 0, 1); g1.setTransform(migi ? -1 : 1, 0, 0, 1, migi ? c1.width : 0, 0); g1.globalAlpha = 1; g1.drawImage(E[i], 0, 0, c1.width, c1.height); if (k > 0.004) { g1.globalAlpha = k; g1.drawImage(E[i + 1], 0, 0, c1.width, c1.height); }
  }
  function hi(t) {
    const [x, y] = basho(), w = v * 0.10 * Math.sin(rd(a)) + Math.sin(t * 7.1) * 1.6 + Math.sin(t * 11.7) * 1.1, u = v * 0.10 * Math.cos(rd(a)), h = 62 + Math.sin(t * 9.3) * 4 + Math.sin(t * 5.1) * 4 + u * 0.5, z = 1 + Math.sin(t * 8.3) * 0.05 + Math.sin(t * 13.1) * 0.03;
    g2.setTransform(S / 2, 0, 0, S / 2, 0, 0); g2.clearRect(0, 0, 1080, 1080); let q = g2.createRadialGradient(x, y - 26, 4, x, y - 26, 250 * z); q.addColorStop(0, 'rgba(255,196,110,.62)'); q.addColorStop(0.22, 'rgba(255,150,60,.26)'); q.addColorStop(1, 'rgba(255,120,40,0)'); g2.fillStyle = q; g2.fillRect(x - 260, y - 290, 520, 520);
    for (const [m, l, col] of [[17, 1, 'rgba(255,150,50,.85)'], [12, 0.82, 'rgba(255,214,120,.95)'], [7, 0.56, '#fffbe8']]) { g2.beginPath(); g2.moveTo(x, y + 4); g2.bezierCurveTo(x - m * 1.25, y - 4, x - m + w * 0.5, y - h * l * 0.5, x + w * 1.6 * l, y - h * l); g2.bezierCurveTo(x + m + w * 0.5, y - h * l * 0.5, x + m * 1.25, y - 4, x, y + 4); g2.fillStyle = col; g2.fill(); }
    b1.style.opacity = (0.955 + Math.sin(t * 8.3) * 0.02 + Math.sin(t * 13.1) * 0.015 + Math.sin(t * 3.7) * 0.01).toFixed(3);
    TE.style.transform = 'translate(' + ((x - d.shin[0]) / 2).toFixed(2) + '%,' + ((y - d.shin[1]) / 2).toFixed(2) + '%)';
  }
  const egaku = (t) => { if (a !== mae) { mae = a; kao(); } hi(t); };
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 32) return; const dt = Math.min(0.06, (now - last) / 1000), t = (now - t0) / 1000; last = now;
    let m = to; if (!held && owatta) m = now - sawatta > 5000 ? 90 + Math.sin(t * 0.55) * 26 : to; else if (!held && !machi && dan === 0) m = -90 + Math.sin(t * 1.1) * 9;
    const e = wrap(m - a) * (1 - Math.exp(-dt * (held ? 11 : machi ? 4.2 : 2.6))); v += (e / dt - v) * 0.3; a = Math.abs(e) < 0.01 ? a : wrap(a + e); egaku(t);
    const n = Math.round(a / 24); if (held && n !== yure) { yure = n; env.play('kinpun', 0.8 + (Math.sin(rd(a)) + 1) * 0.2); }
    if (machi && !held && Math.abs(wrap(to - a)) < 5) { machi = 0; dan++; env.go(); }
  }
  Promise.all(d.h.map((n) => env.layers[n].querySelector('img')).map((im) => im.decode().catch(() => {}).then(() => im))).then((q) => { E = q; mae = null; egaku(0); });
  egaku(0); if (!env.reduced) raf = requestAnimationFrame(tick);
  const ugoku = (x, y) => { const X = x * 10.8 - d.c[0], Y = y * 10.8 - d.c[1]; if (Math.hypot(X, Y) > 90) to = Math.atan2(-Y, -X) * 180 / Math.PI; };
  const susumu = (m) => { to = m; machi = 1; }, yoko = () => (Math.cos(rd(a)) < -0.1 ? 180 : 0);
  const at = (e) => { const r = env.stage.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
  env.stage.addEventListener('pointerdown', () => { if (owatta) { held = true; to = a; } }); env.stage.addEventListener('pointermove', (e) => { if (owatta && held) ugoku(...at(e)); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) env.stage.addEventListener(n, () => { if (owatta && held) { held = false; sawatta = performance.now(); } });
  return {
    down() { held = true; to = a; machi = 0; },
    move(step, x, y) { ugoku(x, y); },
    up(step, x, y, was) { held = false; if (!was) return false; const s = Math.sin(rd(to)); if (dan === 0) { if (s > -0.75) susumu(s > 0.6 ? to : Math.cos(rd(to)) < 0 ? 180 : 0); else to = -90; } else if (s > 0.2) susumu(90); else to = yoko(); return true; },
    auto() { held = false; susumu(dan === 0 ? yoko() : 90); },
    progress() { owatta = true; to = 90; },
    finish() { cancelAnimationFrame(raf); a = to = 90; dan = 2; const f = () => (E ? (mae = null, egaku(0)) : setTimeout(f, 60)); f(); },
  };
}
