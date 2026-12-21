'use strict';
// The Land of the First Pictures, and the moon that hangs over it.
// A world the colour of an old photograph, made from the first years of film: a train that keeps arriving,
// a camera with a handle, a sheet with a horse running on it. Those films are more than a hundred and twenty
// years old and belong to everybody now. Nothing here copies a frame of them: the shapes are the game's own.
// The world's one wonder is a cannon big enough to climb into. It shoots Minni and her friends to the moon,
// which is a small world of its own, and the moon folk's cannon shoots them back.
const FILM_DEFS = {
  station: ['Station', 0xfff0c8, ['Station', 'Platform', 'Arrival']],
  filmcam: ['Picture camera', 0xffe0a0, ['Camera', 'Lens', 'Handle']],
  screen: ['Picture show', 0xffffff, ['Picture Show', 'Sheet', 'Flicker']],
  crater: ['Crater', 0xdfe8ff, ['Crater', 'Hollow', 'Ring']],
  moonshroom: ['Moon mushrooms', 0xbfeaff, ['Mushrooms', 'Caps', 'Grove']],
  moonhome: ['Moon folk', 0xc8b8ff, ['Domes', 'Village', 'Lamp']]
};
for (const k in FILM_DEFS) { LM_LABEL[k] = FILM_DEFS[k][0]; LM_COLOR[k] = FILM_DEFS[k][1]; NAME_NOUN[k] = FILM_DEFS[k][2]; }
WONDERS.reel = ['The Cannon Aimed at the Moon', 'Somebody built a cannon big enough to climb into and pointed it at the moon. In 1865 a novel did the same, and in 1902 a film. This one has cushions.'];
WONDERS.moon = ['The Cannon Aimed at Home', 'The moon folk built one too, pointed the other way. They have never used it. They wanted to see whether anybody would come first.'];
for (const k of ['reel', 'moon']) { LM_LABEL['w_' + k] = 'Wonder'; LM_COLOR['w_' + k] = 0xffe9a0; }
Object.assign(STORIES, {
  station: ['A small station, and a train that keeps arriving. In 1896 two brothers showed a film of exactly this, not quite a minute long. It is one of the oldest films there is.', 'The train comes in, waits, and goes. Nobody gets off. Minni meets it every time, in case.'],
  filmcam: ['A camera with a handle to turn. One of the very first took the pictures and showed them too: the same box, with a lamp behind it.', 'The handle is still turning. Whatever it is filming, it is filming it slowly.'],
  screen: ['A sheet hung between two poles, and a horse running on it. In 1878 a man set twelve cameras in a row to find out whether a galloping horse ever has all four feet off the ground. It does.', 'Rows of chairs and nobody in them. The horse runs anyway.'],
  crater: ['A ring of rock with soft dust in the middle. Something landed here long before Minni did, and bounced.', 'The dust keeps every paw print. There are only hers.'],
  moonhome: ['Round houses and a lamp on a stalk. The moon folk live here. They have set out a bowl of water, in case anything with four legs ever came by.', 'They hop when Minni barks. They seem to think it is a kind of greeting. It is.'],
  moonshroom: ['Pale mushrooms taller than trees. The man who filmed the moon in 1902 put giant mushrooms on it. He had never been. He was right.', 'They glow a little underneath, like a lamp left on for somebody.']
});

