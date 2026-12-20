'use strict';
// Places that belong to single worlds. Each is built from the same simple shapes as the old ones (see world.js).
// label, colour of the light pillar, words for the name
const PLACE_DEFS = {
  windmill: ['Windmill', 0xfff0c8, ['Mill', 'Sails', 'Miller']], well: ['Old well', 0x9adfff, ['Well', 'Spring', 'Bucket']], hay: ['Haystacks', 0xffe08a, ['Hay', 'Field', 'Harvest']],
  moai: ['Stone heads', 0xc8d0ff, ['Faces', 'Watchers', 'Ancestors']], canoe: ['Voyaging canoe', 0xffd0a0, ['Canoe', 'Voyager', 'Sail']], lighthouse: ['Lighthouse', 0xfff0a0, ['Light', 'Lamp', 'Beacon']],
  igloo: ['Snow house', 0xd8f0ff, ['House', 'Shelter', 'Hearth']], stoneman: ['Cairn', 0xb8c8d8, ['Cairn', 'Waymark', 'Stones']], icepalace: ['Ice palace', 0xbfe8ff, ['Palace', 'Spires', 'Crown']],
  sampo: ['Sampo', 0xffe6a0, ['Sampo', 'Mill', 'Bright Lid']], kantele: ['Great kantele', 0xffe0b0, ['Kantele', 'Song', 'Strings']], sauna: ['Sauna', 0xffc890, ['Sauna', 'Steam', 'Hearth']],
  pyramids: ['Great pyramid', 0xffe08a, ['Pyramid', 'Horizon', 'Tomb']], sphinx: ['Sphinx', 0xffd8a0, ['Sphinx', 'Riddle', 'Guardian']], obelisks: ['Obelisks', 0xffe8b0, ['Needles', 'Obelisks', 'Sunbeams']],
  torii: ['Red gates', 0xff9a80, ['Gates', 'Path', 'Threshold']], pagoda: ['Pagoda', 0xffb0a0, ['Pagoda', 'Roofs', 'Bell']], toro: ['Stone lantern', 0xffd890, ['Lantern', 'Light', 'Moss']], bridge: ['Red bridge', 0xff8a70, ['Bridge', 'Arch', 'Crossing']],
  nest: ['Great nest', 0xf0f0d0, ['Nest', 'Eggs', 'Cradle']], volcano: ['Fire mountain', 0xff8a4a, ['Mountain', 'Fire', 'Forge']],
  longship: ['Longship', 0xffc8a0, ['Ship', 'Dragon', 'Oars']], runestone: ['Rune stone', 0xff8a7a, ['Stone', 'Runes', 'Saga']], meadhall: ['Great hall', 0xffb878, ['Hall', 'Hearth', 'Feast']],
  wall: ['Long wall', 0xe0d8c8, ['Wall', 'Watch', 'Rampart']], tallpagoda: ['Tall pagoda', 0xa0ffd0, ['Pagoda', 'Tower', 'Cloud']], liongate: ['Lion gate', 0xffb0a0, ['Gate', 'Lions', 'Arch']],
  saucer: ['Fallen saucer', 0x7dfff0, ['Saucer', 'Visitor', 'Disc']], dish: ['Listening dish', 0xc8e0ff, ['Dish', 'Ear', 'Listener']], pods: ['Landing pods', 0xffc890, ['Pods', 'Landing', 'Capsules']],
  stupa: ['White dome', 0xfff8e0, ['Dome', 'Stupa', 'Stillness']], shikhara: ['Temple tower', 0xffd0a0, ['Temple', 'Tower', 'Summit']], lotus: ['Great lotus', 0xffb0d8, ['Lotus', 'Blossom', 'Pond']],
  temple: ['Marble temple', 0xffffff, ['Temple', 'Columns', 'Oracle']], woodhorse: ['Wooden horse', 0xffd0a0, ['Horse', 'Gift', 'Trick']], amphora: ['Great jar', 0xffb090, ['Jar', 'Amphora', 'Vessel']],
  palace: ['Domed palace', 0x8af0e0, ['Palace', 'Domes', 'Garden']], lamp: ['Wishing lamp', 0xc8a0ff, ['Lamp', 'Wish', 'Wisp']], tents: ['Caravan camp', 0xffc070, ['Camp', 'Caravan', 'Tents']],
  sunstone: ['Sun stone', 0xffb04a, ['Sun Stone', 'Calendar', 'Wheel']], jaguar: ['Stone jaguar', 0x7dffb0, ['Jaguar', 'Hunter', 'Guardian']],
  burrow: ['Round door', 0xb8ff9a, ['Door', 'Burrow', 'Hill Home']], swordstone: ['Sword in the stone', 0xe8f0ff, ['Sword', 'Blade', 'Promise']],
  henhut: ['Hut on hen\'s legs', 0xffc890, ['Hut', 'Hen House', 'Walker']],
  baobab: ['Baobab', 0xd8ffa0, ['Baobab', 'Elder', 'Giant']], huts: ['Round huts', 0xffc890, ['Village', 'Huts', 'Hearth']], termite: ['Termite towers', 0xffa880, ['Towers', 'Spires', 'City']]
};

