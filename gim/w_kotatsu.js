const K = 0.8, N = 54, V = 5, NA = { ne: 'ねずみ', ushi: 'うし', tora: 'とら', usagi: 'うさぎ', tatsu: 'たつ', mi: 'へび', uma: 'うま', hitsuji: 'ひつじ', saru: 'さる', tori: 'とり', inu: 'いぬ', i: 'いのしし' }, JUN = Object.keys(NA);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u;

export function create(env) {
  const d = env.d, sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [c, g] = sheet(1080 * K, 1080 * K), [fc, f] = sheet(1080 * K, 1080 * K), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.bu.querySelector('img'), F = env.layers.futon.querySelector('img');
  c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const [HV, HK, HR] = d.hitsuji, ODA = d.oda, SUE = d.sue, HI = ODA + 66, SPAN = SUE - HI;
  const U = new Float32Array(N + 1), W = new Float32Array(N + 1), Y = new Float32Array(N + 1);
  let ok = false, last = 0, t = 0, fx = 560, G = 0, hiro = false, hold = null, au = null, sunda = 0, nuno = true, me = [560, 500], hp = 0, hv = 0, hd = 0, kieru = 0, nado = 0, busy = 0;
  const ko = d.narabi.map(([n, x, y, s, r, ax, ay, ey, er], i) => ({ n, x, y, s, r: r * Math.PI / 180, ax, ay, ey, er, at: d.at[n], z: 0, v: 0, q: 0, qv: 0, me: 0, ph: i * 1.7, ok: false, kubi: 0 }));
  const hi = { me: 0, q: 0, qv: 0, nico: false }, aru = (n) => ko.find((k) => k.n === n);
  const part = (n, x, y, w, h) => { const a = d.at[n], z = B.naturalWidth / d.W; g.drawImage(B, a[0] * z, a[1] * z, a[2] * z, a[3] * z, x, y, w || a[2], h || a[3]); };

  const px = (s, v, u) => mix(44 + 992 * s, 7 + 1066 * s + (s - 0.5) * u * 70, v);
  function nunoKaku() {
    const z = F.naturalWidth / 1080, FH = F.naturalHeight, fh = FH * (1 - d.fuchi);
    f.setTransform(1, 0, 0, 1, 0, 0); f.clearRect(0, 0, fc.width, fc.height);
    for (let i = 0; i <= N; i++) { const s = i / N, u = U[i]; Y[i] = SUE - SPAN * u + Math.sin(s * 21 + 1) * 7 * u + Math.sin(s * 47) * 3 * u; }
    for (let i = 0; i < N; i++) {
      const s0 = i / N, s1 = (i + 1) / N, ua = U[i], ub = U[i + 1], th = 46 + 8 * ua, A = (s, v, k) => { const y1 = Y[k] - th; return [px(s, v, U[k]), v <= 1 ? ODA + (y1 - ODA) * v : Y[k]]; }, sw = F.naturalWidth / N;
      const hari = (v0, v1, sy, sh) => { const p = A(s0, v0, i), q = A(s1, v0, i + 1), r = A(s0, v1, i); f.setTransform((q[0] - p[0]) / sw * K, (q[1] - p[1]) / sw * K, (r[0] - p[0]) / sh * K, (r[1] - p[1]) / sh * K, p[0] * K, p[1] * K); f.drawImage(F, i * sw, sy, sw, sh, 0, 0, sw * 1.06, sh * 1.04); return [sw * 1.04, sh * 1.02]; };
      for (let v = 0; v < V; v++) hari(v / V, (v + 1) / V, fh * v / V, fh / V);
      const [w, h] = hari(1, 1.0001, fh, FH - fh), k = clamp((ub - ua) * 9 + (Math.cos(s0 * 21 + 1) * 0.2 + Math.cos(s0 * 47) * 0.16) * ua, -0.5, 0.5);
      if (Math.abs(k) > 0.02) { const p = A(s0, 0, i), r = A(s0, 1, i); f.setTransform(K, 0, 0, K, 0, 0); f.fillStyle = k > 0 ? 'rgba(255,236,214,' + k * 0.34 + ')' : 'rgba(10,8,40,' + -k * 0.8 + ')'; f.beginPath(); f.moveTo(p[0], p[1]); f.lineTo(A(s1, 0, i + 1)[0] + 0.5, p[1]); f.lineTo(A(s1, 1, i + 1)[0] + 0.5, Y[i + 1]); f.lineTo(r[0], Y[i]); f.fill(); }
    }
    f.setTransform(K, 0, 0, K, 0, 0); f.globalCompositeOperation = 'destination-over';
    for (let i = 0; i < N; i++) { const u = U[i]; if (u < 0.02) continue; const x = px(i / N, 1, u), w = px((i + 1) / N, 1, U[i + 1]) - x + 0.6, l = 12 + 54 * Math.min(1, u * 2), gr = f.createLinearGradient(0, Y[i] - 4, 0, Y[i] + l); gr.addColorStop(0, 'rgba(38,6,8,' + Math.min(0.72, u * 3) + ')'); gr.addColorStop(1, 'rgba(38,6,8,0)'); f.fillStyle = gr; f.fillRect(x, Y[i] - 4, w, l + 4); }
    f.globalCompositeOperation = 'source-over'; nuno = false;
  }
  const suso = (x) => { const s = clamp((x - 7) / 1066, 0, 1) * N, i = Math.min(N - 1, s | 0); return mix(Y[i], Y[i + 1], s - i); };

  function hitomi(x, y, r, o, gx, gy, nico) {
    if (o < 0.12 || nico) { g.strokeStyle = '#34201f'; g.lineWidth = Math.max(3, r * 0.3); g.lineCap = 'round'; g.beginPath(); g.arc(x, y + (nico ? r * 0.35 : -r * 0.25), r * 0.72, nico ? Math.PI * 1.12 : Math.PI * 0.12, nico ? Math.PI * 1.88 : Math.PI * 0.88); g.stroke(); return; }
    const a = Math.atan2(gy, gx), l = Math.min(1, Math.hypot(gx, gy) / 160) * r * 0.26, k = r * o;
    part('shiro', x - k * 1.15, y - k * 1.15, k * 2.3, k * 2.3); const b = k * 0.74; part('kuro', x + Math.cos(a) * l - b, y + Math.sin(a) * l - b, b * 2, b * 2);
  }
  function egaku() {
    if (!ok) return; if (nuno) nunoKaku();
    g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080);
    const iki = Math.sin(t * 1.9) * 0.006;
    g.save(); g.translate(540, HV[1] + HV[3]); g.scale(1 - hi.q * 0.5, 1 + iki + hi.q); g.translate(-540, -HV[1] - HV[3]); part('hitsuji', HV[0], HV[1]);
    HK.forEach(([x, y]) => hitomi(HV[0] + x, HV[1] + y, HR, hi.me, me[0] - 540, me[1] - 210, hi.nico)); g.restore();
    let mieru = false; for (let i = 0; i <= N; i += 2) if (U[i] > 0.01) { mieru = true; break; }
    if (mieru) {
      g.save(); g.beginPath(); g.rect(0, ODA + 8, 1080, 1080); g.clip();
      for (const k of ko) {
        if (k.inai) continue; g.save(); g.fillStyle = 'rgba(30,4,4,' + 0.42 * (1 - k.z / 120) + ')'; g.beginPath(); g.ellipse(k.x, k.y - 4, k.at[2] * 0.36, 13, 0, 0, 7); g.fill();
        g.translate(k.x, k.y - k.z); g.rotate(k.r + k.kubi); g.scale(k.s * (1 - k.q * 0.6), k.s * (1 + k.q + Math.sin(t * 2 + k.ph) * 0.008)); part(k.n, -k.ax, -k.ay);
        const bl = (t * 0.31 + k.ph) % 1 > 0.965 ? 0.1 : k.me; for (const [x, y] of k.ey) hitomi(x - k.ax, y - k.ay, k.er, bl, me[0] - k.x, me[1] - (k.y - 190), k.ok && hi.nico && (k.ph * 10 | 0) % 3 === 0); g.restore();
      }
      g.restore();
      const a = 0.09 + Math.sin(t * 5.3) * 0.012 + Math.sin(t * 13) * 0.008, gl = g.createRadialGradient(540, ODA + 20, 20, 540, ODA + 60, 560); gl.addColorStop(0, 'rgba(255,120,40,' + a * 1.7 + ')'); gl.addColorStop(1, 'rgba(255,70,20,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gl; g.beginPath(); g.rect(40, ODA, 1000, SUE - ODA); g.fill(); g.restore();
    }
    for (let i = 1; i < N; i += 3) { const u = Math.min(1, U[i] * 5); if (u < 0.05) continue; const x = px(i / N, 1, 0), q = g.createRadialGradient(x, SUE, 0, x, SUE, 96); q.addColorStop(0, 'rgba(255,110,40,' + u * 0.20 + ')'); q.addColorStop(1, 'rgba(255,90,30,0)'); g.fillStyle = q; g.fillRect(x - 96, SUE - 8, 192, 104); }
    g.drawImage(fc, 0, 0, 1080, 1080);
    if (kieru < 1) { const a = d.at.himo, z = B.naturalWidth / d.W, x = d.himo[0], y = hp - kieru * 260; g.save(); g.translate(x, -10); g.rotate(Math.sin(t * 1.3) * 0.02 + hd); g.drawImage(B, a[0] * z, a[1] * z, a[2] * z, 80 * z, -20, 0, 40, 80 + Math.max(0, y)); g.drawImage(B, a[0] * z, (a[1] + 70) * z, a[2] * z, 120 * z, -20, 70 + y, 40, 120); g.restore(); }
    const ak = sunda >= 3 ? 1 : clamp(hp / 74, 0, 1) * 0.6; if (ak > 0.01) { const q = g.createRadialGradient(540, -60, 40, 540, -60, 1000); q.addColorStop(0, 'rgba(255,222,150,' + ak * 0.28 + ')'); q.addColorStop(0.5, 'rgba(255,204,130,' + ak * 0.11 + ')'); q.addColorStop(1, 'rgba(255,196,120,0)'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1080); }
  }

  const iku = (i, ms) => { if (sunda > i) return; sunda = i + 1; setTimeout(env.go, ms); };
  const tobu = (k, h) => { k.v = h; k.q = -0.1; k.qv = 1.6; k.me = Math.max(k.me, 1.25); };
  function hiraku() { if (hiro) return; hiro = true; hold = null; au = null; busy = 3; env.play('fuwa', 1.1); env.play('hikari', 0.9); iku(0, 900); setTimeout(() => { hi.me = 1.35; hi.qv = 0.9; env.play('pyon', 0.8); }, 650); }
  function tenko(k, i) {
    if (k === hi) { hi.qv = 1.3; hi.me = 1.3; } else { k.ok = true; tobu(k, 430); }
    env.play('pyon', 0.86 + i * 0.045); env.fuda({ ji: NA[JUN[i]] + '！', x: 50, y: 99, d: 900 }); busy = 3;
  }
  function soroi() { if (sunda > 1) return; au = null; env.fuda(null); hi.nico = true; hi.qv = 1.6; ko.forEach((k, i) => setTimeout(() => { k.ok = true; tobu(k, 520); }, i * 18)); env.play('pon', 1.1); env.play('kirarin'); busy = 4; iku(1, 650); }
  function hiku() { if (sunda > 2) return; env.play('kachi'); hd = 0; hv = -900; busy = 4; nado = 0; sunda = 3; setTimeout(() => { kieru = 0.001; env.go(); }, 160); setTimeout(() => { aru('ne').inai = true; }, 160 + d.deru); }
  function step(dt) {
    t += dt;
    if (au) {
      au.u += dt;
      if (au.i === 0) { G = 1 - Math.pow(1 - clamp(au.u / 1.1, 0, 1), 1.6); fx = 560 + Math.sin(au.u * 2) * 40; me = [fx, 900 - 400 * G]; if (au.u > 0.85) hiraku(); }
      else if (au.i === 1) { const j = Math.floor(au.u / 0.2); while (au.j < j && au.j < 12) { const n = JUN[au.j]; tenko(n === 'hitsuji' ? hi : aru(n), au.j); if (n !== 'hitsuji') me = [aru(n).x, aru(n).y - 260]; au.j++; } if (au.u > 2.95) soroi(); }
      else { hp = 86 * Math.sin(clamp(au.u / 0.5, 0, 1) * Math.PI / 2); if (au.u > 0.5) { au = null; hiku(); } }
    }
    const mozo = !hiro && !hold && !au ? Math.max(0, Math.sin(t * 2.1)) ** 2 * 0.09 * (0.6 + 0.4 * Math.sin(t * 7)) : 0, mx = 540 + Math.sin(Math.floor(t * 2.1 / (Math.PI * 2)) * 2.4) * 330, w = 150 + G * 560; let ugoku = 0;
    for (let i = 0; i <= N; i++) {
      const x = 1080 * i / N, a = (x - fx) / w, b = (x - mx) / 110, T = hiro ? 1 : G * Math.exp(-a * a) + mozo * Math.exp(-b * b), s = T > U[i];
      W[i] += ((T - U[i]) * (s ? 150 : 90) - W[i] * (s ? 19 : 12)) * dt; U[i] = clamp(U[i] + W[i] * dt, 0, 1.06); if (Math.abs(W[i]) > 0.004 || Math.abs(T - U[i]) > 0.002) ugoku = 1;
    }
    if (ugoku) nuno = true;
    for (const k of ko) {
      const aki = suso(k.x) < k.y - 150; k.me += ((aki ? 1 : 0) - k.me) * Math.min(1, dt * (aki ? 9 : 4)); if (aki && !k.aki) { k.qv = 1.0; env.play('pop', 0.9 + (k.ph % 1) * 0.5); } k.aki = aki;
      k.v -= 2300 * dt; k.z += k.v * dt; if (k.z < 0) { if (k.v < -260) { k.qv = -1.3; } k.z = 0; k.v = 0; }
      k.qv += (-k.q * 260 - k.qv * 12) * dt; k.q = clamp(k.q + k.qv * dt, -0.16, 0.16);
      k.kubi += ((hiro ? clamp((me[0] - k.x) / 900, -0.07, 0.07) : 0) - k.kubi) * Math.min(1, dt * 6);
    }
    hi.qv += (-hi.q * 200 - hi.qv * 10) * dt; hi.q = clamp(hi.q + hi.qv * dt, -0.08, 0.08); if (hi.me > 1) hi.me += (1 - hi.me) * Math.min(1, dt * 3);
    if (sunda >= 3 || (!hold && !au)) { hv += (-hp * 260 - hv * 11) * dt; hp = Math.max(-14, hp + hv * dt); }
    if (kieru && kieru < 1) kieru = Math.min(1, kieru + dt * 2.2);
    busy = Math.max(0, busy - dt);
  }
  function tick(now) {
    requestAnimationFrame(tick); if (document.hidden || now - last < (busy || hold || au || !hiro ? 31 : 64)) return;
    let dt = Math.min(0.12, (now - last) / 1000); last = now; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } egaku();
  }
  function aketa() { hiro = true; U.fill(1); nuno = true; hi.me = 1; hi.nico = true; kieru = 1; ko.forEach((k) => { k.me = 1; k.ok = true; }); aru('ne').inai = true; egaku(); }
  Promise.all([B.decode(), F.decode()]).catch(() => {}).then(() => { ok = true; nuno = true; egaku(); if (!env.reduced) { last = performance.now(); requestAnimationFrame(tick); } else if (hiro) aketa(); });

  return {
    ready() {},
    down(i, x, y) { hold = [x * 10.8, y * 10.8]; },
    move(i, x, y) {
      if (!hold) return; x *= 10.8; y *= 10.8; me = [x, y];
      if (i === 0 && !hiro) { fx += (x - fx) * 0.35; G = clamp((hold[1] - y) / SPAN * 1.12, 0, 1); const n = performance.now(); if (n - nado > 300 && G > 0.06) { nado = n; env.play('kyu', 0.6 + G * 0.3); } if (G > 0.86) hiraku(); }
      if (i === 1 && sunda < 2) { for (const k of ko) if (!k.ok && Math.hypot(x - k.x, (y - (k.y - 110)) * 0.7) < 96) tenko(k, JUN.indexOf(k.n)); if (ko.every((k) => k.ok)) { sunda = 1; setTimeout(soroi, 450); } }
      if (i === 2 && sunda < 3) { hp = clamp(y - hold[1], 0, 110) * 0.86; hd = clamp((hold[0] - x) / 900, -0.12, 0.12); if (hp > 74) { hold = null; hiku(); } }
    },
    up(i, x, y, was) {
      const h = hold; hold = null; if (!was) return false;
      if (i === 0 && !hiro) { if (G > 0.5) hiraku(); else { G = 0; env.play('fuwa', 0.7); } }
      if (i === 1 && sunda < 2 && ko.filter((k) => k.ok).length >= 6) { const r = ko.filter((k) => !k.ok); r.forEach((k, j) => setTimeout(() => { if (!k.ok) tenko(k, JUN.indexOf(k.n)); }, 120 + j * 130)); setTimeout(soroi, 500 + r.length * 130); }
      if (i === 2 && h && sunda < 3 && hp > 40) hiku();
      return true;
    },
    auto(i) { hold = null; if (sunda > i) return; au = { i, u: 0, j: 0 }; },
    finish() { hiro = true; if (ok) aketa(); },
  };
}