function moreFilm(K) {
  const { part, orb } = K, frame = moreTales.frame, kit = moreTales.kit, TAU = Math.PI * 2, HALF = Math.PI / 2;
  const WOOD = 0x6a4226, CREAM = 0xf0e8d8, DARK = 0x2a2630, BRASS = 0xd8a840, IRON = 0x4a4a52, RED = 0x8a2a22;
  // the same wrapper the story places use: a frame to draw in, pieces that move, a light above
  const make = (color, fn) => (o, B, G, r) => {
    const f = frame(B, G, 0, 0, 0, 0, 1), ticks = [];
    const a = {
      o, r, turn: true,
      mv: fn2 => part(o, (b, g) => fn2(frame(b, g, 0, 0, 0, 0, 1))),
      tick: fn2 => ticks.push(fn2),
      wall: rad => o.cols.push(o.info.x, o.info.z, rad),
      base: (rad, c) => f.dr(c || [0x8a8478, 0xb0aa9c], 0, -2.4, 0, rad, 2.6)
    };
    const h = fn(f, a, r), s = 8 + Math.min(4, h * 0.25), g = orb(o, color, h, s);
    ticks.push(t => g.scale.setScalar(s * (1 + Math.sin(t * 1.2) * 0.13)));
    o.update = t => { for (let i = 0; i < ticks.length; i++) ticks[i](t); };
    if (a.turn) o.group.rotation.y = r() * TAU;
  };
  // A cannon to climb into, drawn facing the way it aims. The barrel is a piece of its own, so that it can kick.
  // It leaves on the place which way it points and where its mouth is, for the shot.
  function cannon(f, a, az, el, moon) {
    const o = a.o, s = Math.sin(el), c = Math.cos(el), LEN = 13, by = 3.4, bz = -2, g = f.at(0, 0, 0, az, 1);
    const brass = moon ? [0x8a9ab8, 0xdfe8ff] : [0x7a5a1e, 0xd8b050], band = moon ? 0x6a78a0 : 0x8a6a22, wood = moon ? [0x7a8098, 0xa8acb8] : WOOD;
    if (moon) {
      g.dr([0x6e7282, 0x9a9eac], 0, -1.2, 0, 5.2, 1.7); for (const sx of [-1, 1]) { g.bx(wood, sx * 2.1, 0.5, 0.4, 0.9, 3.6, 2.6); g.g.bl(0xc8b8ff, sx * 2.1, 4.4, 0.4, 0.34, 0.34, 0.34); }
    } else {
      g.bx(wood, 0, 0.5, -1.4, 3.2, 1.0, 8.4); for (const sx of [-1, 1]) {
        g.bx(wood, sx * 1.75, 1.2, 0.5, 0.5, 3.0, 4.6); g.rg(IRON, sx * 2.5, 2.7, 0.5, 2.7, 2.7, 0.6, 0, HALF); g.bl(IRON, sx * 2.5, 2.7, 0.5, 0.45, 0.45, 0.45);
        for (let i = 0; i < 4; i++) { const q = i * Math.PI / 4, dy = Math.cos(q), dz = Math.sin(q); g.st(wood, sx * 2.5, 2.7 - dy * 2.5, 0.5 - dz * 2.5, 0, dy, dz, 5, 0.13); }
      }
    }
    // steps up to the back of it
    for (let i = 0; i < 3; i++) g.bx(wood, 0, 0, -4.4 - i * 1.15, 2.4, 2.5 - i * 0.8, 1.15);
    o.barrel = a.mv(p => {
      const q = p.at(0, 0, 0, az, 1), on = d => [0, by + s * d, bz + c * d];
      q.st(brass, 0, by, bz, 0, s, c, LEN, 1.45); q.bl(brass[0], 0, by, bz, 1.7, 1.7, 1.7);
      for (const d of [3.6, 8.2]) { const k = on(d); (moon ? q.g : q).st(moon ? 0xc8b8ff : band, k[0], k[1], k[2], 0, s, c, 0.55, 1.6); }
      let k = on(LEN - 1); q.st(brass, k[0], k[1], k[2], 0, s, c, 1.0, 1.8); k = on(LEN); q.st(DARK, k[0], k[1], k[2], 0, s, c, 0.06, 1.3);
      q.g.bl(0xffc860, 0, by + 1.75, bz - 0.5, 0.2, 0.2, 0.2);
    });
    o.aim = { x: c * Math.sin(az), y: s, z: c * Math.cos(az) };
    o.muzzle = { x: (bz + LEN * c) * Math.sin(az), y: by + LEN * s, z: (bz + LEN * c) * Math.cos(az) };
    // cushions, for whoever comes down
    const cu = moon ? [0xc8b8ff, 0x9affe0, 0xffe08a, 0xff9ac0] : [0xc04a3a, 0x3a7ab8, 0xd8a030, 0x5a9a5a];
    for (let i = 0; i < 7; i++) f.bx(cu[i % 4], -9 + Math.sin(i * 2.3) * 1.6, 0.15 + (i % 3) * 0.42, 10 + Math.cos(i * 1.9) * 1.5, 1.9, 0.45, 1.9, 0, i * 0.7);
    a.turn = false; a.wall(3.2);
  }

  return {
    station: make(0xfff0c8, (f, a) => {
      a.base(19); a.wall(4.5);
      f.bx(0xb0aa9c, 0, 0.2, 3, 24, 0.7, 6);
      f.bx(0xd8c8a8, 0, 0.9, 4.6, 9, 4.2, 3.4); f.bx(RED, 0, 5.1, 4.6, 10.4, 0.5, 4.6); f.bx(RED, 0, 4.3, 1.4, 13, 0.25, 3.2);
      for (const sx of [-1, 1]) { f.cy(IRON, sx * 6, 0.9, 0.2, 0.14, 3.4); f.g.bx(0xffe8b0, sx * 2.7, 2.3, 2.88, 1.2, 1.5, 0.06); f.bx(WOOD, sx * 4, 0.9, 1.6, 2.2, 0.5, 0.6); }
      f.bx(0x5a3a2a, 0, 0.9, 2.88, 1.3, 2.4, 0.08); f.bx(CREAM, 0, 5.7, 2.5, 4.2, 0.9, 0.15);
      f.ds(CREAM, 0, 3.9, 2.9, 0.55, 1, 0.55, HALF); f.rg(IRON, 0, 3.9, 2.92, 0.6, 0.6, 0.5); f.bx(DARK, 0, 3.9, 2.96, 0.06, 0.4, 0.03); f.bx(DARK, 0.14, 3.88, 2.96, 0.3, 0.06, 0.03);
      for (const z of [-2.2, -3.6]) f.bx(IRON, 0, 0.32, z, 37, 0.14, 0.14);
      for (let i = -9; i <= 9; i++) f.bx(WOOD, i * 2, 0.2, -2.9, 0.5, 0.12, 2.3);
      const train = a.mv(p => {
        p.st(DARK, -2.6, 2.1, 0, 1, 0, 0, 4.6, 1.0); p.bx(0x3a3a44, -3.8, 0.8, 0, 2.3, 3.3, 2.3); p.bx(DARK, -3.8, 4.1, 0, 2.7, 0.2, 2.6);
        p.ct(DARK, 1.0, 3.0, 0, 0.32, 1.3, 0.48); p.bl(BRASS, -0.7, 3.1, 0, 0.42, 0.42, 0.42); p.bx(RED, 2.15, 0.5, 0, 0.3, 0.6, 2.3); p.g.bl(0xfff2c8, 2.05, 2.1, 0, 0.32, 0.32, 0.32);
        for (const x of [-3.8, -1.7, -0.1, 1.4]) for (const sz of [-1, 1]) p.ds(RED, x, 0.8, sz * 1.06, x < -3 ? 0.62 : 0.78, 1, x < -3 ? 0.62 : 0.78, HALF);
        for (const cx of [-8.7, -15.4]) {
          p.bx(WOOD, cx, 0.9, 0, 6, 2.7, 2.2); p.bx(0x3a3a44, cx, 3.6, 0, 6.3, 0.25, 2.5);
          for (let i = -1.5; i <= 1.5; i++) for (const sz of [-1, 1]) p.g.bx(0xffe8b0, cx + i * 1.4, 2.1, sz * 1.11, 0.9, 0.9, 0.05);
          for (const x of [-2, 2]) for (const sz of [-1, 1]) p.ds(IRON, cx + x, 0.6, sz * 1.06, 0.55, 1, 0.55, HALF);
        }
      });
      const puffs = [0, 1, 2].map(() => a.mv(p => p.bl(0xf4f4f0, 0, 0, 0, 0.7, 0.55, 0.7)));
      a.tick(t => {
        // it comes in slowing, waits at the platform, and leaves gathering speed, over and over
        const u = t % 46; let x, on = true;
        if (u < 13) { const k = 1 - u / 13; x = 7 - k * k * 62; } else if (u < 24) x = 7; else if (u < 37) { const k = (u - 24) / 13; x = 7 + k * k * 62; } else { x = 70; on = false; }
        const far = Math.min(1, Math.max(0.02, (50 - Math.abs(x - 7)) / 22));
        train.visible = on; train.position.set(x, 0.38, -2.9); train.scale.setScalar(far);
        puffs.forEach((g, i) => { const v = ((t * 0.5 + i / 3) % 1); g.visible = on; g.position.set(x + 1.0 * far - v * (u < 24 && u > 13 ? 0.4 : 3), 0.38 + (4.6 + v * 4.5) * far, -2.9); g.scale.setScalar((0.5 + v * 1.4) * far); });
      });
      return 9;
    }),
    filmcam: make(0xffe0a0, (f, a) => {
      a.base(7); a.wall(2.2);
      for (let i = 0; i < 3; i++) { const an = i * TAU / 3, sx = Math.sin(an), cz = Math.cos(an); f.st(WOOD, 0, 6.2, 0, sx * 0.55, -1, cz * 0.55, 7.2, 0.2); f.bl(BRASS, sx * 3.3, 0.3, cz * 3.3, 0.3, 0.2, 0.3); }
      f.cy(BRASS, 0, 5.8, 0, 0.9, 0.5);
      f.bx([0x5a3820, 0x7a5230], 0, 6.3, 0, 3.2, 3.8, 4.8); for (const sx of [-1, 1]) for (const sz of [-1, 1]) f.bx(BRASS, sx * 1.56, 6.3, sz * 2.36, 0.14, 3.8, 0.14);
      f.st(BRASS, 0, 8.2, 2.4, 0, 0, 1, 1.5, 0.85); f.st(DARK, 0, 8.2, 3.9, 0, 0, 1, 0.3, 0.95); f.g.ds(0x9ad8ff, 0, 8.2, 4.22, 0.7, 1, 0.7, HALF);
      f.bx(DARK, 0.9, 10.1, -1.2, 0.5, 0.7, 1.6); f.bx(BRASS, 0, 6.6, 2.42, 1.6, 0.5, 0.05);
      const reels = [1.3, -1.3].map(z => { const g = a.mv(p => { p.ds(DARK, 0, 0, 0, 1.3, 1, 1.3, 0, 0, HALF); p.ds(0x8a8a92, 0.12, 0, 0, 1.0, 1, 1.0, 0, 0, HALF); for (let i = 0; i < 3; i++) p.bl(DARK, 0.2, Math.sin(i * 2.094) * 0.6, Math.cos(i * 2.094) * 0.6, 0.06, 0.24, 0.24); }); g.position.set(-0.6, 11.5, z); return g; });
      f.bx(WOOD, -0.6, 10.1, 0, 0.3, 1.5, 0.4);
      const crank = a.mv(p => { p.st(BRASS, 0, 0, 0, 1, 0, 0, 0.7, 0.09); p.st(BRASS, 0.7, 0, 0, 0, 1, 0, 0.9, 0.07); p.st(WOOD, 0.7, 0.9, 0, 1, 0, 0, 0.6, 0.13); }); crank.position.set(1.6, 8.0, 0.4);
      a.tick(t => { reels[0].rotation.x = t * 1.3; reels[1].rotation.x = t * 1.3 + 1; crank.rotation.x = t * 2.6; });
      return 12;
    }),
    screen: make(0xffffff, (f, a) => {
      a.base(15);
      for (const sx of [-1, 1]) { f.cy(WOOD, sx * 6.2, 0.2, -4, 0.22, 8.8); f.st(WOOD, sx * 6.2, 6, -4, sx * 0.5, -1, -0.5, 6.8, 0.08); }
      f.bx(CREAM, 0, 2.7, -4, 12, 5.8, 0.12); f.bx(WOOD, 0, 8.5, -4, 12.8, 0.2, 0.2);
      const lit = a.mv(p => p.g.bx(0xfffbe8, 0, 0, 0, 11.4, 5.2, 0.03)); lit.position.set(0, 3.0, -3.92);
      // the horse: the same four legs in two poses, shown turn about
      const horse = k => a.mv(p => {
        p.bx(DARK, 0, 1.5, 0, 3.0, 1.0, 0.04); p.bx(DARK, 1.6, 2.1, 0, 0.6, 1.2, 0.04, 0, 0, -0.5); p.bx(DARK, 2.15, 2.9, 0, 1.0, 0.5, 0.04); p.st(DARK, -1.5, 2.3, 0, -1, k ? 0.2 : -0.5, 0, 1.1, 0.09);
        const legs = k ? [[-1.2, -0.9], [-0.8, 0.5], [0.9, -0.5], [1.3, 0.9]] : [[-1.2, 0.3], [-0.9, -0.2], [1.0, 0.25], [1.2, -0.3]];
        for (const q of legs) p.st(DARK, q[0], 1.6, 0, q[1], -1, 0, 1.65, 0.1); p.bx(DARK, 0, -0.1, 0, 9, 0.08, 0.04);
      });
      const h0 = horse(0), h1 = horse(1); for (const g of [h0, h1]) g.position.set(-0.5, 3.6, -3.86);
      for (let rw = 0; rw < 3; rw++) for (let i = 0; i < 5; i++) { const x = -4 + i * 2, z = 1 + rw * 2.6; f.bx(WOOD, x, 0.2, z, 0.9, 0.5, 0.9); f.bx(WOOD, x, 0.7, z + 0.4, 0.9, 0.8, 0.12); }
      f.bx(WOOD, 0, 0.2, 10.5, 1.8, 1.1, 1.3); f.bx(DARK, 0, 1.3, 10.5, 0.8, 0.9, 1.3); f.st(BRASS, 0, 1.75, 9.85, 0, 0, -1, 0.5, 0.2); f.g.bl(0xfffbe8, 0, 1.75, 9.3, 0.16, 0.16, 0.1);
      const pr = [0.6, -0.6].map(z => { const g = a.mv(p => { p.ds(DARK, 0, 0, 0, 0.55, 1, 0.55, 0, 0, HALF); p.bl(0x8a8a92, 0.06, 0.3, 0, 0.04, 0.12, 0.12); }); g.position.set(0.46, 2.7, 10.5 + z); return g; });
      a.tick(t => { const k = Math.floor(t * 7) % 2; h0.visible = !k; h1.visible = !!k; h0.position.y = 3.6 + (k ? 0 : 0.12); lit.visible = Math.sin(t * 31) + Math.sin(t * 47.3) > -1.75; pr[0].rotation.x = t * 3; pr[1].rotation.x = t * 3; });
      return 10;
    }),
    w_reel: make(0xffe9a0, (f, a) => {
      a.base(11);
      cannon(f, a, 0.9, 0.6, false);   // the moon hangs at 0.9 round and 0.6 up in this world's sky
      for (const q of [[6.5, -3, 0.7], [7.8, -1.6, 0.55], [6.2, -5.4, 0.6]]) f.cy([0x7a5230, 0x9a6a40], q[0], 0.2, q[1], q[2], 1.2);
      // now and then a spark goes up from it towards the moon, and can be seen from far off
      const o = a.o, spark = orb(o, 0xfff0b0, 0, 6);
      a.tick(t => { const u = t % 44, d = u * 40 + u * u * 30; spark.visible = u < 6; if (u < 6) { spark.position.set(o.muzzle.x + o.aim.x * d, o.muzzle.y + o.aim.y * d, o.muzzle.z + o.aim.z * d); spark.scale.setScalar(5 + d * 0.02); } });
      return 15;
    }),
    w_moon: make(0xffe9a0, (f, a) => {
      cannon(f, a, 1.2, 0.62, true);   // home hangs at 1.2 round and 0.62 up in the moon's sky
      for (let i = 0; i < 6; i++) { const an = i * 1.05 + 0.4, d = 6.5 + (i % 3); f.g.ic(0xbfeaff, Math.sin(an) * d, 0.3, Math.cos(an) * d, 0.3, 0.5 + (i % 2) * 0.4, 0.3); }
      return 15;
    }),
    // where the moon folk live: they turn to look at Minni, and hop when she barks
    moonhome: make(0xc8b8ff, (f, a) => {
      a.turn = false; a.wall(3.6);
      const D = [[0, 0, 4.2], [8, 3, 2.8], [-7, 4.5, 2.4], [3.5, -8, 2.2], [-5.5, -6.5, 1.9]];
      for (const d of D) {
        const R = d[2];
        f.cp([0xa8b0c8, 0xe8ecf8], d[0], 0, d[1], R, R * 0.85, R); f.g.ds(0xffe08a, d[0], R * 0.26, d[1] + R * 0.97, R * 0.2, 1, R * 0.26, HALF);
        f.g.bl(0x9affe0, d[0] + R * 0.72, R * 0.42, d[1] + R * 0.5, 0.26, 0.26, 0.26); f.g.bl(0x9affe0, d[0] - R * 0.72, R * 0.42, d[1] + R * 0.5, 0.26, 0.26, 0.26);
      }
      f.st(IRON, 0, 3.4, 0, 0, 1, 0, 3.4, 0.06); f.g.bl(0xff9ac0, 0, 7, 0, 0.3, 0.3, 0.3);
      // a washing line of very small things, and a bowl
      f.st(IRON, 11, 0, -3, 0, 1, 0, 2.2, 0.06); f.st(IRON, 11, 0, -8, 0, 1, 0, 2.2, 0.06); f.st(IRON, 11, 2.1, -8, 0, 0, 1, 5, 0.02);
      for (let i = 0; i < 5; i++) f.bx([0xff9ac0, 0x9affe0, 0xffe08a][i % 3], 11, 1.6, -7.4 + i * 0.95, 0.06, 0.5, 0.4);
      f.dr([0x8a9ab8, 0x9ad8ff], 3.2, 0, 5.6, 0.6, 0.25);
      const o = a.o, folk = [[2, 7.5], [-3.5, 8], [6, 7], [-1, 10.5], [9, -1.5]].map((q, i) => {
        const g = a.mv(p => {
          p.bl([0xb8a8e8, 0xe8e0ff], 0, 0.75, 0, 0.5, 0.55, 0.45); p.bl(0xd8ccf8, 0, 1.55, 0, 0.52, 0.46, 0.46); p.g.bl(0xffe08a, 0, 1.6, 0.42, 0.15, 0.15, 0.08);
          p.st(DARK, 0, 1.95, 0, 0, 1, 0, 0.5, 0.02); p.g.bl(0xff9ac0, 0, 2.5, 0, 0.08, 0.08, 0.08);
          for (const sx of [-1, 1]) { p.bl(0xb8a8e8, sx * 0.22, 0.12, 0.05, 0.16, 0.12, 0.22); p.st(0xb8a8e8, sx * 0.48, 0.95, 0, sx * 0.5, -0.8, 0.2, 0.5, 0.06); }
        });
        g.position.set(q[0], 0, q[1]); g.scale.setScalar(0.85 + (i % 3) * 0.12); return { g, x: q[0], z: q[1], a: Math.PI * (i % 2), hop: -9, ph: i * 1.7 };
      });
      let barks = K.W.barked || 0, last = 0;
      a.tick(t => {
        const P = K.W.P, dt = Math.min(0.1, Math.max(0, t - last)); last = t; if (!P) return;
        const b = K.W.barked || 0, heard = b !== barks; barks = b;
        for (const m of folk) {
          const dx = P.x - (o.info.x + m.x), dz = P.z - (o.info.z + m.z), d = Math.hypot(dx, dz);
          if (heard && d < 45) m.hop = t + m.ph * 0.08;
          const want = d < 34 ? Math.atan2(dx, dz) : m.a + Math.sin(t * 0.2 + m.ph) * dt * 0.6;
          let da = want - m.a; da = Math.atan2(Math.sin(da), Math.cos(da)); m.a += da * Math.min(1, dt * 3);
          const u = t - m.hop, up = u > 0 && u < 3.2 ? Math.abs(Math.sin(u * 4.2)) * 1.5 * Math.exp(-u * 0.9) : 0;
          m.g.rotation.y = m.a; m.g.position.y = up + Math.abs(Math.sin(t * 1.3 + m.ph)) * 0.05;
        }
      });
      return 8;
    }),
    crater: make(0xdfe8ff, (f, a, r) => {
      a.base(12, [0x7a7e8c, 0xa8acb8]);
      for (let i = 0; i < 16; i++) { const an = i * TAU / 16 + r() * 0.2, d = 9.5 + r() * 1.2, s = 1.6 + r() * 1.6; f.ic([0x8a8e9c, 0xc8ccd8], Math.sin(an) * d, 0.1, Math.cos(an) * d, s, 1.0 + r() * 1.8, s, r(), r(), r()); }
      f.ds(0xd8dce8, 0, 0.26, 0, 8.8, 1, 8.8); f.ds(0xc4c8d6, 1.5, 0.3, -1, 3.2, 1, 3.2); f.ds(0xb4b8c8, -2.6, 0.3, 2.2, 1.6, 1, 1.6);
      f.g.ic(0xdfe8ff, 0.6, 0.7, 0.2, 0.7, 0.6, 0.7, 0.4, 0.2, 0.1); for (let i = 0; i < 5; i++) f.g.ic(0xbfeaff, Math.sin(i * 2.2) * (2 + i * 0.8), 0.4, Math.cos(i * 2.2) * (2 + i * 0.8), 0.2, 0.2, 0.2);
      return 5;
    }),
    moonshroom: make(0xbfeaff, (f, a, r) => {
      a.wall(1.6);
      for (let i = 0; i < 6; i++) {
        const an = i * 1.1 + r(), d = i ? 3.5 + r() * 6 : 0, h = i ? 4 + r() * 6 : 12, R = h * (0.42 + r() * 0.12), x = Math.sin(an) * d, z = Math.cos(an) * d;
        f.cy([0xd8d4c8, 0xf4f0e8], x, -1, z, h * 0.07 + 0.2, h + 1); f.cp([0xc8cce4, 0xf0f2ff], x, h, z, R, R * 0.55, R); f.g.ds(0xbfeaff, x, h - 0.02, z, R * 0.86, 1, R * 0.86, Math.PI);
        for (let j = 0; j < 5; j++) { const b = j * 1.26 + i; f.bl(0xa8acd0, x + Math.sin(b) * R * 0.55, h + R * 0.4, z + Math.cos(b) * R * 0.55, R * 0.12, R * 0.07, R * 0.12); }
      }
      return 13;
    })
  };
}
