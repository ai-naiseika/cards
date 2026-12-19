const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, io = (u) => u * u * (3 - 2 * u), K = 0.8, SITA = 0.7, N = 15;

export function create(env) {
  const { at, P, mat, mono, jiku, k0, kuchi } = env.d, c = document.createElement('canvas'), box = document.createElement('div'), g = c.getContext('2d');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, env.layers.moji);
  const pic = (n) => env.layers[n].querySelector('img') || env.layers[n], BU = pic('bu'), MO = pic('mono');
  let n = -1, h = SITA, x = 0, f = 0, gata = 0, ago = 0, fuda = 0, ok = false, raf = 0, busy = false, drag = null, owari = 0, matsu = 0, ban = 0;

  const mi = (y) => { let i = 0; while (i < jiku.length - 2 && jiku[i + 1][0] < y) i++; const [a, b] = [jiku[i], jiku[i + 1]], u = (y - a[0]) / (b[0] - a[0]); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; };
  function bu(name, dx = 0, dy = 0, s = 1, r = 0) { const a = at[name], p = P[name]; g.save(); g.translate(p[0] + a[4] / 2 + dx, p[1] + a[5] / 2 + dy); g.rotate(r); g.drawImage(BU, a[0], a[1], a[2], a[3], -a[4] / 2 * s, -a[5] / 2 * s, a[4] * s, a[5] * s); g.restore(); }
  function saki() {
    if (n < 0) return; const [name, e, asi, top] = mono[n], [y, s] = mi(h), q = e * Math.pow(s / mi(top)[1], 4), o = clamp((h - SITA) / 1.2, 0, 1), sy = q * lerp(0.74, 1, o);
    const kaku = (m, dy, px = 0, py = 0) => { const a = mat[m]; g.drawImage(MO, a[0], a[1], a[2], a[3], a[6] - 540 + px, a[7] - asi + dy + py, a[4], a[5]); };
    g.save(); g.translate(540 + x, y + 26); g.rotate(x * 0.0016); g.scale(q, sy);
    if (name === 'shishi') { kaku('ago', ago * 84); if (fuda) { g.save(); g.beginPath(); g.rect(-200, kuchi - asi, 400, 400); g.clip(); kaku('fuda', (fuda - 1) * 200); g.restore(); } kaku('shishi', -ago * 8); } else kaku(name, 0);
    g.restore();
  }
  function draw() {
    raf = 0; if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080); g.imageSmoothingQuality = 'high';
    if (f > 1) bu('futa' + f);
    const uk = h > 2.1, [ty] = mi(h);
    if (n >= 0) { const r = 230, G = g.createRadialGradient(0, 0, 10, 0, 0, r); G.addColorStop(0, 'rgba(8,30,30,' + 0.30 * clamp(h / 3, 0, 1) + ')'); G.addColorStop(1, 'rgba(8,30,30,0)'); g.save(); g.translate(700 + x, ty + 120); g.scale(1, 0.62); g.fillStyle = G; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
    let mae = false; const teita = () => { if (!mae) { mae = true; if (!uk) saki(); bu('mae'); } };
    for (let i = 0; i < N; i++) { const t = (i + 0.5) / N, y = 0.12 + (h - 0.12) * t, [sy, s] = mi(y); if (y > 1.9) teita(); bu(i % 2 ? 'aka' : 'ki', x * t * t, sy - k0, s); }
    teita(); if (uk) saki();
    if (f < 2) bu('futa' + f, 0, gata ? -Math.abs(gata) * 7 : 0, 1, gata * 0.016);
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function ugoku(ms, fn, end) { const t0 = performance.now(), me = ++ban; let p = 0; const k = (now) => { if (me !== ban) return; const u = clamp((now - t0) / ms, 0, 1); if (now - p > 24 || u === 1) { p = now; fn(u); draw(); } if (u < 1) requestAnimationFrame(k); else if (end) end(); }; requestAnimationFrame(k); }
  const hane = (h0, H, ms, A, end) => ugoku(ms, (u) => { const t = u * ms / 1000, e = Math.exp(-3.4 * t) * (1 - u * u); h = H - (H - h0) * e * Math.cos(13 * t); x = A * Math.exp(-2.3 * t) * Math.sin(8.2 * t) * (1 - u * u); }, end);
  function deru() { n++; env.play('poyon', n === 3 ? 0.8 : 1 + n * 0.08); env.play('hakoake', 1.1); f = 2; draw(); setTimeout(() => { f = 3; }, 60); hane(SITA, mono[n][3], 1500, n % 2 ? -34 : 34); setTimeout(() => { busy = false; env.go(); }, 420); }
  function shimaru() { busy = true; const h0 = h, x0 = x; ugoku(170, (u) => { h = lerp(h0, SITA, u); x = x0 * (1 - u); f = u > 0.8 ? 1 : u > 0.4 ? Math.min(f, 2) : f; }, () => { f = 0; env.play('posu', 0.9); if (n < 0) deru(); else gatagata(560, deru); }); }
  function gatagata(ms, end) { env.play('kachi', 0.8); setTimeout(() => env.play('kachi', 0.9), ms * 0.4); ugoku(ms, (u) => { gata = Math.sin(u * 34) * (1 - u * 0.5); }, () => { gata = 0; draw(); if (end) end(); }); }
  const yobu = () => { clearInterval(matsu); if (env.reduced) return; matsu = setInterval(() => { if (!busy && !drag && !document.hidden && n < 0) gatagata(420); }, 1700); };
  function kami() { busy = true; env.play('kotsu', 1.3); const M = [0, 1, 0.05, 1, 0.05, 1]; let k = 0; ugoku(900, (u) => { const q = u * 5, i = Math.min(4, q | 0); if (i !== k) { k = i; if (i % 2) env.play('kachi', 1 + i * 0.06); } ago = lerp(M[i], M[i + 1], io(q - i)); x = Math.sin(u * 19) * 9 * (1 - u); }, () => { ago = 1; env.play('paper'); ugoku(520, (u) => { fuda = io(u); }, () => { busy = false; env.go(); yurayura(); }); }); }
  function yurayura() { if (env.reduced || owari) return; const t0 = performance.now(), H = mono[3][3]; owari = setInterval(() => { if (document.hidden) return; const t = (performance.now() - t0) / 1000; h = H + Math.sin(t * 2.1) * 0.05; x = Math.sin(t * 1.4) * 7; req(); }, 50); }
  Promise.all([BU.decode(), MO.decode()]).catch(() => {}).then(() => { ok = true; draw(); });
  return {
    ready(step) { if (step === 0) yobu(); },
    down(step, a, b) { if (!busy) drag = [a, b, 0]; },
    move(step, a, b) {
      if (!drag || busy) return; clearInterval(matsu); ban++; gata = 0; const top = n >= 0 ? mono[n][3] : 0;
      if (step === 0) { drag[2] = clamp((drag[1] - b) / 20, 0, 1); f = drag[2] > 0.35 ? 1 : 0; if (drag[2] > 0.75) { drag = null; busy = true; deru(); return; } }
      else if (step < 4) { const u = clamp((b - drag[1]) / 26, 0, 1); drag[2] = u; h = lerp(top, SITA, u); x = (a - drag[0]) * 1.5 * (1 - u); f = u > 0.94 ? 2 : 3; }
      req();
    },
    up(step, a, b, was) {
      if (busy) { drag = null; return true; } if (!drag || !was) return false; const u = drag[2]; drag = null;
      if (step === 0) { if (u > 0.3) { busy = true; deru(); } else { f = 0; draw(); } } else if (step < 4) { if (u > 0.5) shimaru(); else { env.play('poyon', 1.3); hane(h, mono[n][3], 900, 20); } } else kami();
      return true;
    },
    auto(step) { clearInterval(matsu); drag = null; if (step === 0) { busy = true; gatagata(300, deru); } else if (step < 4) { busy = true; const h0 = h; ugoku(420, (u) => { h = lerp(h0, 1.1, io(u)); x *= 0.9; }, shimaru); } else kami(); },
    finish() { clearInterval(matsu); clearInterval(owari); owari = 0; n = 3; f = 3; h = mono[3][3]; x = gata = 0; ago = fuda = 1; draw(); },
  };
}
