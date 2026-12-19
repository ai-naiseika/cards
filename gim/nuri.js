const fin = (v, lo, hi, d) => (Number.isFinite(v) && v >= lo && v <= hi ? v : d);
const GRID = 18, SCALE = 0.6;

export function create(env) {
  const faces = {};
  for (const t of env.te) {
    if (!t || (t.t !== 'fuku' && t.t !== 'nuru') || !env.layers[t.l] || faces[t.l]) continue;
    const w = env.layers[t.l], img = w.tagName === 'IMG' ? w : w.querySelector('img'), box = env.boxes[t.l] || [0, 0, 100, 100];
    const c = document.createElement('canvas'), m = document.createElement('canvas');
    c.width = m.width = Math.round(box[2] * 10.8 * SCALE); c.height = m.height = Math.round(box[3] * 10.8 * SCALE);
    c.className = 'nuri';
    const F = { t, img, box, c, g: c.getContext('2d'), m, mg: m.getContext('2d'), ready: false, dirty: false, grow: [], cells: new Uint8Array(GRID * GRID), need: null, total: 1, hit: 0, full: 0, done: false, snd: 0 };
    if (t.t === 'nuru') img.style.visibility = 'hidden';
    img.parentElement.appendChild(c);
    const go = () => {
      F.need = new Uint8Array(GRID * GRID).fill(1); F.total = GRID * GRID;
      try {
        const s = document.createElement('canvas'); s.width = s.height = GRID; const sg = s.getContext('2d'); sg.drawImage(img, 0, 0, GRID, GRID);
        const d = sg.getImageData(0, 0, GRID, GRID).data; let n = 0;
        for (let i = 0; i < GRID * GRID; i++) { F.need[i] = d[i * 4 + 3] > 60 ? 1 : 0; n += F.need[i]; }
        if (n) F.total = n; else F.need.fill(1);
      } catch (e) { /* 読み出せない画面では、全面を数える */ }
      F.ready = true; compose(F); if (t.t === 'fuku') img.style.visibility = 'hidden';
    };
    if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go, { once: true });
    faces[t.l] = F;
  }
  function compose(F) {
    const { g, c, m, img } = F; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height);
    if (F.t.t === 'nuru') { g.drawImage(m, 0, 0); g.globalCompositeOperation = 'source-in'; g.drawImage(img, 0, 0, c.width, c.height); }
    else { g.drawImage(img, 0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-out'; g.drawImage(m, 0, 0); }
    F.dirty = false;
  }
  const px = (F, x, y) => [(x - F.box[0]) / F.box[2] * F.c.width, (y - F.box[1]) / F.box[3] * F.c.height];
  function dab(F, x, y, r, a) {
    const g = F.mg;
    if (F.t.fude === 'baren') {
      g.save(); g.globalAlpha = a; g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x - r, y - r, r * 2, r * 2);
      g.strokeStyle = '#000'; g.lineWidth = r * 0.1; for (let k = -4; k <= 4; k++) { g.beginPath(); g.arc(x, y + k * 3, r * (0.15 + Math.abs(k) * 0.2), 0, 7); g.stroke(); } g.restore(); return;
    }
    const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(0,0,0,' + a + ')'); gr.addColorStop(0.6, 'rgba(0,0,0,' + a * 0.8 + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  let raf = 0;
  function run() { if (!raf) raf = requestAnimationFrame(tick); }
  function tick(now) {
    raf = 0; let more = false;
    for (const F of Object.values(faces)) {
      if (!F.ready) continue;
      if (F.grow.length) {
        F.grow = F.grow.filter((d) => { const u = Math.min(1, (now - d[3]) / 900), a = d[4] + u * 6.28; dab(F, d[0] + Math.cos(a * 3) * d[2] * 0.4 * u, d[1] + Math.sin(a * 2.3) * d[2] * 0.4 * u, d[2] * (0.6 + u * 0.9), 0.1); return u < 1; });
        F.dirty = true; more = true;
      }
      if (F.done && F.full < 1) { F.full = Math.min(1, F.full + 0.045); F.mg.fillStyle = 'rgba(0,0,0,' + (0.04 + F.full * 0.2) + ')'; F.mg.fillRect(0, 0, F.m.width, F.m.height); F.dirty = true; more = true;
        if (F.full >= 1) { F.mg.fillStyle = '#000'; F.mg.fillRect(0, 0, F.m.width, F.m.height); } }
      if (F.dirty) compose(F);
    }
    if (more) run();
  }
  function stroke(F, x0, y0, x1, y1) {
    const [a, b] = px(F, x0, y0), [c, d] = px(F, x1, y1), r = fin(F.t.r, 2, 40, 9) * 10.8 * SCALE, n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / (r * 0.35))), now = performance.now();
    for (let i = 0; i <= n; i++) {
      const x = a + (c - a) * i / n, y = b + (d - b) * i / n;
      if (F.t.fude === 'mizu') { dab(F, x, y, r * 0.7, 0.3); if (F.grow.length < 90) F.grow.push([x, y, r, now, Math.random() * 6]); } else dab(F, x, y, r, F.t.fude === 'baren' ? 0.5 : 0.9);
    }
    const gx = c / F.c.width * GRID, gy = d / F.c.height * GRID, gr = r / F.c.width * GRID, gs = r / F.c.height * GRID;
    for (let j = Math.max(0, Math.floor(gy - gs)); j <= Math.min(GRID - 1, gy + gs); j++) for (let i = Math.max(0, Math.floor(gx - gr)); i <= Math.min(GRID - 1, gx + gr); i++) { const k = j * GRID + i; if (!F.cells[k] && F.need && F.need[k]) { F.cells[k] = 1; F.hit++; } }
    if (typeof F.t.snd === 'string' && now - F.snd > 260) { F.snd = now; env.play(F.t.snd, fin(F.t.p, 0.3, 3, 1)); }
    F.dirty = true; run();
  }
  return {
    rub(t, x0, y0, x1, y1) {
      const F = faces[t.l]; if (!F || !F.ready || F.done) return false;
      stroke(F, x0, y0, x1, y1);
      if (F.hit / F.total >= fin(t.need, 0.1, 1, 0.55)) { F.done = true; run(); return true; }
      return false;
    },
    auto(t) {
      const F = faces[t.l]; if (!F) return Promise.resolve();
      return new Promise((ok) => {
        const t0 = performance.now(), [bx, by, bw, bh] = F.box; let last = null;
        const step = (now) => {
          const u = Math.min(1, (now - t0) / 1300), x = bx + bw * (0.5 + 0.42 * Math.sin(u * Math.PI * 7)), y = by + bh * (0.08 + 0.84 * u);
          if (F.ready) { if (last) stroke(F, last[0], last[1], x, y); last = [x, y]; }
          if (u < 1) requestAnimationFrame(step); else { F.done = true; run(); ok(); }
        };
        requestAnimationFrame(step);
      });
    },
    finish() { for (const F of Object.values(faces)) { F.done = true; F.full = 1; F.mg.fillStyle = '#000'; F.mg.fillRect(0, 0, F.m.width, F.m.height); if (F.ready) compose(F); else F.img.addEventListener('load', () => compose(F), { once: true }); } },
  };
}
