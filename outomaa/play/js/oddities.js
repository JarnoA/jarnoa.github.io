'use strict';
// Things that do not belong where they stand. A world never holds the same oddity twice, so a column of
// light can always be leading to something Minni has not seen there before.
// key: [label, colour of its light, words for its name, its story]
const ODD_DEFS = {
  o_door: ['Lone door', 0xffe0a0, ['Door', 'Doorway', 'Threshold'], 'A door with no house around it. It is open a little, and the light inside is not from here.'],
  o_bath: ['Bathtub', 0x9adfff, ['Bath', 'Tub', 'Soak'], 'A bathtub on four feet, far from any tap. The water is warm, and it glows.'],
  o_piano: ['Piano', 0xffd0f0, ['Piano', 'Keys', 'Tune'], 'A grand piano with the lid up. When the wind is right it plays one note at a time.'],
  o_cup: ['Giant teacup', 0xffc8a0, ['Cup', 'Tea', 'Saucer'], 'A teacup the size of a pond. Somebody very large will be back for it.'],
  o_bed: ['Bed', 0xffb0c8, ['Bed', 'Quilt', 'Nap'], 'A brass bed, made up neatly, in the middle of nowhere. Minni is allowed on this one.'],
  o_stairs: ['Stairs to nowhere', 0xe0e8ff, ['Stair', 'Steps', 'Landing'], 'A staircase with no building. The top step is a fine place to look from.'],
  o_lamp: ['Street lamp', 0xfff0b0, ['Lamp', 'Bench', 'Corner'], 'A street lamp and a bench, waiting for a street. The lamp comes on by itself.'],
  o_boots: ['Giant boots', 0xd8b890, ['Boots', 'Laces', 'Strides'], 'A pair of boots, each taller than a house. Whoever stepped out of them went on barefoot.'],
  o_clock: ['Tall clock', 0xffe6a0, ['Clock', 'Hour', 'Pendulum'], 'A tall clock, still ticking. It shows a time that is not the time of this world.'],
  o_table: ['Table laid for tea', 0xffd8b0, ['Table', 'Tea', 'Party'], 'A long table laid for tea. The pot is hot, and all the guests have just stepped away.'],
  o_books: ['Open-air library', 0xc8e0ff, ['Library', 'Shelves', 'Pages'], 'Shelves of books out in the weather, and not one of them is wet.'],
  o_globe: ['Snow globe', 0xdff6ff, ['Globe', 'Snowfall', 'Glass'], 'A glass globe with a small house inside. It is snowing in there, and only in there.'],
  o_brolly: ['Great umbrella', 0xff9a80, ['Umbrella', 'Shelter', 'Shade'], 'An umbrella planted like a tree. Under it the ground is always dry.'],
  o_mirror: ['Standing mirror', 0xc8a0ff, ['Mirror', 'Glass', 'Other Side'], 'A tall mirror. The sky in it is not the sky above it.'],
  o_scope: ['Telescope', 0xa0c8ff, ['Telescope', 'Lens', 'Stargazer'], 'A brass telescope on three legs, pointed at one place in the sky and left there.'],
  o_swing: ['Swing', 0xb8ff9a, ['Swing', 'Ropes', 'Sway'], 'A swing on a very tall frame. It is still moving, as if somebody has only just got off.']
};
if (typeof LM_LABEL !== 'undefined') for (const k in ODD_DEFS) { LM_LABEL[k] = ODD_DEFS[k][0]; LM_COLOR[k] = ODD_DEFS[k][1]; NAME_NOUN[k] = ODD_DEFS[k][2]; }
if (typeof STORIES !== 'undefined') for (const k in ODD_DEFS) STORIES[k] = [ODD_DEFS[k][3]];

