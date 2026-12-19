const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), io = (u) => u * u * (3 - 2 * u), PI = Math.PI, K = 0.8;

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), box = document.createElement('div'), g = c.getContext('2d');
  const HASI = g.createLinearGradient(d.KB[0], 0, d.KB[0] + d.KB[2], 0); for (const [x, a] of [[0, 0], [0.06, 1], [0.945, 1], [1, 0]]) HASI.addColorStop(x, 'rgba(0,0,0,' + a + ')');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const pic = (n) => env.layers[n].querySelector('img') || env.layers[n], BU = pic('bu'), KO = pic('koma'), HK = env.layers.hiki, m0 = HK.parentElement.parentElement === env.stage ? HK.parentElement : HK;
  env.stage.insertBefore(box, m0.parentElement === env.stage ? m0 : null);
  let s = 0, t = 0, ok = false, drag = null, raf = 0, busy = false, last = 0, yure = 0;

  function put(n, dx, dy, r, px, py) {
    const a = d.at[n]; if (!a) return; const p = d.P[n.replace('_s', '')], k = n.endsWith('_s') ? (a[4] - d.at[n.replace('_s', '')][4]) / 2 : 0;
    g.save(); g.translate(px + dx, py + dy); g.rotate(r); g.drawImage(BU, a[0], a[1], a[2], a[3], p[0] - px - k, p[1] - py - k, a[4], a[5]); g.restore();
  }
  const kage = (n, dx, dy, r, px, py) => { g.globalAlpha = 0.42; put(n + '_s', dx + 11, dy + 15, r, px, py); g.globalAlpha = 1; };
  const himo = (a, b) => { for (const [w, col, q] of [[5.5, '#8e2416', 0], [2, '#e2674a', -1.2]]) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(a[0] + q, a[1]); g.lineTo(b[0] + q, b[1]); g.stroke(); } };
  const takasa = (a) => Math.max(d.h[0], d.h[1] * Math.sin(a) + d.h[2]) - d.h[0];

  function karada(v, q, th, dG) {
    const hL = takasa(PI + dG), hR = takasa(dG), fi = -Math.atan2(hR - hL, 2 * d.gx) * v.m, up = -(hL + hR) / 2 * v.k, sw = (hR - hL) / 0.2 * 0.3 * v.m, [jx, jy] = v.jiku, C = Math.cos(fi), N = Math.sin(fi);
    const asi = (n, i, r) => { const [x, y] = v.ashi[i], M = v.moto[n]; put(q + n, jx + (x - jx) * C - (y - jy) * N - M[0], jy + (x - jx) * N + (y - jy) * C + up - M[1], r, M[0], M[1]); };
    const e = v.m > 0 ? [0, 1, 2, 3] : [2, 3, 0, 1]; asi('oku', e[0], sw); asi('oku', e[1], -sw); asi('mae', e[2], -sw); asi('mae', e[3], sw);
    put(q + 'karada', 0, up, fi, jx, jy); put(q + 'kusa', 0, 0, 0, 0, 0);
    return [hL, hR];
  }
  function draw() {
    raf = 0; if (!ok) return;
    const i = Math.round(t * 9), th = -s * d.hiki / d.rd, dG = -d.n * th, v = i > 8 ? d.u : d.o; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); g.imageSmoothingQuality = 'high';
    env.layers.ura.style.opacity = i > 8 ? '1' : '0'; HK.style.visibility = i ? 'hidden' : 'visible';
    if (i && i < 9) { const w = KO.naturalWidth / 4, n = i - 1; g.drawImage(KO, (n % 4) * w, (n >> 2) * w, w, w, d.KB[0], d.KB[1], d.KB[2], d.KB[3]); g.globalCompositeOperation = 'destination-in'; g.fillStyle = HASI; g.fillRect(0, 0, 1080, 1080); g.globalCompositeOperation = 'source-over'; return; }
    if (i) {
      const [a, b] = v.hasi, B0 = v.hasi[1], K1 = v.kam[1], U1 = v.uke[1], L = takasa(PI + dG), R = takasa(dG);
      for (const [p, r] of [[a, dG + d.g0], [b, dG]]) { kage('u_hasi', p[0] - B0[0], p[1] - B0[1], r, B0[0], B0[1]); put('u_hasi', p[0] - B0[0], p[1] - B0[1], r, B0[0], B0[1]); }
      kage('u_naka', 0, 0, th, v.naka[0], v.naka[1]); put('u_naka', 0, 0, th, v.naka[0], v.naka[1]); himo([v.himo[0] - 12, v.himo[1] + 2], v.ana);
      for (const [p, r] of [[v.kam[0], dG + PI], [K1, dG]]) { kage('u_kam', p[0] - K1[0], p[1] - K1[1], r, K1[0], K1[1]); put('u_kam', p[0] - K1[0], p[1] - K1[1], r, K1[0], K1[1]); }
      g.save(); g.beginPath(); g.rect(0, v.hasira, 1080, 1080); g.clip(); for (const [p, h] of [[v.uke[0], L], [U1, R]]) { kage('u_uke', p[0] - U1[0], p[1] - U1[1] - h * v.k, 0, 0, 0); put('u_uke', p[0] - U1[0], p[1] - U1[1] - h * v.k, 0, 0, 0); } g.restore();
    }
    const q = i ? 'u_' : 'o_'; karada(v, q, th, dG);
    if (!i) { kage('o_hi', 2, 3, -th, v.hi[0], v.hi[1]); put('o_hi', 0, 0, -th, v.hi[0], v.hi[1]); }
    const y = s * d.hiki * v.tk; himo(v.ana, [v.tama[0], v.tama[1] + y - 26]); put(q + 'tama', 0, y, 0, 0, 0);
    const o = Math.floor(dG / PI + 0.5); if (o !== last) { last = o; if (!yure) env.play('kotsu', 1 + (o % 2) * 0.12); }
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function ugoku(ms, f, end) { busy = true; const t0 = performance.now(); let prev = 0; const k = (now) => { const u = clamp((now - t0) / ms, 0, 1); if (now - prev > 30 || u === 1) { prev = now; f(u); draw(); } if (u < 1) requestAnimationFrame(k); else { busy = false; end(); } }; requestAnimationFrame(k); }
  const modosu = (end) => { const a = s; env.play('kashiwade', 1.5); ugoku(260 + a * 700, (u) => { s = a * (1 - io(u)); }, () => { s = 0; draw(); end(); }); };
  const hiku = (a, ms) => ugoku(ms, (u) => { s = a + (1 - a) * io(u); }, () => modosu(env.go));
  const mawasu = (to, ms, end) => { const a = t; env.play('kasa', 0.8); ugoku(ms, (u) => { t = a + (to - a) * io(u); }, () => { t = to; draw(); if (to === a) return; end(); }); };
  function aruku() { if (env.reduced || yure) return; const t0 = performance.now(); yure = setInterval(() => { if (document.hidden) return; s = 0.5 - 0.5 * Math.cos((performance.now() - t0) / 1000 * 0.55); req(); }, 50); }
  Promise.all([BU.decode(), KO.decode()]).catch(() => {}).then(() => { ok = true; draw(); });
  const mawaru = (step) => step % 2 === 1;
  return {
    ready() {},
    down(step, x, y) { if (!busy) drag = [x, y, s, 0]; },
    move(step, x, y) {
      if (!drag || busy) return;
      if (mawaru(step)) { const u = clamp(Math.abs(x - drag[0]) / 56, 0, 1), i = Math.round(t * 9); drag[3] = u; t = step === 1 ? u : 1 - u; if (Math.round(t * 9) !== i) env.play('paper', 1 + t * 0.2); }
      else { s = clamp(drag[2] + (y - drag[1]) * 10.8 / (d.hiki * d.o.tk), 0, 1); drag[3] = Math.max(drag[3], s); }
      req();
    },
    up(step, x, y, was) {
      if (!drag || busy) return false; const u = drag[3]; drag = null; if (!was) return false;
      if (mawaru(step)) { const go = u > 0.3, to = (step === 1) === go ? 1 : 0; if (t === to && go) { step === 3 && aruku(); env.go(); } else mawasu(to, 200 + 700 * Math.abs(to - t), () => { if (!go) return; if (step === 3) aruku(); env.go(); }); }
      else if (u > 0.55) modosu(env.go); else modosu(() => {});
      return true;
    },
    auto(step) { drag = null; if (mawaru(step)) mawasu(step === 1 ? 1 : 0, 1100, () => { if (step === 3) aruku(); env.go(); }); else hiku(s, 1900); },
    finish() { clearInterval(yure); s = t = 0; draw(); },
  };
}
