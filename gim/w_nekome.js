const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, NE = ['shippo', 'karada', 'mimi', 'atama', 'kao', 'hitomi'], L = {}, B = {}; for (const n of NE.concat('hane')) { L[n] = env.layers[d[n]]; B[n] = env.boxes[d[n]]; }
  const oku = (n, x, y, r, sx = 1, sy = 1) => { const s = L[n].style; s.translate = (x / 10.8 / B[n][2] * 100).toFixed(2) + '% ' + (y / 10.8 / B[n][3] * 100).toFixed(2) + '%'; s.rotate = r.toFixed(2) + 'deg'; s.scale = sx.toFixed(3) + ' ' + sy.toFixed(3); };
  const bo = document.createElement('div'); bo.className = 'layer'; bo.style.cssText = 'left:0;top:0;width:170%;height:.85%;border-radius:9px;transform-origin:0 50%;background:linear-gradient(#e6bd74,#b57c3c 55%,#7a4c24)'; env.stage.insertBefore(bo, L.hane);
  const sao = (x, y) => { const s = bo.style; s.translate = (x / 1836 * 100).toFixed(2) + '% ' + ((y - 4.6) / 9.18 * 100).toFixed(1) + '%'; s.rotate = Math.atan2(1290 - y, 1190 - x).toFixed(4) + 'rad'; };
  const kage = document.createElement('div'); kage.className = 'layer'; kage.style.cssText = 'left:4.6%;top:89.4%;width:40%;height:6%;background:radial-gradient(closest-side,rgba(38,10,30,.72),rgba(38,10,30,.4) 60%,rgba(38,10,30,0))'; env.stage.insertBefore(kage, L.shippo);
  let hx = d.saki[0], hy = d.saki[1], vx = 0, vy = 0, tx = hx, ty = hy, gx = 0.4, gy = -0.3, raf = 0, last = 0, t0 = performance.now(), motsu = false, ido = 0, tobi = null, owari = -1, kieta = false, oto = 0, me = 1, sawatta = false, jiko = null, taiki = 0, nade = [0, 0], nadeV = 0, goroR = 0;

  function tick(now) {
    raf = 0; if (kieta && !jiko && Math.hypot(tx - hx, ty - hy) < 0.6) return; if (now - last < 31) { run(); return; }
    const dt = Math.min(0.045, (now - last) / 1000), T = (now - t0) / 1000; last = now;
    if (jiko) { const p = jiko(now); if (p) [tx, ty] = p; else jiko = null; } else if (!sawatta && !tobi) { tx = d.saki[0] + Math.sin(T * 1.1) * 150 - 40; ty = d.saki[1] + Math.sin(T * 2.2) * 46; }
    for (let k = 0; k < 2; k++) { vx += ((tx - hx) * 190 - vx * 17) * dt / 2; vy += ((ty - hy) * 190 - vy * 17) * dt / 2; hx += vx * dt / 2; hy += vy * dt / 2; }
    oku('hane', hx - d.saki[0], hy - d.saki[1], clamp(vx * 0.012, -16, 16) + Math.sin(T * 9) * 1.2); sao(hx, hy);
    if (!kieta) neko(now, dt, T);
    run();
  }
  function neko(now, dt, T) {
    let jx = 0, jy = 0, sx = 1, sy = 1, q = 1, r = 0, furi = 0;
    if (tobi) {
      const t = now - tobi.t, K = 620, A = tobi.ms;
      if (t < K) { const u = ss(t / 260); sy = 1 - 0.14 * u; sx = 1 + 0.07 * u; furi = Math.sin(t / 42) * 2.2 * u; jy = 8 * u; }
      else if (t < K + A) { const u = (t - K) / A, e = tobi.noru ? ss(u) : Math.sin(u * Math.PI); jx = tobi.x * e; jy = tobi.noru ? tobi.y * e - Math.sin(u * Math.PI) * 60 : tobi.y * e; sy = 1 + 0.15 * Math.sin(u * Math.PI); sx = 1 - 0.07 * Math.sin(u * Math.PI); r = clamp(tobi.x * 0.03, -9, 9) * Math.sin(u * Math.PI); if (tobi.noru) { q = 1 - 0.3 * ss((u - 0.3) / 0.7); sx *= q; sy *= q * (1 - 0.3 * ss((u - 0.75) / 0.25)); } if (!tobi.oto) { tobi.oto = 1; env.play('pyon', 0.8); } }
      else if (tobi.noru) { kakusu(); tx = 880; ty = 250; owari = 1; env.go(); return; }
      else { const u = (t - K - A) / 260; sy = 1 - 0.08 * Math.sin(clamp(u, 0, 1) * Math.PI); sx = 1 + 0.05 * Math.sin(clamp(u, 0, 1) * Math.PI); if (u >= 1) { tobi = null; if (owari < 0) { owari = 0; env.go(); } } }
    }
    const ex = hx - d.me[0] - jx, ey = hy - d.me[1] - jy, l = Math.hypot(ex, ey) || 1, n = Math.min(1, l / 300), k = 1 - Math.exp(-dt * 9); gx += (ex / l * n - gx) * k; gy += (ey / l * n - gy) * k;
    const hr = gx * 8 + r, ax = jx + gx * 20, ay = jy + gy * 13 + (1 - sy) * 420, maru = tobi ? 1.22 : 1; me += (maru - me) * Math.min(1, dt * 10);
    const taka = clamp(-jy / 300, 0, 1); kage.style.translate = (jx / 432 * 100).toFixed(1) + '% 0'; kage.style.scale = (1 - 0.45 * taka).toFixed(3); kage.style.opacity = (1 - 0.75 * taka).toFixed(3);
    oku('karada', jx + furi * 2, jy, r + furi * 0.5 + gx * 0.6, sx, sy); oku('shippo', jx + furi * 3 - (1 - q) * 110, jy - (1 - q) * 30, r + Math.sin(T * (tobi ? 9 : 2.1)) * (tobi ? 9 : 5) - gx * 5, q, q);
    oku('mimi', ax - gx * 7, ay - gy * 5, hr - gx * 2, q, q); oku('atama', ax, ay, hr, q, q); oku('kao', ax + gx * 17, ay + gy * 13, hr, q, q); oku('hitomi', ax + gx * 28, ay + gy * 23, hr, q, me * q);
  }
  function goro() {
    const n = performance.now(); if (n - oto > 620) { oto = n; env.play('fuwa', 0.8); } if (goroR) return; let l = n; const M = env.layers[d.maru].style, D = env.layers[d.mikan].style;
    goroR = requestAnimationFrame(function f(now) { const dt = Math.min(0.05, (now - l) / 1000); if (dt < 0.03) { goroR = requestAnimationFrame(f); return; } l = now; nadeV *= Math.exp(-dt * 2.4); const a = Math.min(1, Math.abs(nadeV) / 2); M.rotate = (nadeV * 0.9).toFixed(2) + 'deg'; M.scale = (1 + 0.02 * a).toFixed(4) + ' ' + (1 + a * (0.09 + 0.025 * Math.sin(now / 60))).toFixed(4); D.translate = (nadeV * 4.4).toFixed(1) + '% ' + (-a * 17 - 4 * a * Math.sin(now / 60)).toFixed(1) + '%'; D.rotate = (nadeV * 4.5).toFixed(1) + 'deg'; if (a > 0.02) goroR = requestAnimationFrame(f); else { goroR = 0; M.rotate = M.scale = D.translate = D.rotate = ''; } });
  }
  function kakusu() { kieta = true; for (const n of NE) L[n].style.visibility = 'hidden'; kage.style.display = 'none'; }
  function run() { if (!raf) raf = requestAnimationFrame(tick); }
  function tobu(noru) { if (tobi || kieta) return; clearTimeout(taiki); tobi = noru ? { t: performance.now(), ms: 620, x: d.tobu[0], y: d.tobu[1], noru } : { t: performance.now(), ms: 560, x: clamp((hx - d.me[0]) * 0.5, -60, 190), y: clamp((hy - d.me[1]) * 0.5 - 60, -190, -70) }; env.fuda(null); env.play('puru', 0.8); run(); }
  const michi = (pts, ms) => { const s = performance.now(), P = [[hx, hy], ...pts]; jiko = (now) => { const u = Math.max(0, now - s) / ms * (P.length - 1), i = Math.floor(u); if (i >= P.length - 1) return null; const e = ss(u - i); return [P[i][0] + (P[i + 1][0] - P[i][0]) * e, P[i][1] + (P[i + 1][1] - P[i][1]) * e]; }; run(); };
  const noru = () => { if (tobi || kieta || owari >= 1) return; motsu = false; sawatta = true; michi([d.mochi, d.mochi], 900); tobu(true); };
  sao(hx, hy); if (!env.reduced) run();
  return {
    down(step, x, y) { if (step === 2) { motsu = true; nade = [x, y]; clearTimeout(taiki); return; } if (step < 2 && !kieta && !(tobi && tobi.noru)) { motsu = sawatta = true; jiko = null; clearTimeout(taiki); tx = x * 10.8; ty = y * 10.8 - 20; run(); } },
    move(step, x, y) {
      if (!motsu) return;
      if (step === 2) { const l = Math.hypot(x - nade[0], y - nade[1]); ido += l * 10.8; nadeV = clamp(nadeV + (x - nade[0]) * 0.5, -5, 5); nade = [x, y]; goro(); if (owari < 2 && ido > 900) { owari = 2; setTimeout(() => env.go(), 350); } return; }
      const nx = clamp(x * 10.8, 60, 1010), ny = clamp(y * 10.8 - 20, 70, 900); ido += Math.hypot(nx - tx, ny - ty); tx = nx; ty = ny; const n = performance.now(); if (n - oto > 420) { oto = n; env.play('suzu', 1.3 + Math.random() * 0.4); }
      if (owari < step && ido > (step ? 1500 : 1900)) { ido = 0; if (step) noru(); else tobu(false); } run();
    },
    up(step, x, y, was) { motsu = false; if (!was) return false; if (step === 2) { if (owari >= 2) return true; if (ido > 160) { owari = 2; setTimeout(() => env.go(), 250); return true; } return false; } if (!tobi && owari < step && ido > 240) { ido = 0; taiki = setTimeout(() => (step ? noru() : tobu(false)), 450); } return true; },
    ready(step) { ido = 0; },
    auto(step) {
      if (step > 1) { if (owari < 2) { owari = 2; nadeV = 4; goro(); env.go(); } return; } sawatta = true; if (tobi || owari >= step) return;
      if (step) { michi([[230, 300], d.mochi], 800); setTimeout(noru, 820); } else { michi([[130, 330], [420, 300], [620, 560], [470, 330]], 1500); setTimeout(() => tobu(false), 1500); }
    },
    finish() { cancelAnimationFrame(raf); kakusu(); jiko = null; hx = tx = 880; hy = ty = 250; oku('hane', hx - d.saki[0], hy - d.saki[1], 0); sao(hx, hy); },
  };
}
