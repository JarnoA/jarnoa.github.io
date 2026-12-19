'use strict';
// One wonder for a world: a thing that exists nowhere else. It has no pillar of light until Minni has looked
// out over the land from somewhere high, so it is harder to find than the ordinary places.
// world key -> [name, what is said when it is found]
const WONDERS = {
  home: ['The Sleeping Moon', 'A small moon came down here long ago and went to sleep. It is still warm.'],
  meadow: ['The Hill of a Hundred Burrows', 'Every rabbit in this land was born under this hill. The doors are much too small for Minni.'],
  isles: ['The Singing Shell', 'Put an ear to it, and the sea of every world can be heard at once.'],
  winter: ['The Frozen Wave', 'A wave that froze in the middle of falling. Nobody knows what it was running from.'],
  songs: ['The Great Oak, Felled', 'In the old songs an oak grew so tall that it hid the sun and the moon, until a small man from the sea cut it down. Here it lies.'],
  sands: ['The Two Stone Legs', 'Two legs of stone, and a face in the sand that still looks pleased with itself.'],
  lanterns: ['The Thousand-Lantern Tree', 'Someone hangs a lantern here for every traveller who passes. One of them is new.'],
  lizards: ['The Egg That Has Not Hatched', 'It has been warm for longer than anyone remembers. Sometimes it rocks a little.'],
  fjords: ['The Giants\' Game Board', 'The giants left in the middle of a game. It is still somebody\'s move.'],
  clouds: ['The Stair to the Clouds', 'They say the stair has more steps going up than coming down.'],
  ship: ['The Garden Under Glass', 'Whoever came in the great ship planted one small garden and closed the lid, so that it would keep.'],
  lotus: ['The Step Pond', 'Steps go up, and then steps go down to the water. The water is always exactly this high.'],
  winged: ['The Little Labyrinth', 'A small copy of a famous maze. Somebody left the end of a thread in the middle.']
};
if (typeof LM_LABEL !== 'undefined') for (const k in WONDERS) { LM_LABEL['w_' + k] = 'Wonder'; LM_COLOR['w_' + k] = 0xffe9a0; }

