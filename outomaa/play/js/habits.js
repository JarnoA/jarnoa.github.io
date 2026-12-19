'use strict';
// Minni's habits, taken from the family's own list "Minni on mahdoton". Each one can be found once.
// t: the line as the family wrote it. Ids 34-36 were added later from what Jarno told about Minni.
// They turn up one at a time, with quiet hours or days in between (see "pacing" below).
const HABITS = [
  { id: 1, e: 'Minni eats tissues', t: 'Minni syö nessuja', h: 'Something soft and white is lying around.' },
  { id: 2, e: 'Minni poops tissues', t: 'Minni kakkaa nessuja', h: 'What goes in must come out.' },
  { id: 3, e: 'Minni watches closely when food is being made', t: 'Minni katsoo tarkkaan kun ruokaa laitetaan', h: 'A pot is cooking over a fire.' },
  { id: 4, e: 'Minni gets excited when trousers are being put on', t: 'Minni innostuu kun housuja laitetaan jalkaan', h: 'Laundry on a line.' },
  { id: 5, e: 'Minni is afraid of other dogs', t: 'Minni pelkää toisia koiria', h: 'Another dog is out there.' },
  { id: 6, e: 'Minni likes cats', t: 'Minni tykkää kissoista', h: 'Meet a cat.' },
  { id: 7, e: "Minni watches the nature programme's animals in the desert", t: 'Minni katsoo luonto-ohjelman eläimiä aavikolla', h: 'An old television still plays.' },
  { id: 8, e: 'Minni takes a long time arranging her own rag', t: 'Minni asettelee pitkään omaa riepuaan', h: 'Stand still for a while.' },
  { id: 9, e: 'Minni licks heads', t: 'Minni nuolee päätä', h: 'Stand still with a friend close by.' },
  { id: 10, e: 'Minni eats her food in a second', t: 'Minni syö ruoan sekunnissa', h: 'A full bowl.' },
  { id: 13, e: 'Minni eats cocoa', t: 'Minni syö kaakaota', h: 'A warm mug on a stump.' },
  { id: 11, e: 'Minni is afraid of a fly', t: 'Minni pelkää kärpästä', h: 'Something small buzzes by, sooner or later.' },
  { id: 15, e: 'Minni spreads the clothes all over the floor when the people are away', t: 'Minni sekoittaa vaatteet lattialle kun ihmiset ovat poissa', h: 'A basket of clean clothes.' },
  { id: 16, e: 'Minni moves the rug to a better place, into the kitchen', t: 'Minni siirtää maton parempaan paikkaan keittiöön', h: 'A red rug in the wrong place.' },
  { id: 17, e: 'Minni inches onto the sofa, to the spot where she is not supposed to be', t: 'Minni hivuttautuu sohvalle paikkaan jossa ei saisi olla', h: 'A yellow armchair.' },
  { id: 18, e: 'Minni shakes her favourite toy about for a moment, and then it is over', t: 'Minni retuuttaa lempileluaan hetken ja sitten se loppuu', h: 'A favourite toy.' },
  { id: 19, e: 'Minni does not fetch', t: 'Minni ei nouda', h: 'A ball.' },
  { id: 20, e: 'Minni is always in the way', t: 'Minni on aina tiellä', h: 'Somebody is trying to get past.' },
  { id: 21, e: 'Minni eats poop', t: 'Minni syö kakkaa', h: 'Better not to ask.' },
  { id: 22, e: 'Minni licks the cone all the time: it has the smells of dinner on it', t: 'Minni nuolee kauluria koko ajan, siinä on illallisen hajut', h: 'Stand still after dinner.' },
  { id: 23, e: 'Minni howls when the others are in the sauna', t: 'Minni ulvoo kun muut saunassa', h: 'Smoke rises from a small sauna.' },
  { id: 24, e: 'Minni shows her belly, but if she gets no scratches, she sighs deeply: hmmmmmm', t: 'Minni näyttää mahaa, mutta jos ei saa rapsituksia, huokaa syvään hmmmmmm', h: 'Stand still a little longer.' },
  { id: 25, e: 'Minni barks at the scouts who are trying to sell an advent calendar', t: 'Minni haukkuu partiolaisille, jotka koittavat myydä joulukalenteria', h: 'Two scouts with something to sell.' },
  { id: 26, e: 'Minni gets constipated on rainy days, because it is no fun to poop in the rain', t: 'Minnille tulee ummetus sateisina päivinä, sillä sateessa ei ole kiva kakata', h: 'Wait for a rainy day.' },
  { id: 27, e: 'Minni wakes up at full speed at once, and dashes to the food bowl when the alarm rings', t: 'Minni herää 100 lasissa heti, säntää ruokakipolle kun kello soi', h: 'Be awake at sunrise.' },
  { id: 28, e: 'Minni singes her whiskers on the oven door, because a good smell comes from the oven', t: 'Minni polttaa viiksikarvat uunin luukkuun koska uunista tulee hyvä tuoksu', h: 'Something smells good in an oven.' },
  { id: 29, e: 'Minni makes a racket in the morning to get food faster (she knows she is waking the others)', t: 'Minni mölyää aamulla jotta saisi ruokaa nopeammin (tietää herättävänsä muut)', h: 'Bark at dawn.' },
  { id: 30, e: 'You cannot knock on wood, because Minni thinks someone is at the door and barks', t: 'Ei voi koputtaa puuta, sillä Minni luulee jonkun olevan ovella ja haukkuu', h: 'Run into a tree.' },
  { id: 31, e: 'One day Minni found the moon on the wall and stared at it.', t: 'Yhtenä päivänä Minni löysi kuun seinältä ja tuijotti sitä.', h: 'A moon on a wall.' },
  { id: 32, e: 'Minni stares at the moon on the wall', t: 'Minni tuijottaa seinällä olevaa kuuta', h: 'The moon on the wall, once more.' },
  { id: 33, e: 'Minni ate all the medicine from the bag', t: 'Minni söi kaikki lääkkeet pussista', h: 'A paper bag from the pharmacy.' },
  { id: 34, e: 'Minni loves bunnies', t: 'Minni rakastaa pupuja', h: '' },
  { id: 35, e: 'Minni likes to chase friendly deer', t: 'Minni jahtaa mielellään ystävällisiä peuroja', h: '' },
  { id: 36, e: 'Minni is a rescue', t: 'Minni on rescue', h: '' },
  { id: 14, e: 'Minni is lovely all the same', t: 'Minni on kuitenkin ihana', h: 'Find all the others first.' }
];
const HABIT_LAST = 14;
// Which thing in the world belongs to which habit.
const HABIT_KINDS = {
  tissues: [1], cookpot: [3], trousers: [4], dog: [5], tv: [7], bowl: [10], cocoa: [13], basket: [15], rug: [16], armchair: [17],
  toy: [18], ball: [19], ducks: [20], dung: [21], sauna: [23], scouts: [25], oven: [28], moon: [31, 32], medbag: [33], crate: [36]
};

