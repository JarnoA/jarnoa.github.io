(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const SAVE_KEY = 'outomaa-v2', DAY = 480, ROBOT_NAME = 'Rolle';
  let save, booted = false;

  function fresh() {
    return { seed: (Math.random() * 2147483647) | 0, realm: 0, x: null, z: null, yaw: 0, wisps: 0, dist: 0, found: [], got: [], friends: [], party: [], realms: 1, time: 0.07, sound: true, hinted: false, habits: [], spots: [], playT: 0, nessuT: 0, habitHint: false, hNext: 0, hAt: 0, hSpot: null, themes: {}, themeN: 0, seen: [], at: {}, seenAt: {}, looks: [], sp: null };
  }
  function loadSave(hot) {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { s = null; }
    // The Android app keeps a second copy in the phone's own settings store, which is written at once.
    // The browser store may hold back writes for up to a minute, so the newer of the two is used.
    const n = nativeGet(SAVE_KEY);
    if (n && n.seed != null && (!s || (n.ts || 0) > (s.ts || 0))) s = n;
    if (!s && hot && hot.seed != null) s = hot;
    save = Object.assign(fresh(), s || {});
    if (!(save.realm >= 0)) save.realm = 0;
    if (!(save.realms >= 1)) save.realms = Math.max(save.realm + 1, 1 + Math.max(0, ...Object.keys(save.themes || {}).map(Number).filter(n => n >= 0)));
    // The food robot has a name of its own since 1.7. The one it carried in older saves goes, wherever it was written down.
    const rb = (save.friends || []).find(f => f && f.id === 'sp:robot');
    if (rb && rb.n !== ROBOT_NAME) { const old = rb.n; rb.n = ROBOT_NAME; for (const f of save.found || []) if (f && f.w) f.w = f.w.map(n => n === old ? ROBOT_NAME : n); }
  }
  let wiped = false, nativeAt = 0;
  function nativeGet(key) { try { return window.AndroidStore ? JSON.parse(window.AndroidStore.get(key) || 'null') : null; } catch (e) { return null; } }
  function nativePut(key, str) { try { if (window.AndroidStore) window.AndroidStore.put(key, str); } catch (e) { /* not in the app */ } }
  function persist(now) {
    if (wiped) return;
    save.ts = Date.now();
    const str = JSON.stringify(save);
    try { localStorage.setItem(SAVE_KEY, str); } catch (e) { /* storage may be unavailable */ }
    if (now !== false || save.ts - nativeAt > 9000) { nativeAt = save.ts; nativePut(SAVE_KEY, str); }   // the walking loop passes false; a finding or a leaving writes at once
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
    // Every world beyond the first is one from the list in worlds.js; when the list is used up, worlds are made from their seed.
    if (!save.themes || typeof save.themes !== 'object') save.themes = {};
    for (const r in save.themes) if (save.themes[r] === 'mamiwata') save.themes[r] = 'glimmer';
    for (const pair of [['the Taniwha', 'the Lull'], ['Mami Wata', 'the Glimmer']]) {
      if (Array.isArray(save.seen) && save.seen.indexOf(pair[0]) >= 0) save.seen = save.seen.map(n => n === pair[0] ? pair[1] : n).filter((n, i, l) => l.indexOf(n) === i);
      if (save.seenAt && save.seenAt[pair[0]]) { if (!save.seenAt[pair[1]]) save.seenAt[pair[1]] = save.seenAt[pair[0]]; delete save.seenAt[pair[0]]; }
    }
    if (!Array.isArray(save.seen)) save.seen = [];
    W.foundType = new Map(save.found.map(f => [f.id, f.t]));
    const wildCache = new Map();
    function themeName(r) { return r === 0 ? 'home' : (save.themes[r] || 'wild'); }
    function themeFor(r) {
      const k = themeName(r);
      if (k !== 'wild' && WORLDS[k] && k !== 'A' && k !== 'S') return WORLDS[k];
      if (!wildCache.has(r)) wildCache.set(r, wildWorld(mulberry32((save.seed ^ Math.imul(r + 17, 2654435761)) | 0)));
      return wildCache.get(r);
    }
    function assignTheme(r) {
      if (r === 0 || save.themes[r]) return;
      const used = new Set(Object.values(save.themes));
      save.themes[r] = WORLD_ORDER.find(k => !used.has(k)) || 'wild';
      save.themeN = (save.themeN || 0) + 1;
    }
    const worldTitle = r => (r === 0 ? 'Home' : themeFor(r).title || 'A land without a name');
    const realmRnd = r => mulberry32((save.seed ^ Math.imul(r + 3, 69069)) | 0);
    let theme = themeFor(save.realm);
    W.setRealm(save.realm, theme);
    if (!save.at || typeof save.at !== 'object') save.at = {};
    if (!Array.isArray(save.looks)) save.looks = [];
    if (!save.wond) save.wond = {};
    const LCELL = 420;
    let lookDone = save.looks.indexOf(save.realm) >= 0, lookT = 0, gateHold = false, atHome = false, homeG = null;
    const wonderBeam = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 900, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
    wonderBeam.visible = false; scene.add(wonderBeam);
    // Called right after a world is set up and Minni's position in it is known.
    function setWonder(r, px, pz) {
      const key = themeName(r), def = typeof WONDERS !== 'undefined' && WONDERS[key];
      W.wonder = null; W.showWonder = save.looks.indexOf(r) >= 0;
      if (!def) return;
      if (theme.small) {
        // a small world has its wonder in the same square every time round: take the one nearest
        const S = theme.small, i = S.places.findIndex(p => p && p.indexOf('w_') === 0), A = i % S.n, Bq = Math.floor(i / S.n);
        const a = A + S.n * Math.round((px / S.cell - A - 0.5) / S.n), b = Bq + S.n * Math.round((pz / S.cell - Bq - 0.5) / S.n);
        W.wonder = { a, b, type: 'w_' + key, name: def[0], x: (a + 0.5) * S.cell, z: (b + 0.5) * S.cell, id: r + ':' + A + ':' + Bq, say: def[1] };
        return;
      }
      const at = (a, b) => [(a + 0.2 + 0.6 * W.hash(a, b, 12)) * LCELL, (b + 0.2 + 0.6 * W.hash(a, b, 13)) * LCELL];
      if (!save.wond[r]) {
        const a0 = Math.floor(px / LCELL), b0 = Math.floor(pz / LCELL), rr = realmRnd(r + 40), cells = [];
        for (const ring of [2, 3]) for (let j = -ring; j <= ring; j++) for (let i = -ring; i <= ring; i++) if (Math.max(Math.abs(i), Math.abs(j)) === ring && !(r === 0 && a0 + i === 0 && b0 + j === 0)) cells.push([a0 + i, b0 + j, ring + rr()]);
        cells.sort((u, v) => u[2] - v[2]);
        const ok = cells.find(c => { const q = at(c[0], c[1]); return W.ground(q[0], q[1]) > 2.5 && !foundIds.has(r + ':' + c[0] + ':' + c[1]); }) || cells[0];
        save.wond[r] = [ok[0], ok[1]];
      }
      const c = save.wond[r], q = at(c[0], c[1]);
      W.wonder = { a: c[0], b: c[1], type: 'w_' + key, name: def[0], x: q[0], z: q[1], id: r + ':' + c[0] + ':' + c[1], say: def[1] };
    }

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
    // Small moons: how many, where and what colour differs from world to world.
    const moons = [];
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshBasicMaterial({ fog: false, transparent: true, depthWrite: false }));
      m.renderOrder = -8; m.visible = false; skyBox.add(m); moons.push(m);
    }
    // Northern lights, for the worlds that have them.
    const auroraTex = (() => {
      const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d'), img = g.createImageData(64, 64);
      for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
        const v = 1 - y / 63, a = Math.pow(Math.sin(Math.min(1, v * 1.15) * Math.PI), 1.5) * (0.55 + 0.45 * Math.sin(x * 0.9) * Math.sin(x * 0.23 + 1)), i = (y * 64 + x) * 4;
        img.data[i] = 60 + v * 150; img.data[i + 1] = 255 - v * 120; img.data[i + 2] = 150 + v * 100; img.data[i + 3] = Math.max(0, a) * 255;
      }
      g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.x = 3; return t;
    })();
    const auroras = [];
    for (let i = 0; i < 3; i++) {
      const geo = new THREE.CylinderGeometry(1100, 1100, 460, 24, 1, true, i * 2.1, 1.5 + i * 0.3);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: auroraTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, fog: false }));
      m.position.y = 430 + i * 70; m.renderOrder = -8; m.visible = false; skyBox.add(m); auroras.push(m);
    }
    let auroraOn = false, skyT = 0;
    const skySights = buildSkySights(skyBox, W);

    const SKY0 = { dayTop: 0x3f8fd0, dayHor: 0xffd6c8, duskHor: 0xff8a70, nightTop: 0x0a0f2e, nightHor: 0x2b2a66 };
    const sky = {}, cTop = skyMat.uniforms.top.value, cHor = skyMat.uniforms.hor.value, sunDir = new THREE.Vector3();
    let dayNow = 1, speckV = 0.35, speckO = 0.8, speckLight = true;
    const grey = new THREE.Color();
    const worldFilter = () => (theme && theme.filter) || '';
    function applyRealmStyle() {
      renderer.domElement.style.filter = worldFilter();
      for (const k in SKY0) { sky[k] = new THREE.Color(SKY0[k]); if (W.hue) sky[k].offsetHSL(W.hue * 0.7, 0, 0); }
      // a world with no air: the sky is black at every hour and the stars never go out
      if (theme.space) { for (const k in SKY0) sky[k].setHex(k.indexOf('Top') > 0 ? 0x04050c : 0x161a2c); }
      planetMat.color.setHSL((0.07 + W.hue * 1.3) % 1, 0.6, 0.72);
      ringMat.color.setHSL((0.55 + W.hue * 1.3) % 1, 0.5, 0.8);
      // what only this world has in its sky and air
      planet.visible = !!theme.home;
      const r = realmRnd(W.realm), nMoon = theme.home ? 0 : theme.wild ? Math.floor(r() * 3) : theme.moons || 0;
      skySights.set(theme.sky);
      moons.forEach((m, i) => {
        m.visible = i < nMoon; if (!m.visible) return;
        const a = r() * TAU, el = 0.25 + r() * 0.6;
        m.position.set(Math.cos(a) * Math.cos(el) * 1300, Math.sin(el) * 1300, Math.sin(a) * Math.cos(el) * 1300);
        m.scale.setScalar(22 + r() * 60); m.material.color.setHSL(r(), 0.35 + r() * 0.3, 0.72);
      });
      auroraOn = !!theme.aurora || (!!theme.wild && r() < 0.3);
      const sk = theme.specks || (theme.home ? 'specks' : ['specks', 'petals', 'fireflies', 'embers', 'specks'][Math.floor(r() * 5)]);
      const SK = { none: [0xffffff, 0.1, 0, 0], specks: [0xfff4c8, 0.6, 0.35, 0.8], petals: [0xffc4dc, 0.75, -1.1, 0.95], snow: [0xffffff, 0.55, -2.4, 0.95], fireflies: [0xc8ff7a, 0.8, 0.12, 0.9], embers: [0xff9a4a, 0.55, 1.3, 0.85] }[sk];
      specks.material.color.setHex(SK[0]); specks.material.size = SK[1]; speckV = SK[2]; specks.material.opacity = speckO = SK[3];
      speckLight = !(sk === 'petals' || sk === 'snow');
      specks.material.blending = speckLight ? THREE.AdditiveBlending : THREE.NormalBlending; specks.material.needsUpdate = true;
      spGeo.setDrawRange(0, speckLight ? 110 : 90);
    }
    function updateSky(dt) {
      save.time = (save.time + dt / DAY) % 1;
      const a = save.time * TAU, el = Math.sin(a), space = !!(theme && theme.space);
      // where there is no air the ground is always lit, under a sky that is always black
      const day = space ? Math.max(0.82, smooth(-0.18, 0.28, el)) : smooth(-0.18, 0.28, el), dusk = space ? 0 : smooth(0.4, 0, Math.abs(el));
      dayNow = day;
      cTop.copy(sky.nightTop).lerp(sky.dayTop, day);
      cHor.copy(sky.nightHor).lerp(sky.dayHor, day).lerp(sky.duskHor, dusk * 0.75);
      const rn = habits.rain();
      if (rn > 0.01) { grey.setHex(0x6f7888).multiplyScalar(0.35 + 0.65 * day); cTop.lerp(grey, rn * 0.6); cHor.lerp(grey, rn * 0.5); }
      scene.fog.color.copy(cHor); renderer.setClearColor(cHor);
      sunDir.set(Math.cos(a) * 0.8, el, 0.45).normalize();
      if (el >= 0) sun.position.copy(sunDir); else sun.position.set(-sunDir.x, -sunDir.y, sunDir.z);
      sun.color.setHex(0x9fb0ff).lerp(new THREE.Color(0xfff2dd), day); sun.intensity = lerp(0.3, 0.62, day) * (1 - rn * 0.4);
      hemi.color.setHex(0x8f9cff).lerp(new THREE.Color(0xffffff), day); hemi.intensity = lerp(0.6, 0.6, day);
      starMat.opacity = theme.space ? 0.95 : (1 - day) * 0.9;
      planetMat.opacity = lerp(1, 0.55, day); ringMat.opacity = lerp(0.6, 0.3, day);
      for (const m of moons) m.material.opacity = lerp(1, 0.5, day);
      auroras.forEach((m, i) => { m.visible = auroraOn && day < 0.6; m.material.opacity = auroraOn ? (1 - day) * (0.62 + 0.22 * Math.sin(save.time * 300 + i * 2)) : 0; m.rotation.y += dt * 0.006 * (i % 2 ? 1 : -1); });
      sunSprite.position.copy(sunDir).multiplyScalar(1400); sunSprite.material.opacity = smooth(-0.12, 0.1, el);
      lantern.intensity = lerp(1.5, 0.3, day);
      skyT += dt; skySights.update(skyT, day, sunDir, el);
      W.setGlow(lerp(1, 0.82, day));
      Sfx.setMood([0, 3, -2, 5, -4, 2][W.realm % 6], day < 0.4 ? 1 : 0);
    }

    // ---------- the wanderer ----------
    const P = { x: 0, y: 0, z: 0, vx: 0, vz: 0, vy: 0, yaw: save.yaw || 0, onGround: true, air: 0, glide: 0, swim: false, walk: 0, stepAt: 0, liftCd: 0 };
    W.P = P;   // some places look at where Minni is
    const flat = c => new THREE.MeshPhongMaterial({ color: c, flatShading: true, shininess: 8 });
    const dark = c => new THREE.MeshBasicMaterial({ color: c });
    const ell = (r, sx, sy, sz, m) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), m); o.scale.set(sx, sy, sz); return o; };
    // Minni: tan coat, white chest, white socks, white tail tip, grey muzzle, darker floppy ears. Front is +z.
    const who = new THREE.Group(); who.scale.setScalar(1.3); scene.add(who);
    const mTan = flat(0xd89a5c), mWhite = flat(0xf7f0e6), mEar = flat(0xa9703c);
    const body = new THREE.Group(); who.add(body);
    { const o = ell(0.3, 1, 0.92, 2.05, mTan); o.position.set(0, 0.74, 0); body.add(o); }
    { const o = ell(0.24, 1, 1.15, 0.9, mWhite); o.position.set(0, 0.66, 0.42); body.add(o); }
    { const o = ell(0.2, 1, 1.2, 1, mTan); o.position.set(0, 0.95, 0.5); body.add(o); }
    { const o = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.04, 5, 10), flat(0xc8443a)); o.position.set(0, 0.95, 0.5); o.rotation.x = 1.1; body.add(o); }
    const headG = new THREE.Group(); headG.position.set(0, 1.16, 0.66); body.add(headG);
    headG.add(ell(0.24, 1, 0.95, 1.05, mTan));
    { const o = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.16, 0.3), flat(0xcbbfb2)); o.position.set(0, -0.07, 0.27); headG.add(o); }
    { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 0), dark(0x1a1410)); o.position.set(0, -0.02, 0.43); headG.add(o); }
    const earGeo = new THREE.BoxGeometry(0.15, 0.28, 0.05).translate(0, -0.14, 0);
    const earL = new THREE.Mesh(earGeo, mEar), earR = new THREE.Mesh(earGeo, mEar);
    earL.position.set(0.2, 0.15, 0); earR.position.set(-0.2, 0.15, 0); headG.add(earL); headG.add(earR);
    for (const sd of [-1, 1]) { const e = new THREE.Mesh(new THREE.IcosahedronGeometry(0.042, 0), dark(0x241a14)); e.position.set(sd * 0.11, 0.06, 0.2); headG.add(e); }
    const legs = [];
    const legUp = new THREE.BoxGeometry(0.14, 0.34, 0.14).translate(0, -0.17, 0), legLow = new THREE.BoxGeometry(0.12, 0.28, 0.13).translate(0, -0.46, 0);
    for (const z of [0.4, -0.42]) for (const sd of [1, -1]) {
      const l = new THREE.Group(); l.position.set(sd * 0.16, 0.6, z);
      l.add(new THREE.Mesh(legUp, mTan)); l.add(new THREE.Mesh(legLow, mWhite)); body.add(l); legs.push(l);
    }
    const tail = new THREE.Group(); tail.position.set(0, 0.86, -0.58); tail.rotation.x = -0.9; body.add(tail);
    tail.add(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, 0.55, 6).translate(0, 0.27, 0), mTan));
    { const o = ell(0.1, 1, 1.7, 1, mWhite); o.position.y = 0.62; tail.add(o); }
    const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xffd98a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    lampGlow.scale.setScalar(0.6); lampGlow.material.opacity = 0.75; lampGlow.position.set(0, 0.74, 0.64); who.add(lampGlow);
    const lantern = new THREE.PointLight(0xffd9a0, 1, 30, 1.6); lantern.position.set(0, 1.5, 0.5); who.add(lantern);
    let happy = 0, barkT = 0, boostT = 0, more = null, rideK = 0, rideSpan = 0, snack = null, skyDrop = false;
    // A short scene Minni plays: sitting, eating, howling. Moving the stick ends it once the hold is over.
    const act = { kind: null, t: 0, dur: 0, hold: 0, face: null, yaw: null, to: null, rate: 2, lift: 0, liftNow: 0, next: null, nextDur: 5 };
    function setAct(kind, o) {
      o = o || {};
      act.kind = kind; act.t = 0; act.dur = o.dur || 6; act.hold = o.hold || 0; act.face = o.face || null; act.yaw = o.yaw != null ? o.yaw : null;
      act.to = o.to || null; act.rate = o.rate || 2; act.lift = o.lift || 0; act.next = o.next || null; act.nextDur = o.nextDur || 5;
    }
    function endAct() { act.kind = null; act.to = null; act.face = null; act.yaw = null; act.next = null; }
    function autoBark(n) { for (let i = 0; i < n; i++) setTimeout(() => { if (mode !== 'play') return; Sfx.bark(); barkT = 0.35; happy = Math.max(happy, 1); }, i * 480); }

    // Collected lights keep Minni company the way the animals do: a loose group a few steps off, in no hurry.
    // One that drifts between her and the eye goes dim, and at night they all burn lower, so they never get in the way.
    const trail = [];
    for (let i = 0; i < 10; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xfff0b0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      s.scale.setScalar(0.62 - i * 0.02); s.visible = false; s.userData.set = false; scene.add(s); trail.push(s);
    }
    // how much of a light may show: 0 right in front of the eye or on the line from the eye to Minni, 1 when well clear
    // (1.9.1: Jarno still found them in front of the camera. They now keep to the far side of Minni, in the background,
    // and one that is nearer the eye than she is does not show at all.)
    function lightClear(x, y, z) {
      const e = camera.position, cx = e.x, cy = e.y, cz = e.z, dl = Math.hypot(x - cx, y - cy, z - cz), dm = Math.hypot(P.x - cx, P.y + 1.2 - cy, P.z - cz);
      return Math.min(clamp((dl - 8) / 5, 0, 1), clamp((dl - dm - 0.5) / 2.5, 0, 1));
    }
    let lightA = 0, lightASet = false;   // the way the eye looks at Minni, followed lazily, so the lights swing round behind her

    const SWARM = 80, swPos = new Float32Array(SWARM * 3), swGeo = new THREE.BufferGeometry();
    swGeo.setAttribute('position', new THREE.BufferAttribute(swPos, 3));
    const swCol = new Float32Array(SWARM * 3); swGeo.setAttribute('color', new THREE.BufferAttribute(swCol, 3));
    const swG = new Float32Array(SWARM);
    const swarm = new THREE.Points(swGeo, new THREE.PointsMaterial({ map: W.glowTex, size: 0.85, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, vertexColors: true }));
    swarm.frustumCulled = false; scene.add(swarm);
    const swC = { x: 0, y: 0, z: 0, set: false };

    // Drifting specks in the air.
    const SP = 150, spPos = new Float32Array(SP * 3);
    for (let i = 0; i < SP; i++) { spPos[i * 3] = (Math.random() - 0.5) * 70; spPos[i * 3 + 1] = Math.random() * 30; spPos[i * 3 + 2] = (Math.random() - 0.5) * 70; }
    const spGeo = new THREE.BufferGeometry(); spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
    const spCol = new Float32Array(SP * 4).fill(1); spGeo.setAttribute('color', new THREE.BufferAttribute(spCol, 4));   // the fourth number is how much of a speck shows
    const specks = new THREE.Points(spGeo, new THREE.PointsMaterial({ map: W.glowTex, size: 0.6, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xfff4c8, vertexColors: true }));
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
    // The jellies, the hoppers, the sky whale and the dark birds belong to the first world only.
    function resetCreatures() {
      const home = !!theme.home;
      for (const j of jellies) { j.g.visible = home; placeJelly(j, true); } for (const h of hoppers) { h.g.visible = home; placeHopper(h); }
      whale.g.visible = home; placeWhale(330); for (const b of flock.birds) b.g.visible = home; placeFlock(160);
      for (const m of mammoths) placeMammoth(m);
      life.setTheme(theme, W.realm); beasts.setWorld(theme);
    }
    let chirpCd = 0;
    function updateCreatures(t, dt) {
      chirpCd -= dt;
      if (!theme.home) return;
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

    // ---------- friends: someone to meet every now and then ----------
    const FC = 260, STEPPE = BIOMES.findIndex(b => b.name === 'The Mammoth Steppe');
    const FRIEND_NAMES = ['Nuppu', 'Misu', 'Viiru', 'Mörkö', 'Sulo', 'Pörrö', 'Tassu', 'Mirri', 'Väinö', 'Helmi', 'Onni', 'Lumi', 'Kisu', 'Nöpö', 'Pulla', 'Rusina', 'Tiuku', 'Hilla', 'Peikko', 'Papu', 'Myy', 'Tahvo', 'Ruska', 'Sisu'];
    const metIds = new Set(save.friends.map(f => f.id)), friends = new Map(), fCache = new Map(), party = [];
    const heartMat = new THREE.SpriteMaterial({ map: W.glowTex, color: 0xff8fb8, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false });
    let firstFriend = null, friendScan = 0, barkCd = 0;
    const PARTY_MAX = 14;   // the three newest walk close, the rest follow as a looser group

    function makeCritter(kind, seed, col) {
      if (kind === 'robot') return makeRobot();
      const r = mulberry32(seed), g = new THREE.Group(), cl = [], hog = kind === 'hedgehog', shep = kind === 'shepherd';
      let c1, c2 = 0xf4eee4, s = 0.8;
      if (kind === 'cat') c1 = [0xe89a4a, 0x2e2a34, 0x8c8c98, 0xf0ebe2, 0xb9783f, 0x5a4a44][Math.floor(r() * 6)];
      else if (kind === 'fox') { c1 = 0xd9662e; s = 0.9; }
      else if (kind === 'rabbit') { c1 = r() < 0.5 ? 0xcdbba0 : 0xf0ebe2; s = 0.68; }
      else if (kind === 'dog') { c1 = [0x2e2a34, 0x6b4a2e, 0x8a8a92, 0x4a3a30][Math.floor(r() * 4)]; s = 1.3; }
      else if (shep) { c1 = 0xc08a4a; c2 = 0xd8b07a; s = 1.95; }
      else { c1 = 0x6e5240; c2 = 0xe8d8bc; s = 0.62; }
      if (col) c1 = col;
      const m1 = flat(c1), m2 = flat(c2), mD = flat(0x3a2418), mBlk = flat(0x241c1a);
      const b = ell(0.26, 1, 0.95, hog ? 1.5 : 1.85, m1); b.position.y = hog ? 0.36 : 0.5; g.add(b);
      const hd = new THREE.Group(); hd.position.set(0, hog ? 0.36 : 0.78, hog ? 0.42 : 0.5); g.add(hd);
      hd.add(ell(0.21, 1, 0.92, 1, hog ? m2 : m1));
      { const o = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 5), m2); o.rotation.x = Math.PI / 2; o.position.set(0, -0.04, 0.2); hd.add(o); }
      { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(0.032, 0), dark(0x1a1410)); o.position.set(0, -0.04, 0.31); hd.add(o); }
      for (const sd of [-1, 1]) {
        const e = new THREE.Mesh(new THREE.IcosahedronGeometry(0.035, 0), dark(0x1a1410)); e.position.set(sd * 0.09, 0.05, 0.17); hd.add(e);
        if (kind === 'cat') { const o = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.17, 4), m1); o.position.set(sd * 0.12, 0.22, 0); hd.add(o); }
        if (kind === 'fox') { const o = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.26, 4), mD); o.position.set(sd * 0.13, 0.26, 0); hd.add(o); }
        if (kind === 'dog') { const o = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.05), mD); o.position.set(sd * 0.2, 0.06, 0); o.rotation.z = sd * 0.5; hd.add(o); }
        if (shep) { const o = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.3, 4), mBlk); o.position.set(sd * 0.12, 0.27, -0.02); o.rotation.z = -sd * 0.12; hd.add(o); }
        if (kind === 'rabbit') { const o = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.38, 0.04), m1); o.position.set(sd * 0.08, 0.36, -0.02); o.rotation.z = -sd * 0.12; hd.add(o); }
        for (const z of [0.3, -0.3]) {
          const l = new THREE.Mesh(new THREE.BoxGeometry(0.09, hog ? 0.16 : 0.3, 0.09).translate(0, hog ? -0.08 : -0.15, 0), kind === 'fox' ? mD : m1);
          l.position.set(sd * 0.12, hog ? 0.16 : 0.32, hog ? z * 0.7 : z); g.add(l); cl.push(l);
        }
      }
      if (kind === 'fox' || kind === 'dog' || (kind === 'cat' && r() < 0.5)) { const o = ell(0.18, 1, 1.1, 0.8, m2); o.position.set(0, 0.46, 0.3); g.add(o); }
      if (shep) {   // black saddle, black muzzle, a long low tail
        { const o = ell(0.25, 0.98, 0.72, 1.5, mBlk); o.position.set(0, 0.6, -0.06); g.add(o); }
        { const o = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.13, 0.26), mBlk); o.position.set(0, -0.05, 0.24); hd.add(o); }
        hd.position.set(0, 0.86, 0.52);
      }
      if (hog) for (let i = 0; i < 11; i++) { const o = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 4), mD); const a = (r() - 0.5) * 2.2, z = (r() - 0.6) * 0.7; o.position.set(Math.sin(a) * 0.22, 0.36 + Math.cos(a) * 0.22, z); o.rotation.z = -a; o.rotation.x = -0.5; g.add(o); }
      let tl = null;
      if (shep) { tl = new THREE.Group(); tl.position.set(0, 0.56, -0.46); tl.rotation.x = -2.2; tl.add(new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.6, 6).translate(0, 0.3, 0), mBlk)); g.add(tl); }
      if (kind === 'cat' || kind === 'dog') { tl = new THREE.Group(); tl.position.set(0, 0.62, -0.45); tl.rotation.x = -0.5; tl.add(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.62, 5).translate(0, 0.31, 0), m1)); g.add(tl); }
      if (kind === 'fox') { tl = new THREE.Group(); tl.position.set(0, 0.55, -0.45); tl.rotation.x = -1.25; tl.add(new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.62, 6).translate(0, 0.31, 0), m1)); const o = ell(0.08, 1, 1.4, 1, m2); o.position.y = 0.6; tl.add(o); g.add(tl); }
      if (kind === 'rabbit') { const o = ell(0.09, 1, 1, 1, m2); o.position.set(0, 0.52, -0.5); g.add(o); }
      g.scale.setScalar(s * 1.05);
      return { g, legs: cl, tail: tl, head: hd, hy: hd.position.y };
    }
    // A small white delivery robot on six wheels, with a flag so that it is seen.
    function makeRobot() {
      const g = new THREE.Group(), white = flat(0xf2f2ee), blk = flat(0x26262c), wheels = [];
      { const o = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.92), white); o.position.y = 0.48; g.add(o); }
      const lid = ell(0.31, 1, 0.42, 1.48, white); lid.position.y = 0.7; g.add(lid);
      { const o = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.1, 0.94), blk); o.position.y = 0.3; g.add(o); }
      { const o = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.02), dark(0xff5a4a)); o.position.set(0, 0.56, -0.47); g.add(o); }
      for (const sd of [-1, 1]) { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 0), dark(0xfff6c8)); o.position.set(sd * 0.2, 0.52, 0.47); g.add(o); }
      const wg = new THREE.CylinderGeometry(0.13, 0.13, 0.09, 8).rotateZ(Math.PI / 2);
      for (const sd of [-1, 1]) for (const z of [0.34, 0, -0.34]) { const w = new THREE.Mesh(wg, blk); w.position.set(sd * 0.36, 0.13, z); g.add(w); wheels.push(w); }
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.1, 4), blk); pole.position.set(-0.24, 1.3, -0.38); g.add(pole);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.16, 0.24), dark(0xff8a3a)); flag.position.set(-0.24, 1.78, -0.5); g.add(flag);
      g.scale.setScalar(1.25);
      return { g, legs: [], wheels, tail: null, head: null, hy: 0, flag, lid };
    }
    function poseCritter(c, run, ph, sitting) {
      if (c.wheels) { for (const w of c.wheels) w.rotation.x = ph * 1.6; c.flag.rotation.y = Math.sin(ph * 0.7) * 0.3; return; }
      const sw = Math.sin(ph) * run;
      c.legs[0].rotation.x = sw; c.legs[3].rotation.x = sw; c.legs[1].rotation.x = -sw; c.legs[2].rotation.x = -sw;
      if (c.tail) c.tail.rotation.z = Math.sin(ph * (sitting ? 1.5 : 0.5)) * 0.3;
    }
    function friendInfo(a, b) {
      const key = a + ',' + b;
      let f = fCache.get(key);
      if (f !== undefined) return f;
      if (W.hash(a, b, 31) > 0.5) f = null;
      else {
        const r = mulberry32(W.hashI(a, b, 32)), x = (a + 0.15 + 0.7 * r()) * FC, z = (b + 0.15 + 0.7 * r()) * FC, k = r();
        f = { id: W.realm + ':f:' + a + ':' + b, x, z, kind: k < 0.6 ? 'cat' : k < 0.74 ? 'fox' : k < 0.88 ? 'rabbit' : 'hedgehog', name: FRIEND_NAMES[Math.floor(r() * FRIEND_NAMES.length)], seed: W.hashI(a, b, 33) };
      }
      fCache.set(key, f);
      return f;
    }
    const kindWord = k => (k === 'shepherd' ? 'German shepherd' : k === 'robot' ? 'food robot' : k);
    const SPECIAL = {
      friidu: { id: 'sp:friidu', kind: 'shepherd', name: 'Friidu', seed: 11, after: 'Friidu is the only dog Minni has ever put up with.' },
      robot: { id: 'sp:robot', kind: 'robot', name: ROBOT_NAME, seed: 12, after: 'It was on its way somewhere with somebody\'s shopping. Now it follows Minni.' }
    };
    const isSpecial = f => f.info.id.slice(0, 3) === 'sp:';
    function addFriend(info) {
      const c = makeCritter(info.kind, info.seed, info.col), met = metIds.has(info.id);
      const f = { info, c, x: info.x, z: info.z, y: 0, state: met ? 'stay' : 'wait', heart: null, ph: rnd() * 6, face: rnd() * TAU, call: 0, walk: 0, hop: 0, mood: null, moodT: 0, moodCd: 20 + rnd() * 50 };
      if (!met) { f.heart = new THREE.Sprite(heartMat); scene.add(f.heart); }
      scene.add(c.g); friends.set(info.id, f);
    }
    function dropFriend(f) { scene.remove(f.c.g); if (f.heart) scene.remove(f.heart); friends.delete(f.info.id); }
    function clearFriends() { endSnack(); for (const f of Array.from(friends.values())) dropFriend(f); fCache.clear(); friendScan = 0; }
    function savePartyList() { save.party = party.map(p => ({ id: p.info.id, n: p.info.name, k: p.info.kind, s: p.info.seed, c: p.info.col })); }
    function meet(f) {
      metIds.add(f.info.id);
      save.friends.unshift({ id: f.info.id, n: f.info.name, k: f.info.kind, r: W.realm, d: Date.now() }); if (save.friends.length > 600) save.friends.length = 600;
      if (f.heart) { scene.remove(f.heart); f.heart = null; }
      friends.delete(f.info.id); f.state = 'follow'; f.hop = 1; party.push(f);
      if (party.length > PARTY_MAX) { const i = party.findIndex(q => !isSpecial(q)), old = party.splice(i < 0 ? 0 : i, 1)[0]; old.state = 'stay'; old.mood = null; old.info = Object.assign({}, old.info, { x: old.x, z: old.z }); friends.set(old.info.id, old); }
      savePartyList(); happy = 5;
      banner('Minni met', f.info.name + ' the ' + kindWord(f.info.kind), 5);
      if (f.info.kind === 'cat') Sfx.meow(); else if (f.info.kind === 'shepherd') Sfx.woof(); else if (f.info.kind === 'robot') Sfx.beep(); else Sfx.chirp();
      if (isSpecial(f)) { const sp = f.info.id === 'sp:friidu' ? SPECIAL.friidu : SPECIAL.robot; save.sp[f.info.id === 'sp:friidu' ? 'f' : 'r'] = 2; save.sp.t = save.playT || 0; setTimeout(() => hint(sp.after, 9), 5200); }
      habits.onMeet(f);
      persist();
    }
    function updateFriends(t, dt, playing) {
      friendScan -= dt; barkCd -= dt;
      if (friendScan <= 0) {
        friendScan = 0.7;
        const a0 = Math.floor(P.x / FC), b0 = Math.floor(P.z / FC);
        const consider = info => {
          if (!info || friends.has(info.id) || party.some(p => p.info.id === info.id)) return;
          if (Math.hypot(info.x - P.x, info.z - P.z) < 240 && W.ground(info.x, info.z) > 0.6) addFriend(info);
        };
        for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) consider(friendInfo(a0 + i, b0 + j));
        if (firstFriend && W.realm === 0) consider(firstFriend);
        for (const f of Array.from(friends.values())) if (Math.hypot(f.x - P.x, f.z - P.z) > 320) dropFriend(f);
      }
      let newly = null;
      for (const f of friends.values()) {
        const dx = P.x - f.x, dz = P.z - f.z, d = Math.hypot(dx, dz), gy = Math.max(W.ground(f.x, f.z), d < 120 ? W.solidFloor(f.x, f.z, 1e6) : -1e9);
        if (d < 25) f.face += angDiff(Math.atan2(dx, dz), f.face) * Math.min(1, dt * 4);
        f.c.g.position.set(f.x, gy, f.z); f.c.g.rotation.y = f.face;
        poseCritter(f.c, 0, t + f.ph, true);
        if (f.heart) {
          f.call -= dt; const big = f.call > 0 ? 4 : 1;
          f.heart.position.set(f.x, gy + 1.7 + Math.sin(t * 2 + f.ph) * 0.15 + (big > 1 ? 3 : 0), f.z);
          f.heart.scale.setScalar((1.1 + Math.sin(t * 3 + f.ph) * 0.15) * big);
        }
        if (playing && f.state === 'wait' && d < 4.2) newly = f;
      }
      if (newly) meet(newly);
      if (playing) { specialT -= dt; if (specialT <= 0) { specialT = 4; placeSpecials(); } updateMoods(dt); }
      const np = party.length, nClose = Math.min(np, 3);
      party.forEach((f, i) => {
        const rank = np - 1 - i;
        let tx, tz, lazy = 0.6, pull = 3.2, top = 15, on = false;
        if (ride.on && ride.kind === 'whale' && rank < 4) {   // on the whale's back, in a row behind Minni
          const back = 2.2 + rank * 2.1; tx = ride.x - Math.sin(ride.yaw) * back; tz = ride.z - Math.cos(ride.yaw) * back; pull = 9; top = 30; lazy = 0.05; on = true;
        } else if (rank < 3) {
          const a = P.yaw + Math.PI + (rank - (nClose - 1) / 2) * 0.9, dist = 2.8 + (rank % 2) * 0.8;
          tx = P.x + Math.sin(a) * dist; tz = P.z + Math.cos(a) * dist;
        } else {
          const k = rank - 3, a = P.yaw + Math.PI + (((k * 0.618) % 1) - 0.5) * 2.5, dist = 7.5 + (k % 4) * 2.3 + Math.sin(t * 0.2 + k) * 1.2;
          tx = P.x + Math.sin(a) * dist; tz = P.z + Math.cos(a) * dist; lazy = 2.6; pull = 1.7; top = 13.5;
        }
        // a friend with something of its own in mind goes there instead
        if (f.mood && !on) { tx = f.mx; tz = f.mz; lazy = 0.5; pull = 2.4; top = f.mood === 'ahead' || f.mood === 'found' ? 19 : 9; }
        const dx = tx - f.x, dz = tz - f.z;
        let d = Math.hypot(dx, dz), sp = 0;
        if (d > 70) { f.x = tx; f.z = tz; d = 0; f.y = -1e9; }
        const there = !(d > lazy || (f.going && d > 0.5));
        if (!there) {
          f.going = true; sp = Math.min(top, d * pull); const st = Math.min(d, sp * dt), nx = f.x + dx / d * st, nz = f.z + dz / d * st;
          // walls stop friends as they stop Minni; a friend left far behind a wall finds its own way round
          const su = f.y < W.ground(f.x, f.z) + 0.25 ? 3.1 : 1.5; f.su = su;
          if (near && W.blocked(nx, nz, f.y, su) && !W.blocked(f.x, f.z, f.y, su) && Math.hypot(P.x - f.x, P.z - f.z) < 34) { if (!W.blocked(nx, f.z, f.y, su)) f.x = nx; else if (!W.blocked(f.x, nz, f.y, su)) f.z = nz; else sp = 0; }
          else { f.x = nx; f.z = nz; }
          f.face += angDiff(Math.atan2(dx, dz), f.face) * Math.min(1, dt * 10);
        } else { f.going = false; f.face += angDiff(on ? ride.yaw : f.mood === 'ahead' || f.mood === 'found' ? Math.atan2(P.x - f.x, P.z - f.z) : P.yaw, f.face) * Math.min(1, dt * 3); }
        f.walk += sp * dt; f.hop = Math.max(0, f.hop - dt * 2.5);
        const g0 = Math.max(W.ground(f.x, f.z), -0.5);
        let gy = g0;
        if (near) { const sf = W.solidFloor(f.x, f.z, Math.max(f.y, g0), f.y < g0 + 0.25 ? 3.1 : 1.5); if (sf > gy) gy = sf; }
        if (on && d < 2.5) { const lz = 2 - (2.2 + rank * 2.1); gy = ride.cy + 1.7 * Math.sqrt(Math.max(0.05, 1 - lz * lz / 90)) - 0.08; sp = 0; f.y = gy; }
        else if (f.y < gy || f.y - gy < 0.05) f.y += (gy - f.y) * (f.y < -1e8 ? 1 : Math.min(1, dt * 14)); else f.y = Math.max(gy, f.y - dt * 16);
        f.c.g.position.set(f.x, f.y + Math.sin(f.hop * Math.PI) * 0.9, f.z); f.c.g.rotation.y = f.face;
        const rest = there && (f.mood === 'rest' || f.mood === 'near' || f.mood === 'look');
        poseCritter(f.c, Math.min(1, sp / 6), f.walk * 4.2, rest);
        if (f.c.head) {   // nose down when sniffing, head low when resting
          const want = !there ? 0 : f.mood === 'look' ? 0.55 + Math.sin(t * 9 + f.ph) * 0.08 : f.mood === 'rest' ? 0.3 : 0;
          f.c.head.rotation.x += (want - f.c.head.rotation.x) * Math.min(1, dt * 5);
          const low = there && f.mood === 'rest' ? -0.16 : 0; f.c.g.position.y += low * f.c.g.scale.y;
          // the head turns to what it is looking at
          const gz = f.gaze, hy = gz && there && f.mood !== 'rest' && f.mood !== 'look' ? clamp(angDiff(Math.atan2(gz.x - f.x, gz.z - f.z), f.face), -1.1, 1.1) : 0;
          f.c.head.rotation.y += (hy - f.c.head.rotation.y) * Math.min(1, dt * 4);
        }
        if (f.mood) { f.arrived = there; }
      });
    }
    // ---------- friends have a will of their own ----------
    // Now and then one of them goes to look at something, runs ahead and waits, lies down for a while,
    // or comes to sit right beside Minni when she stands still. Never more than two at a time.
    let near = false, moodScan = 0, stillT = 0, specialT = 6, ledCd = 40;
    // Each kind has its own way. a: how often it runs ahead, l: how often it goes to look at something (the rest of
    // the time it lies down), d: how likely it is to let the first bark go by, f: how keen it is to find a place first.
    const WILL = { cat: { a: 0.12, l: 0.4, d: 0.55, f: 0.1 }, fox: { a: 0.45, l: 0.42, d: 0.2, f: 0.55 }, hedgehog: { a: 0.04, l: 0.66, d: 0.35, f: 0.12 }, shepherd: { a: 0.42, l: 0.25, d: 0, f: 0.5 }, robot: { a: 0.3, l: 0.7, d: 0.1, f: 0.3 }, any: { a: 0.4, l: 0.4, d: 0.25, f: 0.2 } };
    const will = f => WILL[f.info.kind] || WILL.any, led = new Set();
    const voice = f => { if (f.info.kind === 'cat') Sfx.meow(); else if (f.info.kind === 'shepherd') Sfx.woof(); else if (f.info.kind === 'robot') Sfx.beep(); else Sfx.chirp(); };
    const landAt = (x, z) => W.ground(x, z) > 0.4 && !W.blocked(x, z, W.ground(x, z));
    // Rolle was on its way somewhere with somebody's shopping. Now and then, when Minni walks right up to it,
    // it stops, opens its lid and hands something out: one each for the friends, and one for Minni.
    let snackCd = 70 + rnd() * 80;
    const SNACK = { cat: ['fish', 0x9ab8d0], fox: ['ball', 0x7a3a9a], rabbit: ['cone', 0xf08a2a], hedgehog: ['ball', 0xd8402a], dog: ['bone', 0xe8dcc0], shepherd: ['bone', 0xe8dcc0] };
    const SNACK_SAY = ['Rolle stops and opens its lid. It was somebody\'s shopping. Now there is one for everybody.', 'Rolle opens its lid again. There is always a little more in there than there should be.', 'Rolle has found something at the bottom of the bag. One each.', 'Rolle beeps twice and opens up. Nobody asks whose it was.'];
    function snackMesh(kind) {
      const d = SNACK[kind] || ['ball', 0xe8c060], m = flat(d[1]);
      const geo = d[0] === 'fish' ? new THREE.IcosahedronGeometry(0.16, 0).scale(0.5, 0.6, 1.5) : d[0] === 'cone' ? new THREE.ConeGeometry(0.09, 0.42, 6).rotateX(Math.PI / 2) : d[0] === 'bone' ? new THREE.BoxGeometry(0.34, 0.09, 0.11) : new THREE.IcosahedronGeometry(0.13, 0);
      const o = new THREE.Mesh(geo, m); o.visible = false; scene.add(o); return o;
    }
    function startSnack(rob) {
      const eat = party.filter(f => f !== rob && f.info.kind !== 'robot' && Math.hypot(f.x - rob.x, f.z - rob.z) < 40).slice(0, 6);
      rob.mood = 'rest'; rob.mx = rob.x; rob.mz = rob.z; rob.moodT = 13; rob.arrived = false;
      eat.forEach((f, i) => { const a = rob.face + Math.PI * 0.5 + (i + 0.5) / eat.length * Math.PI * 1.4 - 0.2; f.mood = 'rest'; f.mx = rob.x + Math.sin(a) * 2.1; f.mz = rob.z + Math.cos(a) * 2.1; f.moodT = 13; f.arrived = false; });
      snack = { t: 0, rob, bits: eat.map((f, i) => ({ f, o: snackMesh(f.info.kind), at: 2.2 + i * 0.55, ate: false })) };
      snack.bits.push({ f: null, o: snackMesh('dog'), at: 2.2 + eat.length * 0.55, ate: false });
      save.snacks = (save.snacks || 0) + 1; Sfx.beep(); hint(SNACK_SAY[save.snacks === 1 ? 0 : 1 + Math.floor(rnd() * 3)], 9);
    }
    function endSnack() { if (!snack) return; for (const b of snack.bits) { scene.remove(b.o); b.o.geometry.dispose(); b.o.material.dispose(); } if (snack.rob.c.lid) { snack.rob.c.lid.position.y = 0.7; snack.rob.c.lid.rotation.x = 0; } snack = null; snackCd = 400 + rnd() * 320; }
    function updateSnack(dt) {
      const k = snack, rob = k.rob; k.t += dt;
      if (party.indexOf(rob) < 0 || ride.on || P.swim || Math.hypot(P.x - rob.x, P.z - rob.z) > 22 || k.t > 12.5) { endSnack(); return; }
      const open = smooth(0.4, 1.4, k.t) * (1 - smooth(10.5, 12, k.t)), lid = rob.c.lid;
      if (lid) { lid.position.y = 0.7 + open * 0.16; lid.rotation.x = -open * 0.9; }
      const sy = (rob.y > -1e8 ? rob.y : W.ground(rob.x, rob.z)) + 1.1;
      for (const b of k.bits) {
        const u = (k.t - b.at) / 0.85; if (u < 0) continue;
        const tx = b.f ? b.f.x : P.x + Math.sin(P.yaw) * 0.7, tz = b.f ? b.f.z : P.z + Math.cos(P.yaw) * 0.7, ty = (b.f ? Math.max(W.ground(b.f.x, b.f.z), b.f.y > -1e8 ? b.f.y : -1e9) : P.y) + 0.14;
        const v = Math.min(1, u); b.o.visible = true;
        b.o.position.set(lerp(rob.x, tx, v), lerp(sy, ty, v) + Math.sin(v * Math.PI) * 1.5, lerp(rob.z, tz, v)); b.o.rotation.y += dt * 5;
        if (u >= 1 && !b.ate) { b.ate = true; Sfx.munch(); if (b.f) { b.f.hop = 1; } else { happy = Math.max(happy, 5); } }
        if (u > 1) { const sh = 1 - smooth(1.6, 4.2, u); b.o.scale.setScalar(Math.max(0.001, sh)); if (b.f && sh > 0.05 && Math.sin(k.t * 9 + b.at) > 0.93) b.f.hop = Math.max(b.f.hop, 0.5); }
      }
    }
    function updateMoods(dt) {
      near = false; for (const o of W.active.values()) if (o.solids && Math.hypot(o.info.x - P.x, o.info.z - P.z) < o.solidR * (o.group.scale.x || 1) + 45) { near = true; break; }
      const still = P.onGround && !P.swim && Math.hypot(P.vx, P.vz) < 0.5; stillT = still ? stillT + dt : 0;
      snackCd -= dt;
      if (snack) updateSnack(dt);
      else if (snackCd <= 0 && party.length > 1 && !ride.on && !P.swim && !act.kind && P.onGround) {
        const rob = party.find(f => f.info.kind === 'robot');
        if (rob && !rob.mood && Math.hypot(rob.x - P.x, rob.z - P.z) < 2.1 && W.ground(rob.x, rob.z) > 0.3) startSnack(rob); else if (!rob) snackCd = 30;
      }
      let busy = 0;
      ledCd -= dt;
      for (const f of party) {
        if (f.heard > 0) f.heard -= dt;
        // what it is looking at just now: a place nearby, Minni, or nothing in particular
        f.gazeT = (f.gazeT || 0) - dt;
        if (f.gazeT <= 0) {
          f.gazeT = 2 + rnd() * 5; f.gaze = null; const u = rnd();
          if (u < 0.5) { let bd = 85; for (const o of W.active.values()) { const d = Math.hypot(o.info.x - f.x, o.info.z - f.z); if (d < bd && d > 4) { bd = d; f.gaze = o.info; } } }
          else if (u < 0.75) f.gaze = P;
        }
        if (!f.mood) { f.moodCd -= dt; continue; }
        busy++; f.moodT -= dt;
        const dm = Math.hypot(f.x - P.x, f.z - P.z);
        let end = f.moodT <= 0 || dm > (f.mood === 'found' ? 115 : 30) || ride.on || P.swim;
        if (f.mood === 'found') {   // waits by what it has found, and says so
          if (f.arrived) { f.callT -= dt; if (f.callT <= 0) { f.callT = 2.6; f.hop = 1; if (f.calls++ < 3) voice(f); } }
          if (Math.hypot(P.x - f.mx, P.z - f.mz) < 9 || (f.lead && f.lead.found)) end = true;
        }
        if (f.mood === 'ahead' && f.arrived && dm < 4.5) end = true;
        if (f.mood === 'rest' && dm > 15) end = true;
        if (f.mood === 'near' && !still) { if (f.moodT > 1.2) f.moodT = 1.2; }
        if (end) { f.mood = null; f.arrived = false; f.moodCd = 35 + rnd() * 70; f.hop = dm > 12 ? 0 : 0.6; }
      }
      moodScan -= dt;
      if (moodScan > 0 || busy >= 2 || ride.on || P.swim || !party.length) return;
      moodScan = 2.5;
      const cand = party.filter(f => !f.mood && f.moodCd <= 0 && Math.hypot(f.x - P.x, f.z - P.z) < 16);
      if (!cand.length) return;
      const f = cand[Math.floor(rnd() * cand.length)], robot = f.info.kind === 'robot';
      if (still && stillT > 5) {   // Minni has stopped: come and sit with her
        const a = P.yaw + (rnd() < 0.5 ? 1 : -1) * (1.2 + rnd() * 0.6);
        f.mood = 'near'; f.mx = P.x + Math.sin(a) * 2.3; f.mz = P.z + Math.cos(a) * 2.3; f.moodT = 30; return;
      }
      const wl = will(f), u = rnd();
      // has seen something Minni has not been to yet: runs there and waits by it
      if (!still && ledCd <= 0 && rnd() < wl.f) {
        let best = null, bd = 75;
        for (const o of W.active.values()) { if (o.found || o.info.type === 'gate' || led.has(o.info.id)) continue; const d = Math.hypot(o.info.x - P.x, o.info.z - P.z); if (d > 24 && d < bd) { bd = d; best = o; } }
        if (best) {
          const a = Math.atan2(P.x - best.info.x, P.z - best.info.z), rr = (best.solidR || 3) * (best.group.scale.x || 1) + 4, x = best.info.x + Math.sin(a) * rr, z = best.info.z + Math.cos(a) * rr;
          if (landAt(x, z)) {
            f.mood = 'found'; f.mx = x; f.mz = z; f.moodT = 50; f.callT = 0; f.calls = 0; f.lead = best; f.arrived = false; led.add(best.info.id); ledCd = 140 + rnd() * 120;
            if (!save.ledHint) { save.ledHint = 1; hint(f.info.name + ' has seen something and run ahead to it.', 7); }
            return;
          }
        }
      }
      if (u < wl.a && !still) {   // run ahead and wait
        const x = P.x + Math.sin(P.yaw) * 13, z = P.z + Math.cos(P.yaw) * 13;
        if (landAt(x, z)) { f.mood = 'ahead'; f.mx = x; f.mz = z; f.moodT = 11; return; }
      } else if (u < wl.a + wl.l) {   // go and look at something: the nearest light or place, or just a good smell
        let best = null, bd = 30 * 30;
        W.forWisps(P.x, P.z, w => { const d2 = (w.x - f.x) * (w.x - f.x) + (w.z - f.z) * (w.z - f.z); if (d2 < bd && d2 > 9) { bd = d2; best = w; } return false; });
        let x, z;
        if (best && rnd() < 0.6) { const a = Math.atan2(f.x - best.x, f.z - best.z); x = best.x + Math.sin(a) * 2.6; z = best.z + Math.cos(a) * 2.6; }
        else { const a = rnd() * TAU, d = 7 + rnd() * 9; x = P.x + Math.sin(a) * d; z = P.z + Math.cos(a) * d; }
        if (landAt(x, z) && Math.hypot(x - P.x, z - P.z) < 26) { f.mood = 'look'; f.mx = x; f.mz = z; f.moodT = 7 + rnd() * 5; return; }
      } else if (!robot && landAt(f.x, f.z)) { f.mood = 'rest'; f.mx = f.x; f.mz = f.z; f.moodT = 22; return; }
      f.moodCd = 8;
    }
    // Friidu and the food robot: one of each, met once, and they never fall out of the group.
    function placeSpecials() {
      if (!save.sp) save.sp = { f: 0, r: 0, t: save.playT || 0 };
      const S = save.sp, since = (save.playT || 0) - S.t;
      const who = S.f < 2 ? (since > 150 ? SPECIAL.friidu : null) : S.r < 2 ? (since > 480 ? SPECIAL.robot : null) : null;
      if (!who || friends.has(who.id) || party.some(q => q.info.id === who.id) || ride.on || P.swim) return;
      for (let k = 0; k < 6; k++) {
        const a = P.yaw + (rnd() - 0.5) * 1.6, d = 48 + rnd() * 30, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
        if (W.ground(x, z) > 1 && !W.blocked(x, z, W.ground(x, z))) { addFriend({ id: who.id, x, z, kind: who.kind, name: who.name, seed: who.seed }); return; }
      }
    }
    function bark() {
      if (barkCd > 0 || mode !== 'play') return;
      barkCd = 0.7; Sfx.bark(); happy = Math.max(happy, 1.5); barkT = 0.35; W.barked = (W.barked || 0) + 1;
      for (const h of hoppers) if (Math.hypot(h.x - P.x, h.z - P.z) < 9 && h.hop < 0) h.wait = 0;
      // A bark calls back a friend that has gone off on its own, though some let the first one go by.
      for (const f of party) {
        if (f.mood && f.mood !== 'near' && f.mood !== 'found') {
          if (f.heard > 0 || rnd() >= will(f).d) { f.mood = null; f.arrived = false; f.moodCd = 25 + rnd() * 40; f.hop = 1; f.heard = 0; }
          else { f.heard = 8; f.hop = 0.45; }
        } else f.hop = 1;
      }
      habits.onBark();
      const called = beasts.onBark() || life.onBark() || callMammoth();
      let best = null, bd = 200;
      for (const f of friends.values()) if (f.state === 'wait') { const d = Math.hypot(f.x - P.x, f.z - P.z); if (d < bd) { bd = d; best = f; } }
      if (best) {
        best.call = 7;
        setTimeout(() => { if (best.info.kind === 'cat') Sfx.meow(); else Sfx.chirp(); }, 600);
        hintEl.textContent = typeof called === 'string' && called.length > 20 ? called : 'Someone answers. Look for the pink light.'; hintEl.classList.add('on'); hintT = 5;
      } else if (called && typeof called === 'string') hint(called, 6);
    }

    // ---------- mammoths on the steppe, birds overhead ----------
    const mammoths = [];
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(), fur = flat(0x6a4a3a), fur2 = flat(0x54382c), ivory = flat(0xf4ecd8), ml = [];
      { const o = ell(1, 1.25, 1.3, 1.9, fur); o.position.y = 2.6; g.add(o); }
      { const o = ell(0.8, 1, 1, 1, fur2); o.position.set(0, 3.7, 0.7); g.add(o); }
      { const o = ell(0.85, 1, 1.15, 1, fur); o.position.set(0, 3.1, 2.1); g.add(o); }
      const trunk = new THREE.Group(); trunk.position.set(0, 2.9, 2.8); g.add(trunk);
      trunk.add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.2, 2.2, 6).translate(0, -1.1, 0), fur2));
      for (const sd of [-1, 1]) {
        const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.14, 2, 5).translate(0, 1, 0), ivory); tusk.position.set(sd * 0.5, 2.4, 2.6); tusk.rotation.set(1.9, 0, -sd * 0.35); g.add(tusk);
        const ear = ell(0.5, 0.25, 1, 0.8, fur2); ear.position.set(sd * 0.9, 3.3, 1.7); g.add(ear);
        for (const z of [1.1, -1.2]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2, 0.6).translate(0, -1, 0), fur2); l.position.set(sd * 0.75, 2, z); g.add(l); ml.push(l); }
      }
      g.visible = false; scene.add(g);
      mammoths.push({ g, legs: ml, trunk, x: 0, z: 0, a: 0, live: false, retry: 1 + i });
    }
    function placeMammoth(m) {
      for (let k = 0; k < 5; k++) {
        const a = rnd() * TAU, d = 70 + rnd() * 150, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
        if (W.biomeAt(x, z) === STEPPE && W.bW > 0.6 && W.ground(x, z) > 1) { m.x = x; m.z = z; m.a = rnd() * TAU; m.live = true; m.g.visible = true; return; }
      }
      m.live = false; m.g.visible = false; m.retry = 3;
    }
    const wingGeo = new THREE.BufferGeometry(); wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.3, 0, 0, -0.3, 1.5, 0, -0.15], 3));
    const birdMat = new THREE.MeshBasicMaterial({ color: 0x2a2438, side: THREE.DoubleSide });
    const flock = { x: 0, z: 0, y: 50, a: 0, birds: [] };
    for (let i = 0; i < 7; i++) {
      const g = new THREE.Group(), wl = new THREE.Mesh(wingGeo, birdMat), wr = new THREE.Mesh(wingGeo, birdMat);
      wr.scale.x = -1; g.add(wl); g.add(wr); g.scale.setScalar(1.4); scene.add(g); flock.birds.push({ g, wl, wr });
    }
    function placeFlock(dist) {
      const a = rnd() * TAU; flock.x = P.x + Math.sin(a) * dist; flock.z = P.z + Math.cos(a) * dist;
      flock.a = a + Math.PI + (rnd() - 0.5); flock.y = P.y + 36 + rnd() * 25;
    }
    function callMammoth() {
      let got = null;
      for (const m of mammoths) if (m.live && !m.rider && Math.hypot(m.x - P.x, m.z - P.z) < 110) { m.call = 12; got = 'A mammoth lifts its head and turns this way.'; }
      if (theme.home && !got && Math.hypot(flock.x - P.x, flock.z - P.z) < 260) { flock.a = Math.atan2(P.x - flock.x, P.z - flock.z); flock.low = 9; got = 'The birds wheel round and come over low.'; }
      return got;
    }
    function updateHerds(t, dt) {
      for (const m of mammoths) {
        if (!m.live) { m.retry -= dt; if (m.retry <= 0) placeMammoth(m); continue; }
        if (Math.hypot(m.x - P.x, m.z - P.z) > 270) { placeMammoth(m); continue; }
        const md = Math.hypot(P.x - m.x, P.z - m.z); let mv = 2.2;
        if (m.rider && !ride.on) m.rider = false;
        if (m.rider) { if (ride.steer != null) m.a += angDiff(ride.steer, m.a) * Math.min(1, dt * 1.4); mv = 6; }
        else if (m.call > 0) { m.call -= dt; m.a += angDiff(Math.atan2(P.x - m.x, P.z - m.z), m.a) * Math.min(1, dt * 2); mv = md > 8 ? 4 : 0; }
        else m.a += (rnd() - 0.5) * dt * 0.4;
        const nx = m.x + Math.sin(m.a) * mv * dt, nz = m.z + Math.cos(m.a) * mv * dt;
        if (W.ground(nx, nz) < 0.6) m.a += m.rider ? dt * 2 : Math.PI; else { m.x = nx; m.z = nz; }
        const my = W.ground(m.x, m.z) - 0.1;
        m.g.position.set(m.x, my, m.z); m.g.rotation.y = m.a;
        if (m.rider) { ride.x = m.x; ride.z = m.z; ride.y = my + 3.95; ride.cy = ride.y; ride.yaw = m.a; }
        else if (mountOk(m.x, m.z, 5, my)) { m.rider = true; ride.on = true; ride.kind = 'beast'; ride.steer = null; ride.x = m.x; ride.z = m.z; ride.y = my + 3.95; ride.yaw = m.a; happy = 5; for (const f of party) f.hop = 1; hint('Minni is riding a mammoth. Push the stick to steer. Jump to hop off.', 7); }
        const sw = Math.sin((m.walkPh = (m.walkPh || 0) + dt * mv) + m.x * 0) * 0.35;
        m.legs[0].rotation.x = sw; m.legs[3].rotation.x = sw; m.legs[1].rotation.x = -sw; m.legs[2].rotation.x = -sw;
        m.trunk.rotation.x = Math.sin(t * 0.8 + m.z) * 0.25; m.trunk.rotation.z = Math.sin(t * 0.5 + m.x) * 0.2;
      }
      if (!theme.home) return;
      flock.a += Math.sin(t * 0.13) * dt * 0.25;
      flock.x += Math.sin(flock.a) * 10 * dt; flock.z += Math.cos(flock.a) * 10 * dt;
      if (Math.hypot(flock.x - P.x, flock.z - P.z) > 430) placeFlock(280);
      if (flock.low > 0) { flock.low -= dt; flock.y += (P.y + 13 - flock.y) * Math.min(1, dt * 0.8); } else if (flock.y < P.y + 30) flock.y += dt * 3;
      flock.birds.forEach((b, i) => {
        const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1, back = row * 2.6, lat = side * row * 2.2;
        b.g.position.set(flock.x - Math.sin(flock.a) * back + Math.cos(flock.a) * lat, flock.y + Math.sin(t * 1.3 + i) * 0.6, flock.z - Math.cos(flock.a) * back - Math.sin(flock.a) * lat);
        b.g.rotation.y = flock.a;
        const fl = Math.sin(t * 7 + i) * 0.6; b.wl.rotation.z = fl; b.wr.rotation.z = -fl;
      });
    }

    // ---------- deer, rabbits, fish, whales and the locals of each world ----------
    const ride = { on: false, kind: null, x: 0, y: 0, z: 0, cy: 0, yaw: 0, steer: null, block: 0 };
    // Minni gets onto a back by jumping right beside it.
    const mountOk = (x, z, rad, gy) => mode === 'play' && !ride.on && ride.block <= 0 && !P.onGround && P.air > 0.1 && P.y > gy + 0.7 && !act.kind && Math.hypot(P.x - x, P.z - z) < rad;
    const hourWord = when => (when === 'night' ? 'by night' : when === 'dusk' ? 'in the half-light' : when === 'rain' ? 'in the rain' : habits.rain() > 0.4 ? 'in the rain' : dayNow < 0.3 ? 'by night' : dayNow < 0.8 ? 'in the half-light' : 'by day');
    const life = buildLife({
      scene, W, P, save, flat, dark, ell, makeCritter, ride, partyHop: () => { for (const f of party) f.hop = 1; },
      get cam() { return cam; }, joy: v => { happy = Math.max(happy, v); }, hint: (text, secs) => hint(text, secs),
      onRabbit: () => habits.onRabbit(), onChase: () => habits.onChase(), next: () => habits.next()
    });
    const beasts = buildBeasts({
      scene, W, P, save, ride, mountOk, joy: v => { happy = Math.max(happy, v); }, hint: (text, secs) => hint(text, secs), persist: () => persist(),
      partyHop: () => { for (const f of party) f.hop = 1; }, time: () => save.time, rain: () => habits.rain(), stamp: when => ({ r: W.realm, w: hourWord(when) })
    });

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
      if (e.code === 'KeyB') bark();
      if (e.code === 'KeyP' && mode === 'play') shotAsk = true;
      if (e.code === 'Escape' || e.code === 'KeyJ') { if (mode === 'play') openJournal(); else if (mode === 'journal') closeJournal(); }
    });
    window.addEventListener('keyup', e => { keys[e.code] = false; });
    $('bark').addEventListener('pointerdown', e => { bark(); e.preventDefault(); });
    document.addEventListener('contextmenu', e => e.preventDefault());

    // ---------- screens ----------
    let mode = 'title', trans = null, lastRegion = -1, regionT = 0, bannerT = 0, hintT = 0;
    const hud = $('hud'), bannerEl = $('banner'), regionEl = $('region'), hintEl = $('hint'), fade = $('fade');
    function banner(small, big, secs) {
      bannerEl.querySelector('small').textContent = small; bannerEl.querySelector('strong').textContent = big;
      bannerEl.classList.toggle('long', big.length > 34);
      bannerEl.classList.add('on'); bannerT = secs || 4.5;
    }
    function hint(text, secs) { hintEl.textContent = text; hintEl.classList.add('on'); hintT = secs || 6; }
    function setWisps() { $('wispN').textContent = save.wisps; }
    function titleText() {
      const n = save.found.length;
      $('go').textContent = n || save.dist > 50 ? 'Keep wandering' : 'Wander';
      $('titleNote').textContent = n ? n + (n === 1 ? ' place' : ' places') + ' found so far' : 'Nothing to win. Walk with Minni and see.';
    }
    function startPlay() {
      Sfx.start(); Sfx.setOn(save.sound);
      mode = 'play'; $('title').hidden = true; hud.hidden = false;
      if (!save.hinted) { hintEl.textContent = 'Left thumb walks Minni. Drag the right side to look. Hold Jump in the air to glide. Walk toward the lights, and bark to call friends.'; hintEl.classList.add('on'); hintT = 13; save.hinted = true; }
    }
    $('go').addEventListener('click', startPlay);
    const km = d => (d < 1000 ? Math.round(d) + ' m' : (d / 1000).toFixed(1) + ' km');
    function openJournal() {
      mode = 'journal'; $('journal').hidden = false; snap();
      setTimeout(() => { $('jScroll').scrollTop = 0; }, 0);
      $('stDist').textContent = km(save.dist); $('stPlaces').textContent = save.found.length; $('stWisps').textContent = save.wisps; $('stRealms').textContent = save.realms; $('stFriends').textContent = save.friends.length;
      $('friendsLine').textContent = save.friends.length ? 'Friends: ' + save.friends.slice(0, 40).map(f => f.n + ' the ' + kindWord(f.k)).join(', ') : 'No friends met yet. A pink light means someone is waiting.';
      const sa = save.seenAt || {};
      $('seenLine').textContent = save.seen.length ? 'Creatures seen: ' + save.seen.slice(-60).map(n => (sa[n] ? n + ' (world ' + (sa[n].r + 1) + ', ' + sa[n].w + ')' : n)).join(', ') : '';
      $('soundBtn').textContent = 'Sound: ' + (save.sound ? 'on' : 'off');
      const list = $('found'); list.textContent = '';
      const head = text => { const li = document.createElement('li'); li.className = 'head'; li.textContent = text; list.appendChild(li); };
      const hl = habits.list(), nh = hl.filter(h => h.found).length;
      const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
      const day = d => (d ? new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');
      const goBtn = (text, fn) => { const b = el('button', text, 'mini'); b.type = 'button'; b.addEventListener('click', fn); return b; };
      head('Minni is impossible · ' + nh + ' / ' + hl.length);
      for (const h of hl.filter(h => h.found)) { const li = el('li'); li.appendChild(el('b', h.t)); li.appendChild(el('i', h.fi)); list.appendChild(li); }
      if (nh < hl.length) { const li = document.createElement('li'); li.className = 'todo'; li.textContent = (nh ? 'The rest turn up in their own time, one at a time. ' : 'They turn up in their own time, one at a time. ') + 'Sometimes the next day, sometimes after many days.'; list.appendChild(li); }
      head('Worlds');
      for (let r = 0; r < save.realms; r++) {
        const li = el('li', null, 'rowi'), d = el('div'), wk = themeName(r), wd = typeof WONDERS !== 'undefined' && WONDERS[wk], wid = save.wond[r] ? r + ':' + save.wond[r][0] + ':' + save.wond[r][1] : '';
        d.appendChild(el('b', worldTitle(r)));
        d.appendChild(el('span', 'World ' + (r + 1) + (r === save.realm ? ' · Minni is here' : '') + (wd ? (foundIds.has(wid) ? ' · wonder found' : save.looks.indexOf(r) >= 0 ? ' · its wonder is marked by a pale light' : ' · has a wonder, not yet seen') : '')));
        li.appendChild(d);
        if (r !== save.realm) li.appendChild(goBtn('Walk back', () => goRealm(r)));
        list.appendChild(li);
      }
      const cards = loadCards();
      if (cards.length) {
        head('Postcards');
        const li = el('li', null, 'cards');
        for (const c of cards) { const d = el('div', null, 'card'), im = document.createElement('img'); im.src = c.u; im.alt = 'Photo from ' + worldTitle(c.r); d.appendChild(im); d.appendChild(el('span', worldTitle(c.r) + ' · ' + day(c.d))); d.appendChild(goBtn('Go back there', () => goRealm(c.r, c.x, c.z))); li.appendChild(d); }
        list.appendChild(li);
      }
      head('Places');
      if (!save.found.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = 'Nothing found yet. Walk toward a column of light.'; list.appendChild(li); }
      for (const f of save.found.slice(0, 80)) {
        const li = el('li');
        li.appendChild(el('b', f.n));
        li.appendChild(el('span', (LM_LABEL[f.t] || 'Place') + ' · World ' + (f.r + 1) + (f.d ? ' · found ' + day(f.d) : '') + (f.w && f.w.length ? ' with ' + f.w.join(', ') : '')));
        const st = WONDERS_BY_TYPE[f.t] || placeStory(f); if (st) li.appendChild(el('span', st, 'story'));
        list.appendChild(li);
      }
    }
    function closeJournal() { mode = 'play'; $('journal').hidden = true; }
    $('menuBtn').addEventListener('click', openJournal);
    $('homeBtn').addEventListener('click', () => goRealm(0, null, null, true));
    const WONDERS_BY_TYPE = {}; if (typeof WONDERS !== 'undefined') for (const k in WONDERS) WONDERS_BY_TYPE['w_' + k] = WONDERS[k][1];
    // ---------- photo ----------
    // The picture is taken from the game canvas right after a frame is drawn, so no buttons are in it.
    let shotAsk = false;
    $('shotBtn').addEventListener('click', () => { if (mode === 'play') shotAsk = true; });
    const CARD_KEY = 'outomaa-cards';
    function loadCards() {
      let c = null; try { c = JSON.parse(localStorage.getItem(CARD_KEY) || 'null'); } catch (e) { c = null; }
      const n = nativeGet(CARD_KEY);
      if (Array.isArray(n) && (!Array.isArray(c) || n.length > c.length)) c = n;
      return Array.isArray(c) ? c : [];
    }
    function addCard(src) {
      try {
        const w = 320, h = Math.round(w * src.height / src.width), c = document.createElement('canvas'); c.width = w; c.height = h; const cg = c.getContext('2d'); cg.filter = worldFilter() || 'none'; cg.drawImage(src, 0, 0, w, h);
        const cards = loadCards(); cards.unshift({ u: c.toDataURL('image/jpeg', 0.62), r: W.realm, x: Math.round(P.x), z: Math.round(P.z), d: Date.now() });
        while (cards.length > 24) cards.pop();
        const cs = JSON.stringify(cards); nativePut(CARD_KEY, cs); localStorage.setItem(CARD_KEY, cs);
      } catch (e) { /* no room, or no storage: the photo itself is still saved */ }
    }
    function takePhoto() {
      const c2 = document.createElement('canvas'); c2.width = canvas.width; c2.height = canvas.height;
      const g = c2.getContext('2d'); g.filter = worldFilter() || 'none'; g.drawImage(canvas, 0, 0); g.filter = 'none';
      const u = c2.height / 100;
      g.font = 'italic ' + (4.2 * u).toFixed(1) + 'px Georgia, serif'; g.textBaseline = 'alphabetic';
      g.shadowColor = 'rgba(0, 0, 0, 0.55)'; g.shadowBlur = u; g.fillStyle = 'rgba(255, 255, 255, 0.8)';
      g.fillText('Outomaa', 3 * u, c2.height - 3 * u);
      addCard(c2);
      const fl = $('flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
      const name = 'outomaa-' + new Date().toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-') + '.jpg';
      if (window.AndroidShare && window.AndroidShare.image) {
        const ok = window.AndroidShare.image(c2.toDataURL('image/jpeg', 0.92).split(',')[1], name);
        hint(ok ? 'Photo saved to Pictures, in the Outomaa album.' : 'The photo could not be saved on this phone.', 6);
        return;
      }
      c2.toBlob(blob => {
        if (!blob) return;
        const file = typeof File === 'function' ? new File([blob], name, { type: 'image/jpeg' }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file] }).catch(() => { /* closed without sharing */ });
        } else {
          const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
          hint('Photo saved to your downloads.', 5);
        }
      }, 'image/jpeg', 0.92);
    }
    $('closeBtn').addEventListener('click', closeJournal);
    $('soundBtn').addEventListener('click', () => { save.sound = !save.sound; Sfx.setOn(save.sound); $('soundBtn').textContent = 'Sound: ' + (save.sound ? 'on' : 'off'); persist(); });
    // ---------- a copy of the game ----------
    // Everything lives on this one phone. A copy is a small file the player keeps: on a new phone it is opened here
    // and the walk goes on. Postcards travel with it.
    let copyIn = null;
    function copyText(withCards) {
      snap(true);
      let cards = null; if (withCards) try { cards = loadCards(); } catch (e) { cards = null; }
      return JSON.stringify({ app: 'outomaa', v: 1, at: Date.now(), save, cards });
    }
    function copySays(t) { $('copyNote').textContent = t; }
    function copyLine(sv) { const n = (c, w) => c + ' ' + w + (c === 1 ? '' : 's'); return km(sv.dist || 0) + ' walked, ' + n((sv.found || []).length, 'place') + ', ' + n((sv.friends || []).length, 'friend') + ', ' + n(sv.realms || 1, 'world'); }
    function copyButtons() { const ask = !!copyIn; $('copySave').hidden = ask; $('copyOpen').hidden = ask; $('copyText').hidden = ask; $('copyUse').hidden = !ask; $('copyClose').textContent = ask ? 'Keep what is here' : 'Back'; }
    function openCopy() { copyIn = null; $('copyText').value = ''; copySays('On this phone now: ' + copyLine(save) + '.'); copyButtons(); $('copy').hidden = false; }
    function closeCopy() { if (copyIn) { copyIn = null; copySays('Nothing was changed.'); copyButtons(); return; } $('copy').hidden = true; }
    function saveCopy() {
      const d = new Date(), name = 'Outomaa-' + d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + '.json';
      try {
        const A = window.AndroidShare;
        if (A && A.file) {
          if (A.file(copyText(true), name)) copySays('Saved in this phone\'s Downloads as ' + name + '. Send it to yourself too, so it is somewhere else than on this phone.');
          else if (A.text && A.text(copyText(false))) copySays('This phone cannot save the file, so the copy goes out as text. Send it to yourself. Photos are not in it.');
          else copySays('This phone would not let the copy out. Nothing was changed.');
          return;
        }
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([copyText(true)], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
        copySays('Saved as ' + name + ' where this browser puts its downloads. Keep it somewhere safe.');
      } catch (e) { copySays('The copy could not be saved: ' + e.message); }
    }
    function readCopy(text) {
      let c = null; try { c = JSON.parse(String(text).trim()); } catch (e) { c = null; }
      if (!c || c.app !== 'outomaa' || !c.save || typeof c.save !== 'object' || c.save.seed == null || !Array.isArray(c.save.found)) { copySays('That is not a copy of this game, or part of it is missing. Nothing was changed.'); return; }
      copyIn = c;
      copySays('The copy' + (c.at ? ' from ' + new Date(c.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '') + ': ' + copyLine(c.save) + '. On this phone now: ' + copyLine(save) + '. Using the copy replaces what is on this phone.');
      copyButtons();
    }
    function useCopy() {
      if (!copyIn) return;
      try {
        const sv = Object.assign(fresh(), copyIn.save); sv.ts = Date.now();
        const str = JSON.stringify(sv); wiped = true;   // the game now running must not write over it on its way out
        localStorage.setItem(SAVE_KEY, str); nativePut(SAVE_KEY, str);
        if (Array.isArray(copyIn.cards)) { const cs = JSON.stringify(copyIn.cards.slice(0, 24)); try { localStorage.setItem(CARD_KEY, cs); } catch (e) { /* no room for the photos */ } nativePut(CARD_KEY, cs); }
        location.reload();
      } catch (e) { wiped = false; copyIn = null; copyButtons(); copySays('The copy could not be used: ' + e.message + '. Nothing was changed.'); }
    }
    $('copyBtn').addEventListener('click', openCopy);
    $('titleCopy').addEventListener('click', openCopy);
    $('copyClose').addEventListener('click', closeCopy);
    $('copySave').addEventListener('click', saveCopy);
    $('copyUse').addEventListener('click', useCopy);
    $('copyOpen').addEventListener('click', () => { const t = $('copyText').value.trim(); if (t) readCopy(t); else { $('copyFile').value = ''; $('copyFile').click(); } });
    $('copyText').addEventListener('input', () => { $('copyOpen').textContent = $('copyText').value.trim() ? 'Use the pasted text' : 'Open a copy'; });
    $('copyFile').addEventListener('change', () => { const f = $('copyFile').files && $('copyFile').files[0]; if (!f) return; const r = new FileReader(); r.onload = () => readCopy(r.result); r.onerror = () => copySays('The file could not be read. Nothing was changed.'); r.readAsText(f); });
    window.onAndroidBack = () => { if (!$('copy').hidden) { closeCopy(); return true; } if (more && more.on()) { more.stop(); return true; } if (mode === 'journal') { closeJournal(); return true; } if (mode === 'play') { openJournal(); return true; } return false; };
    function snap(now) { save.x = P.x; save.z = P.z; save.yaw = P.yaw; persist(now === true); }
    window.pauseGame = () => { snap(true); Sfx.pause(); };
    document.addEventListener('visibilitychange', () => { if (document.hidden) { snap(true); Sfx.pause(); } else Sfx.resume(); });
    window.addEventListener('pagehide', () => snap(true));

    // ---------- moving between realms ----------
    function enterRealm(r, back) {
      const from = W.realm, was = save.at[r];
      save.at[from] = { x: Math.round(P.x), z: Math.round(P.z), t: Date.now(), tm: save.time };
      ride.on = false;
      assignTheme(r); theme = themeFor(r);
      W.setRealm(r, theme); save.realm = r; save.realms = Math.max(save.realms, r + 1);
      if (back) {
        if (back.x != null) { P.x = back.x; P.z = back.z; }
        else if (back.home) { buildHome(); P.x = save.home.x + Math.sin(save.home.yaw) * 4; P.z = save.home.z + Math.cos(save.home.yaw) * 4; }
        else if (was) { P.x = was.x; P.z = was.z; }
        P.vx = 0; P.vz = 0; swC.set = false;
      }
      setWonder(r, P.x, P.z); lookDone = save.looks.indexOf(r) >= 0; gateHold = true;
      // a shot from the cannon comes down by the other cannon, where the cushions are
      if (theme.arrive && W.wonder) { W.showWonder = true; if (back && back.rocket || !was) { P.x = W.wonder.x - 9; P.z = W.wonder.z + 10; } }
      W.update(P.x, P.z, 999); W.updateLandmarks(P.x, P.z, 0, 1);
      P.y = Math.max(W.ground(P.x, P.z), -0.95); P.vy = 0; P.onGround = true;
      if (back && back.rocket) { P.y += 26; P.onGround = false; skyDrop = true; }   // and she comes down out of the sky
      cam.pos.set(P.x - Math.sin(cam.yaw) * 8, P.y + 5, P.z - Math.cos(cam.yaw) * 8);
      applyRealmStyle(); clearFriends(); habits.clear(); endAct(); resetCreatures(); lastRegion = -1; buildHome();
      if (back && was && r !== from && Date.now() - was.t > 90000) comeBack(r, was);
      const g = W.grav < 0.7 ? 'The air is light here.' : W.grav > 1 ? 'The ground pulls harder here.' : 'A new land.';
      banner('World ' + (r + 1), theme.title || (life.localName() ? 'Home of the ' + life.localName() : g), 6);
      if (!back && (theme.title ? W.grav !== 1 : true)) hint(g, 6);
      noteT = theme.note ? 16 : 0;
      persist();
    }
    let noteT = 0;
    // The moon is no stop on the road of gates: a gate leads past it, and only the cannon goes there.
    function nextRealm(r) { let n = r + 1; while (save.themes[n] === 'moon') n++; return n; }
    function moonRealm() {
      for (const k in save.themes) if (save.themes[k] === 'moon') return +k;
      const r = save.realms; save.themes[r] = 'moon'; save.realms = r + 1; return r;
    }
    function rocketTo(to) {
      if (trans) return;
      if (to === 'moon') { save.moonFrom = { r: W.realm, x: Math.round(P.x), z: Math.round(P.z) }; goRealm(moonRealm(), null, null, false, true); return; }
      const m = save.moonFrom;
      if (m && m.r >= 0 && m.r < save.realms && save.themes[m.r] !== 'moon') goRealm(m.r, m.x, m.z, false, true); else goRealm(0, null, null, true);
    }
    function travel() { if (trans) return; trans = { t: 0, done: false }; Sfx.gate(); fade.classList.add('on'); }
    function goRealm(r, x, z, home, rocket) { if (trans || !(r >= 0 && r < save.realms)) return; if (mode === 'journal') closeJournal(); trans = { t: 0, done: false, to: r, x, z, home, rocket }; Sfx.gate(); fade.classList.add('on'); }
    // A world Minni returns to is not quite as she left it: the hour has turned, lights have gathered
    // where she last stood, and somebody has come to see who it is.
    function comeBack(r, was) {
      save.ret = (save.ret || 0) + 1; save.time = ((was.tm || 0) + 0.45 + rnd() * 0.1) % 1;
      let made = 0;
      for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + 0.4, x = P.x + Math.sin(a) * 7, z = P.z + Math.cos(a) * 7; if (W.ground(x, z) > 0.3 && W.addWisp(x, z, 'ret:' + r + ':' + save.ret + ':' + i)) made++; }
      const who = beasts.greet();
      setTimeout(() => { if (mode === 'play') hint('Minni has been here before. ' + (made ? 'While she was away, lights gathered where she last stood' : 'The hour is different now') + (who ? ', and ' + who + ' have come to see who it is.' : '.'), 11); }, 7500);
    }

    // ---------- start position ----------
    if (save.x == null) { const s = W.spawn(); P.x = s.x; P.z = s.z; P.yaw = s.yaw; } else { P.x = save.x; P.z = save.z; }
    setWonder(save.realm, P.x, P.z);
    W.update(P.x, P.z, 999); W.updateLandmarks(P.x, P.z, 0, 1);
    P.y = Math.max(W.ground(P.x, P.z), W.solidFloor(P.x, P.z, 1e6), -0.95);
    applyRealmStyle(); resetCreatures(); setWisps(); titleText(); buildHome();
    if (save.realm === 0) {
      const sp = W.spawn();
      for (let i = 0; i < 10 && !firstFriend; i++) {
        const a = sp.yaw + 2.2 + i * 0.63, x = sp.x + Math.sin(a) * 75, z = sp.z + Math.cos(a) * 75;
        if (W.ground(x, z) > 1) firstFriend = { id: '0:f:first', x, z, kind: 'cat', name: 'Nuppu', seed: 7, col: 0x8c8c98 };
      }
    }
    if (!save.partyV) {
      save.partyV = 1;
      const have = new Set((save.party || []).map(pm => pm.id)), back = [], room = PARTY_MAX - have.size;
      for (const fr of save.friends) {
        if (back.length >= room) break;
        if (have.has(fr.id) || !fr.k || fr.k === 'dog') continue;
        have.add(fr.id);
        let h = 7; for (let i = 0; i < fr.id.length; i++) h = (Math.imul(h, 31) + fr.id.charCodeAt(i)) | 0;
        back.push(fr.id === '0:f:first' ? { id: fr.id, n: fr.n, k: fr.k, s: 7, c: 0x8c8c98 } : { id: fr.id, n: fr.n, k: fr.k, s: h });
      }
      save.party = back.reverse().concat(save.party || []);
    }
    (save.party || []).forEach((pm, i) => {
      const info = { id: pm.id, name: pm.n, kind: pm.k, seed: pm.s, col: pm.c, x: P.x, z: P.z };
      const f = { info, c: makeCritter(pm.k, pm.s, pm.c), x: P.x - 2 - (i % 5) * 1.5, z: P.z - 2 - Math.floor(i / 5) * 2, y: -1e9, state: 'follow', heart: null, ph: i * 1.7, face: P.yaw, call: 0, walk: 0, hop: 0, mood: null, moodT: 0, moodCd: 15 + rnd() * 60 };
      scene.add(f.c.g); party.push(f);
    });
    const cam = { yaw: P.yaw, pitch: 0.3, pos: new THREE.Vector3(P.x, P.y + 6, P.z - 10) };
    const want = new THREE.Vector3(), lookAt = new THREE.Vector3();

    const habits = buildHabits({
      scene, W, P, save, flat, dark, ell, cam, party, mammoths, makeCritter, poseCritter, banner, hint, persist, autoBark, life,
      act: setAct, acting: () => !!act.kind, resting: () => act.kind === 'lie' || act.kind === 'sit', faceTo: p => { act.face = p; }, bannerBusy: () => bannerT > 0, day: () => dayNow,
      mouth: () => ({ x: P.x + Math.sin(P.yaw) * 1.25, y: P.y + act.liftNow + 1.45, z: P.z + Math.cos(P.yaw) * 1.25 }),
      shove(ux, uz, v) { P.vx = ux * v; P.vz = uz * v; if (P.onGround) { P.vy = 5.5; P.onGround = false; P.air = 0; } },
      boost: secs => { boostT = secs; }, partyHop: () => { for (const f of party) f.hop = 1; }
    });
    if (save.realm === 0) {
      const sp = W.spawn();
      for (let i = 0; i < 10; i++) {
        const a = sp.yaw - 0.9 - i * 0.6, x = sp.x + Math.sin(a) * 85, z = sp.z + Math.cos(a) * 85;
        if (W.ground(x, z) > 1.3) { habits.setFirst(x, z); break; }
      }
    }

    function discover(o) {
      W.markFound(o); W.foundType.set(o.info.id, o.info.type);
      const rec = { id: o.info.id, n: o.info.name, t: o.info.type, r: W.realm, d: Date.now(), w: party.slice(-3).map(f => f.info.name).reverse() };
      save.found.unshift(rec);
      if (save.found.length > 1500) save.found.length = 1500;
      for (const f of party) f.hop = 1;
      W.rethink(P.x, P.z);
      if (o.info.wonder) { banner('A wonder', o.info.name, 8); Sfx.finale(); happy = 6; setTimeout(() => hint(W.wonder ? W.wonder.say : '', 13), 8500); }
      else { const tale = typeof NAME_FIX !== 'undefined' && NAME_FIX[o.info.type]; banner(tale ? LM_LABEL[o.info.type] : 'You found', o.info.name, tale ? 6 : 5); Sfx.discover(); happy = 3; const st = placeStory(rec); if (st) setTimeout(() => { if (mode === 'play') hint(st, Math.max(10, Math.min(26, st.length / 13))); }, tale ? 6400 : 5600); }
      persist();
    }

    function updatePlayer(dt, t) {
      const kx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
      const ky = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
      let mx = clamp(inp.mx + kx, -1, 1), my = clamp(inp.my + ky, -1, 1);
      if (more && more.on()) { mx = 0; my = 0; inp.jumpEdge = false; }   // Minni stays put while a place shows what it has
      if (act.kind) {
        act.t += dt;
        if (act.t < act.hold) { mx = 0; my = 0; inp.jumpEdge = false; }
        else if (Math.hypot(mx, my) > 0.3 || inp.jumpEdge) endAct();
        if (act.kind && act.t > act.dur) { if (act.next) setAct(act.next, { dur: act.nextDur, hold: Math.max(0, act.hold - act.t), lift: act.lift, yaw: act.yaw, face: act.face }); else endAct(); }
      }
      boostT -= dt; ride.block -= dt;
      const mag = Math.min(1, Math.hypot(mx, my));
      const jumpHeld = inp.jump || keys.Space;
      cam.yaw -= inp.lookX * 0.0052 + mx * 0.9 * dt; cam.pitch = clamp(cam.pitch + inp.lookY * 0.004, -1.2, 1.15);
      inp.lookX = 0; inp.lookY = 0;
      const fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw), rx = -fz, rz = fx;
      const dx = fx * my + rx * mx, dz = fz * my + rz * mx;
      const speed = (P.swim ? (theme.sea ? 9 : 7) : (P.glide > 0.5 ? 17 : 12.5)) * (boostT > 0 ? 1.5 : 1);
      const acc = Math.min(1, dt * (P.onGround ? 9 : 3));
      P.vx += (dx * speed - P.vx) * acc; P.vz += (dz * speed - P.vz) * acc;
      if (mag > 0.1) P.yaw += angDiff(Math.atan2(dx, dz), P.yaw) * Math.min(1, dt * 10);
      const ox = P.x, oz = P.z;
      P.x += P.vx * dt; P.z += P.vz * dt;
      if (ride.on) { P.x = ride.x; P.z = ride.z; P.vx = 0; P.vz = 0; ride.steer = mag > 0.3 ? Math.atan2(dx, dz) : null; if (mag < 0.1) P.yaw += angDiff(ride.yaw, P.yaw) * Math.min(1, dt * 3); if (act.kind) endAct(); }
      if (act.kind) {
        if (act.to) { const k = Math.min(1, dt * act.rate); P.x += (act.to.x - P.x) * k; P.z += (act.to.z - P.z) * k; }
        const fy = act.yaw != null ? act.yaw : act.face ? Math.atan2(act.face.x - P.x, act.face.z - P.z) : null;
        if (fy != null) P.yaw += angDiff(fy, P.yaw) * Math.min(1, dt * 6);
      }
      if (W.collide(P, 0.5)) habits.onBump(Math.hypot(P.vx, P.vz));
      // What Minni finds can be climbed: a low edge is stepped onto, a tall one stops her.
      const stepUp = P.y < W.ground(ox, oz) + 0.25 ? 3.1 : 1.5;
      if (!ride.on && W.blocked(P.x, P.z, P.y, stepUp) && !W.blocked(ox, oz, P.y, stepUp)) {
        if (!W.blocked(P.x, oz, P.y, stepUp)) P.z = oz; else if (!W.blocked(ox, P.z, P.y, stepUp)) P.x = ox; else { P.x = ox; P.z = oz; }
      }
      const moved = ride.on ? 0 : Math.hypot(P.x - ox, P.z - oz); save.dist += moved;
      const g = W.ground(P.x, P.z), sf = ride.on ? -1e9 : W.solidFloor(P.x, P.z, P.y, stepUp), floor = ride.on ? ride.y : Math.max(g, -0.95, sf);
      P.swim = g < -0.95 && sf < -0.9 && !ride.on;
      if (!ride.on && sf > g && W.sfSteep && P.onGround) { P.x += W.sfX * 6 * dt; P.z += W.sfZ * 6 * dt; }   // too round to stand on
      const high = P.y - Math.max(g, 0);
      Sfx.scene(P.swim || (ride.on && ride.kind === 'whale') ? 1 : clamp((3 - g) / 4, 0, 0.8), clamp(P.y / 40 + high / 16, 0, 1));
      if (skyDrop && P.onGround) skyDrop = false;   // coming down from a cannon shot is not a lookout
      if (!lookDone && !skyDrop && !(more && more.on()) && ((P.onGround && high > 11) || high > 17)) { lookT += dt; if (lookT > 0.9) lookout(); } else lookT = 0;
      const grav = 26 * W.grav, jumpV = (10.5 + Math.min(5, save.wisps * 0.04)) * Math.sqrt(Math.max(W.grav, 0.6));
      if (inp.jumpEdge && P.onGround) { P.vy = jumpV; P.onGround = false; P.air = 0; Sfx.jump(); if (ride.on) { ride.on = false; ride.block = 2.5; P.vx = Math.sin(P.yaw) * 6; P.vz = Math.cos(P.yaw) * 6; } }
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
      // Minni's body
      act.liftNow += ((act.kind ? act.lift : 0) - act.liftNow) * Math.min(1, dt * 4);
      who.position.set(P.x, P.y + act.liftNow, P.z); who.rotation.y = P.yaw; who.rotation.x = P.glide * 0.2;
      const run = Math.min(1, Math.hypot(P.vx, P.vz) / 7), ph = P.walk * 3.2, gl = P.glide;
      const sw = P.onGround ? Math.sin(ph) * run : Math.sin(t * 9) * 0.5 * (1 - gl);
      legs[0].rotation.x = sw * 0.9 - gl * 1.2; legs[3].rotation.x = sw * 0.9 + gl * 1.2;
      legs[1].rotation.x = -sw * 0.9 - gl * 1.2; legs[2].rotation.x = -sw * 0.9 + gl * 1.2;
      body.position.y = P.onGround ? Math.abs(Math.sin(ph)) * 0.06 * run : 0;
      happy = Math.max(0, happy - dt); barkT = Math.max(0, barkT - dt);
      tail.rotation.z = Math.sin(t * (happy > 0 ? 16 : 8)) * (0.3 + Math.min(1, happy) * 0.5);
      tail.rotation.x = -0.9 + gl * 0.9;
      earL.rotation.z = 0.45 + gl * 1.0 + Math.abs(sw) * 0.2; earR.rotation.z = -earL.rotation.z;
      headG.rotation.x = -barkT * 1.6 + Math.sin(t * 0.7) * 0.04; headG.rotation.z = run < 0.1 ? Math.sin(t * 0.4) * 0.12 : 0;
      lampGlow.scale.setScalar(0.6 + Math.sin(t * 5) * 0.05 + Math.min(0.3, save.wisps * 0.004)); lampGlow.material.opacity = 0.5 + 0.3 * dayNow;
      body.rotation.set(0, 0, 0); headG.rotation.y = 0;
      if (P.swim && P.onGround && !act.kind) {   // dog paddle: nose up, legs busy, bobbing
        const pd = Math.sin(t * 11) * 0.75;
        legs[0].rotation.x = 0.5 + pd; legs[1].rotation.x = 0.5 - pd; legs[2].rotation.x = -0.3 - pd * 0.6; legs[3].rotation.x = -0.3 + pd * 0.6;
        body.rotation.x = -0.16; body.position.y = Math.sin(t * 3.2) * 0.05 - 0.02; headG.rotation.x = -0.28; tail.rotation.x = -1.5;
      }
      if (act.kind) {
        const e = Math.min(1, act.t * 3.5), k = act.kind;
        const L = (f, b) => { legs[0].rotation.x = legs[1].rotation.x = f; legs[2].rotation.x = legs[3].rotation.x = b; };
        if (k === 'sit' || k === 'stare' || k === 'howl') {
          body.rotation.x = -0.5 * e; body.position.y = -0.1 * e; L(0.5 * e, -0.7 * e); tail.rotation.x = -1.5;
          headG.rotation.x = k === 'howl' ? (-0.75 + Math.sin(t * 5) * 0.06) * e : 0.42 * e;
          if (k === 'stare') headG.rotation.z = Math.sin(act.t * 0.7) * 0.28 * e;
        } else if (k === 'eat') { body.rotation.x = 0.14 * e; headG.rotation.x = (0.95 + Math.sin(t * 15) * 0.12) * e; happy = Math.max(happy, 0.5); }
        else if (k === 'sniff') { headG.rotation.x = (0.3 + Math.sin(t * 10) * 0.07) * e; }
        else if (k === 'lick') { headG.rotation.x = 0.8 * e; headG.rotation.y = Math.sin(t * 9) * 0.3 * e; }
        else if (k === 'lie') { body.position.y = -0.34 * e; L(-1.35 * e, 1.35 * e); headG.rotation.x = 0.3 * e; tail.rotation.x = -1.5; }
        else if (k === 'roll') { body.rotation.z = Math.PI * e; body.position.y = 1.12 * e; for (let i = 0; i < 4; i++) legs[i].rotation.x = Math.sin(t * 5 + i * 1.7) * 0.5; headG.rotation.x = -0.3 * e; }
        else if (k === 'excited') { body.position.y = Math.abs(Math.sin(t * 11)) * 0.4; body.rotation.y = Math.sin(t * 13) * 0.35; happy = Math.max(happy, 0.5); }
        else if (k === 'scared') { body.position.y = -0.12 * e; L(Math.sin(t * 40) * 0.08, 0.25 * e); headG.rotation.x = 0.3 * e; tail.rotation.x = -2.5; earL.rotation.z = 1.25; earR.rotation.z = -1.25; }
        else if (k === 'shake') { headG.rotation.y = Math.sin(t * 26) * 0.7; headG.rotation.x = 0.3; happy = Math.max(happy, 0.5); }
        else if (k === 'squat') { body.rotation.x = -0.32 * e; body.position.y = -0.16 * e; L(0.32 * e, -0.7 * e); tail.rotation.x = -0.15; headG.rotation.x = 0.35 * e; }
        else if (k === 'circle') { body.rotation.y = act.t * 4.6; headG.rotation.x = 0.5 * e; const w = Math.sin(t * 12) * 0.6; legs[0].rotation.x = legs[3].rotation.x = w; legs[1].rotation.x = legs[2].rotation.x = -w; }
        else if (k === 'look') { headG.rotation.z = Math.sin(act.t * 1.3) * 0.32 * e; }
      }

      // lights to gather
      W.forWisps(P.x, P.z, w => {
        w.s.position.y = w.y + Math.sin(t * 2 + w.ph) * 0.3;
        // a light waiting to be found is small when the eye is right beside it, so it never fills the picture
        w.s.scale.setScalar(1.7 * clamp((Math.hypot(w.x - camera.position.x, w.y - camera.position.y, w.z - camera.position.z) - 2.5) / 7, 0.22, 1));
        const d2 = (w.x - P.x) * (w.x - P.x) + (w.z - P.z) * (w.z - P.z), dy = w.y - P.y;
        if (d2 < 7.5 && dy > -2 && dy < 5) {
          save.wisps++; gotIds.add(w.id); save.got.push(w.id); if (save.got.length > 3000) save.got.splice(0, 500);
          Sfx.wisp(save.wisps); setWisps();
          return true;
        }
        return false;
      });
      const nTrail = Math.min(5, save.wisps ? 1 + Math.floor(save.wisps / 6) : 0);
      const viewA = Math.atan2(P.x - cam.pos.x, P.z - cam.pos.z);
      if (!lightASet) { lightASet = true; lightA = viewA; } else lightA += angDiff(viewA, lightA) * (1 - Math.exp(-dt * 2.2));
      // 1.9.2: Jarno still found the lights in the way by day. They now stay low, at the height of Minni's legs,
      // and by day they hardly show: the sun does the work. In the dark they come up.
      const glowK = 0.14 + 0.86 * (1 - dayNow);
      for (let i = 0; i < 10; i++) {
        const s = trail[i]; s.visible = i < nTrail; if (!s.visible) { s.userData.set = false; continue; }
        // each has a place of its own in a slow ring round her, some to the side, some behind, none on her back
        const a = lightA + (((i * 0.618) % 1) - 0.5) * 2.5 + Math.sin(t * 0.13 + i * 1.9) * 0.22, rr = 5 + (i % 4) * 1.6 + Math.sin(t * 0.31 + i * 1.7) * 0.6;
        const tx = P.x + Math.sin(a) * rr, tz = P.z + Math.cos(a) * rr, ty = P.y + 0.45 + (i % 3) * 0.3 + Math.sin(t * 1.1 + i * 2.1) * 0.15;
        if (!s.userData.set || Math.hypot(tx - s.position.x, tz - s.position.z) > 70) { s.userData.set = true; s.position.set(tx, ty, tz); }
        const k = 1 - Math.exp(-dt * (1.7 - i * 0.07));
        s.position.x += (tx - s.position.x) * k; s.position.y += (ty - s.position.y) * k; s.position.z += (tz - s.position.z) * k;
        s.material.opacity = 0.8 * glowK * lightClear(s.position.x, s.position.y, s.position.z);
      }

      const nSwarm = Math.max(0, Math.min(40, Math.floor((save.wisps - 27) / 3))), tick = Math.floor(t * 30);
      if (!swC.set) { swC.set = true; swC.x = P.x; swC.y = P.y; swC.z = P.z; }
      const sk = 1 - Math.exp(-dt * 1.4); swC.x += (P.x - swC.x) * sk; swC.y += (P.y - swC.y) * sk; swC.z += (P.z - swC.z) * sk;
      if (Math.hypot(P.x - swC.x, P.z - swC.z) > 60) { swC.x = P.x; swC.y = P.y; swC.z = P.z; }
      for (let i = 0; i < nSwarm; i++) {
        const a = lightA + (((i * 0.618) % 1) - 0.5) * 2.7 + Math.sin(t * (0.07 + (i % 5) * 0.02) + i) * 0.3, rr = 9 + ((i * 0.377) % 1) * 15;
        const x = swC.x + Math.sin(a) * rr, z = swC.z + Math.cos(a) * rr;
        if (!swG[i] || (i + tick) % 10 === 0) swG[i] = W.ground(x, z);   // they keep to the ground, like something in the grass
        const y = Math.max(swG[i], swC.y - 1.5) + 0.35 + ((i * 0.713) % 1) * 1.5 + Math.sin(t * 0.9 + i) * 0.2;
        swPos[i * 3] = x; swPos[i * 3 + 1] = y; swPos[i * 3 + 2] = z;
        const c = glowK * lightClear(x, y, z) * (0.75 + 0.25 * Math.sin(t * 1.7 + i * 1.3));
        swCol[i * 3] = c; swCol[i * 3 + 1] = c * 0.94; swCol[i * 3 + 2] = c * 0.69;
      }
      swGeo.setDrawRange(0, nSwarm); swGeo.attributes.position.needsUpdate = true; swGeo.attributes.color.needsUpdate = true;

      // big things
      let byGate = false;
      for (const o of W.active.values()) {
        const d = Math.hypot(o.info.x - P.x, o.info.z - P.z);
        if (!o.found && d < (o.info.wonder ? 26 : 30)) discover(o);
        else if (!o.found && !o.sung && d < 110 && o.info.type !== 'gate') { o.sung = true; Sfx.motif(); }
        if (o.info.type === 'gate' && d < 7) byGate = true;
        if (o.info.type === 'gate' && d < 3.4 && !trans && !gateHold && P.y < o.y + 12) travel();
        if (o.lift && d < o.lift && P.y < o.y + 4 && P.liftCd <= 0) { P.vy = 31 * Math.sqrt(Math.max(W.grav, 0.5)); P.onGround = false; P.air = 0.3; P.liftCd = 1.5; Sfx.boost(); }
        if (o.hum && d < 22) Sfx.hum(1 - d / 22);
      }
      if (!byGate) gateHold = false;
      wonderBeam.visible = !!(W.wonder && W.showWonder && !foundIds.has(W.wonder.id));
      if (wonderBeam.visible) { wonderBeam.position.set(W.wonder.x, 440, W.wonder.z); wonderBeam.material.opacity = 0.24 + 0.08 * Math.sin(t * 1.1); }
      // home
      if (homeG && save.home) {
        const hd = Math.hypot(save.home.x - P.x, save.home.z - P.z); atHome = hd < 9;
        if (hd < 5 && !save.homeSeen) { save.homeSeen = true; banner('Home', 'Minni\'s own place', 6); setTimeout(() => hint('Every world Minni has seen leaves a keepsake here. Friends rest here, and the journal always knows the way home.', 11), 6500); persist(); }
      } else atHome = false;
    }
    function lookout() {
      lookDone = true; lookT = 0; if (save.looks.indexOf(W.realm) < 0) save.looks.push(W.realm);
      W.showWonder = true; banner('A lookout', 'Minni can see far from here', 5); Sfx.habit(); happy = 3; for (const f of party) f.hop = 1;
      if (W.wonder && !foundIds.has(W.wonder.id)) setTimeout(() => hint('Far away, a tall pale light has appeared. It marks the one wonder of this world.', 11), 5500);
      persist();
    }
    // Minni's own place, where the first world began. Every world she has seen leaves one small light here.
    function buildHome() {
      if (homeG) { scene.remove(homeG); homeG = null; }
      if (W.realm !== 0) return;
      if (!save.home) {
        const sp = W.spawn(); let x = sp.x, z = sp.z;
        for (let k = 0; k < 8; k++) { const a = sp.yaw + 1.7 + k * 0.7, tx = sp.x + Math.sin(a) * 10, tz = sp.z + Math.cos(a) * 10; if (W.ground(tx, tz) > 1.2) { x = tx; z = tz; break; } }
        save.home = { x, z, yaw: Math.atan2(sp.x - x, sp.z - z) };
      }
      const h = save.home, g = new THREE.Group(), wood = flat(0xb8845a), wood2 = flat(0x8a5c3a), red = flat(0xc8443a);
      const box = (w, hh, d, m, x, y, z, rz) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), m); o.position.set(x, y, z); if (rz) o.rotation.z = rz; g.add(o); return o; };
      box(2.3, 1.5, 2.7, wood, 0, 0.75, 0); box(1.9, 0.14, 3.1, red, -0.68, 1.95, 0, 0.72); box(1.9, 0.14, 3.1, red, 0.68, 1.95, 0, -0.72);
      box(2.3, 0.7, 0.1, wood2, 0, 1.75, 1.3).scale.x = 0.6; box(0.95, 1.05, 0.08, dark(0x1c120c), 0, 0.55, 1.36);
      box(0.9, 0.2, 0.06, flat(0xf7f0e6), 0, 1.36, 1.38);
      box(2.0, 0.05, 1.5, red, 0, 0.03, 2.5); { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.16, 10), flat(0x6aa8d8)); o.position.set(1.5, 0.08, 2.2); g.add(o); }
      for (let r = 1; r < save.realms; r++) {   // keepsakes, in an arc behind the house
        const a = Math.PI + (((r - 1) % 13) - 6) * 0.2, rad = 4.2 + Math.floor((r - 1) / 13) * 1.3, c = new THREE.Color().setHSL((0.08 + r * 0.137) % 1, 0.75, 0.66);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.8, 5), wood2); post.position.set(Math.sin(a) * rad, 0.4, Math.cos(a) * rad); g.add(post);
        const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), new THREE.MeshBasicMaterial({ color: c })); gem.position.set(Math.sin(a) * rad, 0.98, Math.cos(a) * rad); g.add(gem);
      }
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xffd9a0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.5 })); glow.scale.setScalar(5); glow.position.set(0, 1.1, 1.5); g.add(glow);
      g.position.set(h.x, W.ground(h.x, h.z), h.z); g.rotation.y = h.yaw; scene.add(g); homeG = g;
    }

    function updateCamera(dt) {
      // Above the horizon the camera circles Minni. Dragging further down keeps it low behind her
      // and tilts the view up instead, so the sky can be looked at.
      if (more && more.camera(dt, T)) { skyBox.position.copy(camera.position); return; }
      const zk = more ? 0.35 + 0.65 * more.size() : 1;   // closer to a small Minni, farther from a large one
      // Carried through the air, the eye moves back and up until it is outside the reach of the wings,
      // so a wing never beats across the picture.
      const flying = ride.on && ride.kind === 'steed' && ride.span > 0;
      if (flying) rideSpan = ride.span;
      rideK += ((flying ? 1 : 0) - rideK) * (1 - Math.exp(-dt * 1.4));
      const D = 8.5 * zk + rideK * Math.max(0, rideSpan * 1.35 + 3.5 - 8.5), orbit = Math.max(cam.pitch, -0.12), up = Math.max(0, -0.12 - cam.pitch), cp = Math.cos(orbit);
      want.set(P.x - Math.sin(cam.yaw) * cp * D, P.y + 1.8 * zk + rideK * rideSpan * 0.22 + Math.sin(orbit) * D, P.z - Math.cos(cam.yaw) * cp * D);
      const floor = Math.max(W.ground(want.x, want.z), 0) + 0.9;
      if (want.y < floor) want.y = floor;
      cam.pos.lerp(want, 1 - Math.exp(-dt * 10));
      lookAt.set(P.x, P.y + 1.7 * zk + Math.tan(up) * Math.hypot(P.x - cam.pos.x, P.z - cam.pos.z), P.z);
      camera.position.copy(cam.pos); camera.lookAt(lookAt);
      skyBox.position.copy(cam.pos);
      // specks wrap around the camera
      const a = spPos;
      for (let i = 0; i < SP * 3; i += 3) {
        a[i + 1] += dt * speckV; a[i] += Math.sin(a[i + 1] * 0.7 + i) * dt * (speckV < -0.5 ? 0.9 : 0.3);
        let d = a[i] - cam.pos.x; if (d > 35) a[i] -= 70; else if (d < -35) a[i] += 70;
        d = a[i + 2] - cam.pos.z; if (d > 35) a[i + 2] -= 70; else if (d < -35) a[i + 2] += 70;
        d = a[i + 1] - cam.pos.y; if (d > 22) a[i + 1] -= 30; else if (d < -8) a[i + 1] += 30;
        // a speck close to the eye is a blur across the picture: it fades out before it gets there
        spCol[(i / 3) * 4 + 3] = clamp((Math.hypot(a[i] - camera.position.x, a[i + 1] - camera.position.y, a[i + 2] - camera.position.z) - 10) / 12, 0, 1);
      }
      // 1.9.2: glowing specks belong to the dark. By day they are only a hint, so the view stays clear.
      specks.material.opacity = speckO * (speckLight ? 0.16 + 0.84 * (1 - dayNow) : 0.75);
      spGeo.attributes.position.needsUpdate = true; spGeo.attributes.color.needsUpdate = true;
    }

    // ---------- places with something more ----------
    more = makeMore({ scene, camera, W, P, who, hint, Sfx, save, mode: () => mode, baseFov: () => (window.innerWidth < window.innerHeight ? 78 : 62), filter: worldFilter, rocket: rocketTo, party: () => party, setTime: v => { save.time = v; }, getTime: () => save.time });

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
        saveT += dt; if (saveT > 3) { saveT = 0; snap(); }
      } else if (mode === 'title') {
        cam.yaw += dt * 0.07; who.position.set(P.x, P.y, P.z); who.rotation.y = P.yaw; tail.rotation.z = Math.sin(T * 8) * 0.4;
      }
      if (trans) {
        trans.t += dt;
        if (!trans.done && trans.t > 0.75) { trans.done = true; if (trans.to != null) enterRealm(trans.to, trans); else enterRealm(nextRealm(W.realm)); }
        if (trans.t > 1.6) { fade.classList.remove('on'); trans = null; }
      }
      if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) bannerEl.classList.remove('on'); }
      if (hintT > 0) { hintT -= dt; if (hintT <= 0) hintEl.classList.remove('on'); }
      const left = W.update(P.x, P.z, 1);
      if (left > 16) W.update(P.x, P.z, 2);
      W.updateLandmarks(P.x, P.z, T, dt);
      updateCreatures(T, dt);
      updateFriends(T, dt, mode === 'play'); updateHerds(T, dt); life.update(T, dt, mode === 'play'); beasts.update(T, dt, mode === 'play');
      if (noteT > 0 && mode === 'play') { noteT -= dt; if (noteT <= 0 && theme.note) hint(theme.note, 11); }
      habits.update(T, dt, mode === 'play');
      more.update(T, dt, mode === 'play' && !trans);
      updateSky(mode === 'journal' ? 0 : dt);
      updateCamera(dt);
      Sfx.update(dt);
      renderer.render(scene, camera);
      if (shotAsk) {   // one frame drawn sharper than the game runs, just for the picture
        shotAsk = false;
        const big = Math.min(window.devicePixelRatio || 1, 3);
        try {
          if (big > pr) { renderer.setPixelRatio(big); renderer.render(scene, camera); }
          takePhoto();
        } catch (err) { hint('The photo did not work this time.', 5); }
        if (big > pr) renderer.setPixelRatio(pr);
      }
      // drop resolution once if the phone cannot keep up
      frames++; if (raw > 0.034) slow++;
      if (frames === 240) { if (slow > 120 && pr > 1) { pr = Math.max(1, pr - 0.5); renderer.setPixelRatio(pr); resize(); } frames = 0; slow = 0; }
    }
    requestAnimationFrame(frame);

    window.__w = {
      P, W, cam, inp, keys, get save() { return save; }, get mode() { return mode; },
      goRealm, ride, lookout, buildHome, setWonder, loadCards, snackNow: () => { snackCd = 0; return !!snack; },
      start: startPlay, tp(x, z) { P.x = x; P.z = z; W.update(x, z, 999); P.y = Math.max(W.ground(x, z), -0.95); P.vy = 0; cam.pos.set(x, P.y + 5, z - 9); },
      setTime(v) { save.time = v; }, leadNow() { ledCd = 0; moodScan = 0; led.clear(); }, travel, renderer, scene, friends, party, bark, mammoths, habits, life, beasts, skySights, more, themeFor, act, enterRealm, get theme() { return theme; }, get firstFriend() { return firstFriend; }
    };
  }

  const hot = window.claude && window.claude.hot;
  if (hot && hot.ready) { hot.ready(d => boot(d || {})); setTimeout(() => boot({}), 1500); }
  else boot((hot && hot.data) || {});
})();
