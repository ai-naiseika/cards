const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (u) => u * u * (3 - 2 * u);

export function create(env) {
  const d = env.d, L = env.layers, full = () => { const e = document.createElement('div'); e.className = 'layer full'; return e; };
  const O = full(), U = full(), K = full(), utsushi = {};
  env.stage.insertBefore(O, L[d.omote[0]]); env.stage.insertBefore(U, O); for (const n of d.omote) O.appendChild(L[n]); for (const n of d.ura) U.appendChild(L[n]);
  for (const n of d.utsusu) { const c = L[n].cloneNode(true); utsushi[n] = c; K.appendChild(c); }
  K.style.transform = 'scaleX(-1)'; K.style.filter = 'brightness(.74) saturate(1.1)'; U.insertBefore(K, L[d.mae]);
  let yubi = 0, machi = 0;
  const susumu = () => { if (yubi) machi = 1; else env.go(); }, hanasu = () => { yubi = 0; if (!machi) return false; machi = 0; env.go(); return true; };
  let a = 0, up = 0, hold = null, dan = 0, busy = false, timer = 0, run = 0, note = -1;

  function draw() {
    const w = env.stage.clientWidth || 400, b = ((a % 360) + 360) % 360, omote = b < 90 || b > 270, r = omote ? (b > 270 ? b - 360 : b) : b - 180, k = Math.cos(r * Math.PI / 180);
    O.style.visibility = omote ? 'visible' : 'hidden'; U.style.visibility = omote ? 'hidden' : 'visible';
    (omote ? O : U).style.transform = r ? 'perspective(' + w * 2.1 + 'px) rotateY(' + -r.toFixed(2) + 'deg) scale(' + (0.94 + 0.06 * k).toFixed(3) + ')' : 'none';
    const q = mix(d.kaku[0], d.kaku[1], up), g = q - mix(d.kuchi[0], d.kuchi[1], clamp(up * 1.5 - 0.5, 0, 1));
    utsushi[d.atama].style.transform = 'rotate(' + q + 'deg)'; utsushi[d.ago].style.transform = 'rotate(' + g + 'deg)'; L[d.te].style.translate = '0 ' + -up * d.ageru + '%'; L[d.te].style.rotate = up * 3 + 'deg';
    const n = Math.floor(hold && dan === 1 ? up * 5 : a / 30); if (hold && n !== note) { note = n; env.play(dan === 1 ? 'kotsu' : 'fuwa', dan === 1 ? 0.8 + up * 0.5 : 1.2); }
  }
  function go(ms, put, end) { const id = ++run, t0 = performance.now(), f = () => { if (id !== run) return; const u = Math.min(1, (performance.now() - t0) / ms); put(ss(u)); draw(); if (u < 1) requestAnimationFrame(f); else if (end) end(); }; f(); }
  const matsu = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };
  function mawasu() {
    if (busy) return; busy = true; hold = null; clearTimeout(timer); const s = a, e = dan === 0 ? 180 : 360; env.play('fuwa', dan === 0 ? 0.9 : 1.1);
    go(mix(200, 1300, (e - s) / 180), (u) => { a = mix(s, e, u); }, () => { if (dan === 2) a = 0; draw(); dan++; busy = false; susumu(); });
  }
  function ageru() { if (busy) return; busy = true; hold = null; clearTimeout(timer); const s = up; go(mix(160, 1100, 1 - s), (u) => { up = mix(s, 1, u); }, () => { dan = 2; busy = false; susumu(); }); }
  const owari = () => (dan === 1 ? ageru() : mawasu());
  draw();

  return {
    ready() {},
    down(step, x, y) { yubi = 1; if (busy) return; clearTimeout(timer); run++; hold = [x, y, a, up]; },
    move(step, x, y) {
      if (!hold || busy) return;
      if (dan === 1) { up = clamp(hold[3] + (hold[1] - y) / 26, 0, 1); draw(); if (up >= 0.99) ageru(); }
      else { const lo = dan === 0 ? 0 : 180; a = clamp(hold[2] + Math.abs(x - hold[0]) * 2.7, lo, lo + 180); draw(); if (a >= lo + 178) mawasu(); }
    },
    up(step, x, y, was) { if (hanasu() || busy) return true; if (!hold) { if (was) matsu(owari, 2400); return was; } if (!was) { hold = null; return false; } hold = null; if (dan === 1 ? up > 0.45 : a % 180 > 60) owari(); else matsu(owari, 2400); return true; },
    auto() { owari(); },
    finish() { run++; clearTimeout(timer); a = 0; up = 1; dan = 3; draw(); },
  };
}
