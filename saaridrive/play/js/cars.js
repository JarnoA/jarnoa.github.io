'use strict';
// Car models, the player's driving physics, and the rail-following cars
// (race rivals and traffic).

// top and accel are in m/s and m/s². off is how little the car minds leaving the road (1 = not at all).
const CAR_TYPES = [
  { id: 'kettu', name: 'Kettu', desc: 'Nimble hatchback. Forgiving, happy sideways.', price: 0, color: 0xf07f2e,
    top: 50, accel: 15, grip: 9, off: 0.72, turn: 2.5, len: 3.9, wid: 1.8, h: 0.62, cabL: 2.2, cabH: 0.56, cabZ: -0.25, wheel: 0.36, spoiler: false },
  { id: 'hirvi', name: 'Hirvi', desc: '4x4 pickup. The road is only a suggestion.', price: 1500, color: 0x3f7d4f,
    top: 47, accel: 16, grip: 8.5, off: 1.0, turn: 2.4, len: 4.4, wid: 1.96, h: 0.78, cabL: 1.9, cabH: 0.72, cabZ: 0.35, wheel: 0.46, spoiler: false },
  { id: 'salama', name: 'Salama', desc: 'Low coupe. Fast on tarmac, sulks on grass.', price: 4000, color: 0xd9263a,
    top: 64, accel: 21, grip: 10, off: 0.6, turn: 2.6, len: 4.3, wid: 1.9, h: 0.5, cabL: 1.9, cabH: 0.44, cabZ: -0.35, wheel: 0.37, spoiler: true },
  { id: 'myrsky', name: 'Myrsky', desc: 'Hypercar. Needs the whole island to stop.', price: 9000, color: 0x1f6fe0,
    top: 78, accel: 27, grip: 11, off: 0.55, turn: 2.7, len: 4.5, wid: 2.0, h: 0.46, cabL: 1.8, cabH: 0.4, cabZ: -0.2, wheel: 0.38, spoiler: true },
];
const RIVAL_COLORS = [0xe8e4da, 0xf2c230, 0x25a6a0, 0x8a4fd0, 0xd9577a, 0x4c5564];
const GRAV = 24;

const CarParts = {
  dark: new THREE.MeshLambertMaterial({ color: 0x15181d }),
  glass: new THREE.MeshLambertMaterial({ color: 0x1b2a3a }),
  rim: new THREE.MeshLambertMaterial({ color: 0xc9ccd2 }),
  head: new THREE.MeshBasicMaterial({ color: 0xfff2c0 }),
  shadow: new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false }),
  shadowGeo: new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2),
};