function morePlaces(K) {
  const { T, M, seg, C, part, orb } = K;
  // a stick along any direction (it need not be a unit one)
  const stick = (b, x, y, z, dx, dy, dz, len, rad, c, c2, t) => { const l = Math.hypot(dx, dy, dz) || 1; seg(b, t || T.cyl, x, y, z, dx / l, dy / l, dz / l, len, rad, c, c2); };
  const col = (o, x, z, r) => o.cols.push(o.info.x + x, o.info.z + z, r);
  // turns the whole place and returns a function that adds walls in the turned frame
  const turn = (o, r) => { const a = r() * TAU, ca = Math.cos(a), sa = Math.sin(a); o.group.rotation.y = a; return (lx, lz, rad) => o.cols.push(o.info.x + lx * ca + lz * sa, o.info.z - lx * sa + lz * ca, rad); };
  const pulse = (o, s, base, amp, speed) => { o.update = t => s.scale.setScalar(base + Math.sin(t * speed) * amp); };

  return {
    // ----- the land of rabbits and deer -----
    windmill(o, B, G, r) {
      const wall = C(0xf0e8d8), wall2 = C(0xd8c8a8), roof = C(0xb8443a), wood = C(0x6a4a34), cloth = C(0xfff8e8);
      B.add(T.cylT, M(0, -1, 0, 4.2, 17, 4.2), wall2, wall);
      B.add(T.cone, M(0, 15.8, 0, 3.5, 4.6, 3.5), roof, C(0xe07a6a));
      B.add(T.box, M(0, -0.5, 3.75, 1.7, 3, 0.5), wood); G.add(T.box, M(0, 7.5, 3.1, 0.9, 1.3, 0.2), C(0xffd27a)); G.add(T.box, M(0, 11.5, 2.75, 0.8, 1.1, 0.2), C(0xffd27a));
      const sails = part(o, b => {
        b.add(T.ico, M(0, 0, 0, 0.7, 0.7, 0.9), wood);
        for (let i = 0; i < 4; i++) { const a = i * TAU / 4; stick(b, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 10, 0.15, wood); b.add(T.box, M(Math.cos(a) * 2.4 - Math.sin(a) * 1.1, Math.sin(a) * 2.4 + Math.cos(a) * 1.1, 0, 2.1, 7.4, 0.1, 0, 0, a - Math.PI / 2), cloth, C(0xe8d8b8)); }
      });
      sails.position.set(0, 14.4, 3.7); o.update = t => { sails.rotation.z = t * 0.5; };
      col(o, 0, 0, 4.4);
    },
    well(o, B, G, r) {
      const st = C(0x8a8a94), st2 = C(0xb8b8c0), wood = C(0x6a4a34), roof = C(0xa8503a);
      B.add(T.cyl, M(0, -0.5, 0, 3, 2.6, 3), st, st2); G.add(T.disc, M(0, 1.7, 0, 2.7, 1, 2.7), C(0x4fc8e8));
      for (const s of [-1, 1]) B.add(T.box, M(s * 2.7, 0, 0, 0.45, 6.6, 0.45), wood);
      stick(B, -2.9, 5.2, 0, 1, 0, 0, 5.8, 0.2, wood);
      B.add(T.cone, M(0, 6.3, 0, 4.6, 3, 4.6), roof, C(0xd8806a));
      B.add(T.cyl, M(0, 2.6, 0, 0.04, 2.6, 0.04), wood); B.add(T.cyl, M(0, 2, 0, 0.6, 0.8, 0.6), wood, C(0x9a7a5a));
      for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + r(); G.add(T.ico, M(Math.cos(a) * 4.4, 0.4, Math.sin(a) * 4.4, 0.22, 0.22, 0.22), C([0xfff3a0, 0xffa8d8, 0xffffff][i % 3])); }
      const g = orb(o, 0x9adfff, 2.4, 5); pulse(o, g, 5, 1, 1.6);
      o.group.scale.setScalar(1.8); col(o, 0, 0, 5.6);
    },
    hay(o, B, G, r) {
      const hay = C(0xe0b84a), hay2 = C(0xf6e6a0), wood = C(0x6a4a34);
      for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + r(), d = i ? 8 + r() * 4 : 0, s = i ? 2.6 + r() * 1.6 : 4.4, x = Math.cos(a) * d, z = Math.sin(a) * d; B.add(T.cap, M(x, -0.3, z, s, s * 1.5, s), hay, hay2); col(o, x, z, s * 0.9); }
      B.add(T.cyl, M(6, 0, -6, 0.16, 6.2, 0.16), wood); stick(B, 3.6, 4.4, -6, 1, 0, 0, 4.8, 0.14, wood);
      B.add(T.box, M(6, 2.8, -6, 2.2, 2, 0.6), C(0xc8443a)); B.add(T.ball, M(6, 6.3, -6, 0.85, 0.85, 0.85), C(0xf0d8a0)); B.add(T.cone, M(6, 6.8, -6, 1.5, 1.4, 1.5), wood);
      for (const s of [-1, 1]) G.add(T.ico, M(6 + s * 0.3, 6.4, -5.2, 0.12, 0.12, 0.08), C(0x2a2228));
    },

    // ----- the thousand isles -----
    moai(o, B, G, r) {
      const st = C(0x62666f), st2 = C(0x9a9ea8), red = C(0xa8503a);
      B.add(T.box, M(0, -1.4, -0.2, 29, 2, 6.5), C(0x50545c));
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 6.6, h = 9 + r() * 5, lean = (r() - 0.5) * 0.1;
        B.add(T.box, M(x, 0, 0, 3.6, h * 0.45, 2.7, 0.05, 0, lean), st, st2);
        B.add(T.box, M(x, h * 0.42, 0.1, 2.9, h * 0.58, 2.9, 0.05, 0, lean), st, st2);
        B.add(T.box, M(x, h * 0.8, 1.45, 3.2, 0.7, 0.9), st);
        B.add(T.box, M(x, h * 0.57, 1.45, 0.9, h * 0.23, 1.2), st2);
        B.add(T.box, M(x, h * 0.48, 1.4, 1.7, 0.35, 0.5), C(0x40444c));
        for (const s of [-1, 1]) B.add(T.box, M(x + s * 1.55, h * 0.56, 0.2, 0.4, h * 0.22, 0.9), st);
        if (i % 2 === 0) B.add(T.cyl, M(x, h * 0.99, 0.1, 1.6, 1.7, 1.6), red, C(0xc8705a));
        col(o, x, 0, 2.3);
      }
    },
    canoe(o, B, G, r) {
      const wood = C(0x7a4a2c), wood2 = C(0xb8804a), sail = C(0xf0e0b8), red = C(0xc8443a), cl = turn(o, r);
      B.add(T.ball, M(0, 1.2, 0, 1.4, 1.3, 9.5), wood, wood2);
      for (const s of [-1, 1]) stick(B, 0, 1.6, s * 8.6, 0, 0.6, s * 0.8, 3, 0.26, red);
      B.add(T.ball, M(5.2, 0.5, 0, 0.55, 0.5, 7), wood2);
      for (const z of [-3.2, 3.2]) stick(B, 0, 2.1, z, 1, -0.26, 0, 5.4, 0.14, wood);
      B.add(T.cyl, M(0, 1.5, 1, 0.2, 11, 0.2), wood);
      B.add(T.cone, M(0.25, 12.4, 1, 0.12, -10.4, 4.6), sail, C(0xd8b888));
      G.add(T.ico, M(0, 2.7, -3.4, 0.4, 0.4, 0.4), C(0xffd27a));
      o.group.rotation.z = 0.08; cl(0, -4.5, 2.4); cl(0, 0, 2.4); cl(0, 4.5, 2.4);
    },
    lighthouse(o, B, G, r) {
      const w = C(0xf4f0e8), red = C(0xd8443a), st = C(0x6a6e78);
      B.add(T.cyl, M(0, -2, 0, 5.6, 3.6, 5.6), st, C(0x9a9ea8));
      let y = 1.6, rad = 3.7;
      for (let i = 0; i < 5; i++) { B.add(T.cyl, M(0, y, 0, rad, 5, rad), i % 2 ? red : w); y += 5; rad *= 0.9; }
      B.add(T.cyl, M(0, y, 0, rad * 1.6, 0.5, rad * 1.6), st); G.add(T.cyl, M(0, y + 0.5, 0, rad * 0.9, 2.6, rad * 0.9), C(0xfff0a0));
      B.add(T.cone, M(0, y + 3.1, 0, rad * 1.4, 2.6, rad * 1.4), red);
      B.add(T.box, M(0, 1.6, 3.6, 1.4, 2.6, 0.4), C(0x4a3020));
      const g = orb(o, 0xfff0a0, y + 1.8, 22); pulse(o, g, 20, 9, 1.1);
      col(o, 0, 0, 4.2);
    },

    // ----- the long winter -----
    igloo(o, B, G, r) {
      const ice = C(0xe8f4ff), ice2 = C(0xffffff), sh = C(0xb8d0e8);
      B.add(T.cap, M(0, -0.5, 0, 7, 6, 7), sh, ice2);
      B.add(T.cap, M(0, -0.5, 7.2, 2.7, 2.7, 3.4), sh, ice);
      G.add(T.box, M(0, -0.2, 10.5, 1.7, 1.7, 0.2), C(0xffc070));
      for (let i = 0; i < 7; i++) { const a = r() * TAU, d = 9.5 + r() * 4; B.add(T.box, M(Math.cos(a) * d, -0.2, Math.sin(a) * d, 1.5, 1, 1, 0, r() * 3, 0), ice, ice2); }
      for (const s of [-1, 1]) B.add(T.cyl, M(s * 2 - 9, 0, 2, 0.12, 4, 0.12), C(0x6a4a34));
      stick(B, -11, 3.6, 2, 1, 0, 0, 4, 0.08, C(0x6a4a34));
      for (let i = 0; i < 3; i++) B.add(T.ball, M(-10.2 + i * 1.2, 2.8, 2, 0.22, 0.7, 0.4), C(0xb0b8c8));
      const g = orb(o, 0xffc070, 1.2, 6, 0, 10.4); pulse(o, g, 6, 1, 3);
      col(o, 0, 0, 7); col(o, 0, 7.5, 2.6);
    },
    stoneman(o, B, G, r) {   // a traveller's cairn (the key keeps its old name so that earlier saves still fit)
      const st = C(0x687078), st2 = C(0x9aa0a8), st3 = C(0x7a8088);
      turn(o, r);
      let y = -1;
      for (let i = 0; i < 9; i++) {
        const w = 7.6 - i * 0.72, h = 1.5 + (i % 3) * 0.3;
        B.add(T.box, M(Math.sin(i * 2.3) * 0.35, y, Math.cos(i * 1.7) * 0.35, w, h, w * (0.8 + (i % 2) * 0.12), 0, i * 0.83 + r() * 0.3, (i % 2 ? 1 : -1) * 0.03), i % 2 ? st : st2, i % 3 ? st2 : st3);
        y += h - 0.08;
      }
      B.add(T.box, M(0.2, y, 0, 1.1, 2.4, 0.9, 0.06, 0.5, 0.1), st3, st2);
      for (let i = 0; i < 5; i++) { const a = i * 1.26 + r(); B.add(T.box, M(Math.cos(a) * 5.2, -0.3, Math.sin(a) * 5.2, 1.1, 0.7, 0.9, 0, a, 0), i % 2 ? st : st3); }
      o.cols.push(o.info.x, o.info.z, 4.4);
    },
    icepalace(o, B, G, r) {
      const a2 = C(0xffffff), deep = C(0x3a78c8);
      for (let i = 0; i < 10; i++) {
        const a = i * TAU / 9 + r() * 0.4, d = i ? 4 + r() * 7 : 0, h = i ? 8 + r() * 13 : 28, w = h * 0.16, tl = i ? 0.45 : 0;
        G.add(T.oct, M(Math.cos(a) * d, h * 0.25, Math.sin(a) * d, w, h, w, (r() - 0.5) * tl, r() * 6, (r() - 0.5) * tl), [deep[0] * 0.7, deep[1] * 0.7, deep[2] * 0.8], a2);
      }
      const g = orb(o, 0xbfe8ff, 17, 24); pulse(o, g, 22, 5, 0.9);
      col(o, 0, 0, 6.5);
    },

    // ----- the land of songs -----
    sampo(o, B, G, r) {
      const st = C(0x5a5a66), wood = C(0x7a5236), iron = C(0x3a3e48);
      B.add(T.cyl, M(0, -1, 0, 7, 2.5, 7), st, C(0x8a8a96));
      B.add(T.cyl, M(0, 1.5, 0, 4.4, 6, 4.4), wood, C(0xa87a4a));
      for (const y of [2.4, 6.2]) B.add(T.cyl, M(0, y, 0, 4.55, 0.5, 4.55), iron);
      const lid = part(o, (b, g) => {
        b.add(T.cap, M(0, 0, 0, 5.2, 3, 5.2), C(0x2a4a9a), C(0x6a8ae0));
        const gems = [0xff5a5a, 0xffd24a, 0x5aff9a, 0x5ac8ff, 0xff8ae0, 0xffffff];
        for (let i = 0; i < 18; i++) { const ring = i < 9 ? 0 : 1, a = i * TAU / 9 + ring * 0.35, rr = ring ? 2.4 : 4.4; g.add(T.oct, M(Math.cos(a) * rr, ring ? 2.75 : 1.7, Math.sin(a) * rr, 0.42, 0.6, 0.42), C(gems[i % 6])); }
        g.add(T.oct, M(0, 3.6, 0, 0.7, 1.2, 0.7), C(0xfff0a0));
      });
      lid.position.y = 7.5;
      // what it grinds out: grain, salt and gold
      const piles = [[0xe8c860, B], [0xffffff, B], [0xffd24a, G]];
      for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + 0.5, cx = Math.cos(a), cz = Math.sin(a); piles[i][1].add(T.cone, M(cx * 9, -0.3, cz * 9, 2.7, 2.5, 2.7), C(piles[i][0])); stick(B, cx * 4.2, 4.6, cz * 4.2, cx, -0.55, cz, 4.6, 0.4, wood); }
      const g2 = orb(o, 0xffe6a0, 13, 14);
      o.update = t => { lid.rotation.y = t * 0.6; g2.scale.setScalar(13 + Math.sin(t * 1.4) * 3); };
      col(o, 0, 0, 7);
    },
    kantele(o, B, G, r) {
      const wood = C(0xb8804a), wood2 = C(0xe0b070), st = C(0x6a7078);
      turn(o, r);
      B.add(T.ico, M(-0.5, 1.6, -4.2, 5.5, 4.4, 3.6, 0.2, 0.5, 0), st, C(0x9aa0a8));
      const k = part(o, (b, g) => {
        b.add(T.box, M(0, 0, 0, 7, 16, 1.1), wood, wood2);
        b.add(T.box, M(1.9, 15, 0, 3.2, 3.6, 1.1, 0, 0, -0.5), wood2);
        b.add(T.box, M(-3.2, 0.6, 0.7, 0.5, 13.6, 0.5), C(0x5a3a24));
        b.add(T.ico, M(0.6, 9.5, 0.56, 1.1, 1.1, 0.08), C(0x3a2416));
        for (let i = 0; i < 5; i++) stick(g, -2.2 + i * 1.15, 1, 0.8, 0.03, 1, 0, 12 + i * 1.1, 0.07, C(0xfff0c0));
      });
      k.position.set(0, 0.4, 0.4); k.rotation.x = -0.55;
      const g2 = orb(o, 0xffe0b0, 8, 10, 0, -2); pulse(o, g2, 9, 2.5, 2);
      o.cols.push(o.info.x, o.info.z, 4.6);
    },
    sauna(o, B, G, r) {
      const log = C(0x7a5236), log2 = C(0x9a6a44), roof = C(0x3a5a3a), st = C(0x5a5a66), cl = turn(o, r);
      B.add(T.box, M(0, -0.5, 0, 9, 5, 7), log, log2);
      B.add(T.box, M(0, 4.4, 0, 5.2, 1.5, 6.9), log2);
      for (const s of [-1, 1]) B.add(T.box, M(s * 2.9, 4.2, 0, 6.6, 0.6, 8.4, 0, 0, -s * 0.62), roof, C(0x5a8a4a));
      B.add(T.box, M(0, -0.5, 3.55, 1.7, 3.3, 0.2), C(0x4a3020)); G.add(T.box, M(2.9, 1.8, 3.55, 1.1, 1.1, 0.15), C(0xffc070));
      B.add(T.box, M(-2.6, 5, -1.5, 1.3, 2.8, 1.3), st);
      for (let i = 0; i < 4; i++) stick(B, 5.3, 0.3 + (i >> 1) * 0.6, -2 + (i % 2) * 0.7, 0, 0, 1, 3, 0.3, log2);
      B.add(T.box, M(0, -0.3, 5, 3, 0.5, 1.2), log2);
      const smoke = part(o, b => { for (let i = 0; i < 4; i++) b.add(T.ball, M(i * 0.5, i * 1.9, 0, 0.7 + i * 0.4, 0.7 + i * 0.4, 0.7 + i * 0.4), C(0xd8d8e0), C(0xffffff)); });
      smoke.position.set(-2.6, 8.4, -1.5);
      const g2 = orb(o, 0xffc070, 2.4, 6, 2.9, 4.2);
      o.update = t => { smoke.position.x = -2.6 + Math.sin(t * 0.7) * 0.4; smoke.scale.y = 1 + 0.2 * Math.sin(t * 1.1); g2.scale.setScalar(6 + Math.sin(t * 5) * 0.6); };
      cl(0, 0, 5);
    },

    // ----- the sands of the sun boat -----
    pyramids(o, B, G, r) {
      const sand = C(0xc8a05a), sand2 = C(0xf4e0a8), gold = C(0xffe08a);
      const py = (x, z, s) => { B.add(T.oct, M(x, -0.2, z, s, s * 0.95, s, 0, Math.PI / 4, 0), sand, sand2); G.add(T.oct, M(x, s * 0.86, z, s * 0.1, s * 0.1, s * 0.1, 0, Math.PI / 4, 0), gold); col(o, x, z, s * 0.6); };
      py(0, 0, 26); py(31, 14, 15); py(-27, 19, 11);
      const g = orb(o, 0xffe08a, 25.5, 12); pulse(o, g, 12, 3, 1.1);
    },
    sphinx(o, B, G, r) {
      const sand = C(0xd0a860), sand2 = C(0xf0d8a0), blue = C(0x2a5aa8), gold = C(0xffd24a), cl = turn(o, r);
      B.add(T.box, M(0, -1, 0, 10.5, 2, 24), C(0xb89858));
      B.add(T.box, M(0, 1, -2.5, 6.4, 5.4, 15), sand, sand2); B.add(T.ball, M(0, 4.4, -8, 4.2, 4, 4.6), sand, sand2);
      for (const s of [-1, 1]) B.add(T.box, M(s * 2.4, 1, 9, 2, 2, 8), sand, sand2);
      B.add(T.box, M(0, 1, 5, 5.6, 8, 4), sand, sand2);
      B.add(T.cylT, M(0, 7.4, 5.5, 4.7, 7, 3.3), blue, gold);
      B.add(T.ball, M(0, 11.6, 6.6, 2.5, 2.9, 2.5), sand2);
      B.add(T.box, M(0, 7.8, 8.6, 0.8, 1.7, 0.8), blue);
      for (const s of [-1, 1]) G.add(T.ico, M(s * 0.9, 12.2, 8.9, 0.3, 0.2, 0.15), C(0x2a2228));
      stick(B, 0, 3, -10, 1, 0.3, -0.6, 5, 0.4, sand);
      cl(0, -6, 5); cl(0, 0, 5); cl(0, 7, 4.6);
    },
    obelisks(o, B, G, r) {
      const st = C(0xc89a6a), st2 = C(0xe8c898), gold = C(0xffe08a), cl = turn(o, r);
      for (const s of [-1, 1]) {
        const x = s * 5.5;
        B.add(T.box, M(x, -1, 0, 3.6, 2.4, 3.6), st); B.add(T.box, M(x, 1.4, 0, 2.6, 11, 2.6), st, st2); B.add(T.box, M(x, 12.4, 0, 2.1, 10, 2.1), st2);
        G.add(T.oct, M(x, 22.4, 0, 1.5, 1.7, 1.5, 0, Math.PI / 4, 0), gold);
        for (let k = 0; k < 6; k++) G.add(T.box, M(x, 3 + k * 3, 1.32 - (k > 2 ? 0.25 : 0), 0.6, 1, 0.08), C(k % 2 ? 0x3a6ac8 : 0xffd24a));
        cl(x, 0, 2.1);
      }
      B.add(T.box, M(0, -0.5, 0, 3, 2.6, 3), st, st2); G.add(T.ico, M(0, 3.8, 0, 1.5, 1.5, 0.3), gold);
      const g = orb(o, 0xffe8b0, 4, 8); pulse(o, g, 8, 2, 1.3);
    },

    // ----- the islands of lanterns and cranes -----
    torii(o, B, G, r) {
      const red = C(0xd8402a), red2 = C(0xf06a4a), blk = C(0x2a2a30), st = C(0x8a8a94), st2 = C(0xa8a8b0), cl = turn(o, r);
      // a stone stair climbs through the three gates to a small terrace
      for (let i = 0; i < 14; i++) B.add(T.box, M(0, -2, -14.25 + i * 1.5, 8.5, 2 + (i + 1) * 0.55, 1.5), i % 2 ? st2 : st);
      B.add(T.box, M(0, -2, 13, 14, 9.7, 13.5), st, st2);
      for (let k = 0; k < 3; k++) {
        const z = (k - 1) * 9, s = 1 - Math.abs(k - 1) * 0.12, gy = k === 2 ? 7.7 : (Math.floor((z + 15) / 1.5) + 1) * 0.55, px = k === 2 ? 5 * s : 5.4;
        for (const sx of [-1, 1]) { B.add(T.cyl, M(sx * px, -1, z, 0.7 * s, gy + 12 * s + 1, 0.7 * s, 0, 0, -sx * 0.03), red, red2); B.add(T.cyl, M(sx * px, k === 2 ? gy - 0.4 : -0.6, z, 1, 1.2, 1), blk); cl(sx * px, z, 1); }
        B.add(T.box, M(0, gy + 11 * s, z, 14.6 * s, 0.9 * s, 1.3 * s), blk);
        B.add(T.box, M(0, gy + 10.1 * s, z, 13.4 * s, 0.9 * s, 1.1 * s), red);
        B.add(T.box, M(0, gy + 8 * s, z, 11.6 * s, 0.8 * s, 0.9 * s), red2);
        B.add(T.box, M(0, gy + 8.8 * s, z, 0.8 * s, 1.3 * s, 1 * s), red);
      }
      for (const sx of [-1, 1]) { B.add(T.box, M(sx * 5.2, 7.7, 17.5, 1.4, 2.2, 1.4), st); G.add(T.box, M(sx * 5.2, 9.9, 17.5, 1.1, 1.1, 1.1), C(0xffd27a)); B.add(T.oct, M(sx * 5.2, 11.3, 17.5, 1.6, 0.9, 1.6, 0, Math.PI / 4, 0), st); }
      const g = orb(o, 0xffd27a, 9.4, 5, 0, 17.5); pulse(o, g, 5, 0.8, 1.7);
    },
    pagoda(o, B, G, r) {
      const red = C(0xc8402a), wall = C(0xf4ecd8), roof = C(0x2a4a4a), roof2 = C(0x4a7a70), gold = C(0xffd24a);
      B.add(T.box, M(0, -1, 0, 15, 2, 15), C(0x8a8a94));
      let y = 1, w = 10;
      for (let i = 0; i < 5; i++) {
        B.add(T.box, M(0, y, 0, w, 4, w), i % 2 ? wall : red);
        G.add(T.box, M(0, y + 1, w / 2 + 0.05, w * 0.22, 1.7, 0.1), gold);
        B.add(T.oct, M(0, y + 4, 0, w * 1.15, 1.8, w * 1.15, 0, Math.PI / 4, 0), roof, roof2);
        y += 5.2; w *= 0.8;
      }
      B.add(T.cyl, M(0, y - 0.8, 0, 0.2, 5, 0.2), gold); for (let i = 0; i < 4; i++) G.add(T.ico, M(0, y + 0.6 + i * 0.9, 0, 0.6 - i * 0.1, 0.25, 0.6 - i * 0.1), gold);
      col(o, 0, 0, 6.4);
    },
    toro(o, B, G, r) {
      const st = C(0x7a7e86), st2 = C(0xa8acb4), moss = C(0x5a9a5a);
      B.add(T.cyl, M(0, -1, 0, 3.4, 2, 3.4), st, st2); B.add(T.cyl, M(0, 1, 0, 1.1, 5.6, 1.1), st, st2);
      B.add(T.oct, M(0, 7, 0, 3.3, 0.9, 3.3, 0, Math.PI / 4, 0), st2);
      G.add(T.box, M(0, 7.3, 0, 2.6, 2.8, 2.6), C(0xffd890));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(T.box, M(sx * 1.35, 7.3, sz * 1.35, 0.45, 2.8, 0.45), st);
      B.add(T.oct, M(0, 10.6, 0, 4.8, 1.8, 4.8, 0, Math.PI / 4, 0), st, st2); B.add(T.cap, M(0, 11.3, 0, 2.2, 0.8, 2.2), moss); B.add(T.ico, M(0, 13, 0, 0.7, 0.9, 0.7), st2);
      for (let i = 0; i < 5; i++) B.add(T.ico, M((r() - 0.5) * 1.5, 0.05, 4.5 + i * 2, 1, 0.12, 0.8), st2);
      const g = orb(o, 0xffd890, 8.7, 12); pulse(o, g, 11, 1.6, 2.3);
      o.group.scale.setScalar(1.5); col(o, 0, 0, 5);
    },
    bridge(o, B, G, r) {
      const red = C(0xd8402a), red2 = C(0xf06a4a), wood = C(0x6a3a24), cl = turn(o, r);
      G.add(T.disc, M(0, 0.12, 0, 12, 1, 7.5), C(0x2a86b8));
      for (let i = 0; i < 6; i++) { const a = r() * TAU, d = 3 + r() * 5; B.add(T.disc, M(Math.cos(a) * d * 1.3, 0.2, Math.sin(a) * d * 0.8, 0.9 + r(), 1, 0.9 + r()), C(0x3f9a5a)); }
      const H = 4.8, L = 11.6;
      for (let i = -5; i <= 5; i++) {
        const x = i * 2.1, y = H * (1 - (x / L) * (x / L)), sl = Math.atan(-2 * H * x / (L * L));
        B.add(T.box, M(x, y - 0.3, 0, 2.3, 0.5, 4.6, 0, 0, sl), wood);
        for (const s of [-1, 1]) { B.add(T.box, M(x, y, s * 2.2, 0.32, 1.9, 0.32), red); B.add(T.box, M(x, y + 1.7, s * 2.2, 2.3, 0.3, 0.3, 0, 0, sl), red2); }
      }
      for (const sx of [-1, 1]) for (const s of [-1, 1]) { B.add(T.box, M(sx * 11.6, -0.5, s * 2.2, 0.6, 3, 0.6), red); G.add(T.ico, M(sx * 11.6, 2.9, s * 2.2, 0.45, 0.5, 0.45), C(0xffd890)); }
      cl(-11.6, 0, 2.6); cl(11.6, 0, 2.6);
    },

    // ----- the valley of thunder lizards -----
    nest(o, B, G, r) {
      const twig = C(0x6a4a2c), twig2 = C(0x9a7a4a), egg = C(0xf4ecd8), egg2 = C(0xd0e4c0);
      for (let i = 0; i < 34; i++) { const a = i * TAU / 34 + r() * 0.2, d = 8.5 + r() * 1.8; stick(B, Math.cos(a) * d, 0.1 + r() * 1.8, Math.sin(a) * d, -Math.sin(a) + (r() - 0.5) * 0.6, 0.2 + r() * 0.4, Math.cos(a) + (r() - 0.5) * 0.6, 4 + r() * 3, 0.22, i % 2 ? twig : twig2); }
      B.add(T.disc, M(0, 0.15, 0, 8.6, 1, 8.6), C(0x8a6a44));
      for (let i = 0; i < 4; i++) {
        const a = i * TAU / 4 + r(), d = i ? 3.4 : 0, x = Math.cos(a) * d, z = Math.sin(a) * d, lit = i === 0;
        (lit ? G : B).add(T.ball, M(x, 2.4, z, 2, 2.9, 2, (r() - 0.5) * 0.5, 0, (r() - 0.5) * 0.5), lit ? C(0xfff0c0) : egg2, lit ? C(0xffffff) : egg);
        for (let k = 0; k < 4; k++) { const b = r() * TAU, u = 0.2 + r() * 0.5; B.add(T.ico, M(x + Math.cos(b) * 1.9 * Math.sqrt(1 - u * u), 2.4 + u * 2.7, z + Math.sin(b) * 1.9 * Math.sqrt(1 - u * u), 0.3, 0.3, 0.3), C(0x9aaa7a)); }
        col(o, x, z, 1.9);
      }
      const g = orb(o, 0xfff0c0, 3.4, 9); pulse(o, g, 9, 2.5, 2.2);
    },
    volcano(o, B, G, r) {
      const rock = C(0x3a3238), rock2 = C(0x6a5a58), lava = C(0xff5a1a), lava2 = C(0xffd24a);
      B.add(T.cylT, M(0, -3, 0, 24, 16, 24), rock, rock2);
      B.add(T.cylT, M(0, 13, 0, 14.4, 11, 14.4, 0, 0.5, 0), rock2, rock);
      G.add(T.disc, M(0, 23.7, 0, 8.3, 1, 8.3), lava2);
      for (let i = 0; i < 6; i++) { const a = r() * TAU, cx = Math.cos(a), cz = Math.sin(a); stick(G, cx * 8.9, 23.9, cz * 8.9, cx * 0.5, -0.87, cz * 0.5, 7 + r() * 9, 0.55, lava2, lava); }
      for (let i = 0; i < 8; i++) { const a = r() * TAU, d = 20 + r() * 7; B.add(T.ico, M(Math.cos(a) * d, 0.5, Math.sin(a) * d, 1.6 + r() * 2, 1.2 + r(), 1.6 + r() * 2, r(), r(), r()), rock); }
      const g = orb(o, 0xff8a3a, 29, 30); pulse(o, g, 27, 7, 1.7);
      col(o, 0, 0, 19);
    },

    // ----- the fjords of the rainbow bridge -----
    longship(o, B, G, r) {
      const wood = C(0x6a4226), wood2 = C(0x9a6a3a), red = C(0xc83a2a), white = C(0xf0e8d8), cl = turn(o, r);
      B.add(T.ball, M(0, 1.6, 0, 3, 2.2, 15), wood, wood2);
      B.add(T.box, M(0, 2.5, 0, 4.4, 0.4, 23), wood2);
      for (const s of [-1, 1]) { stick(B, 0, 2.4, s * 13.2, 0, 0.8, s * 0.6, 6.4, 0.5, wood); stick(B, 0, 7.4, s * 17, 0, 1, -s * 0.2, 3.2, 0.4, wood); }
      B.add(T.ico, M(0, 10.9, 16.6, 0.9, 0.8, 1.6), red);
      for (const s of [-1, 1]) { G.add(T.ico, M(s * 0.5, 11.2, 17.5, 0.2, 0.2, 0.2), C(0xffd24a)); B.add(T.cone, M(s * 0.5, 11.5, 16, 0.2, 1.2, 0.2), white); }
      B.add(T.ico, M(0, 10.8, -16.4, 0.7, 0.7, 0.7), wood2);
      B.add(T.cyl, M(0, 2.4, 0, 0.3, 15, 0.3), wood); stick(B, -5.6, 15.6, 0, 1, 0, 0, 11.2, 0.2, wood);
      for (let i = 0; i < 6; i++) B.add(T.box, M(-4.58 + i * 1.83, 6.6, 0.25, 1.83, 9, 0.12), i % 2 ? red : white);
      const sh = [0xc83a2a, 0xffd24a, 0x2a6ab8, 0xf0e8d8];
      for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { B.add(T.ico, M(s * 2.95, 3.3, -9 + i * 3, 0.22, 0.95, 0.95), C(sh[i % 4])); stick(B, s * 2.6, 2.6, -8.4 + i * 3, s * 0.85, -0.5, 0.1, 5.6, 0.08, wood2); }
      o.group.rotation.z = 0.06; cl(0, -8, 4); cl(0, 0, 4); cl(0, 8, 4);
    },
    runestone(o, B, G, r) {
      const st = C(0x5a606a), st2 = C(0x8a909a), rune = C(0xff5a4a), cl = turn(o, r);
      B.add(T.box, M(0, -2, 0, 6.6, 12, 1.6), st, st2); B.add(T.ball, M(0, 10, 0, 3.3, 2.7, 0.8), st2);
      for (let i = 0; i < 17; i++) { const a = Math.PI * (i / 16), x = Math.cos(a) * 2.5, y = 2.4 + Math.sin(a) * 7.4; G.add(T.box, M(x, y, 0.84, 0.2, 0.9, 0.08, 0, 0, a + 1.57 + (i % 3) * 0.5), rune); }
      for (let i = 0; i < 5; i++) G.add(T.box, M((i % 2 ? 0.5 : -0.5), 3 + i * 1.2, 0.84, 0.2, 0.9, 0.08, 0, 0, i * 0.9), rune);
      for (let k = 0; k < 5; k++) { const a = k * TAU / 5 + 0.3; B.add(T.box, M(Math.cos(a) * 8.5, -1, Math.sin(a) * 8.5, 1.7, 3 + r() * 2.4, 1.2, 0, r() * 3, 0), st, st2); }
      const g = orb(o, 0xff8a7a, 6, 9, 0, 1.5); pulse(o, g, 8, 2, 1.2);
      cl(0, 0, 3.4);
    },
    meadhall(o, B, G, r) {
      const wood = C(0x6a4226), wood2 = C(0x9a6a3a), thatch = C(0xb89a4a), thatch2 = C(0xd8c070), cl = turn(o, r);
      B.add(T.box, M(0, -0.5, 0, 10, 4.5, 26), wood, wood2);
      for (const s of [-1, 1]) { B.add(T.box, M(s * 3.6, 3.4, 0, 9.2, 0.7, 28, 0, 0, -s * 0.85), thatch, thatch2); B.add(T.box, M(0, 4, s * 12.9, 6, 2.7, 0.4), wood); for (const e of [-1, 1]) stick(B, e * 1.9, 3.6, s * 13.6, -e * 0.5, 0.86, 0, 5.4, 0.2, wood2); }
      G.add(T.box, M(0, -0.5, 13.1, 2.3, 3.5, 0.2), C(0xffb060));
      const sh = [0xc83a2a, 0xffd24a, 0x2a6ab8];
      for (let i = 0; i < 3; i++) B.add(T.ico, M(-2.6 + i * 2.6, 4.4, 13.2, 0.9, 0.9, 0.2), C(sh[i]));
      const g = orb(o, 0xffb060, 8, 8); pulse(o, g, 8, 1.5, 4);
      cl(0, -8.5, 5.4); cl(0, 0, 5.4); cl(0, 8.5, 5.4);
    },

    // ----- the mountains of the cloud dragon -----
    wall(o, B, G, r) {
      const st = C(0x9a9488), st2 = C(0xc8c2b4), roof = C(0x3a5a4a), cl = turn(o, r);
      B.add(T.box, M(0, -2, 0, 46, 8, 4.4), st, st2);
      for (let i = -10; i <= 10; i++) for (const s of [-1, 1]) B.add(T.box, M(i * 2.15, 6, s * 1.9, 1.2, 1.2, 0.6), st2);
      for (const tx of [-15, 15]) {
        B.add(T.box, M(tx, -2, 0, 7.5, 13, 7.5), st, st2);
        for (const a of [-1, 1]) for (const b of [-1, 1]) B.add(T.box, M(tx + a * 3.2, 11, b * 3.2, 1.2, 1.3, 1.2), st2);
        B.add(T.oct, M(tx, 13.4, 0, 6.6, 2.4, 6.6, 0, Math.PI / 4, 0), roof, C(0x5a8a6a));
        G.add(T.box, M(tx, 6.5, 3.8, 1.2, 1.8, 0.1), C(0xffd27a));
        B.add(T.cyl, M(tx, 15.4, 0, 0.08, 4, 0.08), st); B.add(T.box, M(tx + 1.1, 17.9, 0, 2.2, 1.3, 0.08), C(0xd8402a));
        cl(tx, 0, 4.6);
      }
      for (let i = 0; i < 10; i++) B.add(T.box, M(-5.85 + i * 1.3, -2, 3.3, 1.3, 2.6 + i * 0.6, 2.2), i % 2 ? st2 : st);   // a stair up to the walk on top
      for (let x = -22; x <= 22; x += 4) cl(x, 0, 2.6);
    },
    tallpagoda(o, B, G, r) {
      const wall = C(0xf4ecd8), wall2 = C(0xe0cca0), roof = C(0x3a7a5a), roof2 = C(0x6ab88a), gold = C(0xffd24a), red = C(0xc8402a);
      B.add(T.cyl, M(0, -1, 0, 7.5, 2, 7.5), C(0x8a8a94));
      let y = 1, rad = 5;
      for (let i = 0; i < 7; i++) {
        B.add(T.cyl, M(0, y, 0, rad, 3.6, rad), i ? wall : red, i ? wall2 : red);
        B.add(T.cone, M(0, y + 3.2, 0, rad * 1.7, 1.6, rad * 1.7), roof, roof2);
        for (let k = 0; k < 3; k++) { const a = k * TAU / 3 + i; G.add(T.ico, M(Math.cos(a) * rad * 0.9, y + 1.8, Math.sin(a) * rad * 0.9, 0.35, 0.6, 0.35), gold); }
        y += 4.4; rad *= 0.88;
      }
      B.add(T.cone, M(0, y - 0.6, 0, 0.5, 6, 0.5), gold); G.add(T.ico, M(0, y + 5.3, 0, 0.6, 0.6, 0.6), gold);
      col(o, 0, 0, 5.6);
    },
    liongate(o, B, G, r) {
      const red = C(0xc8402a), roof = C(0x3a5a4a), roof2 = C(0x5a8a6a), gold = C(0xffd24a), st = C(0xb8b0a0), st2 = C(0xe0d8c8), cl = turn(o, r);
      for (const x of [-9, -3.4, 3.4, 9]) { B.add(T.cyl, M(x, -1, 0, 0.7, Math.abs(x) > 5 ? 9.6 : 13.6, 0.7), red); cl(x, 0, 1); }
      B.add(T.box, M(0, 11, 0, 8.4, 1.6, 1.2), red); B.add(T.oct, M(0, 13.4, 0, 7.6, 1.5, 2.6), roof, roof2);
      for (const s of [-1, 1]) { B.add(T.box, M(s * 6.2, 7.4, 0, 6.4, 1.4, 1.1), red); B.add(T.oct, M(s * 6.2, 9.6, 0, 5.2, 1.2, 2.2), roof, roof2); }
      G.add(T.box, M(0, 11.3, 0.65, 3, 1, 0.1), gold);
      for (const s of [-1, 1]) {
        const x = s * 13, z = 6;
        B.add(T.box, M(x, -1, z, 4, 3.4, 4), st, st2);
        B.add(T.ball, M(x, 4.2, z - 0.4, 1.5, 1.9, 2), st2); B.add(T.ball, M(x, 6.4, z + 1, 1.6, 1.6, 1.5), st); B.add(T.ball, M(x, 6.3, z + 1.8, 1.05, 1.05, 1), st2);
        for (const e of [-1, 1]) { G.add(T.ico, M(x + e * 0.45, 6.6, z + 2.7, 0.16, 0.16, 0.1), gold); B.add(T.box, M(x + e * 0.6, 2.4, z + 1.6, 0.6, 2, 0.6), st2); }
        (s > 0 ? G : B).add(T.ball, M(x - s * 0.6, 2.9, z + 2.2, 0.7, 0.7, 0.7), s > 0 ? gold : st);
        cl(x, z, 2.6);
      }
    },

    // ----- under the great ship -----
    saucer(o, B, G, r) {
      const steel = C(0x8a94a0), steel2 = C(0xc8d0d8), dark = C(0x3a4048), glow = C(0x7dfff0), cl = turn(o, r);
      B.add(T.disc, M(0, 0.12, 0, 15, 1, 15), C(0x2a2628));
      const sh = part(o, (b, g) => {
        b.add(T.ball, M(0, 0, 0, 12, 2, 12), dark, steel2);
        b.add(T.cap, M(0, 1.2, 0, 4.8, 1.6, 4.8), steel); g.add(T.cap, M(0, 2, 0, 3.6, 3.2, 3.6), [glow[0] * 0.5, glow[1] * 0.5, glow[2] * 0.6], glow);
        for (let i = 0; i < 12; i++) { const a = i * TAU / 12; g.add(T.ico, M(Math.cos(a) * 9.4, 0.95, Math.sin(a) * 9.4, 0.5, 0.3, 0.5), i % 2 ? C(0xff7ab0) : glow); }
        for (let i = 0; i < 3; i++) { const a = i * TAU / 3; stick(b, Math.cos(a) * 5, -1, Math.sin(a) * 5, Math.cos(a) * 0.5, -0.86, Math.sin(a) * 0.5, 4, 0.3, steel); }
      });
      sh.position.y = 3.8; sh.rotation.set(0.38, 0, 0.12);
      const g2 = orb(o, 0x7dfff0, 7.5, 14); pulse(o, g2, 12, 3, 3);
      cl(0, 0, 8);
    },
    dish(o, B, G, r) {
      const steel = C(0x8a94a0), steel2 = C(0xd0d8e0), dark = C(0x4a5058), red = C(0xff5a4a);
      B.add(T.cyl, M(0, -1, 0, 4, 2.4, 4), dark, steel);
      for (let i = 0; i < 3; i++) { const a = i * TAU / 3; stick(B, Math.cos(a) * 6, 0, Math.sin(a) * 6, -Math.cos(a) * 0.45, 0.89, -Math.sin(a) * 0.45, 13.4, 0.35, steel); }
      B.add(T.ball, M(0, 12.6, 0, 1.6, 1.6, 1.6), dark);
      const d = part(o, (b, g) => {
        b.add(T.cap, M(0, 0, 0, 10, -3.4, 10), steel, steel2);
        for (let i = 0; i < 3; i++) { const a = i * TAU / 3; stick(b, Math.cos(a) * 8, -0.6, Math.sin(a) * 8, -Math.cos(a) * 0.74, 0.67, -Math.sin(a) * 0.74, 10.6, 0.14, dark); }
        g.add(T.ico, M(0, 6.6, 0, 0.8, 0.8, 0.8), red);
      });
      d.rotation.order = 'YXZ'; d.position.y = 16; d.rotation.x = 0.7;
      for (let i = 0; i < 4; i++) G.add(T.ico, M(Math.cos(i * 1.57) * 3.9, 0.9, Math.sin(i * 1.57) * 3.9, 0.3, 0.3, 0.3), i % 2 ? red : C(0x7dfff0));
      o.update = t => { d.rotation.y = t * 0.15; };
      col(o, 0, 0, 6.4);
    },
    pods(o, B, G, r) {
      const sh = C(0xe0e4e8), sh2 = C(0xffffff), dark = C(0x3a4048), or = C(0xff8a3a), glow = C(0x7dfff0);
      for (let i = 0; i < 3; i++) {
        const a = i * TAU / 3 + r(), d = i ? 9 + r() * 3 : 0, x = Math.cos(a) * d, z = Math.sin(a) * d, s = i ? 0.75 : 1.1;
        B.add(T.cylT, M(x, 1.6 * s, z, 3.2 * s, 5 * s, 3.2 * s), sh, sh2);
        B.add(T.cap, M(x, 6.6 * s, z, 1.92 * s, 1.4 * s, 1.92 * s), or);
        B.add(T.cyl, M(x, 1 * s, z, 3.3 * s, 0.7 * s, 3.3 * s), dark);
        for (let k = 0; k < 3; k++) { const b = a + k * TAU / 3; stick(B, x + Math.cos(b) * 2.6 * s, 1.6 * s, z + Math.sin(b) * 2.6 * s, Math.cos(b) * 0.6, -0.8, Math.sin(b) * 0.6, 2.7 * s, 0.16, dark); }
        G.add(T.ico, M(x + Math.cos(a + 1) * 2.55 * s, 4.4 * s, z + Math.sin(a + 1) * 2.55 * s, 0.6 * s, 0.6 * s, 0.6 * s), glow);
        col(o, x, z, 3.2 * s);
      }
      B.add(T.cap, M(7, -0.2, -9, 5, 1.2, 4), or, sh2);
    },

    // ----- the gardens of the lotus -----
    stupa(o, B, G, r) {
      const w = C(0xf4f0e8), w2 = C(0xffffff), gold = C(0xffd24a), st = C(0xc8b8a0);
      B.add(T.cyl, M(0, -1, 0, 13, 2.6, 13), st, w); B.add(T.disc, M(0, 1.6, 0, 13, 1, 13), w); B.add(T.cyl, M(0, 1.6, 0, 10.5, 1.4, 10.5), w);
      B.add(T.cap, M(0, 3, 0, 9.5, 8.5, 9.5), w, w2);
      B.add(T.box, M(0, 11.2, 0, 3.4, 2.2, 3.4), w);
      for (let i = 0; i < 7; i++) B.add(T.cyl, M(0, 13.4 + i * 0.9, 0, 2.2 - i * 0.26, 0.6, 2.2 - i * 0.26), gold);
      G.add(T.ico, M(0, 20.5, 0, 0.7, 1, 0.7), gold);
      const fl = [0x3a6ac8, 0xffffff, 0xd8402a, 0x3f9a5a, 0xffd24a];
      for (let k = 0; k < 4; k++) {
        const a = k * TAU / 4 + 0.4, cx = Math.cos(a), cz = Math.sin(a);
        B.add(T.box, M(Math.cos(a - 0.4) * 13.6, 0, Math.sin(a - 0.4) * 13.6, 2.6, 4.6, 2.6, 0, 0.4 - a, 0), st, w);
        for (let j = 1; j < 8; j++) { const u = j / 8; G.add(T.box, M(cx * 14 * u, 19.5 - 16.5 * u - Math.sin(u * Math.PI) * 1.5, cz * 14 * u, 0.9, 0.7, 0.06, 0, -a, 0), C(fl[j % 5])); }
      }
      const g = orb(o, 0xfff0c0, 21, 9); pulse(o, g, 9, 2, 1.2);
      col(o, 0, 0, 11);
    },
    shikhara(o, B, G, r) {
      const st = C(0xc89a6a), st2 = C(0xe8c898), gold = C(0xffd24a), cl = turn(o, r);
      B.add(T.box, M(0, -1, 0, 14, 2.4, 23), C(0xa88458));
      let y = 1.4;
      for (let i = 0; i < 10; i++) { const w = 9 * (1 - Math.pow(i / 10, 1.7) * 0.72); B.add(T.box, M(0, y, -4, w, 2.6, w), i % 2 ? st : st2, i % 2 ? st2 : st); B.add(T.box, M(0, y + 2.3, -4, w + 0.5, 0.3, w + 0.5), st2); y += 2.6; }
      B.add(T.ball, M(0, y + 0.7, -4, 2.2, 0.9, 2.2), st2); G.add(T.cone, M(0, y + 1.4, -4, 0.6, 2.6, 0.6), gold);
      B.add(T.cyl, M(0, y + 3.6, -4, 0.06, 3, 0.06), st); B.add(T.box, M(0.9, y + 5.4, -4, 1.8, 1, 0.06), C(0xd8402a));
      B.add(T.box, M(0, 1.4, 6, 8, 5, 7), st, st2); B.add(T.oct, M(0, 6.4, 6, 6.6, 3, 6.6, 0, Math.PI / 4, 0), st2, st);
      for (const s of [-1, 1]) B.add(T.cyl, M(s * 2.6, 1.4, 9.9, 0.5, 5, 0.5), st2);
      G.add(T.box, M(0, 1.4, 9.56, 2, 3.2, 0.1), C(0xffb060));
      cl(0, -4, 6.2); cl(0, 6, 5);
    },
    lotus(o, B, G, r) {
      const pink = C(0xff7ab8), pink2 = C(0xffe4f2), gold = C(0xffe08a), pad = C(0x3f9a5a);
      G.add(T.disc, M(0, 0.12, 0, 16, 1, 16), C(0x2a78b4));
      for (let i = 0; i < 8; i++) { const a = r() * TAU, d = 9 + r() * 6, s = 1.6 + r() * 1.4; B.add(T.disc, M(Math.cos(a) * d, 0.22, Math.sin(a) * d, s, 1, s), pad); }
      for (let ring = 0; ring < 3; ring++) {
        const n = [10, 8, 6][ring], tl = [1.15, 0.7, 0.3][ring], len = [8.5, 7.8, 6.6][ring];
        for (let i = 0; i < n; i++) B.add(T.cone, M(0, 1.2, 0, 2.5 - ring * 0.3, len, 0.5, tl, i * TAU / n + ring * 0.3, 0), pink, pink2);
      }
      G.add(T.ball, M(0, 2.7, 0, 1.9, 1.4, 1.9), gold);
      const g = orb(o, 0xffe08a, 5, 16); pulse(o, g, 15, 4, 1.3);
      col(o, 0, 0, 3);
    },

    // ----- the shores of the winged horse -----
    temple(o, B, G, r) {
      const m = C(0xf0ece4), m2 = C(0xffffff), sh = C(0xc8c2b8), cl = turn(o, r);
      for (let i = 0; i < 3; i++) B.add(T.box, M(0, -2, 0, 23 - i * 1.4, 2 + i * 0.8, 15 - i * 1.4), sh, m);
      const top = 1.6, cols = [];
      for (let i = 0; i < 6; i++) for (const s of [-1, 1]) cols.push([-8.5 + i * 3.4, s * 4.8]);
      for (const s of [-1, 1]) for (const z of [-1.6, 1.6]) cols.push([s * 8.5, z]);
      for (const [x, z] of cols) { const broken = r() < 0.16, h = broken ? 3 + r() * 4 : 9; B.add(T.cyl, M(x, top, z, 0.75, h, 0.75), m, m2); if (!broken) B.add(T.box, M(x, top + h - 0.5, z, 1.9, 0.5, 1.9), m2); cl(x, z, 1); }
      B.add(T.box, M(0, top + 9, 0, 20, 1.4, 12.4), m, m2);
      for (const s of [-1, 1]) { B.add(T.box, M(0, top + 11.75, s * 3.1, 20.4, 0.5, 6.9, s * 0.42, 0, 0), sh, m); B.add(T.cone, M(s * 9.9, top + 10.4, 0, 0.3, 2.9, 6.2), m2); }
      G.add(T.ico, M(0, top + 2.6, 0, 1, 2.4, 1), C(0xffe08a));
      const g = orb(o, 0xffe08a, top + 3, 9); pulse(o, g, 9, 2, 1.4);
    },
    woodhorse(o, B, G, r) {
      const w = C(0x8a5a34), w2 = C(0xb8845a), dk = C(0x5a3a22), cl = turn(o, r);
      B.add(T.box, M(0, 0.6, 0, 9, 1, 18), dk);
      for (const sx of [-1, 1]) for (const z of [-6, 6]) B.add(T.ico, M(sx * 4.9, 1.6, z, 0.5, 1.9, 1.9), w2);
      for (const sx of [-1, 1]) for (const z of [-4.5, 4.5]) B.add(T.box, M(sx * 2.4, 1.6, z, 1.5, 8, 1.7), w, w2);
      B.add(T.ball, M(0, 12, 0, 4, 3.6, 8), w, w2);
      stick(B, 0, 13, 6, 0, 0.82, 0.57, 8, 1.6, w, w2);
      B.add(T.box, M(0, 18.6, 10.2, 2.4, 2.6, 5.2, 0.5, 0, 0), w2);
      for (const s of [-1, 1]) { B.add(T.cone, M(s * 0.8, 21, 10, 0.4, 1.5, 0.4), w); G.add(T.ico, M(s * 1.22, 19.4, 11.8, 0.12, 0.3, 0.3), C(0x2a2228)); }
      for (let i = 0; i < 6; i++) B.add(T.box, M(0, 13.8 + i * 1.05, 5.2 + i * 0.72, 0.4, 1.7, 1.2, 0.6, 0, 0), dk);
      stick(B, 0, 13, -7.6, 0, -0.75, -0.66, 6, 0.5, dk);
      G.add(T.box, M(4.02, 11, 0, 0.1, 2, 2.6), C(0xffb060));
      cl(0, -4.5, 3.8); cl(0, 4.5, 3.8);
    },
    amphora(o, B, G, r) {
      const clay = C(0xc8683a), clay2 = C(0xe89a6a), blk = C(0x2a2228), cl = turn(o, r);
      B.add(T.cyl, M(0, -0.5, 0, 1.7, 1.6, 1.7), clay);
      B.add(T.ball, M(0, 7, 0, 5, 6.5, 5), clay, clay2); B.add(T.cyl, M(0, 6.2, 0, 5.06, 1.7, 5.06), blk);
      for (let i = 0; i < 9; i++) { const a = i * TAU / 9; G.add(T.box, M(Math.cos(a) * 5.12, 6.5, Math.sin(a) * 5.12, 0.5, 1.1, 0.1, 0, Math.PI / 2 - a, 0), clay2); }
      B.add(T.cyl, M(0, 12.6, 0, 1.7, 3.4, 1.7), clay2); B.add(T.cyl, M(0, 15.8, 0, 2.6, 0.6, 2.6), clay); B.add(T.disc, M(0, 16.4, 0, 2.6, 1, 2.6), blk);
      for (const s of [-1, 1]) B.add(T.arch, M(s * 1.7, 12.2, 0, 2.4, 2.6, 2.4, 0, 0, -s * Math.PI / 2), clay);
      B.add(T.ball, M(9, 1.8, 4, 2.7, 2.7, 4.3, 0, 0.6, 0), clay, clay2);
      G.add(T.disc, M(11.6, 0.15, 7.6, 2.5, 1, 2.5), C(0xffd24a));
      for (let i = 0; i < 6; i++) G.add(T.ico, M(10.6 + r() * 2.4, 0.4, 6.6 + r() * 2.2, 0.3, 0.12, 0.3), C(0xfff0a0));
      cl(0, 0, 5.2); cl(9, 4, 3);
    },

    // ----- the thousand and one nights -----
    palace(o, B, G, r) {
      const w = C(0xf0e4d0), w2 = C(0xfff8ec), teal = C(0x2a9a9a), teal2 = C(0x6ae0d0), gold = C(0xffd24a);
      B.add(T.box, M(0, -1, 0, 20, 9, 16), w, w2);
      B.add(T.cyl, M(0, 8, 0, 5.6, 2, 5.6), w2); B.add(T.ball, M(0, 12.6, 0, 6.2, 5.4, 6.2), teal, teal2); B.add(T.cone, M(0, 16.6, 0, 2.2, 3.6, 2.2), teal2); G.add(T.ico, M(0, 20.9, 0, 0.6, 0.9, 0.6), gold);
      for (const sx of [-1, 1]) {
        B.add(T.ball, M(sx * 6.6, 8.6, 0, 2.7, 2.3, 2.7), teal, teal2);
        for (const sz of [-1, 1]) { const x = sx * 11.5, z = sz * 9.5; B.add(T.cyl, M(x, -1, z, 1.3, 19, 1.3), w, w2); B.add(T.cyl, M(x, 13, z, 1.9, 0.6, 1.9), w); B.add(T.ball, M(x, 19.2, z, 1.7, 1.9, 1.7), teal, teal2); B.add(T.cone, M(x, 20.6, z, 0.5, 2.4, 0.5), gold); col(o, x, z, 1.7); }
      }
      for (const x of [-6, 0, 6]) { G.add(T.box, M(x, -1, 8.05, 2.6, 4.6, 0.1), C(0xffb060)); G.add(T.ico, M(x, 3.6, 8.05, 1.3, 1.6, 0.1), C(0xffb060)); }
      for (let x = -7.5; x <= 7.5; x += 5) col(o, x, 0, 8);
    },
    lamp(o, B, G, r) {
      const br = C(0xd8a030), br2 = C(0xffe08a), dk = C(0x8a5a1a), cl = turn(o, r);
      B.add(T.cylT, M(0, -0.5, 0, 3, 2.4, 3), dk, br);
      B.add(T.ball, M(0, 4.6, 0, 4.4, 3.2, 6.5), br, br2);
      stick(B, 0, 4.6, 4.6, 0, 0.42, 0.9, 7.6, 1.3, br, br2, T.cylT);
      B.add(T.arch, M(0, 5, -5.4, 2.6, 2.6, 2.6, 0, -Math.PI / 2, Math.PI / 2), br2);
      B.add(T.cap, M(0, 7.2, 0, 2.2, 1.6, 2.6), br2); G.add(T.ico, M(0, 9.2, 0, 0.5, 0.7, 0.5), br2);
      const smoke = part(o, (b, g) => { for (let i = 0; i < 9; i++) { const k = i / 8, a = k * 5, s = 0.5 + k * 1.2; g.add(T.ico, M(Math.cos(a) * k * 2.4, k * 10, Math.sin(a) * k * 2.4, s, s, s), [0.5, 0.3, 0.85], [0.8, 0.62, 1]); } });
      smoke.position.set(0, 8.4, 11.6);
      const g2 = orb(o, 0xb07aff, 19, 16, 0, 11.6);
      o.update = t => { smoke.rotation.y = t * 0.8; g2.scale.setScalar(14 + Math.sin(t * 1.8) * 4); };
      cl(0, 0, 5.4);
    },
    tents(o, B, G, r) {
      const cs = [[0xc8402a, 0xf0d0a0], [0x2a6ab8, 0xf0e4c8], [0xd8a030, 0xffffff]];
      for (let i = 0; i < 3; i++) {
        const a = i * TAU / 3 + r() * 0.5, x = Math.cos(a) * 9.5, z = Math.sin(a) * 9.5, s = 0.9 + r() * 0.5;
        B.add(T.cyl, M(x, -0.3, z, 4 * s, 2.4 * s, 4 * s), C(cs[i][1])); B.add(T.cone, M(x, 2.1 * s, z, 4.6 * s, 4.6 * s, 4.6 * s), C(cs[i][0]), C(cs[i][1]));
        G.add(T.ico, M(x, 7 * s, z, 0.4, 0.4, 0.4), C(0xffd24a));
        G.add(T.box, M(x - Math.cos(a) * 4.02 * s, -0.3, z - Math.sin(a) * 4.02 * s, 1.5, 2.2, 0.15, 0, Math.PI / 2 - a, 0), C(0xffb060));
        col(o, x, z, 4 * s);
      }
      const ry = r() * 3; B.add(T.box, M(0, 0.05, 0, 5.4, 0.15, 3.6, 0, ry, 0), C(0xa8303a)); B.add(T.box, M(0, 0.12, 0, 3.8, 0.15, 2.2, 0, ry, 0), C(0xd8a030));
      G.add(T.cone, M(3.8, 0, 3.2, 0.7, 1.9, 0.7), C(0xff8a2a), C(0xffe08a));
      const f = orb(o, 0xff9a4a, 2, 9, 3.8, 3.2);
      o.update = t => f.scale.setScalar(8 + Math.sin(t * 7) * 1.2 + Math.sin(t * 3.1));
    },

    // ----- the jungle of the feathered serpent -----
    sunstone(o, B, G, r) {
      const st = C(0x8a8478), st2 = C(0xb8b0a0), glow = C(0xffb04a), cl = turn(o, r);
      B.add(T.box, M(0, -1, 0, 12, 3, 5), st, st2); B.add(T.box, M(0, 2, 0, 8, 1.4, 3.6), st2);
      B.add(T.ball, M(0, 10.6, 0, 7.4, 7.4, 1.1), st, st2);
      for (const s of [-1, 1]) {
        for (const rad of [6.4, 4.6, 2.8]) G.add(T.ring, M(0, 10.6, s * 1.0, rad, rad, 1.2), glow);
        for (let i = 0; i < 20; i++) { const a = i * TAU / 20; G.add(T.box, M(Math.cos(a) * 5.2, 10.6 + Math.sin(a) * 5.2, s * 1.04, 0.4, 0.8, 0.1, 0, 0, a - Math.PI / 2), glow); }
        B.add(T.ball, M(0, 10.6, s * 0.9, 1.7, 1.7, 0.6), st2);
        for (const e of [-1, 1]) G.add(T.ico, M(e * 0.6, 11, s * 1.5, 0.25, 0.2, 0.1), C(0x2a2228));
      }
      cl(0, 0, 5);
    },
    jaguar(o, B, G, r) {
      const st = C(0x7a8478), st2 = C(0xa8b0a0), moss = C(0x4f9a5a), eye = C(0x7dffb0), cl = turn(o, r);
      for (let i = 0; i < 3; i++) B.add(T.box, M(0, -2, 0, 16 - i * 3.4, 2.6 + i * 1.6, 20 - i * 3.4), st, st2);
      const y0 = 3.8;
      B.add(T.box, M(0, y0, -1, 5, 5.5, 11), st, st2); B.add(T.ball, M(0, y0 + 4, -5, 3.4, 3.4, 3.6), st);
      for (const s of [-1, 1]) B.add(T.box, M(s * 1.9, y0, 6, 1.6, 1.6, 5), st2);
      B.add(T.box, M(0, y0 + 3, 5, 4.6, 5, 4.4), st, st2); B.add(T.box, M(0, y0 + 3.4, 7.4, 3, 2, 1.6), st2);
      for (const s of [-1, 1]) {
        B.add(T.box, M(s * 1.7, y0 + 8, 4.4, 1.2, 1.3, 1), st2); G.add(T.ico, M(s * 1.2, y0 + 6.3, 7.25, 0.42, 0.34, 0.2), eye);
        for (let i = 0; i < 5; i++) B.add(T.ico, M(s * 2.56, y0 + 1 + r() * 3.6, -5 + r() * 9, 0.12, 0.5, 0.5), C(0x3a4038));
      }
      B.add(T.cap, M(0, y0 + 5.5, -2, 2.4, 0.7, 4), moss);
      stick(B, 0, y0 + 1, -6.4, 0.6, 0.2, -0.77, 5, 0.5, st2);
      cl(0, 0, 7.4);
    },

    // ----- the old kingdom of round doors -----
    burrow(o, B, G, r) {
      const grass = C(0x4f9a4a), grass2 = C(0x9ad06a), wood = C(0x6a4a2c), st = C(0x9a9488), cl = turn(o, r);
      B.add(T.cap, M(0, -0.6, 0, 13, 8, 11), grass, grass2);
      B.add(T.box, M(0, -0.5, 8.4, 10, 4.8, 1.8), st, C(0xc8c2b4));
      B.add(T.ball, M(0, 2.2, 9.4, 2.3, 2.3, 0.3), C([0x2a8a4a, 0xd8a030, 0xc8402a, 0x2a6ab8][Math.floor(r() * 4)])); G.add(T.ico, M(0, 2.2, 9.78, 0.22, 0.22, 0.12), C(0xffd24a));
      B.add(T.ring, M(0, 2.2, 9.4, 2.45, 2.45, 2), wood);
      for (const s of [-1, 1]) { G.add(T.ball, M(s * 3.9, 2.6, 9.32, 0.95, 0.95, 0.12), C(0xffd890)); B.add(T.ring, M(s * 3.9, 2.6, 9.32, 1.05, 1.05, 1.6), wood); }
      B.add(T.box, M(-4, 5.6, -1, 1.5, 3.6, 1.5), st);
      const smoke = part(o, b => { for (let i = 0; i < 3; i++) b.add(T.ball, M(i * 0.5, i * 1.8, 0, 0.6 + i * 0.4, 0.6 + i * 0.4, 0.6 + i * 0.4), C(0xd8d8e0), C(0xffffff)); });
      smoke.position.set(-4, 10, -1);
      for (let i = 0; i < 5; i++) B.add(T.ico, M((r() - 0.5) * 1.2, 0.05, 11.6 + i * 1.8, 0.9, 0.12, 0.7), st);
      const fl = [0xfff3a0, 0xffa8d8, 0xffffff, 0xff7a6a];
      for (let i = 0; i < 12; i++) G.add(T.ico, M(-6.6 + i * 1.2 + (Math.abs(i - 5.5) < 1.6 ? (i < 5.5 ? -1.5 : 1.5) : 0), 0.6, 10.6 + r(), 0.26, 0.26, 0.26), C(fl[i % 4]));
      const g2 = orb(o, 0xffd890, 4.4, 6, 2.9, 9.8);
      o.update = t => { smoke.position.x = -4 + Math.sin(t * 0.7) * 0.4; g2.scale.setScalar(6 + Math.sin(t * 4) * 0.5); };
      cl(0, 0, 9.4);
    },
    swordstone(o, B, G, r) {
      const st = C(0x6a7078), st2 = C(0x9aa0a8), steel = C(0xe8f0ff), gold = C(0xffd24a);
      B.add(T.ico, M(0, 1.6, 0, 5.5, 3.6, 4.6, 0.1, r(), 0.1), st, st2); B.add(T.box, M(0, 3.6, 0, 3, 1.6, 2.6), C(0x4a4e58));
      const sw = part(o, (b, g) => { g.add(T.box, M(0, 0, 0, 0.9, 9, 0.22), steel); b.add(T.box, M(0, 9, 0, 3.6, 0.6, 0.6), gold); b.add(T.box, M(0, 9.6, 0, 0.5, 2.4, 0.5), C(0x5a3a24)); g.add(T.ico, M(0, 12.4, 0, 0.6, 0.6, 0.6), gold); });
      sw.position.set(0, 4.4, 0); sw.rotation.z = 0.12;
      for (let i = 0; i < 9; i++) { const a = i * TAU / 9; B.add(T.ico, M(Math.cos(a) * 9, 0.3, Math.sin(a) * 9, 1.1, 0.8, 1.1, r(), r(), r()), st2); }
      const g2 = orb(o, 0xe8f0ff, 10, 12); pulse(o, g2, 11, 3, 1.5);
      col(o, 0, 0, 4.8);
    },

    // ----- the forest of the leshy -----
    henhut(o, B, G, r) {
      const log = C(0x6a4a30), log2 = C(0x8a6a44), roof = C(0x4a3a30), leg = C(0xd8a030), cl = turn(o, r);
      for (const s of [-1, 1]) {
        stick(B, s * 2.2, 9, 0, s * 0.15, -1, 0.35, 5, 0.35, leg); stick(B, s * 2.95, 4.3, 1.65, 0, -1, -0.4, 4.6, 0.3, leg);
        for (const a of [-0.6, 0, 0.6]) stick(B, s * 2.95, 0.1, -0.05, Math.sin(a), 0, Math.cos(a), 2, 0.2, leg, leg, T.cone);
        cl(s * 2.95, 0, 0.9);
      }
      const hut = part(o, (b, g) => {
        b.add(T.box, M(0, 0, 0, 8, 5.5, 7), log, log2);
        for (const s of [-1, 1]) b.add(T.box, M(s * 2.6, 5.2, 0, 6.2, 0.6, 8.4, 0, 0, -s * 0.75), roof, C(0x6a5a44));
        b.add(T.box, M(0, 5.4, 0, 3.6, 2.2, 6.9), log2);
        b.add(T.box, M(0, 0.4, 3.55, 1.7, 3.3, 0.2), C(0x3a2a20)); g.add(T.box, M(-2.6, 2.4, 3.55, 1.2, 1.2, 0.15), C(0xffc070)); g.add(T.box, M(2.6, 2.4, 3.55, 1.2, 1.2, 0.15), C(0xffc070));
        b.add(T.box, M(2.4, 7, -1.5, 1.1, 3, 1.1), C(0x5a5a66));
      });
      hut.position.y = 8.6;
      const g2 = orb(o, 0xffc070, 11, 7, 0, 4.4);
      o.update = t => { hut.position.y = 8.6 + Math.sin(t * 0.9) * 0.25; hut.rotation.z = Math.sin(t * 0.6) * 0.03; g2.scale.setScalar(7 + Math.sin(t * 4) * 0.6); };
    },

    // ----- the savanna of the long necks -----
    baobab(o, B, G, r) {
      const bark = C(0x8a7060), bark2 = C(0xb8a088), leaf = C(0x5f9a3a), leaf2 = C(0x9fc85a);
      B.add(T.cylT, M(0, -2, 0, 7.4, 8, 7.4), bark, bark2); B.add(T.ball, M(0, 8, 0, 6.5, 12, 6.5), bark, bark2);
      for (let i = 0; i < 9; i++) {
        const a = i * TAU / 9 + r() * 0.4, up = 0.5 + r() * 0.5, len = 6 + r() * 5, dx = Math.cos(a) * (1 - up * 0.5), dz = Math.sin(a) * (1 - up * 0.5), l = Math.hypot(dx, up, dz), s = 2.4 + r();
        stick(B, Math.cos(a) * 3, 17, Math.sin(a) * 3, dx, up, dz, len, 0.7, bark2);
        B.add(T.ball, M(Math.cos(a) * 3 + dx / l * len, 17.6 + up / l * len, Math.sin(a) * 3 + dz / l * len, s, 1.4, s), leaf, leaf2);
      }
      G.add(T.ico, M(0, 2.4, 6.6, 1.3, 2.2, 0.3), C(0xffb060));
      col(o, 0, 0, 7.2);
    },
    huts(o, B, G, r) {
      const wall = C(0xc8885a), wall2 = C(0xe8b888), thatch = C(0xb89a4a), thatch2 = C(0xe8d080), paint = [0xc8402a, 0xffffff, 0x2a2a30];
      for (let i = 0; i < 4; i++) {
        const a = i * TAU / 4 + 0.4, x = Math.cos(a) * 10, z = Math.sin(a) * 10, s = 0.85 + r() * 0.4;
        B.add(T.cyl, M(x, -0.3, z, 3.4 * s, 3.4 * s, 3.4 * s), wall, wall2); B.add(T.cyl, M(x, 1.2 * s, z, 3.46 * s, 0.5 * s, 3.46 * s), C(paint[i % 3]));
        B.add(T.cone, M(x, 2.9 * s, z, 4.8 * s, 4.4 * s, 4.8 * s), thatch, thatch2);
        B.add(T.box, M(x - Math.cos(a) * 3.36 * s, -0.3, z - Math.sin(a) * 3.36 * s, 1.5, 2.4 * s, 0.2, 0, Math.PI / 2 - a, 0), C(0x3a2a20));
        col(o, x, z, 3.5 * s);
      }
      B.add(T.ball, M(2.6, 0.6, -1.6, 0.8, 0.9, 0.8), C(0x8a4a2a)); B.add(T.ball, M(-2.2, 0.5, 1.8, 0.6, 0.7, 0.6), C(0xa85a3a));
      G.add(T.cone, M(0, 0, 0, 0.8, 2, 0.8), C(0xff8a2a), C(0xffe08a));
      const f = orb(o, 0xff9a4a, 2, 9);
      o.update = t => f.scale.setScalar(8 + Math.sin(t * 7) * 1.2 + Math.sin(t * 3.1));
    },
    termite(o, B, G, r) {
      const e = C(0xa8583a), e2 = C(0xd88a5a);
      for (let i = 0; i < 4; i++) {
        const a = i * TAU / 4 + r(), d = i ? 6 + r() * 5 : 0, h = i ? 5 + r() * 6 : 15, x = Math.cos(a) * d, z = Math.sin(a) * d;
        B.add(T.cone, M(x, -1, z, h * 0.3, h + 1, h * 0.3, (r() - 0.5) * 0.12, r() * 6, (r() - 0.5) * 0.12), e, e2);
        for (let k = 0; k < 3; k++) B.add(T.cone, M(x + (r() - 0.5) * h * 0.3, -1, z + (r() - 0.5) * h * 0.3, h * 0.14, h * (0.4 + r() * 0.3), h * 0.14), e, e2);
        col(o, x, z, h * 0.26);
      }
    }
  };
}
