'use strict';
// The endless world. Terrain, regions, plants and landmarks are all computed from a seed, one chunk at a
// time, so a place always looks the same when you come back and the land never runs out.
const CS = 96, CELLS = 24, STEP = CS / CELLS, BC = 520, BLEND = 110;
let LC = 420;   // the size of the square each place has to itself; a small world has smaller ones

// shape: 0 rolling, 1 ridged, 2 dunes, 3 terraces
const BIOMES = [
  { name: 'The Soft Hills',  base: 7,    amp: 30, f: 0.0045, shape: 0, det: 0.8, lo: 0x2f8f86, hi: 0xb7e08a },
  { name: 'Capwood',         base: 6,    amp: 18, f: 0.006,  shape: 0, det: 0.9, lo: 0x2b2350, hi: 0x5d43a0 },
  { name: 'Shardfield',      base: 9,    amp: 34, f: 0.007,  shape: 1, det: 1.2, lo: 0x5f5a9c, hi: 0xc9c0ee },
  { name: 'The Coral Sands', base: 5,    amp: 16, f: 0.005,  shape: 2, det: 0.5, lo: 0xd9826b, hi: 0xffd9a8 },
  { name: 'The Still Water', base: -1.2, amp: 9,  f: 0.008,  shape: 0, det: 0.4, lo: 0x1d4d5e, hi: 0x4fae9a },
  { name: 'Paleground',      base: 8,    amp: 26, f: 0.005,  shape: 3, det: 0.5, lo: 0xa8977a, hi: 0xe2d5b2 },
  { name: 'Lantern Thicket', base: 7,    amp: 26, f: 0.007,  shape: 0, det: 1.0, lo: 0x123f3a, hi: 0x2f8f58 },
  { name: 'Driftrock',       base: 10,   amp: 22, f: 0.005,  shape: 0, det: 1.1, lo: 0x3f4f70, hi: 0x8a9fba },
  { name: 'The Empty City',  base: 6,    amp: 7,  f: 0.004,  shape: 0, det: 0.15, lo: 0x3f444c, hi: 0x6c7078 },
  { name: 'The Old Columns', base: 8,    amp: 20, f: 0.005,  shape: 3, det: 0.4, lo: 0x6f8452, hi: 0xc9c088 },
  { name: 'The Mammoth Steppe', base: 8, amp: 24, f: 0.0045, shape: 0, det: 0.7, lo: 0x7f98aa, hi: 0xc3d2de },
  // From here on, regions exist only in worlds whose theme asks for them (see W.setRealm), so older worlds keep their shape.
  { name: 'The Clover Meadows', base: 6, amp: 13, f: 0.004, shape: 0, det: 0.5, lo: 0x4f9a5a, hi: 0xc4e89a },
  { name: 'The Palm Dunes', base: 5, amp: 15, f: 0.005, shape: 2, det: 0.5, lo: 0xd8b070, hi: 0xf6e2b0 },          // 12
  { name: 'The Bamboo Hills', base: 8, amp: 30, f: 0.006, shape: 1, det: 0.9, lo: 0x3f7f5a, hi: 0xa8d890 },        // 13
  { name: 'The Pine and Birch Woods', base: 7, amp: 22, f: 0.006, shape: 0, det: 1.0, lo: 0x2f5f4a, hi: 0x8fb878 }, // 14
  { name: 'The Golden Savanna', base: 6, amp: 10, f: 0.004, shape: 0, det: 0.4, lo: 0xb89a4a, hi: 0xe8d890 },      // 15
  { name: 'The Deep Jungle', base: 7, amp: 24, f: 0.007, shape: 0, det: 1.1, lo: 0x1f5f3a, hi: 0x4faf5a },         // 16
  { name: 'The Fern Valley', base: 6, amp: 20, f: 0.005, shape: 0, det: 0.8, lo: 0x3f6f3a, hi: 0x9fbf6a },         // 17
  { name: 'The Olive Hills', base: 8, amp: 22, f: 0.005, shape: 3, det: 0.5, lo: 0x8f9a5a, hi: 0xd8d0a0 }          // 18
];
const BASE_BIOMES = 11;
BIOMES.forEach((b, i) => { b.o = i * 37.7; });

const LM_TYPES = ['gate', 'tree', 'monolith', 'skeleton', 'tower', 'head', 'circle', 'geyser', 'pyramid', 'castle', 'robot', 'ship'];
const LM_LABEL = { gate: 'Gate', tree: 'Great tree', monolith: 'Floating stone', skeleton: 'Old bones', tower: 'Tower', head: 'Stone face', circle: 'Stone circle', geyser: 'Spring', pyramid: 'Pyramid', castle: 'Castle ruin', robot: 'Sleeping machine', ship: 'Stranded ship' };
const LM_COLOR = { gate: 0xc79bff, tree: 0x9dffc8, monolith: 0x8fe8ff, skeleton: 0xfff0d0, tower: 0xffd27a, head: 0xffb0a0, circle: 0xa8c8ff, geyser: 0x7dfff0, pyramid: 0xffe6a0, castle: 0xffb0c0, robot: 0xff9a6a, ship: 0xc8e0ff };
const NAME_ADJ = ['Humming', 'Sleeping', 'Patient', 'Hollow', 'Singing', 'Last', 'Drowsy', 'Quiet', 'Crooked', 'Kind', 'Forgotten', 'Blue', 'Old', 'Listening', 'Gentle', 'Seventh', 'Wandering', 'Bright'];
const NAME_NOUN = {
  gate: ['Gate', 'Door', 'Ring'], tree: ['Tree', 'Elder', 'Canopy'], monolith: ['Stone', 'Needle', 'Monolith'],
  skeleton: ['Bones', 'Ribs', 'Giant'], tower: ['Tower', 'Spire', 'Lamp'], head: ['Face', 'Dreamer', 'Watcher'],
  circle: ['Circle', 'Choir', 'Council'], geyser: ['Spring', 'Breath', 'Fountain'],
  pyramid: ['Pyramid', 'Stair', 'Tomb'], castle: ['Castle', 'Keep', 'Walls'], robot: ['Machine', 'Engine', 'Sentinel'], ship: ['Ship', 'Voyager', 'Wreck']
};
if (typeof PLACE_DEFS !== 'undefined') for (const k in PLACE_DEFS) { LM_LABEL[k] = PLACE_DEFS[k][0]; LM_COLOR[k] = PLACE_DEFS[k][1]; NAME_NOUN[k] = PLACE_DEFS[k][2]; }
const NAME_SYL = ['ou', 've', 'la', 'mi', 'so', 'ka', 'ne', 'ru', 'tai', 'lu', 'vi', 'no', 'sa', 'hel', 'ume', 'ila', 'aro', 'yo'];

function makeGlowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
function makeSwirlTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  for (let arm = 0; arm < 4; arm++) for (let t = 0.05; t < 1; t += 0.012) {
    const a = arm * TAU / 4 + t * 5.5, r = t * 60;
    g.fillStyle = 'rgba(255,255,255,' + (0.5 * (1 - t)).toFixed(3) + ')';
    g.beginPath(); g.arc(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 1.5 + t * 4, 0, TAU); g.fill();
  }
  return new THREE.CanvasTexture(c);
}

