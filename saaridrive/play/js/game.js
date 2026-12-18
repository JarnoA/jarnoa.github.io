'use strict';
// Game loop, input, camera, races, HUD and menus.
(function () {
  const $ = id => document.getElementById(id);
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ------------------------------------------------------------------ saved progress
  const SAVE_KEY = 'saari-rally-v1';
  const save = { cash: 0, owned: [0], car: 0, coins: [], places: [], fog: '', best: {}, bestJump: 0, steer: 'buttons', sound: true };
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* storage may be unavailable */ } }
  function loadSave(hot) {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { stored = null; }
    const src = stored || (hot && hot.cash != null ? hot : null);
    if (src) for (const k of Object.keys(save)) if (src[k] != null) save[k] = src[k];
    if (!save.owned.includes(0)) save.owned.push(0);
    if (!save.owned.includes(save.car)) save.car = 0;
  }

  let booted = false;
  function boot(hotData) {
    if (booted) return;
    booted = true;
    loadSave(hotData);
    try { window.claude && window.claude.hot && window.claude.hot.snapshot && window.claude.hot.snapshot(() => save); } catch (e) { /* optional */ }

    // ---------------------------------------------------------------- renderer and world
    const canvas = $('view');
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
    catch (e) { $('fatal').hidden = false; $('start').hidden = true; return; }
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pixelRatio);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(62, 1, 0.6, 3600);
    const W = buildWorld(scene);
    function resize() {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);
    resize();

    const state = { mode: 'title', overlay: 'start' };
    let time = 0, dayT = 0.2, clock = 0;

    // ---------------------------------------------------------------- player
    const P = makePlayer();
    let flame = null, glow = null;
    const glowTex = (function () {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    })();
    function setCar(idx) {
      if (P.mesh) scene.remove(P.mesh);
      P.stats = CAR_TYPES[idx];
      P.mesh = makeCarMesh(P.stats);
      flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x66c8ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      flame.position.set(0, P.stats.wheel + 0.25, -P.stats.len / 2 - 0.5);
      flame.visible = false;
      glow = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 13).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ map: glowTex, color: 0xfff0c0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
      glow.position.set(0, 0.16, P.stats.len / 2 + 6.2);
      P.mesh.add(flame, glow);
      scene.add(P.mesh);
      syncCarMesh(P, false);
    }
    let camYaw = 0, camSnap = true;
    function placePlayer(x, z, yaw) {
      P.x = x; P.z = z; P.yaw = yaw;
      P.vx = P.vz = P.vy = 0; P.steer = 0; P.pitch = P.roll = 0; P.driftT = 0; P.air = 0; P.jump = null;
      P.y = P.gh = W.ground(x, z); P.surf = W.surf; P.onGround = true;
      camYaw = yaw; camSnap = true;
      drift.score = 0;
    }

    // ---------------------------------------------------------------- input
    const input = { steer: 0, gas: false, brake: false, hand: false, nitro: false };
    const IDLE = { steer: 0, gas: false, brake: false, hand: false, nitro: false };
    const keys = {}, touch = { l: false, r: false, gas: false, brake: false, hand: false, nitro: false, slide: 0 };
    function hold(id, prop) {
      const el = $(id);
      const on = e => { e.preventDefault(); touch[prop] = true; el.classList.add('on'); try { el.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } };
      const off = () => { touch[prop] = false; el.classList.remove('on'); };
      el.addEventListener('pointerdown', on);
      el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('lostpointercapture', off);
    }
    hold('btnL', 'l'); hold('btnR', 'r'); hold('btnGas', 'gas'); hold('btnBrake', 'brake'); hold('btnDrift', 'hand'); hold('btnNitro', 'nitro');
    {
      const pad = $('slidePad'), knob = $('slideKnob');
      let sx = 0, active = false;
      const set = v => { touch.slide = v; knob.style.transform = 'translateX(' + (v * 46) + 'px)'; };
      pad.addEventListener('pointerdown', e => { e.preventDefault(); active = true; sx = e.clientX; try { pad.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } });
      pad.addEventListener('pointermove', e => { if (active) set(clamp((e.clientX - sx) / 56, -1, 1)); });
      const end = () => { active = false; set(0); };
      pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end); pad.addEventListener('lostpointercapture', end);
    }
    window.addEventListener('keydown', e => {
      keys[e.code] = true;
      if (e.code === 'Escape') { if (state.overlay === 'menu') closeOverlay(); else if (!state.overlay) openMenu(); }
      if (e.code === 'KeyR' && !state.overlay) resetCar();
      if (e.code === 'Enter') { if (state.overlay === 'start') startDriving(); else if (!state.overlay && nearEvent) startRace(nearEvent); }
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
    });
    window.addEventListener('keyup', e => { keys[e.code] = false; });
    window.addEventListener('contextmenu', e => e.preventDefault());
    function readInput() {
      let s = 0;
      if (keys.ArrowLeft || keys.KeyA || touch.l) s -= 1;
      if (keys.ArrowRight || keys.KeyD || touch.r) s += 1;
      if (save.steer === 'slide' && touch.slide) s = touch.slide;
      input.steer = clamp(s, -1, 1);
      input.gas = !!(keys.ArrowUp || keys.KeyW || touch.gas);
      input.brake = !!(keys.ArrowDown || keys.KeyS || touch.brake);
      input.hand = !!(keys.Space || touch.hand);
      input.nitro = !!(keys.ShiftLeft || keys.ShiftRight || touch.nitro);
      if (input.nitro) input.gas = true; // nitro alone also accelerates: one thumb is enough
    }
    function applySteerMode() {
      const slide = save.steer === 'slide';
      $('btnL').hidden = slide; $('btnR').hidden = slide; $('slidePad').hidden = !slide;
      $('menuSteer').textContent = 'Steering: ' + (slide ? 'slide your thumb' : 'two buttons');
    }

    // ---------------------------------------------------------------- feedback helpers
    const toastEl = $('toast');
    function toast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.remove('show');
      void toastEl.offsetWidth;
      toastEl.classList.add('show');
    }
    function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* not available */ } }
    let shake = 0;
    function addCash(n) { save.cash += Math.round(n); persist(); }

    // ---------------------------------------------------------------- coins
    const coinGeo = new THREE.CylinderGeometry(1.25, 1.25, 0.28, 16).rotateX(Math.PI / 2);
    const coinMat = new THREE.MeshLambertMaterial({ color: 0xffc533, emissive: 0x8a5a00 });
    const coinMeshes = W.coins.map((c, i) => {
      const m = new THREE.Mesh(coinGeo, coinMat);
      m.position.set(c.x, c.y, c.z);
      m.visible = !save.coins.includes(i);
      scene.add(m);
      return m;
    });
    function updateCoins() {
      const spin = time * 3;
      for (let i = 0; i < coinMeshes.length; i++) {
        const m = coinMeshes[i];
        if (!m.visible) continue;
        m.rotation.y = spin + i;
        const c = W.coins[i], dx = P.x - c.x, dz = P.z - c.z, dy = P.y + 0.8 - c.y;
        if (dx * dx + dz * dz < 13 && Math.abs(dy) < 4.2) {
          m.visible = false;
          save.coins.push(i);
          P.nitro = Math.min(1, P.nitro + 0.2);
          Sfx.coin();
          if (save.coins.length >= coinMeshes.length) {
            addCash(5100); save.coins = [];
            coinMeshes.forEach(x => { x.visible = true; });
            toast('Every coin on the island! +$5,000. They are back.');
          } else {
            addCash(100);
            toast('Coin ' + save.coins.length + '/' + coinMeshes.length + '  +$100');
          }
        }
      }
    }

    // ---------------------------------------------------------------- exploring: a fogged map and places to find
    const FG = 32, fogCell = W.SIZE / FG;
    const fog = new Uint8Array(FG * FG);
    if (save.fog && save.fog.length === FG * FG) for (let i = 0; i < fog.length; i++) fog[i] = save.fog.charCodeAt(i) === 49 ? 1 : 0;
    const fogCanvas = document.createElement('canvas');
    fogCanvas.width = fogCanvas.height = FG;
    const fctx = fogCanvas.getContext('2d');
    function paintFog() {
      const img = fctx.createImageData(FG, FG);
      for (let i = 0; i < fog.length; i++) { const o = i * 4; img.data[o] = 18; img.data[o + 1] = 22; img.data[o + 2] = 28; img.data[o + 3] = fog[i] ? 0 : 236; }
      fctx.putImageData(img, 0, 0);
    }
    paintFog();
    let fogDirty = false, fogT = 0, fogSaveT = 0;
    function reveal(x, z, r) {
      const i0 = Math.max(0, Math.floor((x - r + W.HALF) / fogCell)), i1 = Math.min(FG - 1, Math.floor((x + r + W.HALF) / fogCell));
      const j0 = Math.max(0, Math.floor((z - r + W.HALF) / fogCell)), j1 = Math.min(FG - 1, Math.floor((z + r + W.HALF) / fogCell));
      let changed = false;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        if (fog[i + FG * j]) continue;
        const cx = -W.HALF + (i + 0.5) * fogCell - x, cz = -W.HALF + (j + 0.5) * fogCell - z;
        if (cx * cx + cz * cz <= r * r) { fog[i + FG * j] = 1; changed = true; }
      }
      if (changed) { paintFog(); fogDirty = true; }
    }
    function storeFog() { save.fog = Array.from(fog, v => (v ? '1' : '0')).join(''); fogDirty = false; }
    W.places.forEach(p => { p.found = save.places.includes(p.id); });
    const foundCount = () => W.places.filter(p => p.found).length;
    const discoverEl = $('discover');
    function discover(p) {
      p.found = true;
      save.places.push(p.id);
      if (p.view) reveal(p.x, p.z, 520);
      storeFog();
      const n = foundCount(), all = n === W.places.length;
      addCash(all ? 3250 : 250);
      Sfx.cash(); buzz(40);
      $('discoverCount').textContent = 'Discovered ' + n + ' of ' + W.places.length;
      $('discoverName').textContent = p.name;
      $('discoverNote').textContent = all ? 'You have seen the whole island. +$3,250' : (p.view ? 'The view fills in your map. +$250' : '+$250');
      discoverEl.classList.remove('show'); void discoverEl.offsetWidth; discoverEl.classList.add('show');
    }
    function updateExplore(dt) {
      fogT -= dt;
      if (fogT <= 0) { fogT = 0.25; reveal(P.x, P.z, 150); }
      for (const p of W.places) {
        if (p.found) continue;
        const dx = P.x - p.x, dz = P.z - p.z;
        if (dx * dx + dz * dz < p.r * p.r) discover(p);
      }
      fogSaveT += dt;
      if (fogSaveT > 8 && fogDirty) { fogSaveT = 0; storeFog(); persist(); }
    }
    // Draws the island with fog, found places and the car. Used by the big map in the menu.
    function drawBigMap() {
      const c = $('bigMap'), g = c.getContext('2d'), S = c.width, k = S / W.SIZE;
      g.drawImage(W.map, 0, 0, S, S);
      g.drawImage(fogCanvas, 0, 0, S, S);
      const at = (x, z) => [(x + W.HALF) * k, (z + W.HALF) * k];
      for (const m of markers) {
        const [x, y] = at(m.r.x, m.r.z);
        g.strokeStyle = '#' + m.r.color.toString(16).padStart(6, '0'); g.lineWidth = 3;
        g.beginPath(); g.arc(x, y, 5.5, 0, TAU); g.stroke();
      }
      g.font = '600 11px sans-serif'; g.textAlign = 'center';
      for (const p of W.places) {
        if (!p.found) continue;
        const [x, y] = at(p.x, p.z);
        g.fillStyle = '#f3efe4'; g.strokeStyle = '#14171c'; g.lineWidth = 2;
        g.beginPath(); g.rect(x - 4, y - 4, 8, 8); g.fill(); g.stroke();
        g.lineWidth = 3; g.strokeText(p.name, x, y - 8); g.fillText(p.name, x, y - 8);
      }
      const [px, py] = at(P.x, P.z);
      g.save(); g.translate(px, py); g.rotate(-P.yaw);
      g.fillStyle = '#ff5a3c'; g.strokeStyle = '#14171c'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, 11); g.lineTo(7, -8); g.lineTo(0, -4); g.lineTo(-7, -8); g.closePath(); g.fill(); g.stroke();
      g.restore();
    }

    // ---------------------------------------------------------------- dust and smoke
    const puffs = [];
    for (let i = 0; i < 40; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0 }));
      s.visible = false; scene.add(s);
      puffs.push({ s, life: 0, max: 1, vy: 0 });
    }
    let puffI = 0, puffT = 0;
    function emitPuff(x, y, z, color, size) {
      const p = puffs[puffI++ % puffs.length];
      p.s.position.set(x + (Math.random() - 0.5), y + 0.4, z + (Math.random() - 0.5));
      p.s.material.color.setHex(color);
      p.size = size; p.life = p.max = 0.7 + Math.random() * 0.4; p.vy = 1 + Math.random();
      p.s.visible = true;
    }
    function updatePuffs(dt) {
      for (const p of puffs) {
        if (p.life <= 0) continue;
        p.life -= dt;
        if (p.life <= 0) { p.s.visible = false; continue; }
        const k = 1 - p.life / p.max;
        p.s.position.y += p.vy * dt;
        p.s.scale.setScalar(p.size * (0.6 + k * 1.8));
        p.s.material.opacity = 0.42 * (1 - k);
      }
    }

    // ---------------------------------------------------------------- traffic and rivals
    const traffic = [];
    {
      const R = W.routes.traffic;
      for (let k = 0; k < 8; k++) {
        const T = CAR_TYPES[k % 2 ? 1 : 0];
        const a = makeRail(R, (k / 8) * R.n + 30, 4.1, makeCarMesh(T, RIVAL_COLORS[k % RIVAL_COLORS.length]));
        a.dir = k % 2 ? -1 : 1; a.cruise = a.dir > 0 ? 17 : 15.5; a.speed = a.cruise;
        scene.add(a.mesh); traffic.push(a);
      }
    }
    let rivals = [];
    function carContacts(list, isTraffic, dt) {
      for (const a of list) {
        if (!a.mesh.visible) continue;
        if (a.nearMiss > 0) a.nearMiss -= dt;
        const dx = P.x - a.x, dz = P.z - a.z, d2 = dx * dx + dz * dz;
        if (d2 > 60 || Math.abs(P.y - a.y) > 2.6) continue;
        const d = Math.sqrt(d2) || 0.01, nx = dx / d, nz = dz / d;
        const rel = (P.vx - a.vx) * nx + (P.vz - a.vz) * nz;
        if (d < 3.3) {
          P.x = a.x + nx * 3.3; P.z = a.z + nz * 3.3;
          if (rel < 0) {
            P.vx -= 1.25 * rel * nx; P.vz -= 1.25 * rel * nz;
            a.speed *= 0.9;
            if (-rel > 5) crash(-rel * 0.7);
          }
          a.nearMiss = 4;
        } else if (isTraffic && a.nearMiss <= 0 && d < 6 && Math.hypot(P.vx - a.vx, P.vz - a.vz) > 16) {
          a.nearMiss = 4;
          addCash(50); P.nitro = Math.min(1, P.nitro + 0.1);
          toast('Near miss  +$50');
        }
      }
    }
    function crash(v) {
      if (v < 3) return;
      Sfx.thump(v / 30);
      shake = Math.min(1, shake + v / 28);
      buzz(Math.min(80, 20 + v * 2));
      if (drift.score > 0) { drift.score = 0; $('combo').classList.remove('show'); }
    }

    // ---------------------------------------------------------------- drifting and jumps
    const drift = { score: 0, cool: 0 };
    const comboEl = $('combo');
    function updateStunts(dt, speed) {
      const drifting = P.onGround && P.slip > 0.24 && speed > 11;
      if (drifting) {
        drift.score += speed * P.slip * dt * 9;
        drift.cool = 0.7;
        P.nitro = Math.min(1, P.nitro + P.slip * dt * 0.22);
      } else if (drift.score > 0) {
        drift.cool -= dt;
        if (drift.cool <= 0) {
          if (drift.score >= 60) { const cash = Math.round(drift.score / 12); addCash(cash); toast('Drift ' + Math.round(drift.score) + '  +$' + cash); }
          drift.score = 0;
        }
      }
      if (drift.score > 20) { comboEl.textContent = 'DRIFT ' + Math.round(drift.score); comboEl.classList.add('show'); }
      else comboEl.classList.remove('show');

      if (P.landed > 9) { Sfx.thump(P.landed / 40); shake = Math.min(1, shake + P.landed / 45); buzz(25); }
      if (P.jump) {
        const d = P.jump.d;
        if (d > 12) {
          const cash = Math.round(d * 2);
          addCash(cash); P.nitro = Math.min(1, P.nitro + 0.15);
          let msg = 'Jump ' + Math.round(d) + ' m  +$' + cash;
          if (d > save.bestJump + 0.5) { save.bestJump = d; persist(); msg += '  (your longest)'; }
          toast(msg);
        }
        P.jump = null;
      }
      P.nitro = Math.min(1, P.nitro + dt * 0.035);
    }

    // ---------------------------------------------------------------- races
    const RACES = [
      { id: 'coast', name: 'Coast Loop', desc: 'One lap of the whole island.', rivals: 3, color: 0xffc533 },
      { id: 'pass', name: 'Mountain Pass', desc: 'Over the mountain, then the east coast back to town.', rivals: 3, color: 0xff6b3d },
      { id: 'light', name: 'Lighthouse Dash', desc: 'Valley, pass and north coast, out to the cape.', rivals: 3, color: 0x4fd0e0 },
      { id: 'scramble', name: 'Summit Scramble', desc: 'Off-road against the clock, up to the mountain top.', rivals: 0, color: 0x9be05a },
    ];
    const markers = [];
    RACES.forEach(r => {
      const R = r.route = W.routes[r.id];
      r.cps = [];
      for (let i = 55; i < R.n - 30; i += 55) r.cps.push(i);
      r.cps.push(R.n - 1);
      r.medals = [R.len / 27, R.len / 22, R.len / 17];
      const p = R.pts[2], y = W.ground(p.x, p.z);
      const g = new THREE.Group();
      const ringM = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.45, 8, 28), new THREE.MeshBasicMaterial({ color: r.color }));
      ringM.position.y = 5.6;
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 150, 10, 1, true),
        new THREE.MeshBasicMaterial({ color: r.color, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      beam.position.y = 75;
      g.add(ringM, beam); g.position.set(p.x, y, p.z);
      scene.add(g);
      r.x = p.x; r.z = p.z;
      markers.push({ g, ringM, r });
    });
    const gate = new THREE.Group();
    {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffc533 });
      const hw = W.HW + 1.5;
      const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 11, 8), mat); p1.position.set(hw, 5.5, 0);
      const p2 = p1.clone(); p2.position.x = -hw;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 1, 1.5, 0.6), mat); bar.position.y = 11;
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 220, 10, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffc533, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      beam.position.y = 122;
      gate.add(p1, p2, bar, beam); gate.visible = false;
      scene.add(gate);
    }
    let race = null, nearEvent = null;

    function placeGate() {
      const R = race.def.route, i = race.def.cps[race.cp], p = R.pts[i], q = R.pts[Math.max(0, i - 1)];
      gate.position.set(p.x, W.ground(p.x, p.z), p.z);
      gate.rotation.y = Math.atan2(p.x - q.x, p.z - q.z);
      gate.visible = true;
    }
    function startRace(def) {
      endRace(true);
      closeOverlay();
      const R = def.route;
      race = { def, cp: 0, t: 0, pIdx: 2, off: 0, count: 3.7, shown: '', done: false };
      state.mode = 'countdown';
      const p = R.pts[2], q = R.pts[3], l = Math.hypot(q.x - p.x, q.z - p.z) || 1, tx = (q.x - p.x) / l, tz = (q.z - p.z) / l;
      const lane = def.rivals ? -3.3 : 0;
      placePlayer(p.x - tz * lane, p.z + tx * lane, Math.atan2(tx, tz));
      for (let k = 0; k < def.rivals; k++) {
        const T = CAR_TYPES[(save.car + k + 1) % CAR_TYPES.length];
        const a = makeRail(R, 5 + k * 3, k % 2 ? -3.3 : 3.3, makeCarMesh(T, RIVAL_COLORS[k]));
        a.skill = [0.9, 0.95, 1][k]; a.alat = 19 + k * 3.5; a.acc = P.stats.accel * 0.85; a.hold = true; a.endGap = 1.01 + k * 1.7;
        scene.add(a.mesh); rivals.push(a);
        stepRail(a, 0.001, W, 0);
      }
      traffic.forEach(a => { a.mesh.visible = false; });
      markers.forEach(m => { m.g.visible = false; });
      placeGate();
      $('raceInfo').hidden = false; $('menuQuit').hidden = false; $('prompt').hidden = true;
      nearEvent = null;
    }
    function endRace(silent) {
      rivals.forEach(a => scene.remove(a.mesh));
      rivals = [];
      race = null;
      gate.visible = false;
      traffic.forEach(a => { a.mesh.visible = true; });
      markers.forEach(m => { m.g.visible = true; });
      $('raceInfo').hidden = true; $('menuQuit').hidden = true; $('countdown').hidden = true; $('arrow').hidden = true;
      if (!silent) state.mode = 'roam';
    }
    function finishRace() {
      const def = race.def;
      race.done = true;
      state.mode = 'results';
      let headline, reward;
      if (def.rivals) {
        const place = 1 + rivals.filter(a => a.done).length;
        reward = [900, 500, 300, 150][place - 1] || 100;
        headline = ['You won!', 'Second place', 'Third place', 'Fourth place'][place - 1];
      } else {
        const m = def.medals, t = race.t;
        const medal = t <= m[0] ? 0 : t <= m[1] ? 1 : t <= m[2] ? 2 : 3;
        reward = [900, 500, 300, 100][medal];
        headline = ['Gold time!', 'Silver time', 'Bronze time', 'Finished'][medal];
      }
      const best = save.best[def.id], isBest = best == null || race.t < best;
      if (isBest) save.best[def.id] = race.t;
      addCash(reward);
      Sfx.cash(); buzz(60);
      $('resTitle').textContent = headline;
      $('resRace').textContent = def.name;
      $('resTime').textContent = fmtTime(race.t) + (isBest ? '  new best' : '  (best ' + fmtTime(best) + ')');
      $('resCash').textContent = '+$' + reward;
      $('resTarget').textContent = def.rivals ? '' : 'Gold ' + fmtTime(def.medals[0]) + '  Silver ' + fmtTime(def.medals[1]) + '  Bronze ' + fmtTime(def.medals[2]);
      openOverlay('results');
    }
    function updateRace(dt) {
      const def = race.def, R = def.route;
      if (state.mode === 'countdown') {
        race.count -= dt;
        const label = race.count > 0.7 ? String(Math.ceil(race.count - 0.7)) : 'GO';
        if (label !== race.shown) {
          race.shown = label;
          const el = $('countdown');
          el.textContent = label; el.hidden = false;
          el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
          Sfx.beep(label === 'GO');
          if (label === 'GO') { state.mode = 'race'; rivals.forEach(a => { a.hold = false; }); }
        }
        return;
      }
      if (race.count > -0.6) { race.count -= dt; if (race.count <= -0.6) $('countdown').hidden = true; }
      if (state.mode !== 'race') return;
      race.t += dt;
      // Where along the route is the player?
      let best = race.pIdx, bd = 1e18;
      const lo = Math.max(0, race.pIdx - 4), hi = Math.min(R.n - 1, race.pIdx + 60);
      for (let j = lo; j <= hi; j++) { const dx = R.pts[j].x - P.x, dz = R.pts[j].z - P.z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = j; } }
      if (bd < 4900) race.pIdx = best;
      race.off = Math.sqrt(bd);
      if (race.pIdx >= def.cps[race.cp] - 1 && race.off < 36) {
        race.cp++;
        if (race.cp >= def.cps.length) { finishRace(); return; }
        Sfx.checkpoint();
        placeGate();
      }
    }
    function updateRails(dt) {
      for (const a of traffic) if (a.mesh.visible) stepRail(a, dt, W, a.cruise);
      if (!race) return;
      const R = race.def.route, mine = R.cum[race.pIdx];
      for (const a of rivals) {
        const gap = mine - R.cum[Math.floor(a.fi)]; // positive when the player is ahead
        const top = P.stats.top * a.skill * (1 + clamp(gap / 500, -0.1, 0.14));
        const wasDone = a.done;
        stepRail(a, dt, W, top);
        if (a.done && !wasDone) a.finishT = race.t;
      }
    }
    function updateEvents() {
      let found = null;
      for (const m of markers) {
        m.ringM.rotation.y = time * 1.4;
        const dx = P.x - m.r.x, dz = P.z - m.r.z;
        if (dx * dx + dz * dz < 150) found = m.r;
      }
      if (found !== nearEvent) {
        nearEvent = found;
        $('prompt').hidden = !found;
        if (found) {
          $('promptName').textContent = found.name;
          const b = save.best[found.id];
          $('promptInfo').textContent = found.desc + (b != null ? '  Best ' + fmtTime(b) + '.' : '');
        }
      }
    }
    function resetCar() {
      if (state.mode === 'countdown' || state.mode === 'results' || state.mode === 'title') return;
      if (race) {
        const R = race.def.route, i = race.pIdx, p = R.pts[i], q = R.pts[Math.min(R.n - 1, i + 1)];
        placePlayer(p.x, p.z, Math.atan2(q.x - p.x, q.z - p.z));
      } else {
        const r = W.nearestRoad(P.x, P.z);
        placePlayer(r.x - r.tz * 3.6, r.z + r.tx * 3.6, r.yaw);
      }
    }

    // ---------------------------------------------------------------- overlays and menus
    const overlays = ['start', 'menu', 'garage', 'results', 'races', 'map'];
    function openOverlay(name) {
      state.overlay = name;
      overlays.forEach(o => { $(o).hidden = o !== name; });
      $('hud').classList.toggle('dim', true);
      Sfx.engine(0, false, false); Sfx.screech(0); Sfx.wind(0);
    }
    function closeOverlay() {
      state.overlay = null;
      overlays.forEach(o => { $(o).hidden = true; });
      $('hud').classList.remove('dim');
      Sfx.resume();
    }
    function openMenu() {
      if (state.mode === 'title') return;
      $('menuCash').textContent = 'Places ' + foundCount() + '/' + W.places.length + '   Coins ' + save.coins.length + '/' + coinMeshes.length + '   $' + save.cash.toLocaleString('en-US');
      openOverlay('menu');
    }
    function startDriving() {
      Sfx.start(); Sfx.setOn(save.sound);
      try { const el = document.documentElement; if (el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().catch(() => {}); } catch (e) { /* refused: fine */ }
      state.mode = 'roam';
      closeOverlay();
      camYaw = P.yaw; camSnap = true;
      toast('Go anywhere. The map fills in as you drive.');
    }
    $('startBtn').addEventListener('click', startDriving);
    $('menuBtn').addEventListener('click', openMenu);
    $('btnReset').addEventListener('click', resetCar);
    $('menuResume').addEventListener('click', closeOverlay);
    $('menuReset').addEventListener('click', () => { closeOverlay(); resetCar(); });
    $('menuQuit').addEventListener('click', () => { endRace(); closeOverlay(); });
    $('menuSound').addEventListener('click', () => { save.sound = !save.sound; Sfx.setOn(save.sound); persist(); $('menuSound').textContent = 'Sound: ' + (save.sound ? 'on' : 'off'); });
    $('menuSteer').addEventListener('click', () => { save.steer = save.steer === 'slide' ? 'buttons' : 'slide'; persist(); applySteerMode(); });
    $('menuRaces').addEventListener('click', () => {
      const list = $('raceList');
      list.textContent = '';
      RACES.forEach(r => {
        const b = document.createElement('button');
        b.className = 'row';
        const best = save.best[r.id];
        b.innerHTML = '<b></b><span></span><i></i>';
        b.children[0].textContent = r.name;
        b.children[1].textContent = r.desc;
        b.children[2].textContent = best != null ? 'Best ' + fmtTime(best) : 'Not driven yet';
        b.addEventListener('click', () => startRace(r));
        list.appendChild(b);
      });
      openOverlay('races');
    });
    $('racesBack').addEventListener('click', openMenu);
    $('menuMap').addEventListener('click', () => {
      const list = $('placeList');
      list.textContent = '';
      W.places.forEach(p => {
        const row = document.createElement('div');
        row.className = 'row' + (p.found ? '' : ' unknown');
        row.innerHTML = '<b></b><span></span>';
        row.children[0].textContent = p.found ? p.name : 'Not found yet';
        row.children[1].textContent = p.hint;
        list.appendChild(row);
      });
      $('mapTitle').textContent = 'Places ' + foundCount() + ' of ' + W.places.length;
      openOverlay('map');
      drawBigMap();
    });
    $('mapBack').addEventListener('click', openMenu);
    $('promptGo').addEventListener('click', () => { if (nearEvent) startRace(nearEvent); });
    $('resAgain').addEventListener('click', () => { const d = race && race.def; if (d) startRace(d); });
    $('resRoam').addEventListener('click', () => { endRace(); closeOverlay(); });

    // Garage
    let gIdx = 0;
    function renderGarage() {
      const T = CAR_TYPES[gIdx], owned = save.owned.includes(gIdx);
      $('gName').textContent = T.name;
      $('gDesc').textContent = T.desc;
      $('gCash').textContent = '$' + save.cash.toLocaleString('en-US');
      const bars = [['Top speed', T.top / 78, Math.round(T.top * 3.6) + ' km/h'], ['Acceleration', T.accel / 27, ''], ['Grip', T.grip / 11, ''], ['Off-road', T.off, '']];
      const box = $('gStats');
      box.textContent = '';
      bars.forEach(([label, v, note]) => {
        const row = document.createElement('div');
        row.className = 'stat';
        row.innerHTML = '<span></span><div class="bar"><i></i></div><em></em>';
        row.children[0].textContent = label;
        row.children[1].firstChild.style.width = Math.round(clamp(v, 0, 1) * 100) + '%';
        row.children[2].textContent = note;
        box.appendChild(row);
      });
      const buy = $('gBuy');
      if (owned) { buy.textContent = gIdx === save.car ? 'Driving this one' : 'Drive this one'; buy.disabled = gIdx === save.car; }
      else if (save.cash >= T.price) { buy.textContent = 'Buy for $' + T.price.toLocaleString('en-US'); buy.disabled = false; }
      else { buy.textContent = '$' + (T.price - save.cash).toLocaleString('en-US') + ' short of $' + T.price.toLocaleString('en-US'); buy.disabled = true; }
      setCar(gIdx);
    }
    $('menuGarage').addEventListener('click', () => { gIdx = save.car; openOverlay('garage'); renderGarage(); });
    $('gPrev').addEventListener('click', () => { gIdx = (gIdx + CAR_TYPES.length - 1) % CAR_TYPES.length; renderGarage(); });
    $('gNext').addEventListener('click', () => { gIdx = (gIdx + 1) % CAR_TYPES.length; renderGarage(); });
    $('gBuy').addEventListener('click', () => {
      const T = CAR_TYPES[gIdx];
      if (!save.owned.includes(gIdx)) { if (save.cash < T.price) return; save.cash -= T.price; save.owned.push(gIdx); Sfx.cash(); }
      save.car = gIdx; persist(); renderGarage();
    });
    $('gClose').addEventListener('click', () => { setCar(save.car); openMenu(); });

    window.onAndroidBack = function () {
      if (state.overlay === 'menu') { closeOverlay(); return true; }
      if (state.overlay === 'garage') { setCar(save.car); openMenu(); return true; }
      if (state.overlay === 'races' || state.overlay === 'map') { openMenu(); return true; }
      if (!state.overlay && state.mode !== 'title') { openMenu(); return true; }
      return false;
    };
    window.pauseGame = function () { if (!state.overlay && state.mode !== 'title') openMenu(); Sfx.pause(); };
    document.addEventListener('visibilitychange', () => { if (document.hidden) window.pauseGame(); });

    // ---------------------------------------------------------------- camera
    const camPos = new THREE.Vector3(), want = new THREE.Vector3();
    let fov = 62;
    function updateCamera(dt) {
      const speed = Math.hypot(P.vx, P.vz), sn = clamp(speed / P.stats.top, 0, 1.3);
      if (state.mode === 'title' || state.overlay === 'garage') {
        const a = clock * 0.25 + 0.6;
        camera.position.set(P.x + Math.sin(a) * 8.5, P.y + 2.7, P.z + Math.cos(a) * 8.5);
        const g = W.ground(camera.position.x, camera.position.z) + 1.2;
        if (camera.position.y < g) camera.position.y = g;
        camera.lookAt(P.x, P.y + 1.1, P.z);
        camPos.copy(camera.position); camSnap = true;
        return;
      }
      let target = P.yaw;
      if (speed > 6) { // lean the view towards where the car is actually going (nice in a slide)
        const d = angDiff(Math.atan2(P.vx, P.vz), P.yaw);
        if (Math.abs(d) < 1.6) target = P.yaw + d * 0.45;
      }
      camYaw += angDiff(target, camYaw) * Math.min(1, 5.5 * dt);
      const dist = 7.6 + sn * 2.4, hgt = 3.1 + sn * 0.5;
      want.set(P.x - Math.sin(camYaw) * dist, P.y + hgt, P.z - Math.cos(camYaw) * dist);
      if (camSnap) { camPos.copy(want); camSnap = false; }
      else {
        const k = Math.min(1, 14 * dt);
        camPos.x += (want.x - camPos.x) * k; camPos.z += (want.z - camPos.z) * k;
        camPos.y += (want.y - camPos.y) * Math.min(1, 7 * dt);
      }
      const g = W.ground(camPos.x, camPos.z) + 1.3;
      if (camPos.y < g) camPos.y = g;
      camera.position.copy(camPos);
      if (shake > 0 && !REDUCED) {
        camera.position.x += (Math.random() - 0.5) * shake * 0.7;
        camera.position.y += (Math.random() - 0.5) * shake * 0.7;
      }
      shake = Math.max(0, shake - dt * 2.5);
      camera.lookAt(P.x + Math.sin(camYaw) * 4, P.y + 1.6, P.z + Math.cos(camYaw) * 4);
      const f = 60 + sn * 15 + (P.nitroOn ? 7 : 0);
      fov += (f - fov) * Math.min(1, 5 * dt);
      if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
    }

    // ---------------------------------------------------------------- HUD
    const hudCache = {};
    function setText(id, v) { if (hudCache[id] !== v) { hudCache[id] = v; $(id).textContent = v; } }
    const mm = $('minimap'), mctx = mm.getContext('2d');
    let frameNo = 0;
    function drawMinimap() {
      const S = mm.width, view = 1000, k = S / view, ms = W.map.width / W.SIZE;
      mctx.fillStyle = '#1c4a64';
      mctx.fillRect(0, 0, S, S);
      mctx.drawImage(W.map, (P.x - view / 2 + W.HALF) * ms, (P.z - view / 2 + W.HALF) * ms, view * ms, view * ms, 0, 0, S, S);
      const fs = FG / W.SIZE;
      mctx.drawImage(fogCanvas, (P.x - view / 2 + W.HALF) * fs, (P.z - view / 2 + W.HALF) * fs, view * fs, view * fs, 0, 0, S, S);
      const px = x => (x - P.x) * k + S / 2, pz = z => (z - P.z) * k + S / 2;
      mctx.fillStyle = '#f3efe4'; mctx.strokeStyle = '#14171c'; mctx.lineWidth = 1.5;
      for (const p of W.places) {
        if (!p.found) continue;
        const X = px(p.x), Y = pz(p.z);
        if (X < 0 || Y < 0 || X > S || Y > S) continue;
        mctx.beginPath(); mctx.rect(X - 3.5, Y - 3.5, 7, 7); mctx.fill(); mctx.stroke();
      }
      const dot = (x, z, color, r) => {
        const X = clamp(px(x), 5, S - 5), Y = clamp(pz(z), 5, S - 5);
        mctx.fillStyle = color; mctx.beginPath(); mctx.arc(X, Y, r, 0, TAU); mctx.fill();
        mctx.strokeStyle = '#14171c'; mctx.lineWidth = 1.5; mctx.stroke();
      };
      if (race) {
        for (const a of rivals) dot(a.x, a.z, '#f3efe4', 4);
        if (race.cp < race.def.cps.length) { const p = race.def.route.pts[race.def.cps[race.cp]]; dot(p.x, p.z, '#ffc533', 6.5); }
      } else {
        for (const m of markers) dot(m.r.x, m.r.z, '#' + m.r.color.toString(16).padStart(6, '0'), 6);
      }
      mctx.save();
      mctx.translate(S / 2, S / 2); mctx.rotate(-P.yaw);
      mctx.fillStyle = '#ff5a3c'; mctx.strokeStyle = '#14171c'; mctx.lineWidth = 2;
      mctx.beginPath(); mctx.moveTo(0, 10); mctx.lineTo(6.5, -7); mctx.lineTo(0, -3.5); mctx.lineTo(-6.5, -7); mctx.closePath();
      mctx.fill(); mctx.stroke();
      mctx.restore();
    }
    function updateHud(speed) {
      setText('kmh', String(Math.round(speed * 3.6)));
      const n = Math.round(P.nitro * 100);
      if (hudCache.nitro !== n) { hudCache.nitro = n; $('nitroFill').style.width = n + '%'; }
      $('btnNitro').classList.toggle('ready', P.nitro > 0.15);
      setText('cash', '$' + save.cash.toLocaleString('en-US'));
      if (race && !race.done) {
        const def = race.def, R = def.route;
        if (def.rivals) {
          const mine = R.cum[race.pIdx];
          const place = 1 + rivals.filter(a => a.done || R.cum[Math.floor(a.fi)] > mine).length;
          setText('racePos', place + '/' + (def.rivals + 1));
        } else setText('racePos', 'Gold ' + fmtTime(def.medals[0]));
        setText('raceCp', Math.min(race.cp + 1, def.cps.length) + '/' + def.cps.length);
        setText('raceTime', fmtTime(race.t));
        const p = R.pts[def.cps[Math.min(race.cp, def.cps.length - 1)]];
        const rel = angDiff(Math.atan2(p.x - P.x, p.z - P.z), camYaw);
        const arrow = $('arrow');
        arrow.hidden = false;
        arrow.style.transform = 'translateX(-50%) rotate(' + (-rel * 180 / Math.PI).toFixed(0) + 'deg)';
      }
      if ((frameNo & 3) === 0) drawMinimap();
    }

    // ---------------------------------------------------------------- main loop
    function update(dt) {
      time += dt;
      dayT = (dayT + dt / 480) % 1;
      readInput();
      const mode = state.mode;
      if (mode !== 'title') {
        const driving = mode === 'roam' || mode === 'race';
        const inp = driving ? input : IDLE;
        if (!driving) { const k = Math.max(0, 1 - 3.5 * dt); P.vx *= k; P.vz *= k; }
        const steps = dt > 0.021 ? 2 : 1, h = dt / steps;
        for (let s = 0; s < steps; s++) {
          stepPlayer(P, inp, h, W);
          const hit = W.collide(P, 1.5);
          if (hit > 3) crash(hit);
        }
      }
      updateRails(dt);
      const speed = Math.hypot(P.vx, P.vz);
      if (mode !== 'title') {
        carContacts(traffic, true, dt);
        carContacts(rivals, false, dt);
        updateCoins();
        updateExplore(dt);
        updateStunts(dt, speed);
        if (P.onGround && W.terrainH(P.x, P.z) < -1.1) { toast('Splash! Back on dry land.'); Sfx.thump(0.6); resetCar(); }
        // dust and tyre smoke
        puffT -= dt;
        const off = P.surf === 1 || P.surf === 2;
        if (puffT <= 0 && P.onGround && speed > 9 && (P.slip > 0.24 || off || P.nitroOn)) {
          puffT = 0.045;
          const bx = P.x - Math.sin(P.yaw) * 1.6, bz = P.z - Math.cos(P.yaw) * 1.6;
          emitPuff(bx, P.y, bz, off ? (P.surf === 2 ? 0xd8c79a : 0x9a8f6a) : 0xe8e8e8, off ? 1.5 : 1.9);
        }
        if (race) updateRace(dt); else if (mode === 'roam') updateEvents();
        Sfx.engine(speed / P.stats.top, input.gas && (mode === 'roam' || mode === 'race'), P.nitroOn);
        Sfx.screech(P.onGround && P.surf === 0 ? clamp((P.slip - 0.16) * 2.2, 0, 1) * clamp(speed / 20, 0, 1) : 0);
        Sfx.wind(speed / 70);
      } else {
        for (const m of markers) m.ringM.rotation.y = time * 1.4;
      }
      updatePuffs(dt);
      syncCarMesh(P, input.brake && mode !== 'title');
      if (flame) { flame.visible = P.nitroOn; if (P.nitroOn) flame.scale.setScalar(1.3 + Math.random() * 0.7); }
      if (glow) glow.material.opacity = W.night * 0.5;
      updateHud(speed);
    }

    let last = performance.now(), slowT = 0, slowN = 0;
    function frame(now) {
      requestAnimationFrame(frame);
      const raw = (now - last) / 1000;
      last = now;
      const dt = Math.min(0.05, Math.max(0.001, raw));
      clock += dt; frameNo++;
      // Drop resolution a notch if the phone cannot keep up.
      slowT += raw; slowN++;
      if (slowN >= 90) {
        if (slowT / slowN > 0.026 && pixelRatio > 1) { pixelRatio = Math.max(1, pixelRatio - 0.25); renderer.setPixelRatio(pixelRatio); resize(); }
        slowT = 0; slowN = 0;
      }
      const paused = state.overlay && state.overlay !== 'start' && state.overlay !== 'garage';
      if (!paused && state.overlay !== 'garage') update(dt);
      else if (state.overlay === 'results') { // let the car roll to a stop behind the results card
        const k = Math.max(0, 1 - 3 * dt); P.vx *= k; P.vz *= k;
        stepPlayer(P, IDLE, dt, W); W.collide(P, 1.5); updateRails(dt); syncCarMesh(P, true);
      }
      updateCamera(dt);
      W.updateEnv(dt, dayT, camera);
      renderer.render(scene, camera);
    }

    // ---------------------------------------------------------------- go
    setCar(save.car);
    placePlayer(W.spawn.x, W.spawn.z, W.spawn.yaw);
    syncCarMesh(P, false);
    applySteerMode();
    $('menuSound').textContent = 'Sound: ' + (save.sound ? 'on' : 'off');
    $('startStats').textContent = save.places.length
      ? foundCount() + ' of ' + W.places.length + ' places found, ' + save.coins.length + ' of ' + coinMeshes.length + ' coins, $' + save.cash.toLocaleString('en-US') + ' banked'
      : W.places.length + ' places to discover, ' + coinMeshes.length + ' coins to find, ' + W.ramps.length + ' ramps to fly off';
    window.__game = { P, W, state, save, startRace, RACES, startDriving, placePlayer, input: keys, setDay(v) { dayT = v; }, get race() { return race; }, get rivals() { return rivals; } };
    requestAnimationFrame(frame);
  }

  const hot = window.claude && window.claude.hot;
  if (hot && hot.ready) { hot.ready(d => boot(d || {})); setTimeout(() => boot({}), 1500); }
  else boot((hot && hot.data) || {});
})();
