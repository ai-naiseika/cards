const R = 390, Q = 1.25, OUT = 864, K = OUT / 1080, DEG = Math.PI / 180, A0 = -112.5, NCUT = 3;
const CELL = 4, GW = 80, GH = 102, GX = -160, GY = -404;
const FOLD = [{ s: [0, 1], f: [1, 2], n: 3 }, { s: [0, 2], f: [2, 4], n: 2 }, { s: [0, 4], f: [4, 8], n: 1 }];
const VIEW = [[1.72, -90, 0.6], [1.42, -67.5, 0.56], [1.14, -22.5, 0.4], [1, 0, 0]].map(([s, a, r]) => [s, 540 - s * r * R * Math.cos(a * DEG), 500 + (s - 1) * 60 - s * r * R * Math.sin(a * DEG)]);
const ease = (u) => u * u * (3 - 2 * u), mix = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pol = (r, a) => [Math.cos((A0 + a) * DEG) * r * R, Math.sin((A0 + a) * DEG) * r * R];
const TEHON = [
  [[0.80, -2], [0.75, 12], [0.64, 17], [0.55, 11], [0.52, -2]],
  [[1.05, 44], [0.93, 34], [0.84, 30], [0.90, 22], [1.05, 14]],
  [[0.60, 47], [0.54, 34], [0.43, 27], [0.36, 33], [0.31, 47]],
].map((p) => p.map(([r, a]) => pol(r, a)));

