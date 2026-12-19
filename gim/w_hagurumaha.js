const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), io = (u) => u * u * (3 - 2 * u), T = Math.PI * 2;

export function create(env) {
  const { te, nami, pin, bou, b, n, w, h } = env.d, L = env.layers, KAI = n[0] / n[2] / 2;
  let a = 0, drag = null, busy = false, oto = 0;
  const mawasu = (l, t) => { L[l].style.transform = 'rotate(' + (t * 360).toFixed(2) + 'deg)'; };
  function draw() {
    const s = a * n[2] / n[0], f = -a * n[2] / n[3] * T, px = nami[0] + Math.cos(f) * pin, py = nami[1] + Math.sin(f) * pin, dx = 11 * Math.sin(f), ex = bou[1] + dx, ey = py - Math.sqrt(bou[0] * bou[0] - (ex - px) * (ex - px)), q = Math.atan2(ey - py, ex - px);
    mawasu('tegu', a); mawasu('kogu', -a * n[2] / n[1]); mawasu('sora', s); mawasu('nagu', f / T);
    L.bou.style.transform = 'translate(' + (px - nami[0] - pin).toFixed(1) / b[0] * 100 + '%,' + (py - nami[1]).toFixed(1) / b[1] * 100 + '%) rotate(' + q.toFixed(4) + 'rad)';
    L.nami2.style.transform = 'translate(' + (dx / w * 100).toFixed(2) + '%,' + ((ey - bou[2]) / h * 100).toFixed(2) + '%)'; L.nami1.style.transform = 'translate(' + (-dx * 2.4 / w * 100).toFixed(2) + '%,' + ((bou[2] - ey) * 0.4 / h * 100).toFixed(2) + '%)';
    const o = Math.floor(a * 5); if (o !== oto) { oto = o; env.play(o % 5 ? 'kachi' : 'kotsu', 0.9 + a * 0.18); }
  }
  draw();
  function owari() { busy = true; a = KAI; draw(); env.play('kachi', 1.5); env.go(); }
  function hazumi() { if (busy) return; busy = true; const a0 = a, ms = 900 + 2700 * (1 - a / KAI); let t0 = 0, p = 0; const k = (now) => { t0 = t0 || now; const u = clamp((now - t0) / ms, 0, 1); if (now - p > 24 || u === 1) { p = now; a = a0 + (KAI - a0) * io(u); draw(); } if (u < 1) requestAnimationFrame(k); else owari(); }; requestAnimationFrame(k); }
  const kaku = (x, y) => Math.atan2(y * 10.8 - te[1], x * 10.8 - te[0]) / T;
  return {
    ready() { if (!busy) draw(); },
    down(step, x, y) { if (!busy) drag = kaku(x, y); },
    move(step, x, y) {
      if (drag === null || busy) return; const k = kaku(x, y); let v = k - drag; v -= Math.round(v); drag = k; a = clamp(a + clamp(v, -0.2, 0.2), 0, KAI); draw(); if (a >= KAI - 0.004) owari();
    },
    up(step, x, y, was) { drag = null; if (!busy && was && a > KAI * 0.42) hazumi(); return busy || !!was; },
    auto() { hazumi(); },
    finish() { busy = true; a = KAI; oto = Math.floor(a * 5); draw(); },
  };
}
