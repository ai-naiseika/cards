const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const N = 810, K = N / 1080, D = 6, KAZU = 21, G0 = 42, G1 = 98, ATAMA = 66;
const TEHON = [[420, 700], [520, 520], [670, 350], [840, 330], [920, 470], [840, 620], [650, 640], [480, 520], [380, 340], [260, 220], [150, 290]];
const KAKOMI = [[330, 812], [520, 800], [760, 790], [930, 700], [985, 500], [940, 290], [790, 170], [560, 150], [340, 160], [172, 218], [98, 350], [92, 480], [152, 574]];
function nameraka(q) { const o = []; for (let i = 0; i + 1 < q.length; i++) { const a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], d = q[Math.min(q.length - 1, i + 2)]; for (let k = 0; k < 24; k++) { const u = k / 24; o.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * u * u + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * u * u * u))); } } o.push(q[q.length - 1]); return o; }
const fuchi = (v, a, b) => (v < a + 70 ? a + 70 * Math.exp((v - a - 70) / 70) : v > b - 70 ? b - 70 * Math.exp((b - 70 - v) / 70) : v);

export function create(env) {
  const d = env.d, st = env.stage, img = env.layers[d.tako].querySelector('img'), [CW, CH, CX, CY] = d.cell, [RX, RY, RW, RH, RU, RV] = d.ryu, W0 = 900, H0 = 690;
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [view, g] = sheet(N, N), [kage, kg] = sheet(W0 / 5, H0 / 5); let mae = env.layers[d.mae]; while (mae && mae.parentElement !== st) mae = mae.parentElement;
  const box = document.createElement('div'); box.className = 'layer full'; view.className = 'nuri'; box.appendChild(view); st.insertBefore(box, mae || null); env.layers[d.tako].style.display = 'none';

  let X = [], Y = [], S = 0, S0 = 0, v = 0, gap = G0, ue = 1, iki = 1, sen = 0, raf = 0, prev = 0, t = 0, saigo = performance.now(), ok = false;
  let q = null, kaita = 0, hiku = false, machi = 0, dan = 0, mode = '';   // q＝ならした指の位置・kaita＝この段で引いた線の数・machi＝飛び終えてから次の段へ進む時刻・mode：''＝待つ／sen＝線を飛ぶ／kakomu＝囲む形へ
  const naga = () => (X.length - 1) * D;
  function tasu(x, y) {
    if (!X.length) { X.push(x); Y.push(y); return; }
    for (let k = 0; k < 400; k++) { const a = X[X.length - 1], b = Y[Y.length - 1], l = Math.hypot(x - a, y - b); if (l < D) return; X.push(a + (x - a) / l * D); Y.push(b + (y - b) / l * D); }
  }
  const at = (s) => { const u = clamp(s / D, 0, X.length - 1), i = Math.min(X.length - 2, Math.floor(u)), f = u - i; return [mix(X[i], X[i + 1], f), mix(Y[i], Y[i + 1], f)]; };
  const muki = (s, r = 20) => { const a = at(s - r), b = at(s + r * 0.6); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  function tsunagu(x, y) {
    const n = Math.max(2, Math.floor(S / D) + 1); X.length = Y.length = Math.min(X.length, n); const a = [X[X.length - 1], Y[Y.length - 1]], h = muki(S), l = Math.hypot(x - a[0], y - a[1]), r = Math.min(260, l * 0.7), c = [fuchi(a[0] + Math.cos(h) * r, 70, 1010), fuchi(a[1] + Math.sin(h) * r, 80, 800)];
    for (let i = 1; i <= 30; i++) { const u = i / 30, w = 1 - u; tasu(w * w * a[0] + 2 * u * w * c[0] + u * u * x, w * w * a[1] + 2 * u * w * c[1] + u * u * y); }
    S0 = naga(); sen = 1;
  }
  function hajime(x, y) { okiru(); tsunagu(x, y); q = [x, y]; hiku = true; kaita++; mode = 'sen'; machi = 0; env.play('kaze', 1.1); }
  function nuku(x, y) { const l = Math.hypot(x - q[0], y - q[1]), n = Math.min(60, Math.ceil(l / 5)); for (let i = 0; i < n; i++) { q[0] += (x - q[0]) * 0.16; q[1] += (y - q[1]) * 0.16; tasu(q[0], q[1]); } }
  function hanasu() {
    hiku = false; if (naga() - S0 > 420) return;
    let h = muki(naga(), 40), [x, y] = at(naga()); const w = Math.cos(h) * (430 - y) - Math.sin(h) * (540 - x) >= 0 ? 1 : -1;
    for (let i = 0; i < 168; i++) { h += w * D / 152; x += Math.cos(h) * D; y += Math.sin(h) * D; tasu(fuchi(x, 70, 1010), fuchi(y, 80, 820)); }
  }
  function kakomu() { okiru(); hiku = false; mode = 'kakomu'; machi = 0; const p = nameraka(KAKOMI); tsunagu(...p[0]); p.forEach((e) => tasu(...e)); sen = 0; }
  function susumu() { machi = 0; if (dan === 1) kakomu(); env.go(); }

  const e = (x, y, r, sx, sy, sw, sh, ox, oy, kx, ky) => {
    const m = e.kage ? [kage, 0.2, 13 * K, 21 * K] : [img, img.naturalWidth / W0, 0, 0]; g.setTransform(1, 0, 0, 1, x * K + m[2], y * K + m[3]); g.rotate(r); g.scale(kx * K, ky * K); g.drawImage(m[0], sx * m[1], sy * m[1], sw * m[1], sh * m[1], -ox, -oy, sw, sh);
  };
  const yure = (s, k) => { const a = 11 * iki * k; return [a * Math.sin(s / 84 - t * 4), a / 84 * Math.cos(s / 84 - t * 4)]; };
  const toko = (s, k) => { const [x, y] = at(s), h = muki(s), [o, r] = yure(s, k); return [x - Math.sin(h) * o, y + Math.cos(h) * o, h + r]; };
  function obi(p, w, iro) { const a = [], b = []; p.forEach(([x, y], i) => { const n = p[Math.min(p.length - 1, i + 1)], m = p[Math.max(0, i - 1)], l = Math.hypot(n[0] - m[0], n[1] - m[1]) || 1, u = w * (1 - 0.8 * i / (p.length - 1)) / 2; a.push([x - (n[1] - m[1]) / l * u, y + (n[0] - m[0]) / l * u]); b.unshift([x + (n[1] - m[1]) / l * u, y - (n[0] - m[0]) / l * u]); }); g.beginPath(); for (const [x, y] of a.concat(b)) g.lineTo(x, y); g.closePath(); g.fillStyle = iro; g.fill(); }
  function draw() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, N, N); const stage = () => g.setTransform(K, 0, 0, K, 0, 0), k = clamp(gap / 108, 0.52, 0.84), P = [], o = S - ATAMA - (KAZU - 1) * gap;
    for (let i = 0; i < KAZU; i++) { const s = S - ATAMA - i * gap; P.push([...toko(s, ss(0, 5, i + 1)), k * (1 - 0.17 * (0.5 + 0.5 * Math.sin(t * 5.2 + i * 0.9)) * iki)]); }
    const A = toko(S, 0.3), sh = k * 0.62 + 0.2, shippo = [[], [], []], z0 = P[KAZU - 1], nb = 14 * clamp(o / 240, 0.12, 1); let hx = z0[0], hy = z0[1], hh = z0[2];
    for (let i = 0; i < 18; i++) { if (i) { const m = muki(Math.max(0, o - i * 14)) - hh; hh += clamp(Math.atan2(Math.sin(m), Math.cos(m)), -0.13, 0.13); } const u = i / 17; shippo.forEach((p, j) => { const n = j - 1, w = n * (6 + u * 24) + Math.sin(i * 0.5 - t * 5.5 + n) * 13 * u * iki; p.push([hx - Math.sin(hh) * w, hy + Math.cos(hh) * w]); }); hx -= Math.cos(hh) * nb; hy -= Math.sin(hh) * nb; }
    for (const kg2 of [1, 0]) {
      e.kage = kg2; stage();
      if (kg2) { g.translate(13, 21); g.globalAlpha = 0.2; for (const p of shippo) obi(p, 15, '#123f66'); g.globalAlpha = 0.26; } else {
        if (sen > 0.01) { g.strokeStyle = '#ffffff'; g.lineCap = 'round'; g.lineWidth = 7; g.setLineDash([1, 19]); g.globalAlpha = sen * 0.95; g.beginPath(); for (let i = Math.max(0, Math.floor(S0 / D)); i < X.length; i += 2) g.lineTo(X[i], Y[i]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
        const z = z0, T = d.te; g.strokeStyle = '#fffaf0'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(...T); g.quadraticCurveTo((T[0] + z[0]) / 2 + 20, (T[1] + z[1]) / 2 + 50 + Math.sin(t * 2) * 6 * iki, z[0], z[1]); for (let i = KAZU - 2; i >= 0; i--) g.lineTo(P[i][0], P[i][1]); g.lineTo(A[0], A[1]); g.stroke();
        shippo.forEach((p, i) => obi(p, 15, ['#d8352c', '#f2b93e', '#fffaf0'][i]));
      }
      for (let i = KAZU - 1; i >= 0; i--) { const [x, y, h, kx] = P[i], c = i % 12; e(x, y, h + Math.PI / 2, (c % 6) * CW, Math.floor(c / 6) * CH, CW, CH, CX, CY, kx, k); }
      if (!kg2) hige(A, sh);
      const f = Math.abs(ue) < 0.2 ? Math.sign(ue) * 0.2 : ue; e(A[0], A[1], A[2], RX, RY, RW, RH, RU, RV, sh, sh * f); g.globalAlpha = 1;
    }
  }
  function hige([x, y, h], s) { g.setTransform(K, 0, 0, K, 0, 0); const f = Math.sign(ue) || 1, nx = x + Math.cos(h) * 150 * s - Math.sin(h) * -18 * s * f, ny = y + Math.sin(h) * 150 * s + Math.cos(h) * -18 * s * f; for (const n of [-1, 1]) obi(Array.from({ length: 15 }, (_, i) => { const u = i / 14, b = 190 * s * u, w = f * (n < 0 ? -1 : 0.9) * (70 * s * Math.sin(u * 2.4)) + Math.sin(u * 5 - t * 6 + n) * 14 * u * iki; return [nx - Math.cos(h) * b - Math.sin(h) * w, ny - Math.sin(h) * b + Math.cos(h) * w]; }), 9 * s + 2, '#f2b93e'); }

  function okiru() { saigo = performance.now(); if (!raf && ok) { prev = saigo; raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = requestAnimationFrame(tick); if (now - prev < (mode ? 30 : 40)) return;
    const dt = Math.min(0.05, (now - prev) / 1000), nokori = naga() - S; prev = now; t += dt;
    v += (clamp(nokori * 2.9, nokori > 30 ? 200 : 0, mode === 'kakomu' ? 1500 : 2500) - v) * (1 - Math.exp(-dt * 7)); S = Math.min(naga(), S + v * dt);
    const hiroi = clamp((S - S0 - ATAMA) / (KAZU - 1), G0, G1); gap = hiroi > gap ? Math.min(hiroi, gap + dt * 130) : mix(gap, hiroi, 1 - Math.exp(-dt * 4));
    const c = Math.cos(muki(S)); if (Math.abs(c) > 0.16) ue = mix(ue, Math.sign(c), 1 - Math.exp(-dt * 11));
    if (mode !== 'sen' || machi) sen = Math.max(0, sen - dt * 1.1);
    if (mode === 'sen' && !hiku && !machi && nokori < 40) { machi = now + 1500; env.play('kirarin'); const [x, y] = at(S); if (env.tsubu) env.tsubu.emit({ fx: 'kira', x: x / 10.8, y: y / 10.8, w: 26, h: 20, n: 10 }); }
    if (machi && now > machi) susumu();
    iki = 1 - ss(26, 30, (now - saigo) / 1000) * (mode === 'sen' ? 0 : 1); draw(); if (iki <= 0) { cancelAnimationFrame(raf); raf = 0; }
  }
  nameraka([d.te, [400, 786], [530, 690], [640, 540], [740, 380], [850, 262], [930, 214]]).forEach((p) => tasu(...p)); S = naga(); S0 = S - ATAMA - (KAZU - 1) * G0;
  const yomu = (i) => i.decode().catch(() => new Promise((r) => { i.onload = i.onerror = r; i.src = i.src; }));
  yomu(img).then(() => {
    if (!img.naturalWidth) return; ok = true; kg.drawImage(img, 0, 0, kage.width, kage.height); kg.globalCompositeOperation = 'source-in'; kg.fillStyle = '#123f66'; kg.fillRect(0, 0, kage.width, kage.height);
    draw(); if (!env.reduced) okiru();
  });
  return {
    ready(step) { dan = step; kaita = 0; mode = mode === 'sen' ? 'ato' : mode; machi = 0; },
    down() { okiru(); },
    move(step, x, y) { if (!ok || mode === 'kakomu') return; const px = fuchi(x * 10.8, 70, 1010), py = fuchi(y * 10.8, 80, 820); if (!hiku) { if (kaita >= 2) return; hajime(px, py); } nuku(px, py); },
    up(step, x, y, was) { if (hiku) hanasu(); return was; },
    auto(step) { okiru(); if (hiku) hanasu(); if (mode === 'sen') return; if (step === 1 || !ok) { susumu(); return; } const p = nameraka(TEHON); kaita = 2; mode = 'sen'; env.play('kaze', 1.1); tsunagu(...p[0]); p.forEach((c) => tasu(...c)); },
    finish() { const p = nameraka(KAKOMI); X = []; Y = []; tasu(...d.te); p.forEach((c) => tasu(...c)); S = naga(); gap = (S - ATAMA - 120) / (KAZU - 1); ue = -1; sen = 0; iki = 0; mode = 'kakomu'; cancelAnimationFrame(raf); raf = 0; if (ok) draw(); },
  };
}
