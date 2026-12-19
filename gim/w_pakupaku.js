const K = 0.78, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.bu.querySelector('img'), MW = env.layers.moji;
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  let ok = false, last = 0, t = 0, dan = 0, op = 0, ov = 0, ot = 0, at = null, muki = 0, p0 = 0, hi = true, deta = false, J = [], kind = 'g', kesu = false, hane = 0, kubi = 0, kt = 0, mx = 0, my = 0, tx = 0, ty = 0, toji = 0, kuchi = 0, hana = 0, te = 0, teT = 0.25, ugoku = 1;
  const owari = [false, false, false], now = () => performance.now();
  const img = () => { const a = MW.querySelector('img.alt:not([hidden])'); return a ? [a, 'c'] : [MW.querySelector('img'), 'g']; };
  const part = (n) => { const a = d.at[n], v = d.v[n], z = B.naturalWidth / d.W; g.drawImage(B, a[0] * z, a[1] * z, a[2] * z, a[3] * z, v[0], v[1], v[2], v[3]); };
  const kage = (x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, rx * 0.3, 0, 0, rx); q.addColorStop(0, 'rgba(40,6,12,' + a + ')'); q.addColorStop(1, 'rgba(40,6,12,0)'); g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); };

  function ji(im, k) {
    const T = d.ji[k], b = d.mb;
    J.forEach((j, i) => {
      const q = T[i]; if (!q) return; const [x, y, a, w, h] = q, u = clamp((now() - j.t) / 620, 0, 1); if (now() < j.t) return;
      const e = 1 - Math.pow(1 - u, 3), px = 540 + (x - 540) * e, py = 735 + (y - 735) * e - Math.sin(u * Math.PI) * 40, s = u >= 1 ? 1 : (0.2 + 0.8 * Math.min(1, u * 1.5)) * (1 + 0.28 * Math.sin(u * Math.PI)), rr = a + (1 - e) * (i % 2 ? 4 : -4);
      g.save(); g.translate(px, py); g.rotate(rr); g.scale(s, s); g.beginPath(); g.rect(-w / 2 - 2, -h / 2, w + 4, h); g.clip(); g.rotate(-a); if (im.naturalWidth) g.drawImage(im, b[0] - x, b[1] - y, b[2], b[3]); g.restore();
    });
  }
  function egaku() {
    if (!ok) return; const [im, k] = img(); if (k !== kind) { kind = k; const n = dan ? Math.max(d.kiri[k], Math.min(J.length, d.ji[k].length)) : Math.min(J.length, d.kiri[k]); J = (owari[1] ? d.ji[k] : d.ji[k].slice(0, n)).map(() => ({ t: 0 })); }
    g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080);
    const iki = Math.sin(t * 1.9) * 2.5, up = -op * 26 - hane * 16 - hana * 34 + iki;
    kage(540, 800, 430, 330, 0.34); part('dou'); kage(540, 800, 330, 120, 0.5);
    g.save(); g.translate(540, 820); g.rotate(kubi * 0.6); g.translate(-540, -820 + up * 0.4 + op * 112); part('ago'); kage(540, 640 + op * 40, 230, 90, 0.55); g.restore();
    g.save(); g.translate(540, 830); g.rotate(kubi); g.translate(-540, -830 + up); part('ue');
    if (toji > now()) part('me');
    else {
      const z = B.naturalWidth / d.W, a = d.at.hitomi; d.me.forEach(([x, y], i) => { g.save(); g.beginPath(); g.ellipse(x, y + 4, 68, 50, 0, 0, 7); g.clip(); const s = 1 + op * 0.12, w = 92 * s; g.drawImage(B, a[0] * z, a[1] * z, a[2] * z, a[3] * z, x + mx * 20 - w / 2 + (i ? -4 : 4), y + 8 + my * 12 - w / 2, w, w); g.restore(); });
    }
    g.restore();
    const z = B.naturalWidth / d.W, v = d.at.te; d.te.forEach(([x, y], i) => {
      const s = i ? 1 : -1, l = i && owari[2] ? 1 : te, r = s * (0.10 + 0.16 * Math.sin(t * 2.3 + i * 2) * (0.3 + l)) + s * hane * 0.2; g.save(); g.translate(x, y + 130 + (1 - l) * 90); g.rotate(r); g.scale(s, 1); g.drawImage(B, v[0] * z, v[1] * z, v[2] * z, v[3] * z, -106, -230, 212, 260); g.restore();
    });
    g.clearRect(0, 1020, 1080, 60);
    if (!kesu) ji(im, k);
  }
  function deru() {
    if (dan > 1 || owari[dan]) return; deta = true; hane = 1; te = Math.min(1, te + 0.3); const T = d.ji[kind], goal = dan ? T.length : d.kiri[kind], n = dan && T.length > 6 ? 2 : 1;
    for (let i = 0; i < n && J.length < goal; i++) { J.push({ t: env.reduced ? 0 : now() + i * 130 }); env.play(i ? 'pop' : 'posu', 0.9 + J.length * 0.05); }
    ugoku = now() + 1500; if (J.length < goal) return;
    const i = dan; owari[i] = true; setTimeout(() => { ot = 0; env.go(); if (i) { setTimeout(() => { kesu = true; egaku(); }, 160); toji = now() + 1700; kt = -0.07; setTimeout(() => { kt = 0; }, 1700); } egaku(); }, 720);
  }
  function kushami() {
    if (owari[2]) return; owari[2] = true; if (hana < 0.58) env.fuda({ ji: 'はっ…', x: 50, y: 99, d: 900 }); hana = 1; teT = 0.25; ugoku = now() + 4000; toji = now() + 1500; ot = 0.35; kt = 0.10; env.play('fuwa', 1.3);
    setTimeout(() => { hana = 0; ot = 1.1; kt = -0.05; hane = 2.2; env.go(); egaku(); }, 620); setTimeout(() => { ot = 0.3; kt = 0; egaku(); }, 1500); setTimeout(() => { ot = 0; egaku(); }, 2400);
  }
  function step(dt) {
    t += dt; ov += ((ot - op) * 420 - ov * 27) * dt; op = clamp(op + ov * dt, -0.03, 1.2); hane = Math.max(0, hane - dt * 3.4); kubi += (kt + (dan === 2 && at && !owari[2] ? tx * 0.09 + Math.sin(t * 34) * 0.014 * (1 + hana) : 0) + Math.sin(t * 1.1) * 0.008 - kubi) * Math.min(1, dt * 9); te += (Math.max(teT, hane * 0.8) - te) * Math.min(1, dt * 5);
    mx += (tx - mx) * Math.min(1, dt * 8); my += (ty - my) * Math.min(1, dt * 8);
    if (kuchi < t) { kuchi = t + 1.8 + Math.random() * 2.6; if (!at) { tx = owari[2] ? 0.9 : Math.random() * 1.6 - 0.8; ty = owari[2] ? 0.7 : Math.random() * 1.2 - 0.5; } if (toji < now()) toji = now() + 130; }
  }
  function tick(n) {
    requestAnimationFrame(tick); if (document.hidden || n - last < (at || ugoku > n || Math.abs(ov) > 0.05 ? 31 : 64)) return;
    let dt = Math.min(0.12, (n - last) / 1000); last = n; while (dt > 0) { step(Math.min(dt, 0.011)); dt -= 0.011; } egaku();
  }
  B.decode().catch(() => {}).then(() => { ok = true; egaku(); if (!env.reduced) { last = now(); requestAnimationFrame(tick); } });
  const ima = () => { if (env.reduced) { op = Math.min(1, ot); egaku(); } };

  return {
    ready(i) { dan = i; hi = true; if (i === 2) hana = 0; },
    down(i, x, y) { at = [x, y]; muki = 0; p0 = clamp(op, 0, 1); deta = false; },
    move(i, x, y) {
      if (!at || owari[i]) return; tx = clamp((x - 50) / 22, -1, 1); ty = clamp((y - 48) / 24, -1, 1);
      if (i === 2) { const b = hana; hana = Math.min(1, hana + Math.hypot(x - at[0], y - at[1]) / 46); at = [x, y]; toji = now() + 260; ot = Math.min(0.62, hana * 0.62); teT = 0.25 + hana * 0.75; [[0.2, 'は…'], [0.58, 'はっ…']].forEach(([q, ji]) => { if (b < q && hana >= q) env.fuda({ ji, x: 50, y: 99, d: 900 }); }); if (Math.random() < 0.25) env.play('fuwa', 1.2 + hana * 0.4); ima(); if (hana >= 1) kushami(); return; }
      const v = y - at[1]; if (!muki && Math.abs(v) > 1.5) muki = Math.sign(v); ot = clamp(p0 + muki * v * 10.8 / 140, 0, 1); ima();
      if (ot < 0.25) hi = true; else if (hi && ot > 0.62) { hi = false; deru(); }
    },
    up(i, x, y, was) {
      at = null; if (!was) return false; if (i < 2) { if (!deta && !owari[i]) deru(); ot = 0; hi = true; } else if (!owari[2]) { hana = Math.min(1, hana + 0.25); ot = 0; if (hana >= 1) kushami(); } ima(); return true;
    },
    auto(i) {
      at = null; if (i === 2) return kushami(); if (owari[i]) return;
      const iu = () => { if (owari[i]) return; ot = 1; ima(); deru(); setTimeout(() => { ot = 0; ima(); }, 150); setTimeout(iu, 330); }; iu();
    },
    finish() { J = d.ji[kind].map(() => ({ t: 0 })); owari.fill(true); kesu = true; egaku(); },
  };
}
