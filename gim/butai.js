const EASE = { lin: 'linear', io: 'ease-in-out', out: 'cubic-bezier(.2,.8,.3,1)', in: 'cubic-bezier(.55,0,.8,.45)', pop: 'cubic-bezier(.3,1.5,.5,1)', st3: 'steps(3,end)', st4: 'steps(4,end)', st6: 'steps(6,end)' };
const BASE = { x: 0, y: 0, sx: 1, sy: 1, r: 0, o: 1, ct: 0, cr: 0, cb: 0, cl: 0 };
const RANGE = { x: [-400, 400], y: [-400, 400], sx: [-10, 10], sy: [-10, 10], r: [-720, 720], o: [0, 1], ct: [0, 100], cr: [0, 100], cb: [0, 100], cl: [0, 100] };
const MAX_STEPS = 12, MAX_ANIMS = 64, MAX_KEYS = 24;
const fin = (v, lo, hi, d) => (Number.isFinite(v) && v >= lo && v <= hi ? v : d);
const list = (v, n) => (Array.isArray(v) ? v.slice(0, n) : []);
const has = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : null);
const pt = (v, d) => (Array.isArray(v) && v.length === 2 && v.every((x) => Number.isFinite(x) && x >= -100 && x <= 200) ? v : d);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const TE = ['hiku', 'mawasu', 'furu', 'fuku', 'nuru', 'sagasu', 'waza'];

function props(p) {
  const o = {};
  if (!p || typeof p !== 'object') return o;
  if ('s' in p) o.sx = o.sy = fin(p.s, -10, 10, 1);
  for (const k of Object.keys(RANGE)) if (k in p) o[k] = fin(p[k], RANGE[k][0], RANGE[k][1], BASE[k]);
  return o;
}
const css = (s) => ({ transform: 'translate(' + s.x + '%,' + s.y + '%) rotate(' + s.r + 'deg) scale(' + s.sx + ',' + s.sy + ')', opacity: String(s.o), clipPath: 'inset(' + s.ct + '% ' + s.cr + '% ' + s.cb + '% ' + s.cl + '%)' });

