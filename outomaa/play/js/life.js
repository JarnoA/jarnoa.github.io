'use strict';
// Living things that are not Minni's friends: deer and rabbits on land, fish, dolphins and a whale in the water,
// and, in every world beyond the first, a kind of animal that lives nowhere else.
function buildLife(env) {
  const { scene, W, P, flat, dark, ell, ride } = env;
  const rnd = Math.random;
  const basic = (c, o) => new THREE.MeshBasicMaterial(Object.assign({ color: c }, o || {}));
  const near = (o, r) => Math.hypot(o.x - P.x, o.z - P.z) < r;
  let theme = {}, realm = 0;

  // ---------- rings on the water ----------
  const ringGeo = new THREE.RingGeometry(0.8, 1, 22).rotateX(-Math.PI / 2);
  const rings = [];
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(ringGeo, basic(0xffffff, { transparent: true, opacity: 0, depthWrite: false }));
    m.renderOrder = 2; m.visible = false; scene.add(m); rings.push({ m, t: -1, dur: 1, s0: 0.2, s1: 2 });
  }
  let ringI = 0;
  function ring(x, z, s1, dur, s0) {
    const r = rings[ringI]; ringI = (ringI + 1) % rings.length;
    r.t = 0; r.dur = dur || 1.2; r.s1 = s1 || 2; r.s0 = s0 || 0.2; r.m.position.set(x, 0.05, z); r.m.visible = true;
  }
  function updateRings(dt) {
    for (const r of rings) {
      if (r.t < 0) continue;
      r.t += dt; const k = r.t / r.dur;
      if (k >= 1) { r.t = -1; r.m.visible = false; continue; }
      r.m.scale.setScalar(lerp(r.s0, r.s1, k)); r.m.material.opacity = (1 - k) * 0.55;
    }
  }
  const deep = (x, z, d) => W.ground(x, z) < d;

  // ---------- Minni in the water ----------
  let wasSwim = false, rippleT = 0, swimT = 0;
  function updateWake(dt, playing) {
    const g = W.ground(P.x, P.z), sp = Math.hypot(P.vx, P.vz), inWater = g < -0.05 && P.y < 0.3;
    if ((P.swim && P.y < -0.4) || (ride.on && ride.kind === 'whale')) swimT += dt; else swimT = 0;
    if (playing && P.swim && !wasSwim && P.y < -0.3) { ring(P.x, P.z, 4.5, 1.5, 0.5); ring(P.x, P.z, 2.8, 1); Sfx.splash(); }
    wasSwim = P.swim;
    if (!inWater) return;
    rippleT -= dt;
    if (rippleT <= 0) { rippleT = sp > 1 ? 0.4 : 1.3; ring(P.x, P.z, sp > 1 ? 2.3 : 1.7, sp > 1 ? 1.1 : 1.6, 0.35); }
  }

  // ---------- fish ----------
  const fishBody = new THREE.ConeGeometry(0.13, 0.6, 5).rotateX(Math.PI / 2), fishTail = new THREE.ConeGeometry(0.13, 0.24, 3).rotateX(Math.PI / 2).translate(0, 0, -0.4);
  const FISH_COL = [0xff9a3a, 0xfff0e0, 0xff5a4a, 0xffd24a, 0x9ad8ff, 0xf7b8d0];
  const schools = [];
  for (let s = 0; s < 3; s++) {
    const sc = { live: false, x: 0, z: 0, a: 0, sp: 2.2, fish: [], jumpT: 3 + rnd() * 5, try: s * 0.7, flee: 0 };
    for (let i = 0; i < 7; i++) {
      const g = new THREE.Group(), m = basic(FISH_COL[(s * 2 + (i % 2)) % FISH_COL.length]);
      const b = new THREE.Mesh(fishBody, m); b.scale.set(0.75, 1, 1); g.add(b);
      const tl = new THREE.Mesh(fishTail, m); tl.scale.set(0.3, 1.5, 1); g.add(tl);
      g.rotation.order = 'YXZ'; g.scale.setScalar(1.6); g.visible = false; scene.add(g);
      sc.fish.push({ g, tl, ox: (rnd() - 0.5) * 3.4, oz: (rnd() - 0.5) * 4.4, ph: rnd() * 6, jump: -1, jx: 0, jz: 0 });
    }
    schools.push(sc);
  }
  function placeSchool(sc) {
    for (let k = 0; k < 5; k++) {
      const a = rnd() * TAU, d = 10 + rnd() * 48, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
      if (deep(x, z, -1.4)) { sc.live = true; sc.x = x; sc.z = z; sc.a = rnd() * TAU; sc.fish.forEach(f => { f.g.visible = true; f.jump = -1; }); return; }
    }
    sc.try = 1.6;
  }
  function updateFish(t, dt, playing) {
    for (const sc of schools) {
      if (!sc.live) { sc.try -= dt; if (sc.try <= 0) placeSchool(sc); continue; }
      const d = Math.hypot(sc.x - P.x, sc.z - P.z);
      if (d > 115) { sc.live = false; sc.fish.forEach(f => { f.g.visible = false; }); sc.try = 0.5; continue; }
      sc.flee -= dt;
      if (P.swim && d < 5.5 && sc.flee <= 0) { sc.flee = 1.6; sc.a = Math.atan2(sc.x - P.x, sc.z - P.z) + (rnd() - 0.5) * 0.8; }
      const sp = sc.flee > 0 ? 8 : sc.sp;
      sc.a += Math.sin(t * 0.4 + sc.x * 0.1) * dt * 0.6;
      const nx = sc.x + Math.sin(sc.a) * sp * dt, nz = sc.z + Math.cos(sc.a) * sp * dt;
      if (!deep(nx + Math.sin(sc.a) * 3, nz + Math.cos(sc.a) * 3, -0.9)) sc.a += 2.2 * dt * 4; else { sc.x = nx; sc.z = nz; }
      const ca = Math.cos(sc.a), sa = Math.sin(sc.a);
      sc.jumpT -= dt;
      if (sc.jumpT <= 0 && playing) {
        sc.jumpT = (theme.sea ? 1.4 : 3) + rnd() * (theme.sea ? 3 : 6);
        const f = sc.fish[Math.floor(rnd() * sc.fish.length)];
        if (f.jump < 0) { f.jump = 0; f.jx = f.g.position.x; f.jz = f.g.position.z; ring(f.jx, f.jz, 1.3, 0.8); if (d < 45) Sfx.plip(); }
      }
      for (const f of sc.fish) {
        if (f.jump >= 0) {
          f.jump += dt / 0.85; const k = Math.min(1, f.jump);
          f.g.position.set(f.jx + sa * k * 2.6, Math.sin(k * Math.PI) * 1.5 - 0.1, f.jz + ca * k * 2.6);
          f.g.rotation.set(-Math.cos(k * Math.PI) * 1.0, sc.a, 0);
          if (f.jump >= 1) { f.jump = -1; ring(f.g.position.x, f.g.position.z, 1.6, 0.9); }
          continue;
        }
        const wob = Math.sin(t * 1.3 + f.ph) * 0.5, lx = f.ox + wob, lz = f.oz + Math.cos(t * 0.9 + f.ph) * 0.6;
        f.g.position.set(sc.x + ca * lx + sa * lz, -0.1 + Math.sin(t * 2 + f.ph) * 0.03, sc.z - sa * lx + ca * lz);
        f.g.rotation.set(0, sc.a + Math.sin(t * 7 + f.ph) * 0.18, 0); f.tl.rotation.y = Math.sin(t * 12 + f.ph) * 0.5;
      }
    }
  }

  // ---------- dolphins that leap beside a swimming Minni ----------
  const dolphins = [];
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group(), skin = flat(0x6f8fb0), pale = flat(0xe6eef4);
    { const o = ell(0.36, 1, 1, 3.1, skin); g.add(o); }
    { const o = ell(0.3, 0.9, 0.7, 2.6, pale); o.position.set(0, -0.12, 0.1); g.add(o); }
    { const o = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 5), skin); o.rotation.x = Math.PI / 2; o.position.set(0, -0.03, 1.25); g.add(o); }
    { const o = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 4), skin); o.position.set(0, 0.5, -0.1); o.rotation.x = -0.5; o.scale.x = 0.35; g.add(o); }
    for (const sd of [-1, 1]) {
      const fl = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.3), skin); fl.position.set(sd * 0.25, 0, -1.25); fl.rotation.y = sd * 0.5; g.add(fl);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.05, 0.22), skin); fin.position.set(sd * 0.42, -0.2, 0.45); fin.rotation.z = -sd * 0.5; g.add(fin);
      const e = new THREE.Mesh(new THREE.IcosahedronGeometry(0.04, 0), dark(0x101018)); e.position.set(sd * 0.25, 0.08, 0.8); g.add(e);
    }
    g.rotation.order = 'YXZ'; g.visible = false; scene.add(g);
    dolphins.push({ g, t: -1, wait: 1 + i * 0.8, x: 0, z: 0, a: 0, side: i ? 1 : -1 });
  }
  let dolphinCd = 0, dolphinOn = false;
  function updateDolphins(t, dt, playing) {
    dolphinCd -= dt;
    if (!dolphinOn && playing && swimT > (theme.sea ? 2 : 4) && dolphinCd <= 0 && deep(P.x, P.z, -2)) { dolphinOn = true; dolphins.forEach((d, i) => { d.wait = 0.2 + i * 0.7; }); Sfx.chirp(); }
    if (dolphinOn && swimT <= 0) { dolphinOn = false; dolphinCd = theme.sea ? 8 : 25; }
    for (const d of dolphins) {
      if (d.t < 0) {
        if (!dolphinOn) continue;
        d.wait -= dt;
        if (d.wait > 0) continue;
        const sp = Math.hypot(P.vx, P.vz), a = sp > 1 ? Math.atan2(P.vx, P.vz) : P.yaw, off = 3.2 + rnd() * 2.5;
        d.a = a + (rnd() - 0.5) * 0.3; d.x = P.x + Math.cos(a) * d.side * off - Math.sin(a) * 2; d.z = P.z - Math.sin(a) * d.side * off - Math.cos(a) * 2;
        if (!deep(d.x, d.z, -1.2) || !deep(d.x + Math.sin(d.a) * 7, d.z + Math.cos(d.a) * 7, -1.2)) { d.wait = 0.6; continue; }
        d.t = 0; d.g.visible = true; ring(d.x, d.z, 2.6, 1); if (rnd() < 0.5) Sfx.plip();
      }
      d.t += dt / 1.35; const k = Math.min(1, d.t);
      const x = d.x + Math.sin(d.a) * k * 7.5, z = d.z + Math.cos(d.a) * k * 7.5;
      d.g.position.set(x, Math.sin(k * Math.PI) * 2.3 - 0.35, z); d.g.rotation.set(-Math.cos(k * Math.PI) * 0.95, d.a, 0);
      if (d.t >= 1) { d.t = -1; d.g.visible = false; d.wait = 0.9 + rnd() * 2; ring(x, z, 3, 1.1); Sfx.splash(); }
    }
  }

  // ---------- a whale that comes up to breathe ----------
  const sw = (() => {
    const g = new THREE.Group(), skin = flat(0x34506a);
    const back = ell(1, 3.1, 1.7, 9.5, skin); g.add(back);
    { const o = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.3, 4), skin); o.position.set(0, 1.7, -3.2); o.rotation.x = -0.6; o.scale.x = 0.3; g.add(o); }
    const fluke = new THREE.Group(); fluke.position.set(0, 0, -10.5); fluke.scale.setScalar(1.7); g.add(fluke);
    fluke.add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 3.4, 6).translate(0, 1.7, 0), skin));
    for (const sd of [-1, 1]) { const o = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3.4, 4).translate(0, 1.7, 0), skin); o.position.set(0, 3.3, 0); o.rotation.z = -sd * 1.25; o.scale.z = 0.2; fluke.add(o); }
    const puffs = [];
    for (let i = 0; i < 7; i++) { const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xffffff, depthWrite: false, transparent: true, opacity: 0 })); p.position.set(0, 0, 6.5); g.add(p); puffs.push(p); }
    g.rotation.order = 'YXZ'; g.visible = false; scene.add(g);
    return { g, back, fluke, puffs, t: -1, cd: 20 + rnd() * 30, x: 0, z: 0, a: 0, did: 0, sp: 99, waited: 0, riding: false, rideT: 0, v: 0, wake: 0 };
  })();
  // The whale can be ridden: reach it while it is up and it carries Minni across the water.
  function endRide(text) { ride.on = false; sw.riding = false; sw.t = 6.2; sw.did = 2; if (text) env.hint(text, 6); }
  function updateWhale(t, dt, playing) {
    if (sw.t < 0) {
      if (!playing) return;
      sw.cd -= dt;
      if (sw.cd > 0) return;
      for (let k = 0; k < 8; k++) {
        const a = env.cam.yaw + (rnd() - 0.5) * 2.2, d = 28 + rnd() * 36, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
        if (deep(x, z, -3) && deep(x + 12, z, -2) && deep(x - 12, z, -2) && deep(x, z + 12, -2) && deep(x, z - 12, -2)) {
          sw.t = 0; sw.x = x; sw.z = z; sw.a = a + Math.PI / 2 * (rnd() < 0.5 ? 1 : -1); sw.did = 0; sw.g.visible = true; sw.waited = 0; sw.sp = -1.7; sw.riding = false;
          sw.cd = theme.sea ? 28 + rnd() * 30 : 75 + rnd() * 90; Sfx.whale(); return;
        }
      }
      sw.cd = 5; return;
    }
    sw.sp += dt;
    let y, tilt = -0.05, fu = 0;
    if (sw.riding) {
      if (!ride.on) { sw.riding = false; sw.t = 6.2; sw.did = 2; }
      sw.rideT += dt; sw.v += (8.5 - sw.v) * Math.min(1, dt * 0.7);
      let best = null;
      for (const da of [0, 0.4, -0.4, 0.8, -0.8, 1.3, -1.3, 1.9, -1.9, 2.6, -2.6]) {
        const a = sw.a + da;
        if (deep(sw.x + Math.sin(a) * 12, sw.z + Math.cos(a) * 12, -2.2) && deep(sw.x + Math.sin(a) * 26, sw.z + Math.cos(a) * 26, -1.8)) { best = da; break; }
      }
      if (sw.riding && best == null) endRide('The water ends here. The whale lets Minni off.');
      else if (sw.riding && sw.rideT > 75) endRide('The whale dives. That was a long ride.');
      else if (sw.riding) {
        sw.a += clamp(best, -1, 1) * dt * 0.9;
        sw.x += Math.sin(sw.a) * sw.v * dt; sw.z += Math.cos(sw.a) * sw.v * dt;
        sw.wake -= dt;
        if (sw.wake <= 0) { sw.wake = 0.45; ring(sw.x - Math.sin(sw.a) * 9, sw.z - Math.cos(sw.a) * 9, 7, 1.8, 2.5); }
        if (sw.sp > 15) { sw.sp = 0; Sfx.spout(); }
      }
      y = -0.1 + Math.sin(t * 1.2) * 0.12; tilt = -0.03;
      ride.x = sw.x + Math.sin(sw.a) * 2; ride.z = sw.z + Math.cos(sw.a) * 2; ride.cy = y; ride.y = y + 1.62; ride.yaw = sw.a;
    } else {
      const d = Math.hypot(P.x - sw.x, P.z - sw.z);
      // it waits a little for a dog that is swimming toward it
      if (sw.t > 4.5 && sw.t < 6 && playing && P.swim && d < 45 && sw.waited < 16) sw.waited += dt; else sw.t += dt;
      const T = sw.t;
      sw.x += Math.sin(sw.a) * 1.6 * dt; sw.z += Math.cos(sw.a) * 1.6 * dt;
      const up = smooth(0, 2, T) * (1 - smooth(6, 8, T));
      y = -2.6 + up * 2.5 + Math.sin(T * 1.2) * 0.1; tilt = -0.05 + smooth(6, 8, T) * 0.3;
      fu = smooth(6.4, 8.2, T) * (1 - smooth(9, 11, T));
      if (sw.did === 0 && T > 0.5) { sw.did = 1; ring(sw.x, sw.z, 13, 2.6, 4); }
      if (sw.did === 1 && T > 1.7) { sw.did = 2; Sfx.spout(); }
      if (sw.did === 2 && T > 8.2) { sw.did = 3; ring(sw.x - Math.sin(sw.a) * 13, sw.z - Math.cos(sw.a) * 13, 7, 2, 2); }
      if (sw.did === 3 && T > 10.4) { sw.did = 4; ring(sw.x - Math.sin(sw.a) * 13, sw.z - Math.cos(sw.a) * 13, 9, 2.4, 2); Sfx.splash(); }
      if (playing && up > 0.9 && T < 6.2 && !ride.on && P.y < 2.6) {
        const dx = P.x - sw.x, dz = P.z - sw.z, lz = dx * Math.sin(sw.a) + dz * Math.cos(sw.a), lx = dx * Math.cos(sw.a) - dz * Math.sin(sw.a);
        if (Math.abs(lx) < 3.8 && lz > -9 && lz < 8.5) {
          sw.riding = true; sw.rideT = 0; sw.v = 1.6; sw.wake = 0; ride.on = true; ride.kind = 'whale';
          ride.x = sw.x + Math.sin(sw.a) * 2; ride.z = sw.z + Math.cos(sw.a) * 2; ride.cy = y; ride.y = y + 1.62; ride.yaw = sw.a;
          env.joy(6); Sfx.whale(); env.partyHop(); env.hint('Minni is riding the whale. Jump to hop off.', 7);
        }
      }
      if (T > 11.5) { sw.t = -1; sw.g.visible = false; }
    }
    sw.g.position.set(sw.x, y, sw.z); sw.g.rotation.set(tilt, sw.a, Math.sin(t * 0.8) * 0.04);
    sw.fluke.position.y = -7 + fu * 6.4; sw.fluke.rotation.x = -0.9 + fu * 0.75;
    sw.puffs.forEach((p, i) => {
      const k = (sw.sp - i * 0.16) / 2.2;
      if (k < 0 || k > 1) { p.material.opacity = 0; return; }
      p.position.set(Math.sin(i * 2.4) * k * 1.2, 1.4 + k * (5 + i * 0.5), 6.5 + Math.cos(i * 1.7) * k * 1.2); p.scale.setScalar(1.2 + k * 3.2); p.material.opacity = (1 - k) * 0.75;
    });
  }

  // ---------- deer: friendly, and fun to chase ----------
  function makeDeer(kind) {
    const g = new THREE.Group(), fur = flat(kind === 'fawn' ? 0xc99a62 : kind === 'stag' ? 0xa06c3e : 0xb07a48), pale = flat(0xf3eadb), dk = flat(0x4a3324), legs = [];
    { const o = ell(0.34, 1, 1.02, 2.1, fur); o.position.y = 1.15; g.add(o); }
    { const o = ell(0.27, 1, 0.8, 1.7, pale); o.position.set(0, 1.0, 0.02); g.add(o); }
    { const o = ell(0.12, 1, 1.2, 0.8, pale); o.position.set(0, 1.3, -0.72); g.add(o); }
    const neck = new THREE.Group(); neck.position.set(0, 1.28, 0.55); g.add(neck);
    { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.19, 0.85, 6).translate(0, 0.42, 0), fur); o.rotation.x = 0.45; neck.add(o); }
    const head = new THREE.Group(); head.position.set(0, 0.8, 0.42); neck.add(head);
    head.add(ell(0.16, 1, 1, 1.55, fur));
    { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), dark(0x1a1410)); o.position.set(0, -0.02, 0.26); head.add(o); }
    for (const sd of [-1, 1]) {
      const e = new THREE.Mesh(new THREE.IcosahedronGeometry(0.034, 0), dark(0x1a1410)); e.position.set(sd * 0.115, 0.05, 0.08); head.add(e);
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.27, 4), fur); ear.position.set(sd * 0.2, 0.13, -0.1); ear.rotation.z = -sd * 1.0; head.add(ear);
      if (kind === 'stag') {
        const an = new THREE.Group(); an.position.set(sd * 0.09, 0.14, -0.06); an.rotation.z = -sd * 0.45; an.rotation.x = -0.25; head.add(an);
        an.add(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.75, 4).translate(0, 0.37, 0), pale));
        for (let i = 0; i < 3; i++) { const tn = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.025, 0.3, 4).translate(0, 0.15, 0), pale); tn.position.y = 0.25 + i * 0.2; tn.rotation.x = 0.9; tn.rotation.z = -sd * 0.3 * (i - 1); an.add(tn); }
      }
      for (const z of [0.52, -0.5]) {
        const l = new THREE.Group(); l.position.set(sd * 0.17, 0.98, z);
        l.add(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.9, 0.09).translate(0, -0.45, 0), fur)); l.add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.11).translate(0, -0.93, 0), dk));
        g.add(l); legs.push(l);
      }
    }
    if (kind === 'fawn') for (let i = 0; i < 7; i++) { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), pale); const a = (i % 2 ? 1 : -1) * (0.5 + (i % 3) * 0.25); o.position.set(Math.sin(a) * 0.33, 1.15 + Math.cos(a) * 0.33, -0.5 + i * 0.16); g.add(o); }
    g.scale.setScalar(kind === 'stag' ? 1.35 : kind === 'doe' ? 1.2 : 0.75);
    return { g, legs, neck, head };
  }
  const deer = [], herd = { live: false, x: 0, z: 0, retry: 1, chase: 0 };
  ['stag', 'doe', 'doe', 'doe', 'fawn'].forEach(k => {
    const d = makeDeer(k); d.g.rotation.order = 'YXZ'; d.g.visible = false; scene.add(d.g);
    deer.push(Object.assign(d, { x: 0, z: 0, a: 0, mode: 'graze', t: rnd() * 4, sp: 0, ph: rnd() * 6, nk: 0, turn: rnd() < 0.5 ? 1 : -1 }));
  });
  function homeGround(x, z, all) {
    if (W.ground(x, z) < 1) return false;
    if (all) return true;
    const b = W.biomeAt(x, z); return (b === 0 || b === 11) && W.bW > 0.55;
  }
  function hideDeer() { herd.live = false; deer.forEach(q => { q.g.visible = false; }); }
  const visiting = id => !!env.next && env.next() === id;
  function placeHerd() {
    const dm = theme.deer || (visiting(35) ? 'all' : null);
    if (!dm) { hideDeer(); herd.retry = 5; return; }
    for (let k = 0; k < 6; k++) {
      const a = rnd() * TAU, d = 65 + rnd() * 110, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
      if (!homeGround(x, z, dm === 'all')) continue;
      herd.live = true; herd.x = x; herd.z = z; herd.chase = 0;
      deer.forEach((q, i) => { const b = i * 1.3 + rnd(), r = 3 + rnd() * 8; q.x = x + Math.cos(b) * r; q.z = z + Math.sin(b) * r; q.a = rnd() * TAU; q.mode = 'graze'; q.t = rnd() * 5; q.sp = 0; q.g.visible = true; });
      return;
    }
    hideDeer(); herd.retry = 4;
  }
  function updateDeer(t, dt, playing) {
    if (!herd.live) { herd.retry -= dt; if (herd.retry <= 0) placeHerd(); return; }
    const psp = Math.hypot(P.vx, P.vz);
    let chasing = false, ax = 0, az = 0;
    for (const q of deer) {
      const dx = q.x - P.x, dz = q.z - P.z, d = Math.hypot(dx, dz) || 1, toward = (P.vx * dx + P.vz * dz) / d;
      q.t -= dt;
      const step = (sp) => {
        const nx = q.x + Math.sin(q.a) * sp * dt, nz = q.z + Math.cos(q.a) * sp * dt;
        if (W.ground(nx + Math.sin(q.a) * 2, nz + Math.cos(q.a) * 2) < 0.8) q.a += q.turn * dt * 5; else { q.x = nx; q.z = nz; }
      };
      if (q.mode !== 'flee' && playing && d < 16 && toward > 5) { q.mode = 'flee'; q.t = 1.5 + rnd() * 1.3; q.a = Math.atan2(dx, dz) + (rnd() - 0.5) * 0.9; q.turn = rnd() < 0.5 ? 1 : -1; }
      if (q.mode === 'flee') {
        q.sp += (15.5 - q.sp) * Math.min(1, dt * 5);
        if (d < 13 && toward > 3) { q.t = Math.max(q.t, 0.5); q.a += angDiff(Math.atan2(dx, dz), q.a) * Math.min(1, dt * 1.5); }
        step(q.sp);
        if (d < 36 && toward > 2) chasing = true;
        if (q.t <= 0 || d > 40) { q.mode = 'watch'; q.t = 2 + rnd() * 2.5; }
      } else if (q.mode === 'watch') {
        q.sp *= 1 - Math.min(1, dt * 6);
        q.a += angDiff(Math.atan2(-dx, -dz), q.a) * Math.min(1, dt * 5);
        if (q.t <= 0) { q.mode = psp < 1 && d < 30 && rnd() < 0.5 ? 'come' : 'graze'; q.t = q.mode === 'come' ? 10 : 3 + rnd() * 6; }
      } else if (q.mode === 'come') {
        q.a += angDiff(Math.atan2(-dx, -dz), q.a) * Math.min(1, dt * 4);
        q.sp = d > 3.8 ? 2.6 : 0; if (q.sp) step(q.sp);
        if (psp > 4) { q.mode = 'watch'; q.t = 1; } else if (q.t <= 0) { q.mode = 'graze'; q.t = 4 + rnd() * 5; }
      } else if (q.mode === 'walk') {
        q.sp = 1.7; step(q.sp);
        if (q.t <= 0) { q.mode = 'graze'; q.t = 3 + rnd() * 7; }
      } else {
        q.sp = 0;
        if (q.t <= 0) {
          const hx = herd.x - q.x, hz = herd.z - q.z;
          q.mode = 'walk'; q.t = 1.5 + rnd() * 3; q.a = Math.hypot(hx, hz) > 16 ? Math.atan2(hx, hz) : q.a + (rnd() - 0.5) * 2.4;
        }
        if (playing && psp < 1 && d < 26 && d > 6 && rnd() < dt * 0.07) { q.mode = 'come'; q.t = 10; }
      }
      const run = q.mode === 'flee', moving = q.sp > 0.3;
      q.ph += dt * (run ? 11 : moving ? 5.5 : 0);
      q.g.position.set(q.x, W.ground(q.x, q.z) + (run ? Math.abs(Math.sin(q.ph)) * 0.8 : 0), q.z);
      q.g.rotation.set(run ? Math.cos(q.ph) * 0.12 : 0, q.a, 0);
      const s1 = Math.sin(q.ph) * (run ? 0.95 : moving ? 0.42 : 0);
      if (run) { q.legs[0].rotation.x = q.legs[2].rotation.x = s1; q.legs[1].rotation.x = q.legs[3].rotation.x = -s1; }
      else { q.legs[0].rotation.x = q.legs[3].rotation.x = s1; q.legs[1].rotation.x = q.legs[2].rotation.x = -s1; }
      q.nk += ((q.mode === 'graze' ? 1 : 0) - q.nk) * Math.min(1, dt * 3);
      q.neck.rotation.x = q.nk * 1.3 + (q.mode === 'graze' ? Math.sin(t * 3 + q.ph) * 0.05 : 0); q.head.rotation.x = -q.nk * 0.5;
      ax += q.x; az += q.z;
    }
    herd.x = ax / deer.length; herd.z = az / deer.length;
    if (chasing) { herd.chase += dt; env.joy(1.2); if (herd.chase > 2.2) { herd.chase = -6; env.onChase(); } }
    else if (herd.chase > 0) herd.chase = Math.max(0, herd.chase - dt * 0.5); else herd.chase = Math.min(0, herd.chase + dt);
    if (!near(herd, 300)) placeHerd();
  }

  // ---------- rabbits: they are not afraid of Minni, they come to see her ----------
  const buns = [];
  for (let i = 0; i < 9; i++) {
    const c = env.makeCritter('rabbit', 1000 + i * 77); c.g.rotation.order = 'YXZ'; c.g.visible = false; scene.add(c.g);
    buns.push({ c, x: 0, z: 0, sx: 0, sz: 0, vx: 0, vz: 0, hop: -1, wait: rnd() * 2, live: false, retry: i * 0.4, face: 0 });
  }
  let bunN = 0;
  function placeBun(b) {
    const all = theme.buns === 'all' || !theme.buns;
    for (let k = 0; k < 5; k++) {
      const a = rnd() * TAU, d = (all ? 16 : 28) + rnd() * 58, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
      if (homeGround(x, z, all)) { b.x = x; b.z = z; b.hop = -1; b.live = true; b.c.g.visible = true; return; }
    }
    b.live = false; b.c.g.visible = false; b.retry = 3 + rnd() * 3;
  }
  function updateBuns(t, dt, playing) {
    const psp = Math.hypot(P.vx, P.vz);
    let close = false;
    const want = theme.buns === 'all' ? 9 : theme.buns || visiting(34) ? 3 : 0;
    buns.forEach((b, i) => {
      const on = i < want;
      if (!b.live) { if (!on) return; b.retry -= dt; if (b.retry <= 0) placeBun(b); return; }
      const dx = b.x - P.x, dz = b.z - P.z, d = Math.hypot(dx, dz) || 1;
      if (!on && d > 70) { b.live = false; b.c.g.visible = false; return; }
      if (d > 170) { placeBun(b); return; }
      if (b.hop < 0) {
        b.wait -= dt;
        if (b.wait <= 0) {
          let a = rnd() * TAU, len = 0.9 + rnd() * 1.8;
          if (d < 5 && psp > 9 && (P.vx * dx + P.vz * dz) / d > 6) { a = Math.atan2(dx, dz) + (rnd() - 0.5) * 1.2; len = 3.4; }
          else if (d < 20 && d > 2.3) { a = Math.atan2(-dx, -dz) + (rnd() - 0.5) * 1.3; len = Math.min(2.1, d - 1.9); }
          b.vx = Math.sin(a) * len; b.vz = Math.cos(a) * len;
          if (W.ground(b.x + b.vx, b.z + b.vz) < 0.5) { b.vx = -b.vx; b.vz = -b.vz; }
          b.sx = b.x; b.sz = b.z; b.hop = 0; b.face = Math.atan2(b.vx, b.vz);
        } else if (d < 6) b.face += angDiff(Math.atan2(-dx, -dz), b.face) * Math.min(1, dt * 5);
      } else {
        b.hop += dt / 0.36; const k = Math.min(1, b.hop); b.x = b.sx + b.vx * k; b.z = b.sz + b.vz * k;
        if (b.hop >= 1) { b.hop = -1; b.wait = d < 20 ? 0.2 + rnd() * 0.9 : 0.6 + rnd() * 2.6; }
      }
      const k = b.hop < 0 ? 0 : Math.sin(Math.min(1, b.hop) * Math.PI);
      b.c.g.position.set(b.x, W.ground(b.x, b.z) + k * 0.75, b.z); b.c.g.rotation.set(-k * 0.25, b.face, 0);
      b.c.legs[1].rotation.x = b.c.legs[3].rotation.x = k * 0.9; b.c.legs[0].rotation.x = b.c.legs[2].rotation.x = -k * 0.5;
      if (d < 2.8) close = true;
    });
    if (close && playing) { env.joy(0.6); env.onRabbit(); }
  }

  // ---------- the locals: one kind of animal for every world beyond the first ----------
  const SYL = ['tu', 'vi', 'mo', 'lo', 'na', 'ri', 'pe', 'ku', 'sa', 'li', 'ho', 'ne', 'ta', 'pu', 'mi', 'ro', 'ka', 'su', 'ny', 'ol'];
  let locals = [], localName = '', localMet = false, localGeo = [];
  function makeLocal(seed, k) {
    const r = mulberry32(seed), g = new THREE.Group(), legs = [];
    const bl = 1.3 + r() * 1.3, bh = 0.8 + r() * 0.55, leg = 0.45 + r() * r() * 1.9, nk = r() < 0.35 ? 0.25 : 0.5 + r() * 2.1, nTilt = 0.15 + r() * 0.6;
    const c1 = new THREE.Color().setHSL(r(), 0.35 + r() * 0.4, 0.42 + r() * 0.25), c2 = c1.clone().offsetHSL(0.04, -0.1, 0.22), c3 = new THREE.Color().setHSL(r(), 0.9, 0.7);
    const m1 = flat(c1), m2 = flat(c2), mg = basic(c3);
    const ears = Math.floor(r() * 4), horns = Math.floor(r() * 4), tailK = Math.floor(r() * 3), plates = r() < 0.3, spots = r() < 0.45, six = r() < 0.18;
    const top = leg + 0.38 * bh;
    const add = (o, p) => { (p || g).add(o); localGeo.push(o.geometry); return o; };
    { const o = add(ell(0.42, 1, bh, bl, m1)); o.position.y = top; }
    { const o = add(ell(0.34, 1, bh * 0.8, bl * 0.8, m2)); o.position.set(0, top - 0.14, 0.03); }
    const zs = six ? [0.6, 0, -0.6] : [0.5, -0.5];
    for (const sd of [-1, 1]) for (const z of zs) {
      const l = new THREE.Group(); l.position.set(sd * 0.22, leg + 0.1, z * bl * 0.62);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.13, leg + 0.1, 0.13).translate(0, -(leg + 0.1) / 2, 0), m1), l); g.add(l); legs.push(l);
    }
    const neck = new THREE.Group(); neck.position.set(0, top + 0.1, bl * 0.34); neck.rotation.x = nTilt; g.add(neck);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, nk + 0.2, 6).translate(0, nk / 2, 0), m1), neck);
    const head = new THREE.Group(); head.position.set(0, nk + 0.12, 0.08); head.rotation.x = -nTilt; neck.add(head);
    add(ell(0.24, 1, 0.9, 1.3, m1), head);
    { const o = add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), dark(0x1a1410)), head); o.position.set(0, -0.03, 0.31); }
    for (const sd of [-1, 1]) {
      { const o = add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 0), dark(0x1a1410)), head); o.position.set(sd * 0.15, 0.06, 0.16); }
      if (ears === 1) { const o = add(new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 4), m1), head); o.position.set(sd * 0.17, 0.26, -0.05); }
      if (ears === 2) { const o = add(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.6, 0.05), m1), head); o.position.set(sd * 0.14, 0.42, -0.05); o.rotation.z = -sd * 0.2; }
      if (ears === 3) { const o = add(ell(0.16, 1, 1, 0.3, m2), head); o.position.set(sd * 0.27, 0.12, -0.05); }
      if (horns === 2) { const o = add(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.5, 4), m2), head); o.position.set(sd * 0.1, 0.36, 0.05); o.rotation.z = -sd * 0.35; }
      if (horns === 3) { const o = add(new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.6, 4), m2), head); o.position.set(sd * 0.2, 0.0, 0.25); o.rotation.x = 1.9; }
    }
    if (horns === 1) { const o = add(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.65, 5), mg), head); o.position.set(0, 0.4, 0.12); o.rotation.x = 0.3; }
    let tail = null;
    if (tailK === 1) { tail = add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.15, 0), m2)); tail.position.set(0, top + 0.1, -bl * 0.44); }
    if (tailK === 2) { tail = new THREE.Group(); tail.position.set(0, top + 0.05, -bl * 0.4); tail.rotation.x = -2.2; g.add(tail); add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.07, 1, 5).translate(0, 0.5, 0), m1), tail); const o = add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 0), mg), tail); o.position.y = 1; }
    if (plates) for (let i = 0; i < 5; i++) { const o = add(new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.36, 4), m2)); o.position.set(0, top + 0.36 * bh, (i - 2) * bl * 0.16); }
    if (spots) for (let i = 0; i < 6; i++) { const o = add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.06, 0), mg)); const a = (i % 2 ? 1 : -1) * (0.5 + (i % 3) * 0.2); o.position.set(Math.sin(a) * 0.42, top + Math.cos(a) * 0.4 * bh, (i - 2.5) * bl * 0.13); }
    const size = (0.7 + r() * r() * 2.1) * k;
    g.scale.setScalar(size);
    return { g, legs, neck, tail, hop: r() < 0.3, speed: 1 + r() * 2.6, size };
  }
  function clearLocals() { for (const l of locals) scene.remove(l.g); for (const g of localGeo) g.dispose(); locals = []; localGeo = []; }
  function placeLocals() {
    for (let k = 0; k < 6; k++) {
      const a = rnd() * TAU, d = 60 + rnd() * 100, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
      if (W.ground(x, z) < 1.2) continue;
      locals.forEach((l, i) => { const b = i * 1.6 + rnd(), r = 3 + rnd() * 7 * l.size; l.x = x + Math.cos(b) * r; l.z = z + Math.sin(b) * r; l.a = a + (rnd() - 0.5); l.g.visible = true; });
      return true;
    }
    locals.forEach(l => { l.g.visible = false; }); return false;
  }
  let localRetry = 0, localsLive = false;
  function setLocals() {
    clearLocals(); localMet = false; localsLive = false; localName = '';
    if (realm === 0 || !theme.wild) return;
    const seed = (env.save.seed ^ Math.imul(realm + 11, 40503)) | 0, r = mulberry32(seed + 5);
    const n = 2 + Math.floor(r() * 2); let name = ''; for (let i = 0; i < n; i++) name += SYL[Math.floor(r() * SYL.length)];
    localName = name.charAt(0).toUpperCase() + name.slice(1);
    for (let i = 0; i < 4; i++) { const l = makeLocal(seed, i === 3 ? 0.55 : 1 - i * 0.08); l.g.visible = false; scene.add(l.g); locals.push(Object.assign(l, { x: 0, z: 0, a: 0, ph: i * 1.7, stop: 0 })); }
    localRetry = 0.5;
  }
  function updateLocals(t, dt, playing) {
    if (!locals.length) return;
    if (!localsLive) { localRetry -= dt; if (localRetry <= 0) { localsLive = placeLocals(); localRetry = 3; } return; }
    let cx = 0, cz = 0;
    for (const l of locals) {
      const dx = P.x - l.x, dz = P.z - l.z, d = Math.hypot(dx, dz);
      const looks = d < 6 + l.size * 2;
      if (looks) l.a += angDiff(Math.atan2(dx, dz), l.a) * Math.min(1, dt * 3);
      else {
        l.a += Math.sin(t * 0.3 + l.ph) * dt * 0.3;
        const nx = l.x + Math.sin(l.a) * l.speed * dt, nz = l.z + Math.cos(l.a) * l.speed * dt;
        if (W.ground(nx + Math.sin(l.a) * 3, nz + Math.cos(l.a) * 3) < 0.8) l.a += dt * 2.5; else { l.x = nx; l.z = nz; }
      }
      const mv = looks ? 0 : 1; l.ph += dt * mv * (l.hop ? 5 : 2.2 + l.speed);
      const up = l.hop ? Math.abs(Math.sin(l.ph)) * 0.5 * l.size * mv : 0;
      l.g.position.set(l.x, W.ground(l.x, l.z) - 0.05 + up, l.z); l.g.rotation.y = l.a;
      const s1 = Math.sin(l.ph) * 0.45 * mv;
      l.legs.forEach((lg, i) => { lg.rotation.x = l.hop ? (i % 2 ? -s1 : s1) * 0.8 : ((i + (i >> 1)) % 2 ? -s1 : s1); });
      if (l.tail) l.tail.rotation.z = Math.sin(t * 3 + l.ph) * 0.3;
      l.neck.rotation.z = looks ? Math.sin(t * 1.5 + l.ph) * 0.12 : 0;
      cx += l.x; cz += l.z;
      if (playing && !localMet && d < 9 + l.size * 2) { localMet = true; env.joy(2); env.hint('These are the ' + localName + '. They live only in this world.', 8); Sfx.chirp(); }
    }
    if (Math.hypot(cx / locals.length - P.x, cz / locals.length - P.z) > 290) { localsLive = false; localRetry = 0.5; }
  }

  function reset() {
    schools.forEach(sc => { sc.live = false; sc.try = rnd() * 1.5; sc.fish.forEach(f => { f.g.visible = false; }); });
    dolphins.forEach(d => { d.t = -1; d.g.visible = false; }); dolphinOn = false; swimT = 0;
    sw.t = -1; sw.g.visible = false; if (sw.riding) ride.on = false; sw.riding = false; sw.cd = theme.sea ? 12 + rnd() * 15 : 25 + rnd() * 40;
    herd.retry = 0.3; hideDeer();
    buns.forEach((b, i) => { b.live = false; b.c.g.visible = false; b.retry = 0.3 + i * 0.25; });
    localsLive = false; localRetry = 0.5; locals.forEach(l => { l.g.visible = false; });
  }
  return {
    setTheme(th, r) { theme = th || {}; realm = r; bunN = theme.buns === 'all' ? 9 : theme.buns ? 3 : 0; setLocals(); reset(); },
    reset,
    update(t, dt, playing) {
      updateRings(dt); updateWake(dt, playing); updateFish(t, dt, playing); updateDolphins(t, dt, playing); updateWhale(t, dt, playing);
      updateDeer(t, dt, playing); updateBuns(t, dt, playing); updateLocals(t, dt, playing);
    },
    // a bark carries over water: if the whale is under there, it comes up sooner
    onBark() {
      if (sw.t >= 0 || sw.cd < 3) return null;
      for (let k = 0; k < 8; k++) { const a = k * TAU / 8, x = P.x + Math.sin(a) * 34, z = P.z + Math.cos(a) * 34; if (deep(x, z, -3)) { sw.cd = 1.5 + rnd() * 2; return 'Something big stirs under the water.'; } }
      return null;
    },
    rabbits: () => true,   // where they do not live, they come to visit when it is their turn
    deer: () => true,
    localName: () => localName,
    debug: { deer, herd, buns, schools, dolphins, sw, get locals() { return locals; }, ring }
  };
}