export function create(env) {
  const d = env.d || {}, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const D = Math.round(R * 2 * Q), [view, g] = sheet(OUT, OUT), [M, mg] = sheet(D, D), [P, pg] = sheet(D, D), [white, wg] = sheet(D, D), [red, rg] = sheet(D, D), [low, lg] = sheet(GW, GH);
  const box = document.createElement('div'); box.className = 'layer full'; view.className = 'nuri'; box.appendChild(view);
  const mae = env.layers[d.mae]; env.stage.insertBefore(box, mae && mae.parentElement === env.stage ? mae : null);
  let seed = 20270101; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

  function washi(c, base, hi, lo) {
    const t = c; t.fillStyle = base; t.fillRect(0, 0, D, D);
    const gr = t.createRadialGradient(D * 0.36, D * 0.3, D * 0.05, D / 2, D / 2, D * 0.62); gr.addColorStop(0, hi); gr.addColorStop(1, lo); t.fillStyle = gr; t.fillRect(0, 0, D, D);
    for (let i = 0; i < 620; i++) { const x = rnd() * D, y = rnd() * D, a = rnd() * 7, l = 6 + rnd() * 30; t.strokeStyle = rnd() < 0.55 ? 'rgba(255,255,255,.13)' : 'rgba(90,20,10,.07)'; t.lineWidth = 0.7 + rnd(); t.beginPath(); t.moveTo(x, y); t.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 3, y + Math.sin(a) * l * 0.5 - 3, x + Math.cos(a + 0.4) * l, y + Math.sin(a + 0.4) * l); t.stroke(); }
    for (let k = 0; k < 8; k++) { const a = (A0 + k * 45) * DEG; for (const [o, col] of [[-1.4, 'rgba(255,255,255,.28)'], [1.4, 'rgba(60,0,0,.2)']]) { t.strokeStyle = col; t.lineWidth = 1.6; t.beginPath(); t.moveTo(D / 2 - Math.sin(a) * o, D / 2 + Math.cos(a) * o); t.lineTo(D / 2 + Math.cos(a) * D - Math.sin(a) * o, D / 2 + Math.sin(a) * D + Math.cos(a) * o); t.stroke(); } }
  }
  washi(wg, '#f7f1e6', 'rgba(255,255,255,.75)', 'rgba(196,176,150,.22)');
  washi(rg, '#c51d2c', 'rgba(255,110,90,.34)', 'rgba(90,0,20,.30)');
  const wedge = (c, a, b, r, e) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, (A0 + a * 45 - e) * DEG, (A0 + b * 45 + e) * DEG); c.closePath(); };
  mg.setTransform(Q, 0, 0, Q, D / 2, D / 2); wedge(mg, 0, 1, R, 0.35); mg.fill();
  const [face, fg] = sheet(D, D), [back, bg] = sheet(D, D);
  function compose() {
    pg.setTransform(1, 0, 0, 1, 0, 0); pg.clearRect(0, 0, D, D);
    for (let k = 0; k < 8; k++) { pg.setTransform(1, 0, 0, 1, D / 2, D / 2); pg.rotate(k * 45 * DEG); if (k % 2) pg.scale(-1, 1); pg.drawImage(M, -D / 2, -D / 2); }
    for (const [c, tex] of [[fg, red], [bg, white]]) { c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, D, D); c.drawImage(P, 0, 0); c.globalCompositeOperation = 'source-in'; c.drawImage(tex, 0, 0); }
  }

  const round = (p) => { for (let n = 0; n < 2; n++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const [a, b] = [p[i], p[i + 1]]; q.push([mix(a[0], b[0], 0.25), mix(a[1], b[1], 0.25)], [mix(a[0], b[0], 0.75), mix(a[1], b[1], 0.75)]); } q.push(p[p.length - 1]); p = q; } return p; };
  const trace = (c, p) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };
  function nokori() {
    lg.setTransform(1, 0, 0, 1, 0, 0); lg.clearRect(0, 0, GW, GH); lg.setTransform(1 / CELL, 0, 0, 1 / CELL, -GX / CELL, -GY / CELL); lg.drawImage(M, -D / 2 / Q, -D / 2 / Q, D / Q, D / Q);
    const im = lg.getImageData(0, 0, GW, GH), n = GW * GH, id = new Int16Array(n); let best = null, k = 0;
    for (let i = 0; i < n; i++) {
      if (id[i] || im.data[i * 4 + 3] < 120) continue;
      const q = [i]; id[i] = ++k; let l = 0, r = 0;
      for (let h = 0; h < q.length; h++) {
        const c = q[h], x = c % GW, y = (c - x) / GW, a = Math.atan2(GY + (y + 0.5) * CELL, GX + (x + 0.5) * CELL) / DEG - A0;
        if (a < 3) l++; if (a > 42) r++;
        for (const [m, ok] of [[c - 1, x > 0], [c + 1, x < GW - 1], [c - GW, y > 0], [c + GW, y < GH - 1]]) if (ok && !id[m] && im.data[m * 4 + 3] >= 120) { id[m] = k; q.push(m); }
      }
      if (!best || q.length > best.q.length) best = { q, l, r, k };
    }
    if (!best || best.l < 8 || best.r < 8 || best.q.length < 1500) return false;
    if (k > 1) {
      const o = lg.createImageData(GW, GH); for (const c of best.q) for (const m of [c, c - 1, c + 1, c - GW, c + GW]) if (m >= 0 && m < n) o.data[m * 4 + 3] = 255;
      lg.setTransform(1, 0, 0, 1, 0, 0); lg.putImageData(o, 0, 0);
      mg.globalCompositeOperation = 'destination-in'; mg.drawImage(low, GX, GY, GW * CELL, GH * CELL); mg.globalCompositeOperation = 'source-over';
    }
    return true;
  }
  const bits = [];
  function cut(raw) {
    const p = round(raw), [old, og] = sheet(D, D); og.drawImage(M, 0, 0);
    mg.globalCompositeOperation = 'destination-out'; mg.lineJoin = mg.lineCap = 'round';
    trace(mg, p); mg.closePath(); mg.fill(); trace(mg, p); mg.lineWidth = 9; mg.stroke();
    if (!nokori()) { mg.save(); mg.setTransform(1, 0, 0, 1, 0, 0); mg.globalCompositeOperation = 'copy'; mg.drawImage(old, 0, 0); mg.restore(); }
    mg.globalCompositeOperation = 'destination-out'; let run = 0;
    for (let i = 1; i < p.length; i++) {
      const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], l = Math.hypot(dx, dy) || 1; run += l;
      if (run < 15) continue;
      run = 0; for (const s of [-1, 1]) { mg.beginPath(); mg.arc(p[i][0] - dy / l * 17 * s, p[i][1] + dx / l * 17 * s, 3.4, 0, 7); mg.fill(); }
    }
    mg.globalCompositeOperation = 'source-over';
    const [b, h] = sheet(220, 280); h.setTransform(0.69, 0, 0, 0.69, 110, 280); h.drawImage(old, -R, -R, R * 2, R * 2); h.globalCompositeOperation = 'destination-out'; for (let n = 0; n < 4; n++) h.drawImage(M, -R, -R, R * 2, R * 2); h.globalCompositeOperation = 'source-atop'; h.drawImage(white, -R, -R, R * 2, R * 2);
    const m = p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]);
    bits.push({ b, m, x: 0, y: 0, vx: (rnd() - 0.5) * 90, vy: -60, r: 0, vr: (rnd() - 0.5) * 3, t: 0 });
    cuts++; compose(); env.play('chokin'); run2();
  }

  const petal = (a, r0, r1, w) => { const c = Math.cos(a), s = Math.sin(a), m = r0 + (r1 - r0) * 0.62; mg.moveTo(c * r0, s * r0); mg.quadraticCurveTo(c * m - s * w, s * m + c * w, c * r1, s * r1); mg.quadraticCurveTo(c * m + s * w, s * m - c * w, c * r0, s * r0); };
  function punch(x, y, r, n) {
    const a = Math.atan2(y, x), q = r * 0.86; mg.save(); mg.translate(x, y); mg.rotate(a); mg.globalCompositeOperation = 'destination-out'; mg.beginPath();
    if (r > 27) { const k = n % 2 ? 6 : 8; for (let i = 0; i < k; i++) petal(i * Math.PI * 2 / k, q * 0.3, q, q * (k > 6 ? 0.3 : 0.42)); mg.moveTo(q * 0.14, 0); mg.arc(0, 0, q * 0.14, 0, 7); }
    else if (r > 14) { petal(0, -q, q, q * 0.95); }
    else if (r > 8) { mg.moveTo(q, 0); mg.lineTo(0, q * 0.62); mg.lineTo(-q, 0); mg.lineTo(0, -q * 0.62); mg.closePath(); }
    else mg.arc(0, 0, q * 0.8, 0, 7);
    mg.fill(); mg.restore();
  }
  function fuchi() { mg.globalCompositeOperation = 'destination-in'; mg.beginPath(); mg.moveTo(0, 0); for (let i = -2; i <= 122; i++) { const a = (A0 + i * 45 / 120) * DEG, r = R - 13 + 12 * Math.abs(Math.sin(i / 120 * Math.PI * 4)); mg.lineTo(Math.cos(a) * r, Math.sin(a) * r); } mg.closePath(); mg.fill(); mg.globalCompositeOperation = 'source-over'; }
  function sukashi() {
    const n = 150, u = 2 * R / n, [c, x] = sheet(n, n); x.drawImage(P, 0, 0, n, n);
    const im = x.getImageData(0, 0, n, n).data, on = (i, j) => i >= 0 && j >= 0 && i < n && j < n && im[(j * n + i) * 4 + 3] > 128, out = [], pts = [], list = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (!on(i, j) && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1))) out.push((i + 0.5) * u - R, (j + 0.5) * u - R);
    const ax = (k) => [Math.cos((A0 + k) * DEG), Math.sin((A0 + k) * DEG)], F0 = ax(0), F1 = ax(45), off = (p, f) => p[1] * f[0] - p[0] * f[1];
    const add = (p, lim) => { let d = 1e9; for (let k = 0; k < out.length; k += 2) { const a = out[k] - p[0], b = out[k + 1] - p[1], q = a * a + b * b; if (q < d) d = q; } d = Math.sqrt(d) - 5; if (d > 6) pts.push({ p, d, lim }); };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const p = [(i + 0.5) * u - R, (j + 0.5) * u - R], a = off(p, F0), b = -off(p, F1); if (a > 6 && b > 6 && p[1] < 0 && on(i, j)) add(p, Math.min(a, b) - 3); }
    for (const f of [F0, F1]) for (let r = 0; r < R; r += 5) add([f[0] * r, f[1] * r], 60);
    const mir = (p, f) => { const k = 2 * (p[0] * f[0] + p[1] * f[1]); return [k * f[0] - p[0], k * f[1] - p[1]]; };
    for (let k = 0; k < 26; k++) {
      let b = null, v = 6.5; for (const q of pts) { const r = Math.min(q.d, q.lim, 44); if (r > v) { v = r; b = q; } }
      if (!b) break;
      list.push([b.p[0], b.p[1], v]);
      for (const m of [b.p, mir(b.p, F0), mir(b.p, F1)]) for (const q of pts) q.d = Math.min(q.d, Math.hypot(q.p[0] - m[0], q.p[1] - m[1]) - v - 4);
    }
    return list;
  }
  function kazaru(end) {
    fuchi(); compose(); const list = sukashi(); let k = 0;
    if (!end) { for (const [x, y, r] of list) punch(x, y, r, k++); compose(); return; }
    const go = () => { if (k >= list.length) { setTimeout(end, 420); return; } for (let i = 0; i < 3 && k < list.length; i++) { const [x, y, r] = list[k]; punch(x, y, r, k++); } compose(); env.play('hasami', 1 + k * 0.015); run2(); setTimeout(go, 95); };
    setTimeout(go, 380);
  }

  let t = 0, cuts = 0, pen = null, raf = 0, last = 0, jobs = [];
  const eye = () => { const i = Math.min(2, Math.floor(t)), u = ease(clamp(t - i, 0, 1)); return VIEW[i].map((v, k) => mix(v, VIEW[i + 1][k], u)); };
  function part(img, range, tf, shade, sh) {
    g.save(); if (tf) g.transform(...tf);
    wedge(g, range[0], range[1], R + 6, range[1] - range[0] > 7 ? 0 : 0.35);
    if (sh) { g.save(); g.shadowColor = 'rgba(4,8,20,.5)'; g.shadowBlur = sh * K; g.shadowOffsetX = sh * 0.25 * K; g.shadowOffsetY = sh * 0.6 * K; g.clip(); g.drawImage(img, -R, -R, R * 2, R * 2); g.restore(); } else { g.clip(); g.drawImage(img, -R, -R, R * 2, R * 2); }
    if (shade > 0.01) { g.clip(); g.globalAlpha = shade; g.drawImage(P, -R, -R, R * 2, R * 2); }
    g.restore();
  }
  function draw() {
    const [s, cx, cy] = eye(), i = Math.min(2, Math.floor(t)), u = clamp(t - i, 0, 1), F = FOLD[i], c = -Math.cos(Math.PI * ease(u));
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, OUT, OUT); g.setTransform(K * s, 0, 0, K * s, K * cx, K * cy);
    g.save(); g.globalAlpha = 0.34; g.filter = 'none'; for (const o of [5, 9, 13]) { g.save(); g.translate(o * 0.5 / s, o / s); g.globalAlpha = 0.16; wedge(g, F.s[0], F.s[1], R + 6, 0); g.clip(); g.drawImage(P, -R, -R, R * 2, R * 2); g.restore(); } g.restore();
    const a = (A0 + F.f[0] * 45) * DEG, cs = Math.cos(a), sn = Math.sin(a), tf = [cs * cs + c * sn * sn, (1 - c) * cs * sn, (1 - c) * cs * sn, sn * sn + c * cs * cs, 0, 0], inside = i === 2;
    if (t >= 3) { part(face, [0, 8], null, 0, 0); }
    else {
      for (let n = F.n * 2; n > 0; n--) { g.save(); g.rotate(n * 0.0032); g.translate(n * 0.7 / s, n * 1.5 / s); part(back, F.s, null, n % 2 ? 0.34 : 0.1, 0); g.restore(); }
      part(inside ? face : back, F.s, null, inside ? 0.12 * (1 - u) : 0, 0);
      part(inside && c > 0 ? face : back, F.f, tf, 0.34 * (1 - Math.abs(c)) + (inside && c <= 0 ? 0.02 : 0), 16 * (1 - Math.abs(c)) + 3);
    }
    for (const b of bits) { g.save(); g.setTransform(K, 0, 0, K, 0, 0); g.globalAlpha = clamp(2.4 - b.t * 1.6, 0, 1); g.translate(cx + b.m[0] * s + b.x, cy + b.m[1] * s + b.y); g.rotate(b.r); g.scale(1, Math.cos(b.t * 5) * 0.3 + 0.7); g.translate(-b.m[0] * s, -b.m[1] * s); g.drawImage(b.b, -110 / 0.69 * s, -280 / 0.69 * s, 220 / 0.69 * s, 280 / 0.69 * s); g.restore(); }
    if (pen) scissors(s);
  }
  function scissors(s) {
    const p = pen.p, e = p[p.length - 1], b = p[Math.max(0, p.length - 4)], a = p.length > 1 ? Math.atan2(e[1] - b[1], e[0] - b[0]) : -1.2, op = 0.05 + 0.1 * Math.abs(Math.sin(pen.len * 0.09));
    g.save(); trace(g, p); g.lineWidth = 2.4 / s; g.strokeStyle = 'rgba(150,20,34,.85)'; g.stroke();
    g.translate(e[0], e[1]); g.rotate(a); g.scale(1 / s, 1 / s); g.shadowColor = 'rgba(4,8,20,.45)'; g.shadowBlur = 8; g.shadowOffsetY = 7;
    for (const m of [-1, 1]) { g.save(); g.rotate(op * m); g.fillStyle = m < 0 ? '#8d98a6' : '#c9d2dc'; g.beginPath(); g.moveTo(4, 0); g.lineTo(-66, m * 13); g.lineTo(-80, m * 12); g.lineTo(-76, m * 3); g.closePath(); g.fill(); g.restore(); }
    g.lineWidth = 10; g.lineCap = 'round'; g.strokeStyle = '#2b3038'; g.beginPath(); g.moveTo(-76, -9); g.bezierCurveTo(-120, -24, -190, -32, -196, 0); g.bezierCurveTo(-190, 32, -120, 24, -76, 9); g.stroke();
    g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.moveTo(-84, -13); g.bezierCurveTo(-124, -26, -184, -32, -194, -6); g.stroke(); g.restore();
  }
  function run2() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = 0; const dt = Math.min(0.05, (now - last) / 1000); last = now;
    for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.t += dt; b.vy += 900 * dt; b.vy *= 1 - 1.1 * dt; b.x += (b.vx + Math.sin(b.t * 6) * 60) * dt; b.y += b.vy * dt; b.r += b.vr * dt; if (b.t > 1.5) bits.splice(i, 1); }
    jobs = jobs.filter((j) => { j.t += dt; const u = clamp(j.t / j.d, 0, 1); j.f(u); if (u >= 1 && j.end) j.end(); return u < 1; });
    draw(); if (bits.length || jobs.length) run2();
  }
  const job = (dur, f, end) => { jobs.push({ t: 0, d: dur, f, end }); run2(); };
  const toPaper = (x, y) => { const [s, cx, cy] = eye(); return [(x * 10.8 - cx) / s, (y * 10.8 - cy) / s]; };

  function tehon() {
    if (cuts >= NCUT) { kazaru(() => env.go()); return; }
    const p = round(TEHON[cuts]); env.play('hasami');
    job(0.62, (u) => { const n = Math.max(2, Math.round(p.length * u)); pen = { p: p.slice(0, n), len: n * 9 }; }, () => { pen = null; const q = TEHON[cuts]; cut(q); setTimeout(tehon, 420); });
  }
  let t0 = 0, from = null;
  function hiraku() {
    const a = t, dur = (3 - a) * 0.78; let said = Math.floor(a);
    job(dur, (u) => { const v = a + (3 - a) * u; t = Math.min(3, v); if (Math.floor(v) > said) { said = Math.floor(v); if (v < 2.99) env.play('paper', 1 + said * 0.12); } }, () => {
      t = 3; if (env.tsubu) env.tsubu.emit({ fx: 'kin', x: 50, y: 46, w: 60, h: 60, n: 26 });
      env.go();
    });
    env.play('paper');
  }
  compose(); draw();
  return {
    ready() {},
    down(step, x, y) { if (step === d.kiru) pen = cuts < NCUT ? { p: [toPaper(x, y)], len: 0 } : null; else { from = [x, y]; t0 = t; } },
    move(step, x, y) {
      if (step === d.hiraku) { if (!from) return; t = clamp(t0 + Math.hypot(x - from[0], y - from[1]) / 16, 0, 2.9); if (!raf) run2(); return; }
      if (!pen) return;
      const q = toPaper(x, y), e = pen.p[pen.p.length - 1], l = Math.hypot(q[0] - e[0], q[1] - e[1]); if (l < 5) return;
      if (Math.floor((pen.len + l) / 70) > Math.floor(pen.len / 70)) env.play('hasami');
      pen.p.push(q); pen.len += l; run2();
    },
    up(step, x, y, was) {
      if (step === d.hiraku) { const on = from && was; from = null; if (!on) return false; if (t > 0.55) hiraku(); else { const a = t; job(0.35, (u) => { t = a * (1 - ease(u)); }); } return true; }
      const p = pen; pen = null; if (!p || !was) { draw(); return false; }
      if (p.len < 40) { draw(); return true; }
      cut(p.p);
      if (cuts >= NCUT) kazaru(() => env.go()); else env.fuda({ ji: 'あと' + (NCUT - cuts) + '回', s: '好きな形に、切ってみて', x: 50, y: 16 });
      return true;
    },
    auto(step) { pen = null; if (step === d.kiru) tehon(); else hiraku(); },
    finish() { while (cuts < NCUT) cut(TEHON[cuts]); kazaru(); bits.length = 0; jobs = []; t = 3; draw(); },
  };
}