export function create(env) {
  const L = env.layers, B = obj(env.d) || {}, cur = {};
  const steps = list(B.steps, MAX_STEPS).map((s) => list(s, MAX_ANIMS));
  const te = list(B.te, MAX_STEPS).map((t) => (obj(t) && TE.includes(t.t) ? t : null));
  let state = 'hidden', step = 0, loops = [], afterBusy = false, yubiT = 0;
  const apply = (n) => { const c = css(cur[n]); L[n].style.transform = c.transform; L[n].style.opacity = c.opacity; L[n].style.clipPath = c.clipPath; };
  for (const n of Object.keys(L)) cur[n] = Object.assign({}, BASE);
  const init = obj(B.init) || {};
  for (const n of Object.keys(init)) if (has(L, n)) Object.assign(cur[n], props(init[n]));
  for (const n of Object.keys(L)) apply(n);
  const fx = (a) => { if (env.tsubu && !env.reduced) env.tsubu.emit(a); };

  function frames(a, from) {
    const ks = list(a.k, MAX_KEYS).filter((x) => Array.isArray(x) && x.length === 2).map(([t, p]) => [fin(t, 0, 1, 0), p]).sort((p, q) => p[0] - q[0]);
    let s = Object.assign({}, from); const out = [];
    for (const [t, p] of ks) { s = Object.assign({}, s, props(p)); out.push(Object.assign({ offset: t }, css(s))); }
    if (out.length) { out[0].offset = 0; out[out.length - 1].offset = 1; }
    return [out, s];
  }
  function arrange(items, loop, hold) {
    const runs = [], marks = [], seen = new Set(); let total = 1;
    for (const a of items) {
      if (!obj(a)) continue;
      const at = fin(a.at, 0, 20000, 0);
      if (typeof a.snd === 'string' || typeof a.fx === 'string' || typeof a.ji === 'string') { marks.push([at, a]); continue; }
      const n = a.l;
      if (!has(L, n)) continue;
      const [kf, end] = frames(a, cur[n]);
      if (kf.length < 2) continue;
      const rep = loop || a.loop === 1, d = fin(a.d, 1, 20000, 600);
      const an = L[n].animate(kf, { duration: d, delay: at, easing: EASE[a.e] || 'ease', iterations: rep ? Infinity : 1, fill: seen.has(n) ? 'forwards' : 'both' });
      seen.add(n);
      if (rep) { loops.push(an); continue; }
      if (hold) an.pause();
      cur[n] = end; runs.push([n, an]); total = Math.max(total, at + d);
    }
    return { runs, marks, total };
  }
  const fire = (a) => { if (typeof a.snd === 'string') env.play(a.snd, a.p); else if (typeof a.ji === 'string') env.fuda(a); else fx(a); };
  const settleRuns = (runs) => Promise.all(runs.map(([, an]) => an.finished.catch(() => {}))).then(() => { for (const [n, an] of runs) { apply(n); an.cancel(); } });
  function play(items, loop) {
    const r = arrange(items, loop, false);
    if (!loop) for (const [at, a] of r.marks) setTimeout(() => fire(a), at);
    return settleRuns(r.runs);
  }
  function stopLoops() { for (const a of loops) a.cancel(); loops = []; }
  function settle() {
    for (; step < steps.length; step++) for (const a of steps[step]) if (a && has(L, a.l)) { cur[a.l] = frames(a, cur[a.l])[1]; apply(a.l); }
    if (env.nuri) env.nuri.finish();
    if (env.waza && env.waza.finish) env.waza.finish();
  }
  const dan = () => { if (env.dan) env.dan(step); };
  function done() { state = 'up'; dan(); env.touch(''); if (env.tsubu && !env.reduced) env.tsubu.at(step); env.onDone(); if (!env.reduced) play(list(B.end, MAX_ANIMS), true); }
  function arrive() {
    if (step >= steps.length) done();
    else { state = 'wait'; play(list(list(B.wait, MAX_STEPS)[step - 1], MAX_ANIMS), true); ready(); }
  }
  function ready() {
    clearTimeout(yubiT);
    const t = te[step] || null;
    env.touch(t && !(t.t === 'hiku' && Math.abs(pt(t.v, [0, -1])[0]) > Math.abs(pt(t.v, [0, -1])[1]) * 1.5) ? 'none' : '');
    if (env.tsubu && !env.reduced) env.tsubu.at(step);
    if (env.reduced) return;
    if (t && t.t === 'waza' && env.waza && env.waza.ready) env.waza.ready(step);
    if (t) yubiT = setTimeout(() => { if (state === 'hidden' || state === 'wait') env.yubi(t); }, step === 0 ? 500 : 900);
  }
  let mita = new Set(), mitaT = 0, tehon = 0;
  function sagasu(t) {
    if (!lastAt || env.reduced || mitaT) return false;
    const sp = list(t.mono, 12).filter(obj), R = (s) => fin(s.r, 3, 40, 9); let best = -1, bd = 1.3;
    sp.forEach((s, i) => { const d = Math.hypot(lastAt[0] - s.x, lastAt[1] - s.y) / R(s); if (d < bd) { bd = d; best = i; } });
    if (best < 0) return false;
    if (mita.has(best)) { const m = sp.findIndex((_, i) => !mita.has(i)); if (m >= 0) best = m; }
    const s = sp[best]; clearTimeout(yubiT); env.yubi(null); mita.add(best);
    const snd = typeof s.snd === 'string' ? s.snd : t.snd; if (typeof snd === 'string') env.play(snd, s.p);
    env.fuda({ ji: s.ji, s: s.s, x: s.x, y: s.y - R(s) * 0.5 }); fx({ fx: 'kira', x: s.x, y: s.y, w: R(s), h: R(s), n: 5 });
    if (Array.isArray(s.k)) play(s.k);
    if (mita.size >= sp.length) mitaT = setTimeout(() => { if (state === 'hidden' || state === 'wait') next(); }, 2400);
    return true;
  }
  function next() {
    tehon = 0; stopLoops(); clearTimeout(yubiT); env.yubi(null); clearTimeout(mitaT); mitaT = 0; mita = new Set(); env.fuda(null);
    if (env.reduced) { settle(); done(); return; }
    state = 'busy';
    const items = steps[step++] || []; dan();
    play(items).then(arrive);
  }

  let drag = null;
  function begin(t, x, y) {
    stopLoops(); clearTimeout(yubiT); env.yubi(null); state = 'drag';
    const all = steps[step], keep = {};
    for (const a of all) if (a && has(L, a.l)) keep[a.l] = Object.assign({}, cur[a.l]);
    const r = arrange(all.filter((a) => !(a && a.ato === 1)), false, true);
    r.marks.sort((p, q) => p[0] - q[0]);
    drag = { t, r, keep, all, to: 0, p: 0, x0: x, y0: y, px: x, py: y, ang: null, sum: 0, dir: 0, shakes: 0, hit: 0, held: true, raf: 0, last: performance.now() };
    const tick = (now) => {
      if (!drag) return;
      const dt = Math.min(0.05, (now - drag.last) / 1000); drag.last = now;
      drag.p += (drag.to - drag.p) * (1 - Math.exp(-dt * 16));
      if (Math.abs(drag.to - drag.p) < 0.002) drag.p = drag.to;
      put(drag.p);
      if (!drag.held && drag.p === 0) { cancel(); return; }
      if (drag.p >= 0.999 || (!drag.held && drag.to === 1)) { finish(); return; }
      drag.raf = requestAnimationFrame(tick);
    };
    drag.raf = requestAnimationFrame(tick);
  }
  function put(p) {
    const ms = p * drag.r.total;
    for (const [, an] of drag.r.runs) an.currentTime = Math.min(ms, an.effect.getComputedTiming().endTime - 0.01);
    while (drag.hit < drag.r.marks.length && drag.r.marks[drag.hit][0] <= ms) fire(drag.r.marks[drag.hit++][1]);
    if (env.waza && env.waza.progress) env.waza.progress(step, p);
  }
  function cancel() {
    const D = drag; drag = null;
    for (const [n, an] of D.r.runs) { cur[n] = D.keep[n]; apply(n); an.cancel(); }
    state = step === 0 ? 'hidden' : 'wait';
    if (step > 0) play(list(list(B.wait, MAX_STEPS)[step - 1], MAX_ANIMS), true);
    ready();
  }
  function finish() {
    const D = drag; drag = null; state = 'busy';
    const from = D.p * D.r.total;
    for (; D.hit < D.r.marks.length; D.hit++) { const [at, a] = D.r.marks[D.hit]; setTimeout(() => fire(a), Math.max(0, at - from)); }
    for (const [, an] of D.r.runs) an.play();
    step++; dan();
    settleRuns(D.r.runs).then(() => play(D.all.filter((a) => a && a.ato === 1))).then(arrive);
  }
  function feel(x, y) {
    const t = drag.t;
    if (t.t === 'hiku') {
      const v = pt(t.v, [0, -1]), m = Math.hypot(v[0], v[1]) || 1, len = fin(t.len, 5, 120, 40);
      drag.to = clamp(((x - drag.x0) * v[0] + (y - drag.y0) * v[1]) / m / len, 0, 1);
    } else if (t.t === 'mawasu') {
      const c = pt(t.c, [50, 50]), a = Math.atan2(y - c[1], x - c[0]);
      if (drag.ang != null) { let d = a - drag.ang; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; drag.sum = Math.max(0, drag.sum + (t.w === -1 ? -d : d)); }
      drag.ang = a; drag.to = clamp(drag.sum / (Math.PI * 2 * fin(t.n, 0.1, 6, 1)), 0, 1);
    } else if (t.t === 'furu') {
      const ax = t.v === 'y' ? y - drag.py : x - drag.px;
      if (Math.abs(ax) > 5) {
        const d = Math.sign(ax);
        if (d !== drag.dir) { drag.dir = d; drag.shakes++; if (typeof t.snd === 'string') env.play(t.snd, 0.94 + drag.shakes * 0.03); drag.to = clamp(drag.shakes / fin(t.n, 2, 20, 6), 0, 1); }
        drag.px = x; drag.py = y;
      }
    }
  }

  const HK = list(B.hikari, 8).filter((h) => obj(h) && has(L, h.l)), OK = obj(B.oku), okN = OK ? Object.keys(OK).filter((n) => has(L, n)) : [];
  const lamp = { x: 50, y: 40, tx: 50, ty: 40, on: false, tilt: null, t0: performance.now() };
  function light() {
    const x = lamp.x, y = lamp.y;
    for (const h of HK) {
      const s = L[h.l].parentElement.classList.contains('win') ? L[h.l].parentElement.style : L[h.l].style, b = has(env.boxes, h.l) ? env.boxes[h.l] : [0, 0, 100, 100];
      if (Array.isArray(h.muki)) {
        const q = pt(h.muki, [50, 50]); env.alpha(h.l, clamp(1 - Math.hypot(x - q[0], y - q[1]) / fin(h.r, 10, 200, 70), 0, 1));
      } else if (h.ou === 1) {
        L[h.l].style.translate = ((x - 50) * fin(h.k, -3, 3, 1) * 100 / b[2]) + '% ' + ((y - 50) * fin(h.k, -3, 3, 1) * 100 / b[3]) + '%';
      } else {
        const r = fin(h.r, 4, 150, 34), m = 'radial-gradient(ellipse ' + (r * 100 / b[2]) + '% ' + (r * 100 / b[3]) + '% at ' + ((x - b[0]) * 100 / b[2]) + '% ' + ((y - b[1]) * 100 / b[3]) + '%,#000 ' + fin(h.shin, 0, 90, 15) + '%,transparent 100%)';
        s.maskImage = m; s.webkitMaskImage = m;
      }
    }
    for (const n of okN) { const k = fin(OK[n], -12, 12, 0); L[n].style.translate = ((x - 50) / 50 * -k) + '% ' + ((y - 50) / 50 * -k * 0.6) + '%'; }
  }
  if ((HK.length || okN.length) && !env.reduced) {
    let last = performance.now(), prev = 0;
    const tick = (now) => {
      requestAnimationFrame(tick);
      if (document.hidden || now - prev < 30) return;
      const dt = Math.min(0.06, (now - last) / 1000); last = prev = now;
      if (!lamp.on) {
        const t = (now - lamp.t0) / 1000;
        if (lamp.tilt) { lamp.tx = 50 + lamp.tilt[0] * 45; lamp.ty = 45 + lamp.tilt[1] * 45; }
        else { lamp.tx = 50 + Math.sin(t * 0.55) * 30; lamp.ty = 42 + Math.sin(t * 0.37 + 1) * 18; }
      }
      const k = 1 - Math.exp(-dt * (lamp.on ? 11 : 2.2)), dx = (lamp.tx - lamp.x) * k, dy = (lamp.ty - lamp.y) * k;
      if (Math.abs(dx) + Math.abs(dy) < 0.02) return;
      lamp.x += dx; lamp.y += dy; light();
    };
    requestAnimationFrame(tick);
    let base = null;
    addEventListener('deviceorientation', (e) => {
      if (e.gamma == null || e.beta == null) return;
      if (!base) base = [e.gamma, e.beta];
      lamp.tilt = [clamp((e.gamma - base[0]) / 28, -1, 1), clamp((e.beta - base[1]) / 28, -1, 1)];
    });
  }
  light();

  if (!env.reduced) play(list(B.idle, MAX_ANIMS), true);
  ready();

  const rubbing = () => (state === 'hidden' || state === 'wait') && te[step] && (te[step].t === 'fuku' || te[step].t === 'nuru') && !env.reduced;
  const crafting = () => (state === 'hidden' || state === 'wait' || state === 'waza') && te[step] && te[step].t === 'waza' && env.waza && !env.reduced;
  let moved = false, downAt = null, lastAt = null, kosuri = 0, mushi = false;
  const api = {
    down(x, y) { mushi = performance.now() < kosuri; if (mushi) kosuri = Math.max(kosuri, performance.now() + 900); moved = false; downAt = lastAt = [x, y]; lamp.on = true; lamp.tx = x; lamp.ty = y; if (crafting()) env.waza.down(step, x, y); },
    move(x, y) {
      if (!downAt) return false;
      lamp.tx = x; lamp.ty = y;
      if (!moved && Math.hypot(x - downAt[0], y - downAt[1]) > 2.4) moved = true;
      if (!moved) return false;
      if (obj(B.ato)) fx(Object.assign({ n: 1, w: 3, h: 3 }, B.ato, { x, y }));
      if (drag) { feel(x, y); return true; }
      if (mushi) return true;
      const t = te[step];
      if (env.reduced || !t || t.t === 'sagasu') return false;
      if (crafting()) { clearTimeout(yubiT); env.yubi(null); if (state !== 'waza') { stopLoops(); state = 'waza'; } env.waza.move(step, x, y); return true; }
      if (rubbing()) { clearTimeout(yubiT); env.yubi(null); if (env.nuri.rub(t, downAt[0], downAt[1], x, y)) { kosuri = performance.now() + 2600; mushi = true; next(); } downAt = [x, y]; return true; }
      if (state === 'hidden' || state === 'wait') { begin(t, downAt[0], downAt[1]); feel(x, y); return true; }
      return false;
    },
    up(x, y) {
      const was = moved || !!drag, omit = mushi; mushi = false; downAt = null; lamp.on = false; lamp.t0 = performance.now();
      if (drag) { drag.held = false; drag.to = drag.to >= fin(drag.t.snap, 0.1, 0.95, 0.45) ? 1 : 0; return true; }
      if (omit && was) return true;
      if (crafting()) { const used = env.waza.up(step, x, y, was); return used !== false && (was || used === true); }
      return was && (rubbing() || state === 'busy');
    },
    tap() {
      if (state === 'hidden' || state === 'wait' || state === 'waza') {
        if (crafting()) { state = 'busy'; clearTimeout(yubiT); env.yubi(null); stopLoops(); tehon = performance.now(); env.waza.auto(step); return; }
        if (te[step] && te[step].t === 'sagasu' && sagasu(te[step])) return;
        if (rubbing()) { const t = te[step]; state = 'busy'; clearTimeout(yubiT); env.yubi(null); env.nuri.auto(t).then(next); return; }
        next();
      } else if (state === 'busy' && tehon && performance.now() - tehon > 10000) {
        next();
      } else if (state === 'up' && !afterBusy && !env.reduced && Array.isArray(B.after)) { afterBusy = true; play(list(B.after, MAX_ANIMS)).then(() => { afterBusy = false; }); }
    },
    advance() { if (state !== 'up') next(); },
    get state() { return state; }, get step() { return step; },
  };
  return api;
}
