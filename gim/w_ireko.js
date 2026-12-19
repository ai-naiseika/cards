const K = 0.8, CX = 540, FL = 950, TAU = 6.2832, HH = 440, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ss = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const OKI = [0.96, 0.67, 0.45, 0.25], ATO = [[206, 812, 0.64], [882, 812, 0.61], [338, 936, 0.45], [546, 948, 0.31]], HITO = [[16, 17, 1], [19, 19, 0], [19, 20, 1], [20, 21, 1]], MABUTA = [['#e4503f', '#5a1c28'], ['#544e72', '#1f1a34'], ['#66c6cc', '#285264'], ['#ffd652', '#74431a']];

export function create(env) {
  const d = env.d, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'), m = env.layers[d.mae], B = env.layers.buhin.querySelector('img'), N = env.layers.nuno.querySelector('img');
  c.width = c.height = 1080 * K; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c); env.stage.insertBefore(box, m && m.parentElement === env.stage ? m : null);
  const S = OKI.map((s, i) => ({ i, s, f: FL, x: CX, y: FL - HH * s, vx: 0, vy: 0, hx: CX, hv: 0, hy: FL - 44 * s, hw: 0, r: 0, kuchi: 0, kt: 0, odo: 0, st: i ? 'naka' : 'mae', u: 0, bi: 0, ashi: 1, sq: 0, sv: 0 }));
  let ok = false, raf = 0, last = 0, t = 0, cur = 0, lift = 0, lt = 0, gx = 0, hold = null, au = null, busy = 0, koe = 0, look = [0, 0], kachi = 0;
  const part = (I, sx, sy, sw, sh, x, y) => { const z = I.naturalWidth / 1080; g.drawImage(I, sx * z, sy * z, sw * z, sh * z, x, y, sw, sh); };

  function ashiE(o) {
    const q = o.s * 1.12, hop = o.odo, ag = Math.max(0, o.f - 44 * o.s - o.hy), hik = o.st === 'mae' && o.i < 3 ? Math.min(60 * o.s, ag * 1.2) : 0; for (const k of [-1, 1]) { g.save(); g.translate(o.x + k * 62 * o.s + (o.hx - o.x) * 0.8, o.f - 12 * o.s - ag - hik - Math.max(0, Math.sin(t * 5 + k)) * 12 * hop + (1 - o.ashi) * -50 * o.s); g.scale(-k * q, q * o.ashi); part(B, d.ashi[0] - 52, d.ashi[1] - 78, 84, 106, -52, -78); g.restore(); }
  }
  function nunoE(o) {
    const [sx, sy, sw, sh] = d.nu[o.i], z = N.naturalWidth / 1080, y0 = o.y + 52 * o.s, y1 = o.hy + 30 * o.s, len = y1 - y0, n = o.st === 'mae' || o.st === 'tobu' ? 34 : 22, nob = clamp(len / (356 * o.s), 0.6, 1.6), W = 470 * o.s * mix(1, 0.8, clamp(nob - 1, 0, 1)) / Math.sqrt(clamp(nob, 0.8, 1));
    for (let i = 0; i < n; i++) { const v = i / n, w = W * (0.58 + 0.42 * Math.pow(v, 0.75)), bend = v * v, x = mix(o.x, o.hx, bend) + Math.sin(v * 3.4 - t * 4.4 + o.i) * 5 * v * o.s * (1 + Math.abs(o.hv) * 0.004); g.drawImage(N, sx * z, (sy + sh * v) * z, sw * z, (sh / n + 1) * z, x - w / 2, y0 + len * v, w, len / n + 1.2); }
  }
  function atamaE(o) {
    const [ax, ay, as] = d.at[o.i], [gx0, gy0, gs] = d.ag[o.i], q = o.s / as, bik = koe > 0 && o.i < 3 ? ss(0.4, 0.55, koe) * (1 - ss(2.6, 3, koe)) : o.i < 3 ? o.bi : 0;
    g.save(); g.translate(o.x, o.y + 90 * o.s); g.rotate(o.r); g.scale(1 - o.sq * 0.7, 1 + o.sq); g.translate(0, -90 * o.s); g.save(); g.scale(q, q);
    if (o.kuchi > 0.03) { g.fillStyle = '#6a1826'; g.beginPath(); g.roundRect(-104 * as, 84 * as, 208 * as, (40 + o.kuchi * 74) * as, 22 * as); g.fill(); }
    part(B, gx0 - 134 * gs, gy0 - 50 * gs, 268 * gs, 124 * gs, -134 * gs, (102 + o.kuchi * 76) * as - 50 * gs);
    part(B, ax - 268 * as, ay - 236 * as, 536 * as, 364 * as, -268 * as, -236 * as); g.restore();
    const [r0, r1, on] = HITO[o.i], hs = o.s; for (const k of [-1, 1]) {
      if (bik > 0) { g.fillStyle = '#fff'; g.strokeStyle = '#3a2230'; g.lineWidth = 6 * hs; g.beginPath(); g.ellipse(k * 84 * hs, -26 * hs, 52 * bik * hs, 54 * bik * hs, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#33202c'; g.beginPath(); g.arc(k * 84 * hs, -24 * hs, 10 * hs * bik, 0, TAU); g.fill(); continue; }
      const niko = koe > 3.1, me = on && (t + o.i * 1.3) % 3.7 < 0.13;
      if (niko || me) { g.fillStyle = MABUTA[o.i][0]; g.beginPath(); g.ellipse(k * 82 * hs, -19 * hs, 47 * hs, 41 * hs, 0, 0, TAU); g.fill(); g.strokeStyle = MABUTA[o.i][1]; g.lineWidth = 10 * hs; g.lineCap = 'round'; g.beginPath(); g.arc(k * 82 * hs, (niko ? 4 : -36) * hs, 31 * hs, niko ? 3.6 : 0.46, niko ? 5.82 : 2.68); g.stroke(); continue; }
      if (!on) continue; const lx = (k * 82 + look[0] * 11) * hs, ly = (-14 + look[1] * 7) * hs; g.fillStyle = '#33202c'; g.beginPath(); g.ellipse(lx, ly, r0 * hs, r1 * hs, 0, 0, TAU); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(lx - 6 * hs, ly - 7 * hs, 5.6 * hs, 0, TAU); g.fill();
    }
    g.restore();
  }
  function draw() {
    if (!ok) return; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 1080, 1080);
    const list = S.filter((o) => o.st !== 'naka' || (o.i === cur + 1 && lift > 8)).sort((a, b) => (a.st === 'tobu' ? (a.u < 0.5 ? 9e3 : a.f) : a.f) - (b.st === 'tobu' ? (b.u < 0.5 ? 9e3 : b.f) : b.f) || b.i - a.i);
    for (const o of list) { const h = clamp(1 - (o.f - 44 * o.s - o.hy) / (500 * o.s), 0, 1), w = 250 * o.s * (0.55 + 0.45 * h); if (o.st === 'naka') continue; g.save(); g.translate(o.x + 8, o.f + 8 * o.s); g.scale(w, w * 0.16); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, 'rgba(96,14,34,' + 0.5 * h + ')'); q.addColorStop(0.65, 'rgba(96,14,34,' + 0.3 * h + ')'); q.addColorStop(1, 'rgba(96,14,34,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); }
    for (const o of list) { if (o.st === 'naka') { const q = S[cur]; g.save(); g.beginPath(); g.rect(0, q.hy + 4 * q.s, 1080, 1080); g.clip(); } if (o.ashi > 0.02) ashiE(o); nunoE(o); atamaE(o); if (o.st === 'naka') g.restore(); }
  }
  function tobu(o) {
    o.st = 'tobu'; o.u = 0; o.p = [o.x, o.y]; o.kt = 1; hold = au = null; lift = lt = 0; busy = performance.now() + 3600; cur = o.i + 1; const q = S[cur]; q.st = 'mae'; q.sv = 4.4; env.play('pyon', 0.85 + o.i * 0.18); env.go();
  }
  function sakebu() { if (koe) return; koe = 0.001; busy = performance.now() + 6000; env.play('fuwa', 1.4); }
  function step(dt) {
    t += dt; const go = S[cur];
    if (au) { au += dt; lt = ss(0, 0.95, au) * 300 * mix(1, 0.86, cur / 2); gx = Math.sin(au * 4) * 14; if (au > 1.15) tobu(go); }
    lift += ((hold || au ? lt : 0) - lift) * Math.min(1, dt * (hold || au ? 16 : 9));
    if (koe) { koe += dt; const q = S[3]; if (koe < 0.42) { q.kt = 0.25; q.sv += 3.2 * dt; q.s = mix(q.s, 0.36, dt * 9); } else if (!q.ok) { q.ok = true; q.kt = 1.25; q.sv = -3; env.go(); for (const o of S) if (o.i < 3) { o.vy -= 620 * o.s; o.vx += (o.x < CX ? -1 : 1) * 300; o.kt = 0.8; } } else if (koe > 2.6) { q.kt = 0.55; for (const o of S) if (o.i < 3) o.kt = 0.22; } }
    for (const o of S) {
      const s = o.s, ot = (o.st === 'naka' && o.i === cur + 1 && lift > 190) || (o.st === 'mae' && o.i === cur && S[o.i - 1] && S[o.i - 1].u < 1) ? 1 : 0; o.bi += (ot - o.bi) * Math.min(1, dt * 12); o.sv += (-o.sq * 220 - o.sv * 11) * dt; o.sq = clamp(o.sq + o.sv * dt, -0.22, 0.22); const was = o.kuchi; o.kuchi += (o.kt - o.kuchi) * Math.min(1, dt * 13); if (was > 0.4 && o.kuchi <= 0.4 && t - kachi > 0.2) { kachi = t; env.play('kachi', 0.8 + o.i * 0.2); }
      if (o.st === 'tobu') {
        o.u = Math.min(1, o.u + dt / 1.05); const [ax, af, as] = ATO[o.i], e = ss(0, 1, o.u); o.s = mix(OKI[o.i], as, e); o.x = mix(o.p[0], ax, e); o.f = mix(FL, af, e); o.y = mix(o.p[1], af - HH * as, e) - Math.sin(o.u * Math.PI) * 130; o.r = Math.sin(o.u * TAU) * 0.2 * (ax < CX ? -1 : 1); o.ashi = ss(0.55, 0.85, o.u);
        if (o.u === 1) { o.st = 'ato'; o.sv = -3.4; o.vy = 260; o.kt = 0; o.r = 0; env.play('poyon', 0.8 + o.i * 0.2); }
      } else {
        const me = o.i === cur, up = me && !koe && o.i < 3 ? lift : 0; let tx = CX, ty = FL - HH * s;
        if (o.st === 'ato') { const [ax, af] = ATO[o.i]; tx = ax + Math.sin(t * 1.6 + o.i * 2) * 9 * s; ty = af - HH * s + Math.abs(Math.sin(t * 1.6 + o.i * 2)) * 7 * s; o.r += (Math.sin(t * 1.6 + o.i * 2) * 0.045 - o.r) * Math.min(1, dt * 6); }
        else if (o.i === 3 && me) { o.f += (ATO[3][1] - o.f) * Math.min(1, dt * 5); tx = ATO[3][0]; ty = o.f - HH * s; if (!koe) { o.s += (ATO[3][2] - o.s) * Math.min(1, dt * 4); o.kt = Math.sin(t * 5) > 0.75 ? 0.35 : 0; } }
        else if (me) { tx = CX + gx * clamp(up / 120, 0, 1); ty -= up; o.kt = up > 60 ? 0.3 + Math.max(0, Math.sin(t * 13)) * 0.35 : 0; o.r += (clamp(gx / 900, -0.16, 0.16) * clamp(up / 120, 0, 1) - o.r) * Math.min(1, dt * 9); }
        const k = me && (hold || au) ? 420 : 150, dd = me && (hold || au) ? 32 : 13; o.vx += ((tx - o.x) * k - o.vx * dd) * dt; o.vy += ((ty - o.y) * k - o.vy * dd) * dt; o.x += o.vx * dt; o.y += o.vy * dt;
      }
      const yuka = o.f - 44 * o.s, hy = Math.min(yuka, o.y + (o.st === 'tobu' ? 330 : 430 - 34 * clamp(lift / 260, 0, 1)) * o.s); o.hv += ((o.x - o.hx) * 62 - o.hv * 7) * dt; o.hx += o.hv * dt; o.hw += ((hy - o.hy) * 130 - o.hw * 13) * dt; o.hy = Math.min(yuka + 8 * o.s, o.hy + o.hw * dt);
    }
    const a = hold ? [clamp((hold[2] - CX) / 300, -1, 1), -0.6] : lift > 40 ? [0, -0.8] : [Math.sin(t * 0.8) * 0.6, 0]; look[0] += (a[0] - look[0]) * Math.min(1, dt * 7); look[1] += (a[1] - look[1]) * Math.min(1, dt * 7);
  }
  function tick(now) {
    raf = requestAnimationFrame(tick); const gap = now < busy || hold || au ? 31 : 64; if (document.hidden || now - last < gap) return;
    let dt = Math.min(0.12, (now - last) / 1000); last = now; while (dt > 0) { step(Math.min(dt, 0.0125)); dt -= 0.0125; } draw();
  }
  Promise.all([B.decode(), N.decode()]).catch(() => {}).then(() => { ok = true; draw(); if (!env.reduced) { last = performance.now(); raf = requestAnimationFrame(tick); } });
  return {
    ready() {},
    down(i, x, y) { hold = [x * 10.8, y * 10.8, x * 10.8]; lt = 0; gx = 0; },
    move(i, x, y) { if (!hold) return; hold[2] = x * 10.8; if (i > 2) return; const l = hold[1] - y * 10.8; lt = clamp(l * 1.12, 0, 310 * mix(1, 0.9, i / 2)); gx = clamp((x * 10.8 - hold[0]) * 0.8, -190, 190); busy = performance.now() + 900; if (l > 14 && performance.now() - (hold[3] || 0) > 420) { hold[3] = performance.now(); env.play('kachi', 0.7 + l / 600); } },
    up(i, x, y, was) {
      if (!was) { hold = null; return false; } if (i > 2) { hold = null; sakebu(); return true; }
      if (lift > 150 * mix(1, 0.72, i / 2)) tobu(S[cur]); else { hold = null; busy = performance.now() + 1200; env.fuda({ ji: 'もっと、うえへ', s: 'ぐーんと、もちあげて', x: 50, y: 10, d: 1500 }); } return true;
    },
    auto(i) { hold = null; if (i > 2) sakebu(); else if (S[cur].st === 'mae' && !au) { au = 0.001; busy = performance.now() + 1500; } },
    finish() { cur = 3; koe = 9; S.forEach((o, i) => { const [x, f, s] = ATO[i]; Object.assign(o, { s: i > 2 ? 0.36 : s, f, x, hx: x, st: i > 2 ? 'mae' : 'ato', ashi: 1, r: 0, kuchi: i > 2 ? 0.55 : 0.2, ok: true }); o.y = f - HH * o.s; o.hy = f - 44 * o.s; }); if (ok) draw(); else Promise.all([B.decode(), N.decode()]).then(() => setTimeout(draw, 0)).catch(() => {}); },
  };
}
