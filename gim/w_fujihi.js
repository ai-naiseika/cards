const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const N = 756, K = N / 1080, KUDARI = 330, MA = 0.42, HIROGARI = 0.95, NOKORI = 0.8;
const OTO = [0.84, 1, 1.12, 1.26, 1.5];

export function create(env) {
  const { hi: [HX, HY, HR], f: F, mado } = env.d, st = env.stage;
  const sheet = (n) => { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d')]; };
  const top = (n) => { let e = env.layers[n]; while (e && e.parentElement !== st) e = e.parentElement; return e || null; };
  const oku = (e, mae, blend) => { const b = document.createElement('div'); b.className = 'layer full'; if (e) { e.className = 'nuri'; b.appendChild(e); } if (blend) { b.style.mixBlendMode = 'screen'; b.style.mixBlendMode = blend; } st.insertBefore(b, top(mae)); return b; };
  const grad = (g, x, y, r0, r1, S) => { const q = g.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.5, r1)); for (const [o, c] of S) q.addColorStop(clamp(o, 0, 1), c); return q; };
  const [hoshi, hg] = sheet(540), [hi, ag] = sheet(540), [yoru, yg] = sheet(540), [akari, wg] = sheet(540), [fuchi, fg] = sheet(N), [dai, dg] = sheet(540);
  const [ex, eg] = sheet(N), [sumi, zg] = sheet(N), [s1, g1] = sheet(252), [s2, g2] = sheet(84), [hono, ng] = sheet(252), [suke, kg] = sheet(270);
  const sora1 = oku(null, 'fuji', 'multiply'), sora2 = oku(null, 'fuji', 'multiply'); sora1.style.background = '#2b3480'; sora2.style.background = 'radial-gradient(circle at 50% 40%,#fff 12%,#8f86c8 42%,#333b86 78%)';
  const hoshiB = oku(hoshi, 'fuji', 'plus-lighter'); oku(hi, 'fuji', 'plus-lighter');
  const yoruB = oku(yoru, 'moji', 'multiply'), akariB = oku(akari, 'moji', 'plus-lighter'), sukeB = oku(suke, 'moji'); oku(fuchi, 'moji'); oku(hono, 'moji', 'plus-lighter'); const daiB = oku(dai, 'moji', 'plus-lighter');
  const suso = [[0, 1080], [0, 688]]; for (let x = 0; x <= 1080; x += 60) suso.push([x, Math.abs(x - HX) < 44 ? HY + 6 : HY + 8 + 338 * (1 - Math.exp(-(Math.abs(x - HX) - 42) / 268))]); suso.push([1080, 1080]);
  sukeB.style.clipPath = 'polygon(' + suso.map(([x, y]) => (x / 10.8).toFixed(1) + '% ' + (y / 10.8).toFixed(1) + '%').join(',') + ')';
  daiB.style.transformOrigin = HX / 10.8 + '% ' + HY / 10.8 + '%'; daiB.style.opacity = 0;
  const img = (n) => env.layers[n].querySelector('img') || env.layers[n], E = F.map(img), yama = ['fuji', 'yama', 'mae'];
  for (const n of F) env.layers[n].style.display = 'none';

  let seed = 2327; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 96; i++) { const x = rnd() * 540, y = rnd() * 285, r = 0.5 + rnd() * rnd() * 1.7; hg.fillStyle = grad(hg, x, y, 0, r * 2.6, [[0, 'rgba(255,250,225,1)'], [0.35, 'rgba(255,240,200,.7)'], [1, 'rgba(255,240,200,0)']]); hg.fillRect(x - 6, y - 6, 12, 12); }
  for (const [x, y, w, h] of mado) { const a = (x + w / 2) / 2, b = (y + h / 2) / 2; wg.fillStyle = grad(wg, a, b, 0, 17, [[0, 'rgba(255,170,70,.5)'], [1, 'rgba(255,150,60,0)']]); wg.fillRect(a - 18, b - 18, 36, 36); wg.fillStyle = '#ffc766'; wg.fillRect(x / 2, y / 2, w / 2, h / 2); }
  kg.fillStyle = grad(kg, HX / 4, HY / 4, 0, 46, [[0, 'rgba(255,206,120,.92)'], [0.3, 'rgba(255,170,84,.8)'], [0.37, 'rgba(250,130,70,.36)'], [1, 'rgba(240,110,80,0)']]); kg.fillRect(0, 0, 270, 270);
  dg.globalCompositeOperation = 'lighter';
  const X = HX / 2, Y = (HY - 14) / 2;
  dg.fillStyle = grad(dg, X, Y, 0, 120, [[0, 'rgba(255,255,255,1)'], [0.16, 'rgba(255,252,230,.95)'], [0.34, 'rgba(255,226,140,.5)'], [1, 'rgba(255,190,90,0)']]); dg.fillRect(0, 0, 540, 540);
  for (const [a, l, w] of [[0, 250, 2.6], [180, 236, 2.6], [-90, 178, 2.4], [90, 130, 2], [-34, 128, 1.6], [-146, 140, 1.6], [-63, 84, 1.2], [-118, 92, 1.2], [-14, 96, 1.1], [-167, 88, 1.1], [33, 78, 1.1], [148, 84, 1.1]]) { dg.save(); dg.translate(X, Y); dg.rotate(a * Math.PI / 180); const q = dg.createLinearGradient(0, 0, l, 0); q.addColorStop(0, 'rgba(255,255,245,1)'); q.addColorStop(0.3, 'rgba(255,240,190,.7)'); q.addColorStop(1, 'rgba(255,215,130,0)'); dg.fillStyle = q; dg.beginPath(); dg.moveTo(0, -w); dg.lineTo(l, 0); dg.lineTo(0, w); dg.fill(); dg.restore(); }

  let p = 0, mode = '', t0 = 0, from = 0, dur = 1, raf = 0, prev = 0, ok = false, burned = 0, drag = null, note = 0, iki = 0;
  const nijimi = (src, a) => { g1.globalCompositeOperation = g2.globalCompositeOperation = 'copy'; g1.drawImage(src, 0, 0, 252, 252); g2.drawImage(s1, 0, 0, 84, 84); ng.globalAlpha = Math.min(1, a * 0.6); ng.drawImage(s1, 0, 0); ng.globalAlpha = Math.min(1, a); ng.drawImage(s2, 0, 0, 252, 252); if (a > 1) { ng.globalAlpha = a - 1; ng.drawImage(s2, 0, 0, 252, 252); } ng.globalAlpha = 1; };
  function wa(i, u) {
    const R = mix(50, 1240, u * (0.55 + 0.45 * u)) * K;
    eg.globalCompositeOperation = 'copy'; eg.drawImage(E[i], 0, 0, N, N); eg.globalCompositeOperation = 'destination-in';
    eg.fillStyle = grad(eg, HX * K, HY * K, 0, R, [[0, 'rgba(0,0,0,' + NOKORI + ')'], [1 - 210 * K / R, 'rgba(0,0,0,' + NOKORI + ')'], [1 - 70 * K / R, '#000'], [1 - 24 * K / R, '#000'], [1, 'rgba(0,0,0,0)']]); eg.fillRect(0, 0, N, N);
    fg.drawImage(ex, 0, 0); nijimi(ex, mix(2, 0.2, u));
  }
  function nokosu(i) { zg.globalAlpha = NOKORI; zg.drawImage(E[i], 0, 0, N, N); }
  function draw(q) {
    if (!ok) return;
    const y = HY + KUDARI * (1 - p), up = ss(0.1, 1, p), hx = HX / 2, hy = y / 2, atsui = mix(0.5, 1, up);
    sora1.style.opacity = (0.94 * (1 - ss(0, 0.8, p))).toFixed(3); sora2.style.opacity = (1 - ss(0.45, 1, p)).toFixed(3); yoruB.style.opacity = mix(0.86, 0.1, ss(0.15, 1, p)).toFixed(3); hoshiB.style.opacity = (1 - ss(0.25, 0.8, p)).toFixed(3); akariB.style.opacity = mix(1, 0.45, up).toFixed(3);
    ag.globalCompositeOperation = 'copy'; ag.fillStyle = grad(ag, hx, hy, 0, 250, [[0, 'rgba(255,196,104,' + 0.78 * atsui + ')'], [0.3, 'rgba(255,140,74,' + 0.42 * atsui + ')'], [1, 'rgba(255,96,90,0)']]); ag.fillRect(0, 0, 540, 540); ag.globalCompositeOperation = 'lighter';
    ag.fillStyle = grad(ag, hx, hy, 0, HR / 2 + 5, [[0, '#fff8d8'], [0.8, '#fff0b4'], [0.9, 'rgba(255,228,140,.6)'], [1, 'rgba(255,210,110,0)']]); ag.fillRect(0, 0, 540, 540);
    sukeB.style.opacity = (0.86 * (1 - ss(0.9, 1, p))).toFixed(3); suke.style.transform = 'translateY(' + ((y - HY) / 10.8).toFixed(2) + '%)';
    fg.globalCompositeOperation = 'copy'; fg.drawImage(sumi, 0, 0); fg.globalCompositeOperation = 'lighter'; ng.clearRect(0, 0, 252, 252); ng.globalCompositeOperation = 'lighter'; if (burned) nijimi(sumi, 0.25);
    if (q < 0) { eg.globalCompositeOperation = 'copy'; eg.drawImage(E[0], 0, 0, N, N); eg.globalCompositeOperation = 'destination-in'; eg.fillStyle = grad(eg, HX * K, y * K, 60 * K, mix(230, 330, p) * K, [[0, 'rgba(0,0,0,' + mix(0.5, 1, p) + ')'], [1, 'rgba(0,0,0,0)']]); eg.fillRect(0, 0, N, N); fg.drawImage(ex, 0, 0); nijimi(ex, 0.9); return; }
    for (let i = burned; i < E.length; i++) {
      const u = (q - 0.16 - i * MA) / HIROGARI; if (u <= 0) break;
      if (note <= i) { note = i + 1; env.play('hikari', OTO[i]); if (env.tsubu) env.tsubu.emit([{ fx: 'kira', x: 50, y: 52, w: 46, h: 20, n: 7 }, null, null, { fx: 'kira', x: 55, y: 84, w: 46, h: 8, n: 8 }, { fx: 'kin', x: 50, y: 66, w: 90, h: 40, n: 22 }][i] || { fx: 'kira', x: 50, y: 70, w: 90, h: 10, n: 6 }); }
      if (u >= 1 && i === burned) { nokosu(i); burned++; } wa(i, Math.min(1, u));
    }
    const a = ss(0, 0.1, q); daiB.style.opacity = (a * mix(1, 0.5, ss(0.4, 2, q))).toFixed(3); daiB.style.transform = 'scale(' + (mix(0.35, 1.16, ss(0, 0.16, q)) - 0.2 * ss(0.16, 0.9, q)).toFixed(3) + ')';
  }
  const OWARI = 0.16 + MA * 4 + HIROGARI + 0.05;
  function run(m, d) { mode = m; from = p; dur = Math.max(0.05, d); t0 = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }
  const noru = () => { p = 1; drag = null; mode = ''; env.play('kirarin', 0.8); run('moeru', OWARI); };
  function tick(now) {
    raf = 0; if (now - prev < 30 && mode) { raf = requestAnimationFrame(tick); return; } prev = now;
    const t = (now - t0) / 1000, u = clamp(t / dur, 0, 1);
    if (mode === 'noboru' || mode === 'modoru') { p = mix(from, mode === 'noboru' ? 1 : 0, ss(0, 1, u)); oto(); if (u >= 1) { if (mode === 'noboru') { noru(); return; } mode = ''; } draw(-1); }
    else if (mode === 'moeru') { draw(Math.max(0, t)); if (u >= 1) { mode = ''; env.go(); ikiru(); } }
    else draw(-1);
    if (mode && !raf) raf = requestAnimationFrame(tick);
  }
  let dan = 0; function oto() { const n = Math.floor(p * 6); if (n > dan && n < 6) env.play('chin', [1, 0.75, 0.84, 1, 1.12, 1.26][n]); dan = n; }
  function ikiru() { const s = performance.now(); clearInterval(iki); iki = setInterval(() => { if (document.hidden) return; const t = (performance.now() - s) / 1000; daiB.style.opacity = (0.5 + 0.12 * Math.sin(t * 1.5)).toFixed(3); daiB.style.transform = 'scale(' + (0.96 + 0.035 * Math.sin(t * 1.5)).toFixed(4) + ')'; }, 83); }

  const saigo = () => { p = 1; while (burned < E.length) nokosu(burned++); note = E.length; draw(OWARI); };
  let matsu = null;
  const yomu = (i) => i.decode().catch(() => new Promise((r) => { i.onload = i.onerror = r; i.src = i.src; }));
  Promise.all([...E, ...yama.map(img)].map(yomu)).then(() => {
    E.forEach((e, i) => { if (!e.naturalWidth) E[i] = sheet(1)[0]; });
    for (const n of yama) { const b = env.boxes[n] || [0, 0, 100, 100]; if (img(n).naturalWidth) yg.drawImage(img(n), b[0] * 5.4, b[1] * 5.4, b[2] * 5.4, b[3] * 5.4); }
    yg.globalCompositeOperation = 'source-in'; const q = yg.createLinearGradient(0, 190, 0, 540); q.addColorStop(0, '#4c5cae'); q.addColorStop(0.5, '#3a4590'); q.addColorStop(1, '#4a5290'); yg.fillStyle = q; yg.fillRect(0, 0, 540, 540);
    ok = true; if (matsu) matsu(); else draw(-1);
    if (!env.reduced) hoshi.animate([{ opacity: 1 }, { opacity: 0.62 }, { opacity: 1 }], { duration: 3600, iterations: Infinity, easing: 'ease-in-out' });
  });
  return {
    ready() {},
    down(step, x, y) { if (mode === 'moeru' || p >= 1) return; mode = ''; drag = [y, p]; },
    move(step, x, y) { if (!drag || mode) return; p = clamp(drag[1] + (drag[0] - y) / 30, 0, 1); oto(); if (p >= 1) { noru(); return; } if (!raf) raf = requestAnimationFrame(tick); },
    up(step, x, y, was) { const on = drag && was; drag = null; if (mode) return true; if (!on) return false; if (p > 0.4) run('noboru', (1 - p) * 1.3); else run('modoru', 0.5); return true; },
    auto() { drag = null; if (mode === 'moeru') return; env.play('fuwa', 0.8); run('noboru', 2 * (1 - p) + 0.2); },
    finish() { if (ok) saigo(); else matsu = saigo; },
  };
}
