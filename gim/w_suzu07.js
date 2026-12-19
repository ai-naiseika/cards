const lerp = (a, b, u) => a + (b - a) * u, one = (u) => Math.max(0, Math.min(1, u)), io = (u) => u * u * (3 - 2 * u), pop = (u) => 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2), S = 0.8;

export function create(env) {
  const d = env.d, L = env.layers, c = document.createElement('canvas'), g = c.getContext('2d'), box = document.createElement('div'); c.width = c.height = 864; c.className = 'nuri'; box.className = 'layer full'; box.appendChild(c);
  const f = L[d.mae]; env.stage.insertBefore(box, f && f.parentElement === env.stage ? f : null);
  const H = L.hana.querySelector('img') || L.hana, [KX, KY] = d.kane, W = [], Z = d.hana.map(([x, y, r], i) => ({ x, y, r, i, t: -1 }));
  let dan = 0, kaku = 0, fr = 0, p0 = null, busy = false, on = false, last = 0, nuri = 1, oto = 0, michi = 0, ji = 0;

  const wa = (x, y, r0, r1, ms, o = {}) => { W.push(Object.assign({ x, y, r0, r1, ms, t: performance.now(), s: Math.random() * 6, n: 99, w: 1 }, o)); okosu(); };
  const naru = (k) => env.play('suzu', k);
  const katamuki = (v) => { kaku = v; L.suzu.style.rotate = v ? v.toFixed(2) + 'deg' : ''; const q = v * Math.PI / 180, dy = KY - d.ori[1]; return [d.ori[0] - Math.sin(q) * dy, d.ori[1] + Math.cos(q) * dy]; };
  function waKaku(e, now) {
    const q = (now - e.t) / e.ms; if (q < 0) return 0; const r = lerp(e.r0, e.r1, 1 - Math.pow(1 - one(q), 1.5)), a = one(q * 9) * Math.pow(1 - one(q), 0.8) * e.w; e.r = r; if (q >= 1) return 1;
    for (const [dr, w, k] of [[-9, 34, 0.11], [0, 10, 0.3], [10, 2.8, 0.72], [-28, 1.8, 0.45]]) { if (r + dr < 4) continue; g.lineWidth = w; g.strokeStyle = 'rgba(42,36,33,' + (a * k).toFixed(3) + ')'; g.beginPath(); for (let i = 0; i <= 60; i++) { const t = i / 60 * 6.2832, R = r + dr + (2.4 * Math.sin(t * 3 + e.s) + 1.8 * Math.sin(t * 7 + e.s * 2)) * (0.6 + r / 500); g.lineTo(e.x + Math.cos(t) * R, e.y + Math.sin(t) * R); } g.stroke(); }
    g.lineCap = 'round'; for (let i = 0; i < 14; i++) { const t = i / 14 * 6.2832 + e.s, n = 0.12 + 0.1 * Math.sin(i * 5.3 + e.s); g.lineWidth = 3 + 4 * Math.abs(Math.sin(i * 2.7 + e.s)); g.strokeStyle = 'rgba(42,36,33,' + (a * 0.6).toFixed(3) + ')'; g.beginPath(); g.arc(e.x, e.y, r + 2 * Math.sin(i * 3), t, t + n); g.stroke(); }
    return 0;
  }
  const saku = (z, now) => { if (z.t >= 0) return; z.t = now; if (now - oto > 90) { oto = now; env.play('pop', 1.1 + (z.i % 5) * 0.09); } };
  function koma(now) {
    if (!on) return; if (now - last < 30) { requestAnimationFrame(koma); return; } last = now;
    g.setTransform(S, 0, 0, S, 0, 0); g.clearRect(0, 0, 1080, 1080); let ugoku = false;
    for (let i = W.length - 1; i >= 0; i--) { const e = W[i]; if (waKaku(e, now)) { W.splice(i, 1); continue; } ugoku = true; if (dan < 2 && now > e.t) for (const z of Z) if (e.n > 0 && z.t < 0 && (!e.f || e.f(z)) && Math.hypot(z.x - e.x, z.y - e.y) < e.r) { e.n--; saku(z, now); } }
    if (nuri) { const m = (H.naturalWidth || H.width) / d.b.hana[2]; for (const z of Z) if (z.t >= 0) { const q = one((now - z.t) / 620), s = Math.max(0.02, pop(q)), w = z.r * 1.3; if (q < 1) ugoku = true; g.save(); g.translate(z.x, z.y); g.rotate((1 - io(q)) * -0.9); g.scale(s, s); g.drawImage(H, (z.x - w - d.b.hana[0]) * m, (z.y - w - d.b.hana[1]) * m, w * 2 * m, w * 2 * m, -w, -w, w * 2, w * 2); g.restore(); } }
    if (ji) { const b = d.b.moji, e = L.moji, r = (now - ji) / 1900, R = lerp(70, 760, one(r)); e.style.clipPath = r < 1 ? 'circle(' + (R * e.offsetWidth / b[2]).toFixed(1) + 'px at ' + ((KX - b[0]) / b[2] * 100).toFixed(1) + '% ' + ((KY - b[1]) / b[3] * 100).toFixed(1) + '%)' : ''; if (r < 1) ugoku = true; else ji = 0; }
    if (ugoku) requestAnimationFrame(koma); else on = false;
  }
  const okosu = () => { if (!on) { on = true; last = 0; requestAnimationFrame(koma); } };

  function hanasu(a) {
    busy = true; const t0 = performance.now(); let n = 0; a = Math.sign(a || 1) * Math.max(8, Math.abs(a));
    const k = (now) => { const t = (now - t0) / 1000, [x, y] = katamuki(t < 2 ? a * Math.cos(t * 5.4) * Math.exp(-t * 1.7) * (1 - one(t - 1)) : 0); if (n < 3 && t > n * 0.58) { naru(1 - n * 0.04); hibiki(x, y, n); n++; } if (t < 2) requestAnimationFrame(k); }; requestAnimationFrame(k);
    if (dan === 0) setTimeout(() => env.go(), 1500); else { L.moji.style.clipPath = 'circle(0px at 100% 0%)'; env.go(); ji = performance.now() + 120; okosu(); }
  }
  const hibiki = (x, y, n) => wa(x, y, 88, 1120, 2300, { w: 1 - n * 0.22, f: (z) => z.i % 4 === 1, n: dan ? 0 : 3 });
  function mankai() {
    busy = true; if (document.hidden) { setTimeout(mankai, 500); return; } const nokori = Z.filter((z) => z.t < 0); if (!nokori.length) { setTimeout(() => { env.go(); setTimeout(() => { nuri = 0; okosu(); }, 140); }, 620); return; }
    const z = nokori[Math.floor(nokori.length / 2)]; naru(1.12 + Math.random() * 0.12); wa(z.x, z.y, 6, 330, 1150); setTimeout(mankai, 460);
  }
  return {
    ready(step) { dan = step; busy = false; p0 = null; michi = 0; },
    down(step, x, y) { if (busy) return; p0 = [x, y, x]; fr = 0; if (step === 1) { naru(1.2); wa(x * 10.8, y * 10.8, 6, 230, 1000); } },
    move(step, x, y) {
      if (busy || !p0) return;
      if (step === 1) { michi += Math.hypot(x - p0[0], y - p0[1]); p0 = [x, y, p0[2]]; if (michi > 13) { michi = 0; naru(1.1 + Math.random() * 0.2); wa(x * 10.8, y * 10.8, 6, 230, 1000); } return; }
      const v = Math.max(-15, Math.min(15, (p0[2] - x) * 1.15)), [kx, ky] = katamuki(lerp(kaku, v, 0.6)), s = Math.sign(x - p0[0]); if (Math.abs(x - p0[0]) > 0.6) { if (fr && s !== fr && Math.abs(kaku) > 4) { naru(1.04); wa(kx, ky, 88, 420, 1100, { w: 0.7, n: 0 }); } fr = s; p0 = [x, y, p0[2]]; }
    },
    up(step, x, y, was) { const ima = !!p0; p0 = null; if (ima && was && !busy) { if (step === 1) mankai(); else hanasu(kaku); } return was; },
    auto(step) {
      if (busy) return; p0 = null; busy = true; if (step === 1) { mankai(); return; }
      const t0 = performance.now(), a = kaku, k = (now) => { const q = one((now - t0) / 460); katamuki(lerp(a, 11, io(q))); if (q < 1) requestAnimationFrame(k); else hanasu(11); }; requestAnimationFrame(k);
    },
    finish() { on = false; nuri = 0; ji = 0; W.length = 0; katamuki(0); L.moji.style.clipPath = ''; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 864, 864); },
  };
}
