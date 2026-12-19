const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, [CX, CY, CR] = d.w, [HZ, F, H, D, WY, WR, Y0] = d.k, YL = 1080 - Y0, FH = F * H;
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const layer = (c, blend, box) => { const e = document.createElement('div'); e.className = 'layer full'; c.className = 'nuri'; if (box) { c.style.left = box[0] / 10.8 + '%'; c.style.top = box[1] / 10.8 + '%'; c.style.width = box[2] / 10.8 + '%'; c.style.height = box[3] / 10.8 + '%'; } e.appendChild(c); if (blend) { e.style.mixBlendMode = 'screen'; e.style.mixBlendMode = blend; } const m = env.layers[d.mae]; env.stage.insertBefore(e, m || null); return e; };
  const e1 = (n) => env.layers[n].querySelector('img') || env.layers[n], G = e1('garasu'), TT = e1('tatami'), GS = 560, [win, wg] = sheet(GS, GS), [ex, eg] = sheet(GS, GS), FW = 540, FHc = Math.round(YL / 2), [yuka, yg] = sheet(FW, FHc), [suji, sg] = sheet(216, 216), [mid, mg] = sheet(256, 256), [tiny, tg] = sheet(40, 40);
  const yoru = document.createElement('div'); yoru.className = 'layer full'; yoru.style.background = '#1b2550'; yoru.style.mixBlendMode = 'multiply';
  const m0 = env.layers[d.mae]; env.stage.insertBefore(yoru, m0 || null);
  layer(yuka, 'plus-lighter', [0, Y0, 1080, YL]); layer(win, '', [CX - CR, CY - CR, CR * 2, CR * 2]); layer(suji, 'plus-lighter');
  const mae = ['andon', 'kabin'].map((n) => env.layers[n]).filter(Boolean);

  let sx = CX - 30, sy = CY + CR * 1.28, raf = 0, sway = 0, last = -1, drag = null, ended = false, ok = false;
  function draw() {
    if (!ok) return;
    const u = (sx - CX) / CR, v = (CY - sy) / CR, rise = ss(-1.2, -0.15, v), T = mix(0.8, 1.45, clamp((v + 0.9) / 1.6, 0, 1)), A = -u * 0.8;
    yoru.style.opacity = (0.78 * (1 - rise)).toFixed(3); for (const e of mae) e.style.filter = 'brightness(' + mix(0.34, 1, rise).toFixed(2) + ')';
    const k = GS / (2 * CR), x = (sx - CX + CR) * k, y = (sy - CY + CR) * k, grey = (q) => { const n = Math.round(255 * q); return 'rgb(' + n + ',' + n + ',' + n + ')'; };
    wg.globalCompositeOperation = 'source-over'; const gr = wg.createRadialGradient(x, y, 0, x, y, GS * 0.95); gr.addColorStop(0, grey(mix(0.4, 1, rise))); gr.addColorStop(0.45, grey(mix(0.24, 0.88, rise))); gr.addColorStop(1, grey(mix(0.15, 0.62, rise))); wg.fillStyle = gr; wg.fillRect(0, 0, GS, GS);
    wg.globalCompositeOperation = 'multiply'; wg.drawImage(G, 0, 0, GS, GS); wg.globalCompositeOperation = 'lighter';
    for (const [r, a, n] of [[GS * 0.36, 0.5, 1], [GS * 0.115, 1, 3]]) {
      eg.globalCompositeOperation = 'source-over'; eg.clearRect(0, 0, GS, GS); eg.drawImage(G, 0, 0, GS, GS); eg.globalCompositeOperation = 'destination-in';
      const q = eg.createRadialGradient(x, y, n > 1 ? r * 0.62 : 0, x, y, r); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); eg.fillStyle = q; eg.fillRect(0, 0, GS, GS);
      wg.globalAlpha = a * mix(0.55, 1, rise); for (let i = 0; i < n; i++) wg.drawImage(ex, 0, 0);
    }
    wg.globalAlpha = 1; wg.globalCompositeOperation = 'destination-in'; wg.beginPath(); wg.arc(GS / 2, GS / 2, GS / 2 - 1, 0, 7); wg.fill();
    yg.globalCompositeOperation = 'source-over'; yg.fillStyle = '#000'; yg.fillRect(0, 0, FW, FHc); const q = YL / FHc, p = FW / 1080;
    for (let j = 0; j < FHc; j++) {
      const di = FH / (Y0 + (j + 0.5) * q - HZ), z = D - di, h = z * T, gy = (WY + WR - h) / (2 * WR); if (gy < 0 || gy >= 1) continue;
      const s = F / di, w = 2 * WR * s * p, x0 = (CX + (A * z - WR) * s) * p, b = clamp(z * 0.5, 0, 0.85);
      yg.globalAlpha = 1; yg.drawImage(mid, 0, gy * 255, 256, 1, x0, j, w, 1.4); yg.globalAlpha = b; yg.drawImage(tiny, 0, gy * 39, 40, 1, x0, j, w, 1.4);
    }
    yg.globalCompositeOperation = 'lighter'; yg.globalAlpha = 0.32; yg.drawImage(yuka, 0, 0); yg.globalAlpha = 1; yg.globalCompositeOperation = 'multiply'; yg.drawImage(TT, 0, 0, FW, FHc);
    yg.globalCompositeOperation = 'destination-in'; yg.globalAlpha = rise; yg.fillRect(0, 0, FW, FHc); yg.globalAlpha = 1;
    sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, 216, 216); sg.globalCompositeOperation = 'lighter'; sg.globalAlpha = 0.07 * rise;
    for (let i = 1; i < 15; i++) {
      const z = i * 0.14, s = F / (D - z) * 0.2, top = WY + WR - z * T, n = clamp(top / (2 * WR), 0, 1); if (n <= 0) break;
      sg.drawImage(tiny, 0, 0, 40, 40 * n, CX * 0.2 + (A * z - WR) * s, HZ * 0.2 + (H - top) * s, 2 * WR * s, 2 * WR * n * s);
    }
    sg.globalAlpha = 1;
    const note = Math.round((v + 1) * 5); if (drag && note !== last && v > -1) { last = note; env.play('chin', [0.75, 0.84, 1, 1.12, 1.26, 1.5, 1.68, 2][clamp(note, 0, 7)]); }
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
  function to(x, y, ms, end) { const x0 = sx, y0 = sy, t0 = performance.now(), f = () => { const u = ss(0, 1, (performance.now() - t0) / ms); sx = mix(x0, x, u); sy = mix(y0, y, u); draw(); if (u < 1) requestAnimationFrame(f); else if (end) end(); }; f(); }
  function yureru() { const x = sx, y = sy, t0 = performance.now(); sway = setInterval(() => { if (document.hidden || drag) return; const t = (performance.now() - t0) / 1000; sx = x + Math.sin(t * 0.42) * 44; sy = y + Math.sin(t * 0.31 + 0.4) * 22 - 8; req(); }, 83); }
  const owari = () => { if (ended) return; ended = true; env.play('garasu', 1); to(clamp(sx, CX - CR * 0.55, CX + CR * 0.55), clamp(sy, CY - CR * 0.62, CY - CR * 0.34), 700, () => { env.go(); if (!env.reduced) yureru(); }); };
  Promise.all([G.decode(), TT.decode()]).catch(() => {}).then(() => { ok = true; mg.imageSmoothingQuality = tg.imageSmoothingQuality = 'high'; mg.drawImage(G, 0, 0, 256, 256); tg.drawImage(mid, 0, 0, 40, 40); draw(); });
  return {
    ready() {},
    down(step, x, y) { drag = [x * 10.8 - sx, y * 10.8 - sy]; },
    move(step, x, y) { if (!drag || ended) return; sx = clamp(x * 10.8 - drag[0] * 0.15, CX - CR * 0.8, CX + CR * 0.8); sy = clamp(y * 10.8 - drag[1] * 0.15, CY - CR * 0.75, CY + CR * 1.28); req(); },
    up(step, x, y, was) { const on = drag && was; drag = null; if (!on) return false; if ((CY - sy) / CR > -0.55) owari(); return true; },
    auto() { drag = null; env.play('chin', 1); to(CX + 84, CY - CR * 0.4, 2300, owari); },
    finish() { clearInterval(sway); ended = true; sx = CX + 84; sy = CY - CR * 0.4; draw(); },
  };
}