function buildHabits(env) {
  const { scene, W, P, flat, dark, ell } = env;
  const save = env.save;
  const HC = 230, rnd = Math.random;
  const found = new Set(save.habits), done = new Set(save.spots);
  const byId = {}; HABITS.forEach(h => { byId[h.id] = h; });
  const spots = new Map(), queue = [], loose = [];
  let scanT = 0, first = null, finaleT = 0, hinted = false;
  const HOUR = 3600e3;
  let sessionT = 0, sessionNeed = 150 + rnd() * 330;

  // ---------- small building helpers ----------
  const basic = (c, o) => new THREE.MeshBasicMaterial(Object.assign({ color: c }, o || {}));
  const mesh = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); return o; };
  const box = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
  const cyl = (r1, r2, h, m, x, y, z, n) => mesh(new THREE.CylinderGeometry(r1, r2, h, n || 8), m, x, y, z);
  const blob = (r, m, x, y, z) => mesh(new THREE.IcosahedronGeometry(r, 1), m, x, y, z);
  const glow = (c, s, add) => {
    const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: c, blending: add === false ? THREE.NormalBlending : THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    o.scale.setScalar(s); return o;
  };
  const shrink = (o, k) => { o.visible = k > 0.03; if (o.visible) o.scale.setScalar(k); };
  const puffs = (g, n, c, x, y, z) => { const a = []; for (let i = 0; i < n; i++) { const p = glow(c, 0.6, false); p.position.set(x, y, z); p.userData.o = [x, y, z]; g.add(p); a.push(p); } return a; };
  const movePuffs = (a, t, h, sp) => a.forEach((p, i) => {
    const k = (t * (sp || 0.3) + i / a.length) % 1, o = p.userData.o;
    p.position.set(o[0] + Math.sin(k * 5 + i) * 0.25, o[1] + k * h, o[2]); p.material.opacity = 0.4 * (1 - k); p.scale.setScalar(0.5 + k * 1.3);
  });
  const markMat = new THREE.SpriteMaterial({ map: W.glowTex, color: 0xffc46a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });

  // ---------- finding a habit ----------
  // Only the habit whose turn it is can be found. After it, nothing new turns up for hours or days.
  const armed = id => save.hNext === id;
  const kindOf = id => Object.keys(HABIT_KINDS).find(k => HABIT_KINDS[k].indexOf(id) >= 0) || null;
  function quietMs() { const r = rnd(); return (r < 0.55 ? 2 + rnd() * 6 : r < 0.85 ? 8 + rnd() * 22 : 36 + rnd() * 60) * HOUR; }
  function reveal(id, force) {
    if (found.has(id)) return false;
    if (!force && id !== save.hNext && id !== 2) return false;
    found.add(id); save.habits.push(id); queue.push(id);
    if (id === 1) save.nessuT = 0;
    save.hNext = 0; save.hSpot = null; save.hAt = Date.now() + quietMs();
    env.persist();
    return true;
  }
  function eligible(id) {
    if (found.has(id) || id === HABIT_LAST || id === 2) return false;
    if (id === 32) return found.has(31);
    if (id === 22) return found.has(10);
    if (id === 9) return env.party.length > 0;
    if (id === 34) return env.life.rabbits();
    if (id === 35) return env.life.deer();
    return true;
  }
  function placeSpot() {
    for (let i = 0; i < 14; i++) {
      const a = rnd() * TAU, d = 95 + rnd() * 75 - i * 3, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
      if (W.ground(x, z) > 1.5) { save.hSpotN = (save.hSpotN || 0) + 1; save.hSpot = { x, z, r: W.realm, rot: rnd() * TAU, n: save.hSpotN }; return true; }
    }
    return false;
  }
  function arm(id) {
    const start = !found.size && first && W.realm === 0;
    if (id == null) {
      if (found.size >= HABITS.length - 1) id = HABIT_LAST;
      else if (start) id = 1;
      else { const pool = HABITS.map(h => h.id).filter(eligible); if (!pool.length) return; id = pool[Math.floor(rnd() * pool.length)]; }
    }
    save.hNext = id; save.hArm = save.playT || 0; save.hSpot = null;
    if (kindOf(id)) {
      if (id === 1 && start) save.hSpot = { x: first.x, z: first.z, r: 0, rot: 0.6, n: 0 };
      else if (!placeSpot()) { save.hNext = 0; return; }
    }
    if (id === 11) fl.t = 25 + rnd() * 50;
    if (id === 26 && !wx.on) wx.t = Math.min(wx.t, 30 + rnd() * 60);
    env.persist();
  }
  function pace() {
    const id = save.hNext;
    if (!id) {
      if (found.size < HABITS.length && Date.now() >= (save.hAt || 0) && (sessionT > sessionNeed || !found.size) && !queue.length && !env.acting()) arm();
      return;
    }
    if (found.has(id)) { save.hNext = 0; return; }
    if (id === HABIT_LAST) return;
    if (kindOf(id)) {
      const h = save.hSpot;
      if (!h || h.r !== W.realm || (save.playT - save.hArm > 240 && Math.hypot(h.x - P.x, h.z - P.z) > 330)) { if (placeSpot()) save.hArm = save.playT; }
    } else if (save.playT - save.hArm > 480 || !eligible(id)) arm();   // it is not happening: let another one have its turn
  }
  function firstOpen(kind) { return HABIT_KINDS[kind].find(id => !found.has(id)); }

  // ---------- the things in the world ----------
  const BUILD = {
    crate(s) {
      const grey = flat(0xb8c0c8), dk = flat(0x5a626c);
      s.g.add(box(1.5, 0.08, 1.1, dk, 0, 0.04, 0));
      s.g.add(box(1.5, 1.0, 0.07, grey, 0, 0.55, -0.55)); s.g.add(box(1.5, 1.0, 0.07, grey, 0, 0.55, 0.55));
      s.g.add(box(0.07, 1.0, 1.1, grey, -0.75, 0.55, 0)); s.g.add(box(1.6, 0.08, 1.2, grey, 0, 1.09, 0)); s.g.add(box(0.5, 0.07, 0.12, dk, 0, 1.17, 0));
      const door = new THREE.Group(); door.position.set(0.75, 0.55, 0.55); door.rotation.y = 2.0;
      for (let i = 0; i < 5; i++) door.add(box(0.04, 0.95, 0.04, dk, 0, 0, -0.1 - i * 0.22));
      door.add(box(0.04, 0.05, 1.05, dk, 0, 0.47, -0.54)); door.add(box(0.04, 0.05, 1.05, dk, 0, -0.47, -0.54)); s.g.add(door);
      s.g.add(box(0.95, 0.06, 0.8, flat(0xc8443a), -0.1, 0.11, 0));
      s.heart = glow(0xff8fb8, 0.01); s.heart.position.set(0, 1.5, 0); s.g.add(s.heart);
      s.r = 3; s.pose = 'sniff'; s.dur = 3.4; s.hold = 3.2; s.next = 'sit'; s.nextDur = 16; s.col = 0.9;
      s.upd = (t) => { const k = s.state ? clamp(s.t / 2.5, 0, 1) : 0; s.heart.visible = k > 0.02; s.heart.scale.setScalar(0.01 + k * (1.7 + Math.sin(t * 3) * 0.2)); s.heart.position.y = 1.4 + k * 0.9; };
    },
    tissues(s) {
      s.g.add(box(0.7, 0.35, 0.45, flat(0x7fb8e8), 0, 0.18, 0));
      s.bits = []; const wm = flat(0xffffff);
      for (let i = 0; i < 6; i++) {
        const b = mesh(new THREE.ConeGeometry(0.17, 0.32, 4), wm);
        if (i === 0) b.position.set(0, 0.5, 0); else { const a = i * 1.3; b.position.set(Math.cos(a) * (0.5 + i * 0.13), 0.1, Math.sin(a) * (0.5 + i * 0.13)); b.rotation.set(1.4, a, 0.3); }
        s.g.add(b); s.bits.push(b);
      }
      s.r = 2.2; s.pose = 'eat'; s.snd = 'munch';
      s.upd = () => { if (s.state) s.bits.forEach((b, i) => shrink(b, clamp(1 - (s.t - 0.5 - i * 0.45) * 3, 0, 1))); };
    },
    cookpot(s) {
      const wood = flat(0x5a3e2c), iron = flat(0x2a2a30);
      for (let i = 0; i < 3; i++) { const l = cyl(0.11, 0.11, 1.3, wood, 0, 0.12, 0, 6); l.rotation.set(Math.PI / 2, 0, i * 1.05); l.rotation.order = 'ZXY'; s.g.add(l); }
      for (let i = 0; i < 3; i++) { const a = i * TAU / 3, p = cyl(0.04, 0.04, 2.4, iron, Math.cos(a) * 0.6, 1.1, Math.sin(a) * 0.6, 5); p.rotation.set(-Math.sin(a) * 0.5, 0, Math.cos(a) * 0.5); s.g.add(p); }
      s.g.add(mesh(new THREE.SphereGeometry(0.42, 10, 6, 0, TAU, Math.PI / 2, Math.PI / 2), iron, 0, 1.0, 0));
      s.g.add(cyl(0.4, 0.4, 0.05, flat(0xc8843a), 0, 0.98, 0, 10));
      s.flame = mesh(new THREE.ConeGeometry(0.28, 0.6, 5), basic(0xff9a3a), 0, 0.45, 0); s.g.add(s.flame);
      s.fg = glow(0xff8a3a, 2.4); s.fg.position.y = 0.5; s.g.add(s.fg);
      s.steam = puffs(s.g, 3, 0xffffff, 0, 1.1, 0);
      s.r = 3.4; s.pose = 'stare';
      s.upd = (t) => { s.flame.scale.y = 1 + Math.sin(t * 13) * 0.25; s.fg.scale.setScalar(2.2 + Math.sin(t * 9) * 0.4); movePuffs(s.steam, t, 1.6); };
    },
    trousers(s) {
      const wood = flat(0x6a4a34);
      s.g.add(cyl(0.07, 0.09, 2.5, wood, -1.7, 1.25, 0, 6)); s.g.add(cyl(0.07, 0.09, 2.5, wood, 1.7, 1.25, 0, 6));
      s.g.add(box(3.4, 0.03, 0.03, flat(0xe8e2d6), 0, 2.4, 0));
      s.hang = [];
      const tr = new THREE.Group(), blue = flat(0x3a5a9a); tr.position.set(-0.5, 2.38, 0);
      tr.add(box(0.7, 0.3, 0.08, blue, 0, -0.15, 0)); tr.add(box(0.3, 1.0, 0.08, blue, -0.2, -0.8, 0)); tr.add(box(0.3, 1.0, 0.08, blue, 0.2, -0.8, 0));
      const sh = new THREE.Group(), red = flat(0xc8443a); sh.position.set(0.75, 2.38, 0);
      sh.add(box(0.7, 0.8, 0.07, red, 0, -0.4, 0)); sh.add(box(0.28, 0.3, 0.07, red, -0.48, -0.18, 0)); sh.add(box(0.28, 0.3, 0.07, red, 0.48, -0.18, 0));
      s.g.add(tr); s.g.add(sh); s.hang.push(tr, sh);
      s.r = 3; s.pose = 'excited';
      s.upd = (t) => s.hang.forEach((h, i) => { h.rotation.x = Math.sin(t * (s.state ? 7 : 1.8) + i) * (s.state && s.t < 5 ? 0.45 : 0.14); });
    },
    dog(s) {
      s.c = env.makeCritter('dog', W.hashI(Math.round(s.x), Math.round(s.z), 51)); s.g.add(s.c.g);
      s.r = 6.5; s.pose = 'scared'; s.hold = 2.2; s.noFace = false;
      s.on = () => { const d = Math.hypot(P.x - s.x, P.z - s.z) || 1; env.shove((P.x - s.x) / d, (P.z - s.z) / d, 9); Sfx.whine(); setTimeout(() => Sfx.woof(), 700); };
      s.upd = (t) => {
        s.g.rotation.y = Math.atan2(P.x - s.x, P.z - s.z);
        env.poseCritter(s.c, 0, t * 6, true); if (s.c.tail) s.c.tail.rotation.z = Math.sin(t * 14) * 0.6;
        s.c.g.rotation.x = s.state && s.t < 6 ? 0.28 : 0; s.c.g.position.y = s.state && s.t < 6 ? Math.abs(Math.sin(t * 7)) * 0.18 : 0;
      };
    },
    tv(s) {
      const wood = flat(0x5a3e2c);
      s.g.add(box(1.4, 1.05, 0.85, wood, 0, 1.15, 0));
      for (const x of [-0.55, 0.55]) for (const z of [-0.3, 0.3]) s.g.add(cyl(0.04, 0.03, 0.65, wood, x, 0.32, z, 5));
      s.g.add(box(1.02, 0.36, 0.02, basic(0x8fd0ff), -0.1, 1.36, 0.43)); s.g.add(box(1.02, 0.4, 0.02, basic(0xe8c98a), -0.1, 0.98, 0.43));
      s.g.add(mesh(new THREE.CircleGeometry(0.09, 10), basic(0xfff2b8), 0.2, 1.42, 0.445));
      s.an = [];
      for (let i = 0; i < 2; i++) { const a = new THREE.Group(), m = basic(0x4a3220); a.add(box(0.2, 0.1, 0.01, m, 0, 0.1, 0)); a.add(box(0.05, 0.14, 0.01, m, 0.1, 0.2, 0)); a.add(box(0.04, 0.1, 0.01, m, -0.07, 0.02, 0)); a.add(box(0.04, 0.1, 0.01, m, 0.07, 0.02, 0)); a.position.z = 0.45; s.g.add(a); s.an.push(a); }
      s.g.add(cyl(0.05, 0.05, 0.06, flat(0xd8d2c2), 0.56, 1.35, 0.43, 8)); s.g.add(cyl(0.05, 0.05, 0.06, flat(0xd8d2c2), 0.56, 1.1, 0.43, 8));
      for (const sd of [-1, 1]) { const a = cyl(0.015, 0.015, 0.9, flat(0x9aa0a8), sd * 0.2, 2.05, 0, 4); a.rotation.z = -sd * 0.45; s.g.add(a); }
      const gl = glow(0xbfe0ff, 3); gl.position.set(0, 1.2, 0.8); s.g.add(gl);
      s.r = 3.6; s.pose = 'stare'; s.dur = 14;
      s.on = () => { s.actTo = { x: s.x + Math.sin(s.info.rot) * 2.6, z: s.z + Math.cos(s.info.rot) * 2.6 }; s.rate = 2.2; };
      s.upd = (t) => s.an.forEach((a, i) => { const k = (t * 0.07 + i * 0.5) % 1; a.position.x = -0.1 + (k - 0.5) * 0.85; a.position.y = 0.82 + Math.abs(Math.sin(t * 3 + i)) * 0.02; });
    },
    bowl(s) {
      s.g.add(cyl(0.45, 0.32, 0.24, flat(0xc8443a), 0, 0.12, 0, 10));
      s.food = cyl(0.38, 0.38, 0.1, flat(0x7a4a2a), 0, 0.22, 0, 10); s.g.add(s.food);
      s.r = 1.9; s.pose = 'eat'; s.snd = 'munch'; s.dur = 3;
      s.upd = () => { if (s.state) shrink(s.food, clamp(1 - (s.t - 0.25) * 1.5, 0, 1)); };
    },
    cocoa(s) {
      s.g.add(cyl(0.55, 0.62, 0.7, flat(0x6a4a34), 0, 0.35, 0, 8)); s.g.add(cyl(0.5, 0.5, 0.03, flat(0xd8b88a), 0, 0.71, 0, 8));
      s.g.add(cyl(0.2, 0.17, 0.32, flat(0xf0e6d8), 0, 0.88, 0, 10)); s.g.add(cyl(0.205, 0.2, 0.08, flat(0xc8443a), 0, 0.86, 0, 10));
      const h = mesh(new THREE.TorusGeometry(0.1, 0.03, 4, 8), flat(0xf0e6d8), 0.24, 0.88, 0); s.g.add(h);
      s.drink = cyl(0.17, 0.17, 0.02, flat(0x5a321a), 0, 1.03, 0, 10); s.g.add(s.drink);
      s.steam = puffs(s.g, 3, 0xffffff, 0, 1.1, 0);
      s.r = 2.1; s.pose = 'sniff'; s.snd = 'lap';
      s.upd = (t) => { movePuffs(s.steam, t, 1.1, 0.4); if (s.state) s.drink.position.y = 1.03 - clamp((s.t - 0.6) * 0.07, 0, 0.26); };
    },
    basket(s) {
      s.g.add(cyl(0.6, 0.48, 0.55, flat(0xc8a868), 0, 0.28, 0, 9));
      s.cl = [];
      [0x3a5a9a, 0xc8443a, 0xf0ebe2, 0x4f9a6a, 0xe8b83a, 0x8a6ab0, 0xf0ebe2].forEach((c, i) => {
        const b = box(0.55, 0.12, 0.4, flat(c), (i % 2 - 0.5) * 0.2, 0.55 + i * 0.11, 0); b.rotation.y = i;
        const a = i * 0.9 + 0.4, d = 1.2 + (i % 3) * 0.7;
        b.userData = { from: b.position.clone(), to: new THREE.Vector3(Math.cos(a) * d, 0.07, Math.sin(a) * d), ry: i * 2.1 };
        s.g.add(b); s.cl.push(b);
      });
      s.r = 2.4; s.pose = 'excited';
      s.upd = () => { if (s.state) s.cl.forEach((b, i) => { const k = clamp((s.t - 0.3 - i * 0.22) * 1.6, 0, 1), u = b.userData; b.position.lerpVectors(u.from, u.to, k); b.position.y += Math.sin(k * Math.PI) * 1.3; b.rotation.y = i + k * u.ry; }); };
    },
    rug(s) {
      s.rug = new THREE.Group(); s.rug.rotation.y = s.info.rot;
      s.rug.add(box(2.4, 0.06, 1.5, flat(0xb8322a), 0, 0.04, 0)); s.rug.add(box(2.1, 0.07, 1.2, flat(0xd8584a), 0, 0.04, 0)); s.rug.add(box(0.5, 0.08, 0.5, flat(0xf0dca8), 0, 0.04, 0));
      s.g.add(s.rug);
      s.r = 2.3; s.pose = 'eat'; s.hold = 3;
      s.on = () => {
        const d = Math.hypot(P.x - s.x, P.z - s.z) || 1, ux = (P.x - s.x) / d, uz = (P.z - s.z) / d;
        s.to = new THREE.Vector3(ux * 3.4, 0, uz * 3.4); s.actTo = { x: P.x + ux * 3.4, z: P.z + uz * 3.4 }; s.rate = 1.1;
      };
      s.upd = (t, dt) => { if (s.state && s.to && s.t < 4.5) { s.rug.position.lerp(s.to, Math.min(1, dt * 1.1)); s.rug.rotation.z = Math.sin(t * 20) * 0.02; } };
    },
    armchair(s) {
      const y = flat(0xe8b83a), y2 = flat(0xcf9f2c), leg = flat(0x3a2a20);
      s.g.add(box(2.0, 0.45, 1.8, y, 0, 0.55, 0)); s.g.add(box(2.0, 1.2, 0.35, y2, 0, 1.25, -0.75));
      for (const sd of [-1, 1]) { s.g.add(box(0.32, 0.6, 1.8, y2, sd * 1.0, 0.95, 0)); for (const z of [-0.7, 0.7]) s.g.add(cyl(0.06, 0.05, 0.34, leg, sd * 0.85, 0.17, z, 5)); }
      s.g.add(box(0.9, 0.42, 0.9, flat(0xc8443a), 0.2, 0.38, 1.9)); for (const sd of [-1, 1]) s.g.add(cyl(0.05, 0.04, 0.18, leg, 0.2 + sd * 0.3, 0.09, 1.9, 5));
      s.r = 3; s.pose = 'lie'; s.hold = 3; s.dur = 40; s.noFace = true;
      s.on = () => { s.actTo = { x: s.x, z: s.z }; s.rate = 1.6; s.lift = 0.78; s.yaw = s.info.rot; };
    },
    toy(s) {
      s.toy = new THREE.Group(); const m = flat(0x4fb8b0);
      s.toy.add(blob(0.2, m, 0, 0, 0)); s.toy.add(blob(0.14, m, 0, 0.05, 0.24));
      for (const sd of [-1, 1]) { s.toy.add(box(0.06, 0.26, 0.04, m, sd * 0.07, 0.24, 0.24)); s.toy.add(box(0.07, 0.07, 0.2, flat(0xf0ebe2), sd * 0.14, -0.08, -0.05)); }
      s.toy.position.set(s.x, s.y + 0.2, s.z); scene.add(s.toy); s.extra = [s.toy];
      s.r = 2; s.pose = 'shake'; s.dur = 2.4; s.hold = 3.4; s.next = 'sit'; s.nextDur = 5;
      s.on = () => Sfx.growl();
      s.upd = (t) => {
        if (s.state && s.t < 2.4) { const f = env.mouth(); s.toy.position.set(f.x + Math.cos(P.yaw) * Math.sin(t * 26) * 0.3, f.y - 0.1, f.z - Math.sin(P.yaw) * Math.sin(t * 26) * 0.3); s.toy.rotation.z = Math.sin(t * 26) * 0.9; }
        else if (s.state && !s.dropped) { s.dropped = true; const f = env.mouth(); s.toy.position.set(f.x, W.ground(f.x, f.z) + 0.2, f.z); s.toy.rotation.z = 1.3; }
      };
    },
    ball(s) {
      s.ball = new THREE.Group(); s.ball.add(blob(0.3, flat(0xd8443a), 0, 0, 0)); s.ball.add(cyl(0.305, 0.305, 0.1, flat(0xf7f0e6), 0, 0, 0, 10));
      s.bx = s.x; s.bz = s.z; s.by = s.y + 0.3; s.v = null;
      s.ball.position.set(s.bx, s.by, s.bz); scene.add(s.ball); s.extra = [s.ball];
      s.r = 4.5; s.pose = 'sit'; s.hold = 3;
      s.on = () => { const d = Math.hypot(P.x - s.x, P.z - s.z) || 1; s.v = { x: -(P.x - s.x) / d * 8, y: 8, z: -(P.z - s.z) / d * 8 }; Sfx.jump(); };
      s.upd = (t, dt) => {
        if (!s.v) return;
        s.v.y -= 20 * dt; s.bx += s.v.x * dt; s.bz += s.v.z * dt; s.by += s.v.y * dt;
        const g = Math.max(W.ground(s.bx, s.bz), -0.6) + 0.3;
        if (s.by < g) { s.by = g; if (Math.abs(s.v.y) > 2) { s.v.y = -s.v.y * 0.55; s.v.x *= 0.7; s.v.z *= 0.7; Sfx.step(); } else { s.v.y = 0; s.v.x *= 0.96; s.v.z *= 0.96; if (Math.hypot(s.v.x, s.v.z) < 0.2) s.v = null; } }
        s.ball.position.set(s.bx, s.by, s.bz); s.ball.rotation.x += dt * 6; s.face = { x: s.bx, z: s.bz };
      };
    },
    ducks(s) {
      s.extra = []; s.d = [];
      for (let i = 0; i < 4; i++) {
        const g = new THREE.Group(), m = flat(i ? 0xf2d24a : 0xf7f0e6), sc = i ? 0.55 : 1;
        const b = ell(0.3, 1, 0.8, 1.4, m); b.position.y = 0.34; g.add(b);
        g.add(blob(0.17, m, 0, 0.66, 0.3)); g.add(box(0.1, 0.05, 0.16, flat(0xe8843a), 0, 0.63, 0.5));
        g.add(mesh(new THREE.ConeGeometry(0.12, 0.25, 4), m, 0, 0.5, -0.42));
        g.scale.setScalar(sc); scene.add(g); s.extra.push(g); s.d.push(g);
      }
      s.dir = 1; s.u = 0; s.ax = Math.sin(s.info.rot); s.az = Math.cos(s.info.rot); s.stop = 0;
      s.r = 2.5; s.pose = 'look'; s.hold = 2.6; s.dur = 4;
      s.at = () => ({ x: s.x + s.ax * s.u, z: s.z + s.az * s.u });
      s.on = () => { s.stop = 5; Sfx.quack(); setTimeout(() => Sfx.quack(), 500); setTimeout(() => Sfx.quack(), 1400); };
      s.upd = (t, dt) => {
        s.stop -= dt;
        if (s.stop <= 0) { s.u += s.dir * 1.5 * dt; if (Math.abs(s.u) > 9) s.dir = -s.dir; const nx = s.x + s.ax * (s.u + s.dir), nz = s.z + s.az * (s.u + s.dir); if (W.ground(nx, nz) < 0.3) s.dir = -s.dir; }
        s.d.forEach((g, i) => {
          const u = s.u - s.dir * i * (s.stop > 0 ? 0.5 : 0.9), x = s.x + s.ax * u, z = s.z + s.az * u;
          g.position.set(x, Math.max(W.ground(x, z), -0.1) + (s.stop > 0 ? 0 : Math.abs(Math.sin(t * 9 + i)) * 0.05), z);
          g.rotation.y = s.stop > 0 ? Math.atan2(P.x - x, P.z - z) : s.info.rot + (s.dir < 0 ? Math.PI : 0); g.rotation.z = s.stop > 0 ? 0 : Math.sin(t * 9 + i) * 0.12;
        });
      };
    },
    dung(s) {
      const m = flat(0x5a3e22); s.bits = [blob(0.2, m, 0, 0.52, 0), blob(0.3, m, 0, 0.32, 0), blob(0.42, m, 0, 0.1, 0)];
      s.bits.forEach(b => { b.scale.y = 0.6; s.g.add(b); });
      s.fl = [blob(0.03, dark(0x1a1410), 0, 0, 0), blob(0.03, dark(0x1a1410), 0, 0, 0)]; s.fl.forEach(f => s.g.add(f));
      s.r = 1.9; s.pose = 'eat'; s.snd = 'munch';
      s.upd = (t) => {
        s.fl.forEach((f, i) => f.position.set(Math.cos(t * 5 + i * 3) * 0.5, 0.7 + Math.sin(t * 7 + i) * 0.2, Math.sin(t * 5 + i * 3) * 0.5));
        if (s.state) s.bits.forEach((b, i) => { const k = clamp(1 - (s.t - 0.5 - i * 0.7) * 2, 0, 1); b.visible = k > 0.03; if (b.visible) b.scale.set(k, k * 0.6, k); });
      };
    },
    sauna(s) {
      const wood = flat(0x8a5a34), wood2 = flat(0x6f4628), roof = flat(0x3a2e2a);
      s.g.add(box(4.4, 3.2, 3.4, wood, 0, 0.9, 0));
      for (let i = 0; i < 4; i++) s.g.add(box(4.5, 0.06, 3.5, wood2, 0, 0.3 + i * 0.62, 0));
      const rf = mesh(new THREE.ConeGeometry(3.5, 1.6, 4), roof, 0, 3.3, 0); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.82; s.g.add(rf);
      s.g.add(box(0.55, 1.3, 0.55, flat(0x8a8a92), 1.2, 3.5, -0.5));
      s.g.add(box(1.0, 1.8, 0.08, wood2, 0.9, 0.9, 1.72)); s.g.add(box(0.08, 0.08, 0.1, flat(0x2a2a30), 0.55, 0.95, 1.78));
      s.g.add(box(0.8, 0.65, 0.08, basic(0xffc86a), -1.1, 1.5, 1.72));
      const gl = glow(0xffb85a, 3.2); gl.position.set(-1.1, 1.5, 2.1); s.g.add(gl);
      s.g.add(box(1.8, 0.12, 0.5, wood2, -1.0, 0.5, 2.1)); for (const x of [-1.7, -0.3]) s.g.add(box(0.12, 0.5, 0.4, wood2, x, 0.25, 2.1));
      s.g.add(cyl(0.22, 0.18, 0.36, flat(0x9aa0a8), 0.1, 0.18, 2.3, 8));
      s.smoke = puffs(s.g, 4, 0xd8d8e0, 1.2, 4.2, -0.5);
      s.col = 2.9; s.r = 7; s.pose = 'howl'; s.dur = 6; s.hold = 3.2;
      s.on = () => { s.actTo = { x: s.x + Math.sin(s.info.rot) * 4.6, z: s.z + Math.cos(s.info.rot) * 4.6 }; s.rate = 1.6; Sfx.howl(); setTimeout(() => Sfx.howl(), 2600); };
      s.upd = (t) => movePuffs(s.smoke, t, 4, 0.16);
    },
    scouts(s) {
      s.sc = [];
      [[-0.6, 0x7a8a4a, 0xf0c8a0], [0.6, 0x5a7a9a, 0xe0b088]].forEach(([x, c, skin], i) => {
        const g = new THREE.Group(), m = flat(c);
        g.add(box(0.2, 0.75, 0.22, flat(0x3a3a48), -0.13, 0.38, 0)); g.add(box(0.2, 0.75, 0.22, flat(0x3a3a48), 0.13, 0.38, 0));
        g.add(cyl(0.24, 0.3, 0.85, m, 0, 1.15, 0, 8)); g.add(blob(0.22, flat(skin), 0, 1.82, 0));
        g.add(cyl(0.25, 0.25, 0.1, flat(0x3a5a3a), 0, 2.0, 0, 8)); g.add(cyl(0.34, 0.34, 0.03, flat(0x3a5a3a), 0, 1.96, 0.08, 8));
        const sc = mesh(new THREE.ConeGeometry(0.2, 0.3, 4), flat(i ? 0xe8b83a : 0x3a6ac8), 0, 1.5, 0.2); sc.rotation.x = Math.PI; g.add(sc);
        for (const sd of [-1, 1]) g.add(box(0.1, 0.6, 0.12, m, sd * 0.32, 1.2, 0.12));
        if (i === 0) { const cal = new THREE.Group(); cal.add(box(0.6, 0.8, 0.04, flat(0xc8322a), 0, 0, 0)); cal.add(box(0.48, 0.5, 0.05, flat(0xf7f0e6), 0, -0.08, 0)); cal.add(mesh(new THREE.ConeGeometry(0.14, 0.26, 4), flat(0x2f7a4a), 0, 0.02, 0.03)); for (let k = 0; k < 6; k++) cal.add(box(0.1, 0.1, 0.06, flat(k % 2 ? 0xc8322a : 0xe8b83a), -0.16 + (k % 3) * 0.16, -0.14 - Math.floor(k / 3) * 0.14, 0)); cal.position.set(0, 1.2, 0.36); g.add(cal); }
        g.position.x = x; s.g.add(g); s.sc.push(g);
      });
      s.r = 5.5; s.pose = 'bark'; s.hold = 2.6; s.dur = 4; s.facesMinni = true;
      s.on = () => { s.g.rotation.y = Math.atan2(P.x - s.x, P.z - s.z); env.autoBark(4); };
      s.upd = (t) => s.sc.forEach((g, i) => { const k = s.state ? clamp(s.t * 0.9, 0, 1) : 0; g.position.z = -k * 1.2; g.position.y = s.state && s.t < 3 ? Math.abs(Math.sin(t * 9 + i)) * 0.18 : 0; g.rotation.z = Math.sin(t * 1.3 + i * 2) * 0.03; });
    },
    oven(s) {
      const stone = flat(0x9a948a), clay = flat(0xc8a07a);
      s.g.add(box(2.4, 1.0, 2.2, stone, 0, 0.35, 0));
      s.g.add(mesh(new THREE.SphereGeometry(1.1, 10, 6, 0, TAU, 0, Math.PI / 2), clay, 0, 0.85, 0));
      s.g.add(box(0.8, 0.5, 0.1, basic(0xff8a3a), 0, 1.12, 1.04)); s.g.add(box(1.0, 0.1, 0.16, stone, 0, 1.42, 1.06));
      s.g.add(cyl(0.2, 0.24, 0.9, stone, 0, 2.2, -0.3, 7));
      s.fg = glow(0xff8a3a, 2.6); s.fg.position.set(0, 1.1, 1.4); s.g.add(s.fg);
      s.g.add(cyl(0.32, 0.32, 0.12, flat(0xd8a85a), 0.7, 0.92, 0.75, 8));
      s.smell = puffs(s.g, 3, 0xffe6b0, 0, 1.3, 1.2);
      s.col = 1.5; s.r = 3.6; s.pose = 'sniff'; s.dur = 1.5; s.hold = 3.2; s.next = 'scared'; s.nextDur = 3;
      s.on = () => { s.actTo = { x: s.x + Math.sin(s.info.rot) * 2.3, z: s.z + Math.cos(s.info.rot) * 2.3 }; s.rate = 3; };
      s.upd = (t) => {
        s.fg.scale.setScalar(2.4 + Math.sin(t * 8) * 0.4); movePuffs(s.smell, t, 1.4, 0.35);
        if (s.state && !s.burnt && s.t > 1.5) { s.burnt = true; const d = Math.hypot(P.x - s.x, P.z - s.z) || 1; env.shove((P.x - s.x) / d, (P.z - s.z) / d, 8); Sfx.whine(); s.fg.scale.setScalar(5); }
      };
    },
    moon(s) {
      const pl = flat(0xd8d2c2), pl2 = flat(0xbdb6a6);
      s.g.add(box(3.8, 3.2, 0.36, pl, 0, 1.3, 0)); s.g.add(box(1.3, 0.5, 0.36, pl, -1.0, 3.1, 0)); s.g.add(box(0.7, 0.3, 0.36, pl2, 0.9, 3.0, 0)); s.g.add(box(4.0, 0.2, 0.5, pl2, 0, 0.05, 0));
      for (const sd of [-1, 1]) {
        const disc = (r, c, x, y, z) => { const o = mesh(new THREE.CircleGeometry(r, 20), basic(c), x, y, z); o.rotation.y = sd < 0 ? Math.PI : 0; s.g.add(o); };
        disc(0.6, 0xfff2b8, sd * 0.2, 1.9, sd * 0.19);
        for (const [x, y, r] of [[-0.15, 2.05, 0.12], [0.2, 1.75, 0.09], [-0.1, 1.6, 0.06]]) disc(r, 0xe6d49a, sd * (0.2 + x), y, sd * 0.2);
        const gl = glow(0xfff2b8, 3.4); gl.position.set(sd * 0.2, 1.9, sd * 0.6); s.g.add(gl);
      }
      s.r = 4.2; s.pose = 'stare'; s.dur = 12;
    },
    medbag(s) {
      const bag = new THREE.Group(); bag.add(box(0.5, 0.65, 0.3, flat(0xf7f0e6), 0, 0, 0)); bag.add(box(0.26, 0.08, 0.02, flat(0x2f9a5a), 0, 0.05, 0.16)); bag.add(box(0.08, 0.26, 0.02, flat(0x2f9a5a), 0, 0.05, 0.16));
      bag.rotation.z = 1.35; bag.position.set(0, 0.16, 0); s.g.add(bag);
      s.bits = [];
      for (let i = 0; i < 7; i++) { const p = cyl(0.045, 0.045, 0.16, flat(i % 2 ? 0xf0a0b0 : 0xffffff), 0.5 + (i % 4) * 0.2, 0.05, -0.3 + Math.floor(i / 4) * 0.35 + (i % 2) * 0.1, 6); p.rotation.set(Math.PI / 2, 0, i); p.rotation.order = 'YXZ'; s.g.add(p); s.bits.push(p); }
      s.g.add(box(0.4, 0.02, 0.22, flat(0xb8c0c8), 0.6, 0.02, 0.4));
      s.r = 2; s.pose = 'eat'; s.snd = 'munch';
      s.upd = () => { if (s.state) s.bits.forEach((b, i) => shrink(b, clamp(1 - (s.t - 0.4 - i * 0.3) * 3, 0, 1))); };
    }
  };

  function spotInfo(a, b) {
    if (W.hash(a, b, 41) > 0.3) return null;
    const r = mulberry32(W.hashI(a, b, 42));
    return { id: W.realm + ':h:' + a + ':' + b, x: (a + 0.15 + 0.7 * r()) * HC, z: (b + 0.15 + 0.7 * r()) * HC, pick: r(), rot: r() * TAU };
  }
  function pickKind(info) {
    if (info.kind) return info.kind;
    const loaded = new Set(); for (const s of spots.values()) loaded.add(s.kind);
    // away from the one whose turn it is, only things already found stand around, as scenery
    const pool = Object.keys(HABIT_KINDS).filter(k => !loaded.has(k) && firstOpen(k) == null);
    return pool.length ? pool[Math.floor(info.pick * pool.length) % pool.length] : null;
  }
  const NOROT = { rug: 1, toy: 1, ball: 1, ducks: 1 }, UPRIGHT = { sauna: 1, moon: 1, scouts: 1, trousers: 1, tv: 1, oven: 1, armchair: 1, cookpot: 1, dog: 1, cocoa: 1 };
  const up = new THREE.Vector3(0, 1, 0), nrm = new THREE.Vector3();
  // the flattest dry spot close to where the thing was meant to be
  function settle(info) {
    let best = [info.x, info.z, W.ground(info.x, info.z)], bs = 1e9;
    if (info.fixed) return best;
    for (let i = 0; i < 8; i++) {
      const a = i * 0.9, d = i ? 3 + i * 2 : 0, x = info.x + Math.cos(a) * d, z = info.z + Math.sin(a) * d, g = W.ground(x, z);
      if (g < 1.2) continue;
      const sl = Math.abs(W.ground(x + 1.6, z) - W.ground(x - 1.6, z)) + Math.abs(W.ground(x, z + 1.6) - W.ground(x, z - 1.6));
      if (sl < bs) { bs = sl; best = [x, z, g]; }
    }
    return best;
  }
  function addSpot(info) {
    const kind = pickKind(info); if (!kind) return;
    const at = settle(info);
    const s = { info, kind, x: at[0], z: at[1], y: at[2], g: new THREE.Group(), state: 0, t: 0, r: 2.5, pose: 'sit', extra: null };
    // lean with the ground so flat things do not sink into a slope
    const k = UPRIGHT[kind] ? 0.3 : 1, g = (x, z) => W.ground(s.x + x, s.z + z);
    nrm.set(-(g(1, 0) - g(-1, 0)) / 2 * k, 1, -(g(0, 1) - g(0, -1)) / 2 * k).normalize();
    s.g.position.set(s.x, s.y, s.z); s.g.quaternion.setFromUnitVectors(up, nrm);
    if (!NOROT[kind]) s.g.rotateY(info.rot);
    BUILD[s.kind](s);
    if (info.live) { s.mark = new THREE.Sprite(markMat); scene.add(s.mark); }
    scene.add(s.g); spots.set(info.id, s);
  }
  function dropSpot(s) {
    const bin = n => { if (n.geometry && !n.isSprite) n.geometry.dispose(); };
    scene.remove(s.g); s.g.traverse(bin); if (s.mark) scene.remove(s.mark);
    if (s.extra) s.extra.forEach(o => { scene.remove(o); o.traverse(bin); });
    spots.delete(s.info.id);
  }
  function trigger(s, playing) {
    s.state = 1; s.t = 0;
    const id = firstOpen(s.kind), fresh = !!s.info.live && id != null && reveal(id);
    if (fresh) { done.add(s.info.id); save.spots.push(s.info.id); if (save.spots.length > 500) save.spots.splice(0, 100); }
    if (s.mark) { scene.remove(s.mark); s.mark = null; }
    if (s.on) s.on();
    if (s.snd) Sfx[s.snd]();
    const p = s.at ? s.at() : s;
    env.act(s.pose, { hold: fresh ? (s.hold || 2.6) : 0.6, dur: s.dur || 7, face: s.noFace ? null : { x: p.x, z: p.z }, to: s.actTo, rate: s.rate, lift: s.lift, yaw: s.yaw, next: s.next, nextDur: s.nextDur });
  }

  // ---------- rain ----------
  const RN = 320, rainPos = new Float32Array(RN * 6), rainGeo = new THREE.BufferGeometry();
  for (let i = 0; i < RN; i++) { rainPos[i * 6] = (rnd() - 0.5) * 60; rainPos[i * 6 + 1] = rnd() * 34; rainPos[i * 6 + 2] = (rnd() - 0.5) * 60; }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: 0xcfe2ff, transparent: true, opacity: 0, depthWrite: false });
  const rain = new THREE.LineSegments(rainGeo, rainMat); rain.frustumCulled = false; rain.visible = false; scene.add(rain);
  const wx = { on: false, t: 150 + rnd() * 110, level: 0, wet: 0 };
  function updateRain(dt, playing) {
    if (playing) { wx.t -= dt; if (wx.t <= 0) { wx.on = !wx.on; wx.t = wx.on ? 65 + rnd() * 30 : 210 + rnd() * 200; } }
    wx.level += ((wx.on ? 1 : 0) - wx.level) * Math.min(1, dt * 0.5);
    rain.visible = wx.level > 0.02; Sfx.rain(wx.level);
    if (!rain.visible) return;
    rainMat.opacity = wx.level * 0.55;
    const c = env.cam.pos, a = rainPos;
    for (let i = 0; i < RN * 6; i += 6) {
      a[i + 1] -= 40 * dt;
      let d = a[i] - c.x; if (d > 30) a[i] -= 60; else if (d < -30) a[i] += 60;
      d = a[i + 2] - c.z; if (d > 30) a[i + 2] -= 60; else if (d < -30) a[i + 2] += 60;
      if (a[i + 1] < c.y - 10) a[i + 1] += 34; else if (a[i + 1] > c.y + 26) a[i + 1] -= 34;
      a[i + 3] = a[i] + 0.12; a[i + 4] = a[i + 1] + 1.1; a[i + 5] = a[i + 2];
    }
    rainGeo.attributes.position.needsUpdate = true;
  }

  // ---------- a fly, a rag, and what the tissues turn into ----------
  const fly = new THREE.Group(); fly.add(blob(0.07, dark(0x1a1410), 0, 0, 0));
  for (const sd of [-1, 1]) fly.add(box(0.14, 0.01, 0.07, basic(0xdfe8ff, { transparent: true, opacity: 0.7 }), sd * 0.09, 0.04, 0));
  fly.visible = false; scene.add(fly);
  const fl = { t: 85 + rnd() * 50, on: 0, hit: false };
  function updateFly(t, dt, playing) {
    if (!fl.on) {
      if (playing && armed(11)) fl.t -= dt;
      if (fl.t <= 0 && armed(11) && playing && P.onGround && !P.swim && !env.acting() && env.day() > 0.5) { fl.on = 0.001; fl.hit = false; fly.visible = true; Sfx.buzz(); }
      return;
    }
    fl.on += dt;
    const m = env.mouth(), k = clamp(1 - fl.on / 1.3, 0, 1), a = t * 9, far = fl.on > 4 ? (fl.on - 4) * 6 : 0;
    fly.position.set(m.x + Math.sin(P.yaw) * (k * 5 + 0.3) + Math.sin(a) * (0.25 + far), m.y + 0.1 + Math.sin(a * 1.7) * 0.2 + far * 0.6, m.z + Math.cos(P.yaw) * (k * 5 + 0.3) + Math.cos(a * 1.3) * (0.25 + far));
    if (!fl.hit && fl.on > 1.3) {
      fl.hit = true; const fresh = reveal(11);
      env.act('scared', { hold: fresh ? 2 : 0.5, dur: 3 }); env.shove(-Math.sin(P.yaw), -Math.cos(P.yaw), 8); Sfx.whine();
    }
    if (fl.on > 6) { fl.on = 0; fly.visible = false; fl.t = 260 + rnd() * 260; }
  }
  function leave(o, life) { scene.add(o); loose.push({ o, life: life || 90 }); }
  function dropRag() {
    const g = new THREE.Group(); g.add(box(0.9, 0.05, 0.7, flat(0x7a9ab8), 0, 0.04, 0)); g.add(box(0.5, 0.07, 0.4, flat(0x9ab8d0), 0.1, 0.06, 0.05));
    g.position.set(P.x, P.y, P.z); g.rotation.y = rnd() * 6; leave(g, 120);
  }
  function dropPile() {
    const g = new THREE.Group(), m = flat(0xf0ebe2);
    for (let i = 0; i < 3; i++) { const b = blob(0.11 - i * 0.02, m, (i - 1) * 0.12, 0.07, (i % 2) * 0.1); b.scale.y = 0.7; g.add(b); }
    g.position.set(P.x - Math.sin(P.yaw) * 0.9, P.y, P.z - Math.cos(P.yaw) * 0.9); leave(g, 150);
  }

  // ---------- the last one ----------
  const hearts = [];
  function finale() {
    reveal(HABIT_LAST, true);
    for (let i = 0; i < 14; i++) { const h = glow(0xff8fb8, 1); h.userData = { a: i * 0.45, v: 1.2 + rnd() * 1.4, r: 0.8 + rnd() * 1.6, t: -i * 0.18 }; scene.add(h); hearts.push(h); }
    env.act('excited', { hold: 0, dur: 5, next: 'sit', nextDur: 20 }); env.partyHop();
  }
  function updateHearts(t, dt) {
    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i], u = h.userData; u.t += dt;
      if (u.t < 0) { h.visible = false; continue; }
      h.visible = true; h.position.set(P.x + Math.cos(u.a + u.t) * u.r, P.y + 1 + u.t * u.v, P.z + Math.sin(u.a + u.t) * u.r);
      h.material.opacity = clamp(1 - u.t / 7, 0, 1); h.scale.setScalar(0.8 + Math.sin(u.t * 3 + i) * 0.2);
      if (u.t > 7) { scene.remove(h); hearts.splice(i, 1); }
    }
  }

  // ---------- every frame ----------
  let idleT = 0, idleCd = 12, idleDone = false, rainIn = 0, prevTime = save.time, bumpCd = 0;
  function idleHabit() {
    if (armed(8)) { reveal(8); dropRag(); env.act('circle', { dur: 2.8, next: 'lie', nextDur: 40 }); return; }
    if (armed(9) && env.party.length) {
      const f = env.party[0], d = Math.hypot(P.x - f.x, P.z - f.z) || 1;
      reveal(9); env.act('lick', { dur: 6, face: { x: f.x, z: f.z }, to: { x: f.x + (P.x - f.x) / d * 1.7, z: f.z + (P.z - f.z) / d * 1.7 }, rate: 1.5 }); Sfx.lap(); f.hop = 1; return;
    }
    if (armed(22)) { reveal(22); env.act('lick', { dur: 7 }); Sfx.lap(); return; }
    if (armed(24)) { reveal(24); env.act('roll', { dur: 5.5, next: 'lie', nextDur: 30 }); setTimeout(() => Sfx.sigh(), 4200); return; }
    env.act(rnd() < 0.5 ? 'lie' : 'sit', { dur: 40 });
  }
  function update(t, dt, playing) {
    scanT -= dt;
    if (scanT <= 0) {
      scanT = 0.8;
      const a0 = Math.floor(P.x / HC), b0 = Math.floor(P.z / HC);
      const consider = info => {
        if (!info || spots.has(info.id) || done.has(info.id)) return;
        if (Math.hypot(info.x - P.x, info.z - P.z) < (info.live ? 215 : 175) && W.ground(info.x, info.z) > 1.2) addSpot(info);
      };
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) consider(spotInfo(a0 + i, b0 + j));
      const hs = save.hSpot, hk = save.hNext ? kindOf(save.hNext) : null;
      if (hk && hs && hs.r === W.realm) consider({ id: W.realm + ':h:n' + hs.n, x: hs.x, z: hs.z, kind: hk, pick: 0, rot: hs.rot, live: true });
      for (const s of Array.from(spots.values())) if (Math.hypot(s.x - P.x, s.z - P.z) > (s.info.live ? 280 : 240)) dropSpot(s);
      for (let i = loose.length - 1; i >= 0; i--) { const l = loose[i]; l.life -= 0.8; if (l.life <= 0 || Math.hypot(l.o.position.x - P.x, l.o.position.z - P.z) > 200) { scene.remove(l.o); loose.splice(i, 1); } }
    }
    for (const s of spots.values()) {
      if (s.state) s.t += dt;
      if (s.upd) s.upd(t, dt);
      const p = s.at ? s.at() : s, d = Math.hypot(p.x - P.x, p.z - P.z);
      // a warm star over what has not been found yet; it grows with distance so it can be seen from far off
      if (s.mark) { const far = clamp(d * 0.05, 0, 6); s.mark.position.set(p.x, W.ground(p.x, p.z) + 2.6 + far * 0.7 + Math.sin(t * 2 + s.x) * 0.2, p.z); s.mark.scale.setScalar(1.5 + far + Math.sin(t * 3 + s.z) * (0.3 + far * 0.12)); }
      if (s.col && d < s.col + 0.5 && d > 0.01) { const f = (s.col + 0.5 - d) / d; P.x += (P.x - s.x) * f; P.z += (P.z - s.z) * f; }
      if (playing && !s.state && d < s.r && !env.acting() && Math.abs(P.y - s.y) < 5) trigger(s, playing);
      if (s.state && s.face && env.acting()) env.faceTo(s.face);
    }
    updateRain(dt, playing); updateFly(t, dt, playing); updateHearts(t, dt);
    if (!playing) return;
    save.playT = (save.playT || 0) + dt; bumpCd -= dt; sessionT += dt;
    pace();

    // what the tissues turn into
    if (found.has(1) && !found.has(2)) {
      save.nessuT = (save.nessuT || 0) + dt;
      if (save.nessuT > 40 && P.onGround && !P.swim && !env.acting()) { reveal(2); env.act('squat', { hold: 2.4, dur: 4 }); setTimeout(dropPile, 1800); }
    }
    // somebody is always in the way
    if (armed(20)) for (const m of env.mammoths) if (m.live && Math.hypot(m.x - P.x, m.z - P.z) < 6.5) { reveal(20); break; }
    // rain
    if (wx.level > 0.8) { rainIn += dt; if (rainIn > 14 && armed(26) && P.onGround && !P.swim && !env.acting()) { reveal(26); env.act('squat', { hold: 2.6, dur: 3.2, next: 'sit', nextDur: 5 }); setTimeout(() => Sfx.whine(), 2800); } } else rainIn = 0;
    // sunrise: the alarm clock
    if (prevTime > 0.9 && save.time < 0.1 && armed(27)) { Sfx.ring(); reveal(27); env.act('excited', { hold: 0, dur: 2.2 }); env.boost(10); }
    prevTime = save.time;
    // standing still
    const still = P.onGround && !P.swim && Math.hypot(P.vx, P.vz) < 0.4;
    idleCd -= dt;
    if (!still) { idleT = 0; idleDone = false; }
    else if (!env.acting() || idleDone) {
      idleT += dt;
      // a cat that already walks with Minni counts too
      if (idleT > 4 && armed(6)) { const c = env.party.find(f => f.info.kind === 'cat'); if (c) { reveal(6); c.hop = 1; Sfx.meow(); } }
      if (idleT > 12 && idleCd <= 0 && !idleDone && !queue.length && !env.bannerBusy()) { idleDone = true; idleCd = 40; idleHabit(); }
    }
    // show what was found, one at a time
    if (queue.length && !env.bannerBusy()) {
      const id = queue.shift();
      env.banner('Minni is impossible', byId[id].e || byId[id].t, id === HABIT_LAST ? 14 : 8);
      if (id === HABIT_LAST) Sfx.finale(); else Sfx.habit();
      if (!hinted && !save.habitHint) { hinted = true; save.habitHint = true; env.hint('That was one of Minni\'s habits. There are ' + HABITS.length + '. They turn up slowly, one at a time, and the journal keeps them.', 10); }
    }
    if (armed(HABIT_LAST) && found.size === HABITS.length - 1 && !queue.length && !env.bannerBusy()) { finaleT += dt; if (finaleT > 5) finale(); }
  }

  return {
    update,
    rain: () => wx.level,
    onMeet(f) { if (f.info.kind === 'cat') reveal(6); },
    onBark() { if (save.time > 0.9 || save.time < 0.08) { if (reveal(29)) env.partyHop(); } },
    onBump(speed) {
      if (!armed(30) || speed < 5 || bumpCd > 0 || env.acting()) return;
      const b = W.biomeAt(P.x, P.z);
      if (b !== 0 && b !== 1 && b !== 6 && b !== 10) return;
      bumpCd = 5; Sfx.knock(); reveal(30); setTimeout(() => env.autoBark(2), 450);
    },
    clear() { for (const s of Array.from(spots.values())) dropSpot(s); scanT = 0; },
    setFirst(x, z) { first = { x, z }; },
    onRabbit() { if (!armed(34) || (env.acting() && !env.resting()) || queue.length || env.bannerBusy() || !P.onGround || P.swim) return; reveal(34); env.act('excited', { hold: 1.6, dur: 3, next: 'lie', nextDur: 14 }); },
    onChase() { if (armed(35) && reveal(35)) env.autoBark(2); },
    next: () => save.hNext || 0,
    list() { return HABITS.map(h => ({ id: h.id, t: h.e || h.t, fi: h.t, h: h.h, found: found.has(h.id) })); },
    count: () => found.size, total: HABITS.length, spots,
    debug: { reveal: id => reveal(id, true), arm, wx, fl, found, startFinale: finale, n: 0,
      ready() { save.hAt = 0; sessionNeed = 0; }, quiet: () => Math.max(0, (save.hAt || 0) - Date.now()),
      spawn(kind, dist, rot) { const d = dist || 8; const open = firstOpen(kind); if (open != null) { save.hNext = open; save.hSpot = null; } addSpot({ id: 'dbg' + (this.n++), x: P.x + Math.sin(P.yaw) * d, z: P.z + Math.cos(P.yaw) * d, kind, pick: 0, fixed: true, live: true, rot: rot == null ? P.yaw + Math.PI : rot }); } }
  };
}