function moreWonders(K) {
  const { T, M, seg, C, part, orb } = K;
  const stick = (b, x, y, z, dx, dy, dz, len, rad, c, c2, t) => { const l = Math.hypot(dx, dy, dz) || 1; seg(b, t || T.cyl, x, y, z, dx / l, dy / l, dz / l, len, rad, c, c2); };
  const col = (o, x, z, r) => o.cols.push(o.info.x + x, o.info.z + z, r);
  const drum = (B, x, y, z, r, h, c, c2) => { B.add(T.cyl, M(x, y, z, r, h, r), c, c2 || c); B.add(T.disc, M(x, y + h, z, r, 1, r), c2 || c); };
  // a square ring of four walls with a flat top
  const ringOf = (B, outer, w, top, c, c2) => {
    const h = top + 2, m = outer / 2 - w / 2;
    for (const s of [-1, 1]) { B.add(T.box, M(0, -2, s * m, outer, h, w), c, c2); B.add(T.box, M(s * m, -2, 0, w, h, outer - w * 2), c, c2); }
  };

  return {
    w_home(o, B, G, r) {
      const moon = C(0xcfd4e4), moon2 = C(0xf6f8ff), dark = C(0xa8aec4);
      B.add(T.ball, M(0, 1.2, 0, 9, 8, 9), moon, moon2);
      for (let i = 0; i < 9; i++) { const a = r() * TAU, e = 0.25 + r() * 0.9, s = 0.8 + r() * 1.4; B.add(T.ico, M(Math.cos(a) * Math.sin(e) * 8.6, 1.2 + Math.cos(e) * 7.7, Math.sin(a) * Math.sin(e) * 8.6, s, 0.3, s, Math.sin(a) * e * 0.9, 0, -Math.cos(a) * e * 0.9), dark); }
      for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + r() * 0.3, d = 11.5 + r() * 2; B.add(T.ico, M(Math.cos(a) * d, 0.2, Math.sin(a) * d, 0.9 + r(), 0.6 + r() * 0.6, 0.9 + r(), r(), r(), r()), C(0x7a8094)); }
      for (let i = 0; i < 7; i++) { const a = r() * TAU, d = 10 + r() * 3; G.add(T.ico, M(Math.cos(a) * d, 0.5 + r() * 2.5, Math.sin(a) * d, 0.14, 0.14, 0.14), C(0xdfe8ff)); }
      const g = orb(o, 0xdfe8ff, 5, 34);
      o.update = t => g.scale.setScalar(32 + Math.sin(t * 0.5) * 5);   // it breathes
      col(o, 0, 0, 8.6);
    },
    w_meadow(o, B, G, r) {
      const turf = C(0x5aa860), turf2 = C(0xbfe89a), door = C(0x6a4a34), glow = C(0xffd890);
      for (let i = 0; i < 5; i++) {
        const rad = 15 - i * 2.7, y = i ? i * 1.3 : -2, h = i ? 1.3 : 3.3;
        drum(B, 0, y, 0, rad, h, i % 2 ? turf : C(0x4f9a5a), turf2);
        const n = 12 - i * 2;
        for (let k = 0; k < n; k++) {
          const a = k * TAU / n + i * 0.4 + r() * 0.2, cx = Math.cos(a), cz = Math.sin(a);
          B.add(T.cyl, M(cx * (rad + 0.02), y + h - 1.15, cz * (rad + 0.02), 0.42, 0.84, 0.42, Math.PI / 2, -a + Math.PI / 2, 0), door);
          G.add(T.ico, M(cx * (rad + 0.3), y + h - 0.1, cz * (rad + 0.3), 0.1, 0.1, 0.1), glow);
        }
      }
      B.add(T.cyl, M(0, 6.5, 0, 0.12, 3.4, 0.12), door);
      for (const s of [-1, 1]) B.add(T.box, M(s * 0.3, 9.6, 0, 0.3, 1.6, 0.1, 0, 0, -s * 0.2), C(0xf4eee4));
      B.add(T.ico, M(0, 9.5, 0, 0.5, 0.45, 0.4), C(0xf4eee4));
      const g = orb(o, 0xffe9a0, 8, 9); o.update = t => g.scale.setScalar(9 + Math.sin(t * 1.3) * 1.5);
    },
    w_isles(o, B, G, r) {
      const sh = C(0xf6dccc), sh2 = C(0xffb0a0), rock = C(0x5a606c);
      B.add(T.ico, M(0, -0.5, 0, 12, 3, 10, 0, r() * 6, 0), rock, C(0x8a909c));
      for (let i = 0; i < 11; i++) {
        const a = i * 0.8, q = 6.2 * Math.pow(0.82, i), rr = 5.5 * Math.pow(0.86, i);
        B.add(T.ball, M(Math.cos(a) * rr, 3 + q * 0.75 + i * 1.25, Math.sin(a) * rr, q, q * 0.95, q), i % 2 ? sh : sh2, i % 2 ? sh2 : sh);
      }
      B.add(T.cone, M(8.5, 4.4, -1.5, 3.4, 9, 3.4, 0, 0, -1.45), sh, sh2);
      G.add(T.ico, M(6.4, 4.8, -1.2, 1.6, 2.2, 2.2), C(0xffd0e8));
      const g = orb(o, 0xffc8e0, 6, 16, 7, -1.2); o.update = t => g.scale.setScalar(15 + Math.sin(t * 0.9) * 3);
      o.hum = 1; col(o, 0, 0, 7.5);
    },
    w_winter(o, B, G, r) {
      const ice = C(0x9ad0f0), ice2 = C(0xf2fbff), R = 10;
      for (let i = 0; i < 12; i++) {
        const th = -1.35 + i * 0.36, y = R + R * Math.sin(th), z = R * Math.cos(th), w = 30 - Math.abs(i - 5) * 0.8;
        B.add(T.box, M(0, y, z, w, 1.4 - i * 0.05, 4.2, -(th + Math.PI / 2), 0, 0), i % 2 ? ice : C(0xb8e0f8), ice2);
        if (i > 7) for (let k = -4; k <= 4; k++) if (r() < 0.6) B.add(T.cone, M(k * 3.1 + r(), y - 0.2, z + (r() - 0.5), 0.35, -(1.5 + r() * 3), 0.35), ice2);
      }
      for (let k = -5; k <= 5; k++) B.add(T.ico, M(k * 2.7, 0.3, 11 + r() * 2, 1.3 + r(), 0.9 + r(), 1.3 + r(), r(), r(), r()), ice2);
      for (let k = 0; k < 9; k++) G.add(T.oct, M((r() - 0.5) * 24, 1 + r() * 14, 4 + r() * 5, 0.14, 0.4, 0.14), C(0xdff6ff));
      const g = orb(o, 0xbfe8ff, 9, 22, 0, 3); o.update = t => g.scale.setScalar(21 + Math.sin(t * 0.7) * 3);
      o.group.rotation.y = r() * TAU;
    },
    w_songs(o, B, G, r) {
      const bark = C(0x4a3828), bark2 = C(0x7a5c40), wood = C(0xd8b888), leaf = C(0x4f8a4a);
      drum(B, 0, -2, 0, 7.5, 6.5, bark, bark2); B.add(T.disc, M(0, 4.52, 0, 6.7, 1, 6.7), wood);
      for (let i = 1; i < 5; i++) G.add(T.ring, M(0, 4.56, 0, i * 1.45, i * 1.45, 0.25, Math.PI / 2, 0, 0), C(0xb08a58));
      for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + r() * 0.3; B.add(T.cone, M(Math.cos(a) * 8, -1, Math.sin(a) * 8, 2.4, 6, 2.4, Math.sin(a) * -1.0, 0, Math.cos(a) * 1.0), bark); }
      // roots that can be climbed like steps
      B.add(T.box, M(0, -2, 9.6, 4.4, 3.3, 3), bark2); B.add(T.box, M(0, -2, 7.6, 4, 4.7, 2.2), bark);
      // the trunk where it fell
      stick(B, 10, 5.2, 0, 1, 0.02, 0.12, 52, 5.6, bark, bark2);
      for (let i = 0; i < 6; i++) { const d = 22 + i * 6, a = (i % 2 ? 1 : -1) * (0.8 + r() * 0.5); stick(B, 10 + d, 6, d * 0.12, 0.3, Math.cos(a), Math.sin(a), 10 + r() * 7, 0.9, bark2, bark); if (i > 1) B.add(T.ball, M(10 + d + 3, 6 + Math.cos(a) * 12, d * 0.12 + Math.sin(a) * 12, 5, 3.4, 5), leaf, C(0x9ac870)); }
      for (let i = 0; i < 10; i++) G.add(T.ico, M(12 + r() * 46, 0.4, (r() - 0.5) * 16 + 3, 0.28, 0.36, 0.28), C(0xffd27a));
      const g = orb(o, 0xffe0a0, 7, 12); o.update = t => g.scale.setScalar(12 + Math.sin(t * 1.1) * 2);
      o.group.rotation.y = r() * TAU;
    },
    w_sands(o, B, G, r) {
      const st = C(0xc8a06a), st2 = C(0xf0d8a8), sh = C(0xa8845a);
      B.add(T.box, M(0, -2, 0, 22, 4.4, 15), sh, st);
      for (const s of [-1, 1]) {
        B.add(T.box, M(s * 5, 2.4, 2.6, 5.2, 2.2, 9), st, st2);
        B.add(T.cylT, M(s * 5, 2.4, -1, 3.1, 17, 3.1), st, st2);
        B.add(T.ball, M(s * 5, 19.6, -0.6, 2.9, 2.2, 3.1), st2);
        B.add(T.cylT, M(s * 5, 20.6, -1.2, 3.3, s > 0 ? 7 : 3.5, 3.5), st, st2);
        for (let k = 0; k < 5; k++) B.add(T.ball, M(s * 5 + (k - 2) * 0.95, 4.5, 6.9, 0.55, 0.5, 0.8), st2);
      }
      // the face, half under the sand
      B.add(T.ball, M(17, 1.2, 11, 5.4, 6.4, 5.2, 0.5, 0.7, 0.3), st, st2);
      B.add(T.box, M(14.6, 4.6, 14.2, 1.4, 2.6, 1.6, 0.5, 0.7, 0.3), st);
      for (const s of [-1, 1]) G.add(T.ico, M(15.2 + s * 1.5, 6.4, 13.4 - s * 1.2, 0.5, 0.28, 0.3, 0, 0.7, 0), C(0x3a2a20));
      B.add(T.box, M(14.2, 2.9, 14.9, 2.2, 0.35, 0.5, 0.4, 0.7, 0.42), sh);
      B.add(T.ball, M(-15, 0.6, 9, 3.2, 1.6, 2.4, 0, 0.4, 0), st, st2);
      for (let k = 0; k < 4; k++) stick(B, -15 + k * 1.2 - 2, 1.2, 10.5, 0.2, 0.25, 1, 3.4, 0.5, st2);
      const g = orb(o, 0xffe08a, 12, 10); o.update = t => g.scale.setScalar(10 + Math.sin(t * 1.2) * 2);
      o.group.rotation.y = r() * TAU;
    },
    w_lanterns(o, B, G, r) {
      const bark = C(0x4a3038), bark2 = C(0x7a5058), cols = [C(0xffa040), C(0xff7a5a), C(0xffd27a), C(0xff9ac0)];
      B.add(T.cylT, M(0, -2, 0, 3.4, 22, 3.4), bark, bark2);
      for (let i = 0; i < 9; i++) {
        const a = i * TAU / 9 + r() * 0.4, y = 13 + r() * 7, len = 13 + r() * 8, dy = 0.25 + r() * 0.25;
        stick(B, 0, y, 0, Math.cos(a), dy, Math.sin(a), len, 0.8, bark2, bark, T.cylT);
        const n = 12 + Math.floor(r() * 4);
        for (let k = 0; k < n; k++) {
          const d = 3 + (k / n) * (len - 3), l = Math.hypot(1, dy), hx = Math.cos(a) * d / l + (r() - 0.5) * 3, hz = Math.sin(a) * d / l + (r() - 0.5) * 3, top = y + dy * d / l, drop = 1.5 + r() * 9;
          B.add(T.cyl, M(hx, top - drop, hz, 0.03, drop, 0.03), bark);
          G.add(T.cyl, M(hx, top - drop - 0.9, hz, 0.36, 0.9, 0.36), cols[(i + k) % 4], C(0xfff0c0));
        }
      }
      for (let i = 0; i < 6; i++) { const a = i * TAU / 6; B.add(T.cone, M(Math.cos(a) * 3.2, -1, Math.sin(a) * 3.2, 1.6, 5, 1.6, Math.sin(a) * -0.9, 0, Math.cos(a) * 0.9), bark); }
      const g = orb(o, 0xffb060, 11, 44); o.update = t => g.scale.setScalar(42 + Math.sin(t * 0.8) * 5);
    },
    w_lizards(o, B, G, r) {
      const twig = C(0x6a4a34), twig2 = C(0x9a7a54);
      for (let i = 0; i < 26; i++) { const a = i * TAU / 26, d = 9.5 + r() * 1.5; stick(B, Math.cos(a) * d, 0.2 + r() * 1.6, Math.sin(a) * d, -Math.sin(a) + (r() - 0.5) * 0.6, (r() - 0.5) * 0.4, Math.cos(a) + (r() - 0.5) * 0.6, 6 + r() * 3, 0.4, i % 2 ? twig : twig2); }
      B.add(T.cap, M(0, -0.6, 0, 10, 1.6, 10), C(0x8a6a44), C(0xc8a878));
      const egg = part(o, (b, g) => {
        b.add(T.ball, M(0, 8.4, 0, 6.4, 9.4, 6.4), C(0xe8dcc0), C(0xfff6e4));
        for (let i = 0; i < 14; i++) { const a = r() * TAU, e = 0.5 + r() * 2, q = 0.5 + r() * 0.7; b.add(T.ico, M(Math.cos(a) * Math.sin(e) * 6.2, 8.4 + Math.cos(e) * 9.1, Math.sin(a) * Math.sin(e) * 6.2, q, q, q), C(0xb89a7a)); }
        for (let i = 0; i < 6; i++) g.add(T.box, M(Math.sin(i * 1.3) * 0.8, 8 + i * 1.25, 6.2 - Math.abs(i - 2.5) * 0.22, 0.3, 1.5, 0.2, 0, 0, i % 2 ? 0.6 : -0.6), C(0xffd27a));
      });
      const g = orb(o, 0xffc070, 9, 20, 0, 4);
      o.update = t => { const k = Math.max(0, Math.sin(t * 0.37)) * Math.max(0, Math.sin(t * 0.11)); egg.rotation.z = Math.sin(t * 5) * 0.03 * k; g.scale.setScalar(19 + Math.sin(t * 1.4) * 3); };
      col(o, 0, 0, 6.2);
    },
    w_fjords(o, B, G, r) {
      const st = C(0x6a7078), st2 = C(0x9aa0a8), dk = C(0x3a4048), lt = C(0xd8dce0), N = 8, S = 3.8;
      B.add(T.box, M(0, -2, 0, N * S + 2, 3.2, N * S + 2), st, st2);
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) B.add(T.box, M((i - 3.5) * S, 1.2, (j - 3.5) * S, S * 0.94, 0.12, S * 0.94), (i + j) % 2 ? dk : lt);
      const piece = (i, j, h, c, c2, king, down) => {
        const x = (i - 3.5) * S, z = (j - 3.5) * S;
        if (down) { stick(B, x, 2.1, z, 1, 0, 0.3, h, 1.05, c, c2, T.cylT); B.add(T.ball, M(x + h, 2.1, z + h * 0.3, 1, 1, 1), c2); return; }
        B.add(T.cyl, M(x, 1.3, z, 1.5, 0.6, 1.5), c); B.add(T.cylT, M(x, 1.9, z, 1.15, h, 1.15), c, c2); B.add(T.ball, M(x, 2.3 + h, z, 0.95, 0.95, 0.95), c2);
        if (king) for (let k = 0; k < 5; k++) G.add(T.oct, M(x + Math.cos(k * 1.257) * 0.75, 3.3 + h, z + Math.sin(k * 1.257) * 0.75, 0.18, 0.5, 0.18), C(0xffd24a));
        col(o, x, z, 1.5);
      };
      const red = C(0xa8483a), red2 = C(0xd88a6a), pale = C(0xd8d0bc), pale2 = C(0xf6f0e0);
      piece(3, 4, 6, pale, pale2, true); piece(2, 4, 3.6, pale, pale2); piece(4, 3, 3.6, pale, pale2); piece(3, 5, 3.6, pale, pale2); piece(5, 5, 3.6, pale, pale2, false, true);
      piece(0, 3, 3.6, red, red2); piece(3, 0, 3.6, red, red2); piece(7, 4, 3.6, red, red2); piece(4, 7, 3.6, red, red2); piece(1, 6, 3.6, red, red2); piece(6, 1, 3.6, red, red2); piece(6, 6, 3.6, red, red2, false, true);
      const g = orb(o, 0xffe9a0, 10, 9, (3 - 3.5) * S, (4 - 3.5) * S); o.update = t => g.scale.setScalar(9 + Math.sin(t * 1.2) * 1.5);
      o.group.rotation.y = r() * TAU;
    },
    w_clouds(o, B, G, r) {
      const st = C(0x8a8e96), st2 = C(0xc0c4cc), red = C(0xc8402a), roof = C(0x3a5a4a), cloud = C(0xf4f6fa), cloud2 = C(0xffffff), N = 44, RISE = 0.66;
      B.add(T.cylT, M(0, -2, 0, 4.6, N * RISE + 2, 4.6), st, st2);
      for (let i = 0; i < N; i++) { const a = i * 0.31; B.add(T.box, M(Math.cos(a) * 6.3, i * RISE, Math.sin(a) * 6.3, 4.6, RISE, 2.9, 0, -a, 0), i % 2 ? st2 : st); }
      const top = N * RISE;
      drum(B, 0, top - 0.2, 0, 8.6, 0.9, st, st2);
      for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + 0.4; B.add(T.cyl, M(Math.cos(a) * 3.2, top + 0.7, Math.sin(a) * 3.2, 0.3, 4.2, 0.3), red); }
      B.add(T.oct, M(0, top + 5.6, 0, 6.2, 1.9, 6.2, 0, Math.PI / 4, 0), roof, C(0x5a8a6a)); G.add(T.ico, M(0, top + 8, 0, 0.5, 0.7, 0.5), C(0xffd24a));
      const puffs = part(o, b => { for (let i = 0; i < 16; i++) { const a = i * TAU / 16 + r() * 0.3, d = 10.5 + r() * 5, q = 3 + r() * 3; b.add(T.ball, M(Math.cos(a) * d, top - 2.5 + r() * 2.5, Math.sin(a) * d, q, q * 0.55, q), cloud, cloud2); } });
      const g = orb(o, 0xffe9a0, top + 3, 10);
      o.update = t => { puffs.rotation.y = t * 0.03; g.scale.setScalar(10 + Math.sin(t * 1.2) * 2); };
    },
    w_ship(o, B, G, r) {
      const steel = C(0x8a94a0), steel2 = C(0xd0d8e0), soil = C(0x4a8a52), soil2 = C(0x8ad070);
      drum(B, 0, -2, 0, 10.4, 3, steel, steel2); B.add(T.disc, M(0, 1.06, 0, 9.4, 1, 9.4), soil);
      for (let i = 0; i < 8; i++) { const a = r() * TAU, d = r() * 6.5, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 1.6 + r() * 2.6; B.add(T.cyl, M(x, 1, z, 0.16, h, 0.16), C(0x6a4a34)); B.add(T.ball, M(x, 1 + h + 0.7, z, 1.1 + r(), 1 + r(), 1.1 + r()), i % 2 ? soil : C(0x3f9a8a), soil2); }
      for (let i = 0; i < 22; i++) { const a = r() * TAU, d = r() * 8.4; G.add(T.ico, M(Math.cos(a) * d, 1.3, Math.sin(a) * d, 0.16, 0.2, 0.16), C([0xfff3a0, 0xffa8d8, 0x9adfff][i % 3])); }
      for (let i = 0; i < 12; i++) { const a = i * TAU / 12; G.add(T.box, M(Math.cos(a) * 10.42, 0.2, Math.sin(a) * 10.42, 0.5, 0.3, 0.1, 0, -a + Math.PI / 2, 0), C(0x7dfff0)); }
      const dome = new THREE.Mesh(new THREE.SphereGeometry(9.6, 20, 10, 0, TAU, 0, Math.PI / 2), new THREE.MeshPhongMaterial({ color: 0xcfefff, transparent: true, opacity: 0.22, shininess: 120, specular: 0xffffff, side: THREE.DoubleSide, depthWrite: false }));
      dome.material.userData.own = true; dome.position.y = 1; o.group.add(dome);
      const g = orb(o, 0xbfffe0, 4, 14); o.update = t => g.scale.setScalar(14 + Math.sin(t * 0.9) * 2);
      col(o, 0, 0, 10);
    },
    w_lotus(o, B, G, r) {
      const st = C(0xb89a7a), st2 = C(0xe8d4b0), st3 = C(0xa08462);
      B.add(T.box, M(0, -2, 0, 38, 3.2, 38), st3, st);
      ringOf(B, 33.2, 2.4, 2.4, st, st2); ringOf(B, 28.4, 2.4, 3.6, st3, st2); ringOf(B, 23.6, 2.4, 2.4, st, st2);
      G.add(T.box, M(0, 1.22, 0, 18.8, 0.2, 18.8), C(0x3aa8b8));
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8; G.add(T.cone, M(Math.cos(a) * 1.3, 1.5, Math.sin(a) * 1.3, 0.9, 2.4, 0.5, Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8), C(0xff9ac8), C(0xffe0f0)); }
      G.add(T.ico, M(0, 2.3, 0, 0.7, 0.7, 0.7), C(0xffe08a));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { B.add(T.box, M(sx * 13, 3.6, sz * 13, 1.6, 3, 1.6), st2); G.add(T.oct, M(sx * 13, 7.4, sz * 13, 0.6, 0.9, 0.6), C(0xffd27a)); }
      const g = orb(o, 0xffb0d8, 3.4, 10); o.update = t => g.scale.setScalar(10 + Math.sin(t * 1.1) * 2);
      o.group.rotation.y = r() * TAU;
    },
    w_winged(o, B, G, r) {
      const st = C(0xe8e2d4), st2 = C(0xffffff), sh = C(0xc0b8a8), N = 7, S = 3.7, H = 4.4, half = N * S / 2;
      B.add(T.box, M(0, -2, 0, N * S + 3, 2.15, N * S + 3), sh, C(0xd8d0c0));
      // a maze with one way to the middle, different at every such place
      const seen = [], east = [], south = [], id = (i, j) => j * N + i, stack = [[3, 6]];
      for (let k = 0; k < N * N; k++) { east.push(true); south.push(true); }
      seen[id(3, 6)] = true;
      while (stack.length) {
        const [i, j] = stack[stack.length - 1], opts = [];
        if (i > 0 && !seen[id(i - 1, j)]) opts.push([i - 1, j]); if (i < N - 1 && !seen[id(i + 1, j)]) opts.push([i + 1, j]);
        if (j > 0 && !seen[id(i, j - 1)]) opts.push([i, j - 1]); if (j < N - 1 && !seen[id(i, j + 1)]) opts.push([i, j + 1]);
        if (!opts.length) { stack.pop(); continue; }
        const [a, b] = opts[Math.floor(r() * opts.length)];
        if (a > i) east[id(i, j)] = false; else if (a < i) east[id(a, b)] = false; else if (b > j) south[id(i, j)] = false; else south[id(a, b)] = false;
        seen[id(a, b)] = true; stack.push([a, b]);
      }
      const wall = (x, z, alongX) => B.add(T.box, M(x, 0, z, alongX ? S + 0.8 : 0.8, H, alongX ? 0.8 : S + 0.8), st, st2);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const x = -half + (i + 0.5) * S, z = -half + (j + 0.5) * S;
        if (east[id(i, j)] && i < N - 1) wall(x + S / 2, z, false);
        if (south[id(i, j)] && j < N - 1) wall(x, z + S / 2, true);
        if (i === 0) wall(-half, z, false); if (i === N - 1) wall(half, z, false);
        if (j === 0) wall(x, -half, true); if (j === N - 1 && i !== 3) wall(x, half, true);
      }
      G.add(T.ico, M(0, 1.1, 0, 0.8, 0.8, 0.8), C(0xffd24a));
      for (let k = 0; k < 9; k++) G.add(T.ico, M(Math.sin(k * 0.9) * 0.5, 0.25, half - S * 0.5 + k * 0.9, 0.12, 0.12, 0.3), C(0xffd24a));
      const g = orb(o, 0xffe08a, 2, 8); o.update = t => g.scale.setScalar(8 + Math.sin(t * 1.5) * 1.5);
      o.group.rotation.y = r() * TAU;
    }
  };
}