// Front of the car points along local +z, local +x is its left side.
function makeCarMesh(T, colorOverride) {
  const g = new THREE.Group(), body = new THREE.Group();
  g.add(body);
  const paint = new THREE.MeshLambertMaterial({ color: colorOverride == null ? T.color : colorOverride });
  const wr = T.wheel, base = wr * 0.8;
  const box = (w, h, l, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), mat); m.position.set(x, y, z); body.add(m); return m; };
  box(T.wid, T.h, T.len, paint, 0, base + T.h / 2, 0);
  box(T.wid * 1.03, 0.16, T.len * 1.02, CarParts.dark, 0, base + 0.06, 0);
  box(T.wid * 0.84, T.cabH, T.cabL, CarParts.glass, 0, base + T.h + T.cabH / 2, T.cabZ);
  box(T.wid * 0.86, 0.07, T.cabL * 0.9, paint, 0, base + T.h + T.cabH + 0.03, T.cabZ);
  const hy = base + T.h * 0.62;
  box(0.42, 0.16, 0.08, CarParts.head, T.wid * 0.3, hy, T.len / 2 + 0.01);
  box(0.42, 0.16, 0.08, CarParts.head, -T.wid * 0.3, hy, T.len / 2 + 0.01);
  const tailMat = new THREE.MeshBasicMaterial({ color: 0x8a1414 });
  box(0.5, 0.14, 0.08, tailMat, T.wid * 0.3, hy, -T.len / 2 - 0.01);
  box(0.5, 0.14, 0.08, tailMat, -T.wid * 0.3, hy, -T.len / 2 - 0.01);
  if (T.spoiler) {
    box(T.wid * 0.92, 0.06, 0.42, paint, 0, base + T.h + 0.42, -T.len / 2 + 0.22);
    box(0.08, 0.4, 0.2, CarParts.dark, T.wid * 0.32, base + T.h + 0.2, -T.len / 2 + 0.24);
    box(0.08, 0.4, 0.2, CarParts.dark, -T.wid * 0.32, base + T.h + 0.2, -T.len / 2 + 0.24);
  }
  const wheelGeo = new THREE.CylinderGeometry(wr, wr, 0.32, 14).rotateZ(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(0.34, wr * 1.25, 0.1);
  const wheels = [], pivots = [];
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * (T.wid / 2 - 0.08), wr, sz * T.len * 0.31);
    const wheel = new THREE.Mesh(wheelGeo, CarParts.dark);
    wheel.add(new THREE.Mesh(spokeGeo, CarParts.rim));
    pivot.add(wheel); g.add(pivot);
    wheels.push(wheel);
    if (sz > 0) pivots.push(pivot);
  }
  const shadow = new THREE.Mesh(CarParts.shadowGeo, CarParts.shadow);
  shadow.scale.set(T.wid * 0.85, 1, T.len * 0.62);
  shadow.position.y = 0.09;
  g.add(shadow);
  g.userData = { body, wheels, pivots, tailMat, shadow, wr };
  return g;
}

function makePlayer() {
  return { x: 0, y: 0, z: 0, yaw: 0, vx: 0, vz: 0, vy: 0, steer: 0, pitch: 0, roll: 0, yawRate: 0,
    onGround: true, air: 0, gh: 0, surf: 0, nitro: 0.6, nitroOn: false, driftT: 0, slip: 0,
    takeX: 0, takeZ: 0, jump: null, landed: 0, stats: CAR_TYPES[0], mesh: null, spin: 0 };
}