function moreOddities(K) {
  const { T, M, seg, C, part, orb } = K;
  const stick = (b, x, y, z, dx, dy, dz, len, rad, c, c2, t) => { const l = Math.hypot(dx, dy, dz) || 1; seg(b, t || T.cyl, x, y, z, dx / l, dy / l, dz / l, len, rad, c, c2); };
  const col = (o, x, z, r) => o.cols.push(o.info.x + x, o.info.z + z, r);
  const drum = (B, x, y, z, r, h, c, c2) => { B.add(T.cyl, M(x, y, z, r, h, r), c, c2 || c); B.add(T.disc, M(x, y + h, z, r, 1, r), c2 || c); };
  const WOOD = C(0x7a5236), WOOD2 = C(0xa87a52), BRASS = C(0xd8a84a), BRASS2 = C(0xffe08a), WHITE = C(0xf4f0e8), DARK = C(0x2a2630);
  const glowOf = (o, color, y, size) => { const g = orb(o, color, y, size); const up = o.update; o.update = t => { if (up) up(t); g.scale.setScalar(size * (1 + Math.sin(t * 1.2) * 0.14)); }; return g; };

  return {
    o_door(o, B, G, r) {
      const c = C([0x3a7a5a, 0xc8443a, 0x3a5a9a, 0xd8a030][Math.floor(r() * 4)]);
      B.add(T.box, M(-1.75, 0, 0, 0.5, 7, 0.7), WHITE); B.add(T.box, M(1.75, 0, 0, 0.5, 7, 0.7), WHITE); B.add(T.box, M(0, 6.8, 0, 4.4, 0.6, 0.8), WHITE);
      B.add(T.box, M(0, -0.3, 0.9, 4.6, 0.5, 2.4), C(0x8a8e96)); B.add(T.box, M(0, -0.3, 2.4, 3.6, 0.28, 1.2), C(0xa0a4ac));
      const door = part(o, b => { b.add(T.box, M(1.5, 0.2, 0, 3, 6.6, 0.22), c); for (const y of [1, 3.9]) b.add(T.box, M(1.5, y, 0.1, 2.1, 2.2, 0.1), C(0xffffff)); b.add(T.ico, M(2.6, 3.3, 0.24, 0.16, 0.16, 0.16), BRASS2); });
      door.position.set(-1.5, 0, 0); door.rotation.y = -0.5;
      G.add(T.box, M(0, 0.2, -0.06, 3, 6.6, 0.05), C(0xfff3c8));
      glowOf(o, 0xffe9a0, 3.5, 9);
      o.update = (up => t => { up(t); door.rotation.y = -0.5 + Math.sin(t * 0.5) * 0.12; })(o.update);
      o.group.rotation.y = r() * TAU;
    },
    o_bath(o, B, G, r) {
      B.add(T.ball, M(0, 2.3, 0, 2.4, 1.9, 4.2), WHITE, C(0xffffff));
      G.add(T.disc, M(0, 3.25, 0, 1.9, 1, 3.6), C(0x7ad8f0));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(T.ball, M(sx * 1.5, 0.45, sz * 2.7, 0.4, 0.55, 0.5), BRASS, BRASS2);
      stick(B, 0, 3.4, -3.9, 0, 1, 0.1, 1.6, 0.1, BRASS, BRASS2); stick(B, 0, 4.9, -3.75, 0, -0.3, 1, 1, 0.1, BRASS2);
      const bub = part(o, (b, g) => { for (let i = 0; i < 9; i++) g.add(T.ico, M((r() - 0.5) * 2.6, 3.5 + r() * 2.6, (r() - 0.5) * 5, 0.14 + r() * 0.16, 0.14 + r() * 0.16, 0.14 + r() * 0.16), C(0xdff6ff)); });
      const g = orb(o, 0x9adfff, 3.6, 9);
      o.update = t => { bub.position.y = Math.sin(t * 0.8) * 0.3; bub.rotation.y = Math.sin(t * 0.3) * 0.2; g.scale.setScalar(9 + Math.sin(t * 1.4) * 1.2); };
      o.group.rotation.y = r() * TAU; col(o, 0, 0, 2.2);
    },
    o_piano(o, B, G, r) {
      B.add(T.box, M(0, 2.4, 0, 5, 1, 3.4), DARK, C(0x4a4654)); B.add(T.box, M(-1.2, 2.4, -3, 2.6, 1, 3), DARK, C(0x4a4654));
      B.add(T.box, M(-0.2, 3.5, -1.4, 4.6, 0.12, 5.6, 0, 0, 0.5), DARK); stick(B, 1.6, 3.4, -1, 0.3, 1, 0, 2.3, 0.06, BRASS);
      for (const p of [[-2.2, 1.4], [2.2, 1.4], [-1.2, -4]]) B.add(T.cylT, M(p[0], 0, p[1], 0.26, 2.4, 0.26), DARK);
      G.add(T.box, M(0, 2.9, 1.95, 4.6, 0.14, 0.7), C(0xfff8e8));
      for (let i = 0; i < 9; i++) B.add(T.box, M(-2 + i * 0.5, 3.02, 1.8, 0.16, 0.08, 0.42), DARK);
      B.add(T.box, M(0, 0, 3.4, 2.2, 1.3, 0.9), WOOD, WOOD2);
      glowOf(o, 0xffd0f0, 4, 8); o.hum = 1;
      o.group.rotation.y = r() * TAU; col(o, 0, -0.6, 2.6);
    },
    o_cup(o, B, G, r) {
      const cl = C([0xf4f0e8, 0xffd8e0, 0xd8f0ff][Math.floor(r() * 3)]), rim = C(0xd8a84a);
      drum(B, 0, 0, 0, 7.5, 0.5, cl, C(0xffffff));
      B.add(T.cylT, M(0, 5.2, 0, 4.4, -4.7, 4.4), cl, C(0xffffff));   // wider at the top
      G.add(T.disc, M(0, 4.75, 0, 4.1, 1, 4.1), C(0xc87a3a));
      B.add(T.ring, M(0, 5.2, 0, 4.4, 4.4, 1.2, Math.PI / 2, 0, 0), rim);
      B.add(T.ring, M(5.4, 3, 0, 1.6, 1.9, 2.4), cl);
      stick(B, -5.2, 0.7, 2.6, 1, 0.12, 0.4, 5.5, 0.22, C(0xc8ccd4), C(0xf0f4f8)); B.add(T.ball, M(-5.8, 0.85, 2.3, 1, 0.3, 0.7, 0, 0.4, 0), C(0xf0f4f8));
      const st = part(o, (b, g) => { for (let i = 0; i < 6; i++) g.add(T.ball, M(Math.sin(i * 1.9) * 1.4, 6 + i * 1.1, Math.cos(i * 2.3) * 1.4, 0.7 - i * 0.07, 0.5, 0.7 - i * 0.07), C(0xfff6ea)); });
      const g = orb(o, 0xffc8a0, 6, 11);
      o.update = t => { st.rotation.y = t * 0.3; st.position.y = Math.sin(t * 0.7) * 0.4; g.scale.setScalar(11 + Math.sin(t * 1.1) * 1.5); };
      col(o, 0, 0, 3.4);
    },
    o_bed(o, B, G, r) {
      const quilt = [C(0xc8443a), C(0x3a7ab8), C(0xd8a030), C(0x5a9a5a)];
      B.add(T.box, M(0, 0.9, 0, 4.4, 0.7, 7), WHITE);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) B.add(T.box, M(-1.47 + j * 1.47, 1.6, -2.6 + i * 1.5, 1.47, 0.12, 1.5), quilt[(i + j + Math.floor(r() * 2)) % 4]);
      B.add(T.box, M(0, 1.6, 2.7, 3, 0.5, 1.3), C(0xffffff));
      for (const sx of [-1, 1]) { B.add(T.cyl, M(sx * 2.2, 0, 3.5, 0.12, 4.4, 0.12), BRASS, BRASS2); B.add(T.cyl, M(sx * 2.2, 0, -3.5, 0.12, 2.6, 0.12), BRASS, BRASS2); G.add(T.ico, M(sx * 2.2, 4.55, 3.5, 0.24, 0.24, 0.24), BRASS2); G.add(T.ico, M(sx * 2.2, 2.75, -3.5, 0.2, 0.2, 0.2), BRASS2); }
      for (let i = 0; i < 5; i++) B.add(T.cyl, M(-1.6 + i * 0.8, 1.7, 3.5, 0.06, 2.3, 0.06), BRASS);
      B.add(T.box, M(0, 4, 3.5, 4.5, 0.16, 0.16), BRASS2); B.add(T.box, M(0, 2.3, -3.5, 4.5, 0.16, 0.16), BRASS2);
      glowOf(o, 0xffb0c8, 2.6, 8);
      o.group.rotation.y = r() * TAU;
    },
    o_stairs(o, B, G, r) {
      const st = C(0xb8bcc6), st2 = C(0xe0e4ec), N = 24;
      for (let i = 0; i < N; i++) B.add(T.box, M(0, -1.5, -11.5 + i, 4.4, 1.5 + (i + 1) * 0.55, 1), i % 2 ? st2 : st);
      B.add(T.box, M(0, -1.5, 14.5, 4.4, 1.5 + N * 0.55, 5), st, st2);
      for (const sx of [-1, 1]) { for (let i = 2; i < N; i += 4) B.add(T.cyl, M(sx * 2.05, (i + 1) * 0.55, -11.5 + i, 0.07, 1.5, 0.07), BRASS); for (let k = 0; k < 3; k++) B.add(T.cyl, M(sx * 2.05, N * 0.55, 12.6 + k * 1.8, 0.07, 1.5, 0.07), BRASS); }
      B.add(T.box, M(0, N * 0.55 + 1.4, 16.9, 4.3, 0.14, 0.14), BRASS2);
      G.add(T.ico, M(0, N * 0.55 + 1.2, 14.5, 0.4, 0.5, 0.4), C(0xe0e8ff));
      glowOf(o, 0xe0e8ff, N * 0.55 + 1.6, 9);
      o.group.rotation.y = r() * TAU;
    },
    o_lamp(o, B, G, r) {
      B.add(T.cylT, M(0, 0, 0, 0.5, 1.2, 0.5), DARK); B.add(T.cyl, M(0, 1.2, 0, 0.16, 7, 0.16), DARK, C(0x4a4654));
      stick(B, 0, 8, 0, 1, 0.25, 0, 1.6, 0.09, DARK); G.add(T.oct, M(1.6, 7.7, 0, 0.5, 0.8, 0.5), C(0xfff0b0)); B.add(T.cone, M(1.6, 8.35, 0, 0.7, 0.5, 0.7), DARK);
      B.add(T.box, M(-0.4, 1.0, 3, 4.4, 0.22, 1.3), WOOD, WOOD2); B.add(T.box, M(-0.4, 1.4, 3.6, 4.4, 1.3, 0.2), WOOD, WOOD2);
      for (const sx of [-1, 1]) B.add(T.box, M(-0.4 + sx * 1.9, 0, 3, 0.2, 1.05, 1.2), DARK);
      B.add(T.box, M(0.9, 1.22, 2.9, 0.9, 0.5, 0.6), C(0xc8443a));
      const g = orb(o, 0xfff0b0, 7.6, 10, 1.6, 0);
      o.update = t => g.scale.setScalar(10 + Math.sin(t * 9) * 0.25 + Math.sin(t * 1.3) * 0.8);
      o.group.rotation.y = r() * TAU; col(o, 0, 0, 0.6);
    },
    o_boots(o, B, G, r) {
      const lea = C(0x6a4226), lea2 = C(0x9a6a42), sole = C(0x2a2018);
      for (const s of [-1, 1]) {
        const x = s * 4, lean = s * 0.06;
        B.add(T.box, M(x, 0, 1.6, 5, 1, 11), sole); B.add(T.ball, M(x, 2.6, 4.2, 2.5, 2.2, 3.4), lea, lea2); B.add(T.box, M(x, 1, 0, 4.6, 3.4, 6), lea, lea2);
        B.add(T.cylT, M(x, 3.6, -1.6, 2.7, 11, 2.7, 0, 0, lean), lea, lea2); B.add(T.ring, M(x, 14.5, -1.6, 1.7, 1.7, 1.6, Math.PI / 2, 0, 0), lea2);
        for (let i = 0; i < 5; i++) G.add(T.box, M(x, 5 + i * 1.7, 0.05 + i * 0.02, 1.6, 0.22, 0.2), C(0xf0e0c0));
        col(o, x, 0.5, 3.2);
      }
      glowOf(o, 0xffd8a0, 7, 10);
      o.group.rotation.y = r() * TAU;
    },
    o_clock(o, B, G, r) {
      B.add(T.box, M(0, 0, 0, 3.2, 1.4, 2.2), WOOD, WOOD2); B.add(T.box, M(0, 1.4, 0, 2.4, 7, 1.7), WOOD, WOOD2); B.add(T.box, M(0, 8.4, 0, 3.2, 3.4, 2.1), WOOD, WOOD2);
      B.add(T.box, M(0, 11.8, 0, 3.6, 0.4, 2.4), WOOD2); B.add(T.cone, M(0, 12.2, 0, 1, 1.4, 0.6), WOOD2);
      G.add(T.disc, M(0, 10.1, 1.07, 1.25, 1, 1.25, Math.PI / 2, 0, 0), C(0xfff6dc));
      B.add(T.box, M(0, 10.1, 1.1, 0.1, 1, 0.05), DARK); B.add(T.box, M(0, 10.05, 1.1, 0.75, 0.1, 0.05, 0, 0, 0.5), DARK);
      G.add(T.box, M(0, 2, 0.87, 1.5, 5.8, 0.04), C(0x3a2a20));
      const pend = part(o, (b, g) => { b.add(T.cyl, M(0, -4.6, 0, 0.05, 4.6, 0.05), BRASS); g.add(T.disc, M(0, -4.8, 0, 0.55, 1, 0.55, Math.PI / 2, 0, 0), BRASS2); });
      pend.position.set(0, 7.6, 0.95);
      const g = orb(o, 0xffe6a0, 10, 8);
      o.update = t => { pend.rotation.z = Math.sin(t * 2.4) * 0.3; g.scale.setScalar(8 + Math.sin(t * 1.2) * 1); };
      o.group.rotation.y = r() * TAU;
    },
    o_table(o, B, G, r) {
      B.add(T.box, M(0, 2.1, 0, 4, 0.3, 13), WOOD2); B.add(T.box, M(0, 2.35, 0, 4.3, 0.06, 13.4), WHITE);
      for (const sx of [-1, 1]) for (const z of [-5.8, 0, 5.8]) B.add(T.box, M(sx * 1.7, 0, z, 0.3, 2.1, 0.3), WOOD);
      for (let i = 0; i < 5; i++) for (const sx of [-1, 1]) {
        const z = -5 + i * 2.5, cc = C([0xc8443a, 0x3a7ab8, 0xd8a030, 0x5a9a5a, 0x8a5ab8][(i + (sx > 0 ? 2 : 0)) % 5]);
        B.add(T.box, M(sx * 3.1, 0, z, 1.3, 1.3, 1.3), cc); B.add(T.box, M(sx * 3.7, 1.3, z, 0.18, 1.9, 1.3), cc);
        B.add(T.cyl, M(sx * 1.3, 2.42, z, 0.26, 0.3, 0.26), WHITE); G.add(T.disc, M(sx * 1.3, 2.68, z, 0.2, 1, 0.2), C(0xc87a3a));
      }
      B.add(T.ball, M(0, 3.05, 0, 0.7, 0.62, 0.7), C(0x3a7ab8), C(0x7ab0e0)); stick(B, 0.55, 3.05, 0, 1, 0.5, 0, 0.8, 0.1, C(0x3a7ab8)); B.add(T.ring, M(-0.8, 3.05, 0, 0.36, 0.4, 0.6), C(0x3a7ab8));
      for (const z of [-3.6, 3.6]) { B.add(T.cyl, M(0, 2.42, z, 0.9, 0.12, 0.9), WHITE); G.add(T.cone, M(0, 2.54, z, 0.7, 0.9, 0.7), C(z > 0 ? 0xffb0c8 : 0xfff0a0)); }
      const st = part(o, (b, g) => { for (let i = 0; i < 4; i++) g.add(T.ball, M(1.5 + Math.sin(i * 2) * 0.2, 3.9 + i * 0.6, 0, 0.3 - i * 0.04, 0.24, 0.3 - i * 0.04), C(0xfff6ea)); });
      const g = orb(o, 0xffd8b0, 3.6, 9);
      o.update = t => { st.position.y = Math.sin(t * 1.1) * 0.2; g.scale.setScalar(9 + Math.sin(t * 1.2) * 1); };
      o.group.rotation.y = r() * TAU;
    },
    o_books(o, B, G, r) {
      const cs = [0xc8443a, 0x3a7ab8, 0xd8a030, 0x5a9a5a, 0x8a5ab8, 0xf4f0e8, 0x2a2630];
      for (let k = 0; k < 3; k++) {
        const a = (k - 1) * 0.85, x = Math.sin(a) * 6.5, z = Math.cos(a) * 6.5 - 5.5, sh = part(o, (b, g) => {
          b.add(T.box, M(0, 0, 0, 5, 8.4, 1.1), WOOD, WOOD2);
          for (let row = 0; row < 5; row++) { let bx = -2.2; while (bx < 2.1) { const w = 0.2 + r() * 0.3, hh = 1 + r() * 0.4; (r() < 0.08 ? g : b).add(T.box, M(bx + w / 2, 0.5 + row * 1.55, 0.35, w, hh, 0.5, 0, 0, r() < 0.12 ? 0.2 : 0), C(cs[Math.floor(r() * cs.length)])); bx += w + 0.03; } }
        });
        sh.position.set(x, 0, z); sh.rotation.y = a; col(o, x, z, 2.4);
      }
      stick(B, 1.2, 0, 2.4, 0, 1, -0.28, 7.6, 0.07, WOOD2); stick(B, 2.2, 0, 2.4, 0, 1, -0.28, 7.6, 0.07, WOOD2); for (let i = 1; i < 8; i++) B.add(T.box, M(1.7, i * 0.9, 2.4 - i * 0.25, 1, 0.08, 0.1), WOOD2);
      B.add(T.box, M(-2.6, 0, 3, 1.6, 0.25, 1.1, 0, 0.5, 0), C(0xc8443a)); B.add(T.box, M(-2.55, 0.25, 3, 1.4, 0.22, 1, 0, 0.2, 0), C(0x3a7ab8)); G.add(T.box, M(-2.5, 0.48, 3, 1.5, 0.05, 1, 0, 0.8, 0), C(0xfff6dc));
      glowOf(o, 0xc8e0ff, 4.5, 11);
      o.group.rotation.y = r() * TAU;
    },
    o_globe(o, B, G, r) {
      drum(B, 0, 0, 0, 5.2, 1.6, WOOD, WOOD2); B.add(T.disc, M(0, 1.62, 0, 4.6, 1, 4.6), C(0xffffff));
      B.add(T.box, M(-0.6, 1.6, 0, 2.2, 1.6, 1.8), C(0xc8443a)); B.add(T.oct, M(-0.6, 3.6, 0, 1.7, 0.9, 1.5), C(0xffffff)); G.add(T.box, M(-0.6, 2.1, 0.92, 0.5, 0.6, 0.05), C(0xffe08a));
      B.add(T.cyl, M(2, 1.6, 0.8, 0.14, 0.8, 0.14), WOOD); B.add(T.cone, M(2, 2.3, 0.8, 0.9, 2.4, 0.9), C(0x3a7a5a), C(0xdff6ff));
      const snow = part(o, (b, g) => { for (let i = 0; i < 36; i++) { const a = r() * TAU, d = r() * 3.8; g.add(T.ico, M(Math.cos(a) * d, r() * 5, Math.sin(a) * d, 0.07, 0.07, 0.07), C(0xffffff)); } });
      snow.position.y = 1.8;
      const glass = new THREE.Mesh(new THREE.SphereGeometry(4.9, 18, 12), new THREE.MeshPhongMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.2, shininess: 140, specular: 0xffffff, depthWrite: false }));
      glass.material.userData.own = true; glass.position.y = 4.4; o.group.add(glass);
      const g = orb(o, 0xdff6ff, 4.4, 13);
      o.update = t => { snow.position.y = 1.8 + ((6 - (t * 0.5) % 6) / 6) * 0.9; snow.rotation.y = t * 0.15; g.scale.setScalar(13 + Math.sin(t * 1.1) * 1.5); };
      col(o, 0, 0, 5);
    },
    o_brolly(o, B, G, r) {
      const cs = [[0xc8443a, 0xf4f0e8], [0x3a7ab8, 0xffe08a], [0x5a9a5a, 0xf4f0e8]][Math.floor(r() * 3)];
      stick(B, 0, 0, 0, 0.06, 1, 0, 13, 0.2, WOOD, WOOD2);
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + TAU / 16; B.add(T.cone, M(0.78 + Math.cos(a) * 3.4, 10.4, Math.sin(a) * 3.4, 4.4, 2.7, 2.9, 0, -a, 0), C(cs[i % 2])); }
      G.add(T.ico, M(0.8, 13.3, 0, 0.3, 0.5, 0.3), BRASS2);
      B.add(T.ring, M(0.5, -0.1, 0, 0.6, 0.6, 1.4, 0, 0, 0), WOOD2);
      B.add(T.box, M(-1.6, 0, 1.4, 2.6, 0.08, 1.8, 0, 0.4, 0), C(0xffd8b0)); B.add(T.box, M(-1.6, 0.08, 1.4, 0.9, 0.5, 0.7, 0, 0.4, 0), WOOD2);
      glowOf(o, 0xff9a80, 9, 10);
      col(o, 0, 0, 0.5);
    },
    o_mirror(o, B, G, r) {
      B.add(T.box, M(0, 1, 0, 5.2, 10.6, 0.5), BRASS, BRASS2);
      const skyC = C([0x3a2a7a, 0x7a2a5a, 0x1a5a6a][Math.floor(r() * 3)]), skyC2 = C([0xffb0d8, 0xffd27a, 0x9dfff0][Math.floor(r() * 3)]);
      G.add(T.box, M(0, 1.5, 0.22, 4.3, 9.6, 0.12), skyC2, skyC);
      for (let i = 0; i < 12; i++) G.add(T.ico, M((r() - 0.5) * 3.8, 5.5 + r() * 5, 0.32, 0.07, 0.07, 0.03), C(0xffffff));
      G.add(T.ball, M(1, 8.4, 0.3, 0.8, 0.8, 0.05), C(0xfff6dc));
      for (const sx of [-1, 1]) { B.add(T.box, M(sx * 2.6, 0, 0, 0.5, 1.2, 3), BRASS); B.add(T.ico, M(sx * 2.6, 11.9, 0, 0.4, 0.5, 0.4), BRASS2); }
      B.add(T.oct, M(0, 12.1, 0, 1.3, 0.9, 0.3), BRASS2);
      glowOf(o, 0xc8a0ff, 6.5, 11);
      o.group.rotation.y = r() * TAU;
    },
    o_scope(o, B, G, r) {
      for (let i = 0; i < 3; i++) { const a = i * TAU / 3; stick(B, Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6, -Math.cos(a) * 2.6, 5.6, -Math.sin(a) * 2.6, 6.2, 0.13, WOOD, WOOD2); }
      B.add(T.ball, M(0, 5.7, 0, 0.5, 0.5, 0.5), BRASS2);
      const a = r() * TAU, dx = Math.cos(a) * 0.72, dz = Math.sin(a) * 0.72, dy = 0.7;
      o.aim = [dx, dy, dz];   // looked along by the Look button
      stick(B, -dx * 2.6, 5.9 - dy * 2.6, -dz * 2.6, dx, dy, dz, 7.4, 0.42, BRASS, BRASS2); stick(B, -dx * 3.4, 5.9 - dy * 3.4, -dz * 3.4, dx, dy, dz, 1, 0.26, DARK);
      B.add(T.ring, M(dx * 4.8, 5.9 + dy * 4.8, dz * 4.8, 0.5, 0.5, 1.4, Math.PI / 2 - 0.77, 0, 0), BRASS2);
      G.add(T.ico, M(dx * 4.75, 5.9 + dy * 4.75, dz * 4.75, 0.34, 0.34, 0.34), C(0xa0c8ff));
      B.add(T.box, M(2.4, 0, 2.4, 1.4, 1.5, 1.4), WOOD, WOOD2); G.add(T.box, M(2.4, 1.52, 2.4, 1.1, 0.05, 0.9, 0, 0.3, 0), C(0xfff6dc));
      glowOf(o, 0xa0c8ff, 6, 9);
    },
    o_swing(o, B, G, r) {
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) stick(B, sx * 4, 0, sz * 3, 0, 15, -sz * 3, 15.3, 0.22, WOOD, WOOD2);
      stick(B, -4.4, 15, 0, 1, 0, 0, 8.8, 0.2, WOOD2);
      const sw = part(o, (b, g) => { for (const sx of [-1, 1]) b.add(T.cyl, M(sx * 1.1, -12.6, 0, 0.05, 12.6, 0.05), C(0xd8c8a0)); b.add(T.box, M(0, -12.8, 0, 2.8, 0.2, 1), C(0xc8443a)); g.add(T.ico, M(0, -12.45, 0, 0.16, 0.16, 0.16), C(0xb8ff9a)); });
      sw.position.y = 15;
      const g = orb(o, 0xb8ff9a, 4, 9);
      o.update = t => { sw.rotation.x = Math.sin(t * 1.25) * 0.42; g.scale.setScalar(9 + Math.sin(t * 1.2) * 1); };
      o.group.rotation.y = r() * TAU;
    }
  };
}
