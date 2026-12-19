const N = 8, C = 135, K = 0.8, SZ = 864, OTO = [1, 1.122, 1.26, 1.335, 1.498, 1.682, 1.888, 2];
const seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));

export function create(env) {
  const d = env.d, view = document.createElement('canvas'), g = view.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae];
  view.width = view.height = SZ; view.className = 'nuri'; box.className = 'layer full'; box.appendChild(view); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const E = [d.sage, d.age].map((n) => ({ img: env.layers[n].querySelector('img'), b: env.boxes[n].map((v) => v * 10.8) }));
  for (const e of E) if (e.img.decode) e.img.decode().catch(() => {});
  const T = new Array(N).fill(null), naru = new Array(N).fill(false);
  let t = 0, raf = 0, last = 0, x0 = 0, owari = false;

  function hito(i) {
    const u = T[i] == null ? -1 : t - T[i], j = seg(u, 0.1, 0.56), up = u > 0.1, sy = u < 0 ? 1 : u < 0.1 ? 1 - u * 1.6 : j < 1 ? 1 + 0.1 * Math.sin(j * Math.PI) : 1 - 0.15 * Math.exp(-9 * (u - 0.56)) * Math.cos(26 * (u - 0.56));
    const e = E[up ? 1 : 0], cx = (i + 0.5) * C, fy = e.b[1] + e.b[3] - 12, dy = up ? -64 * Math.sin(j * Math.PI) : 0, w = e.img.naturalWidth / N;
    if (!w) return;
    g.setTransform(K * (2 - sy), 0, 0, K * sy, K * cx, K * (fy + dy)); g.drawImage(e.img, i * w, 0, w, e.img.naturalHeight, -C / 2, e.b[1] - fy, C, e.b[3]);
    if (j > 0.1 && j < 0.95) { g.setTransform(K, 0, 0, K, K * cx, K * (fy + dy - 262)); g.globalAlpha = Math.sin(j * Math.PI); g.fillStyle = '#fffdf7'; for (const [x, y, r] of i % 2 ? [[-27, -34, 5], [4, -58, 8], [31, -41, 4]] : [[-30, -47, 4], [-5, -36, 6], [26, -60, 8]]) { g.beginPath(); g.arc(x, y - 22 * j, r, 0, 7); g.fill(); } g.globalAlpha = 1; }
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (now - last < 30) return; t += document.hidden ? 0 : Math.min(0.06, (now - last) / 1000); last = now;
    for (let i = 0; i < N; i++) if (T[i] != null && t >= T[i] && !naru[i]) { naru[i] = true; env.play('poyon', OTO[i] * 0.8); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SZ, SZ); for (let i = 0; i < N; i++) hito(i);
    if (T.every((v) => v == null || t > v + 1)) { cancelAnimationFrame(raf); raf = 0; if (owari) { env.go(); setTimeout(() => { box.hidden = true; }, 120); } }
  }
  function ugoku() { if (raf) return; env.layers[d.sage].style.visibility = 'hidden'; last = performance.now(); raf = requestAnimationFrame(tick); }
  const tobu = (i, wait) => { if (T[i] != null && t < T[i] + 0.7) return; T[i] = t + wait; naru[i] = false; ugoku(); };
  function tsutaeru(x) { if (owari) return; owari = true; const sumi = T.map((v, i) => (v == null ? -1 : i)).filter((i) => i >= 0), k = sumi.length ? sumi : [Math.max(0, Math.min(N - 1, Math.floor(x / C)))]; for (let i = 0; i < N; i++) if (T[i] == null) tobu(i, Math.min(...k.map((j) => Math.abs(i - j))) * 0.11); ugoku(); }
  return {
    down(step, x) { x0 = x * 10.8; },
    move(step, x) { if (owari) return; const x1 = x * 10.8, a = Math.min(x0, x1) - 34, b = Math.max(x0, x1) + 34; for (let i = 0; i < N; i++) { const c = (i + 0.5) * C; if (c > a && c < b) tobu(i, 0); } x0 = x1; },
    up(step, x, y, was) { if (!was && !owari) return false; tsutaeru(x * 10.8); return true; },
    auto() { tsutaeru(x0); },
    finish() { cancelAnimationFrame(raf); box.hidden = true; },
  };
}
