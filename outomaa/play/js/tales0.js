'use strict';
// Finds that come out of the world's stories: folktales, myths, fables and a few true stories about dogs.
// Each one is a one-off like the oddities, so it takes part in the same rule: a thing Minni has found in any
// world is not shown again while there are still things she has never seen.
// The sets (tales1.js ...) call tales(defs, makers):
//   defs:   key -> [where the story is from, colour of its light, its name, what the journal says]
//   makers: H => ({ key(f, a) { ...draw with the frame f... ; return height of its glow } })
const NAME_FIX = {}, TALE_SETS = [];
function tales(defs, makers) {
  for (const k in defs) {
    const d = defs[k];
    ODD_DEFS[k] = [d[0], d[1], [d[2]], d[3]];
    LM_LABEL[k] = d[0]; LM_COLOR[k] = d[1]; NAME_NOUN[k] = [d[2]]; NAME_FIX[k] = d[2];
    if (typeof STORIES !== 'undefined') STORIES[k] = [d[3]];
  }
  TALE_SETS.push(makers);
}

function moreTales(K) {
  const { T, M, seg, C, part, orb } = K;
  const cc = new Map(), col = h => { let c = cc.get(h); if (!c) cc.set(h, c = C(h)); return c; };

  // A drawing frame has its own origin, turn and size, so a whole figure can be drawn once and stood anywhere.
  // Every shape takes: colour (a number, or [bottom, top]), x, y, z, size x, y, z, and turns about x, y, z.
  function frame(B, G, x, y, z, yaw, s) {
    yaw = yaw || 0; s = s || 1;
    const cs = Math.cos(yaw), sn = Math.sin(yaw), f = { g: {} };
    const wx = (lx, lz) => x + (lx * cs + lz * sn) * s, wz = (lx, lz) => z + (-lx * sn + lz * cs) * s;
    const put = (bld, t) => (c, lx, ly, lz, sx, sy, sz, rx, ry, rz) => {
      const two = Array.isArray(c);
      bld.add(t, M(wx(lx, lz), y + ly * s, wz(lx, lz), sx * s, sy * s, (sz == null ? sx : sz) * s, rx || 0, (ry || 0) + yaw, rz || 0), col(two ? c[0] : c), two ? col(c[1]) : undefined);
    };
    const names = { bx: T.box, cy: T.cyl, ct: T.cylT, cn: T.cone, bl: T.ball, ic: T.ico, oc: T.oct, cp: T.cap, ds: T.disc, rg: T.ring, ar: T.arch };
    for (const n in names) { f[n] = put(B, names[n]); f.g[n] = put(G, names[n]); }
    // a stick from a point along a direction
    const stick = bld => (c, lx, ly, lz, dx, dy, dz, len, rad, taper) => {
      const l = Math.hypot(dx, dy, dz) || 1, two = Array.isArray(c);
      seg(bld, taper ? T.cylT : T.cyl, wx(lx, lz), y + ly * s, wz(lx, lz), (dx * cs + dz * sn) / l, dy / l, (-dx * sn + dz * cs) / l, len * s, rad * s, col(two ? c[0] : c), two ? col(c[1]) : undefined);
    };
    f.st = stick(B); f.g.st = stick(G);
    // a round block with a lid on it
    f.dr = (c, lx, ly, lz, r, h, r2) => { f.cy(c, lx, ly, lz, r, h, r2 == null ? r : r2); f.ds(Array.isArray(c) ? c[1] : c, lx, ly + h, lz, r, 1, r2 == null ? r : r2); };
    f.at = (lx, ly, lz, yaw2, s2) => frame(B, G, wx(lx, lz), y + ly * s, wz(lx, lz), yaw + (yaw2 || 0), s * (s2 || 1));
    return f;
  }

  const DARK = 0x2a2630;
  // A four-legged animal in blocks, standing at the frame's origin and facing +z.
  //  L length, H leg height, W width, D depth of the body, hs head size, sn snout length, neck: how far the head is lifted
  //  ear: 'up' 'flop' 'long' 'round' 'horn' 'none'   tail: 'up' 'down' 'bush' 'none'   sit: true for a sitting animal
  function beast(f, c, p) {
    p = p || {};
    const c2 = p.c2 || c, L = p.L || 1.6, H = p.H == null ? 0.7 : p.H, Wd = p.W || 0.7, D = p.D || 0.7, hs = p.hs || 0.55, sn = p.sn == null ? 0.4 : p.sn, lw = p.lw || Wd * 0.3;
    let hy, hz;
    if (p.sit) {
      f.bx([c, c2], 0, 0, -L * 0.18, Wd, D * 0.85, L * 0.55);
      f.bx([c, c2], 0, D * 0.3, L * 0.08, Wd * 0.92, L * 0.72, D * 0.85, 0.28);
      for (const sx of [-1, 1]) f.bx(c, sx * Wd * 0.3, 0, L * 0.34, lw, L * 0.55, lw);
      hy = D * 0.3 + L * 0.66; hz = L * 0.3;
    } else {
      f.bx([c, c2], 0, H, 0, Wd, D, L);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) f.bx(c, sx * (Wd - lw) * 0.5, 0, sz * (L - lw) * 0.5, lw, H + 0.05, lw);
      hy = H + D * 0.55 + (p.neck || 0); hz = L * 0.5 + hs * 0.25;
      if (p.neck) f.bx(c, 0, H + D * 0.5, L * 0.42, Wd * 0.55, p.neck + 0.2, Wd * 0.55);
    }
    f.bx([c, c2], 0, hy, hz, hs * 1.15, hs, hs * 1.1);
    if (sn) f.bx(p.nose || c2, 0, hy + hs * 0.05, hz + hs * 0.55 + sn * 0.5, hs * 0.62, hs * 0.5, sn);
    for (const sx of [-1, 1]) {
      f.bx(DARK, sx * hs * 0.34, hy + hs * 0.58, hz + hs * 0.56, hs * 0.14, hs * 0.14, 0.04);
      const e = p.ear || 'up', ex = sx * hs * 0.42;
      if (e === 'up') f.cn(c, ex, hy + hs * 0.95, hz - hs * 0.1, hs * 0.2, hs * 0.5, hs * 0.12);
      else if (e === 'flop') f.bx(p.earc || c, sx * hs * 0.64, hy + hs * 0.25, hz - hs * 0.05, hs * 0.14, hs * 0.7, hs * 0.5);
      else if (e === 'long') f.bx(c, ex, hy + hs * 0.95, hz - hs * 0.2, hs * 0.2, hs * 1.1, hs * 0.14, -0.2);
      else if (e === 'round') f.bl(c, sx * hs * 0.5, hy + hs * 1.0, hz - hs * 0.1, hs * 0.26, hs * 0.26, hs * 0.1);
      else if (e === 'horn') f.cn(0xf0e8d0, sx * hs * 0.5, hy + hs * 0.9, hz, hs * 0.13, hs * 0.7, hs * 0.13, 0, 0, -sx * 0.5);
    }
    const tl = p.tail || 'down', tz = p.sit ? -L * 0.45 : -L * 0.5, ty = p.sit ? 0.1 : H + D * 0.8;
    if (tl === 'up') f.st(p.tailc || c, 0, ty, tz, 0, 1, -0.5, L * 0.5, 0.07);
    else if (tl === 'down') f.st(p.tailc || c, 0, ty, tz, 0, -1, -0.6, L * 0.45, 0.07);
    else if (tl === 'bush') f.bl([c, p.tailc || c2], 0, ty + 0.1, tz - L * 0.22, Wd * 0.3, Wd * 0.3, L * 0.32);
  }
  // A person in a few shapes, standing at the origin and facing +z. hat: 'cone' 'turban' 'crown' 'tall' 'cap' 'none'
  function fig(f, c, p) {
    p = p || {};
    const h = p.h || 1.7, skin = p.skin || 0xe8c8a0;
    if (p.sit) { f.bx(c, 0, 0, 0.15, 0.6, 0.3, 0.75); f.ct(c, 0, 0.25, 0, 0.36, h * 0.42, 0.3); }
    else f.ct([c, p.c2 || c], 0, 0, 0, 0.4, h * 0.72, 0.34);
    const top = p.sit ? 0.25 + h * 0.42 : h * 0.72;
    f.bl(skin, 0, top + 0.24, 0, 0.27, 0.27, 0.27);
    for (const sx of [-1, 1]) f.st(p.arm || c, sx * 0.3, top - 0.08, 0, sx * 0.5, -1, 0.25, h * 0.36, 0.07);
    const ht = p.hat || 'none', hc = p.hatc || c;
    if (ht === 'cone') f.cn(hc, 0, top + 0.4, 0, 0.3, 0.6, 0.3);
    else if (ht === 'turban') f.bl(hc, 0, top + 0.46, 0, 0.34, 0.24, 0.34);
    else if (ht === 'crown') { f.cy(0xf0c040, 0, top + 0.46, 0, 0.24, 0.16, 0.24); for (let i = 0; i < 4; i++) f.g.oc(0xffe080, Math.sin(i * 1.57) * 0.22, top + 0.68, Math.cos(i * 1.57) * 0.22, 0.05, 0.09, 0.05); }
    else if (ht === 'tall') { f.cy(hc, 0, top + 0.44, 0, 0.24, 0.5, 0.24); f.ds(hc, 0, top + 0.94, 0, 0.24, 1, 0.24); f.ds(hc, 0, top + 0.45, 0, 0.4, 1, 0.4); }
    else if (ht === 'cap') f.cp(hc, 0, top + 0.36, 0, 0.3, 0.26, 0.3);
    return top;
  }
  // A bird: body, head, beak forward (+z), tail behind.
  function bird(f, c, p) {
    p = p || {};
    const c2 = p.c2 || c, y = p.y == null ? 0.35 : p.y;
    if (y > 0.2) for (const sx of [-1, 1]) f.st(p.leg || 0xe0a030, sx * 0.12, 0, 0, 0, 1, 0, y, 0.03);
    f.bl([c, c2], 0, y + 0.3, 0, 0.3, 0.3, 0.46);
    f.bl(c, 0, y + 0.62 + (p.neck || 0), 0.34, 0.2, 0.2, 0.22);
    if (p.neck) f.st(c, 0, y + 0.4, 0.25, 0, 1, 0.2, p.neck + 0.2, 0.09);
    f.cn(p.beak || 0xe0a030, 0, y + 0.6 + (p.neck || 0), 0.52, 0.07, 0.26, 0.07, Math.PI / 2);
    f.bx(p.tailc || c, 0, y + 0.3, -0.62, 0.3, 0.06, 0.4, 0.3);
    if (p.comb) f.bx(0xd83a2a, 0, y + 0.8, 0.34, 0.05, 0.16, 0.22);
  }

  // The same drawing kit for pieces made while the game runs (rooms, a place as it once was): returns a group.
  moreTales.frame = frame;
  moreTales.kit = { draw(fn) { const o = { group: new THREE.Group() }; part(o, (b, g) => fn(frame(b, g, 0, 0, 0, 0, 1))); return o.group; }, beast, fig, bird };

  const out = {};
  for (const set of TALE_SETS) {
    const made = set({ beast, fig, bird, TAU });
    for (const k in made) out[k] = (o, B, G, r) => {
      const def = ODD_DEFS[k], f = frame(B, G, 0, 0, 0, 0, 1), ticks = [];
      const a = {
        o, r, turn: true,
        // a piece of its own that can move: a.mv(pf => {...}) returns the group
        mv: fn => part(o, (b, g) => fn(frame(b, g, 0, 0, 0, 0, 1))),
        tick: fn => ticks.push(fn),
        orb: (c, y, size, x, z) => orb(o, c, y, size, x, z),
        wall: rad => o.cols.push(o.info.x, o.info.z, rad),
        // a low round floor of stone or earth, so the thing does not hang in the air on a slope
        base: (rad, c) => f.dr(c || [0x8a8478, 0xb0aa9c], 0, -2.4, 0, rad, 2.6)
      };
      const h = made[k](f, a);
      if (h !== false) { const s = 8 + Math.min(4, (typeof h === 'number' ? h : 5) * 0.25), g = orb(o, def[1], typeof h === 'number' ? h : 5, s); ticks.push(t => g.scale.setScalar(s * (1 + Math.sin(t * 1.2) * 0.13))); }
      if (ticks.length) o.update = t => { for (let i = 0; i < ticks.length; i++) ticks[i](t); };
      if (a.turn) o.group.rotation.y = r() * TAU;
    };
  }
  return out;
}
