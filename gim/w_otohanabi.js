const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), N = 6, PX = 720, TAU = Math.PI * 2;
const hiraku = (u) => { const c = 1.35, v = u - 1; return 1 + (c + 1) * v * v * v + c * v * v; };

export function create(env) {
  const d = env.d, H = env.layers[d.hana], img = H.querySelector('img'), S = env.layers[d.suzu];
  const box = document.createElement('div'), cv = document.createElement('canvas'), g = cv.getContext('2d'), oku = document.createElement('canvas'), o = oku.getContext('2d');
  box.className = 'layer full'; box.style.mixBlendMode = 'multiply'; cv.className = 'nuri'; cv.style.cssText = 'left:0;top:0;width:100%;height:100%'; for (const c of [cv, oku]) c.width = c.height = PX; box.appendChild(cv); env.stage.insertBefore(box, H);
  o.fillStyle = '#fff'; o.fillRect(0, 0, PX, PX);
  let kazu = 0, hana = [], raf = 0, last = 0, timer = 0, saigo = null, owari = false, yure = 0, yt = 0, iro = 0;

  function egaku(c, h, u) {
    const s = img.naturalHeight, w = h.r * 2 * PX / 100 * (u < 1 ? Math.max(0.02, hiraku(u)) : 1), a = h.a + (u < 1 ? (1 - u) * (1 - u) * -1.1 : 0);
    c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = Math.min(1, u * 5); c.translate(h.x * PX / 100, h.y * PX / 100); c.rotate(a); c.drawImage(img, h.c * s, 0, s, s, -w / 2, -w / 2, w, w); c.restore();
  }
  function tick(now) {
    raf = 0; if (now - last < 30) { raf = requestAnimationFrame(tick); return; } last = now;
    g.globalCompositeOperation = 'copy'; g.drawImage(oku, 0, 0); g.globalCompositeOperation = 'source-over';
    hana = hana.filter((h) => { const u = (now - h.t) / h.ms; if (u < 0) return true; if (u >= 1) { egaku(o, h, 1); egaku(g, h, 1); return false; } egaku(g, h, u); return true; });
    const q = (now - yt) / 1000, on = yure && q < 2.4; S.style.rotate = on ? Math.sin(q * 7.4) * yure * Math.exp(-q * 1.7) + 'deg' : '0deg'; if (!on) yure = 0;
    if (hana.length || on) raf = requestAnimationFrame(tick);
  }
  const ugoku = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function saku(x, y, oto = true) {
    const [x0, y0, x1, y1] = d.sora, X = clamp(x, x0, x1), Y = clamp(y, y0, y1), t = performance.now(), c = iro++ % 3, q = kazu * 2.4 + 0.5, r = 15.5 - (kazu % 3) * 1.6; kazu++; saigo = [X, Y];
    [[0, 0, r, c, 0], [Math.cos(q) * r * 0.86, Math.sin(q) * r * 0.86, r * 0.62, (c + 1) % 3, 170], [Math.cos(q + 2.5) * r * 0.95, Math.sin(q + 2.5) * r * 0.95, r * 0.5, (c + 2) % 3, 330]].forEach(([dx, dy, k, i, at]) => hana.push({ x: X + dx, y: Y + dy, r: k, c: i, a: q * 1.3, t: t + at, ms: env.reduced ? 1 : 720 }));
    if (oto) env.play('suzu', 0.82 + (y1 - Y) / (y1 - y0) * 0.6); if (oto && env.tsubu) env.tsubu.emit({ fx: 'kira', x: X, y: Y, w: 20, h: 20, n: 7 });
    yure = (kazu % 2 ? 1 : -1) * 3.4; yt = t; ugoku(); clearTimeout(timer);
    if (kazu >= N) { owari = true; timer = setTimeout(susumu, 1500); } else timer = setTimeout(tsugi, 1900);
  }
  function tsugi() {
    if (owari) return; const p = d.jibun[kazu % d.jibun.length]; saku(p[0], p[1]); if (!owari) { clearTimeout(timer); timer = setTimeout(tsugi, 520); }
  }
  let yubi = 0, machi = 0;
  const susumu = () => { if (yubi) machi = 1; else env.go(); }, hanasu = () => { yubi = 0; if (!machi) return false; machi = 0; env.go(); return true; };
  return {
    ready() {},
    down(step, x, y) { yubi = 1; if (!owari) saku(x, y); },
    move(step, x, y) { if (!owari && (!saigo || Math.hypot(x - saigo[0], y - saigo[1]) > 19)) saku(x, y); },
    up(step, x, y, was) { const on = yubi; return hanasu() || !!on || was; },
    auto() { if (!owari) tsugi(); },
    finish() { owari = true; clearTimeout(timer); while (kazu < N) { const p = d.jibun[kazu]; saku(p[0], p[1], false); } clearTimeout(timer); for (const h of hana) h.t = -1e5; yure = 0; last = 0; img.decode().catch(() => {}).then(ugoku); },
  };
}
