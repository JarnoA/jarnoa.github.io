'use strict';
// Builds the island: terrain, roads, scenery, sky, and the queries the cars use
// (ground height, surface type, obstacles, race routes).
function buildWorld(scene) {
  const SIZE = 2400, HALF = SIZE / 2, N = 240, CELL = SIZE / N, NV = N + 1;
  const HW = 8; // road half width
  const rnd = mulberry32(20261218);
  const noise = makeNoise(11), noise2 = makeNoise(29);
  const MOUNT = { x: 80, z: -300, s: 250, a: 125 };
  const CRATER = { x: -300, z: -480 };
  const W = { SIZE, HALF, HW, surf: 1, night: 0 };

  // ---------------------------------------------------------------- terrain shape
  function coastR(a) {
    return 900 + 85 * Math.sin(a * 2 + 0.6) + 55 * Math.sin(a * 3 + 2.1) + 35 * Math.sin(a * 5 + 4);
  }
  function baseH(x, z) {
    const r = Math.hypot(x, z), a = Math.atan2(z, x);
    const cR = coastR(a);
    const mask = smooth(cR + 40, cR - 200, r);
    const dx = x - MOUNT.x, dz = z - MOUNT.z;
    const land = 6 + 44 * Math.pow(fbm(noise, x / 320 + 3.1, z / 320 + 7.7, 4), 1.4)
      + MOUNT.a * Math.exp(-(dx * dx + dz * dz) / (2 * MOUNT.s * MOUNT.s))
      + 2.2 * noise2(x / 38, z / 38);
    const cd = Math.hypot(x - CRATER.x, z - CRATER.z); // meteor crater: a bowl with a raised rim
    const crater = cd < 60 ? -6 * smooth(27, 4, cd) + 2 * Math.exp(-Math.pow((cd - 28) / 5, 2)) : 0;
    return -22 + (land + crater + 22) * mask;
  }

  // ---------------------------------------------------------------- roads
  const roads = [];
  function curvePts(ctrl, closed) {
    const c = new THREE.CatmullRomCurve3(ctrl.map(p => new THREE.Vector3(p[0], 0, p[1])), closed, 'centripetal');
    const n = Math.round(c.getLength() / 4);
    const sp = c.getSpacedPoints(n);
    if (closed) sp.pop();
    return sp.map(p => ({ x: p.x, z: p.z, h: 0, tx: 0, tz: 1 }));
  }
  function nearestIdx(pts, x, z) {
    let b = 0, bd = 1e18;
    for (let i = 0; i < pts.length; i++) {
      const dx = pts[i].x - x, dz = pts[i].z - z, d = dx * dx + dz * dz;
      if (d < bd) { bd = d; b = i; }
    }
    return b;
  }
  // snapStart / snapEnd: height of the road this one joins, so junctions meet level.
  function addRoad(name, ctrl, closed, snapStart, snapEnd) {
    const pts = curvePts(ctrl, closed), n = pts.length;
    const hs = pts.map(p => Math.max(3.5, baseH(p.x, p.z)));
    for (let pass = 0; pass < 3; pass++) {
      const o = hs.slice();
      for (let i = 0; i < n; i++) {
        let s = 0, c = 0;
        for (let k = -14; k <= 14; k++) {
          let j = i + k;
          if (closed) j = (j + n) % n; else if (j < 0 || j >= n) continue;
          s += o[j]; c++;
        }
        hs[i] = s / c;
      }
    }
    const m = Math.min(34, n);
    if (snapStart != null) for (let j = 0; j < m; j++) hs[j] = lerp(snapStart, hs[j], smooth(4, 34, j));
    if (snapEnd != null) for (let j = 0; j < m; j++) { const i = n - 1 - j; hs[i] = lerp(snapEnd, hs[i], smooth(4, 34, j)); }
    for (let i = 0; i < n; i++) {
      pts[i].h = hs[i];
      const a = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)];
      const b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
      const tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1;
      pts[i].tx = tx / l; pts[i].tz = tz / l;
    }
    const road = { name, pts, closed, idx: roads.length };
    roads.push(road);
    return road;
  }

  // Coast ring. Index grows with the polar angle: east 0, south 1/4, west 1/2, north 3/4.
  const ringCtrl = [];
  for (let k = 0; k < 22; k++) {
    const a = k / 22 * TAU, r = coastR(a) - 235 + 18 * Math.sin(a * 7);
    ringCtrl.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const ring = addRoad('ring', ringCtrl, true);
  const ringAt = a => { const r = coastR(a) - 235; return nearestIdx(ring.pts, Math.cos(a) * r, Math.sin(a) * r); };
  const iE = ringAt(0), iS = ringAt(Math.PI / 2), iW = ringAt(Math.PI), iN = ringAt(Math.PI * 1.5);
  const jE = ring.pts[iE], jS = ring.pts[iS], jW = ring.pts[iW], jN = ring.pts[iN];

  // Mountain pass, west to east over the shoulder of the mountain.
  const pass = addRoad('pass', [[jW.x, jW.z], [-540, -20], [-380, -110], [-230, -160], [-90, -115],
    [50, -55], [200, -95], [360, -40], [540, -15], [jE.x, jE.z]], false, jW.h, jE.h);
  // Valley road, from the town north to the middle of the pass.
  const iAm = nearestIdx(pass.pts, -90, -115), jA = pass.pts[iAm];
  const valley = addRoad('valley', [[jS.x, jS.z], [30, 500], [70, 380], [-40, 240], [-110, 90],
    [-120, -30], [jA.x, jA.z]], false, jS.h, jA.h);
  // Short spur to the lighthouse on the north cape.
  const capeR = coastR(Math.PI * 1.5) - 112;
  const cape = addRoad('cape', [[jN.x, jN.z], [12, jN.z - 48], [6, -capeR]], false, jN.h, null);

  // Spatial hash of every road sample, for fast "how far is the road" queries.
  const SX = [], SZ = [], SH = [], SR = [], SI = [];
  const RC = 52, RG = Math.ceil(SIZE / RC), rhash = new Array(RG * RG);
  roads.forEach(r => r.pts.forEach((p, i) => {
    const id = SX.length;
    SX.push(p.x); SZ.push(p.z); SH.push(p.h); SR.push(r.idx); SI.push(i);
    const cx = clamp(Math.floor((p.x + HALF) / RC), 0, RG - 1), cz = clamp(Math.floor((p.z + HALF) / RC), 0, RG - 1);
    (rhash[cx + RG * cz] || (rhash[cx + RG * cz] = [])).push(id);
  }));

  // Nearest road within about 50 units. Fills Q and returns true when one is found.
  const Q = { d: 1e9, h: 0, road: -1, i: 0 };
  function roadQuery(x, z) {
    const cx = Math.floor((x + HALF) / RC), cz = Math.floor((z + HALF) / RC);
    let best = -1, bd = 1e18;
    for (let j = cz - 1; j <= cz + 1; j++) {
      if (j < 0 || j >= RG) continue;
      for (let i = cx - 1; i <= cx + 1; i++) {
        if (i < 0 || i >= RG) continue;
        const cell = rhash[i + RG * j];
        if (!cell) continue;
        for (let k = 0; k < cell.length; k++) {
          const s = cell[k], dx = SX[s] - x, dz = SZ[s] - z, d = dx * dx + dz * dz;
          if (d < bd) { bd = d; best = s; }
        }
      }
    }
    if (best < 0) { Q.d = 1e9; Q.road = -1; return false; }
    const road = roads[SR[best]], i = SI[best], P = road.pts, n = P.length;
    let d2 = bd, h = SH[best];
    for (let s = -1; s <= 0; s++) {
      let a = i + s, b = a + 1;
      if (road.closed) { a = (a + n) % n; b = (b + n) % n; } else if (a < 0 || b >= n) continue;
      const A = P[a], B = P[b], ex = B.x - A.x, ez = B.z - A.z;
      const t = clamp(((x - A.x) * ex + (z - A.z) * ez) / (ex * ex + ez * ez), 0, 1);
      const px = A.x + ex * t - x, pz = A.z + ez * t - z, d = px * px + pz * pz;
      if (d <= d2) { d2 = d; h = A.h + (B.h - A.h) * t; }
    }
    Q.d = Math.sqrt(d2); Q.h = h; Q.road = SR[best]; Q.i = i;
    return true;
  }

  // ---------------------------------------------------------------- height grid
  const H = new Float32Array(NV * NV), RD = new Float32Array(NV * NV);
  for (let j = 0; j < NV; j++) for (let i = 0; i < NV; i++) {
    const x = -HALF + i * CELL, z = -HALF + j * CELL;
    let h = baseH(x, z), rd = 999;
    if (roadQuery(x, z)) {
      rd = Q.d;
      if (rd < HW + 42) h = lerp(Q.h - 0.6, h, smooth(HW + 6, HW + 42, rd));
    }
    H[i + NV * j] = h; RD[i + NV * j] = rd;
  }
  // Exactly the surface of the terrain mesh (same triangle split).
  function terrainH(x, z) {
    const fx = clamp((x + HALF) / CELL, 0, N - 0.0001), fz = clamp((z + HALF) / CELL, 0, N - 0.0001);
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = i + NV * j;
    const h00 = H[k], h10 = H[k + 1], h01 = H[k + NV], h11 = H[k + NV + 1];
    return u + v <= 1 ? h00 + u * (h10 - h00) + v * (h01 - h00) : h11 + (1 - u) * (h01 - h11) + (1 - v) * (h10 - h11);
  }
  function groundNoRamp(x, z) {
    let h = terrainH(x, z), s = h < 3.2 ? 2 : 1;
    if (roadQuery(x, z) && Q.d < HW + 3) {
      h = Q.h + (h - Q.h) * smooth(HW, HW + 3, Q.d);
      if (Q.d < HW + 0.6) s = 0;
    }
    W.surf = s;
    return h;
  }

  // ---------------------------------------------------------------- stunt ramps
  const ramps = [];
  function addRamp(x, z, yaw, L, Wd, Hh, y0) {
    ramps.push({ x, z, yaw, L, Wd, H: Hh, y0: y0 == null ? groundNoRamp(x, z) : y0, sin: Math.sin(yaw), cos: Math.cos(yaw) });
  }
  function roadRamp(road, frac, dir) {
    const p = road.pts[Math.floor(frac * road.pts.length)];
    const lane = 4.1 * dir; // the right-hand lane for that direction
    addRamp(p.x - p.tz * lane, p.z + p.tx * lane, Math.atan2(p.tx * dir, p.tz * dir), 13, 6.4, 3.3, p.h + 0.05);
  }
  [0.08, 0.36, 0.58, 0.82].forEach(f => roadRamp(ring, f, 1));
  roadRamp(pass, 0.63, 1);
  roadRamp(pass, 0.33, -1);
  addRamp(80, -190, 0, 22, 10, 6.5);            // big one, down the mountain's south face
  addRamp(588, 588, -Math.PI / 4, 16, 8, 4.2);  // coastal meadow in the south-east

  // Ground height under a point, ramps included. Sets W.surf: 0 road, 1 grass, 2 sand, 3 ramp.
  function ground(x, z) {
    let h = groundNoRamp(x, z);
    for (let k = 0; k < ramps.length; k++) {
      const r = ramps[k], dx = x - r.x, dz = z - r.z;
      if (dx * dx + dz * dz > 700) continue;
      const along = dx * r.sin + dz * r.cos, across = -dx * r.cos + dz * r.sin;
      if (along >= 0 && along <= r.L && Math.abs(across) <= r.Wd / 2) {
        const ry = r.y0 + r.H * along / r.L;
        if (ry > h) { h = ry; W.surf = 3; }
      }
    }
    return h;
  }

  // ---------------------------------------------------------------- obstacles
  const CC = 20, CG = Math.ceil(SIZE / CC), chash = new Array(CG * CG);
  function addCollider(x, z, r, y, hh) {
    const cx = clamp(Math.floor((x + HALF) / CC), 0, CG - 1), cz = clamp(Math.floor((z + HALF) / CC), 0, CG - 1);
    (chash[cx + CG * cz] || (chash[cx + CG * cz] = [])).push({ x, z, r, y, top: y + hh });
  }
  function nearCollider(x, z, pad) {
    const cx = Math.floor((x + HALF) / CC), cz = Math.floor((z + HALF) / CC);
    for (let j = cz - 1; j <= cz + 1; j++) for (let i = cx - 1; i <= cx + 1; i++) {
      if (i < 0 || j < 0 || i >= CG || j >= CG) continue;
      const cell = chash[i + CG * j];
      if (!cell) continue;
      for (const o of cell) { const dx = x - o.x, dz = z - o.z, rr = o.r + pad; if (dx * dx + dz * dz < rr * rr) return true; }
    }
    return false;
  }
  // Pushes a moving body (x, y, z, vx, vz) out of trees, rocks and houses. Returns the impact speed.
  function collide(c, rad) {
    let hit = 0;
    const cx = Math.floor((c.x + HALF) / CC), cz = Math.floor((c.z + HALF) / CC);
    for (let j = cz - 1; j <= cz + 1; j++) for (let i = cx - 1; i <= cx + 1; i++) {
      if (i < 0 || j < 0 || i >= CG || j >= CG) continue;
      const cell = chash[i + CG * j];
      if (!cell) continue;
      for (let k = 0; k < cell.length; k++) {
        const o = cell[k], dx = c.x - o.x, dz = c.z - o.z, rr = rad + o.r, d2 = dx * dx + dz * dz;
        if (d2 >= rr * rr || d2 < 1e-6 || c.y > o.top) continue;
        const d = Math.sqrt(d2), nx = dx / d, nz = dz / d;
        c.x = o.x + nx * rr; c.z = o.z + nz * rr;
        const vn = c.vx * nx + c.vz * nz;
        if (vn < 0) {
          c.vx -= 1.3 * vn * nx; c.vz -= 1.3 * vn * nz;
          c.vx *= 0.85; c.vz *= 0.85;
          if (-vn > hit) hit = -vn;
        }
      }
    }
    return hit;
  }

  // ---------------------------------------------------------------- terrain mesh
  {
    const pos = new Float32Array(NV * NV * 3), col = new Float32Array(NV * NV * 3);
    const idx = new Uint16Array(N * N * 6);
    for (let j = 0; j < NV; j++) for (let i = 0; i < NV; i++) {
      const k = i + NV * j, x = -HALF + i * CELL, z = -HALF + j * CELL, h = H[k];
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      const hx = H[Math.min(N, i + 1) + NV * j] - H[Math.max(0, i - 1) + NV * j];
      const hz = H[i + NV * Math.min(N, j + 1)] - H[i + NV * Math.max(0, j - 1)];
      const slope = Math.hypot(hx, hz) / (2 * CELL);
      const n = noise2(x / 60 + 3, z / 60 + 8);
      let r, g, b;
      if (h < 0) { r = 0.50; g = 0.58; b = 0.50; }
      else if (h < 3.4) { r = 0.86; g = 0.78; b = 0.58; }
      else if (h > 112 + n * 10) { r = 0.94; g = 0.96; b = 0.98; }
      else if (h > 80 + n * 14 || slope > 0.62) { r = 0.47 + n * 0.06; g = 0.46 + n * 0.05; b = 0.44; }
      else {
        const dry = clamp((h - 35) / 50, 0, 1) * 0.5;
        r = lerp(0.33, 0.50, n) + dry * 0.16; g = lerp(0.55, 0.66, n) - dry * 0.05; b = lerp(0.25, 0.30, n);
        const sh = smooth(HW + 9, HW + 2, RD[k]) * 0.75; // worn verge beside the road
        r = lerp(r, 0.47, sh); g = lerp(g, 0.43, sh); b = lerp(b, 0.36, sh);
      }
      col[k * 3] = r; col[k * 3 + 1] = g; col[k * 3 + 2] = b;
    }
    let o = 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = i + NV * j, b = a + NV, c = b + 1, d = a + 1;
      idx[o++] = a; idx[o++] = b; idx[o++] = d; idx[o++] = b; idx[o++] = c; idx[o++] = d;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, new THREE.MeshPhongMaterial({ vertexColors: true, flatShading: true, shininess: 0, specular: 0x000000 }));
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  const water = new THREE.Mesh(new THREE.PlaneGeometry(7000, 7000).rotateX(-Math.PI / 2),
    new THREE.MeshPhongMaterial({ color: 0x2a7fa6, shininess: 70, specular: 0x7799aa, transparent: true, opacity: 0.9 }));
  scene.add(water);

  // ---------------------------------------------------------------- road meshes
  function roadTexture() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#857a66'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#3a3d43'; g.fillRect(12.8, 0, 102.4, 128);
    for (let i = 0; i < 900; i++) {
      const x = Math.random() * 128, y = Math.random() * 128;
      g.fillStyle = x > 13 && x < 115 ? (Math.random() < 0.5 ? '#42454c' : '#33363b') : (Math.random() < 0.5 ? '#948870' : '#766c5a');
      g.fillRect(x, y, 2, 2);
    }
    g.fillStyle = '#e9e6dc'; g.fillRect(15.5, 0, 2.6, 128); g.fillRect(110, 0, 2.6, 128);
    g.fillStyle = '#f0c24a'; g.fillRect(62.6, 0, 2.8, 64);
    const t = new THREE.CanvasTexture(c);
    t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    return t;
  }
  const roadMat = new THREE.MeshLambertMaterial({ map: roadTexture() });
  roads.forEach(r => {
    const P = r.pts, n = P.length, m = r.closed ? n + 1 : n;
    const pos = new Float32Array(m * 12), uv = new Float32Array(m * 8), idx = [];
    const offs = [HW + 2.6, HW, -HW, -HW - 2.6], us = [0, 0.1, 0.9, 1];
    let dist = 0;
    for (let k = 0; k < m; k++) {
      const p = P[k % n];
      if (k > 0) { const q = P[(k - 1) % n]; dist += Math.hypot(p.x - q.x, p.z - q.z); }
      const nx = -p.tz, nz = p.tx, y = p.h + 0.07 + r.idx * 0.035;
      for (let e = 0; e < 4; e++) {
        const o = (k * 4 + e) * 3;
        pos[o] = p.x + nx * offs[e]; pos[o + 1] = e === 0 || e === 3 ? y - 1.1 : y; pos[o + 2] = p.z + nz * offs[e];
        uv[(k * 4 + e) * 2] = us[e]; uv[(k * 4 + e) * 2 + 1] = dist / 18;
      }
      if (k < m - 1) { const a = k * 4; for (let e = 0; e < 3; e++) idx.push(a + e, a + e + 4, a + e + 1, a + e + 1, a + e + 4, a + e + 5); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, roadMat);
    mesh.frustumCulled = false;
    scene.add(mesh);
  });

  // Ramp meshes: a yellow wedge with dark sides.
  {
    const top = new THREE.MeshLambertMaterial({ color: 0xf2b632, side: THREE.DoubleSide });
    const side = new THREE.MeshLambertMaterial({ color: 0x2a2c33, side: THREE.DoubleSide });
    ramps.forEach(r => {
      const w = r.Wd / 2, L = r.L, Hh = r.H, D = -4;
      const quad = (a, b, c, d, mat) => {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...a, ...b, ...c, ...a, ...c, ...d]), 3));
        g.computeVertexNormals();
        const m = new THREE.Mesh(g, mat);
        m.position.set(r.x, r.y0, r.z); m.rotation.y = r.yaw;
        scene.add(m);
      };
      quad([w, 0, 0], [w, Hh, L], [-w, Hh, L], [-w, 0, 0], top);
      quad([w, Hh, L], [w, D, L], [-w, D, L], [-w, Hh, L], side);
      quad([w, 0, 0], [w, D, 0], [w, D, L], [w, Hh, L], side);
      quad([-w, 0, 0], [-w, Hh, L], [-w, D, L], [-w, D, 0], side);
    });
  }

  // ---------------------------------------------------------------- scenery
  const dummy = new THREE.Object3D(), tmpC = new THREE.Color();
  function instanced(geo, mat, list, place, color) {
    if (!list.length) return null;
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((t, i) => {
      dummy.rotation.set(0, t.ry || 0, 0);
      place(t, dummy);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      if (color) m.setColorAt(i, color(t, tmpC));
    });
    m.frustumCulled = false;
    scene.add(m);
    return m;
  }

  // Places kept free of trees: ramps, their landing zones, landmarks.
  const clear = ramps.map(r => ({ x: r.x + r.sin * 25, z: r.z + r.cos * 25, r: 46 }));
  const inClear = (x, z) => clear.some(c => (x - c.x) * (x - c.x) + (z - c.z) * (z - c.z) < c.r * c.r);

  // Town: wooden houses along the coast road in the south, and up the valley road.
  const houses = [], HOUSE = [0xa8322a, 0xa8322a, 0xd6a03c, 0xe6e1d4, 0x5d7a8c];
  function addHouse(x, z, yaw) {
    const w = 9 + rnd() * 4, d = 8 + rnd() * 3, h = 5 + rnd() * 2.5;
    if (nearCollider(x, z, 9)) return;
    const y = terrainH(x, z);
    houses.push({ x, y, z, ry: yaw, w, d, h, c: HOUSE[Math.floor(rnd() * HOUSE.length)] });
    addCollider(x, z, Math.max(w, d) * 0.5, y - 3, h + 7);
  }
  function houseRow(road, i, side) {
    const p = road.pts[(i + road.pts.length) % road.pts.length], off = (HW + 11 + rnd() * 4) * side;
    addHouse(p.x - p.tz * off, p.z + p.tx * off, Math.atan2(p.tz * side, -p.tx * side));
  }
  for (let k = -63; k <= 63; k += 9) for (const side of [1, -1]) {
    if (side === 1 && Math.abs(k) < 8) continue; // keep the valley junction open
    houseRow(ring, iS + k, side);
  }
  for (const k of [12, 22, 32, 44]) for (const side of [1, -1]) houseRow(valley, k, side);
  instanced(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), houses,
    (t, d) => { d.position.set(t.x, t.y - 3, t.z); d.scale.set(t.w, t.h + 3, t.d); }, (t, c) => c.setHex(t.c));
  instanced(new THREE.ConeGeometry(0.75, 1, 4).rotateY(Math.PI / 4).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: 0x35363d }), houses,
    (t, d) => { d.position.set(t.x, t.y + t.h, t.z); d.scale.set(t.w, 3.4, t.d); });

  // Lighthouse at the end of the cape road.
  const capeEnd = cape.pts[cape.pts.length - 1];
  const LH = { x: capeEnd.x + capeEnd.tx * 16, z: capeEnd.z + capeEnd.tz * 16 };
  LH.y = terrainH(LH.x, LH.z);
  const beamPivot = new THREE.Group();
  let beamMat;
  {
    const g = new THREE.Group();
    const white = new THREE.MeshLambertMaterial({ color: 0xf1eee6 }), red = new THREE.MeshLambertMaterial({ color: 0xb5372c });
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.4, 30, 12), white); tower.position.y = 15;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(3.62, 3.9, 6, 12), red); band.position.y = 15;
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 3.6, 10), new THREE.MeshBasicMaterial({ color: 0xffe9a0 })); lamp.position.y = 31.8;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(3.2, 3, 10), red); cap.position.y = 35.1;
    beamMat = new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const beam = new THREE.Mesh(new THREE.ConeGeometry(16, 190, 14, 1, true).rotateX(Math.PI / 2).translate(0, 0, -95), beamMat);
    beamPivot.position.y = 31.8; beamPivot.add(beam);
    g.add(tower, band, lamp, cap, beamPivot);
    g.position.set(LH.x, LH.y - 1, LH.z);
    scene.add(g);
    addCollider(LH.x, LH.z, 4.6, LH.y, 40);
    clear.push({ x: LH.x, z: LH.z, r: 22 });
  }

  // Wind turbines on the western hills.
  const rotors = [];
  {
    const white = new THREE.MeshLambertMaterial({ color: 0xeef0f2 });
    [[-520, -330], [-565, -250], [-470, -405]].forEach(([x, z], k) => {
      const y = terrainH(x, z), g = new THREE.Group();
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.7, 44, 8), white); tower.position.y = 22;
      const hub = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 4.4), white); hub.position.y = 44;
      const rotor = new THREE.Group(); rotor.position.set(0, 44, 2.6);
      for (let b = 0; b < 3; b++) {
        const arm = new THREE.Group(); arm.rotation.z = b * TAU / 3;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(1.1, 18, 0.3), white); blade.position.y = 9.4;
        arm.add(blade); rotor.add(arm);
      }
      g.add(tower, hub, rotor);
      g.position.set(x, y - 1, z); g.rotation.y = 2.2 + k * 0.2;
      scene.add(g); rotors.push(rotor);
      addCollider(x, z, 1.9, y, 44);
      clear.push({ x, z, r: 14 });
    });
  }

  // ---------------------------------------------------------------- places to discover
  const places = [], flick = [];
  const place = (id, name, hint, x, z, r, view) => places.push({ id, name, hint, x, z, r, view: !!view });
  const glowTex = (function () {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  function glowSprite(x, y, z, color, size) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    sp.position.set(x, y, z); sp.scale.setScalar(size);
    scene.add(sp); flick.push({ sp, size });
  }
  function prop(geo, mat, x, y, z, ry, rz) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.rotation.set(0, ry || 0, rz || 0);
    scene.add(m);
    return m;
  }
  const stoneMat = new THREE.MeshLambertMaterial({ color: 0x8b8880 });
  const whiteMat = new THREE.MeshLambertMaterial({ color: 0xe9ecef });

  place('town', 'Satama', 'The harbour town on the south coast.', jS.x, jS.z, 70);
  place('light', 'Cape Lighthouse', 'The far north tip of the island.', LH.x, LH.z, 44, true);
  place('wind', 'Tuuli Wind Farm', 'Three white giants on the western hills.', -520, -330, 62);
  place('jump', 'The Big Jump', 'A yellow ramp on the south face of the mountain.', 80, -190, 26);
  { // radio mast on the summit
    const x = MOUNT.x, z = MOUNT.z - 9, y = terrainH(x, z);
    prop(new THREE.CylinderGeometry(0.3, 0.7, 28, 6), new THREE.MeshLambertMaterial({ color: 0xc8443a }), x, y + 13, z);
    glowSprite(x, y + 27.5, z, 0xff4030, 5);
    addCollider(x, z, 1, y, 28);
    place('summit', 'The Summit', 'The highest point. You can see it from anywhere.', MOUNT.x, MOUNT.z, 32, true);
  }
  { // stone circle
    const cx = 350, cz = -350;
    for (let k = 0; k < 9; k++) {
      const a = k / 9 * TAU, x = cx + Math.cos(a) * 11, z = cz + Math.sin(a) * 11, h = 4 + rnd() * 2.6, y = terrainH(x, z);
      prop(new THREE.BoxGeometry(1.8, h + 1, 1.1), stoneMat, x, y + h / 2 - 0.5, z, -a + (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.14);
      addCollider(x, z, 1.1, y, h);
    }
    clear.push({ x: cx, z: cz, r: 26 });
    place('stones', 'Stone Circle', 'Nine standing stones high on the mountain, east side.', cx, cz, 24);
  }
  { // shipwreck on a south-west beach
    const a = 2.4, r = coastR(a) - 77, x = Math.cos(a) * r, z = Math.sin(a) * r, y = Math.max(0.2, terrainH(x, z));
    const wood = new THREE.MeshLambertMaterial({ color: 0x5c4634 });
    const hull = prop(new THREE.BoxGeometry(5.5, 3.4, 19), wood, x, y + 0.9, z, 0.7, 0.33);
    hull.rotation.x = 0.06;
    prop(new THREE.BoxGeometry(3.4, 2.4, 5), wood, x - 1.2, y + 3.2, z - 4.4, 0.7, 0.33);
    prop(new THREE.CylinderGeometry(0.28, 0.4, 13, 6), wood, x + 2, y + 6.5, z + 1.5, 0, -0.5);
    addCollider(x + 3.6, z + 4.4, 3.4, y - 2, 8); addCollider(x - 3.6, z - 4.4, 3.4, y - 2, 8); addCollider(x, z, 3.4, y - 2, 8);
    clear.push({ x, z, r: 24 });
    place('wreck', 'The Wreck', 'Something big ran aground on a south-west beach.', x, z, 38);
  }
  { // observatory
    const x = 500, z = 150, y = terrainH(x, z);
    prop(new THREE.CylinderGeometry(7, 7.4, 9, 16), whiteMat, x, y + 3, z);
    prop(new THREE.SphereGeometry(7, 16, 8, 0, TAU, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xc9d2da }), x, y + 7.5, z);
    prop(new THREE.BoxGeometry(2.2, 6.4, 7.4), new THREE.MeshLambertMaterial({ color: 0x20262e }), x, y + 10.6, z + 3.4, 0, 0).rotation.x = -0.75;
    addCollider(x, z, 7.7, y - 2, 18);
    clear.push({ x, z, r: 24 });
    place('dome', 'Observatory', 'A white dome on the eastern hills, watching the sky.', x, z, 30, true);
  }
  { // the meteor
    const x = CRATER.x, z = CRATER.z, y = terrainH(x, z);
    prop(new THREE.IcosahedronGeometry(2.7, 0), new THREE.MeshBasicMaterial({ color: 0x7dffd0 }), x, y + 1.1, z, 0.4, 0.3);
    glowSprite(x, y + 2.2, z, 0x40ffc0, 17);
    addCollider(x, z, 2.5, y, 5);
    clear.push({ x, z, r: 40 });
    place('star', 'The Fallen Star', 'Something fell from the sky into the north-west woods.', x, z, 26);
  }
  { // one enormous old pine
    const x = -280, z = 270, y = terrainH(x, z);
    prop(new THREE.CylinderGeometry(1.2, 1.9, 12, 8), new THREE.MeshLambertMaterial({ color: 0x4f3a2b }), x, y + 5, z);
    prop(new THREE.ConeGeometry(9.5, 34, 9), new THREE.MeshLambertMaterial({ color: 0x1f5a33 }), x, y + 25, z);
    addCollider(x, z, 1.9, y, 45);
    clear.push({ x, z, r: 15 });
    place('pine', 'Grandfather Pine', 'The oldest tree on the island, in the south-west woods.', x, z, 24);
  }
  { // camp high on the mountain
    const x = 250, z = -420, y = terrainH(x, z);
    const tent = new THREE.MeshLambertMaterial({ color: 0xe8742a });
    prop(new THREE.ConeGeometry(2.8, 2.8, 4), tent, x - 4, terrainH(x - 4, z) + 1.3, z, 0.6);
    prop(new THREE.ConeGeometry(2.8, 2.8, 4), tent, x + 4, terrainH(x + 4, z + 2) + 1.3, z + 2, 0.2);
    glowSprite(x, y + 0.9, z + 5, 0xff8a30, 5.5);
    addCollider(x - 4, z, 2.1, y - 2, 6); addCollider(x + 4, z + 2, 2.1, y - 2, 6);
    clear.push({ x, z, r: 18 });
    place('camp', 'High Camp', 'Two tents and a fire, up on the north-east shoulder of the mountain.', x, z, 26);
  }
  { // ruined watchtower above the western sea
    const a = 3.4, r = coastR(a) - 150, x = Math.cos(a) * r, z = Math.sin(a) * r, y = terrainH(x, z);
    prop(new THREE.CylinderGeometry(4.6, 5.4, 17, 10), stoneMat, x, y + 7, z);
    for (const k of [0, 1, 2, 4, 6]) {
      const b = k / 8 * TAU;
      prop(new THREE.BoxGeometry(1.8, 2.2, 1.4), stoneMat, x + Math.cos(b) * 4, y + 16.6, z + Math.sin(b) * 4, -b);
    }
    addCollider(x, z, 5.6, y - 2, 22);
    clear.push({ x, z, r: 20 });
    place('tower', 'The Watchtower', 'A ruin keeping watch over the western sea.', x, z, 32, true);
  }
  W.places = places;

  // ---------------------------------------------------------------- race routes
  function seg(road, a, b) {
    const P = road.pts, n = P.length, out = [];
    if (road.closed) {
      const count = ((b - a + n) % n) || n; // a === b means one full lap
      for (let k = 0; k <= count; k++) out.push(P[(a + k) % n]);
    } else {
      const s = a <= b ? 1 : -1;
      for (let i = a; ; i += s) { out.push(P[i]); if (i === b) break; }
    }
    return out;
  }
  function makeRoute(parts, closed) {
    const pts = [];
    parts.forEach(part => part.forEach(p => {
      const q = pts[pts.length - 1];
      if (!q || Math.hypot(p.x - q.x, p.z - q.z) > 0.5) pts.push({ x: p.x, z: p.z });
    }));
    const n = pts.length;
    if (!closed) for (let pass = 0; pass < 3; pass++) { // round off the corners where roads join
      const o = pts.map(p => ({ x: p.x, z: p.z }));
      for (let i = 2; i < n - 2; i++) {
        pts[i].x = (o[i - 2].x + o[i - 1].x + o[i].x + o[i + 1].x + o[i + 2].x) / 5;
        pts[i].z = (o[i - 2].z + o[i - 1].z + o[i].z + o[i + 1].z + o[i + 2].z) / 5;
      }
    }
    const segL = new Float32Array(n), cum = new Float32Array(n), kap = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const b = closed ? pts[(i + 1) % n] : pts[Math.min(n - 1, i + 1)];
      segL[i] = Math.hypot(b.x - pts[i].x, b.z - pts[i].z) || 4;
      if (i > 0) cum[i] = cum[i - 1] + segL[i - 1];
    }
    for (let i = 0; i < n; i++) {
      const a = pts[closed ? (i - 4 + n) % n : Math.max(0, i - 4)], b = pts[i], c = pts[closed ? (i + 4) % n : Math.min(n - 1, i + 4)];
      const l1 = Math.hypot(b.x - a.x, b.z - a.z), l2 = Math.hypot(c.x - b.x, c.z - b.z);
      if (l1 < 1 || l2 < 1) continue;
      kap[i] = Math.abs(angDiff(Math.atan2(c.x - b.x, c.z - b.z), Math.atan2(b.x - a.x, b.z - a.z))) / ((l1 + l2) / 2);
    }
    return { pts, n, seg: segL, cum, kap, closed: !!closed, len: cum[n - 1] + (closed ? segL[n - 1] : 0) };
  }
  function polyline(way) {
    const out = [];
    for (let k = 0; k < way.length - 1; k++) {
      const [ax, az] = way[k], [bx, bz] = way[k + 1], steps = Math.ceil(Math.hypot(bx - ax, bz - az) / 4);
      for (let s = 0; s < steps; s++) out.push({ x: lerp(ax, bx, s / steps), z: lerp(az, bz, s / steps) });
    }
    out.push({ x: way[way.length - 1][0], z: way[way.length - 1][1] });
    return out;
  }
  const scrambleWay = [[-150, 430], [-380, 300], [-500, 100], [-420, -150], [-230, -330], [-60, -400], [MOUNT.x, MOUNT.z]];
  scrambleWay.forEach(([x, z]) => clear.push({ x, z, r: 20 }));
  W.routes = {
    coast: makeRoute([seg(ring, iS, iS)]),
    pass: makeRoute([seg(pass, 0, pass.pts.length - 1), seg(ring, iE, iS)]),
    light: makeRoute([seg(valley, 0, valley.pts.length - 1), seg(pass, iAm, 0), seg(ring, iW, iN), seg(cape, 0, cape.pts.length - 1)]),
    scramble: makeRoute([polyline(scrambleWay)]),
    traffic: makeRoute([ring.pts], true),
  };

  // ---------------------------------------------------------------- coins
  const coins = [];
  const coin = (x, z, y) => coins.push({ x, z, y: y == null ? groundNoRamp(x, z) + 1.7 : y });
  const roadCoins = (road, step, from) => {
    for (let i = from, s = 1; i < road.pts.length - 10; i += step, s = -s) {
      const p = road.pts[i]; coin(p.x - p.tz * 4 * s, p.z + p.tx * 4 * s);
    }
  };
  roadCoins(ring, 85, 40); roadCoins(pass, 70, 45); roadCoins(valley, 60, 50);
  coin(capeEnd.x, capeEnd.z);
  ramps.forEach(r => coin(r.x + r.sin * (r.L + 17), r.z + r.cos * (r.L + 17), r.y0 + r.H + 3.6));
  [0.4, 1.3, 2.4, 3.5, 4.4, 5.5].forEach(a => { const r = coastR(a) - 96; coin(Math.cos(a) * r, Math.sin(a) * r); });
  [[MOUNT.x, MOUNT.z + 6], [-520, -292], [300, 300], [-300, 250], [350, -350], [-150, -520], [0, 150], [470, 120]].forEach(([x, z]) => coin(x, z));
  coins.forEach(c => clear.push({ x: c.x, z: c.z, r: 9 }));

  // ---------------------------------------------------------------- trees and rocks
  const pines = [], birches = [];
  for (let t = 0; t < 18000 && pines.length + birches.length < 1900; t++) {
    const x = (rnd() * 2 - 1) * 1050, z = (rnd() * 2 - 1) * 1050;
    const h = terrainH(x, z);
    if (h < 4.5 || h > 100) continue;
    if (fbm(noise2, x / 190 + 9, z / 190 + 4, 2) < 0.5) continue;
    if (roadQuery(x, z) && Q.d < HW + 6.5) continue;
    if (Math.abs(terrainH(x + 3, z) - h) + Math.abs(terrainH(x, z + 3) - h) > 2.2) continue;
    if (inClear(x, z) || nearCollider(x, z, 3.5)) continue;
    const s = 0.8 + rnd() * 0.7;
    const birch = h < 30 && noise(x / 90 + 40, z / 90) > 0.55;
    (birch ? birches : pines).push({ x, y: h, z, s, ry: rnd() * TAU, tint: rnd() });
    addCollider(x, z, 0.55 * s, h, 9);
  }
  const plain = () => new THREE.MeshLambertMaterial({ color: 0xffffff });
  instanced(new THREE.ConeGeometry(1, 1, 7).translate(0, 0.5, 0), plain(), pines,
    (t, d) => { d.position.set(t.x, t.y + 1.6 * t.s, t.z); d.scale.set(2.9 * t.s, 9.5 * t.s, 2.9 * t.s); },
    (t, c) => c.setRGB(0.13 + t.tint * 0.08, 0.36 + t.tint * 0.12, 0.2 + t.tint * 0.05));
  instanced(new THREE.CylinderGeometry(0.2, 0.3, 1, 5).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: 0x5b4332 }), pines,
    (t, d) => { d.position.set(t.x, t.y - 0.6, t.z); d.scale.set(t.s, 3 * t.s, t.s); });
  instanced(new THREE.IcosahedronGeometry(1, 0), plain(), birches,
    (t, d) => { d.position.set(t.x, t.y + 5.4 * t.s, t.z); d.scale.set(2.6 * t.s, 3.1 * t.s, 2.6 * t.s); },
    (t, c) => c.setRGB(0.45 + t.tint * 0.12, 0.62 + t.tint * 0.1, 0.22));
  instanced(new THREE.CylinderGeometry(0.16, 0.24, 1, 5).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: 0xdcd8cc }), birches,
    (t, d) => { d.position.set(t.x, t.y - 0.6, t.z); d.scale.set(t.s, 5 * t.s, t.s); });

  const rocks = [];
  for (let t = 0; t < 2500 && rocks.length < 150; t++) {
    const x = (rnd() * 2 - 1) * 1000, z = (rnd() * 2 - 1) * 1000, h = terrainH(x, z);
    if (h < 2.5 || (roadQuery(x, z) && Q.d < HW + 6) || inClear(x, z) || nearCollider(x, z, 4)) continue;
    const s = 1 + rnd() * 1.9;
    rocks.push({ x, y: h, z, s, ry: rnd() * TAU, sq: 0.6 + rnd() * 0.5 });
    addCollider(x, z, s * 0.8, h, s * 1.1);
  }
  instanced(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0x7c7a75 }), rocks,
    (t, d) => { d.position.set(t.x, t.y + t.s * 0.25, t.z); d.scale.set(t.s, t.s * t.sq, t.s * 1.15); });

  // ---------------------------------------------------------------- sky, light, weather
  const hemi = new THREE.HemisphereLight(0xdff0ff, 0x6b7050, 0.8);
  const sun = new THREE.DirectionalLight(0xfff4e0, 1);
  sun.position.set(0.5, 1, 0.35);
  scene.add(hemi, sun);
  scene.fog = new THREE.Fog(0xbfe0f0, 220, 1700);

  const skyU = { top: { value: new THREE.Color(0x3b8ad6) }, bot: { value: new THREE.Color(0xbfe0f0) } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(3000, 24, 12), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying float vY; void main(){ gl_FragColor = vec4(mix(bot, top, pow(max(vY, 0.0), 0.55)), 1.0); }',
  }));
  sky.renderOrder = -2; sky.frustumCulled = false;
  scene.add(sky);

  const starPos = new Float32Array(600 * 3);
  for (let i = 0; i < 600; i++) {
    const a = rnd() * TAU, e = Math.asin(0.08 + rnd() * 0.92), R = 2700;
    starPos[i * 3] = Math.cos(a) * Math.cos(e) * R; starPos[i * 3 + 1] = Math.sin(e) * R; starPos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * R;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const stars = new THREE.Points(starGeo, starMat);
  stars.renderOrder = -1; stars.frustumCulled = false;
  scene.add(stars);

  // Northern lights: a curtain across the northern sky, only at night.
  const auroraU = { uTime: { value: 0 }, uAlpha: { value: 0 } };
  {
    const SEG = 56, pos = new Float32Array((SEG + 1) * 6), uv = new Float32Array((SEG + 1) * 4), idx = [];
    for (let i = 0; i <= SEG; i++) {
      const a = lerp(-1.25, 1.25, i / SEG), R = 1900 + 160 * Math.sin(i * 0.55);
      const x = Math.sin(a) * R, z = -Math.cos(a) * R;
      pos.set([x, 240, z, x * 0.93, 900, z * 0.93], i * 6);
      uv.set([i / SEG, 0, i / SEG, 1], i * 4);
      if (i < SEG) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    W.aurora = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: auroraU, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: [
        'uniform float uTime; uniform float uAlpha; varying vec2 vUv;',
        'void main(){',
        '  float rays = 0.55 + 0.45 * sin(vUv.x * 90.0 + uTime * 0.8 + sin(vUv.x * 11.0 - uTime * 0.25) * 4.0);',
        '  float band = 0.5 + 0.5 * sin(vUv.x * 9.0 - uTime * 0.18);',
        '  float fade = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.25, 1.0, vUv.y));',
        '  vec3 col = mix(vec3(0.15, 1.0, 0.55), vec3(0.55, 0.25, 0.95), smoothstep(0.1, 0.9, vUv.y));',
        '  gl_FragColor = vec4(col, rays * band * fade * uAlpha * 0.75);',
        '}'].join('\n'),
    }));
    W.aurora.frustumCulled = false; W.aurora.renderOrder = -1;
    scene.add(W.aurora);
  }

  // Time of day: t runs 0..1. Mostly day, a sunset, a night with aurora, a sunrise.
  const KEYS = [
    [0.00, 0x3b8ad6, 0xbfe0f0, 0xfff4e0, 0.72, 0xdff0ff, 0.56, 0],
    [0.52, 0x3b8ad6, 0xbfe0f0, 0xfff4e0, 0.72, 0xdff0ff, 0.56, 0],
    [0.61, 0x47569e, 0xf0a070, 0xffb070, 0.62, 0xffd2b0, 0.50, 0.2],
    [0.69, 0x070d26, 0x18264a, 0x9db2ff, 0.52, 0x97abec, 0.80, 1],
    [0.90, 0x070d26, 0x18264a, 0x9db2ff, 0.52, 0x97abec, 0.80, 1],
    [0.96, 0x5a6fb5, 0xf0b08a, 0xffc090, 0.60, 0xffd8c0, 0.50, 0.25],
    [1.00, 0x3b8ad6, 0xbfe0f0, 0xfff4e0, 0.72, 0xdff0ff, 0.56, 0],
  ].map(k => ({ t: k[0], top: new THREE.Color(k[1]), fog: new THREE.Color(k[2]), sun: new THREE.Color(k[3]), si: k[4], hemi: new THREE.Color(k[5]), hi: k[6], n: k[7] }));
  let envTime = 0;
  W.updateEnv = function (dt, t, cam) {
    envTime += dt;
    let k = 0;
    while (k < KEYS.length - 2 && t > KEYS[k + 1].t) k++;
    const a = KEYS[k], b = KEYS[k + 1], f = clamp((t - a.t) / (b.t - a.t), 0, 1);
    skyU.top.value.copy(a.top).lerp(b.top, f);
    skyU.bot.value.copy(a.fog).lerp(b.fog, f);
    scene.fog.color.copy(skyU.bot.value);
    sun.color.copy(a.sun).lerp(b.sun, f); sun.intensity = lerp(a.si, b.si, f);
    hemi.color.copy(a.hemi).lerp(b.hemi, f); hemi.intensity = lerp(a.hi, b.hi, f);
    const night = lerp(a.n, b.n, f);
    W.night = night;
    scene.fog.far = lerp(1700, 1250, night);
    starMat.opacity = night * 0.9; stars.visible = night > 0.02;
    auroraU.uAlpha.value = smooth(0.5, 1, night); auroraU.uTime.value = envTime;
    W.aurora.visible = night > 0.5;
    beamMat.opacity = 0.05 + night * 0.2;
    beamPivot.rotation.y = envTime * 0.7;
    for (const r of rotors) r.rotation.z += dt * 1.1;
    for (const f of flick) f.sp.scale.setScalar(f.size * (0.85 + Math.random() * 0.3));
    sky.position.copy(cam.position); stars.position.copy(cam.position);
    W.aurora.position.set(cam.position.x, 0, cam.position.z);
    water.position.set(cam.position.x, 0, cam.position.z);
  };

  // ---------------------------------------------------------------- minimap picture
  {
    const S = 512, c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
      const h = terrainH(-HALF + (px + 0.5) / S * SIZE, -HALF + (py + 0.5) / S * SIZE), o = (py * S + px) * 4;
      let r, gg, b;
      if (h < 0.3) { r = 28; gg = 74; b = 100; }
      else if (h < 3.4) { r = 205; gg = 188; b = 140; }
      else if (h > 112) { r = 236; gg = 240; b = 244; }
      else if (h > 82) { r = 128; gg = 126; b = 120; }
      else { const k2 = clamp(h / 80, 0, 1); r = 78 + k2 * 30; gg = 122 + k2 * 10; b = 66; }
      d[o] = r; d[o + 1] = gg; d[o + 2] = b; d[o + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    g.strokeStyle = '#f3efe4'; g.lineWidth = 3.4; g.lineJoin = 'round';
    roads.forEach(r => {
      g.beginPath();
      r.pts.forEach((p, i) => { const x = (p.x + HALF) / SIZE * S, y = (p.z + HALF) / SIZE * S; if (i) g.lineTo(x, y); else g.moveTo(x, y); });
      if (r.closed) g.closePath();
      g.stroke();
    });
    W.map = c;
  }

  // ---------------------------------------------------------------- exports
  W.nearestRoad = function (x, z) {
    let best = 0, bd = 1e18;
    for (let s = 0; s < SX.length; s++) { const dx = SX[s] - x, dz = SZ[s] - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = s; } }
    const p = roads[SR[best]].pts[SI[best]];
    return { x: p.x, z: p.z, yaw: Math.atan2(p.tx, p.tz), tx: p.tx, tz: p.tz };
  };
  const sp = ring.pts[(iS + 16) % ring.pts.length];
  W.spawn = { x: sp.x - sp.tz * 3.6, z: sp.z + sp.tx * 3.6, yaw: Math.atan2(sp.tx, sp.tz) };
  W.ground = ground;
  W.terrainH = terrainH;
  W.collide = collide;
  W.ramps = ramps;
  W.coins = coins;
  W.roads = roads;
  W.summit = { x: MOUNT.x, z: MOUNT.z };
  return W;
}