// One physics step for the player's car. inp: { steer -1..1 (right is +), gas, brake, hand, nitro }.
function stepPlayer(c, inp, dt, W) {
  const st = c.stats;
  const sy = Math.sin(c.yaw), cy = Math.cos(c.yaw);
  let vf = c.vx * sy + c.vz * cy;   // speed along the nose
  let vr = -c.vx * cy + c.vz * sy;  // speed towards the car's right
  const speed = Math.hypot(c.vx, c.vz);

  const sRate = (Math.abs(inp.steer) > Math.abs(c.steer) ? 5 : 9) * dt;
  c.steer += clamp(inp.steer - c.steer, -sRate, sRate);
  let yawRate = 0;
  c.nitroOn = false;

  if (c.onGround) {
    const off = c.surf === 1 || c.surf === 2;
    const sand = c.surf === 2 ? 0.92 : 1;
    const topMul = off ? (0.45 + 0.55 * st.off) * sand : 1;
    const accMul = off ? 0.55 + 0.45 * st.off : 1;
    const gripMul = off ? 0.5 + 0.5 * st.off : 1;

    const nitro = inp.nitro && inp.gas && c.nitro > 0;
    if (nitro) { c.nitro = Math.max(0, c.nitro - dt * 0.28); c.nitroOn = true; }
    const top = st.top * topMul * (nitro ? 1.3 : 1), acc = st.accel * accMul * (nitro ? 1.8 : 1);

    if (inp.brake) {
      if (vf > 1) vf -= 36 * dt; else vf = Math.max(vf - acc * 0.7 * dt, -15);
    } else if (inp.gas) {
      if (vf < top) { const k = Math.max(vf, 0) / top; vf += acc * (1 - 0.85 * k * k) * dt; }
    } else {
      vf -= vf * 0.35 * dt;
      vf -= Math.sign(vf) * Math.min(Math.abs(vf), 1.2 * dt);
    }
    if (vf > top) vf -= (vf - top) * 1.6 * dt;

    // Sideways grip. The handbrake breaks it; gas plus steering keeps a slide going.
    let grip = st.grip * gripMul;
    if (inp.hand && speed > 6) { c.driftT = 0.3; vf -= vf * 0.45 * dt; }
    if (c.driftT > 0) {
      grip = Math.min(grip, 1.7);
      c.driftT -= dt;
      if (Math.abs(vr) > 5.5 && inp.gas && Math.abs(c.steer) > 0.25) c.driftT = Math.max(c.driftT, 0.12);
    }
    vr *= Math.exp(-grip * dt);

    const sp = Math.abs(vf);
    let maxYaw = st.turn * clamp(sp / 8, 0, 1) / (1 + Math.pow(sp / 36, 2) * 0.9);
    if (c.driftT > 0) maxYaw *= 1.45;
    yawRate = -c.steer * maxYaw * (vf < -0.5 ? -1 : 1);
  } else {
    yawRate = -c.steer * 0.7; // a little air control
  }

  c.vx = vf * sy - vr * cy;
  c.vz = vf * cy + vr * sy;

  // In a slide the nose slowly swings back towards the direction of travel.
  if (c.onGround && c.driftT > 0 && speed > 8) {
    yawRate += angDiff(Math.atan2(c.vx, c.vz), c.yaw) * 0.9;
  }
  c.yaw += yawRate * dt;
  c.yawRate = yawRate;
  c.slip = speed > 4 ? Math.atan2(Math.abs(vr), Math.abs(vf) + 0.01) : 0;

  // Hills pull the car downhill.
  if (c.onGround) {
    const hf = W.ground(c.x + sy * 1.5, c.z + cy * 1.5), hb = W.ground(c.x - sy * 1.5, c.z - cy * 1.5);
    const hl = W.ground(c.x + cy * 0.9, c.z - sy * 0.9), hr = W.ground(c.x - cy * 0.9, c.z + sy * 0.9);
    const gf = (hf - hb) / 3, gl = (hl - hr) / 1.8;
    c.vx -= GRAV * 0.5 * (sy * gf + cy * gl) * dt;
    c.vz -= GRAV * 0.5 * (cy * gf - sy * gl) * dt;
    c.pitchT = Math.atan2(hf - hb, 3);
    c.rollT = Math.atan2(hl - hr, 1.8);
  } else {
    c.pitchT = clamp(Math.atan2(c.vy, speed + 4) * 0.7, -0.6, 0.6);
    c.rollT = 0;
  }

  c.x += c.vx * dt; c.z += c.vz * dt;
  const lim = W.HALF - 30;
  c.x = clamp(c.x, -lim, lim); c.z = clamp(c.z, -lim, lim);

  // Vertical: follow the ground, but leave it when it falls away faster than gravity (crests, ramps).
  const gh = W.ground(c.x, c.z), surf = W.surf;
  let rise = gh - c.gh;
  let slopeVy = clamp(rise / dt, -60, Math.min(30, speed * 0.55 + 3));
  if (rise > 0.9) { slopeVy = 2; c.vx *= 0.7; c.vz *= 0.7; } // hit a step, not a slope
  c.vy -= GRAV * dt;
  c.y += c.vy * dt;
  c.landed = 0;
  if (c.y <= gh) {
    if (!c.onGround) c.landed = Math.max(0, slopeVy - c.vy);
    c.y = gh;
    c.vy = slopeVy;
  }
  c.gh = gh;
  c.onGround = c.y - gh < 0.3;
  if (c.onGround) {
    if (c.air > 0.55) c.jump = { t: c.air, d: Math.hypot(c.x - c.takeX, c.z - c.takeZ) };
    c.air = 0;
    c.surf = surf;
  } else {
    if (c.air === 0) { c.takeX = c.x; c.takeZ = c.z; }
    c.air += dt;
  }

  const k = Math.min(1, (c.onGround ? 11 : 4) * dt);
  c.pitch += (c.pitchT - c.pitch) * k;
  c.roll += (c.rollT - c.roll) * k;
  c.spin += vf / st.wheel * dt;
}

