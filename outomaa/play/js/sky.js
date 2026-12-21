'use strict';
// What hangs in the sky of each world: planets, moons, a great ship, a rainbow bridge and so on.
// Everything here sits in the sky box, which moves with the camera, so it always stays far away.
function buildSkySights(skyBox, W) {
  const K = W.kit, { T, M, seg, Builder } = K;
  let items = [], trash = [];
  const C = hex => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const at = (az, el, d) => new THREE.Vector3(Math.cos(el) * Math.sin(az) * d, Math.sin(el) * d, Math.cos(el) * Math.cos(az) * d);
  const keep = o => { trash.push(o); return o; };
  const basic = o => keep(new THREE.MeshBasicMaterial(Object.assign({ fog: false, transparent: true, depthWrite: false }, o)));
  const solid = () => keep(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, transparent: true, side: THREE.DoubleSide }));
  const canvasTex = (size, draw) => { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); return keep(new THREE.CanvasTexture(c)); };
  const sprite = (map, color, add) => new THREE.Sprite(keep(new THREE.SpriteMaterial({ map, color: color != null ? color : 0xffffff, fog: false, depthWrite: false, transparent: true, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })));
  const meshOf = (b, mat) => { const m = b.mesh(mat); keep(m.geometry); m.renderOrder = -8; m.frustumCulled = false; return m; };
  const stick = (b, x, y, z, dx, dy, dz, len, rad, c, c2, t) => { const l = Math.hypot(dx, dy, dz) || 1; seg(b, t || T.cyl, x, y, z, dx / l, dy / l, dz / l, len, rad, c, c2); };
  const put = (o, upd) => { o.renderOrder = o.renderOrder || -8; skyBox.add(o); items.push({ o, upd }); return o; };

  const moonTex = (color, rabbit, face) => canvasTex(128, (g, s) => {
    g.fillStyle = color; g.beginPath(); g.arc(64, 64, 60, 0, TAU); g.fill();
    g.globalAlpha = 0.13; g.fillStyle = '#3a3a50';
    for (const q of [[40, 45, 14], [82, 38, 9], [72, 84, 17], [36, 86, 8], [96, 70, 7], [58, 60, 6]]) { g.beginPath(); g.arc(q[0], q[1], q[2], 0, TAU); g.fill(); }
    if (rabbit) { g.globalAlpha = 0.34; g.fillStyle = '#5a5a78'; g.beginPath(); g.ellipse(70, 80, 22, 15, -0.2, 0, TAU); g.fill(); g.beginPath(); g.arc(48, 62, 12, 0, TAU); g.fill(); g.beginPath(); g.ellipse(42, 38, 5, 17, -0.25, 0, TAU); g.fill(); g.beginPath(); g.ellipse(55, 37, 5, 17, 0.15, 0, TAU); g.fill(); g.beginPath(); g.arc(94, 76, 6, 0, TAU); g.fill(); }
    // a moon that looks down: two shut eyes and a small, patient mouth
    if (face) { g.globalAlpha = 0.5; g.strokeStyle = '#4a4a60'; g.lineWidth = 3; g.lineCap = 'round'; for (const x of [44, 84]) { g.beginPath(); g.arc(x, 54, 9, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); } g.beginPath(); g.arc(64, 78, 15, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); g.globalAlpha = 0.16; g.fillStyle = '#c86a6a'; for (const x of [34, 94]) { g.beginPath(); g.arc(x, 72, 8, 0, TAU); g.fill(); } }
  });
  const bandTex = canvasTex(64, (g) => { for (let y = 0; y < 64; y++) { const l = 62 + Math.sin(y * 0.5) * 12 + Math.sin(y * 1.7 + 1) * 9 + Math.random() * 5; g.fillStyle = 'hsl(30,25%,' + l.toFixed(0) + '%)'; g.fillRect(0, y, 64, 1); } });

  trash = [];   // the band texture above is kept for good

  const MAKE = {
    planet(o) {
      const g = new THREE.Group(), r = 150 * (o.size || 1), pm = basic({ map: bandTex }), rm = basic({ color: 0xffffff, side: THREE.DoubleSide, opacity: 0.45 });
      pm.color.setHSL(o.hue || 0, 0.6, 0.72); rm.color.setHSL(((o.hue || 0) + 0.45) % 1, 0.5, 0.8);
      g.add(new THREE.Mesh(keep(new THREE.SphereGeometry(r, 24, 16)), pm));
      if (o.ring) { const ring = new THREE.Mesh(keep(new THREE.RingGeometry(r * 1.35, r * 2, 48)), rm); ring.rotation.x = 1.3; ring.rotation.y = 0.25; g.add(ring); }
      g.position.copy(at(o.az || 0, o.el || 0.4, 1300)); g.rotation.z = 0.3;
      put(g, (t, day) => { pm.opacity = lerp(1, 0.55, day); rm.opacity = lerp(0.6, 0.3, day); });
    },
    bigmoon(o) {
      const s = sprite(moonTex(o.color || '#f0f0f0', o.rabbit, o.face)); s.scale.setScalar(300 * (o.size || 1)); s.position.copy(at(o.az || 0, o.el || 0.5, 1350));
      put(s, (t, day) => { s.material.opacity = lerp(1, 0.6, day); });
    },
    crescent(o) {
      const tex = canvasTex(128, g => { g.fillStyle = '#fff8e0'; g.beginPath(); g.arc(64, 64, 58, 0, TAU); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(88, 54, 54, 0, TAU); g.fill(); });
      const s = sprite(tex); s.scale.setScalar(210 * (o.size || 1)); s.position.copy(at(o.az || 0, o.el || 0.6, 1350));
      put(s, (t, day) => { s.material.opacity = lerp(1, 0.5, day); });
    },
    bigsun(o) {
      const tex = canvasTex(128, g => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
      const s = sprite(tex, o.color || 0xffe0a0); s.scale.setScalar(330 * (o.size || 1)); s.renderOrder = -7;
      put(s, (t, day, sun, el) => { s.position.copy(sun).multiplyScalar(1380); s.material.opacity = smooth(-0.1, 0.06, el); });
    },
    twin() {
      const s = sprite(W.glowTex, 0xffc8a0, true); s.scale.setScalar(240); s.renderOrder = -7; const ax = new THREE.Vector3(0, 1, 0);
      put(s, (t, day, sun, el) => { s.position.copy(sun).applyAxisAngle(ax, 0.42).multiplyScalar(1390); s.material.opacity = smooth(-0.12, 0.1, el); });
    },
    sunboat() {
      const b = new Builder(), wood = C(0xb8843a), wood2 = C(0xf0d890), gold = C(0xffe08a);
      b.add(T.ball, M(0, 0, 0, 34, 14, 150), wood, wood2);
      for (const s of [-1, 1]) { stick(b, 0, 4, s * 130, 0, 0.75, s * 0.66, 90, 9, wood2); stick(b, 0, 70, s * 188, 0, 1, -s * 0.5, 44, 7, gold, gold, T.cone); }
      b.add(T.box, M(0, 12, -10, 30, 36, 60), C(0xd8402a), C(0xffd24a));
      stick(b, 0, 10, -100, 0, -0.8, -0.6, 80, 3, wood);
      b.add(T.ball, M(0, 96, 6, 44, 44, 8), C(0xffb040), C(0xfff0a0));
      const m = meshOf(b, solid()); m.rotation.y = Math.PI / 2;
      put(m, (t, day, sun, el) => { m.position.copy(sun).multiplyScalar(1250); m.position.y -= 105; m.material.opacity = smooth(-0.02, 0.12, el); m.visible = el > -0.03; m.rotation.z = Math.sin(t * 0.4) * 0.04; });
    },
    ship(o) {
      const b = new Builder(), hull = C(0x5a6478), hull2 = C(0x8a94a8), dark = C(0x3a4254), cyan = C(0x7dfff0), amber = C(0xffc070);
      b.add(T.box, M(0, 0, 0, 150, 46, 760), dark, hull); b.add(T.box, M(0, -22, 60, 230, 26, 420), dark, hull2);
      b.add(T.box, M(0, 44, -200, 70, 64, 120), hull, hull2); b.add(T.cylT, M(0, 100, -200, 22, 60, 22), hull2);
      b.add(T.ball, M(0, 12, 400, 70, 30, 110), hull, hull2);
      for (const s of [-1, 1]) { b.add(T.box, M(s * 150, -6, -250, 60, 50, 210), dark, hull); b.add(T.cyl, M(s * 150, 19, -372, 26, 26, 26, Math.PI / 2, 0, 0), cyan); b.add(T.box, M(s * 250, 0, 120, 120, 8, 150), hull2); }
      b.add(T.cyl, M(0, 22, -396, 34, 30, 34, Math.PI / 2, 0, 0), cyan);
      for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { b.add(T.box, M(s * 76, 14 + (i % 2) * 12, -330 + i * 26, 3, 5, 9), i % 5 ? amber : cyan); if (i % 2) b.add(T.box, M(s * (40 + (i % 3) * 30), -24, -200 + i * 22, 8, 2, 8), i % 3 ? amber : cyan); }
      const m = meshOf(b, solid()), az0 = o.az || 0;
      put(m, (t, day) => { const az = az0 + t * 0.0035; m.position.copy(at(az, o.el || 0.55, 1180)); m.rotation.set(0.12, az + 1.2, 0.1); m.material.opacity = lerp(1, 0.8, day); m.material.color.setScalar(lerp(0.75, 1, day)); });
    },
    rainbow(o) {
      const geo = keep(new THREE.RingGeometry(820, 960, 72, 6, 0, Math.PI)), pos = geo.attributes.position, cols = [], bands = [0x8a4ad8, 0x4a6ae8, 0x4ac8e8, 0x5ae87a, 0xf0e85a, 0xf0a04a, 0xe85a5a];
      for (let i = 0; i < pos.count; i++) { const r = Math.hypot(pos.getX(i), pos.getY(i)), k = Math.min(6, Math.max(0, Math.round((r - 820) / 140 * 6))), c = new THREE.Color(bands[k]); cols.push(c.r, c.g, c.b); }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      const mat = keep(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, fog: false }));
      const m = new THREE.Mesh(geo, mat), p = at(o.az || 0, 0, 900); m.position.set(p.x, -90, p.z); m.rotation.y = (o.az || 0) + Math.PI; m.frustumCulled = false;
      put(m, (t, day) => { mat.opacity = lerp(0.42, 0.34, day) + Math.sin(t * 0.3) * 0.04; });
    },
    tree(o) {
      const b = new Builder(), bark = C(0x4a5a6a), bark2 = C(0x6a8090), leaf = C(0x4a8a7a), leaf2 = C(0x9ad8b0);
      b.add(T.cylT, M(0, -80, 0, 70, 760, 70), bark, bark2);
      for (let i = 0; i < 5; i++) { const a = i * TAU / 5; stick(b, 0, 560, 0, Math.cos(a), 0.9, Math.sin(a), 330, 22, bark2); b.add(T.ball, M(Math.cos(a) * 250, 800, Math.sin(a) * 250, 210, 130, 210), leaf, leaf2); }
      b.add(T.ball, M(0, 900, 0, 260, 170, 260), leaf, leaf2);
      for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + 0.5; stick(b, Math.cos(a) * 50, -20, Math.sin(a) * 50, Math.cos(a), -0.3, Math.sin(a), 190, 26, bark); }
      const m = meshOf(b, solid()), p = at(o.az || 0, 0, 1320); m.position.set(p.x, -40, p.z);
      put(m, (t, day) => { m.material.opacity = lerp(0.7, 0.5, day); });
    },
    mountain(o) {
      const b = new Builder(), rock = C(0x5a6a88), snow = C(0xf0f4ff);
      if (o.lone) b.add(T.cone, M(0, -60, 0, 300, 640, 300), rock, snow);
      else for (const q of [[0, 520, 380], [-330, 380, 300], [300, 420, 320], [620, 280, 260], [-620, 300, 280]]) b.add(T.cone, M(q[0], -60, (q[0] % 7) * 6, q[2], q[1], q[2]), rock, o.fire ? C(0x4a3a40) : snow);
      const m = meshOf(b, solid()), p = at(o.az || 0, 0, 1350); m.position.set(p.x, -30, p.z); m.rotation.y = (o.az || 0) + Math.PI / 2 + 1.57;
      let glow = null;
      if (o.fire) { glow = sprite(W.glowTex, 0xff7a3a, true); glow.scale.setScalar(360); glow.position.set(p.x, 440, p.z); put(glow, t => { glow.material.opacity = 0.7 + Math.sin(t * 1.3) * 0.2; glow.scale.setScalar(340 + Math.sin(t * 0.9) * 50); }); }
      put(m, (t, day) => { m.material.opacity = lerp(0.75, 0.5, day); });
    },
    comet(o) {
      const g = new THREE.Group(), parts = [];
      for (let i = 0; i < 7; i++) { const s = sprite(W.glowTex, i ? 0xbfe8ff : 0xffffff, true); s.scale.setScalar(110 - i * 12); s.position.set(i * 46, i * 20, 0); s.material.opacity = 1 - i * 0.13; g.add(s); parts.push(s); }
      g.position.copy(at(o.az || 0, o.el || 0.6, 1380));
      put(g, (t, day) => { const k = lerp(1, 0.4, day); parts.forEach((s, i) => { s.material.opacity = (1 - i * 0.13) * k; }); });
    },
    nebula() {
      const g = new THREE.Group(), parts = [];
      [[0x8a4ad8, 0.6, 0.8, 620], [0x2ab8c8, 1.0, 0.6, 520], [0xe85a9a, 0.2, 0.55, 480], [0x4a6ae8, 3.8, 0.7, 560]].forEach(q => { const s = sprite(W.glowTex, q[0], true); s.scale.setScalar(q[3]); s.position.copy(at(q[1], q[2], 1420)); g.add(s); parts.push(s); });
      put(g, (t, day) => { parts.forEach(s => { s.material.opacity = (1 - day) * 0.5 + 0.04; }); });
    },
    rings() {
      const mat = basic({ color: 0xd8e0ff, side: THREE.DoubleSide, opacity: 0.3 }), g = new THREE.Group();
      for (const q of [[1180, 1260], [1280, 1400], [1420, 1450]]) g.add(new THREE.Mesh(keep(new THREE.RingGeometry(q[0], q[1], 96)), mat));
      g.rotation.set(1.05, 0, 0.35); g.children.forEach(m => { m.frustumCulled = false; m.renderOrder = -8; });
      put(g, (t, day) => { mat.opacity = lerp(0.42, 0.2, day); });
    },
    stars(o) {
      const P = { otava: [[0, 0], [1.3, 0.25], [2.4, 0.1], [3.5, -0.2], [3.9, -1.3], [5.5, -1.5], [5.7, -0.3], [3.5, -0.2]], horse: [[0, 0], [2, 0.2], [2.2, -1.8], [0.1, -1.7], [0, 0], [-1.6, 0.9], [-2.8, 0.6], [-3.6, 1.4]], cross: [[0, 1.6], [0, -1.8], [0, 0.2], [-1.2, 0.3], [1.1, 0.5]] }[o.name] || [];
      const g = new THREE.Group(), pts = [], parts = [];
      P.forEach((q, i) => { if (i === P.length - 1 && o.name === 'otava') { pts.push(new THREE.Vector3(q[0] * 62, q[1] * 62, 0)); return; } const s = sprite(W.glowTex, 0xffffff, true); s.scale.setScalar(o.name === 'cross' ? 60 : 50); s.position.set(q[0] * 62, q[1] * 62, 0); g.add(s); parts.push(s); pts.push(s.position.clone()); });
      const lm = keep(new THREE.LineBasicMaterial({ color: 0xbfd8ff, transparent: true, opacity: 0.4, fog: false, depthWrite: false }));
      g.add(new THREE.Line(keep(new THREE.BufferGeometry().setFromPoints(pts)), lm));
      g.position.copy(at(o.az || 0, o.el || 0.8, 1400)); g.lookAt(0, 0, 0); g.traverse(m => { m.frustumCulled = false; });
      put(g, (t, day) => { const k = 1 - day; parts.forEach((s, i) => { s.material.opacity = k * (0.85 + 0.15 * Math.sin(t * 2 + i)); }); lm.opacity = k * 0.4; g.visible = k > 0.03; });
    },
    bakunawa(o) {
      const g = new THREE.Group(), moon = sprite(moonTex('#fff4d8')); moon.scale.setScalar(250); g.add(moon);
      const b = new Builder(), c = C(0x2a9a8a), c2 = C(0xffe08a), spin = new THREE.Group();
      for (let i = 0; i < 20; i++) { const a = i * 0.24, r = 165, s = 20 - i * 0.75; b.add(T.ball, M(Math.cos(a) * r, Math.sin(a) * r, 0, s, s, s * 0.8), c, c2); if (i % 2 === 0) b.add(T.cone, M(Math.cos(a) * (r + s), Math.sin(a) * (r + s), 0, s * 0.4, s * 0.9, s * 0.2, 0, 0, a - Math.PI / 2), C(0xd8402a)); }
      b.add(T.ball, M(165, -26, 0, 26, 36, 22), c, c2); b.add(T.cone, M(150, -52, 0, 12, 46, 14, 0, 0, Math.PI - 0.35), c2); b.add(T.cone, M(182, -52, 0, 12, 46, 14, 0, 0, Math.PI + 0.3), c2);
      for (const s of [-1, 1]) b.add(T.ico, M(165 + s * 14, -22, 16, 5, 5, 5), C(0xffffff));
      const m = meshOf(b, solid()); spin.add(m); g.add(spin);
      g.position.copy(at(o.az || 0, o.el || 0.6, 1330)); g.lookAt(0, 0, 0);
      put(g, (t, day) => { spin.rotation.z = -t * 0.03; moon.material.opacity = lerp(1, 0.6, day); m.material.opacity = lerp(1, 0.55, day); });
    }
  };

  return {
    set(list) {
      for (const it of items) skyBox.remove(it.o);
      for (const o of trash) o.dispose();
      items = []; trash.length = 0;
      // the textures made at start-up are still needed
      trash = [];
      for (const q of list || []) if (MAKE[q[0]]) MAKE[q[0]](q[1] || {});
    },
    update(t, day, sunDir, el) { for (const it of items) if (it.upd) it.upd(t, day, sunDir, el); },
    get items() { return items; }
  };
}
