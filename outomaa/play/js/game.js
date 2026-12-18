(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const SAVE_KEY = 'outomaa-v1', DAY = 480;
  let save, booted = false;

  function fresh() {
    return { seed: (Math.random() * 2147483647) | 0, realm: 0, x: null, z: null, yaw: 0, wisps: 0, dist: 0, found: [], got: [], realms: 1, time: 0.07, sound: true, hinted: false };
  }
  function loadSave(hot) {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { s = null; }
    if (!s && hot && hot.seed != null) s = hot;
    save = Object.assign(fresh(), s || {});
  }
  let wiped = false;
  function persist() {
    if (wiped) return;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* storage may be unavailable */ }
  }

  function fatal(msg) { const f = $('fatal'); f.hidden = false; f.textContent = 'Something broke: ' + msg; }
  window.addEventListener('error', e => fatal(e.message || 'unknown error'));

  function boot(hot) {
    if (booted) return; booted = true;
    loadSave(hot);
    try { window.claude && window.claude.hot && window.claude.hot.snapshot && window.claude.hot.snapshot(() => save); } catch (e) { /* optional */ }

    // ---------- renderer and scene ----------
    const canvas = $('c');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    let pr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(pr);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xffffff, 70, 290);
    const camera = new THREE.PerspectiveCamera(62, 1, 0.3, 1800);
    function resize() {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.fov = w < h ? 78 : 62; camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize); resize();

    const hemi = new THREE.HemisphereLight(0xffffff, 0x554466, 0.7); scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff2dd, 0.8); scene.add(sun);

    const foundIds = new Set(save.found.map(f => f.id)), gotIds = new Set(save.got);
    const W = buildWorld(scene, save.seed, foundIds, gotIds);
    W.setRealm(save.realm);

    // ---------- sky ----------
    const skyMat = new THREE.ShaderMaterial({
      uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float h = normalize(vP).y; float t = pow(smoothstep(-0.05, 0.8, h), 0.7); gl_FragColor = vec4(mix(hor, top, t), 1.0); }',
      side: THREE.BackSide, depthWrite: false, fog: false
    });
    const skyBox = new THREE.Group(); scene.add(skyBox);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1600, 20, 12), skyMat); dome.renderOrder = -10; dome.frustumCulled = false; skyBox.add(dome);
    const starPos = [];
    for (let i = 0; i < 700; i++) {
      const a = Math.random() * TAU, y = Math.random() * 0.95 + 0.03, r = Math.sqrt(1 - y * y);
      starPos.push(Math.cos(a) * r * 1500, y * 1500, Math.sin(a) * r * 1500);
    }
    const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, color: 0xffffff, transparent: true, opacity: 0, fog: false, depthWrite: false });
    const stars = new THREE.Points(starGeo, starMat); stars.frustumCulled = false; stars.renderOrder = -9; skyBox.add(stars);
    // A ringed planet that hangs over the horizon.
    const bands = document.createElement('canvas'); bands.width = 4; bands.height = 64;
    { const g = bands.getContext('2d'); for (let y = 0; y < 64; y++) { const l = 62 + Math.sin(y * 0.5) * 12 + Math.sin(y * 1.7 + 1) * 9 + Math.random() * 5; g.fillStyle = 'hsl(30,25%,' + l.toFixed(0) + '%)'; g.fillRect(0, y, 4, 1); } }
    const planetMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bands), fog: false, transparent: true, depthWrite: false });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.45, fog: false, depthWrite: false });
    const planet = new THREE.Group();
    planet.add(new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), planetMat));
    const ring = new THREE.Mesh(new THREE.RingGeometry(200, 300, 48), ringMat); ring.rotation.x = 1.3; ring.rotation.y = 0.25; planet.add(ring);
    planet.position.set(-640, 420, -820); planet.rotation.z = 0.3; planet.renderOrder = -8; skyBox.add(planet);
    const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xfff0c8, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    sunSprite.scale.setScalar(420); sunSprite.renderOrder = -7; skyBox.add(sunSprite);

    const SKY0 = { dayTop: 0x3f8fd0, dayHor: 0xffd6c8, duskHor: 0xff8a70, nightTop: 0x0a0f2e, nightHor: 0x2b2a66 };
    const sky = {}, cTop = skyMat.uniforms.top.value, cHor = skyMat.uniforms.hor.value, sunDir = new THREE.Vector3();
    let dayNow = 1;
    function applyRealmStyle() {
      for (const k in SKY0) { sky[k] = new THREE.Color(SKY0[k]); if (W.hue) sky[k].offsetHSL(W.hue * 0.7, 0, 0); }
      planetMat.color.setHSL((0.07 + W.hue * 1.3) % 1, 0.6, 0.72);
      ringMat.color.setHSL((0.55 + W.hue * 1.3) % 1, 0.5, 0.8);
    }
    function updateSky(dt) {
      save.time = (save.time + dt / DAY) % 1;
      const a = save.time * TAU, el = Math.sin(a), day = smooth(-0.18, 0.28, el), dusk = smooth(0.4, 0, Math.abs(el));
      dayNow = day;
      cTop.copy(sky.nightTop).lerp(sky.dayTop, day);
      cHor.copy(sky.nightHor).lerp(sky.dayHor, day).lerp(sky.duskHor, dusk * 0.75);
      scene.fog.color.copy(cHor); renderer.setClearColor(cHor);
      sunDir.set(Math.cos(a) * 0.8, el, 0.45).normalize();
      if (el >= 0) sun.position.copy(sunDir); else sun.position.set(-sunDir.x, -sunDir.y, sunDir.z);
      sun.color.setHex(0x9fb0ff).lerp(new THREE.Color(0xfff2dd), day); sun.intensity = lerp(0.3, 0.62, day);
      hemi.color.setHex(0x8f9cff).lerp(new THREE.Color(0xffffff), day); hemi.intensity = lerp(0.6, 0.6, day);
      starMat.opacity = (1 - day) * 0.9;
      planetMat.opacity = lerp(1, 0.55, day); ringMat.opacity = lerp(0.6, 0.3, day);
      sunSprite.position.copy(sunDir).multiplyScalar(1400); sunSprite.material.opacity = smooth(-0.12, 0.1, el);
      lantern.intensity = lerp(1.5, 0.3, day);
      W.setGlow(lerp(1, 0.82, day));
      Sfx.setMood([0, 3, -2, 5, -4, 2][W.realm % 6], day < 0.4 ? 1 : 0);
    }

    // ---------- the wanderer ----------
    const P = { x: 0, y: 0, z: 0, vx: 0, vz: 0, vy: 0, yaw: save.yaw || 0, onGround: true, air: 0, glide: 0, swim: false, walk: 0, stepAt: 0, liftCd: 0 };
    const flat = c => new THREE.MeshPhongMaterial({ color: c, flatShading: true, shininess: 8 });
    const who = new THREE.Group(); who.scale.setScalar(1.2); scene.add(who);
    const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.4, 7), flat(0xe8623a)); cloak.position.y = 0.98; who.add(cloak);
    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), flat(0xffe2c4)); head.position.y = 1.74; who.add(head);
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.66, 0.85, 8), flat(0x2c3a7a)); hat.position.y = 2.22; who.add(hat);
    for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), new THREE.MeshBasicMaterial({ color: 0x1a1420 })); e.position.set(s * 0.13, 1.77, 0.3); who.add(e); }
    const legGeo = new THREE.BoxGeometry(0.16, 0.5, 0.18).translate(0, -0.25, 0);
    const legL = new THREE.Mesh(legGeo, flat(0x3a2a44)), legR = new THREE.Mesh(legGeo, flat(0x3a2a44));
    legL.position.set(0.17, 0.5, 0); legR.position.set(-0.17, 0.5, 0); who.add(legL); who.add(legR);
    const lampBall = new THREE.Mesh(new THREE.IcosahedronGeometry(0.15, 0), new THREE.MeshBasicMaterial({ color: 0xffe6a8 })); lampBall.position.set(-0.62, 1.05, 0.3); who.add(lampBall);
    const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xffd98a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    lampGlow.scale.setScalar(1.6); lampGlow.position.copy(lampBall.position); who.add(lampGlow);
    const lantern = new THREE.PointLight(0xffd9a0, 1, 30, 1.6); lantern.position.set(-0.6, 1.6, 0.4); who.add(lantern);

    // Collected lights follow in a line.
    const trail = [];
    for (let i = 0; i < 10; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xfff0b0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      s.scale.setScalar(0.9 - i * 0.04); s.visible = false; scene.add(s); trail.push(s);
    }

    // Drifting specks in the air.
    const SP = 150, spPos = new Float32Array(SP * 3);
    for (let i = 0; i < SP; i++) { spPos[i * 3] = (Math.random() - 0.5) * 70; spPos[i * 3 + 1] = Math.random() * 30; spPos[i * 3 + 2] = (Math.random() - 0.5) * 70; }
    const spGeo = new THREE.BufferGeometry(); spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
    const specks = new THREE.Points(spGeo, new THREE.PointsMaterial({ map: W.glowTex, size: 0.6, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xfff4c8 }));
    specks.frustumCulled = false; scene.add(specks);

    // ---------- creatures ----------
    const rnd = Math.random;
    const jellies = [], hoppers = [];
    for (let i = 0; i < 8; i++) {
      const g = new THREE.Group(), c = new THREE.Color().setHSL(rnd(), 0.7, 0.72);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 5, 0, TAU, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }));
      g.add(cap); g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0xffffff })));
      const tents = [];
      for (let k = 0; k < 5; k++) {
        const t = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.012, 2.8, 4).translate(0, -1.4, 0), new THREE.MeshBasicMaterial({ color: c }));
        t.position.set(Math.cos(k * TAU / 5) * 0.55, 0.05, Math.sin(k * TAU / 5) * 0.55); g.add(t); tents.push(t);
      }
      g.scale.setScalar(2 + rnd() * 5); scene.add(g);
      jellies.push({ g, cap, tents, x: 0, y: 0, z: 0, a: rnd() * TAU, ph: rnd() * 6, far: true });
    }
    for (let i = 0; i < 8; i++) {
      const g = new THREE.Group(), c = new THREE.Color().setHSL(rnd(), 0.6, 0.72);
      const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), flat(c)); body.position.y = 0.45; g.add(body);
      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.5, 5), flat(c)); ear.position.set(s * 0.2, 1, 0); ear.rotation.z = -s * 0.25; g.add(ear);
        const eye = new THREE.Mesh(new THREE.IcosahedronGeometry(0.06, 0), new THREE.MeshBasicMaterial({ color: 0x1a1420 })); eye.position.set(s * 0.17, 0.55, 0.4); g.add(eye);
      }
      const tail = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), new THREE.MeshBasicMaterial({ color: 0xfff0b0 })); tail.position.set(0, 0.4, -0.5); g.add(tail);
      scene.add(g);
      hoppers.push({ g, x: 1e9, z: 0, sx: 0, sz: 0, vx: 0, vz: 0, wait: rnd() * 2, hop: -1 });
    }
    const whale = (() => {
      const g = new THREE.Group(), skin = flat(0x35458c);
      const body = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), skin); body.scale.set(5.5, 4.4, 17); g.add(body);
      const fins = [];
      for (const s of [-1, 1]) {
        const f = new THREE.Mesh(new THREE.BoxGeometry(11, 0.5, 5).translate(5.5, 0, 0), skin); f.position.set(s * 4.5, -0.5, 3); if (s < 0) f.scale.x = -1; g.add(f); fins.push(f);
        for (let k = 0; k < 6; k++) { const d = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), new THREE.MeshBasicMaterial({ color: 0x9dfff0 })); d.position.set(s * (5.2 - Math.abs(k - 2.5) * 0.5), -1, -9 + k * 3.6); g.add(d); }
      }
      const tail = new THREE.Mesh(new THREE.ConeGeometry(6, 9, 4), skin); tail.rotation.x = -Math.PI / 2; tail.scale.z = 0.18; tail.position.z = -20; g.add(tail);
      g.scale.setScalar(1.8); scene.add(g);
      return { g, fins, tail, x: 0, y: 0, z: 0, yaw: 0, song: 5 };
    })();
    function placeJelly(j, near) {
      const a = rnd() * TAU, d = near ? 60 + rnd() * 220 : 170 + rnd() * 150;
      j.x = P.x + Math.sin(a) * d; j.z = P.z + Math.cos(a) * d;
      j.y = Math.max(W.ground(j.x, j.z), 0) + 14 + rnd() * 45;
    }
    function placeHopper(h) {
      for (let k = 0; k < 6; k++) {
        const a = rnd() * TAU, d = 35 + rnd() * 70, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
        if (W.ground(x, z) > 0.5) { h.x = x; h.z = z; h.hop = -1; return; }
      }
      h.x = P.x + 90; h.z = P.z; h.hop = -1;
    }
    function placeWhale(dist) {
      const a = rnd() * TAU, off = (rnd() - 0.5) * 220;
      whale.x = P.x + Math.sin(a) * dist; whale.z = P.z + Math.cos(a) * dist;
      const tx = P.x + Math.cos(a) * off, tz = P.z - Math.sin(a) * off;
      whale.yaw = Math.atan2(tx - whale.x, tz - whale.z); whale.y = P.y + 80 + rnd() * 45;
    }
    function resetCreatures() { for (const j of jellies) placeJelly(j, true); for (const h of hoppers) placeHopper(h); placeWhale(330); }
    let chirpCd = 0;
    function updateCreatures(t, dt) {
      chirpCd -= dt;
      for (const j of jellies) {
        j.a += (rnd() - 0.5) * dt; j.x += Math.sin(j.a) * 1.3 * dt; j.z += Math.cos(j.a) * 1.3 * dt;
        if (Math.hypot(j.x - P.x, j.z - P.z) > 370) placeJelly(j, false);
        j.g.position.set(j.x, j.y + Math.sin(t * 0.5 + j.ph) * 2, j.z);
        j.cap.scale.y = 0.8 + 0.2 * Math.sin(t * 2 + j.ph);
        for (let k = 0; k < 5; k++) j.tents[k].rotation.x = Math.sin(t * 1.5 + j.ph + k) * 0.3;
      }
      for (const h of hoppers) {
        const d = Math.hypot(h.x - P.x, h.z - P.z);
        if (d > 150) placeHopper(h);
        if (h.hop < 0) {
          h.wait -= dt;
          if (h.wait <= 0) {
            let a = rnd() * TAU, len = 1.5 + rnd() * 2.5;
            if (d < 9) { a = Math.atan2(h.x - P.x, h.z - P.z) + (rnd() - 0.5); len = 4; if (chirpCd <= 0) { Sfx.chirp(); chirpCd = 1.6; } }
            h.vx = Math.sin(a) * len; h.vz = Math.cos(a) * len;
            if (W.ground(h.x + h.vx, h.z + h.vz) < 0.3) { h.vx = -h.vx; h.vz = -h.vz; }
            h.sx = h.x; h.sz = h.z; h.hop = 0; h.g.rotation.y = Math.atan2(h.vx, h.vz);
          }
        } else {
          h.hop += dt / 0.42;
          const k = Math.min(1, h.hop); h.x = h.sx + h.vx * k; h.z = h.sz + h.vz * k;
          if (h.hop >= 1) { h.hop = -1; h.wait = d < 12 ? 0.12 : 0.4 + rnd() * 2.4; }
        }
        const k = h.hop < 0 ? 0 : Math.sin(Math.min(1, h.hop) * Math.PI);
        h.g.position.set(h.x, Math.max(W.ground(h.x, h.z), -0.2) + k * 1.3, h.z);
        h.g.scale.set(1 - k * 0.15, 1 + k * 0.25, 1 - k * 0.15);
      }
      whale.x += Math.sin(whale.yaw) * 7 * dt; whale.z += Math.cos(whale.yaw) * 7 * dt;
      const wd = Math.hypot(whale.x - P.x, whale.z - P.z);
      if (wd > 780) placeWhale(540);
      whale.song -= dt;
      if (wd < 190 && whale.song <= 0) { Sfx.whale(); whale.song = 45; }
      whale.g.position.set(whale.x, whale.y + Math.sin(t * 0.3) * 4, whale.z); whale.g.rotation.y = whale.yaw;
      whale.fins[0].rotation.z = -Math.sin(t * 0.9) * 0.35; whale.fins[1].rotation.z = Math.sin(t * 0.9) * 0.35;
      whale.tail.rotation.y = Math.sin(t * 0.9 + 1) * 0.3;
    }

    // ---------- input ----------
    const inp = { mx: 0, my: 0, lookX: 0, lookY: 0, jump: false, jumpEdge: false };
    const keys = {};
    const stick = $('stick'), base = $('base'), knob = $('knob'), look = $('look'), jumpBtn = $('jump');
    let sid = null, sx = 0, sy = 0, lid = null, lx = 0, ly = 0;
    stick.addEventListener('pointerdown', e => {
      if (sid !== null) return;
      sid = e.pointerId; sx = e.clientX; sy = e.clientY;
      try { stick.setPointerCapture(sid); } catch (err) { /* synthetic events have no capture */ }
      base.style.left = sx + 'px'; base.style.top = sy + 'px'; base.classList.add('on'); knob.style.transform = 'translate(-50%,-50%)';
      e.preventDefault();
    });
    stick.addEventListener('pointermove', e => {
      if (e.pointerId !== sid) return;
      let dx = e.clientX - sx, dy = e.clientY - sy; const l = Math.hypot(dx, dy), R = 56;
      if (l > R) { dx *= R / l; dy *= R / l; }
      inp.mx = dx / R; inp.my = -dy / R;
      knob.style.transform = 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px))';
    });
    const stickEnd = e => { if (e.pointerId !== sid) return; sid = null; inp.mx = 0; inp.my = 0; base.classList.remove('on'); };
    stick.addEventListener('pointerup', stickEnd); stick.addEventListener('pointercancel', stickEnd);
    look.addEventListener('pointerdown', e => { if (lid !== null) return; lid = e.pointerId; lx = e.clientX; ly = e.clientY; try { look.setPointerCapture(lid); } catch (err) { /* ok */ } e.preventDefault(); });
    look.addEventListener('pointermove', e => { if (e.pointerId !== lid) return; inp.lookX += e.clientX - lx; inp.lookY += e.clientY - ly; lx = e.clientX; ly = e.clientY; });
    const lookEnd = e => { if (e.pointerId === lid) lid = null; };
    look.addEventListener('pointerup', lookEnd); look.addEventListener('pointercancel', lookEnd);
    jumpBtn.addEventListener('pointerdown', e => { inp.jump = true; inp.jumpEdge = true; jumpBtn.classList.add('on'); e.preventDefault(); });
    const jumpEnd = () => { inp.jump = false; jumpBtn.classList.remove('on'); };
    jumpBtn.addEventListener('pointerup', jumpEnd); jumpBtn.addEventListener('pointercancel', jumpEnd); jumpBtn.addEventListener('pointerleave', jumpEnd);
    window.addEventListener('keydown', e => {
      if (e.code === 'Space' && !keys.Space && mode === 'play') inp.jumpEdge = true;
      keys[e.code] = true;
      if (e.code === 'Escape' || e.code === 'KeyJ') { if (mode === 'play') openJournal(); else if (mode === 'journal') closeJournal(); }
    });
    window.addEventListener('keyup', e => { keys[e.code] = false; });
    document.addEventListener('contextmenu', e => e.preventDefault());

    // ---------- screens ----------
    let mode = 'title', trans = null, lastRegion = -1, regionT = 0, bannerT = 0, hintT = 0;
    const hud = $('hud'), bannerEl = $('banner'), regionEl = $('region'), hintEl = $('hint'), fade = $('fade');
    function banner(small, big, secs) {
      bannerEl.querySelector('small').textContent = small; bannerEl.querySelector('strong').textContent = big;
      bannerEl.classList.add('on'); bannerT = secs || 4.5;
    }
    function setWisps() { $('wispN').textContent = save.wisps; }
    function titleText() {
      const n = save.found.length;
      $('go').textContent = n || save.dist > 50 ? 'Keep wandering' : 'Wander';
      $('titleNote').textContent = n ? n + (n === 1 ? ' place' : ' places') + ' found so far' : 'Nothing to win. Walk and see.';
    }
    function startPlay() {
      Sfx.start(); Sfx.setOn(save.sound);
      mode = 'play'; $('title').hidden = true; hud.hidden = false;
      if (!save.hinted) { hintEl.textContent = 'Left thumb walks. Drag the right side to look. Hold Jump in the air to glide. Walk toward the lights.'; hintEl.classList.add('on'); hintT = 11; save.hinted = true; }
    }
    $('go').addEventListener('click', startPlay);
    const km = d => (d < 1000 ? Math.round(d) + ' m' : (d / 1000).toFixed(1) + ' km');
    function openJournal() {
      mode = 'journal'; $('journal').hidden = false; persist();
      $('stDist').textContent = km(save.dist); $('stPlaces').textContent = save.found.length; $('stWisps').textContent = save.wisps; $('stRealms').textContent = save.realms;
      $('soundBtn').textContent = 'Sound: ' + (save.sound ? 'on' : 'off');
      $('resetBtn').textContent = 'Start a new world'; resetArmed = false;
      const list = $('found'); list.textContent = '';
      if (!save.found.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = 'Nothing found yet. Walk toward a column of light.'; list.appendChild(li); }
      for (const f of save.found.slice(0, 80)) {
        const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
        b.textContent = f.n; s.textContent = (LM_LABEL[f.t] || 'Place') + ' · Realm ' + (f.r + 1);
        li.appendChild(b); li.appendChild(s); list.appendChild(li);
      }
    }
    function closeJournal() { mode = 'play'; $('journal').hidden = true; }
    let resetArmed = false;
    $('menuBtn').addEventListener('click', openJournal);
    $('closeBtn').addEventListener('click', closeJournal);
    $('soundBtn').addEventListener('click', () => { save.sound = !save.sound; Sfx.setOn(save.sound); $('soundBtn').textContent = 'Sound: ' + (save.sound ? 'on' : 'off'); persist(); });
    $('resetBtn').addEventListener('click', () => {
      if (!resetArmed) { resetArmed = true; $('resetBtn').textContent = 'Tap again to forget this world'; return; }
      wiped = true;
      try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ok */ }
      location.reload();
    });
    window.onAndroidBack = () => { if (mode === 'journal') { closeJournal(); return true; } if (mode === 'play') { openJournal(); return true; } return false; };
    window.pauseGame = () => { persist(); Sfx.pause(); };
    document.addEventListener('visibilitychange', () => { if (document.hidden) { persist(); Sfx.pause(); } else Sfx.resume(); });

    // ---------- moving between realms ----------
    function enterRealm(r) {
      W.setRealm(r); save.realm = r; save.realms = Math.max(save.realms, r + 1);
      W.update(P.x, P.z, 999); W.updateLandmarks(P.x, P.z, 0, 1);
      P.y = Math.max(W.ground(P.x, P.z), -0.95); P.vy = 0; P.onGround = true;
      applyRealmStyle(); resetCreatures(); lastRegion = -1;
      const g = W.grav < 0.7 ? 'The air is light here.' : W.grav > 1 ? 'The ground pulls harder here.' : 'A new land.';
      banner('Realm ' + (r + 1), g, 5); persist();
    }
    function travel() { if (trans) return; trans = { t: 0, done: false }; Sfx.gate(); fade.classList.add('on'); }

    // ---------- start position ----------
    if (save.x == null) { const s = W.spawn(); P.x = s.x; P.z = s.z; P.yaw = s.yaw; } else { P.x = save.x; P.z = save.z; }
    W.update(P.x, P.z, 999); W.updateLandmarks(P.x, P.z, 0, 1);
    P.y = Math.max(W.ground(P.x, P.z), -0.95);
    applyRealmStyle(); resetCreatures(); setWisps(); titleText();
    const cam = { yaw: P.yaw, pitch: 0.3, pos: new THREE.Vector3(P.x, P.y + 6, P.z - 10) };
    const want = new THREE.Vector3(), lookAt = new THREE.Vector3();

    function discover(o) {
      W.markFound(o);
      save.found.unshift({ id: o.info.id, n: o.info.name, t: o.info.type, r: W.realm });
      if (save.found.length > 1500) save.found.length = 1500;
      banner('You found', o.info.name, 5); Sfx.discover(); persist();
    }

    function updatePlayer(dt, t) {
      const kx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
      const ky = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
      let mx = clamp(inp.mx + kx, -1, 1), my = clamp(inp.my + ky, -1, 1);
      const mag = Math.min(1, Math.hypot(mx, my));
      const jumpHeld = inp.jump || keys.Space;
      cam.yaw -= inp.lookX * 0.0052 + mx * 0.9 * dt; cam.pitch = clamp(cam.pitch + inp.lookY * 0.004, -0.12, 1.15);
      inp.lookX = 0; inp.lookY = 0;
      const fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw), rx = -fz, rz = fx;
      const dx = fx * my + rx * mx, dz = fz * my + rz * mx;
      const speed = P.swim ? 5.5 : (P.glide > 0.5 ? 17 : 12.5);
      const acc = Math.min(1, dt * (P.onGround ? 9 : 3));
      P.vx += (dx * speed - P.vx) * acc; P.vz += (dz * speed - P.vz) * acc;
      if (mag > 0.1) P.yaw += angDiff(Math.atan2(dx, dz), P.yaw) * Math.min(1, dt * 10);
      const ox = P.x, oz = P.z;
      P.x += P.vx * dt; P.z += P.vz * dt;
      W.collide(P, 0.5);
      const moved = Math.hypot(P.x - ox, P.z - oz); save.dist += moved;
      const g = W.ground(P.x, P.z), floor = Math.max(g, -0.95);
      P.swim = g < -0.95;
      const grav = 26 * W.grav, jumpV = (10.5 + Math.min(5, save.wisps * 0.04)) * Math.sqrt(Math.max(W.grav, 0.6));
      if (inp.jumpEdge && P.onGround) { P.vy = jumpV; P.onGround = false; P.air = 0; Sfx.jump(); }
      inp.jumpEdge = false;
      P.liftCd -= dt;
      if (P.onGround) {
        if (floor < P.y - 0.9) { P.onGround = false; P.air = 0; } else P.y += (floor - P.y) * Math.min(1, dt * 20);
        P.glide += (0 - P.glide) * Math.min(1, dt * 8);
        P.walk += moved;
        if (P.walk - P.stepAt > 2.3 && !P.swim) { P.stepAt = P.walk; Sfx.step(); }
      } else {
        P.air += dt; P.vy -= grav * dt;
        const gl = jumpHeld && P.vy < 0 && P.air > 0.2;
        if (gl) P.vy = Math.max(P.vy, -2.6);
        P.glide += ((gl ? 1 : 0) - P.glide) * Math.min(1, dt * 8);
        P.y += P.vy * dt;
        if (P.y <= floor) { if (P.vy < -9) Sfx.land(); P.y = floor; P.vy = 0; P.onGround = true; }
      }
      // the body
      who.position.set(P.x, P.y, P.z); who.rotation.y = P.yaw;
      const sw = P.onGround ? Math.sin(P.walk * 2.6) * Math.min(1, Math.hypot(P.vx, P.vz) / 6) : 0.3;
      legL.rotation.x = sw * 0.9; legR.rotation.x = -sw * 0.9;
      cloak.scale.set(1 + P.glide * 0.9, 1 - P.glide * 0.3, 1 + P.glide * 0.9);
      who.rotation.x = P.glide * 0.35;
      cloak.position.y = 0.98 + Math.abs(sw) * 0.05; hat.rotation.z = Math.sin(t * 1.3) * 0.04 + sw * 0.05;
      lampGlow.scale.setScalar(1.5 + Math.sin(t * 5) * 0.12 + Math.min(1.2, save.wisps * 0.01));

      // lights to gather
      W.forWisps(P.x, P.z, w => {
        w.s.position.y = w.y + Math.sin(t * 2 + w.ph) * 0.3;
        const d2 = (w.x - P.x) * (w.x - P.x) + (w.z - P.z) * (w.z - P.z), dy = w.y - P.y;
        if (d2 < 7.5 && dy > -2 && dy < 5) {
          save.wisps++; gotIds.add(w.id); save.got.push(w.id); if (save.got.length > 3000) save.got.splice(0, 500);
          Sfx.wisp(save.wisps); setWisps();
          return true;
        }
        return false;
      });
      const nTrail = Math.min(10, save.wisps ? 1 + Math.floor(save.wisps / 3) : 0);
      let tx = P.x - Math.sin(P.yaw) * 1.2, ty = P.y + 1.5, tz = P.z - Math.cos(P.yaw) * 1.2;
      for (let i = 0; i < 10; i++) {
        const s = trail[i]; s.visible = i < nTrail; if (!s.visible) continue;
        const k = 1 - Math.exp(-dt * (7 - i * 0.4));
        s.position.x += (tx - s.position.x) * k; s.position.y += (ty + Math.sin(t * 2 + i) * 0.2 - s.position.y) * k; s.position.z += (tz - s.position.z) * k;
        tx = s.position.x; ty = s.position.y - 0.02; tz = s.position.z;
      }

      // big things
      for (const o of W.active.values()) {
        const d = Math.hypot(o.info.x - P.x, o.info.z - P.z);
        if (!o.found && d < 30) discover(o);
        if (o.info.type === 'gate' && d < 3.4 && !trans && P.y < o.y + 12) travel();
        if (o.lift && d < o.lift && P.y < o.y + 4 && P.liftCd <= 0) { P.vy = 31 * Math.sqrt(Math.max(W.grav, 0.5)); P.onGround = false; P.air = 0.3; P.liftCd = 1.5; Sfx.boost(); }
      }
    }

    function updateCamera(dt) {
      const D = 9.5, cp = Math.cos(cam.pitch);
      lookAt.set(P.x, P.y + 2.1, P.z);
      want.set(P.x - Math.sin(cam.yaw) * cp * D, P.y + 1.8 + Math.sin(cam.pitch) * D, P.z - Math.cos(cam.yaw) * cp * D);
      const floor = Math.max(W.ground(want.x, want.z), 0) + 0.9;
      if (want.y < floor) want.y = floor;
      cam.pos.lerp(want, 1 - Math.exp(-dt * 10));
      camera.position.copy(cam.pos); camera.lookAt(lookAt);
      skyBox.position.copy(cam.pos);
      // specks wrap around the camera
      const a = spPos;
      for (let i = 0; i < SP * 3; i += 3) {
        a[i + 1] += dt * 0.35; a[i] += Math.sin(a[i + 1] * 0.7 + i) * dt * 0.3;
        let d = a[i] - cam.pos.x; if (d > 35) a[i] -= 70; else if (d < -35) a[i] += 70;
        d = a[i + 2] - cam.pos.z; if (d > 35) a[i + 2] -= 70; else if (d < -35) a[i + 2] += 70;
        d = a[i + 1] - cam.pos.y; if (d > 22) a[i + 1] -= 30; else if (d < -8) a[i + 1] += 30;
      }
      spGeo.attributes.position.needsUpdate = true;
    }

    // ---------- main loop ----------
    let last = performance.now(), T = 0, saveT = 0, slow = 0, frames = 0;
    function frame(now) {
      requestAnimationFrame(frame);
      const raw = (now - last) / 1000; last = now;
      const dt = Math.min(0.05, Math.max(0.001, raw));
      T += dt;
      if (mode === 'play') {
        updatePlayer(dt, T);
        regionT -= dt;
        if (regionT <= 0) {
          regionT = 0.5;
          const id = W.biomeAt(P.x, P.z);
          if (W.bW > 0.62 && id !== lastRegion) { lastRegion = id; regionEl.textContent = W.biomeName(id); regionEl.classList.add('on'); setTimeout(() => regionEl.classList.remove('on'), 4200); }
        }
        saveT += dt; if (saveT > 6) { saveT = 0; save.x = P.x; save.z = P.z; save.yaw = P.yaw; persist(); }
      } else if (mode === 'title') {
        cam.yaw += dt * 0.07; who.position.set(P.x, P.y, P.z); who.rotation.y = P.yaw;
      }
      if (trans) {
        trans.t += dt;
        if (!trans.done && trans.t > 0.75) { trans.done = true; enterRealm(W.realm + 1); }
        if (trans.t > 1.6) { fade.classList.remove('on'); trans = null; }
      }
      if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) bannerEl.classList.remove('on'); }
      if (hintT > 0) { hintT -= dt; if (hintT <= 0) hintEl.classList.remove('on'); }
      const left = W.update(P.x, P.z, 1);
      if (left > 16) W.update(P.x, P.z, 2);
      W.updateLandmarks(P.x, P.z, T, dt);
      updateCreatures(T, dt);
      updateSky(mode === 'journal' ? 0 : dt);
      updateCamera(dt);
      Sfx.update(dt);
      renderer.render(scene, camera);
      // drop resolution once if the phone cannot keep up
      frames++; if (raw > 0.034) slow++;
      if (frames === 240) { if (slow > 120 && pr > 1) { pr = Math.max(1, pr - 0.5); renderer.setPixelRatio(pr); resize(); } frames = 0; slow = 0; }
    }
    requestAnimationFrame(frame);

    window.__w = {
      P, W, cam, inp, keys, get save() { return save; }, get mode() { return mode; },
      start: startPlay, tp(x, z) { P.x = x; P.z = z; W.update(x, z, 999); P.y = Math.max(W.ground(x, z), -0.95); P.vy = 0; cam.pos.set(x, P.y + 5, z - 9); },
      setTime(v) { save.time = v; }, travel, renderer
    };
  }

  const hot = window.claude && window.claude.hot;
  if (hot && hot.ready) { hot.ready(d => boot(d || {})); setTimeout(() => boot({}), 1500); }
  else boot((hot && hot.data) || {});
})();