function syncCarMesh(c, braking) {
  const m = c.mesh, u = m.userData;
  m.position.set(c.x, c.y, c.z);
  m.rotation.set(-c.pitch, c.yaw, c.roll, 'YXZ');
  u.body.rotation.z = clamp((c.yawRate || 0) * Math.hypot(c.vx || 0, c.vz || 0) * 0.0022, -0.09, 0.09);
  for (const w of u.wheels) w.rotation.x = c.spin;
  for (const p of u.pivots) p.rotation.y = -(c.steer || 0) * 0.45;
  u.shadow.position.y = 0.09 - Math.max(0, c.y - (c.gh == null ? c.y : c.gh));
  u.tailMat.color.setHex(braking ? 0xff3030 : 0x8a1414);
}

// A car that follows a route: fi is its (fractional) index along route.pts, lane its offset to the right.
function makeRail(route, fi, lane, mesh) {
  return { route, fi, lane, laneT: lane, speed: 0, mesh, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, spin: 0, steer: 0,
    dir: 1, done: false, finishT: 0, alat: 22, acc: 13, hold: false, nearMiss: 0, gh: null, placed: false };
}

function stepRail(a, dt, W, top) {
  const R = a.route, n = R.n;
  let i = Math.floor(a.fi);
  let vmax = a.hold || a.done ? 0 : top;
  if (vmax > 0 && a.dir > 0) { // slow down in time for the corners ahead
    let dist = 0;
    for (let k = 0; k < 45; k++) {
      let j = i + k;
      if (R.closed) j %= n; else if (j >= n - 1) break;
      const kap = R.kap[j];
      if (kap > 1e-4) {
        const vc2 = a.alat / kap, allowed = Math.sqrt(vc2 + 2 * 16 * dist);
        if (allowed < vmax) vmax = allowed;
      }
      dist += R.seg[j];
    }
  }
  a.speed += clamp(vmax - a.speed, -24 * dt, a.acc * dt);
  a.fi += a.dir * a.speed * dt / R.seg[clamp(i, 0, n - 1)];
  if (R.closed) a.fi = ((a.fi % n) + n) % n;
  else if (a.fi >= n - (a.endGap || 1.01)) { a.fi = n - (a.endGap || 1.01); a.done = true; }
  else if (a.fi < 0) a.fi = 0;

  i = Math.floor(a.fi);
  const f = a.fi - i, p = R.pts[i], q = R.pts[R.closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
  let tx = q.x - p.x, tz = q.z - p.z;
  const l = Math.hypot(tx, tz) || 1;
  tx /= l; tz /= l;
  if (a.dir < 0) { tx = -tx; tz = -tz; }
  a.lane += clamp(a.laneT - a.lane, -3 * dt, 3 * dt);
  a.x = p.x + (q.x - p.x) * f - tz * a.lane;
  a.z = p.z + (q.z - p.z) * f + tx * a.lane;
  const yawT = Math.atan2(tx, tz);
  if (!a.placed) { a.yaw = yawT; a.placed = true; }
  a.yaw += angDiff(yawT, a.yaw) * Math.min(1, 10 * dt);
  a.y = W.ground(a.x, a.z);
  const hf = W.ground(a.x + tx * 1.5, a.z + tz * 1.5);
  a.pitch += (Math.atan2(hf - a.y, 1.5) - a.pitch) * Math.min(1, 8 * dt);
  a.spin += a.speed / 0.37 * dt;
  a.vx = tx * a.speed; a.vz = tz * a.speed;
  syncCarMesh(a, false);
}
