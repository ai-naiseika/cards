const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

export function create(env) {
  const d = env.d, [RX, RY, RW, RH] = d.r, [HZ, F, H, D] = d.cam, [YT, YB] = d.y, HW = d.hw, T = d.t, A = d.a, NX = 34, NY = 11, MW = 272, MH = 88, Y0 = 880, FW = 540, FH = 90, SS = 0.2;
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const layer = (c, blend, box, mae) => { const e = document.createElement('div'); e.className = 'layer full'; if (c) { c.className = 'nuri'; if (box) { c.style.left = box[0] / 10.8 + '%'; c.style.top = box[1] / 10.8 + '%'; c.style.width = box[2] / 10.8 + '%'; c.style.height = box[3] / 10.8 + '%'; } e.appendChild(c); } if (blend) { e.style.mixBlendMode = 'screen'; e.style.mixBlendMode = blend; } env.stage.insertBefore(e, env.layers[mae] || null); return e; };
  const pic = (n) => env.layers[n].querySelector('img') || env.layers[n], G = pic('garasu'), BG = pic('bg'), NU = env.layers.nuno;
  const yoru = layer(null, 'multiply', null, 'garasu'); yoru.style.background = '#1c1e30';
  const [susu, sg] = sheet(RW, RH), [kata, kg] = sheet(MW, MH), [lit, lg] = sheet(MW, MH), [chii, cg] = sheet(MW, MH), [yuka, yg] = sheet(FW, FH), [suji, jg] = sheet(216, 216), [obi, og] = sheet(68, 5), [hokori, hg] = sheet(540, 540);
  layer(susu, '', d.r, 'moji'); layer(yuka, 'plus-lighter', [0, Y0, 1080, FH * 2], 'moji'); layer(suji, 'plus-lighter', null, 'moji'); layer(hokori, 'plus-lighter', null, 'nuno');

  const [kage, eg] = sheet(4, 130); { const q = eg.createLinearGradient(0, 0, 0, 130); q.addColorStop(0, '#fff'); q.addColorStop(0.42, '#55566a'); q.addColorStop(1, '#55566a'); eg.fillStyle = q; eg.fillRect(0, 0, 4, 130); }
  const ashimoto = layer(kage, 'multiply', [0, 820, 1080, 260], 'garasu'), sujiE = suji.parentNode; ashimoto.style.opacity = '0';

  let sd = 913; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  {
    sg.fillStyle = 'rgba(20,15,12,.935)'; sg.fillRect(0, 0, RW, RH); sg.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 60; i++) { const x = R() * RW, y = R() * RH, r = 24 + R() * 80, q = sg.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(0,0,0,.08)'); q.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = q; sg.fillRect(x - r, y - r, r * 2, r * 2); }
    sg.globalCompositeOperation = 'source-over'; for (let i = 0; i < 46; i++) { const x = R() * RW, w = 2 + R() * 12, h = RH * (0.2 + R() * 0.7), q = sg.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(8,6,5,.34)'); q.addColorStop(1, 'rgba(8,6,5,0)'); sg.fillStyle = q; sg.fillRect(x, 0, w, h); }
    for (let i = 0; i < 900; i++) { sg.fillStyle = R() < 0.6 ? 'rgba(6,5,4,.5)' : 'rgba(96,82,66,.28)'; sg.fillRect(R() * RW, R() * RH, 1 + R() * 2.4, 1 + R() * 2); }
  }
  const BR = 74, [fude, fg] = sheet(BR * 2, BR * 2); {
    const q = fg.createRadialGradient(BR, BR, BR * 0.45, BR, BR, BR); q.addColorStop(0, 'rgba(0,0,0,.62)'); q.addColorStop(0.75, 'rgba(0,0,0,.30)'); q.addColorStop(1, 'rgba(0,0,0,0)'); fg.fillStyle = q; fg.fillRect(0, 0, BR * 2, BR * 2);
    fg.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 70; i++) { fg.fillStyle = 'rgba(0,0,0,' + (0.15 + R() * 0.4).toFixed(2) + ')'; const a = R() * 6.28, r = BR * (0.5 + R() * 0.5); fg.beginPath(); fg.arc(BR + Math.cos(a) * r, BR + Math.sin(a) * r, 1.5 + R() * 4, 0, 7); fg.fill(); }
  }
  const cov = new Float32Array(NX * NY), iro = []; let sum = 0;
  const mote = Array.from({ length: 90 }, () => ({ x: (R() - 0.5) * 3.6, y: R() * 2.3, z: 0.1 + R() * 1.5, p: R() * 6.28, v: 0.4 + R() * 0.8, s: 0.6 + R() * 0.9 }));

  let ok = false, raf = 0, last = 0, yogore = true, drag = null, akari = 0, owari = 0, kyu = 0, atarashi = 0, pika = 1, saki = null, done = false, nx = 172, ny = 352, pend = false;
  const susumi = () => sum / (NX * NY);
  function fuku(x0, y0, x1, y1) {
    const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(l / 11)); kyu += l;
    for (let i = 1; i <= n; i++) {
      const x = mix(x0, x1, i / n) - RX, y = mix(y0, y1, i / n) - RY; if (x < -BR || y < -BR || x > RW + BR || y > RH + BR) continue;
      sg.globalCompositeOperation = 'destination-out'; sg.drawImage(fude, x - BR, y - BR); const k = MW / RW; kg.drawImage(fude, (x - BR) * k, (y - BR) * k, BR * 2 * k, BR * 2 * k);
      for (let j = 0; j < NY; j++) for (let m = 0; m < NX; m++) { const q = Math.hypot((m + 0.5) / NX * RW - x, (j + 0.5) / NY * RH - y); if (q < BR * 0.86) { const c = j * NX + m, b = cov[c]; cov[c] = Math.min(1, b + 0.34); sum += cov[c] - b; if (b < 0.5 && cov[c] >= 0.5) atarashi++; } }
    }
    yogore = true; if (kyu > 230) { kyu = 0; env.play('kyu', 0.9 + R() * 0.25); } if (atarashi > 11) { atarashi = 0; env.play('chin', [0.84, 1, 1.12, 1.26, 1.5, 1.68][Math.floor(susumi() * 5.9)]); }
  }
  function hikari() {
    lg.globalCompositeOperation = 'source-over'; lg.clearRect(0, 0, MW, MH); lg.drawImage(chii, 0, 0); lg.globalCompositeOperation = 'destination-in'; lg.drawImage(kata, 0, 0);
    yg.globalCompositeOperation = 'source-over'; yg.globalAlpha = 1; yg.fillStyle = '#000'; yg.fillRect(0, 0, FW, FH); yg.globalCompositeOperation = 'lighter';
    for (let j = 0; j < FH; j++) { const di = F * H / (Y0 + j * 2 + 1 - HZ), z = D - di, gy = (YT - z * T) / (YT - YB); if (gy < 0 || gy >= 1) continue; const s = F / di / 2, w = 2 * HW * s; yg.drawImage(lit, 0, gy * (MH - 1), MW, 1, 270 + (A * z - HW) * s, j, w, 1.3); }
    yg.globalCompositeOperation = 'lighter'; yg.globalAlpha = 0.85; yg.globalCompositeOperation = 'multiply'; const k = BG.naturalWidth / 1080; yg.drawImage(BG, 0, Y0 * k, BG.naturalWidth, FH * 2 * k, 0, 0, FW, FH); yg.globalCompositeOperation = 'lighter'; yg.globalAlpha = 0.26; yg.drawImage(yuka, 0, 0); yg.globalAlpha = 1;
    og.clearRect(0, 0, 68, 5); og.imageSmoothingQuality = 'high'; og.drawImage(lit, 0, 0, 68, 5); jg.globalCompositeOperation = 'source-over'; jg.clearRect(0, 0, 216, 216); jg.globalCompositeOperation = 'lighter'; jg.globalAlpha = 0.04;
    for (let i = 0; i < 44; i++) { const z = i * 0.032, s = F / (D - z) * SS, q = clamp((YT - z * T) / (YT - YB), 0, 1); if (q <= 0) break; jg.drawImage(obi, 0, 0, 68, 5 * q, 540 * SS + (A * z - HW) * s, HZ * SS + (H - YT + z * T) * s, 2 * HW * s, (YT - YB) * q * s); }
    jg.globalAlpha = 1;
  }
  function chiri(t) {
    hg.clearRect(0, 0, 540, 540); hg.globalCompositeOperation = 'lighter';
    for (const m of mote) {
      const z = m.z + Math.sin(t * 0.13 * m.v + m.p) * 0.12, y = (m.y + 2.3 - (t * 0.028 * m.v) % 2.3) % 2.3, x = m.x + Math.sin(t * 0.21 * m.v + m.p * 2) * 0.16, gx = (x - A * z + HW) / (2 * HW), gy = (YT - y - z * T) / (YT - YB); if (gx < 0 || gx >= 1 || gy < 0 || gy >= 1) continue;
      const c = Math.floor(gy * NY) * NX + Math.floor(gx * NX), a = cov[c] * (0.45 + 0.4 * Math.sin(t * 1.3 * m.v + m.p)); if (a < 0.06) continue; const s = F / (D - z) / 2, r = m.s * 1.5; hg.globalAlpha = a; hg.fillStyle = iro[c] || '#ffe9c0'; hg.beginPath(); hg.arc(270 + x * s, HZ / 2 + (H - y) * s, r, 0, 7); hg.fill();
    }
    if (owari > 0) for (const [ex, ey] of d.me) {
      const x = ex / 2, y = ey / 2, p = ss(0.2, 0.7, owari) * (0.34 + 0.66 * pika + 0.1 * Math.sin(t * 1.7)), q = hg.createRadialGradient(x, y, 0, x, y, 30); q.addColorStop(0, 'rgba(255,236,150,.95)'); q.addColorStop(0.22, 'rgba(255,200,70,.55)'); q.addColorStop(1, 'rgba(255,150,20,0)'); hg.globalAlpha = p; hg.fillStyle = q; hg.fillRect(x - 30, y - 30, 60, 60);
      hg.fillStyle = '#fff6cc'; const l = 19 * p; hg.beginPath(); hg.moveTo(x - l, y); hg.lineTo(x, y - 1.5); hg.lineTo(x + l, y); hg.lineTo(x, y + 1.5); hg.moveTo(x, y - l * 0.8); hg.lineTo(x + 1.5, y); hg.lineTo(x, y + l * 0.8); hg.lineTo(x - 1.5, y); hg.fill();
    }
    hg.globalAlpha = 1;
  }
  const kurai = () => { akari = mix(0.93 - 0.34 * ss(0, 0.9, susumi()), 0.14, ss(0, 1, owari)); yoru.style.opacity = akari.toFixed(3); ashimoto.style.opacity = (0.8 * ss(0, 1, owari)).toFixed(3); sujiE.style.opacity = (1 - 0.5 * ss(0, 1, owari)).toFixed(3); };
  const oku = (x, y, o) => { nx = x; ny = y; NU.style.filter = 'brightness(' + (1 - 0.5 * ss(0, 0.8, susumi())).toFixed(2) + ')'; NU.style.translate = ((x - 172) / 152 * 100).toFixed(1) + '% ' + ((y - 352) / 112 * 100).toFixed(1) + '%'; if (o != null) NU.style.opacity = o; };
  function draw(t) { if (yogore) { yogore = false; hikari(); } kurai(); chiri(t); }
  const go = () => { if (!pend) return; pend = false; env.go(); };
  function owaru() { if (done) return; done = true; pend = true; env.play('fuwa', 1); }
  function koma(now) {
    raf = 0; const dt = clamp((now - last) / 1000, 0, 0.06); last = now;
    if (saki) { const s = saki; s.u = Math.min(1, s.u + dt / s.ms * 1000); const L = s.len * s.u; let a = 0, i = 0; while (i < s.p.length - 2 && a + s.l[i] < L) a += s.l[i++]; const q = clamp((L - a) / s.l[i], 0, 1), x = mix(s.p[i][0], s.p[i + 1][0], q), y = mix(s.p[i][1], s.p[i + 1][1], q); fuku(nx, ny, x, y); oku(x, y); if (s.u >= 1) { saki = null; if (s.end) owaru(); else { pend = true; go(); } } }
    if (done && owari < 1) {
      owari = Math.min(1, owari + dt / 1.5); const e = ss(0, 0.6, owari); sg.globalCompositeOperation = 'destination-out'; const q = sg.createLinearGradient(0, RH * (e * 1.6 - 0.6), 0, RH * e * 1.6); q.addColorStop(0, 'rgba(0,0,0,.5)'); q.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = q; sg.fillRect(0, 0, RW, RH);
      kg.globalAlpha = 0.16; kg.fillStyle = '#000'; kg.fillRect(0, 0, MW, MH * Math.min(1, e * 1.4)); kg.globalAlpha = 1; for (let i = 0; i < cov.length; i++) cov[i] = Math.max(cov[i], ss(0, 1, e * 1.6 - Math.floor(i / NX) / NY * 0.6)); yogore = true;
      NU.style.opacity = String(1 - ss(0, 0.5, owari)); if (owari >= 1) { sg.clearRect(0, 0, RW, RH); kg.fillRect(0, 0, MW, MH); } if (owari > 0.45) go();
    }
    if (owari >= 1) pika = Math.max(0, pika - dt / 1.6);
    draw(now / 1000); tsugi();
  }
  function tsugi() { if (raf || env.reduced || !ok) return; raf = 1; setTimeout(() => requestAnimationFrame(koma), drag || saki || (done && owari < 1) ? 20 : 70); }
  const jidou = (p, ms, end) => { const l = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); nx = p[0][0]; ny = p[0][1]; saki = { p, l, len: l.reduce((a, b) => a + b, 0), u: 0, ms, end }; };
  Promise.all([G.decode(), BG.decode()]).catch(() => {}).then(() => {
    ok = true; cg.imageSmoothingQuality = 'high'; cg.drawImage(G, 0, 0, MW, MH); const [, t] = sheet(NX, NY); t.drawImage(chii, 0, 0, NX, NY);
    try { const p = t.getImageData(0, 0, NX, NY).data; for (let i = 0; i < NX * NY; i++) iro.push('rgb(' + [0, 1, 2].map((k) => Math.min(255, Math.round(p[i * 4 + k] * 1.2 + 50))).join(',') + ')'); } catch (e) { iro.length = 0; }
    last = performance.now(); draw(last / 1000); tsugi();
  });
  const ato = (step, hanasu) => { const s = susumi(); if (pend || done) return; if (step === 0 && (s > 0.74 || (hanasu && s > 0.28))) env.go(); if (s > 0.74) owaru(); };
  return {
    ready() {},
    down(step, x, y) { if (saki || done) return; drag = [x * 10.8, y * 10.8]; },
    move(step, x, y) { if (!drag || saki || done) return; const a = x * 10.8, b = y * 10.8; fuku(drag[0], drag[1], a, b); drag = [a, b]; oku(a, b); ato(step); },
    up(step, x, y, was) { const on = !!drag; drag = null; if (on) ato(step, true); return on && was; },
    auto(step) { drag = null; if (done || saki) return; jidou(step ? [[560, 110], [960, 110], [960, 190], [560, 190], [560, 275], [960, 275], [960, 320], [130, 320], [130, 100], [540, 90]] : [[150, 300], [560, 290], [560, 130], [150, 130], [150, 205], [560, 205]], step ? 2900 : 2300, step > 0); },
    finish() { done = true; owari = 1; pika = 0; sg.clearRect(0, 0, RW, RH); kg.fillRect(0, 0, MW, MH); cov.fill(1); sum = NX * NY; yogore = true; NU.style.opacity = '0'; if (ok) draw(1); },
  };
}
