const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (u) => u * u * (3 - 2 * u), TAU = Math.PI * 2;

export function create(env) {
  const d = env.d, [CX, WY, R, WH] = d.w, [KY, KS, KD] = d.kabe, [cw, ch] = d.koma, HK = 330, N = 12;
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [kabe, k] = sheet(540, HK), [wa, w] = sheet(R * 2, WH), [boke, b] = sheet(Math.round(cw * KS * 0.4), Math.round(ch * KS * 0.3)), img = env.layers[d.eto].querySelector('img');
  const oku = (c, css, blend) => { const e = document.createElement('div'); e.className = 'layer full'; c.className = 'nuri'; c.style.cssText = css; if (blend) e.style.mixBlendMode = blend; e.appendChild(c); env.stage.insertBefore(e, env.layers[d.eto]); return e; };
  const KB = oku(kabe, 'left:0;top:0;width:100%;height:' + HK / 5.4 + '%', 'screen'); oku(wa, 'left:' + (CX - R) / 10.8 + '%;top:' + WY / 10.8 + '%;width:' + R * 2 / 10.8 + '%;height:' + WH / 10.8 + '%');
  let pos = d.hajime, v = 0, hi = 0, hold = null, ok = false, raf = 0, last = 0, mode = '', timer = 0, note = -1, goal = null, hiT = 0;

  const koma = (i, W = img.naturalWidth, H = img.naturalHeight) => { const n = ((i % N) + N) % N; return [(n % 4) * W / 4, Math.floor(n / 4) * H / 3, W / 4, H / 3]; };
  function draw() {
    if (!ok) return;
    k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, 540, HK); w.clearRect(0, 0, R * 2, WH);
    if (hi > 0.01) {
      k.globalCompositeOperation = 'lighter';
      for (let i = Math.floor(pos) - 2; i <= Math.ceil(pos) + 2; i++) {
        const f = (i - pos) * TAU / N, c = Math.cos(f); if (c < 0.4) continue;
        const u = Math.abs(i - pos), s = KS * (0.84 + 0.16 / c) * 0.5, x = (540 + KD * Math.tan(f) / Math.tan(TAU / N)) / 2, y = (KY + (1 / c - 1) * 90) / 2, a = hi * clamp(1.08 - u * 0.52, 0, 1), r = Math.min(u, 2) * 6 + Math.min(Math.abs(v), 6) * 0.5, kukkiri = clamp(1 - r / 3, 0, 1), q = koma(i), z = koma(i, boke.width, boke.height);
        if (kukkiri) { k.globalAlpha = a * kukkiri; k.drawImage(img, q[0], q[1], q[2], q[3], x - cw * s / 2, y - ch * s / 2, cw * s, ch * s); }
        k.globalAlpha = a * (1.24 - kukkiri) / 7; for (let j = 0; j < 7; j++) { const e = Math.sqrt(j / 7) * (3 + r), m = j * 2.4; k.drawImage(boke, z[0], z[1], z[2], z[3], x - cw * s / 2 + Math.cos(m) * e * 1.2, y - ch * s / 2 + Math.sin(m) * e, cw * s, ch * s); }
      }
    }
    const g = w.createLinearGradient(0, 0, R * 2, 0); for (const [o, c] of [[0, '#0b0712'], [0.28, '#1d1426'], [0.6, '#2b1e33'], [1, '#0d0814']]) g.addColorStop(o, c); w.globalAlpha = 1; w.fillStyle = g; w.fillRect(0, 0, R * 2, WH);
    for (let i = 0; i < N; i++) {
      const f = (i - pos) * TAU / N, c = -Math.cos(f); if (c < 0.06) continue; const x = R + R * Math.sin(f), q = koma(i), s = WH / ch * 0.82;
      w.save(); w.translate(x, WH / 2); w.scale(c, 1); w.globalAlpha = 0.16 + 0.84 * hi; w.drawImage(img, q[0], q[1], q[2], q[3], -cw * s / 2, -ch * s / 2, cw * s, ch * s); if (hi > 0.1) { w.globalCompositeOperation = 'lighter'; w.globalAlpha = hi * 0.3; w.drawImage(img, q[0], q[1], q[2], q[3], -cw * s / 2, -ch * s / 2, cw * s, ch * s); } w.restore();
    }
    w.globalAlpha = 0.75; w.fillStyle = '#c98a3a'; w.fillRect(0, 0, R * 2, 5); w.fillRect(0, WH - 5, R * 2, 5); w.globalAlpha = 1;
  }
  function tomaru() {
    mode = 'tomari'; v = 0; const i = ((Math.round(pos) % N) + N) % N; env.play('suzu', 1); env.fuda({ ji: d.na[i] + '年うまれの方へ', s: d.koto[i], x: 50, y: 97 });
    if (env.tsubu) env.tsubu.emit({ fx: 'kira', x: 50, y: KY / 10.8, w: 40, h: 26, n: 10 }); clearTimeout(timer); timer = setTimeout(owari, 4600);
  }
  function owari() { if (mode === 'owari') return; mode = 'owari'; clearTimeout(timer); hold = null; pos = Math.round(pos); v = 0; env.go(); }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (document.hidden || now - last < 30) return; const dt = Math.min(0.06, (now - last) / 1000); last = now; let same = true;
    if (hiT && hi < 1) { const u = clamp((now - hiT) / 1300, 0, 1); hi = u < 0.18 ? u * 3 : u < 0.3 ? 0.18 : ss(u); same = false; }
    if (mode === 'ningi') { const u = clamp((now - goal[2]) / goal[3], 0, 1), e = 1 - Math.pow(1 - u, 3); v = (goal[0] + (goal[1] - goal[0]) * e - pos) / dt; pos = goal[0] + (goal[1] - goal[0]) * e; same = false; if (u >= 1) tomaru(); }
    else if (mode === 'suberu') {
      v *= Math.exp(-dt * 1.5); if (Math.abs(v) < 0.9) { const e = Math.round(pos + v * 0.35); mode = 'ningi'; goal = [pos, e, now, 420 + Math.abs(e - pos) * 900]; } else pos += v * dt; same = false;
    } else if (mode === 'motsu') same = false;
    const n = Math.floor(pos + 0.5); if (n !== note) { if (note !== -1 && mode !== 'owari') env.play('kachi', 0.9 + (((n % 5) + 5) % 5) * 0.06); note = n; }
    if (!same) draw();
  }
  img.decode().catch(() => {}).then(() => { b.imageSmoothingQuality = 'high'; b.drawImage(img, 0, 0, boke.width, boke.height); ok = true; draw(); }); if (!env.reduced) raf = requestAnimationFrame(tick);

  return {
    ready(step) { if (step === 1 && !hiT) hiT = performance.now(); },
    down(step, x, y) { if (mode === 'owari') return; clearTimeout(timer); hold = [x * 10.8, pos, y * 10.8 > WY - 40 ? 1 : -1, performance.now(), x * 10.8, mode]; },
    move(step, x, y) {
      if (!hold) return; const X = x * 10.8, now = performance.now(), one = hold[2] > 0 ? R * TAU / N * 1.25 : KD; if (mode !== 'motsu') { mode = 'motsu'; env.fuda(null); v = 0; }
      pos = hold[1] + hold[2] * (X - hold[0]) / one; const dt = Math.max(8, now - hold[3]) / 1000; v += (hold[2] * (X - hold[4]) / one / dt - v) * 0.4; hold[3] = now; hold[4] = X;
    },
    up(step, x, y, was) {
      if (mode === 'owari') return true; const h = hold; hold = null; if (!h) { if (was) timer = setTimeout(() => this.auto(), 2600); return was; }
      if (!was) { if (h[5] === 'tomari') { owari(); return true; } if (h[5] === 'ningi' || h[5] === 'suberu') return true; return false; }
      if (performance.now() - h[3] > 120) v = 0; v = clamp(v, -14, 14); mode = 'suberu'; return true;
    },
    auto() { const n = Math.round(pos), e = n + ((d.osusume - n) % N + N) % N + N; mode = 'ningi'; goal = [pos, e, performance.now(), 3400]; env.play('kasha', 0.9); },
    finish() { hi = 1; pos = d.osusume; v = 0; mode = 'owari'; draw(); },
  };
}
