const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, [VX, VY] = d.hi, [TX, TY] = d.t, [KX, KY] = d.k, TB = d.tb, [NX, NY] = d.n, Q = 0.46, M0 = [-1, 0.62], SY = 430, SS = 0.75, YUBI = 290;
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
  const layer = (c, box, mae) => { const e = document.createElement('div'); e.className = 'layer full'; c.className = 'nuri'; c.style.left = box[0] / 10.8 + '%'; c.style.top = box[1] / 10.8 + '%'; c.style.width = box[2] / 10.8 + '%'; c.style.height = box[3] / 10.8 + '%'; e.appendChild(c); env.stage.insertBefore(e, env.layers[mae] || null); return e; };
  const KR = [370, 130, 580, 620], [kage, sg] = sheet(1080 * SS, (1080 - SY) * SS), [kake, kg] = sheet(KR[2], KR[3]), ito = document.createElement('div'); layer(kage, [0, SY, 1080, 1080 - SY], 'tako');
  { const e = document.createElement('div'); e.className = 'layer full'; Object.assign(ito.style, { position: 'absolute', left: d.te[0] / 10.8 + '%', top: d.te[1] / 10.8 + '%', height: '1px', background: 'rgba(50,60,110,.75)', transformOrigin: '0 50%' }); e.appendChild(ito); env.stage.insertBefore(e, env.layers.tako); }
  layer(kake, KR, 'fuda'); const TA = env.layers.tako;

  let sd = 4711; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const N = NX * NY, okuyuki = Array.from({ length: N }, (_, i) => ((i * 13 + 5) % N + 0.2 + R() * 0.6) / N * 2 - 1), P = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const at = (a, b) => { const k = (b * (NX + 1) + a) * 2; return [d.ten[k], d.ten[k + 1]]; }, p = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], X = p.map((q) => q[0]), Y = p.map((q) => q[1]), x0 = Math.min(...X) - 3, y0 = Math.min(...Y) - 3, w = Math.max(...X) + 3 - x0, h = Math.max(...Y) + 3 - y0, c = okuyuki[j * NX + i], cx = x0 + w / 2, cy = y0 + h / 2, q = Q + c * 0.06;
    P.push({ p, x0, y0, w, h, c, cx, cy, kx: VX + (cx - VX) * q, ky: VY + (cy - VY) * q, s: q, jun: (cx - TB[0]) / TB[2] });
  }
  function kiru(img) {
    for (const o of P) {
      const [a, g] = sheet(o.w, o.h), [b, u] = sheet(o.w, o.h); g.beginPath(); o.p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0] - o.x0 + Math.sign(q[0] - o.cx) * 0.4, q[1] - o.y0 + Math.sign(q[1] - o.cy) * 0.4)); g.closePath(); g.clip(); g.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, TB[0] - o.x0, TB[1] - o.y0, TB[2], TB[3]);
      u.drawImage(a, 0, 0); u.globalCompositeOperation = 'lighter'; u.globalAlpha = 0.55; u.drawImage(a, 0, 0); o.kage = a; o.hikaru = b;
    }
  }

  let ok = false, raf = 0, last = 0, m = M0.slice(), mato = M0.slice(), drag = null, saki = null, done = false, pika = -1, oto = 5, owatta = false;
  const enn = (v) => Math.hypot(v[0], v[1]), yose = (v) => { const r = enn(v), k = r < 0.36 ? clamp((r - 0.12) / 0.24, 0, 1) : 1; return [v[0] * k, v[1] * k]; };
  let ima = null;
  function draw(t) {
    const now = moji(); if (now !== ima && now.complete && now.naturalWidth) { ima = now; kiru(now); }
    if (!ima) return;
    const w = done ? ss(0, 0.5, enn(m)) : 1, mx = m[0] + Math.sin(t * 1.1) * 0.03 * w, my = m[1] + Math.cos(t * 0.83) * 0.026 * w, dx = mx * 130, dy = my * 130, rot = mx * 13 + Math.sin(t * 0.7) * 0.8 * w, C = Math.cos(rot * Math.PI / 180), S = Math.sin(rot * Math.PI / 180);
    TA.style.translate = (dx / d.kb[2] * 100).toFixed(2) + '% ' + (dy / d.kb[3] * 100).toFixed(2) + '%'; TA.style.rotate = rot.toFixed(2) + 'deg';
    const bx = KX + dx - S * 60 - d.te[0], by = KY + dy + C * 60 - d.te[1]; ito.style.width = (Math.hypot(bx, by) / 10.8).toFixed(2) + '%'; ito.style.transform = 'rotate(' + Math.atan2(by, bx).toFixed(4) + 'rad)';
    sg.setTransform(SS, 0, 0, SS, 0, -SY * SS); sg.clearRect(0, SY, 1080, 1080 - SY); kg.setTransform(1, 0, 0, 1, -KR[0], -KR[1]); kg.clearRect(KR[0], KR[1], KR[2], KR[3]);
    sg.beginPath(); for (let i = 0; i < 6; i++) { const a = d.hex[i * 2] * 2.1, b = d.hex[i * 2 + 1] * 1.24; sg[i ? 'lineTo' : 'moveTo'](TX + mx * 60 + a * C - b * S, TY + my * 60 + (a * S + b * C)); } sg.closePath(); sg.fillStyle = 'rgba(84,112,190,.11)'; sg.fill(); sg.strokeStyle = 'rgba(60,84,160,.15)'; sg.lineWidth = 9; sg.lineJoin = 'round'; sg.stroke();
    for (const o of P) {
      const f = pika < 0 ? 0 : Math.max(0, 1 - Math.abs(pika - 0.16 - o.jun * 0.9) / 0.16), x = o.x0 + mx * (60 + o.c * 270), y = o.y0 + my * (60 + o.c * 270); if (!owatta) sg.drawImage(o.kage, x, y);
      const u = o.kx - KX + mx * o.c * 24, v = o.ky - KY + my * o.c * 24, X = KX + dx + u * C - v * S, Y = KY + dy + u * S + v * C, q = o.s * (1 + f * 0.25); kg.setTransform(C * q, S * q, -S * q, C * q, X - KR[0], Y - KR[1]); kg.drawImage(o.hikaru, -o.w / 2, -o.h / 2);
      if (f > 0) { sg.globalCompositeOperation = kg.globalCompositeOperation = 'lighter'; sg.globalAlpha = f * 0.8; kg.globalAlpha = f; sg.drawImage(o.hikaru, x, y); kg.drawImage(o.hikaru, -o.w / 2, -o.h / 2); sg.globalCompositeOperation = kg.globalCompositeOperation = 'source-over'; sg.globalAlpha = kg.globalAlpha = 1; }
    }
  }
  function pitari() { if (done) return; done = true; drag = null; saki = null; mato = [0, 0]; env.play('kachi', 1.1); }
  function koma(now) {
    raf = 0; const dt = clamp((now - last) / 1000, 0, 0.06); last = now;
    if (saki) { saki.u = Math.min(1, saki.u + dt / saki.s); const e = ss(0, 1, saki.u); mato = [mix(saki.a[0], saki.b[0], e), mix(saki.a[1], saki.b[1], e)]; if (saki.u >= 1) { const f = saki.f; saki = null; f(); } }
    const g = yose(mato), k = 1 - Math.exp(-dt * (done ? 11 : 15)); m = [m[0] + (g[0] - m[0]) * k, m[1] + (g[1] - m[1]) * k];
    const r = enn(m), o = r > 0.85 ? 5 : r > 0.65 ? 4 : r > 0.46 ? 3 : r > 0.3 ? 2 : r > 0.16 ? 1 : 0; if (o < oto && !done) env.play('chin', [1.68, 1.5, 1.26, 1.12, 1][o]); oto = o;
    if (done && pika < 0 && r < 0.006) { m = [0, 0]; pika = 0; env.play('garasu', 1); env.go(); }
    if (pika >= 0 && pika < 1.4) { const a = Math.floor(pika / 0.28); pika += dt; if (Math.floor(pika / 0.28) > a && a < 4) env.play('chin', [1, 1.12, 1.26, 1.5][a]); if (pika >= 1.4) owatta = true; }
    draw(now / 1000); tsugi();
  }
  function tsugi() { if (raf || env.reduced || !ok || owatta) return; raf = 1; setTimeout(() => requestAnimationFrame(koma), drag || saki || done ? 20 : 66); }
  const moji = () => { const a = [...env.layers.moji.querySelectorAll('img')]; return a.find((i) => !i.hidden) || a[0]; };
  moji().decode().catch(() => {}).then(() => { ok = true; last = performance.now(); draw(last / 1000); tsugi(); });
  const ato = (step, hanasu) => { if (done) return; const r = enn(mato), e = r < 0.14 || (hanasu && step === 1 && r < 0.3); if (step === 0 && (e || (hanasu && r < 0.62))) env.go(); if (e) pitari(); };
  return {
    down(step, x, y) { if (done || saki) return; drag = [x * 10.8, y * 10.8, mato[0], mato[1]]; },
    move(step, x, y) { if (!drag || done || saki) return; mato = [clamp(drag[2] + (x * 10.8 - drag[0]) / YUBI, -1.5, 1), clamp(drag[3] + (y * 10.8 - drag[1]) / YUBI, -0.9, 1.1)]; ato(step); },
    up(step, x, y, was) { const on = !!drag; drag = null; if (on && was) ato(step, true); return on && was; },
    auto(step) { drag = null; if (done || saki) return; saki = { a: mato.slice(), b: step ? [0, 0] : [M0[0] * 0.4, M0[1] * 0.4], u: 0, s: step ? 1.3 : 1.5, f: step ? pitari : () => env.go() }; },
    finish() { m = [0, 0]; mato = [0, 0]; done = owatta = true; if (ok) draw(0); },
  };
}