function buildWorld(scene, baseSeed, foundIds, gotIds) {
  const W = { realm: 0, hue: 0, grav: 1, theme: {}, active: new Map(), chunks: new Map(), bId: 0, bW: 1 };
  let SEED = 1, n1, n2, lastCx = NaN, lastCz = NaN, scanT = 0;
  const queue = [], tintCache = new Map(), rawCache = new Map(), lmCache = new Map();
  const R = 3, RR = 3.8 * 3.8, RR2 = 4.6 * 4.6;

  function hashI(a, b, s) {
    let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263)) | 0;
    h = (Math.imul(h ^ (h >>> 15), 2246822519) + Math.imul(s + SEED * 131, 3266489917)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return (h ^ (h >>> 16)) >>> 0;
  }
  const hash = (a, b, s) => hashI(a, b, s) / 4294967296;
  W.hash = hash; W.hashI = hashI;

  // Colours are stored for the first realm; later realms turn the whole palette around the colour wheel.
  function tint(hex) {
    let c = tintCache.get(hex);
    if (!c) { const k = new THREE.Color(hex); if (W.hue) k.offsetHSL(W.hue, 0, 0); c = [k.r, k.g, k.b]; tintCache.set(hex, c); }
    return c;
  }
  // A colour that stays what it is in every world (for things that must be recognisable).
  function raw(hex) {
    let c = rawCache.get(hex);
    if (!c) { const k = new THREE.Color(hex); c = [k.r, k.g, k.b]; rawCache.set(hex, c); }
    return c;
  }
  const realmRand = r => mulberry32((baseSeed ^ Math.imul(r + 1, 2654435761)) | 0);
  W.hueFor = r => (r === 0 ? 0 : 0.13 + realmRand(r)() * 0.74);
  W.gravFor = r => { if (r === 0) return 1; const f = realmRand(r); f(); return 0.4 + f() * 0.75; };

  // ---------- materials shared by everything ----------
  const terrainMat = new THREE.MeshPhongMaterial({ vertexColors: true, flatShading: true, shininess: 6 });
  const litMat = new THREE.MeshPhongMaterial({ vertexColors: true, flatShading: true, shininess: 10, side: THREE.DoubleSide });
  const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  W.glowTex = makeGlowTex();
  const swirlTex = makeSwirlTex();
  const wispMat = new THREE.SpriteMaterial({ map: W.glowTex, color: 0xfff0b0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const pillarGeo = new THREE.CylinderGeometry(1.5, 1.5, 520, 6, 1, true);
  W.setGlow = v => glowMat.color.setScalar(v);

  const water = new THREE.Mesh(new THREE.PlaneGeometry(1500, 1500).rotateX(-Math.PI / 2),
    new THREE.MeshPhongMaterial({ color: 0x2a8fa8, transparent: true, opacity: 0.74, shininess: 90, specular: 0x8899aa }));
  water.renderOrder = 1; scene.add(water); W.water = water;

  // ---------- regions and height ----------
  const _d = new Float32Array(9), _b = new Int8Array(9), _ids = new Int8Array(9), _w = new Float32Array(9);
  let _n = 0;
  const _c = [0, 0, 0];
  function biomeOf(a, b) {
    if (W.realm === 0 && a === 0 && b === 0) return 0;
    const list = W.theme.biomes;
    return list ? list[Math.floor(hash(a, b, 3) * list.length)] : Math.floor(hash(a, b, 3) * BASE_BIOMES);
  }
  function weights(x, z) {
    if (W.theme.small) { _n = 1; _ids[0] = smallUp(x, z) ? 7 : 5; _w[0] = 1; return; }
    const wx = x + (n1(x * 0.0035, z * 0.0035) - 0.5) * 260;
    const wz = z + (n1(x * 0.0035 + 71.3, z * 0.0035 - 19.7) - 0.5) * 260;
    const ci = Math.floor(wx / BC), cj = Math.floor(wz / BC);
    let d1 = 1e9, k = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const a = ci + i, b = cj + j;
      const px = (a + 0.25 + 0.5 * hash(a, b, 1)) * BC, pz = (b + 0.25 + 0.5 * hash(a, b, 2)) * BC;
      const d = Math.hypot(wx - px, wz - pz);
      _d[k] = d; _b[k] = biomeOf(a, b); if (d < d1) d1 = d; k++;
    }
    _n = 0; let tot = 0;
    for (k = 0; k < 9; k++) {
      let w = BLEND - (_d[k] - d1); if (w <= 0) continue;
      w *= w; tot += w;
      let m = -1; for (let q = 0; q < _n; q++) if (_ids[q] === _b[k]) m = q;
      if (m < 0) { _ids[_n] = _b[k]; _w[_n] = w; _n++; } else _w[m] += w;
    }
    for (let q = 0; q < _n; q++) _w[q] /= tot;
  }
  function shapeOf(s, v, x) {
    if (s === 1) { const r = 1 - Math.abs(v * 2 - 1); return r * r * 1.5 - 0.75; }
    if (s === 2) return (v - 0.5) * 1.3 + Math.sin(x * 0.035 + v * 12) * 0.22;
    if (s === 3) { const t = v * 7, fl = Math.floor(t); return ((fl + smooth(0.3, 0.7, t - fl)) / 7 - 0.5) * 2; }
    return (v - 0.5) * 2;
  }
  // ---------- a small world ----------
  // A small world is the same ground over and over: walk straight on and you come back to where you began,
  // which is all that walking round a small moon is. Its ground is made of waves that fit its size exactly,
  // with round craters pressed into it, and it lies flat where its places stand.
  const SMALL_CRATERS = [[400, 80, 40, 6.5], [150, 300, 26, 4.6], [300, 210, 17, 3.2], [160, 440, 14, 2.6], [320, 140, 11, 2.2], [430, 330, 20, 3.8], [20, 160, 15, 2.8]];
  const wrapD = (d, L) => d - Math.round(d / L) * L;
  const wrapI = (i, n) => ((i % n) + n) % n;
  function smallUp(x, z) { const w = TAU / W.theme.small.L; return Math.sin(w * x + 2) * Math.sin(w * z + 0.5) + 0.45 * Math.sin(2 * w * x - 1) * Math.cos(w * z + 2.4) > 0.12; }
  function smallSample(x, z, wantCol) {
    const S = W.theme.small, L = S.L, w = TAU / L, cell = S.cell;
    let roll = 2.6 * Math.sin(w * x + 0.7) * Math.cos(w * z + 1.9) + 1.7 * Math.sin(2 * w * x + 2.3 + Math.sin(w * z)) * Math.sin(w * z + 0.4)
      + 1.1 * Math.cos(3 * w * z + 0.4) * Math.sin(2 * w * x + 1.1) + 0.55 * Math.sin(5 * w * x + 3) * Math.sin(4 * w * z + 1) + 0.3 * Math.sin(9 * w * x + 1.3) * Math.cos(8 * w * z + 2.2);
    const sx = wrapD(x - cell / 2, cell), sz = wrapD(z - cell / 2, cell), flat = smooth(16, 46, Math.hypot(sx, sz));
    let h = 7.5 + roll * lerp(0.2, 1, flat) + (n2(x * 0.09, z * 0.09) - 0.5) * 0.5, shade = 0;
    for (const c of SMALL_CRATERS) {
      const d = Math.hypot(wrapD(x - c[0], L), wrapD(z - c[1], L)) / c[2];
      if (d > 1.7) continue;
      if (d < 1) { const q = 1 - d * d; h -= c[3] * q * Math.sqrt(q); shade += 0.16 * q; }
      const e = (d - 1) / 0.2; h += c[3] * 0.3 * Math.exp(-e * e); shade -= 0.07 * Math.exp(-e * e);
    }
    if (wantCol) {
      const up = smooth(-0.25, 0.45, Math.sin(w * x + 2) * Math.sin(w * z + 0.5) + 0.45 * Math.sin(2 * w * x - 1) * Math.cos(w * z + 2.4));
      const g = (0.33 + 0.1 * up + (h - 7.5) * 0.022 - shade * 0.8) * (0.88 + 0.12 * n2(x * 0.13 + 9, z * 0.13) + 0.1 * n2(x * 0.03, z * 0.03 + 5));
      _c[0] = g * 0.95; _c[1] = g * 0.97; _c[2] = g * 1.07;
    }
    return h;
  }
  function sample(x, z, wantCol) {
    if (W.theme.small) return smallSample(x, z, wantCol);
    weights(x, z);
    let h = 0, r = 0, g = 0, bl = 0;
    const dn = (n2(x * 0.06, z * 0.06) - 0.5) * 2;
    for (let q = 0; q < _n; q++) {
      const b = BIOMES[_ids[q]], w = _w[q];
      const v = fbm(n1, x * b.f + b.o, z * b.f - b.o, 3);
      h += w * (b.base + b.amp * shapeOf(b.shape, v, x) + dn * b.det);
      if (wantCol) {
        const t = clamp((v - 0.3) * 2.5, 0, 1), lo = b.loC, hi = b.hiC;
        r += w * (lo[0] + (hi[0] - lo[0]) * t); g += w * (lo[1] + (hi[1] - lo[1]) * t); bl += w * (lo[2] + (hi[2] - lo[2]) * t);
      }
    }
    if (wantCol) {
      const k = (0.8 + 0.2 * n2(x * 0.13 + 9, z * 0.13) + 0.22 * n2(x * 0.021, z * 0.021 + 5)) * lerp(0.6, 1, smooth(-2.5, 0.9, h));
      _c[0] = r * k; _c[1] = g * k; _c[2] = bl * k;
    }
    return h;
  }
  W.biomeAt = function (x, z) {
    weights(x, z);
    let m = 0; for (let q = 1; q < _n; q++) if (_w[q] > _w[m]) m = q;
    W.bId = _ids[m]; W.bW = _w[m];
    return W.bId;
  };
  W.ground = function (x, z) {
    const gx = x / STEP, gz = z / STEP, i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j;
    const cx = Math.floor(i / CELLS), cz = Math.floor(j / CELLS), ch = W.chunks.get(cx + ',' + cz);
    let a, b, c, d;
    if (ch) {
      const n = CELLS + 1, k = (j - cz * CELLS) * n + (i - cx * CELLS);
      a = ch.hs[k]; b = ch.hs[k + 1]; c = ch.hs[k + n]; d = ch.hs[k + n + 1];
    } else {
      a = sample(i * STEP, j * STEP); b = sample((i + 1) * STEP, j * STEP);
      c = sample(i * STEP, (j + 1) * STEP); d = sample((i + 1) * STEP, (j + 1) * STEP);
    }
    return fx + fz <= 1 ? a + (b - a) * fx + (c - a) * fz : d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
  };

  // ---------- merged low-poly shapes ----------
  function tmpl(g) {
    const ng = g.index ? g.toNonIndexed() : g, a = new Float32Array(ng.attributes.position.array);
    let y0 = 1e9, y1 = -1e9;
    for (let i = 1; i < a.length; i += 3) { if (a[i] < y0) y0 = a[i]; if (a[i] > y1) y1 = a[i]; }
    a.y0 = y0; a.yr = (y1 - y0) || 1;
    return a;
  }
  const T = {
    cyl: tmpl(new THREE.CylinderGeometry(1, 1, 1, 6, 1, true).translate(0, 0.5, 0)),
    cylT: tmpl(new THREE.CylinderGeometry(0.6, 1, 1, 6, 1, true).translate(0, 0.5, 0)),
    cone: tmpl(new THREE.ConeGeometry(1, 1, 6, 1, true).translate(0, 0.5, 0)),
    ico: tmpl(new THREE.IcosahedronGeometry(1, 0)),
    ball: tmpl(new THREE.IcosahedronGeometry(1, 1)),
    box: tmpl(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)),
    oct: tmpl(new THREE.OctahedronGeometry(1, 0)),
    cap: tmpl(new THREE.SphereGeometry(1, 8, 3, 0, TAU, 0, Math.PI / 2)),
    disc: tmpl(new THREE.CircleGeometry(1, 8).rotateX(-Math.PI / 2)),
    arch: tmpl(new THREE.TorusGeometry(1, 0.16, 5, 9, Math.PI)),
    ring: tmpl(new THREE.TorusGeometry(1, 0.13, 6, 20))
  };
  function Builder() { this.p = []; this.c = []; }
  // c2 (optional) is the colour at the top of the shape; c is the colour at the bottom.
  // Every big upright piece of a place is also remembered as a simple solid, so that Minni can walk up
  // steps, stand on what she lands on, and is stopped by walls.
  function recSolid(rec, t, e) {
    const k = t === T.box ? 1 : (t === T.cyl || t === T.cylT) ? 2 : t === T.cone ? 3 : (t === T.ball || t === T.ico) ? 4 : t === T.oct ? 5 : t === T.cap ? 6 : 0;
    if (!k) return;
    const uy = e[5], ul = Math.hypot(e[4], e[5], e[6]);
    if (ul < 0.3 || uy / ul < 0.75) return;                     // lying down, upside down or paper thin
    const det = e[0] * e[10] - e[8] * e[2], rad = Math.sqrt(Math.abs(det));
    if (rad < (k === 1 ? 1.1 : 0.55) || Math.abs(det) < 1e-6) return;   // posts and trinkets
    rec.push({ k, x: e[12], y: e[13], z: e[14], ux: e[4], uy, uz: e[6], a: e[0], b: e[8], c: e[2], d: e[10], det, rad, f: t === T.cylT ? 0.8 : 1 });
  }
  Builder.prototype.add = function (t, m, c, c2) {
    const e = m.elements, p = this.p, cc = this.c;
    if (this.rec) recSolid(this.rec, t, e);
    for (let i = 0; i < t.length; i += 3) {
      const x = t[i], y = t[i + 1], z = t[i + 2];
      p.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]);
      if (c2) { const k = (y - t.y0) / t.yr; cc.push(c[0] + (c2[0] - c[0]) * k, c[1] + (c2[1] - c[1]) * k, c[2] + (c2[2] - c[2]) * k); }
      else cc.push(c[0], c[1], c[2]);
    }
  };
  Builder.prototype.mesh = function (mat) {
    if (!this.p.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeBoundingSphere();
    return new THREE.Mesh(g, mat);
  };
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0), _dir = new THREE.Vector3();
  function M(x, y, z, sx, sy, sz, rx, ry, rz) {
    _e.set(rx || 0, ry || 0, rz || 0, 'YXZ'); _q.setFromEuler(_e);
    return _m.compose(_v.set(x, y, z), _q, _s.set(sx, sy, sz));
  }
  // A stick from a point along a unit direction.
  function seg(bld, t, x, y, z, dx, dy, dz, len, rad, c, c2) {
    _q.setFromUnitVectors(UP, _dir.set(dx, dy, dz));
    bld.add(t, _m.compose(_v.set(x, y, z), _q, _s.set(rad, len, rad)), c, c2);
  }

  // ---------- plants and rocks ----------
  const F = {
    palm(B, x, y, z, r, trunk, leaf, leaf2, k) {
      const s = (0.8 + r() * 0.9) * (k || 1), h = (5 + r() * 4) * s, lx = (r() - 0.5) * 0.5, lz = (r() - 0.5) * 0.5, l = Math.hypot(lx, 1, lz);
      seg(B, T.cylT, x, y - 0.3, z, lx / l, 1 / l, lz / l, h, 0.3 * s, trunk);
      const tx = x + lx / l * h, ty = y - 0.3 + h / l, tz = z + lz / l * h;
      for (let i = 0; i < 7; i++) B.add(T.cone, M(tx, ty, tz, 0.55 * s, 3.6 * s, 0.1 * s, 1.1 + r() * 0.55, i * TAU / 7 + r(), 0), leaf, leaf2);
      return 0.32 * s;
    },
    bamboo(B, x, y, z, r, c, leaf) {
      const n = 3 + Math.floor(r() * 4);
      for (let i = 0; i < n; i++) {
        const ox = x + (r() - 0.5) * 1.6, oz = z + (r() - 0.5) * 1.6, h = 5 + r() * 7;
        B.add(T.cyl, M(ox, y - 0.3, oz, 0.1, h, 0.1, (r() - 0.5) * 0.12, 0, (r() - 0.5) * 0.12), c);
        for (let k = 0; k < 3; k++) B.add(T.cone, M(ox, y + h * (0.55 + k * 0.15), oz, 0.35, 1.6, 0.06, 1.2, r() * 6, 0), leaf);
      }
      return 0.5;
    },
    acacia(B, x, y, z, r, trunk, leaf, leaf2) {
      const s = 0.9 + r() * 1.2, h = (3.5 + r() * 2.5) * s;
      B.add(T.cylT, M(x, y - 0.3, z, 0.34 * s, h, 0.34 * s, (r() - 0.5) * 0.3, r() * 6, 0), trunk);
      const e = _m.elements, tx = e[4] + e[12], ty = e[5] + e[13], tz = e[6] + e[14];
      B.add(T.ball, M(tx, ty + 0.3 * s, tz, 3.8 * s, 0.75 * s, 3.8 * s, 0, r() * 6, 0), leaf, leaf2);
      return 0.36 * s;
    },
    tuft(B, x, y, z, r, c) {
      for (let i = 0; i < 3; i++) B.add(T.cone, M(x + (r() - 0.5) * 0.7, y - 0.05, z + (r() - 0.5) * 0.7, 0.13, 0.5 + r() * 0.8, 0.13, (r() - 0.5) * 0.7, 0, (r() - 0.5) * 0.7), c);
    },
    flower(B, G, x, y, z, r, c, g) {
      const h = 0.6 + r() * 0.7;
      B.add(T.cyl, M(x, y - 0.05, z, 0.04, h, 0.04), c);
      G.add(T.ico, M(x, y + h, z, 0.17, 0.17, 0.17), g);
    },
    stone(B, x, y, z, r, c, s) {
      B.add(T.ico, M(x, y + 0.15 * s, z, s * (0.7 + r() * 0.8), s * (0.45 + r() * 0.6), s * (0.7 + r() * 0.8), r(), r() * 6, r()), c);
      return s * 0.8;
    },
    puffTree(B, x, y, z, r, trunk, puffs) {
      const s = 0.8 + r() * 1.7, h = (3 + r() * 4) * s;
      B.add(T.cylT, M(x, y - 0.3, z, 0.3 * s, h, 0.3 * s, (r() - 0.5) * 0.15, 0, (r() - 0.5) * 0.15), trunk);
      const n = 2 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) {
        const pr = (1.2 + r() * 1.3) * s;
        B.add(T.ball, M(x + (r() - 0.5) * 1.6 * s, y + h + (r() - 0.3) * 1.4 * s, z + (r() - 0.5) * 1.6 * s, pr, pr * 0.82, pr, 0, r() * 6, 0), puffs[Math.floor(r() * puffs.length)]);
      }
      return 0.45 * s;
    },
    shroom(B, G, x, y, z, r, s, stem, capC, capC2, glow) {
      const sr = s * 0.08 + 0.1;
      B.add(T.cylT, M(x, y - 0.4, z, sr, s + 0.4, sr, (r() - 0.5) * 0.2, 0, (r() - 0.5) * 0.2), stem);
      const e = _m.elements, tx = e[4] + e[12], ty = e[5] + e[13], tz = e[6] + e[14];
      const cr = s * (0.36 + r() * 0.26);
      B.add(T.cap, M(tx, ty - cr * 0.12, tz, cr, cr * (0.45 + r() * 0.3), cr, (r() - 0.5) * 0.25, r() * 6, (r() - 0.5) * 0.25), capC, capC2);
      G.add(T.disc, M(tx, ty - cr * 0.1, tz, cr * 0.9, 1, cr * 0.9), glow);
      return s > 3 ? sr + 0.25 : 0;
    },
    tinyShrooms(B, G, x, y, z, r, stem, glow) {
      const n = 3 + Math.floor(r() * 4);
      for (let i = 0; i < n; i++) {
        const ox = x + (r() - 0.5) * 2.2, oz = z + (r() - 0.5) * 2.2, h = 0.3 + r() * 0.6;
        B.add(T.cyl, M(ox, y - 0.1, oz, 0.05, h + 0.1, 0.05), stem);
        G.add(T.cap, M(ox, y + h - 0.05, oz, 0.22 + r() * 0.15, 0.2, 0.22 + r() * 0.15), glow);
      }
    },
    crystals(B, G, x, y, z, r, cols, rock, big) {
      const n = big ? 3 + Math.floor(r() * 4) : 1 + Math.floor(r() * 2);
      let top = 0;
      for (let i = 0; i < n; i++) {
        const len = (big ? 2 + r() * 8 : 0.8 + r() * 1.8), w = len * (0.14 + r() * 0.08), c = cols[Math.floor(r() * cols.length)];
        G.add(T.oct, M(x + (r() - 0.5) * 2.4, y + len * 0.3, z + (r() - 0.5) * 2.4, w, len, w, (r() - 0.5) * 0.9, r() * 6, (r() - 0.5) * 0.9), [c[0] * 0.3, c[1] * 0.3, c[2] * 0.42], c);
        if (len > top) top = len;
      }
      if (big) B.add(T.ico, M(x, y, z, 1.6, 0.7, 1.6, 0, r() * 6, 0), rock);
      return top > 4 ? 1.1 : 0;
    },
    coral(B, G, x, y, z, r, c, glow) {
      const grow = (px, py, pz, dx, dy, dz, len, rad, depth) => {
        seg(B, T.cylT, px, py, pz, dx, dy, dz, len, rad, c);
        const ex = px + dx * len, ey = py + dy * len, ez = pz + dz * len;
        if (depth === 0) { G.add(T.ico, M(ex, ey, ez, rad * 2.4, rad * 2.4, rad * 2.4), glow); return; }
        const kids = 2 + (r() < 0.3 ? 1 : 0);
        for (let i = 0; i < kids; i++) {
          const nx = dx + (r() - 0.5) * 1.4, ny = dy + r() * 0.4, nz = dz + (r() - 0.5) * 1.4, l = Math.hypot(nx, ny, nz);
          grow(ex, ey, ez, nx / l, ny / l, nz / l, len * 0.72, rad * 0.62, depth - 1);
        }
      };
      const s = 0.7 + r() * 1.8;
      grow(x, y - 0.3, z, 0, 1, 0, 2.2 * s, 0.34 * s, 3);
      return 0.4 * s;
    },
    arch(B, x, y, z, r, c, cols, ox, oz) {
      const R2 = 3 + r() * 6, ry = r() * 6;
      B.add(T.arch, M(x, y - 0.6, z, R2, R2 * (0.7 + r() * 0.6), R2, 0, ry, 0), c);
      cols.push(ox + x + Math.cos(ry) * R2, oz + z - Math.sin(ry) * R2, R2 * 0.2, ox + x - Math.cos(ry) * R2, oz + z + Math.sin(ry) * R2, R2 * 0.2);
    },
    spire(B, x, y, z, r, c, c2) {
      const h = 4 + r() * 13, w = h * (0.09 + r() * 0.07);
      B.add(T.cone, M(x, y - 0.6, z, w, h, w, (r() - 0.5) * 0.25, r() * 6, (r() - 0.5) * 0.25), c, c2);
      return w * 0.55;
    },
    lily(B, G, x, z, r, pad, glow) {
      const s = 0.7 + r() * 1.3;
      B.add(T.disc, M(x, 0.07, z, s, 1, s, 0, r() * 6, 0), pad);
      if (r() < 0.6) G.add(T.ico, M(x + s * 0.2, 0.3, z, 0.24, 0.24, 0.24), glow);
    },
    reed(B, G, x, y, z, r, c, glow) {
      for (let i = 0; i < 3; i++) {
        const h = 2 + r() * 3.5, ox = x + (r() - 0.5) * 0.9, oz = z + (r() - 0.5) * 0.9;
        B.add(T.cyl, M(ox, y - 0.3, oz, 0.05, h, 0.05, (r() - 0.5) * 0.2, 0, (r() - 0.5) * 0.2), c);
        const e = _m.elements;
        G.add(T.ico, M(e[4] + e[12], e[5] + e[13], e[6] + e[14], 0.16, 0.3, 0.16), glow);
      }
    },
    ribs(B, x, y, z, r, c) {
      const n = 4 + Math.floor(r() * 4), a = r() * 6, dx = Math.cos(a), dz = Math.sin(a), big = 2.5 + r() * 3;
      for (let i = 0; i < n; i++) {
        const k = 1 - Math.abs(i - n * 0.4) / n, R2 = big * (0.5 + k * 0.6);
        B.add(T.arch, M(x + dx * i * big * 0.55, y - 0.5, z + dz * i * big * 0.55, R2, R2 * 1.25, R2, (r() - 0.5) * 0.2, -a + Math.PI / 2, 0), c);
      }
    },
    // What lies about on the pale ground is different in every world: bones only at home.
    relic(B, G, x, y, z, r) {
      const k = W.relic;
      if (k === 'ribs') { F.ribs(B, x, y, z, r, tint(0xf6efdc)); return 0; }
      if (r() < 0.45) return 0;
      const a = r() * 6, s = 0.8 + r() * 0.9;
      if (k === 'pots') {
        const clay = tint(0xb8643a), clay2 = tint(0xe0a070), n = 1 + Math.floor(r() * 3);
        for (let i = 0; i < n; i++) {
          const px = x + Math.cos(a + i * 2.1) * i * 1.9, pz = z + Math.sin(a + i * 2.1) * i * 1.9, q = s * (1 - i * 0.2), tip = i === 2 ? 1.3 : 0;
          B.add(T.ball, M(px, y + 1.1 * q, pz, 1.1 * q, 1.4 * q, 1.1 * q, tip, a, 0), clay, clay2);
          if (!tip) { B.add(T.cyl, M(px, y + 2.3 * q, pz, 0.5 * q, 0.6 * q, 0.5 * q), clay2); B.add(T.ring, M(px, y + 2.9 * q, pz, 0.6 * q, 0.6 * q, 0.6 * q, Math.PI / 2, 0, 0), clay); }
        }
        return 1.1 * s;
      }
      if (k === 'cairns') {
        const st = tint(0x8a8e98), st2 = tint(0xb8bcc4); let yy = y - 0.2, w = 1.5 * s;
        for (let i = 0; i < 5; i++) { B.add(T.ico, M(x + (r() - 0.5) * 0.3, yy + w * 0.3, z + (r() - 0.5) * 0.3, w, w * 0.42, w * 0.9, 0, r() * 6, 0), i % 2 ? st2 : st); yy += w * 0.62; w *= 0.78; }
        return 1.2 * s;
      }
      if (k === 'fins') {
        const steel = tint(0x7a8694), steel2 = tint(0xc0c8d0);
        for (let i = 0; i < 3; i++) B.add(T.box, M(x + Math.cos(a + i * 2) * i, y - 0.6, z + Math.sin(a + i * 2) * i, (2.4 - i * 0.6) * s, (5 - i * 1.4) * s, 0.25, (r() - 0.5) * 0.5, a + i * 0.7, (r() - 0.5) * 0.7), steel, steel2);
        G.add(T.ico, M(x, y + 0.5, z, 0.2, 0.2, 0.2), tint(0x7dfff0));
        return 0;
      }
      if (k === 'wheels') {
        const st = tint(0x8a8478), st2 = tint(0xb8b0a0), R2 = 2.2 * s;
        B.add(T.cyl, M(x, y + R2 * 0.7, z, R2, 0.7, R2, Math.PI / 2, a, 0), st, st2);
        B.add(T.ring, M(x + Math.sin(a) * 0.72, y + R2 * 0.7, z + Math.cos(a) * 0.72, R2 * 0.6, R2 * 0.6, 0.5, 0, a, 0), st2);
        G.add(T.ico, M(x + Math.sin(a) * 0.75, y + R2 * 0.7, z + Math.cos(a) * 0.75, 0.3, 0.3, 0.12, 0, a, 0), tint(0xffc070));
        return 0;
      }
      if (k === 'snags') {
        const wood = tint(0xb8a890), wood2 = tint(0xe0d6c4), h = 5 * s;
        seg(B, T.cylT, x, y - 0.4, z, 0.08, 1, 0.05, h, 0.45 * s, wood, wood2);
        for (let i = 0; i < 4; i++) { const b = a + i * 1.7, hy = y + h * (0.45 + i * 0.13); seg(B, T.cylT, x, hy, z, Math.cos(b) * 0.75, 0.6, Math.sin(b) * 0.75, (2.6 - i * 0.4) * s, 0.16 * s, wood2); }
        return 0.5 * s;
      }
      if (k === 'columns') return F.column(B, x, y, z, r, tint(0xb8b0a0), tint(0xe8e2d4));
      if (k === 'logs') {
        const bark = tint(0x5a4234), bark2 = tint(0x8a6a50), len = 7 * s, R2 = 1.3 * s, dx = Math.sin(a), dz = Math.cos(a);
        seg(B, T.cyl, x - dx * len / 2, y + R2 * 0.75, z - dz * len / 2, dx, 0, dz, len, R2, bark, bark2);
        B.add(T.cap, M(x, y + R2 * 1.55, z, R2 * 0.9, 0.5, R2 * 1.3, 0, a, 0), tint(0x5a9a5a));
        for (let i = 0; i < 3; i++) G.add(T.ico, M(x + dx * (i - 1) * 2 + dz * R2, y + 0.4, z + dz * (i - 1) * 2 - dx * R2, 0.22, 0.3, 0.22), tint(0xffd890));
        return 0;
      }
      if (k === 'menhirs') {
        const st = tint(0x6a6e78), st2 = tint(0xa0a4ac), n = 1 + Math.floor(r() * 3);
        for (let i = 0; i < n; i++) B.add(T.box, M(x + Math.cos(a + i * 2.2) * i * 2.4, y - 0.8, z + Math.sin(a + i * 2.2) * i * 2.4, 1.3 * s, (4.5 - i) * s, 0.8 * s, (r() - 0.5) * 0.25, r() * 6, (r() - 0.5) * 0.25), st, st2);
        return 0.9 * s;
      }
      if (k === 'geodes') {
        B.add(T.cap, M(x, y - 0.3, z, 2 * s, 1.5 * s, 2 * s, 0.5, a, 0), tint(0x4a4650), tint(0x7a7684));
        const c = [tint(0xc8a0ff), tint(0xfff0ff), tint(0x9ad8ff)];
        for (let i = 0; i < 5; i++) G.add(T.oct, M(x + Math.sin(a) * 0.9 + (r() - 0.5) * 1.6, y + 0.5, z + Math.cos(a) * 0.9 + (r() - 0.5) * 1.6, 0.25, 0.7 + r(), 0.25, (r() - 0.5) * 0.9, 0, (r() - 0.5) * 0.9), c[i % 3]);
        return 1.5 * s;
      }
      if (k === 'shells') {
        const sh = tint(0xf0d8c8), sh2 = tint(0xffb8a8);
        for (let i = 0; i < 7; i++) { const b = a + i * 0.9, rr = (1.8 - i * 0.22) * s, q = (1.3 - i * 0.15) * s; B.add(T.ball, M(x + Math.cos(b) * rr, y + q * 0.5 + i * 0.28 * s, z + Math.sin(b) * rr, q, q, q), i % 2 ? sh : sh2); }
        return 1.6 * s;
      }
      if (k === 'shards') {
        const ice = tint(0xbfe8ff), ice2 = tint(0xffffff);
        for (let i = 0; i < 3; i++) B.add(T.oct, M(x + Math.cos(a + i * 2.1) * i * 0.9, y + 1.2, z + Math.sin(a + i * 2.1) * i * 0.9, 0.7 * s, (3.6 - i) * s, 0.7 * s, (r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5), ice, ice2);
        return 0.8 * s;
      }
      // upturned boats
      const wood = tint(0x6a4a34), wood2 = tint(0x9a7a5a);
      B.add(T.cap, M(x, y - 0.2, z, 1.4 * s, 1.5 * s, 3.4 * s, 0, a, 0), wood, wood2);
      seg(B, T.cyl, x - Math.sin(a) * 3.3 * s, y + 1.3 * s, z - Math.cos(a) * 3.3 * s, Math.sin(a), 0, Math.cos(a), 6.6 * s, 0.12, wood);
      return 1.3 * s;
    },
    bulb(B, G, x, y, z, r, stalk, glow) {
      let px = x, py = y - 0.3, pz = z, dx = (r() - 0.5) * 0.3, dy = 1, dz = (r() - 0.5) * 0.3;
      const bend = (r() - 0.5) * 0.7, bendz = (r() - 0.5) * 0.7, s = 0.7 + r() * 1.5, len = (1.8 + r() * 2.4) * s;
      for (let i = 0; i < 3; i++) {
        const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l;
        seg(B, T.cyl, px, py, pz, dx, dy, dz, len, 0.13 * s * (1 - i * 0.2), stalk);
        px += dx * len; py += dy * len; pz += dz * len; dx += bend; dz += bendz; dy -= 0.12;
      }
      const br = (0.45 + r() * 0.6) * s;
      G.add(T.ball, M(px, py - br * 0.4, pz, br, br * 1.2, br), glow, [1, 1, 0.9]);
      return 0.25 * s;
    },
    fan(B, x, y, z, r, c, c2) {
      const n = 3 + Math.floor(r() * 3), s = 1 + r() * 2;
      for (let i = 0; i < n; i++) B.add(T.cone, M(x, y - 0.1, z, 0.5 * s, 2.2 * s, 0.08 * s, 0.5 + r() * 0.5, i * TAU / n + r(), 0), c, c2);
    },
    floatRock(B, G, x, y, z, r, rock, moss, glow) {
      const s = 1.2 + r() * 3, hy = y + 5 + r() * 15;
      B.add(T.ico, M(x, hy, z, s * 1.3, s * 0.8, s * 1.3, 0, r() * 6, 0), rock);
      B.add(T.cap, M(x, hy + s * 0.25, z, s * 1.1, s * 0.4, s * 1.1), moss);
      G.add(T.cone, M(x, hy - s * 0.3, z, s * 0.55, -s * 1.3, s * 0.55), glow, [glow[0] * 0.2, glow[1] * 0.2, glow[2] * 0.3]);
      for (let i = 0; i < 2; i++) B.add(T.ico, M(x + (r() - 0.5) * s * 2, hy - s * (1.5 + r() * 2), z + (r() - 0.5) * s * 2, 0.3 * s, 0.25 * s, 0.3 * s, r(), r(), r()), rock);
    },
    monolith(B, G, x, y, z, r, c, glow) {
      const h = 3 + r() * 6, rx = (r() - 0.5) * 0.25, ry = r() * 6, rz = (r() - 0.5) * 0.25;
      B.add(T.box, M(x, y - 0.6, z, 1.2, h, 0.8, rx, ry, rz), c);
      const e = _m.elements, k = 0.62, bx = e[12] + e[4] * k, by = e[13] + e[5] * k, bz = e[14] + e[6] * k;
      G.add(T.box, M(bx, by, bz, 1.27, 0.14, 0.87, rx, ry, rz), glow);
      return 0.9;
    },
    building(B, G, x, y, z, r, cols, ox, oz) {
      const gx = Math.round((ox + x) / 18) * 18 - ox, gz = Math.round((oz + z) / 18) * 18 - oz;
      const w = 7 + r() * 6, d = 7 + r() * 6, h = 8 + r() * r() * 46, c = tint([0x8a909c, 0xa09a90, 0x76808e, 0x9a8a84][Math.floor(r() * 4)]);
      const dk = [c[0] * 0.6, c[1] * 0.6, c[2] * 0.6];
      B.add(T.box, M(gx, y - 3, gz, w, h + 3, d), dk, c);
      if (r() < 0.45) B.add(T.cap, M(gx + (r() - 0.5) * w * 0.3, y + h - 0.1, gz + (r() - 0.5) * d * 0.3, w * 0.55, 1.1, d * 0.55), tint(0x3f7a4a), tint(0x6fae5a));
      for (let k = 1; k < 3; k++) B.add(T.box, M(gx, y + h * k / 3, gz, w + 0.3, 0.35, d + 0.3), dk);
      if (r() < 0.4) B.add(T.box, M(gx + (r() - 0.5) * w * 0.4, y + h, gz + (r() - 0.5) * d * 0.4, w * 0.4, 2 + r() * 4, d * 0.4), c);
      if (r() < 0.3) B.add(T.cyl, M(gx, y + h, gz, 0.08, 5 + r() * 5, 0.08), dk);
      const lit = tint(0xffd27a), n = Math.floor(r() * 6);
      for (let i = 0; i < n; i++) {
        const side = Math.floor(r() * 4), wy = y + 2 + r() * (h - 4), t = (r() - 0.5) * 0.7;
        const sx = side === 0 ? w / 2 : side === 1 ? -w / 2 : t * w, sz = side === 2 ? d / 2 : side === 3 ? -d / 2 : t * d;
        G.add(T.box, M(gx + sx, wy, gz + sz, side < 2 ? 0.14 : 1, 1.3, side < 2 ? 1 : 0.14), lit);
      }
      cols.push(ox + gx, oz + gz, Math.max(w, d) * 0.5);
    },
    lamp(B, G, x, y, z, r, c, glow) {
      const a = r() * 6;
      B.add(T.cyl, M(x, y - 0.3, z, 0.09, 6.3, 0.09, (r() - 0.5) * 0.2, 0, (r() - 0.5) * 0.2), c);
      const e = _m.elements, tx = e[4] + e[12], ty = e[5] + e[13], tz = e[6] + e[14];
      seg(B, T.cyl, tx, ty, tz, Math.sin(a), 0, Math.cos(a), 1.4, 0.07, c);
      if (r() < 0.6) G.add(T.ico, M(tx + Math.sin(a) * 1.4, ty - 0.25, tz + Math.cos(a) * 1.4, 0.3, 0.3, 0.3), glow);
    },
    wreck(B, x, y, z, r, c) {
      const ry = r() * 6, rz = (r() - 0.5) * 0.2;
      B.add(T.box, M(x, y - 0.2, z, 2, 1.1, 4.4, 0, ry, rz), c);
      B.add(T.box, M(x, y + 0.85, z, 1.8, 0.8, 2.1, 0, ry, rz), [c[0] * 0.7, c[1] * 0.7, c[2] * 0.7]);
      return 1.9;
    },
    column(B, x, y, z, r, c, c2) {
      const u = r(), h = u < 0.4 ? 1.2 + r() * 3 : 6 + r() * 2;
      if (u < 0.15) { const a = r() * 6; seg(B, T.cyl, x, y + 0.5, z, Math.sin(a), 0.05, Math.cos(a), 5 + r() * 2, 0.55, c2); return 0; }
      B.add(T.box, M(x, y - 0.5, z, 1.6, 0.9, 1.6), c);
      B.add(T.cyl, M(x, y + 0.4, z, 0.55, h, 0.55), c, c2);
      if (u >= 0.4) B.add(T.box, M(x, y + 0.4 + h, z, 1.5, 0.45, 1.5), c2);
      return 0.75;
    },
    colonnade(B, x, y, z, r, c, c2, cols, ox, oz) {
      const a = r() * 6, dx = Math.sin(a), dz = Math.cos(a), h = 6.5, top = r() < 0.7;
      for (let i = 0; i < 4; i++) {
        const px = x + dx * (i - 1.5) * 3.3, pz = z + dz * (i - 1.5) * 3.3;
        B.add(T.box, M(px, y - 0.6, pz, 1.5, 1, 1.5, 0, a, 0), c);
        B.add(T.cyl, M(px, y + 0.4, pz, 0.5, h, 0.5), c, c2);
        cols.push(ox + px, oz + pz, 0.7);
      }
      if (top) { B.add(T.box, M(x, y + 0.4 + h, z, 1.4, 0.9, 11.6, 0, a, 0), c2); B.add(T.box, M(x, y + 1.3 + h, z, 1.8, 0.3, 12, 0, a, 0), c); }
    },
    statue(B, x, y, z, r, c, c2) {
      const ry = r() * 6;
      B.add(T.box, M(x, y - 0.4, z, 1.4, 1.9, 1.4, 0, ry, 0), c);
      B.add(T.cylT, M(x, y + 1.5, z, 0.5, 1.9, 0.38, 0, ry, 0), c2);
      if (r() < 0.7) B.add(T.ball, M(x, y + 3.75, z, 0.38, 0.42, 0.38), c2);
      return 0.9;
    },
    cypress(B, x, y, z, r, c, c2) {
      const h = 6 + r() * 6, w = 0.8 + r() * 0.6;
      B.add(T.cone, M(x, y - 0.3, z, w, h, w, 0, r() * 6, 0), c, c2);
      return 0.45;
    },
    pine(B, x, y, z, r, bark, c, snow) {
      const s = 0.8 + r() * 1.3;
      B.add(T.cyl, M(x, y - 0.3, z, 0.22 * s, 2.4 * s, 0.22 * s), bark);
      for (let i = 0; i < 3; i++) B.add(T.cone, M(x, y + (1.4 + i * 1.7) * s, z, (2 - i * 0.5) * s, 2.8 * s, (2 - i * 0.5) * s, 0, r() * 6, 0), c, snow);
      return 0.35 * s;
    }
  };

  // What grows in each region. Returns the collision radius of what it planted (0 for none).
  function plant(id, B, G, x, y, z, r, wet, cols, ox, oz) {
    const u = r();
    switch (id) {
      case 0:
        if (wet) return 0;
        if (u < 0.26) return F.puffTree(B, x, y, z, r, tint(0x6b4a5a), [tint(0xff9ec4), tint(0xfff1d6), tint(0xffc76b)]);
        if (u < 0.36) return F.stone(B, x, y, z, r, tint(0x8f9aa8), 0.6 + r() * 1.4);
        if (u < 0.6) { F.flower(B, G, x, y, z, r, tint(0x5fbf86), tint(r() < 0.5 ? 0xfff3a0 : 0xffa8d8)); return 0; }
        F.tuft(B, x, y, z, r, tint(0x7fd08a)); return 0;
      case 1:
        if (wet) return 0;
        if (u < 0.2) return F.shroom(B, G, x, y, z, r, 6 + r() * 16, tint(0xe8dcc8), tint(0xff5a7a), tint(0xffb0a0), tint(0xffd0e0));
        if (u < 0.5) return F.shroom(B, G, x, y, z, r, 1.4 + r() * 3.6, tint(0xe8dcc8), tint(r() < 0.5 ? 0xffb03a : 0x6fe3ff), tint(0xfff0c0), tint(0xc0f8ff));
        if (u < 0.8) { F.tinyShrooms(B, G, x, y, z, r, tint(0xd8d0e8), tint(r() < 0.5 ? 0x7dffd8 : 0xff9af0)); return 0; }
        F.tuft(B, x, y, z, r, tint(0x7a5fc0)); return 0;
      case 2:
        if (u < 0.4) return F.crystals(B, G, x, y, z, r, [tint(0x6ff7ff), tint(0xff7be9), tint(0xb18cff)], tint(0x8884b8), true);
        if (u < 0.55) return F.stone(B, x, y, z, r, tint(0x9a96c8), 0.8 + r() * 1.8);
        F.crystals(B, G, x, y, z, r, [tint(0x6ff7ff), tint(0xffffff)], null, false); return 0;
      case 3:
        if (wet) return 0;
        if (u < 0.3) return F.coral(B, G, x, y, z, r, tint(r() < 0.5 ? 0xff5e8a : 0xff9a3c), tint(0xfff3c8));
        if (u < 0.39) { F.arch(B, x, y, z, r, tint(0xe8a888), cols, ox, oz); return 0; }
        if (u < 0.52) return F.spire(B, x, y, z, r, tint(0xc8785e), tint(0xffe0b8));
        if (u < 0.66) return F.stone(B, x, y, z, r, tint(0xe0a080), 0.6 + r() * 1.2);
        F.tuft(B, x, y, z, r, tint(0xffc890)); return 0;
      case 4:
        if (wet) {
          if (u < 0.62) F.lily(B, G, x, z, r, tint(0x3fbf9a), tint(0xfff0a8));
          else if (y > -1.4) F.reed(B, G, x, y, z, r, tint(0x2f8f7a), tint(0x9dfff0));
          return 0;
        }
        if (u < 0.4) { F.reed(B, G, x, y, z, r, tint(0x2f8f7a), tint(0x9dfff0)); return 0; }
        if (u < 0.55) return F.spire(B, x, y, z, r, tint(0x2a5a66), tint(0x7fd0c0));
        F.tuft(B, x, y, z, r, tint(0x5fd0a8)); return 0;
      case 5:
        if (u < 0.12) return F.relic(B, G, x, y, z, r);
        if (u < 0.32) return F.spire(B, x, y, z, r, tint(0xa89878), tint(0xfff6e0));
        if (u < 0.55) return F.stone(B, x, y, z, r, tint(0xd8cdb0), 0.7 + r() * 1.8);
        if (u < 0.65) { F.flower(B, G, x, y, z, r, tint(0xb0a078), tint(0xff8a5c)); return 0; }
        F.tuft(B, x, y, z, r, tint(0xc8b890)); return 0;
      case 6:
        if (wet) return 0;
        if (u < 0.5) return F.bulb(B, G, x, y, z, r, tint(0x1f6f58), tint([0xffe36a, 0x7dffb0, 0xff8a5c][Math.floor(r() * 3)]));
        if (u < 0.75) { F.fan(B, x, y, z, r, tint(0x1a5f4a), tint(0x58c87a)); return 0; }
        F.tuft(B, x, y, z, r, tint(0x3fae6a)); return 0;
      case 7:
        if (u < 0.28) { F.floatRock(B, G, x, y, z, r, tint(0x66708c), tint(0x7fc8a0), tint(0x8fe8ff)); return 0; }
        if (u < 0.4) return F.monolith(B, G, x, y, z, r, tint(0x2e3448), tint(0x8fe8ff));
        if (u < 0.58) return F.stone(B, x, y, z, r, tint(0x7a86a0), 0.8 + r() * 2);
        F.tuft(B, x, y, z, r, tint(0x8fb8a8)); return 0;
      case 8:
        if (u < 0.34) { F.building(B, G, x, y, z, r, cols, ox, oz); return 0; }
        if (u < 0.48) { F.lamp(B, G, x, y, z, r, tint(0x2a2c32), tint(0xffe0a0)); return 0; }
        if (u < 0.57) return F.wreck(B, x, y, z, r, tint(r() < 0.5 ? 0x8a4a34 : 0x4a5a6a));
        if (u < 0.72) return F.stone(B, x, y, z, r, tint(0x6a6c72), 0.6 + r() * 1.5);
        F.tuft(B, x, y, z, r, tint(0x6f9a5a)); return 0;
      case 9:
        if (wet) return 0;
        if (u < 0.15) { F.colonnade(B, x, y, z, r, tint(0xbdb6a6), tint(0xefe9db), cols, ox, oz); return 0; }
        if (u < 0.36) return F.column(B, x, y, z, r, tint(0xbdb6a6), tint(0xefe9db));
        if (u < 0.44) return F.statue(B, x, y, z, r, tint(0xbdb6a6), tint(0xefe9db));
        if (u < 0.62) return F.cypress(B, x, y, z, r, tint(0x1f4a34), tint(0x4f8a4a));
        if (u < 0.7) { F.arch(B, x, y, z, r, tint(0xd8d2c2), cols, ox, oz); return 0; }
        if (u < 0.8) return F.stone(B, x, y, z, r, tint(0xcfc9b8), 0.6 + r() * 1.3);
        if (u < 0.9) { F.flower(B, G, x, y, z, r, tint(0x7f9a52), tint(0xff7a6a)); return 0; }
        F.tuft(B, x, y, z, r, tint(0xa8b068)); return 0;
      case 10:
        if (wet) return 0;
        if (u < 0.3) return F.pine(B, x, y, z, r, tint(0x4a3a34), tint(0x1f4a44), [0.95, 0.97, 1]);
        if (u < 0.45) return F.stone(B, x, y, z, r, tint(0x8a96a2), 0.8 + r() * 2.2);
        if (u < 0.55) { F.crystals(B, G, x, y, z, r, [tint(0xbfe8ff), tint(0xffffff)], null, false); return 0; }
        if (u < 0.6) return F.relic(B, G, x, y, z, r);
        F.tuft(B, x, y, z, r, tint(0xc8c0a0)); return 0;
      case 11:
        if (wet) return 0;
        if (u < 0.09) return F.puffTree(B, x, y, z, r, tint(0x6b4a3a), [tint(0xffffff), tint(0xffd9e8), tint(0xbfe8a0)]);
        if (u < 0.14) return F.stone(B, x, y, z, r, tint(0x9aa39a), 0.5 + r() * 1.1);
        if (u < 0.72) { F.flower(B, G, x, y, z, r, tint(0x5fbf6a), tint([0xfff3a0, 0xffa8d8, 0xffffff, 0xb8a8ff][Math.floor(r() * 4)])); return 0; }
        F.tuft(B, x, y, z, r, tint(0x8fdc8a)); return 0;
      case 12:
        if (wet) return 0;
        if (u < 0.1) return F.palm(B, x, y, z, r, tint(0x8a6a4a), tint(0x3f8f4a), tint(0x8fd06a));
        if (u < 0.17) return F.stone(B, x, y, z, r, tint(0xc8a878), 0.6 + r() * 1.6);
        if (u < 0.4) { F.tuft(B, x, y, z, r, tint(0xb8a860)); return 0; }
        return 0;
      case 13:
        if (wet) return 0;
        if (u < 0.3) return F.bamboo(B, x, y, z, r, tint(0x6fae5a), tint(0x9fdc7a));
        if (u < 0.38) return F.stone(B, x, y, z, r, tint(0x8f9a94), 0.7 + r() * 2);
        if (u < 0.56) { F.flower(B, G, x, y, z, r, tint(0x5fbf6a), tint(r() < 0.5 ? 0xffd0e0 : 0xfff3a0)); return 0; }
        F.tuft(B, x, y, z, r, tint(0x7fc87a)); return 0;
      case 14:
        if (wet) return 0;
        if (u < 0.24) return F.pine(B, x, y, z, r, tint(0x4a3a2c), tint(0x245a3a), tint(0x3f8a54));
        if (u < 0.38) return F.puffTree(B, x, y, z, r, tint(0xeeeae0), [tint(0x8fd06a), tint(0xb8e080), tint(0x6fb85a)]);
        if (u < 0.47) return F.stone(B, x, y, z, r, tint(0x7f8a84), 0.8 + r() * 2.4);
        if (u < 0.53) { F.tinyShrooms(B, G, x, y, z, r, tint(0xf0e8d8), tint(0xff5a4a)); return 0; }
        if (u < 0.7) { F.flower(B, G, x, y, z, r, tint(0x4f9a5a), tint(r() < 0.6 ? 0x6a7aff : 0xff8ab0)); return 0; }
        F.tuft(B, x, y, z, r, tint(0x6fb878)); return 0;
      case 15:
        if (wet) return 0;
        if (u < 0.06) return F.acacia(B, x, y, z, r, tint(0x6a4a34), tint(0x5f8a3a), tint(0x9fb85a));
        if (u < 0.1) return F.stone(B, x, y, z, r, tint(0xa88a6a), 0.6 + r() * 1.6);
        if (u < 0.8) { F.tuft(B, x, y, z, r, tint(0xd8c070)); return 0; }
        return 0;
      case 16:
        if (wet) return 0;
        if (u < 0.3) return F.puffTree(B, x, y, z, r, tint(0x4a3a2a), [tint(0x1f7a3a), tint(0x2f9a4a), tint(0x4fb85a)]);
        if (u < 0.4) return F.palm(B, x, y, z, r, tint(0x5a4a34), tint(0x1f7a3a), tint(0x6fd06a));
        if (u < 0.5) return F.bulb(B, G, x, y, z, r, tint(0x2f7a4a), tint([0xff7ab0, 0xffb04a, 0xb07aff][Math.floor(r() * 3)]));
        if (u < 0.68) { F.fan(B, x, y, z, r, tint(0x1f6a34), tint(0x5fc86a)); return 0; }
        if (u < 0.73) return F.stone(B, x, y, z, r, tint(0x6a7a6a), 0.7 + r() * 2);
        F.tuft(B, x, y, z, r, tint(0x3fa85a)); return 0;
      case 17:
        if (wet) return 0;
        if (u < 0.2) { F.fan(B, x, y, z, r, tint(0x2f7a3a), tint(0x8fd06a)); return 0; }
        if (u < 0.3) return F.palm(B, x, y, z, r, tint(0x6a5a3a), tint(0x2f7a3a), tint(0x8fc85a), 0.55);
        if (u < 0.36) return F.palm(B, x, y, z, r, tint(0x5a4a34), tint(0x2a6a3a), tint(0x6fb85a), 1.5);
        if (u < 0.44) return F.stone(B, x, y, z, r, tint(0x8a8a7a), 0.8 + r() * 2.6);
        if (u < 0.56) { F.reed(B, G, x, y, z, r, tint(0x4f9a4a), tint(0xd8ffa0)); return 0; }
        F.tuft(B, x, y, z, r, tint(0x6fb85a)); return 0;
      case 18:
        if (wet) return 0;
        if (u < 0.1) return F.spire(B, x, y, z, r, tint(0x1f4a34), tint(0x3f7a4a));
        if (u < 0.2) return F.puffTree(B, x, y, z, r, tint(0x7a7068), [tint(0x8fa07a), tint(0xa8b890), tint(0x7f946a)]);
        if (u < 0.27) return F.stone(B, x, y, z, r, tint(0xe0dcd0), 0.6 + r() * 1.6);
        if (u < 0.5) { F.flower(B, G, x, y, z, r, tint(0x7f9a52), tint(r() < 0.7 ? 0xff4a3a : 0xfff3a0)); return 0; }
        F.tuft(B, x, y, z, r, tint(0xa8b068)); return 0;
      default:
        return 0;
    }
  }

  // ---------- chunks ----------
  const chunkIndex = (() => {
    const idx = [], n = CELLS + 1;
    for (let j = 0; j < CELLS; j++) for (let i = 0; i < CELLS; i++) {
      const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    return new THREE.BufferAttribute(new Uint16Array(idx), 1);
  })();

  function buildChunk(cx, cz) {
    const n = CELLS + 1, pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), hs = new Float32Array(n * n);
    const ox = cx * CS, oz = cz * CS;
    let k = 0, lo = 1e9, hi = -1e9;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const h = sample(ox + i * STEP, oz + j * STEP, true);
      hs[k] = h; if (h < lo) lo = h; if (h > hi) hi = h;
      pos[k * 3] = i * STEP; pos[k * 3 + 1] = h; pos[k * 3 + 2] = j * STEP;
      col[k * 3] = _c[0]; col[k * 3 + 1] = _c[1]; col[k * 3 + 2] = _c[2];
      k++;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(chunkIndex);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(CS / 2, (lo + hi) / 2, CS / 2), Math.hypot(CS * 0.71, (hi - lo) / 2));
    const ch = { cx, cz, hs, meshes: [], cols: [], wisps: [] };
    const add = m => { if (!m) return; m.position.set(ox, 0, oz); m.updateMatrix(); m.matrixAutoUpdate = false; scene.add(m); ch.meshes.push(m); };
    add(new THREE.Mesh(g, terrainMat));
    W.chunks.set(cx + ',' + cz, ch);

    const small = W.theme.small, nc = small ? Math.round(small.L / CS) : 0, kx = small ? wrapI(cx, nc) : cx, kz = small ? wrapI(cz, nc) : cz;
    const r = mulberry32(hashI(kx, kz, 7)), B = new Builder(), G = new Builder();
    // a small world has only stones lying about, and a few that shine
    if (small) for (let i = 0; i < 15; i++) {
      const lx = r() * CS, lz = r() * CS, x = ox + lx, z = oz + lz, big = r(), c = raw([0x8a8e9c, 0xa4a8b6, 0x6e7282][i % 3]);
      if (Math.hypot(wrapD(x - small.cell / 2, small.cell), wrapD(z - small.cell / 2, small.cell)) < 30) continue;
      const y = W.ground(x, z);
      if (big > 0.9) F.crystals(B, G, lx, y, lz, r, [raw(0xbfeaff), raw(0xdfe8ff)], raw(0x8a8e9c), false);
      else { const rad = F.stone(B, lx, y, lz, r, c, big > 0.7 ? 1.3 + r() * 1.6 : 0.35 + r() * 0.7); if (rad > 0) ch.cols.push(x, z, rad); }
    }
    for (let i = 0; i < (small ? 0 : 46); i++) {
      const lx = r() * CS, lz = r() * CS, x = ox + lx, z = oz + lz;
      const id = W.biomeAt(x, z);
      if (W.bW < 0.6 && r() < 0.45) continue;
      const lm = landmarkInfo(Math.floor(x / LC), Math.floor(z / LC));
      if (lm && (x - lm.x) * (x - lm.x) + (z - lm.z) * (z - lm.z) < 36 * 36) continue;
      const y = W.ground(x, z);
      const rad = plant(id, B, G, lx, y, lz, r, y < 0.25, ch.cols, ox, oz);
      if (rad > 0) ch.cols.push(x, z, rad);
    }
    add(B.mesh(litMat)); add(G.mesh(glowMat));

    const nw = r() < 0.5 ? 1 : (r() < 0.2 ? 2 : 0);
    for (let i = 0; i < nw; i++) {
      const x = ox + 6 + r() * (CS - 12), z = oz + 6 + r() * (CS - 12), id = W.realm + ':' + kx + ':' + kz + ':' + i;
      if (gotIds.has(id)) continue;
      const s = new THREE.Sprite(wispMat), y = Math.max(W.ground(x, z), 0) + 1.7;
      s.scale.setScalar(1.7); s.position.set(x, y, z); scene.add(s);
      ch.wisps.push({ id, x, y, z, s, ph: r() * 6 });
    }
  }
  function dropChunk(key, ch) {
    for (const m of ch.meshes) { scene.remove(m); m.geometry.dispose(); }
    for (const w of ch.wisps) scene.remove(w.s);
    W.chunks.delete(key);
  }
  W.addWisp = function (x, z, id) {
    const ch = W.chunks.get(Math.floor(x / CS) + ',' + Math.floor(z / CS));
    if (!ch || gotIds.has(id)) return false;
    const s = new THREE.Sprite(wispMat), y = Math.max(W.ground(x, z), 0) + 1.7;
    s.scale.setScalar(1.7); s.position.set(x, y, z); scene.add(s);
    ch.wisps.push({ id, x, y, z, s, ph: Math.random() * 6 });
    return true;
  };
  W.forWisps = function (px, pz, fn) {
    const cx = Math.floor(px / CS), cz = Math.floor(pz / CS);
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const ch = W.chunks.get((cx + i) + ',' + (cz + j));
      if (ch) for (let k = ch.wisps.length - 1; k >= 0; k--) if (gotIds.has(ch.wisps[k].id) || fn(ch.wisps[k])) { scene.remove(ch.wisps[k].s); ch.wisps.splice(k, 1); }
    }
  };
  // Pushes a point out of tree trunks, rocks and landmark walls.
  W.collide = function (p, rad) {
    const cx = Math.floor(p.x / CS), cz = Math.floor(p.z / CS);
    let hit = false;
    const push = a => {
      for (let k = 0; k < a.length; k += 3) {
        const dx = p.x - a[k], dz = p.z - a[k + 1], rr = a[k + 2] + rad, d2 = dx * dx + dz * dz;
        if (d2 < rr * rr && d2 > 1e-6) { const d = Math.sqrt(d2), f = (rr - d) / d; p.x += dx * f; p.z += dz * f; hit = true; }
      }
    };
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const ch = W.chunks.get((cx + i) + ',' + (cz + j)); if (ch) push(ch.cols); }
    for (const o of W.active.values()) {
      if (!o.cols.length) continue;
      if (o.solids && p.y != null && floorIn(o, p.x, p.z, p.y) > W.ground(p.x, p.z) + 0.15) continue;
      push(o.cols);
    }
    return hit;
  };

  // ---------- standing on places ----------
  const STEP_UP = 1.5;
  let _lo = 0, _hi = 0, _steep = false, _step = STEP_UP;   // _step: how high a step can be taken (more from the bare ground: a dog scrambles up)
  // the span of one solid over a point (in the place's own frame); false when the point is outside it
  function span(s, x, z) {
    const top = s.k < 3, dx = x - s.x - (top ? s.ux : 0), dz = z - s.z - (top ? s.uz : 0);
    const lx = (dx * s.d - s.b * dz) / s.det, lz = (s.a * dz - s.c * dx) / s.det;
    if (s.k === 1) {
      if (Math.abs(lx) > 0.5 || Math.abs(lz) > 0.5) return false;
      _hi = s.y + s.uy - (s.ux * dx + s.uz * dz) / s.uy; _lo = _hi - s.uy; _steep = false; return true;
    }
    const m = s.k === 5 ? Math.abs(lx) + Math.abs(lz) : Math.sqrt(lx * lx + lz * lz);
    if (m > s.f) return false;
    const asp = s.uy / s.rad;
    if (s.k === 2) { _hi = s.y + s.uy - (s.ux * dx + s.uz * dz) / s.uy; _lo = s.y; _steep = false; }
    else if (s.k === 3) { _hi = s.y + s.uy * (1 - m); _lo = s.y; _steep = asp > 1.5; }
    else if (s.k === 5) { const h = s.uy * (1 - m); _hi = s.y + h; _lo = s.y - h; _steep = asp * 1.41 > 1.5; }
    else { const q = Math.sqrt(Math.max(0, 1 - m * m)), h = s.uy * q; _hi = s.y + h; _lo = s.k === 6 ? s.y : s.y - h; _steep = asp * m / Math.max(q, 0.05) > 1.5; }
    return true;
  }
  let _px = 0, _pz = 0, _py = 0, _sc = 1;
  function into(o, x, z, y) {
    const gx = x - o.info.x, gz = z - o.info.z; _sc = o.group.scale.x || 1;
    const R = o.solidR * _sc + 1;
    if (gx * gx + gz * gz > R * R) return false;
    const a = o.group.rotation.y, ca = Math.cos(a), sa = Math.sin(a);
    _px = (gx * ca - gz * sa) / _sc; _pz = (gx * sa + gz * ca) / _sc; _py = (y - o.y) / _sc;
    return true;
  }
  let _best = null;
  // the highest thing in one place that can be stepped onto from height y, or -1e9
  function floorIn(o, x, z, y) {
    if (!into(o, x, z, y)) return -1e9;
    let best = -1e9; _best = null;
    for (const s of o.solids) {
      if (!span(s, _px, _pz)) continue;
      if (_hi <= _py + (_steep ? 0.06 : _step / _sc) && _hi > best) { best = _hi; _best = s; W.sfSteep = _steep; }
    }
    return best > -1e8 ? o.y + best * _sc : -1e9;
  }
  W.solidFloor = function (x, z, y, step) {
    _step = step || STEP_UP;
    let best = -1e9; W.sfSteep = false; let st = false;
    for (const o of W.active.values()) {
      if (!o.solids) continue;
      const f = floorIn(o, x, z, y);
      if (f > best) {
        best = f; st = W.sfSteep;
        if (st && _best) { const a = o.group.rotation.y, lx = _px - _best.x, lz = _pz - _best.z, l = Math.hypot(lx, lz) || 1; W.sfX = (lx * Math.cos(a) + lz * Math.sin(a)) / l; W.sfZ = (-lx * Math.sin(a) + lz * Math.cos(a)) / l; }
      }
    }
    W.sfSteep = st;
    return best;
  };
  // is there a wall here for someone whose feet are at height y?
  W.blocked = function (x, z, y, step) {
    _step = step || STEP_UP;
    for (const o of W.active.values()) {
      if (!o.solids || !into(o, x, z, y)) continue;
      for (const s of o.solids) {
        if (!span(s, _px, _pz)) continue;
        if (_lo < _py + 1.2 / _sc && _hi > _py + (_steep ? 0.06 : _step / _sc)) return true;
      }
    }
    return false;
  };

  // ---------- landmarks: the big things worth walking to ----------
  // What a column of light leads to must not be guessable. So:
  //  - a world shows each of its own kinds of place at most twice;
  //  - every other light leads to a one-off: a thing that stands once in a world, and that Minni has not
  //    found in ANY world before, for as long as there are such things left;
  //  - each world draws its one-offs from its own stretch of the list, so that the thing left unvisited
  //    in one world is not standing in the next one too;
  //  - nothing is the same kind as a place close by.
  const KIND_MAX = 2, KIND_AGAIN = 8, ODD = typeof ODD_DEFS !== 'undefined' ? Object.keys(ODD_DEFS) : [], ODD_SPAN = 9, ODD_STEP = 37;   // worlds next to each other start 37 apart in the list
  let poolKey = null, pool = [], oddOrder = null;
  function kindCounts() {
    const n = new Map(), all = new Map(), pre = W.realm + ':';
    if (W.foundType) for (const [id, t] of W.foundType) { all.set(t, (all.get(t) || 0) + 1); if (id.indexOf(pre) === 0) n.set(t, (n.get(t) || 0) + 1); }
    n.all = all;
    return n;
  }
  function nearKinds(a, b) {
    const s = new Set();
    for (let da = -2; da <= 2; da++) for (let db = -2; db <= 2; db++) { if (!da && !db) continue; const L = lmCache.get((a + da) + ',' + (b + db)); if (L) s.add(L.type); }
    return s;
  }
  function pickOdd(a, b, n, near) {
    const N = oddOrder.length; if (!N) return null;
    const from = ((W.realm * ODD_STEP) % N + N) % N;
    let lvl = 1e9; const open = [];
    for (let i = 0; i < N; i++) { const k = oddOrder[(from + i) % N]; if (n.get(k) || !MAKERS[k]) continue; const g = n.all.get(k) || 0; if (g < lvl) { lvl = g; open.length = 0; } if (g === lvl) open.push(k); }
    if (!open.length) return null;
    // not one that already stands somewhere else in this world, waiting to be found
    const out = new Set(); for (const L of lmCache.values()) if (L && !foundIds.has(L.id)) out.add(L.type);
    const m = Math.min(ODD_SPAN, open.length), st = Math.floor(hash(a, b, 37) * m) % m;
    for (let i = 0; i < open.length; i++) { const k = open[(st + i) % open.length]; if (!out.has(k)) return k; }
    for (let i = 0; i < open.length; i++) { const k = open[(st + i) % open.length]; if (!near.has(k)) return k; }
    return open[st];
  }
  function pickKind(a, b, pl) {
    if (!oddOrder) {
      const rr = realmRand(4242); oddOrder = ODD.slice();
      for (let i = oddOrder.length - 1; i > 0; i--) { const j = Math.floor(rr() * (i + 1)), t = oddOrder[i]; oddOrder[i] = oddOrder[j]; oddOrder[j] = t; }
    }
    if (poolKey !== W.realm) { poolKey = W.realm; pool = Array.from(new Set(pl || LM_TYPES.slice(1))).filter(k => MAKERS[k] && !(ODD_DEFS && ODD_DEFS[k])); }
    const n = kindCounts(), near = nearKinds(a, b), len = pool.length;
    // a chequerboard: one light leads to a place of this world, the next to a one-off
    if (len && ((a + b) & 1) === 0) {
      const st = Math.floor(hash(a, b, 31) * len) % len;
      // Never two of a kind waiting at once: the second one comes only after the first is found, and not before
      // Minni has found a good few other things in this world. After the second there are no more.
      const up = new Set(); for (const L of lmCache.values()) if (L && !foundIds.has(L.id)) up.add(L.type);
      let here = 0; for (const v of n.values()) here += v;
      for (let lvl = 0; lvl < KIND_MAX; lvl++) for (let i = 0; i < len; i++) { const k = pool[(st + i) % len]; if ((n.get(k) || 0) === lvl && !near.has(k) && !up.has(k) && (lvl === 0 || here >= KIND_AGAIN)) return k; }
    }
    const odd = pickOdd(a, b, n, near);
    if (odd) return odd;
    let best = pool[0], bn = 1e9;
    for (let i = 0; i < len; i++) { const k = pool[i], c = (n.get(k) || 0) + (near.has(k) ? 100 : 0); if (c < bn) { bn = c; best = k; } }
    return best;
  }
  // After something is found, the places Minni has not yet come close to are thought over again.
  W.rethink = function (px, pz) {
    if (W.theme.small) return;
    for (const [key, L] of Array.from(lmCache)) {
      if (!L || L.wonder || foundIds.has(L.id) || L.type === 'gate') continue;
      const o = W.active.get(L.key || L.id), d = Math.hypot(L.x - px, L.z - pz);
      if (d < 330) continue;   // near enough to have been seen through the haze: it stays what it is
      if (o) dropLandmark(o);
      lmCache.delete(key);
    }
    scanT = 0;
  };
  function landmarkInfo(a, b) {
    const key = a + ',' + b;
    let L = lmCache.get(key);
    if (L !== undefined) return L;
    if (W.theme.small) {
      // the same few places, in the same order, however far she walks
      const S = W.theme.small, A = wrapI(a, S.n), Bq = wrapI(b, S.n), type = S.places[Bq * S.n + A];
      if (!type || !MAKERS[type]) L = null;
      else {
        const wn = type.indexOf('w_') === 0, r = mulberry32(hashI(A, Bq, 15)), nouns = NAME_NOUN[type] || ['Place'];
        let place = ''; const ns = 2 + Math.floor(r() * 2);
        for (let i = 0; i < ns; i++) place += NAME_SYL[Math.floor(r() * NAME_SYL.length)];
        place = place.charAt(0).toUpperCase() + place.slice(1);
        L = { id: W.realm + ':' + A + ':' + Bq, key, a, b, ha: A, hb: Bq, type, x: (a + 0.5) * LC, z: (b + 0.5) * LC,
          name: wn && W.wonder ? W.wonder.name : typeof NAME_FIX !== 'undefined' && NAME_FIX[type] ? NAME_FIX[type] : 'The ' + NAME_ADJ[Math.floor(r() * NAME_ADJ.length)] + ' ' + nouns[Math.floor(r() * nouns.length)] + ' of ' + place };
        if (wn) L.wonder = true;
      }
      lmCache.set(key, L); return L;
    }
    const first = W.realm === 0 && a === 0 && b === 0;
    const wd = !first && W.wonder && W.wonder.a === a && W.wonder.b === b && MAKERS[W.wonder.type] ? W.wonder : null;
    if (!first && !wd && hash(a, b, 11) > 0.74) L = null;
    else {
      const tr = hash(a, b, 14), pl = W.theme.places;
      const ft = W.foundType && W.foundType.get(W.realm + ':' + a + ':' + b);
      const type = wd ? wd.type : ft && MAKERS[ft] ? ft : first ? 'circle' : tr < 0.16 && !W.theme.noGate ? 'gate' : pickKind(a, b, pl);
      const r = mulberry32(hashI(a, b, 15));
      const nouns = NAME_NOUN[type] || ['Place'];
      let place = ''; const ns = 2 + Math.floor(r() * 2);
      for (let i = 0; i < ns; i++) place += NAME_SYL[Math.floor(r() * NAME_SYL.length)];
      place = place.charAt(0).toUpperCase() + place.slice(1);
      L = {
        id: W.realm + ':' + a + ':' + b, a, b, type,
        x: (a + 0.2 + 0.6 * hash(a, b, 12)) * LC, z: (b + 0.2 + 0.6 * hash(a, b, 13)) * LC,
        name: wd ? wd.name : typeof NAME_FIX !== 'undefined' && NAME_FIX[type] ? NAME_FIX[type] : 'The ' + NAME_ADJ[Math.floor(r() * NAME_ADJ.length)] + ' ' + nouns[Math.floor(r() * nouns.length)] + ' of ' + place
      };
      if (wd) L.wonder = true;
    }
    lmCache.set(key, L);
    return L;
  }
  W.landmarkInfo = landmarkInfo;

  const MAKERS = {
    gate(o, B, G, r) {
      const Rg = 8, stone = tint(0x4a4660);
      B.add(T.ring, M(0, Rg - 0.3, 0, Rg, Rg, Rg * 1.3), stone, tint(0x8a86b0));
      for (const sx of [-1, 1]) B.add(T.box, M(sx * Rg * 0.92, -1, 0, 3, 3.4, 3.4, 0, 0, sx * 0.12), stone);
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8; G.add(T.oct, M(Math.cos(a) * Rg, Rg - 0.3 + Math.sin(a) * Rg, 0, 0.3, 0.6, 0.3, 0, 0, a), tint(0xd8b8ff)); }
      const nc = new THREE.Color().setHSL((0.6 + W.hueFor(W.realm + 1)) % 1, 0.85, 0.62);
      const portal = new THREE.Mesh(new THREE.CircleGeometry(Rg * 0.93, 28), new THREE.MeshBasicMaterial({ map: swirlTex, color: nc, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
      portal.position.y = Rg - 0.3; portal.material.userData.own = true; o.group.add(portal);
      o.group.rotation.y = r() * Math.PI;
      o.update = t => { portal.rotation.z = t * 0.35; portal.material.opacity = 0.6 + 0.2 * Math.sin(t * 1.7); };
    },
    tree(o, B, G, r) {
      const bark = tint(0x3a2a44), bark2 = tint(0x6a4a5a), leaf = [tint(0x2fae90), tint(0x6fd8b0), tint(0x3f8fb8)], glow = tint(0xfff1a8);
      B.add(T.cylT, M(0, -3, 0, 4.4, 44, 4.4), bark, bark2);
      for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + r(); B.add(T.cone, M(Math.cos(a) * 3.5, -1, Math.sin(a) * 3.5, 2.2, 9, 2.2, Math.sin(a) * -0.9, 0, Math.cos(a) * 0.9), bark); }
      for (let i = 0; i < 7; i++) {
        const a = i * TAU / 7 + r() * 0.5, y = 24 + r() * 14, len = 10 + r() * 8, dx = Math.cos(a) * 0.8, dz = Math.sin(a) * 0.8, l = Math.hypot(dx, 0.6, dz);
        seg(B, T.cylT, 0, y, 0, dx / l, 0.6 / l, dz / l, len, 1.1, bark2);
        const ex = dx / l * len, ey = y + 0.6 / l * len, ez = dz / l * len, pr = 6 + r() * 4;
        B.add(T.ball, M(ex, ey + 2, ez, pr, pr * 0.7, pr, 0, r() * 6, 0), leaf[i % 3]);
        for (let k = 0; k < 2; k++) {
          const hx = ex + (r() - 0.5) * pr, hz = ez + (r() - 0.5) * pr, hl = 3 + r() * 7;
          B.add(T.cyl, M(hx, ey - hl, hz, 0.05, hl, 0.05), bark);
          G.add(T.ico, M(hx, ey - hl - 0.4, hz, 0.45, 0.6, 0.45), glow);
        }
      }
      B.add(T.ball, M(0, 46, 0, 11, 8, 11), leaf[0]);
      o.cols.push(o.info.x, o.info.z, 4.6);
    },
    monolith(o, B, G, r) {
      const dark = tint(0x23263a), glow = tint(0x8fe8ff);
      for (let i = 0; i < 7; i++) { const a = i * TAU / 7; B.add(T.ico, M(Math.cos(a) * 9, 0.3, Math.sin(a) * 9, 1.2, 0.8, 1.2, r(), r(), r()), tint(0x5a6078)); }
      G.add(T.disc, M(0, 0.15, 0, 6, 1, 6), [glow[0] * 0.35, glow[1] * 0.35, glow[2] * 0.4]);
      const fb = new Builder(), fg = new Builder();
      fb.add(T.cylT, M(0, 0, 0, 3.2, 24, 3.2, 0, Math.PI / 4, 0), dark, tint(0x4a5070));
      fb.add(T.cone, M(0, 0, 0, 3.2, -5, 3.2, 0, Math.PI / 4, 0), dark);
      for (let i = 0; i < 4; i++) fg.add(T.box, M(0, 4 + i * 5, 0, 5.6 - i * 0.55, 0.3, 5.6 - i * 0.55, 0, Math.PI / 4, 0), glow);
      const fl = new THREE.Group(), m1 = fb.mesh(litMat), m2 = fg.mesh(glowMat);
      m1.geometry.computeBoundingSphere(); fl.add(m1); fl.add(m2); o.group.add(fl);
      o.update = t => { fl.rotation.y = t * 0.12; fl.position.y = 9 + Math.sin(t * 0.6) * 1.2; };
    },
    skeleton(o, B, G, r) {
      const bone = tint(0xf6efdc), shade = tint(0xc8bca0);
      for (let i = 0; i < 9; i++) {
        const k = 1 - Math.abs(i - 3) / 9, R2 = 4 + k * 6;
        B.add(T.arch, M(i * 4.2 - 14, -0.8, 0, R2, R2 * 1.25, R2, (r() - 0.5) * 0.15, Math.PI / 2, 0), bone);
      }
      seg(B, T.cyl, -18, 8.6, 0, 1, 0, 0, 40, 0.7, shade);
      B.add(T.ball, M(-24, 5, 0, 6.5, 5.2, 5.2, 0, 0, 0.2), bone);
      B.add(T.box, M(-29, 0.4, 0, 5, 2, 4, 0, 0, -0.1), shade);
      for (const s of [-1, 1]) { B.add(T.ico, M(-28.6, 6.2, s * 2.2, 1.5, 1.6, 1.3), tint(0x2a2430)); G.add(T.ico, M(-28.9, 6.2, s * 2.2, 0.45, 0.45, 0.45), tint(0xffc070)); }
      o.group.rotation.y = r() * TAU;
    },
    tower(o, B, G, r) {
      const st = tint(0x6a5a78), st2 = tint(0xb8a8c0), glow = tint(0xffd27a);
      let y = -2, rad = 4.6;
      for (let i = 0; i < 7; i++) {
        const h = 8 - i * 0.4;
        B.add(T.cylT, M(0, y, 0, rad, h, rad, 0, i * 0.5, 0), st, st2);
        const a = i * 1.3 + r();
        G.add(T.box, M(Math.cos(a) * rad * 0.82, y + h * 0.45, Math.sin(a) * rad * 0.82, 0.8, 1.6, 0.8, 0, -a, 0), glow);
        y += h; rad *= 0.82;
      }
      B.add(T.cone, M(0, y, 0, rad * 2.2, 6, rad * 2.2), tint(0x8a3a5a), tint(0xff8aa0));
      const orb = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xffd27a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
      orb.material.userData.own = true; orb.position.y = y + 9; orb.scale.setScalar(16); o.group.add(orb);
      o.update = t => { orb.scale.setScalar(14 + Math.sin(t * 1.3) * 4); };
      o.cols.push(o.info.x, o.info.z, 4.8);
    },
    head(o, B, G, r) {
      const st = tint(0x8a8a9a), st2 = tint(0xb8b8c8), moss = tint(0x4fae7a);
      const rx = 0.22, rz = (r() - 0.5) * 0.3;
      B.add(T.ball, M(0, 3, 0, 9, 12, 9.5, rx, 0, rz), st, st2);
      B.add(T.box, M(0, 4, 8.2, 2.2, 5, 2.4, rx - 0.15, 0, rz), st);
      B.add(T.box, M(0, 8.6, 7.4, 8.5, 1.3, 2.2, rx, 0, rz), st);
      B.add(T.box, M(0, 1.2, 8.2, 4.6, 0.7, 1.4, rx, 0, rz), tint(0x4a4a58));
      for (const s of [-1, 1]) G.add(T.ico, M(s * 3.4, 7.2, 7.9, 1.1, 0.5, 0.5), tint(0xffe0a0));
      B.add(T.cap, M(0, 12.5, -1, 8, 3.2, 8, rx, 0, rz), moss);
      o.group.rotation.y = r() * TAU;
      o.cols.push(o.info.x, o.info.z, 8.6);
    },
    circle(o, B, G, r) {
      const st = tint(0x5a5a70), st2 = tint(0x9a9ab0), glow = tint(0xa8c8ff);
      for (let i = 0; i < 9; i++) {
        const a = i * TAU / 9, h = 5 + r() * 4, x = Math.cos(a) * 13, z = Math.sin(a) * 13;
        B.add(T.box, M(x, -1, z, 2, h, 1.2, (r() - 0.5) * 0.15, -a + Math.PI / 2, (r() - 0.5) * 0.15), st, st2);
        G.add(T.box, M(x * 0.955, h * 0.45, z * 0.955, 0.9, 0.16, 0.2, 0, -a + Math.PI / 2, 0), glow);
        o.cols.push(o.info.x + x, o.info.z + z, 1.3);
      }
      G.add(T.disc, M(0, 0.2, 0, 4.5, 1, 4.5), [glow[0] * 0.4, glow[1] * 0.4, glow[2] * 0.5]);
      const orb = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xa8c8ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      orb.material.userData.own = true; orb.position.y = 4.5; orb.scale.setScalar(7); o.group.add(orb);
      o.update = t => { orb.position.y = 4.5 + Math.sin(t * 0.9) * 0.8; orb.scale.setScalar(6.5 + Math.sin(t * 2.1)); };
    },
    geyser(o, B, G, r) {
      const glow = tint(0x7dfff0);
      for (let i = 0; i < 10; i++) { const a = i * TAU / 10; B.add(T.ico, M(Math.cos(a) * 6, 0.2, Math.sin(a) * 6, 1.3 + r(), 0.9 + r() * 0.8, 1.3 + r(), r(), r(), r()), tint(0x6a8a98)); }
      G.add(T.disc, M(0, 0.25, 0, 5.4, 1, 5.4), glow);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 3.6, 1, 10, 1, true).translate(0, 0.5, 0),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(glow[0], glow[1], glow[2]), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
      col.material.userData.own = true; o.group.add(col);
      o.update = t => { col.scale.y = 22 + Math.sin(t * 2.4) * 6; col.material.opacity = 0.26 + 0.1 * Math.sin(t * 3.1); };
      o.lift = 5.4;
    },
    pyramid(o, B, G, r) {
      const sand = tint(0xc8a868), sand2 = tint(0xf0dca8);
      for (let i = 0; i < 20; i++) { const w = 32 - i * 1.5; B.add(T.box, M(0, i ? i * 1.2 : -2, 0, w, i ? 1.2 : 3.2, w), i % 2 ? sand2 : sand, i % 2 ? sand : sand2); }
      G.add(T.box, M(0, 0.2, 16.06, 2.2, 0.9, 0.1), tint(0x2a1d10));
      G.add(T.oct, M(0, 27.5, 0, 1.2, 1.9, 1.2), tint(0xffe6a0));
      const orb = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: 0xffe6a0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
      orb.material.userData.own = true; orb.position.y = 28; orb.scale.setScalar(12); o.group.add(orb);
      o.update = t => { orb.scale.setScalar(11 + Math.sin(t * 1.1) * 3); };
      o.group.rotation.y = r() * TAU;
    },
    castle(o, B, G, r) {
      const st = tint(0x6f6f7e), st2 = tint(0xa6a6b8), roof = tint(0x8a3a4a), glow = tint(0xffd27a), Rc = 11;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const broken = r() < 0.3, h = broken ? 8 + r() * 4 : 15;
        B.add(T.cylT, M(sx * Rc, -2, sz * Rc, 3.3, h + 2, 3.3), st, st2);
        if (!broken) B.add(T.cone, M(sx * Rc, h, sz * Rc, 3.2, 6, 3.2), roof, tint(0xd86a7a));
        G.add(T.box, M(sx * (Rc - 1.9), h * 0.6, sz * (Rc - 1.9), 0.7, 1.4, 0.7), glow);
        o.cols.push(o.info.x + sx * Rc, o.info.z + sz * Rc, 3.5);
      }
      const wall = (x, z, len, alongX, h) => {
        B.add(T.box, M(x, -2, z, alongX ? len : 1.6, h + 2, alongX ? 1.6 : len), st, st2);
        for (let k = -len / 2 + 1.5; k < len / 2; k += 3) o.cols.push(o.info.x + (alongX ? x + k : x), o.info.z + (alongX ? z : z + k), 1.6);
      };
      wall(Rc, 0, 17, false, 8); wall(-Rc, 0, 17, false, 4 + r() * 4); wall(0, -Rc, 17, true, 8);
      wall(-6.5, Rc, 5, true, 8); wall(6.5, Rc, 5, true, 6);
      B.add(T.box, M(0, -2, -3, 8, 22, 8), st, st2); B.add(T.cone, M(0, 20, -3, 6.4, 7, 6.4, 0, Math.PI / 4, 0), roof, tint(0xd86a7a));
      for (let i = 0; i < 3; i++) G.add(T.box, M(0, 6 + i * 5, 1.05, 1, 1.8, 0.2), glow);
      B.add(T.cyl, M(0, 27, -3, 0.08, 4, 0.08), st); B.add(T.box, M(1, 29.4, -3, 2, 1.2, 0.08), tint(0xd8443a));
      o.cols.push(o.info.x, o.info.z - 3, 5.6);
    },
    robot(o, B, G, r) {
      const steel = tint(0x5f6a76), steel2 = tint(0x8f9aa6), rust = tint(0x8a5a44), moss = tint(0x4fae7a);
      B.add(T.box, M(0, -1, 0, 9, 11.5, 6, 0.12, 0, 0), rust, steel2);
      B.add(T.box, M(0, 10.2, 0.9, 5.2, 4.2, 5, 0.2, 0, 0.18), steel, steel2);
      G.add(T.ico, M(1.3, 12.4, 3.5, 0.75, 0.75, 0.3), tint(0xff9a6a)); B.add(T.ico, M(-1.2, 12.8, 3.3, 0.75, 0.75, 0.3), tint(0x1a1c22));
      for (const s of [-1, 1]) {
        B.add(T.box, M(s * 6.1, -1, 1, 2.4, 10, 2.4, 0.15, 0, s * 0.22), steel, rust);
        B.add(T.box, M(s * 2.6, -0.8, 8, 3, 3, 10), rust, steel);
        B.add(T.box, M(s * 2.6, -0.8, 13.4, 3.4, 4.6, 2.2), steel);
      }
      G.add(T.box, M(0, 6, 3.2, 2.4, 0.5, 0.2, 0.12, 0, 0), tint(0x7dffb0));
      B.add(T.cyl, M(-1.6, 14.4, 0.5, 0.1, 4, 0.1, 0, 0, 0.3), steel); B.add(T.cap, M(1, 14.2, 1, 3, 1, 3, 0.2, 0, 0.18), moss);
      B.add(T.cap, M(-3.5, 10.6, 0.4, 2.4, 0.9, 2.6), moss);
      o.group.rotation.y = r() * TAU;
      o.cols.push(o.info.x, o.info.z, 6.2);
    },
    ship(o, B, G, r) {
      const wood = tint(0x5a3e2c), wood2 = tint(0x8a6a4a), sail = tint(0xe8dcc0);
      B.add(T.ball, M(0, 1.8, 0, 4.4, 4.2, 13), wood, wood2);
      B.add(T.box, M(0, 4.6, 0, 6.4, 0.7, 20), wood2);
      B.add(T.box, M(0, 5, -8, 5.6, 3.2, 5), wood, wood2);
      seg(B, T.cyl, 0, 5, 9.5, 0, 0.35, 0.94, 7, 0.22, wood);
      for (const mz of [3.5, -3]) {
        const mh = mz > 0 ? 18 : 15;
        B.add(T.cyl, M(0, 5, mz, 0.3, mh, 0.3), wood);
        for (let k = 0; k < 2; k++) {
          const yy = 5 + mh * (0.55 + k * 0.36), wl = 9 - k * 2.5;
          seg(B, T.cyl, -wl / 2, yy, mz, 1, 0, 0, wl, 0.14, wood);
          if (r() < 0.8) B.add(T.box, M((r() - 0.5), yy - 5.2, mz + 0.2, wl * (0.6 + r() * 0.3), 5, 0.12), sail, tint(0xb8ac90));
        }
      }
      G.add(T.ico, M(0, 9, -10.8, 0.5, 0.6, 0.5), tint(0xffd27a));
      o.group.rotation.set(0, r() * TAU, 0.2);
      o.cols.push(o.info.x, o.info.z, 5.8);
    }
  };

  // Places that belong to single worlds live in worlds.js; they are built from the same pieces.
  W.kit = { T, M, seg, Builder, C: raw, tint, litMat, glowMat };
  const placeKit = {
    T, M, seg, Builder, C: raw, W,
    // a piece that can move on its own (turn, bob)
    part(o, fn) { const b = new Builder(), g = new Builder(), grp = new THREE.Group(); fn(b, g); const m1 = b.mesh(litMat), m2 = g.mesh(glowMat); if (m1) grp.add(m1); if (m2) grp.add(m2); o.group.add(grp); return grp; },
    orb(o, color, y, size, x, z) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
      s.material.userData.own = true; s.position.set(x || 0, y, z || 0); s.scale.setScalar(size); o.group.add(s); return s;
    }
  };
  if (typeof morePlaces === 'function') Object.assign(MAKERS, morePlaces(placeKit));
  if (typeof moreWonders === 'function') Object.assign(MAKERS, moreWonders(placeKit));
  if (typeof moreOddities === 'function') Object.assign(MAKERS, moreOddities(placeKit));
  if (typeof moreTales === 'function') Object.assign(MAKERS, moreTales(placeKit));
  if (typeof moreFilm === 'function') Object.assign(MAKERS, moreFilm(placeKit));

  function addPillar(o) {
    const L = o.info;
    o.pillar = new THREE.Mesh(pillarGeo, new THREE.MeshBasicMaterial({ color: LM_COLOR[L.type] || 0xffffff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
    o.pillar.material.userData.own = true; o.pillar.position.set(L.x, o.y + 255, L.z); scene.add(o.pillar);
  }
  function buildLandmark(L) {
    const o = { info: L, group: new THREE.Group(), cols: [], update: null, found: foundIds.has(L.id), pillar: null, lift: 0 };
    o.y = Math.max(W.ground(L.x, L.z), 0.4);
    o.group.position.set(L.x, o.y, L.z);
    const B = new Builder(), G = new Builder();
    B.rec = [];
    (MAKERS[L.type] || MAKERS.circle)(o, B, G, mulberry32(hashI(L.ha != null ? L.ha : L.a, L.hb != null ? L.hb : L.b, 21)));
    const m1 = B.mesh(litMat), m2 = G.mesh(glowMat);
    if (m1) o.group.add(m1); if (m2) o.group.add(m2);
    if (B.rec.length && !o.group.rotation.x && !o.group.rotation.z) {
      o.solids = B.rec; o.solidR = 0;
      for (const s of B.rec) o.solidR = Math.max(o.solidR, Math.hypot(s.x, s.z) + s.rad * 1.5);
    }
    if (!o.found && !L.wonder) addPillar(o);
    scene.add(o.group);
    W.active.set(L.key || L.id, o);
  }
  function dropLandmark(o) {
    o.group.traverse(n => {
      if (n.geometry && !n.isSprite) n.geometry.dispose();
      if (n.material && n.material.userData.own) n.material.dispose();
    });
    scene.remove(o.group);
    if (o.pillar) { scene.remove(o.pillar); o.pillar.material.dispose(); }
    W.active.delete(o.info.key || o.info.id);
  }
  W.markFound = function (o) { o.found = true; foundIds.add(o.info.id); if (o.info.key) for (const q of W.active.values()) if (q.info.id === o.info.id) q.found = true; };
  W.updateLandmarks = function (px, pz, t, dt) {
    scanT -= dt;
    if (scanT <= 0) {
      scanT = 0.6;
      const a0 = Math.floor(px / LC), b0 = Math.floor(pz / LC), near = W.theme.small ? 400 : 640, far = W.theme.small ? 450 : 780;
      for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
        const L = landmarkInfo(a0 + i, b0 + j);
        if (L && !W.active.has(L.key || L.id) && Math.hypot(L.x - px, L.z - pz) < near) buildLandmark(L);
      }
      for (const o of W.active.values()) if (Math.hypot(o.info.x - px, o.info.z - pz) > far) dropLandmark(o);
    }
    for (const o of W.active.values()) {
      if (o.update) o.update(t);
      if (o.info.wonder && !o.found && !o.pillar && W.showWonder) addPillar(o);   // a wonder shows its light only once it has been seen from high up
      if (o.pillar) {
        if (o.found) { o.pillar.material.opacity -= dt * 0.12; if (o.pillar.material.opacity <= 0) { scene.remove(o.pillar); o.pillar.material.dispose(); o.pillar = null; } }
        else o.pillar.material.opacity = 0.17 + 0.06 * Math.sin(t * 1.3 + o.info.x);
      }
    }
  };

  // ---------- keeping the land around the wanderer ----------
  W.update = function (px, pz, budget) {
    const pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS);
    if (pcx !== lastCx || pcz !== lastCz) {
      lastCx = pcx; lastCz = pcz; queue.length = 0;
      for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) {
        const d2 = dx * dx + dz * dz;
        if (d2 <= RR && !W.chunks.has((pcx + dx) + ',' + (pcz + dz))) queue.push([pcx + dx, pcz + dz, d2]);
      }
      queue.sort((a, b) => b[2] - a[2]);
      for (const [key, ch] of W.chunks) { const dx = ch.cx - pcx, dz = ch.cz - pcz; if (dx * dx + dz * dz > RR2) dropChunk(key, ch); }
    }
    while (budget-- > 0 && queue.length) { const q = queue.pop(); if (!W.chunks.has(q[0] + ',' + q[1])) buildChunk(q[0], q[1]); }
    water.position.set(Math.round(px / 8) * 8, 0, Math.round(pz / 8) * 8);
    return queue.length;
  };

  // theme: { biomes: [ids a world is made of], hue, grav } - all optional
  W.setRealm = function (r, theme) {
    W.theme = theme || {}; LC = W.theme.small ? W.theme.small.cell : 420;
    for (const [key, ch] of W.chunks) dropChunk(key, ch);
    for (const o of Array.from(W.active.values())) dropLandmark(o);
    W.realm = r; SEED = (baseSeed + r * 7919) | 0;
    n1 = makeNoise(SEED); n2 = makeNoise(SEED + 1);
    W.hue = W.theme.hue != null ? W.theme.hue : W.hueFor(r); W.grav = W.theme.grav != null ? W.theme.grav : W.gravFor(r);
    tintCache.clear(); lmCache.clear(); queue.length = 0; lastCx = NaN; scanT = 0; poolKey = null;
    const RELICS = ['cairns', 'logs', 'menhirs', 'geodes', 'shells', 'snags', 'wheels', 'boats', 'pots', 'columns', 'fins', 'shards'];
    W.relic = W.theme.relic || (r === 0 ? 'ribs' : RELICS[(r * 5 + 3) % RELICS.length]);
    const pal = W.theme.pal || {};
    BIOMES.forEach((b, i) => { b.loC = pal[i] ? raw(pal[i][0]) : tint(b.lo); b.hiC = pal[i] ? raw(pal[i][1]) : tint(b.hi); });
    const wc = W.theme.water != null ? raw(W.theme.water) : tint(0x2a8fa8); water.material.color.setRGB(wc[0], wc[1], wc[2]);
  };
  // Where a new wanderer begins: just outside the first stone circle.
  W.spawn = function () {
    const L = landmarkInfo(0, 0);
    for (let i = 0; i < 12; i++) {
      const a = 0.6 + i * TAU / 12, x = L.x + Math.sin(a) * 50, z = L.z + Math.cos(a) * 50;
      if (sample(x, z) > 1.5) return { x, z, yaw: a + Math.PI };
    }
    return { x: L.x + 46, z: L.z + 30, yaw: Math.atan2(-46, -30) };
  };
  W.biomeName = id => (W.theme.names && W.theme.names[id]) || BIOMES[id].name;
  W.debugPlace = (type, x, z) => { const L = { id: 'dbg:' + type + ':' + Math.round(x) + ':' + Math.round(z), a: Math.round(x), b: Math.round(z), type, x, z, name: type }; buildLandmark(L); return W.active.get(L.id); };
  return W;
}
