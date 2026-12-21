'use strict';
// Places with something more. At about one place in four a small button appears above Bark while Minni stands
// there: Look, Climb, Enter, Remember, Listen ... It goes away when she walks on. Nothing can be won or lost in it.
//   k: scope  - the view goes to the eyepiece and looks at what the thing points to
//      top    - the view climbs to the top and turns once round
//      room   - Minni is shown inside (v: which room, p: its colours)
//      past   - for a moment the place is shown as it once was
//      tune   - it plays, or is listened to
//      now    - something small happens there and then
const MORE = {};
(function () {
  const add = (keys, def) => keys.split(' ').forEach(k => { MORE[k] = def; });
  add('o_scope', { w: 'Look', k: 'scope' });
  add('w_reel', { w: 'Climb in', k: 'cannon', to: 'moon', say: 'Minni climbs in. So does everybody else. It is dark, and somebody is counting backwards.' });
  add('w_moon', { w: 'Climb in', k: 'cannon', to: 'back', say: 'Everybody climbs in. The moon folk light the fuse very politely.' });
  add('tower lighthouse tallpagoda windmill t_rapunzel', { w: 'Climb', k: 'top' });
  add('t_beanstalk', { w: 'Climb', k: 'top', high: 34, say: 'Above the clouds the stalk goes on. Minni stops here. A dog knows when a thing is somebody else\'s story.' });

  add('pagoda', { w: 'Enter', k: 'room', v: 'temple', p: { wall: 0x8a3a2a, floor: 0x5a3a26, trim: 0x2a2a30, rug: 0xe8dcc0, flower: 0xf4c8d4 }, say: 'Dark wood, one lamp, and the smell of old rain.' });
  add('temple', { w: 'Enter', k: 'room', v: 'temple', p: { wall: 0xf0ece4, floor: 0xcfc8ba, trim: 0xe8e4dc, rug: 0x3a5a9a, flower: 0xf0f0f0 }, say: 'Marble, and a bowl of fire nobody seems to tend.' });
  add('pyramid pyramids', { w: 'Enter', k: 'room', v: 'tomb', say: 'A long way in, a painted room. Everything a king might need, and a cat to guard it.' });
  add('igloo', { w: 'Enter', k: 'room', v: 'home', p: { wall: 0xdcecf4, floor: 0xc4dcea, wood: 0x9ab8c8, cloth: 0xc8a070, fire: 'lamp', bed: 0xe8e0d0 }, say: 'Warmer than it looks. Furs, a small lamp, and the wind kept outside.' });
  add('burrow', { w: 'Enter', k: 'room', v: 'home', p: { wall: 0xe0c898, floor: 0x9a6a42, wood: 0x6a4226, cloth: 0x4a7a4a, fire: 'hearth', bed: 0xc04a3a, round: 1 }, say: 'A round room, a fire, a chair by it. Somebody has just gone out and means to come back.' });
  add('huts', { w: 'Enter', k: 'room', v: 'home', p: { wall: 0xc08a5a, floor: 0xa87848, wood: 0x6a4226, cloth: 0xd0a040, fire: 'centre', bed: 0xb86a3a }, say: 'Mats, tall pots, and the fire in the middle where a fire belongs.' });
  add('henhut t_babayaga', { w: 'Enter', k: 'room', v: 'home', p: { wall: 0x4a3a30, floor: 0x3a2c24, wood: 0x2a2018, cloth: 0x7a2a2a, fire: 'stove', bed: 0x6a5a7a, herbs: 1 }, say: 'A great stove, herbs hung to dry, and a broom that was not there a moment ago.' });
  add('t_gingerbread', { w: 'Enter', k: 'room', v: 'home', p: { wall: 0xb87a4a, floor: 0x8a5a36, wood: 0xf4f0f0, cloth: 0xe86a8a, fire: 'stove', bed: 0xf4c0d0, sweets: 1 }, say: 'Even the table is sweet. Minni is polite about it for almost a whole breath.' });
  add('t_ozhouse', { w: 'Enter', k: 'room', v: 'home', p: { wall: 0x9a9a92, floor: 0x7a7468, wood: 0x6a6258, cloth: 0x6a8ab0, fire: 'lamp', bed: 0x9ab0d0 }, say: 'A bed, a lamp, a window. Everything a little out of place, as after a long flight.' });
  add('tents', { w: 'Enter', k: 'room', v: 'home', p: { wall: 0xb8442e, floor: 0x7a3a2a, wood: 0x6a4226, cloth: 0x2a6a8a, fire: 'lamp', bed: 0xe0b040, rugs: 1 }, say: 'Carpets on carpets, a brass lamp, and tea still warm.' });
  add('moonhome', { w: 'Enter', k: 'room', v: 'home', p: { wall: 0xb8c0d8, floor: 0x7a8098, wood: 0x9aa0b8, cloth: 0x7ad8b8, fire: 'lamp', bed: 0xdfe8ff, round: 1 }, say: 'A round room where everything is a little too low. Six small cups are set out, and one bowl on the floor.' });
  add('sauna', { w: 'Enter', k: 'room', v: 'sauna', say: 'Somebody has left the stove hot. The steam goes up, and for a while nothing needs doing.' });
  add('meadhall', { w: 'Enter', k: 'room', v: 'hall', p: { wall: 0x5a4030, floor: 0x4a3828, trim: 0x8a2a22, seat: 0x6a4a30, ice: 0 }, say: 'A long fire, long tables, shields on the wall. The singing has only just stopped.' });
  add('icepalace', { w: 'Enter', k: 'room', v: 'hall', p: { wall: 0xbfe4f4, floor: 0x9cc8e0, trim: 0x6ab0e0, seat: 0xe0f4ff, ice: 1 }, say: 'A hall of ice with a light of its own. The throne is empty and very cold to sit by.' });
  add('palace', { w: 'Enter', k: 'room', v: 'hall', p: { wall: 0x2a6a9a, floor: 0xe8dcc0, trim: 0xe0b040, seat: 0xb03a5a, ice: 0, pool: 1 }, say: 'Blue tiles, a pool in the floor, and cushions for a hundred guests.' });
  add('t_nautilus', { w: 'Enter', k: 'room', v: 'sub', say: 'Brass, red velvet, an organ. Outside the round window the fish go by and do not look in.' });
  add('saucer pods', { w: 'Enter', k: 'room', v: 'craft', say: 'Small lights that still blink, and a seat made for somebody with more knees.' });

  add('skeleton', { w: 'Remember', k: 'past', say: 'Before the bones: it walked here, slow as weather, and ate the tops of the trees.' });
  add('ship', { w: 'Remember', k: 'past', say: 'Before the sand: there was sea here, and she sailed on it.' });
  add('head', { w: 'Remember', k: 'past', say: 'Before it fell: the face had a body, and people climbed the hill to ask it things.' });
  add('robot', { w: 'Remember', k: 'past', say: 'Before it slept: it carried water to every garden in the valley, and was thanked each evening.' });
  add('o_boots', { w: 'Remember', k: 'past', up: 1, say: 'Before: somebody stood in them. Somebody tall.' });
  add('o_door', { w: 'Remember', k: 'past', say: 'Before: there was a house behind the door. The house went. The door did not want to.' });
  add('circle', { w: 'Remember', k: 'past', say: 'Before: once a year they came with a fire and walked the ring until morning.' });
  add('castle', { w: 'Remember', k: 'past', say: 'Before the ivy: banners, a kitchen that never went cold, and a dog asleep in the gate.' });

  add('o_piano', { w: 'Play', k: 'tune', tune: 'piano', say: 'Minni walks along the keys. It is not bad. It is not good either.' });
  add('kantele t_kantele', { w: 'Listen', k: 'tune', tune: 'kantele', say: 'The wind goes over the strings and finds an old tune in them.' });
  add('o_clock', { w: 'Listen', k: 'tune', tune: 'clock', say: 'It strikes. Not the right hour, but a good one.' });
  add('dish', { w: 'Listen', k: 'tune', tune: 'space', say: 'The dish is still listening. Something very far away is still talking.' });
  add('t_bremen', { w: 'Listen', k: 'tune', tune: 'bremen', say: 'The four of them sing. Minni joins in, which makes five.' });
  add('t_piper', { w: 'Listen', k: 'tune', tune: 'pipe', say: 'The pipe plays by itself. Minni\'s feet want to follow it. Minni does not let them.' });

  add('o_bed', { w: 'Sleep', k: 'now', f: 'sleep' });
  add('t_drinkme', { w: 'Drink', k: 'now', f: 'drink' });
  add('t_timemachine', { w: 'Pull the lever', k: 'now', f: 'lever' });
  add('o_mirror', { w: 'Look', k: 'now', f: 'mirror' });
  add('lamp t_lamp', { w: 'Rub', k: 'now', f: 'rub' });
  add('o_books', { w: 'Read', k: 'now', f: 'read' });
  add('well', { w: 'Look down', k: 'now', f: 'well' });
})();

function makeMore(A) {
  const { scene, camera, W, P, who, hint, Sfx, save } = A;
  const $ = id => document.getElementById(id);
  const btn = $('more'), veil = $('veil'), scopeEl = $('scope'), hud = $('hud'), canvas = $('c');
  const TAU = Math.PI * 2, V = new THREE.Vector3(), V2 = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), M4 = new THREE.Matrix4();
  // the drawing kit of the story places; it is ready once the world has been set up
  const KT = () => (typeof moreTales === 'function' && moreTales.kit) || null;
  const kit = { draw: fn => KT().draw(fn), beast: (f, c, p) => KT().beast(f, c, p), fig: (f, c, p) => KT().fig(f, c, p), bird: (f, c, p) => KT().bird(f, c, p) };
  let cur = null, near = null, scanT = 0, size = 1, sizeWant = 1, sizeT = 0, lastErr = null;
  if (!save.more) save.more = {};

  let said = '';
  const say = (t, s) => { if (t) { said = t; hint(t, s || Math.max(8, Math.min(20, t.length / 12))); } };
  const dims = o => {   // how wide and tall the thing is, from its solid parts only
    const b = new THREE.Box3(), bb = new THREE.Box3(); let any = false;
    o.group.updateMatrixWorld(true);
    o.group.traverse(n => { if (n.isMesh && n.geometry) { if (!n.geometry.boundingBox) n.geometry.computeBoundingBox(); bb.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld); if (isFinite(bb.max.y)) { b.union(bb); any = true; } } });
    if (!any) return { w: 8, h: 6, y: o.group.position.y };
    return { w: Math.max(4, Math.min(60, Math.max(b.max.x - b.min.x, b.max.z - b.min.z))), h: Math.max(2, Math.min(80, b.max.y - o.group.position.y)), y: o.group.position.y };
  };
  const drop = g => { if (!g) return; if (g.parent) g.parent.remove(g); g.traverse(n => { if (n.geometry) n.geometry.dispose(); }); };
  const draw = fn => kit.draw(fn);

  // ---------- rooms ----------
  // Every room is 11 by 11 and 6 high, drawn around its own middle; Minni sits at the middle and the view walks round her.
  const BRASS = 0xd8a840, FLAME = 0xffc860, EMBER = 0xff7a30, DARK = 0x2a2630;
  function shell(f, wall, floor, top) {
    f.bx(floor, 0, -0.5, 0, 11.4, 0.5, 11.4); f.bx(top || wall, 0, 6, 0, 11.4, 0.4, 11.4);
    f.bx(wall, 0, 0, -5.7, 11.4, 6, 0.4); f.bx(wall, 0, 0, 5.7, 11.4, 6, 0.4); f.bx(wall, -5.7, 0, 0, 0.4, 6, 11.4); f.bx(wall, 5.7, 0, 0, 0.4, 6, 11.4);
  }
  const flame = (f, x, y, z, s) => { f.g.cn(FLAME, x, y, z, 0.22 * s, 0.6 * s, 0.22 * s); f.g.bl(EMBER, x, y - 0.02, z, 0.3 * s, 0.2 * s, 0.3 * s); };

  // ---------- what else is in a room ----------
  // No two rooms are furnished alike. Each takes a few things from these lists, chosen by the place it stands in,
  // so the same door always opens on the same room and the next door on a different one.
  // A floor thing is drawn at its own origin, facing into the room. A wall thing hangs flat, its back to the wall.
  const WOOD = 0x6a4226, CREAM = 0xf0e8d8, HALF = Math.PI / 2;
  const tint = (hex, dh, dl) => new THREE.Color(hex).offsetHSL(dh, 0, dl || 0).getHex();
  const FLOOR_THINGS = {
    cat: { line: 'Somebody small is asleep here, and does not mean to move over.', d(f, r, p) {
      const c = [0x2a2a30, 0xd8903a, 0xe8e0d0, 0x8a8a90][Math.floor(r() * 4)];
      f.bx(p.cloth || p.rug || 0xb04a3a, 0, 0.01, 0, 1.3, 0.06, 1.1); kit.beast(f.at(0, 0.06, -0.1, 0.4, 0.8), c, { sit: true, L: 1.1, W: 0.5, D: 0.5, hs: 0.42, sn: 0.16, ear: 'up', tail: 'down' }); } },
    trunk: { line: 'A trunk, packed long ago and never taken anywhere.', d(f) {
      f.bx(WOOD, 0, 0, 0, 1.5, 0.7, 0.9); f.bx(0x7a5230, 0, 0.7, 0, 1.56, 0.22, 0.96); for (const sx of [-1, 1]) f.bx(BRASS, sx * 0.5, 0, 0, 0.1, 0.94, 0.98); f.bx(BRASS, 0, 0.5, 0.47, 0.2, 0.24, 0.06); } },
    chair: { line: 'The chair is still rocking a little.', d(f, r, p) {
      f.bx(WOOD, 0, 0.55, 0, 0.9, 0.1, 0.9); f.bx(WOOD, 0, 0.65, -0.42, 0.9, 1.1, 0.1); for (const sx of [-1, 1]) { f.bx(WOOD, sx * 0.4, 0, 0, 0.08, 0.08, 1.4); for (const sz of [-1, 1]) f.bx(WOOD, sx * 0.4, 0.08, sz * 0.38, 0.08, 0.5, 0.08); }
      f.bx(p.cloth || p.rug || 0x4a7a4a, 0, 0.65, -0.06, 0.82, 0.07, 0.6); } },
    plant: { line: 'Somebody waters this. Not today, but lately.', d(f, r, p) {
      f.cy([0x9a5a3a, 0xc08a5a], 0, 0, 0, 0.38, 0.5); for (let i = 0; i < 6; i++) { const a = i * 1.05 + r(); f.cn(i % 2 ? 0x4a8a3a : 0x6aa84a, Math.sin(a) * 0.14, 0.5, Math.cos(a) * 0.14, 0.13, 0.9 + r() * 0.7, 0.13, Math.cos(a) * 0.45, 0, -Math.sin(a) * 0.45); }
      f.bl(p.flower || 0xf4c8d4, 0, 1.5, 0, 0.14, 0.14, 0.14); } },
    wood: { line: 'Wood for a week, stacked the careful way.', d(f) {
      const c = [0x8a6a4a, 0xb89a6a]; for (let i = 0; i < 3; i++) f.st(c, -0.36 + i * 0.36, 0.17, -0.5, 0, 0, 1, 1.0, 0.17); for (let i = 0; i < 2; i++) f.st(c, -0.18 + i * 0.36, 0.47, -0.5, 0, 0, 1, 1.0, 0.17); f.st(c, 0, 0.77, -0.5, 0, 0, 1, 1.0, 0.17); } },
    barrel: { line: 'A barrel with a cup on it. The cup is not quite dry.', d(f) {
      f.cy([0x7a5230, 0x9a6a40], 0, 0, 0, 0.5, 1.0); f.ds(WOOD, 0, 1.0, 0, 0.5, 1, 0.5); f.cy(DARK, 0, 0.2, 0, 0.52, 0.06); f.cy(DARK, 0, 0.75, 0, 0.52, 0.06); f.cy(BRASS, 0.14, 1.01, 0.1, 0.1, 0.2); } },
    wheel: { line: 'A wheel for spinning. The thread stops in the middle of a thought.', d(f) {
      f.bx(WOOD, 0, 0, 0, 1.3, 0.12, 0.4); f.bx(WOOD, -0.3, 0.12, -0.06, 0.1, 0.95, 0.1); f.rg(WOOD, -0.3, 1.1, 0.12, 0.6, 0.6, 0.4); f.bx(WOOD, -0.3, 0.52, 0.12, 0.05, 1.16, 0.05); f.bx(WOOD, -0.3, 1.08, 0.12, 1.16, 0.05, 0.05);
      f.st(WOOD, 0.45, 0.12, 0, 0, 1, 0, 1.3, 0.04); f.bl(CREAM, 0.45, 1.5, 0, 0.18, 0.26, 0.18); } },
    boots: { line: 'Two pairs of boots by the wall. One pair is very small.', d(f) {
      for (const q of [[-0.3, 1, 0x4a3a30], [0.4, 0.55, 0xb04a3a]]) for (const sx of [-1, 1]) { const x = q[0] + sx * 0.14 * q[1]; f.bx(q[2], x, 0, 0, 0.2 * q[1], 0.55 * q[1], 0.2 * q[1]); f.bx(q[2], x, 0, 0.14 * q[1], 0.2 * q[1], 0.2 * q[1], 0.44 * q[1]); }
      f.st(0x3a5a8a, 0.85, 0, -0.1, 0.08, 1, -0.1, 1.2, 0.05); } },
    books: { line: 'More books than a room this size should hold.', d(f, r) {
      f.bx(WOOD, 0, 0, -0.2, 1.5, 2.6, 0.45); const cs = [0x8a2a2a, 0x2a5a8a, 0x3a7a4a, 0xd8a840, 0x6a3a7a, 0xe8dcc0];
      for (let row = 0; row < 3; row++) { f.bx(0x4a2a16, 0, 0.16 + row * 0.82, 0.03, 1.4, 0.06, 0.06); for (let i = 0; i < 6; i++) f.bx(cs[Math.floor(r() * 6)], -0.55 + i * 0.22, 0.22 + row * 0.82, 0.04, 0.16, 0.46 + r() * 0.2, 0.12); } } },
    basket: { line: 'A basket of apples. Minni counts them. Minni does not take one.', d(f) {
      f.cy([0x9a7a4a, 0xc8a868], 0, 0, 0, 0.48, 0.4); for (let i = 0; i < 6; i++) f.bl(i % 2 ? 0xd8402a : 0x9ac040, Math.sin(i * 1.3) * 0.24, 0.46, Math.cos(i * 1.3) * 0.24, 0.13, 0.13, 0.13); f.bl(0xd8402a, 0, 0.56, 0, 0.13, 0.13, 0.13); } },
    lute: { line: 'An instrument with one string missing. It hums anyway when Minni walks past.', d(f) {
      f.bx(WOOD, 0, 0, 0, 0.7, 0.1, 0.5); f.bl(0xb87a3a, 0, 0.55, 0, 0.34, 0.44, 0.15); f.bl(DARK, 0, 0.6, 0.13, 0.1, 0.1, 0.03); f.st(WOOD, 0, 0.9, 0, 0, 1, -0.12, 0.95, 0.04); f.bx(0x4a2a16, 0, 1.8, -0.14, 0.12, 0.22, 0.07); } },
    game: { line: 'Two stools and a game half played. Both players meant to win.', d(f) {
      f.cy(WOOD, 0, 0, 0, 0.12, 0.7); f.bx(WOOD, 0, 0.7, 0, 1.0, 0.08, 1.0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) f.bx((i + j) % 2 ? CREAM : DARK, -0.3 + i * 0.2, 0.78, -0.3 + j * 0.2, 0.2, 0.02, 0.2);
      f.cn(CREAM, -0.1, 0.8, 0.1, 0.06, 0.2, 0.06); f.cn(DARK, 0.3, 0.8, -0.1, 0.06, 0.2, 0.06); f.cn(DARK, 0.1, 0.8, 0.3, 0.06, 0.16, 0.06); for (const sx of [-1, 1]) f.cy(WOOD, sx * 0.95, 0, 0, 0.24, 0.45); } },
    perch: { line: 'A bird on a perch opens one eye, and shuts it again.', d(f, r) {
      f.cy(WOOD, 0, 0, 0, 0.3, 0.08); f.st(WOOD, 0, 0, 0, 0, 1, 0, 1.5, 0.05); f.bx(WOOD, 0, 1.5, 0, 0.8, 0.07, 0.09); kit.bird(f.at(0.05, 1.57, 0, 0.3, 0.85), [0xe8e0d0, 0x9a6a4a, 0x4a6a9a, 0xd8a840][Math.floor(r() * 4)], { y: 0.06, c2: 0xf4f0e4 }); } },
    cushions: { line: 'Cushions piled as high as a dog. Minni checks, and yes, exactly as high.', d(f, r, p) {
      const cs = [p.cloth || 0xb03a5a, p.bed || 0xe0b040, p.rug || 0x3a5a9a, 0x4a7a6a]; for (let i = 0; i < 4; i++) f.bl(cs[i], (i % 2 - 0.5) * 0.3, 0.2 + i * 0.3, (r() - 0.5) * 0.2, 0.55 - i * 0.05, 0.17, 0.45); } },
    candle: { line: 'One tall candle. It has burned down a finger since somebody last looked.', d(f) {
      f.cy(BRASS, 0, 0, 0, 0.28, 0.08); f.st(BRASS, 0, 0.08, 0, 0, 1, 0, 1.5, 0.04); f.cy(BRASS, 0, 1.52, 0, 0.14, 0.06); f.cy(CREAM, 0, 1.58, 0, 0.07, 0.3); f.g.bl(FLAME, 0, 1.99, 0, 0.07, 0.13, 0.07); } },
    jars: { line: 'Jars taller than Minni. One of them still smells of something good.', d(f) {
      const c = [0x9a5a3a, 0xc08a5a]; f.cy(c, -0.4, 0, 0, 0.34, 1.2); f.cy(c, 0.36, 0, 0.1, 0.28, 0.8); f.cy(c, 0, 0, 0.5, 0.2, 0.5); f.ds(0x6a3a22, -0.4, 1.2, 0, 0.26, 1, 0.26); } },
    armour: { line: 'A suit of armour with nobody in it. Minni barks once, to be sure.', d(f) {
      f.cy(0x5a5a62, 0, 0, 0, 0.3, 0.08); f.cy(0x5a5a62, 0, 0, 0, 0.08, 0.9); f.ct([0x9aa0a8, 0xc8ccd4], 0, 0.9, 0, 0.36, 0.85, 0.44); f.bl(0xc8ccd4, 0, 2.0, 0, 0.26, 0.3, 0.26); f.bx(DARK, 0, 1.98, 0.22, 0.3, 0.06, 0.06);
      f.cn(0xb03a3a, 0, 2.26, -0.05, 0.08, 0.45, 0.2); f.ds(0x8a2a22, 0.52, 1.25, 0.18, 0.4, 0.06, 0.4, HALF); f.bl(BRASS, 0.52, 1.25, 0.22, 0.1, 0.1, 0.04); } },
    helmet: { line: 'A diving helmet on a stand. The glass is still wet on the inside.', d(f) {
      f.cy(WOOD, 0, 0, 0, 0.3, 0.9); f.bl(0xc89a40, 0, 1.3, 0, 0.42, 0.42, 0.42); f.g.ds(0x7ad0e8, 0, 1.3, 0.41, 0.2, 0.05, 0.2, HALF); f.rg(0xd8b050, 0, 1.3, 0.42, 0.25, 0.25, 0.3); f.cy(0xc89a40, 0, 0.86, 0, 0.46, 0.1); } },
    spyglass: { line: 'A brass glass on three legs, pointed at nothing. Or at something very far.', d(f) {
      for (let i = 0; i < 3; i++) f.st(WOOD, 0, 1.2, 0, Math.sin(i * 2.094) * 0.42, -1, Math.cos(i * 2.094) * 0.42, 1.3, 0.035); f.st(BRASS, 0, 1.15, -0.5, 0, 0.45, 1, 1.25, 0.09); f.st(0xe8c860, 0, 1.38, 0, 0, 0.45, 1, 0.5, 0.11); } },
    tank: { line: 'Something small is growing in a jar of light. It turns to watch Minni go by.', d(f) {
      f.cy(0x4a5868, 0, 0, 0, 0.5, 0.3); f.g.cy(0x6ae0c0, 0, 0.3, 0, 0.42, 1.1); f.cy(0x4a5868, 0, 1.4, 0, 0.5, 0.15); f.bl(0x1a5a4a, 0, 0.85, 0.42, 0.14, 0.22, 0.04); for (const sx of [-1, 1]) f.g.bl(0xffffff, sx * 0.05, 0.92, 0.46, 0.025, 0.025, 0.01); } },
    boat: { line: 'A little boat with a painted sail, made for a river nobody can see.', d(f) {
      f.bx(0x8a7a5a, 0, 0, 0, 1.4, 0.5, 0.5); f.bl(0x9a6a3a, 0, 0.7, 0, 0.7, 0.17, 0.2); f.st(WOOD, 0, 0.75, 0, 0, 1, 0, 0.75, 0.025); f.bx(CREAM, 0, 0.98, 0, 0.5, 0.42, 0.03); f.bx(0xb04a2a, 0, 1.12, 0.005, 0.5, 0.1, 0.035); } },
    tub: { line: 'A wooden tub of cold water, for afterwards. Minni will think about it.', d(f) {
      f.cy([0xa87a4a, 0xd0a068], 0, 0, 0, 0.7, 0.7); f.g.ds(0x7ad0e8, 0, 0.62, 0, 0.62, 1, 0.62); f.cy(DARK, 0, 0.5, 0, 0.72, 0.05); f.st(0xa87a4a, 0.5, 0.6, 0.1, 0.5, 0.6, 0.2, 0.7, 0.04); } }
  };
  const WALL_THINGS = {
    picture: { line: 'A picture of a hill. Minni is nearly sure she has stood on it.', d(f, r) {
      const h = r(); f.bx(WOOD, 0, -0.55, 0.03, 1.5, 1.1, 0.06); f.bx(tint(0x9ad0f0, (h - 0.5) * 0.3), 0, -0.45, 0.07, 1.3, 0.9, 0.03); f.cp(tint(0x5a9a4a, (h - 0.5) * 0.5), -0.2, -0.45, 0.09, 0.55, 0.42, 0.03); f.cp(tint(0x4a7a5a, (h - 0.5) * 0.5), 0.35, -0.45, 0.085, 0.3, 0.24, 0.03); f.g.bl(0xffe08a, 0.38, 0.2, 0.09, 0.1, 0.1, 0.02); } },
    clock: { line: 'A clock that ticks slower than it should, and is right anyway.', d(f) {
      f.bx(WOOD, 0, -1.0, 0.07, 0.4, 0.9, 0.14); f.ds(CREAM, 0, 0.3, 0.1, 0.42, 0.05, 0.42, HALF); f.rg(WOOD, 0, 0.3, 0.1, 0.46, 0.46, 0.5); f.bx(DARK, 0, 0.3, 0.15, 0.04, 0.3, 0.02); f.bx(DARK, 0, 0.28, 0.15, 0.24, 0.04, 0.02); f.bl(BRASS, 0, -0.7, 0.16, 0.1, 0.1, 0.03); } },
    shelf: { line: 'Jars in a row, every one with a label in a different hand.', d(f, r) {
      f.bx(WOOD, 0, 0, 0.2, 1.8, 0.08, 0.4); for (const sx of [-1, 1]) f.bx(WOOD, sx * 0.7, -0.3, 0.1, 0.08, 0.3, 0.2); const cs = [0xc08a5a, 0x7ab0c8, 0xe8dcc0, 0x8a5a7a, 0x9ac040];
      for (let i = 0; i < 5; i++) { const hh = 0.24 + r() * 0.2; f.cy(cs[i], -0.7 + i * 0.35, 0.08, 0.2, 0.12, hh); f.ds(WOOD, -0.7 + i * 0.35, 0.08 + hh, 0.2, 0.1, 1, 0.1); } } },
    coat: { line: 'A coat on a hook, still holding the shape of whoever owns it.', d(f, r, p) {
      f.bx(WOOD, 0, 0.5, 0.04, 1.5, 0.1, 0.08); for (let i = -1; i <= 1; i++) f.bx(BRASS, i * 0.5, 0.44, 0.1, 0.05, 0.05, 0.12); f.cy([p.cloth || 0x4a5a7a, tint(p.cloth || 0x4a5a7a, 0, -0.08)], -0.5, -0.95, 0.17, 0.3, 1.42, 0.15); f.cy(0x4a3a30, 0.5, 0.3, 0.2, 0.26, 0.05); f.cy(0x4a3a30, 0.5, 0.35, 0.2, 0.15, 0.2); } },
    map: { line: 'A map of somewhere. The edges are drawn more carefully than the middle.', d(f) {
      f.bx(0xe8d8a8, 0, -0.5, 0.03, 1.5, 1.0, 0.04); f.bl(0x6a9a5a, -0.35, 0.05, 0.055, 0.22, 0.14, 0.01); f.bl(0x6a9a5a, 0.3, -0.2, 0.055, 0.16, 0.2, 0.01); f.bl(0x7ab0c8, 0.1, 0.2, 0.055, 0.12, 0.08, 0.01);
      for (let i = 0; i < 6; i++) f.bx(0xb04a3a, -0.3 + i * 0.1, 0 - i * 0.035, 0.06, 0.04, 0.04, 0.01); for (const sx of [-1, 1]) f.bx(WOOD, 0, sx > 0 ? 0.5 : -0.56, 0.04, 1.6, 0.06, 0.07); } },
    sconce: { line: null, d(f) { f.bx(BRASS, 0, 0, 0.08, 0.12, 0.12, 0.16); f.cy(BRASS, 0, 0.06, 0.2, 0.12, 0.04); f.cy(CREAM, 0, 0.1, 0.2, 0.05, 0.25); f.g.bl(FLAME, 0, 0.44, 0.2, 0.06, 0.12, 0.06); } },
    wreath: { line: 'A ring of green leaves on the wall, put up fresh.', d(f) { f.rg(0x4a8a3a, 0, 0, 0.08, 0.5, 0.5, 0.9); for (let i = 0; i < 6; i++) f.bl(0xd8402a, Math.sin(i * 1.05) * 0.5, Math.cos(i * 1.05) * 0.5, 0.14, 0.06, 0.06, 0.06); } },
    port: { line: null, d(f, r, p, vr) { f.g.ds(vr.win, 0, 0, 0.04, 0.5, 0.05, 0.5, HALF); f.rg(WOOD, 0, 0, 0.06, 0.55, 0.55, 0.5); f.bx(WOOD, 0, -0.5, 0.07, 0.06, 1.0, 0.05); f.bx(WOOD, 0, -0.03, 0.07, 1.0, 0.06, 0.05); } },
    stars: { line: 'A chart of stars with one of them circled, and circled again.', d(f) {
      f.bx(0x0a1030, 0, -0.5, 0.03, 1.5, 1.0, 0.04); for (let i = 0; i < 12; i++) f.g.bl(0xffffff, Math.sin(i * 2.4) * 0.62, Math.cos(i * 1.7) * 0.4, 0.06, 0.025, 0.025, 0.01); f.g.rg(0xffc860, Math.sin(4.8) * 0.62, Math.cos(3.4) * 0.4, 0.06, 0.09, 0.09, 0.2); } }
  };
  // where things can stand in each kind of room, and which things belong there. floor: [x, z, turn]  wall: [x, y, z, turn]
  const BACKL = [-3.6, 2.7, -5.47, 0], BACKR = [3.6, 2.7, -5.47, 0];
  const SPOTS = {
    home: { floor: [[-4.3, -4.4, 0.3], [4.3, -4.4, -0.3], [-4.7, -1.6, 1.2], [4.6, -2.7, -1.2], [-2.3, -2.5, 0.5]], wall: [BACKL, BACKR, [-5.47, 2.7, -1.8, HALF], [5.47, 2.7, -3.3, -HALF]],
      things: 'cat trunk chair plant wood barrel wheel boots books basket lute game perch cushions candle jars spyglass', walls: 'picture clock shelf coat map wreath port',
      no: p => (p.fire === 'centre' ? 1 : 0), noWall: p => (p.sweets ? 3 : 0) },
    temple: { floor: [[-4.75, -1.4, HALF], [4.75, -1.4, -HALF], [-4.75, 1.3, HALF], [4.75, 1.3, -HALF]], wall: [[-5.47, 2.6, -0.1, HALF], [5.47, 2.6, -0.1, -HALF]], things: 'cat plant candle basket cushions jars', walls: 'sconce wreath' },
    tomb: { floor: [[-4.5, 0.2, HALF], [4.5, 0.4, -HALF], [-4.4, -3.4, 0.6]], wall: [], things: 'trunk game boat jars chair basket cat', walls: '' },
    sauna: { floor: [[-4.6, -0.8, HALF], [-4.5, 1.4, HALF], [0.4, -1.2, 0]], wall: [[5.47, 2.6, 0.6, -HALF], [-5.47, 2.4, 1.4, HALF]], things: 'wood tub boots basket cat candle barrel', walls: 'coat shelf wreath' },
    hall: { floor: [[-4.78, -1.8, HALF], [4.78, -1.8, -HALF], [-4.78, 1.8, HALF], [4.78, 1.8, -HALF]], wall: [], things: 'cat candle barrel lute trunk plant armour cushions jars', walls: '' },
    sub: { floor: [[-4.6, -2.3, HALF], [2.4, -4.75, 0], [4.5, -2.9, -HALF]], wall: [[-5.4, 2.9, -2.2, HALF]], things: 'plant trunk books cat helmet spyglass game', walls: 'map clock picture' },
    craft: { floor: [[-4.4, -1.9, HALF], [4.4, -1.9, -HALF], [-2.7, 0.9, 0.9]], wall: [[-5.47, 2.9, -2.4, HALF], [5.47, 2.9, -2.4, -HALF]], things: 'plant cat tank cushions trunk spyglass', walls: 'stars map' }
  };
  const mix = (list, r) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = list[i]; list[i] = list[j]; list[j] = t; } return list; };
  function furnish(f, kind, p, vr) {
    const S = SPOTS[kind], r = vr.r, lines = []; if (!S) return;
    const no = S.no ? S.no(p) : 0, noW = S.noWall ? S.noWall(p) : 0;
    const fl = mix(S.floor.filter((q, i) => !(no & (1 << i))), r), fn = mix(S.things.split(' '), r);
    const wl = mix(S.wall.filter((q, i) => !(noW & (1 << i))), r), wn = mix(S.walls ? S.walls.split(' ') : [], r);
    const nF = Math.min(fl.length, fn.length, 2 + (r() < 0.55 ? 1 : 0)), nW = Math.min(wl.length, wn.length, 1 + (r() < 0.5 ? 1 : 0));
    for (let i = 0; i < nF; i++) { const q = fl[i], t = FLOOR_THINGS[fn[i]]; t.d(f.at(q[0], 0, q[1], q[2], 1), r, p, vr); if (t.line) lines.push(t.line); }
    for (let i = 0; i < nW; i++) { const q = wl[i], t = WALL_THINGS[wn[i]]; t.d(f.at(q[0], q[1], q[2], q[3], 1), r, p, vr); if (t.line) lines.push(t.line); }
    vr.line = lines.length ? lines[Math.floor(r() * lines.length)] : null;
  }
  // the room's own turn of the colours: the cloth, the bed and the flowers differ from door to door, the walls only a little
  function ownColours(p, r) {
    const q = Object.assign({}, p), dh = (r() - 0.5) * 0.24, dl = (r() - 0.5) * 0.07;
    for (const k of ['cloth', 'bed', 'rug', 'flower', 'seat']) if (typeof q[k] === 'number') q[k] = tint(q[k], dh, 0);
    for (const k of ['wall', 'floor']) if (typeof q[k] === 'number') q[k] = tint(q[k], dh * 0.12, dl);
    return q;
  }
  const ROOMS = {
    temple(f, p, parts) {
      shell(f, p.wall, p.floor);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { f.cy(p.trim, sx * 4.4, 0, sz * 4.4, 0.4, 6); f.bx(p.trim, sx * 4.4, 0, sz * 4.4, 1.1, 0.4, 1.1); }
      f.bx(p.rug, 0, 0.01, 0.6, 2.4, 0.05, 6.5);
      f.bx(p.trim, 0, 0, -4.1, 5.4, 0.4, 2.6); f.bx(p.wall, 0, 0.4, -4.5, 3.8, 0.4, 1.8); f.bx(p.floor, 0, 0.8, -4.8, 2.6, 1.0, 1.1);
      for (let i = -2; i <= 2; i++) { f.cy(BRASS, i * 0.5, 1.8, -4.8, 0.1, 0.12); f.g.bl(FLAME, i * 0.5, 1.98, -4.8, 0.09, 0.16, 0.09); }
      for (const sx of [-1, 1]) { f.cy(BRASS, sx * 2.1, 0.4, -3.6, 0.42, 0.22); f.bl(p.flower, sx * 2.1, 0.5, -3.6, 0.38, 0.22, 0.38); f.st(DARK, sx * 3, 5.9, -2.4, 0, -1, 0, 2.1, 0.02); f.cn(BRASS, sx * 3, 3.4, -2.4, 0.3, 0.45, 0.3); }
      f.g.ds(0xfff2c8, 0, 5.96, -3, 1.5, 0.05, 1.5);
      for (let i = 0; i < 7; i++) { const a = i * 0.9; f.bl(p.flower, Math.sin(a) * 1.0, 0.06, 0.4 + Math.cos(a) * 2.6, 0.12, 0.05, 0.12); }
    },
    tomb(f) {
      const sand = 0xd8b878, sand2 = 0xb89658, blue = 0x2a6a9a, red = 0xb04a2a, gold = 0xe8c040;
      shell(f, sand, sand2, sand2);
      for (const z of [-5.48, 5.48]) for (let i = -4; i <= 4; i++) { f.bx(i % 2 ? blue : red, i * 1.2, 3.4, z, 0.5, 1.5, 0.05); f.bx(gold, i * 1.2, 5, z, 1.0, 0.16, 0.05); f.bl(DARK, i * 1.2, 4.95, z, 0.2, 0.2, 0.06); }
      for (const x of [-5.48, 5.48]) for (let i = -4; i <= 4; i++) f.bx(i % 2 ? red : blue, x, 3.4, i * 1.2, 0.05, 1.5, 0.5);
      f.bx(sand2, 0, 0, -3.2, 4.4, 0.5, 2.6); f.bx(0x8a7a5a, 0, 0.5, -3.2, 3.6, 1.2, 1.7); f.bx(gold, 0, 1.7, -3.2, 3.3, 0.3, 1.4); f.bl(gold, 1.2, 2.0, -3.2, 0.5, 0.36, 0.6); f.bx(blue, 1.2, 2.0, -3.2, 0.9, 0.12, 0.2);
      for (const sx of [-1, 1]) { f.ct(gold, sx * 3.6, 0, -3.6, 0.5, 1.2, 0.5); f.cy(blue, sx * 3.6, 1.2, -3.6, 0.3, 0.16); f.cy(0x6a4a2a, sx * 4.9, 0, -1.2, 0.12, 2.6); flame(f, sx * 4.9, 2.7, -1.2, 1.2); }
      const c = f.at(-2.6, 0, 1.6, 0.9, 1); kit.beast(c, 0x2a2a30, { sit: true, L: 1.1, W: 0.5, D: 0.5, hs: 0.42, sn: 0.16, ear: 'up', tail: 'down' }); f.bx(gold, -2.6, 0.84, 1.75, 0.3, 0.07, 0.3);
      for (let i = 0; i < 5; i++) f.cy(i % 2 ? gold : 0xc88a4a, 2.4 + (i % 3) * 0.7, 0, 1.2 + Math.floor(i / 3) * 0.8, 0.26, 0.7 + (i % 2) * 0.3);
    },
    home(f, p, parts, vr) {
      shell(f, p.wall, p.floor, p.wood);
      for (const z of [-3.6, 0, 3.6]) f.bx(p.wood, 0, 5.6, z, 11, 0.36, 0.36);
      f.bx(p.cloth, 0, 0.01, 0.4, 4.2, 0.05, 3.2);
      if (p.rugs) { f.bx(0xe0b040, -2.6, 0.03, 2.6, 2.6, 0.05, 1.8, 0, 0.3); f.bx(0x7a3a6a, 2.8, 0.03, -1, 2.2, 0.05, 3, 0, -0.2); }
      // the bed, and a table with a bowl
      f.bx(p.wood, -3.9, 0, 2.6, 2.4, 0.6, 4.2); f.bx(p.bed, -3.9, 0.6, 2.4, 2.2, 0.3, 3.6); f.bx(0xf4f0e4, -3.9, 0.9, 4.1, 1.6, 0.2, 0.7);
      f.bx(p.wood, 3.6, 0.9, 2.8, 2.4, 0.14, 1.5); for (const sx of [-1, 1]) for (const sz of [-1, 1]) f.bx(p.wood, 3.6 + sx * 1, 0, 2.8 + sz * 0.6, 0.14, 0.9, 0.14);
      f.cy(0xe8dcc0, 3.2, 1.04, 2.8, 0.32, 0.14); f.cy(p.cloth, 4.1, 1.04, 2.6, 0.14, 0.26);
      if (p.sweets) { f.bl(0xe83a5a, 3.2, 1.2, 2.8, 0.2, 0.2, 0.2); f.cn(0xf4f0f0, 3.9, 1.04, 3.2, 0.2, 0.5, 0.2); for (let i = -4; i <= 4; i += 2) { f.bl(i % 4 ? 0xe83a5a : 0x6ac0e0, i, 3.2, -5.45, 0.3, 0.3, 0.1); f.bl(0xf4f0f0, i + 1, 4.2, -5.45, 0.24, 0.24, 0.1); } }
      if (p.herbs) for (let i = 0; i < 6; i++) { f.st(DARK, -4 + i * 1.6, 5.6, -1.5, 0, -1, 0, 0.7, 0.015); f.cn(i % 2 ? 0x6a8a4a : 0x9a7a4a, -4 + i * 1.6, 4.3, -1.5, 0.22, 0.7, 0.22, Math.PI); }
      // the window, with whatever light there is
      f.g.bx(vr.win, 5.46, 2.2, -0.6, 0.06, 1.5, 1.5); f.bx(p.wood, 5.42, 2.9, -0.6, 0.08, 0.1, 1.6); f.bx(p.wood, 5.42, 2.2, -0.6, 0.08, 1.5, 0.1);
      if (p.round) { f.rg(p.wood, 0, 2.6, 5.46, 1.9, 1.9, 1.2); f.ds(0x3a6a3a, 0, 2.6, 5.5, 1.9, 0.08, 1.9, Math.PI / 2); f.bl(BRASS, 0, 2.6, 5.4, 0.16, 0.16, 0.1); }
      const fx = p.fire === 'centre' ? 0 : 0, fz = p.fire === 'centre' ? -2.2 : -4.6;
      if (p.fire === 'hearth') { f.bx(0x8a8478, 0, 0, -4.9, 3.6, 3.2, 1.2); f.bx(DARK, 0, 0.2, -4.5, 2, 1.6, 0.5); f.bx(p.wood, 0, 3.2, -4.8, 4, 0.2, 1.3); f.bx(p.cloth, 2.6, 0, -2.6, 1.5, 0.7, 1.5); f.bx(p.cloth, 2.6, 0.7, -3.2, 1.5, 1.3, 0.3); }
      else if (p.fire === 'stove') { f.bx(0xe8e0d0, 0, 0, -4.6, 3.8, 3.4, 1.9); f.bx(DARK, 0, 0.5, -3.7, 1.5, 1.1, 0.2); f.bx(0xe8e0d0, 1.2, 3.4, -4.9, 0.8, 2.6, 0.8); f.bx(p.bed, -0.8, 3.4, -4.7, 1.8, 0.25, 1.4); }
      else if (p.fire === 'centre') { for (let i = 0; i < 8; i++) f.bl(0x8a8478, Math.sin(i * 0.785) * 0.9, 0, -2.2 + Math.cos(i * 0.785) * 0.9, 0.36, 0.3, 0.36); for (let i = 0; i < 4; i++) f.cy([0x9a5a3a, 0xc08a5a], -4 + i * 0.9, 0, -4.6, 0.36 - (i % 2) * 0.08, 1.2 + (i % 3) * 0.4); }
      else { f.bx(p.wood, 0, 0, -4.7, 1.2, 1.1, 1.2); f.cy(BRASS, 0, 1.1, -4.7, 0.22, 0.3); }
      parts.push(draw(g => { if (p.fire === 'lamp') { g.g.bl(FLAME, fx, 1.6, fz - 0.1, 0.16, 0.26, 0.16); } else if (p.fire === 'stove') flame(g, fx, 0.62, -3.56, 0.9); else flame(g, fx, p.fire === 'centre' ? 0.3 : 0.5, p.fire === 'centre' ? fz : -4.2, 1.6); }));
      parts.tick = t => { const s = 1 + Math.sin(t * 9) * 0.12 + Math.sin(t * 23) * 0.06, g = parts[parts.length - 1]; g.scale.set(1, s, 1); };
    },
    sauna(f, p, parts, vr) {
      const wood = 0xd0a068, wood2 = 0xa87a4a, iron = 0x3a3a40;
      shell(f, wood, wood2, wood2);
      for (let i = -5; i <= 5; i++) { f.bx(wood2, i * 1.04, 0, -5.46, 0.06, 6, 0.06); f.bx(wood2, -5.46, 0, i * 1.04, 0.06, 6, 0.06); f.bx(wood2, 5.46, 0, i * 1.04, 0.06, 6, 0.06); }
      f.bx(wood, -1.2, 0, -4.0, 8.4, 1.1, 2.6); f.bx(wood2, -1.2, 1.1, -3.0, 8.4, 0.1, 0.5); f.bx(wood, -1.2, 1.1, -4.7, 8.4, 1.1, 1.3); f.bx(wood2, -1.2, 2.2, -4.2, 8.4, 0.1, 0.3);
      f.bx(0xf4f0e4, -3.4, 2.3, -4.7, 1.2, 0.08, 0.9); f.bx(0xf4f0e4, 0.2, 1.2, -3.6, 1.2, 0.08, 0.9);
      for (const sx of [-1, 1]) { f.st(0x4a7a3a, -1.6 + sx * 0.14, 2.3, -4.7, sx * 0.3, 1, 0, 0.5, 0.03); f.cn(0x4a8a3a, -1.6 + sx * 0.32, 2.7, -4.7, 0.36, 0.8, 0.2); }
      f.bx(iron, 3.9, 0, -2.6, 1.9, 1.5, 1.9); for (let i = 0; i < 9; i++) f.bl(i % 2 ? 0x7a7a80 : 0x5a5a62, 3.9 + ((i % 3) - 1) * 0.52, 1.45, -2.6 + (Math.floor(i / 3) - 1) * 0.52, 0.36, 0.28, 0.36);
      f.cy(iron, 3.9, 1.6, -3.4, 0.24, 4.4); f.g.bx(EMBER, 3.9, 0.35, -1.63, 1.0, 0.55, 0.05); f.g.bx(FLAME, 3.9, 0.45, -1.62, 0.5, 0.3, 0.05);
      f.cy([0xa87a4a, wood], 2.2, 0, -1.4, 0.5, 0.8); f.st(wood2, 2.2, 0.8, -1.4, 0.5, 0.7, 0.2, 1.1, 0.04); f.cp(wood2, 2.6, 1.5, -1.25, 0.2, 0.14, 0.2, Math.PI);
      f.g.bx(vr.win, -5.46, 3.2, -1, 0.06, 1.0, 1.5); f.bx(wood2, -5.42, 3.2, -1, 0.08, 1.0, 0.08);
      for (let i = 0; i < 5; i++) parts.push(draw(g => g.g.bl(0xf4f4f0, 0, 0, 0, 0.7, 0.5, 0.7)));
      parts.tick = t => { for (let i = 0; i < 5; i++) { const u = ((t * 0.22 + i * 0.2) % 1), g = parts[i]; g.position.set(3.9 + Math.sin(i * 2.1 + u * 3) * 0.9 * u, 1.8 + u * 4, -2.6 + Math.cos(i * 1.3) * 0.7 * u); g.scale.setScalar(0.25 + u * 0.9); g.visible = u > 0.04 && u < 0.9; } };
    },
    hall(f, p, parts) {
      shell(f, p.wall, p.floor);
      for (const sx of [-1, 1]) for (let i = -1; i <= 1; i++) { f.cy(p.ice ? p.seat : p.seat, sx * 3.9, 0, i * 3.6, 0.36, 6); if (!p.ice && !p.pool) { f.ds(p.trim, sx * 5.44, 3.4, i * 3.6 + 1.6, 1.0, 0.1, 1.0, 0, 0, Math.PI / 2); f.bl(BRASS, sx * 5.38, 3.4, i * 3.6 + 1.6, 0.26, 0.26, 0.1); } }
      for (const sx of [-1, 1]) for (let i = -1; i <= 1; i++) f.bx(p.trim, sx * 5.44, 1.6, i * 3.6 - 0.4, 0.06, 3.6, 1.1);
      f.bx(p.trim, 0, 0, -4.3, 4.6, 0.5, 2.6); f.bx(p.seat, 0, 0.5, -4.6, 1.6, 1.0, 1.4); f.bx(p.seat, 0, 1.5, -5.1, 1.6, 2.6, 0.36); for (const sx of [-1, 1]) f.bx(p.seat, sx * 0.95, 1.5, -4.6, 0.3, 0.7, 1.4);
      if (p.pool) { f.bx(p.trim, 0, 0, 0.6, 4.4, 0.24, 4.4); f.g.bx(0x7ad0e8, 0, 0.2, 0.6, 3.8, 0.08, 3.8); for (let i = 0; i < 8; i++) f.bl(i % 2 ? p.seat : p.trim, Math.sin(i * 0.785) * 4.2, 0, 0.6 + Math.cos(i * 0.785) * 3.9, 0.6, 0.3, 0.6); }
      else if (p.ice) { for (let i = 0; i < 9; i++) f.g.cn(0xdff6ff, -4.4 + i * 1.1, 6, -2 + (i % 3) * 2, 0.22, 1 + (i % 4) * 0.5, 0.22, Math.PI); f.g.bl(0xbfeaff, 0, 3.6, -5.3, 0.9, 0.9, 0.2); }
      else {
        f.bx(0x8a8478, 0, 0, 0.8, 1.3, 0.3, 5.4);
        for (const sx of [-1, 1]) { f.bx(p.seat, sx * 2.3, 0.8, 0.8, 1.1, 0.14, 5.6); f.bx(p.seat, sx * 2.3, 0, -1.6, 0.9, 0.8, 0.2); f.bx(p.seat, sx * 2.3, 0, 3.2, 0.9, 0.8, 0.2); for (let i = 0; i < 4; i++) f.cy(i % 2 ? BRASS : 0xe8dcc0, sx * 2.3, 0.94, -1.2 + i * 1.3, 0.14, 0.24); }
        parts.push(draw(g => { for (let i = 0; i < 4; i++) flame(g, 0, 0.3, -1 + i * 1.2, 1.2 + (i % 2) * 0.4); }));
        parts.tick = t => parts[0].scale.set(1, 1 + Math.sin(t * 8) * 0.12 + Math.sin(t * 21) * 0.06, 1);
      }
    },
    sub(f, p, parts) {
      const brass = 0xc89a40, red = 0x8a2a2a, steel = 0x4a525a;
      shell(f, steel, 0x5a2a22, 0x3a4048);
      for (let i = -5; i <= 5; i++) { f.bx(0x3a4048, -5.46, 0, i * 1.1, 0.1, 6, 0.14); f.bx(0x3a4048, 5.46, 0, i * 1.1, 0.1, 6, 0.14); f.bl(brass, i * 1.1, 5.7, -5.4, 0.12, 0.12, 0.12); }
      f.g.ds(0x1a5a7a, 2.4, 2.9, -5.47, 2.5, 0.06, 2.5, Math.PI / 2); f.rg(brass, 2.4, 2.9, -5.4, 2.6, 2.6, 0.7); for (let i = 0; i < 8; i++) f.bl(brass, 2.4 + Math.sin(i * 0.785) * 2.75, 2.9 + Math.cos(i * 0.785) * 2.75, -5.3, 0.16, 0.16, 0.16);
      f.bx(0x4a2a20, -2.9, 0, -4.7, 3.6, 1.6, 1.4); f.bx(0xf0ece0, -2.9, 1.6, -4.3, 3.2, 0.1, 0.6); for (let i = 0; i < 8; i++) f.cy(brass, -4.3 + i * 0.4, 1.7, -5.15, 0.12, 1.4 + (3.5 - Math.abs(i - 3.5)) * 0.55);
      f.bx(red, 4.2, 0, 0.4, 1.8, 0.8, 3.4); f.bx(red, 4.95, 0.8, 0.4, 0.4, 1.1, 3.4); f.bx(0x4a2a20, -4, 0.7, 0.6, 1.6, 0.12, 1.6); f.cy(0x4a2a20, -4, 0, 0.6, 0.2, 0.7); f.bl(0x3a7a9a, -4, 0.84, 0.6, 0.4, 0.4, 0.4); f.rg(brass, -4, 1.04, 0.6, 0.26, 0.26, 0.26, Math.PI / 2);
      f.g.bl(FLAME, 0, 5.5, -1, 0.4, 0.3, 0.4); f.rg(brass, 0, 5.7, -1, 0.5, 0.5, 0.3, Math.PI / 2);
      for (let i = 0; i < 4; i++) parts.push(draw(g => { const c = [0xf0a030, 0xe8e0d0, 0xe06a6a, 0x9ad0e8][i]; g.g.bl(c, 0, 0, 0, 0.5, 0.26, 0.2); g.g.cn(c, -0.44, 0, 0, 0.36, 0.3, 0.06, 0, 0, -Math.PI / 2); }));
      parts.tick = t => { for (let i = 0; i < 4; i++) { const u = ((t * (0.07 + i * 0.013) + i * 0.27) % 1), g = parts[i]; g.position.set(0.4 + u * 4, 2.0 + i * 0.5 + Math.sin(t + i) * 0.2, -5.36); g.visible = u > 0.08 && u < 0.92; } };
    },
    craft(f, p, parts) {
      const hull = 0xc8d0d8, dark = 0x4a5868;
      shell(f, hull, 0x8a98a8, dark);
      f.g.ds(0x0a1030, 0, 2.9, -5.46, 3.6, 0.06, 3.6, Math.PI / 2); f.rg(dark, 0, 2.9, -5.44, 3.7, 3.7, 0.5);
      for (let i = 0; i < 14; i++) f.g.bl(0xffffff, Math.sin(i * 2.4) * 1.4, 2.9 + Math.cos(i * 1.7) * 1.3, -5.4, 0.05, 0.05, 0.03);
      f.bx(dark, 0, 0, -3.6, 6.4, 1.1, 1.5, 0); f.bx(0x6a7888, 0, 1.1, -3.4, 6.4, 0.12, 1.9, 0.3);
      f.cy(dark, 0, 0, -0.6, 0.2, 0.9); f.bl(0xe8e0d0, 0, 0.9, -0.6, 1.0, 0.36, 1.0); f.bx(0xe8e0d0, 0, 1.1, 0.2, 1.3, 1.5, 0.3, -0.2);
      for (const sx of [-1, 1]) { f.bx(dark, sx * 5.2, 0, 1.6, 0.6, 3.2, 3.4); f.g.bx(0x6ae0c0, sx * 4.88, 2, 1.6, 0.05, 0.8, 2.6); }
      f.g.rg(0x9ad8ff, 0, 5.9, 0, 2.2, 2.2, 0.5, Math.PI / 2);
      for (let i = 0; i < 12; i++) parts.push(draw(g => g.g.bx([0x6ae0c0, 0xffc860, 0xff6a6a, 0x9ad8ff][i % 4], 0, 0, 0, 0.22, 0.06, 0.22)));
      parts.tick = t => { for (let i = 0; i < 12; i++) { const g = parts[i]; g.position.set(-2.75 + (i % 6) * 1.1, 1.3 - Math.floor(i / 6) * 0.1, -3.2 - Math.floor(i / 6) * 0.5); g.rotation.x = 0.3; g.visible = Math.sin(t * (1.3 + (i * 7 % 5) * 0.6) + i * 2.3) > -0.3; } };
    }
  };

  // ---------- as it once was ----------
  // Drawn where the place stands, turned the same way; d = { w, h } is the size of what is there now.
  const PAST = {
    skeleton(f, d, parts) {
      const s = Math.max(1.6, d.w / 5.2);
      parts.hide = true; parts.side = true;
      parts.push(draw(g => { const a = g.at(0, 0, 0, 0, s); kit.beast(a, 0x7aa27a, { c2: 0xa8c89a, L: 3.2, H: 1.5, W: 1.3, D: 1.4, hs: 0.6, sn: 0.5, neck: 2.6, ear: 'none', tail: 'none' }); a.bx([0x7aa27a, 0xa8c89a], 0, 1.7, -2.6, 0.7, 0.7, 2.6, -0.25); a.bx(0x7aa27a, 0, 1.3, -4.4, 0.36, 0.36, 1.6, -0.3); }));
      parts.tick = t => { const g = parts[0]; g.position.y = Math.abs(Math.sin(t * 1.1)) * 0.12 * s; g.rotation.z = Math.sin(t * 1.1) * 0.015; g.rotation.x = Math.sin(t * 0.5) * 0.03; };
    },
    ship(f, d, parts) {
      const s = Math.max(1.5, d.w / 9), wood = 0x7a4a2a, wood2 = 0xa06a3a;
      parts.hide = true; parts.side = true; parts.R = 21 * s;
      f.g.ds(0x4aa0c8, 0, 0.05, 0, 28 * s, 0.06, 28 * s);
      parts.push(draw(g => {
        const a = g.at(0, 0.2, 0, 0, s);
        a.bx([wood, wood2], 0, 0, 0, 3.2, 2.2, 9); a.bx([wood, wood2], 0, 0.3, 5.4, 2.2, 1.9, 2.4, 0.3); a.bx([wood, wood2], 0, 0.6, -5.2, 3, 2.6, 2);
        a.bx(wood2, 0, 2.2, 0, 3.4, 0.2, 9.2); a.st(wood, 0, 2.2, 6, 0, 0.4, 1, 3, 0.12);
        for (const z of [-2.4, 1.8]) { a.cy(wood, 0, 2.2, z, 0.2, 9); a.bx(0xf0e8d4, 0, 5.2, z + 0.3, 5.2, 3.6, 0.12, 0.08); a.bx(0xf0e8d4, 0, 9, z + 0.2, 3.6, 1.8, 0.1, 0.06); a.bx(wood, 0, 8.8, z, 5.6, 0.14, 0.14); }
        a.bx(0xc03a2a, 0.5, 11.2, 1.8, 1.0, 0.5, 0.05);
      }));
      parts.tick = t => { const g = parts[0]; g.rotation.z = Math.sin(t * 0.8) * 0.05; g.rotation.x = Math.sin(t * 0.6) * 0.03; g.position.y = Math.sin(t * 0.8) * 0.25; };
    },
    head(f, d, parts) {
      const s = Math.max(1.4, d.h / 3.4), st = [0x8a8478, 0xb8b0a0];
      parts.hide = true;
      const a = f.at(0, 0, 0, 0, s);
      a.bx(st, 0, 0, 0, 5, 1, 4); for (const sx of [-1, 1]) { a.bx(st, sx * 1.1, 1, 0, 1.5, 5, 1.7); a.bx(st, sx * 2.6, 6, 0, 1.1, 4.6, 1.3); }
      a.bx(st, 0, 6, 0, 4.2, 4.8, 2.2); a.bx(st, 0, 10.8, 0, 1.5, 0.8, 1.3); a.bx(st, 0, 11.6, 0, 2.8, 3.2, 2.6);
      for (const sx of [-1, 1]) a.bx(DARK, sx * 0.62, 13.4, 1.32, 0.5, 0.3, 0.06); a.bx(0x9a9486, 0, 12.6, 1.4, 0.4, 0.9, 0.3); a.bx(DARK, 0, 12.1, 1.32, 1.1, 0.14, 0.05);
      for (let i = 0; i < 5; i++) { const p = f.at(-5 + i * 2.4, 0, 6 + (i % 2) * 1.6, Math.PI, 1.3); kit.fig(p, [0xb04a3a, 0x3a6a9a, 0xd0a040, 0x6a8a4a, 0x8a5a9a][i], { h: 1.5, hat: i % 2 ? 'cap' : 'none' }); }
      return true;
    },
    robot(f, d, parts) {
      const s = Math.max(1.2, d.h / 4.5), m = [0x7a8a94, 0xa8b8c0];
      parts.hide = true;
      const a = f.at(0, 0, 0, 0, s);
      for (const sx of [-1, 1]) { a.bx(m, sx * 0.9, 0, 0, 1, 2.6, 1.2); a.bx(0x5a6a74, sx * 0.9, 0, 0.3, 1.2, 0.5, 1.9); }
      a.bx(m, 0, 2.6, 0, 3.2, 3, 2); a.g.bx(0x6ae0c0, 0, 4, 1.02, 1.4, 0.7, 0.05); a.cy([0x9a6a3a, 0xc08a4a], -2.4, 2.4, 0.6, 0.7, 1.5); a.g.ds(0x7ad0e8, -2.4, 3.86, 0.6, 0.62, 0.05, 0.62);
      a.bx(m, -1.9, 3.4, 0.5, 0.6, 2, 0.6, -0.6); a.bx(m, 1.9, 3, 0, 0.6, 2.4, 0.6);
      parts.push(draw(g => { const h = g.at(0, 0, 0, 0, s); h.bx(m, 0, 0, 0, 2, 1.5, 1.7); for (const sx of [-1, 1]) h.g.bl(0xffe08a, sx * 0.5, 0.85, 0.86, 0.26, 0.26, 0.08); h.st(0x5a6a74, 0, 1.5, 0, 0, 1, 0, 0.8, 0.05); h.g.bl(0xff6a6a, 0, 2.4, 0, 0.14, 0.14, 0.14); }));
      parts[0].position.y = 5.7 * s;
      parts.tick = t => { parts[0].rotation.y = Math.sin(t * 0.7) * 0.6; };
    },
    o_boots(f, d) {
      const tr = [0x4a5a7a, 0x6a7a9a];
      const coat = [0x8a4a3a, 0xb06a4a];
      for (const sx of [-1, 1]) { f.ct(tr, sx * 4, 13.5, -1.6, 4.6, 34, 5.4); f.bx(coat, sx * 11, 50, -1.6, 4, 26, 5, 0, 0, sx * 0.08); f.bl(0xe8c8a0, sx * 12, 47, -1.6, 4.4, 4.4, 4.4); }
      f.bx(coat, 0, 46, -1.6, 17, 32, 8.5); f.bx(0x6a3a2a, 0, 45, -1.6, 17.6, 1.6, 9); f.bl(0xe8c8a0, 0, 79, -1.6, 9, 10, 9); f.cy(0x3a3a44, 0, 86, -1.6, 13, 0.8); f.cy(0x3a3a44, 0, 86, -1.6, 7.6, 6);
      return true;
    },
    o_door(f, d, parts) {
      const wall = [0xa89878, 0xc0b090], roof = 0x9a4a3a, wd = 0x6a4226, w = Math.max(9, d.w * 2.2), h = Math.max(4.6, d.h * 1.1);
      f.bx(wall, -w * 0.33, 0, -0.5, w * 0.34, h, 0.5); f.bx(wall, w * 0.33, 0, -0.5, w * 0.34, h, 0.5); f.bx(wall, 0, d.h + 0.2, -0.5, w * 0.34, Math.max(0.4, h - d.h - 0.2), 0.5);
      f.bx(wall, 0, 0, -w * 0.4 - 0.5, w, h, w * 0.8 - 0.5); for (const sx of [-1, 1]) { f.bx(roof, sx * w * 0.27, h + w * 0.14, -w * 0.4 - 0.5, w * 0.64, 0.4, w * 0.9, 0, 0, -sx * 0.6); f.g.bx(0xffe8a0, sx * w * 0.33, h * 0.5, -0.22, 1.5, 1.5, 0.06); f.bx(wd, sx * w * 0.33, h * 0.5 + 0.7, -0.2, 1.7, 0.1, 0.1); }
      f.bx(0x8a8478, w * 0.25, h + w * 0.1, -w * 0.5, 1.2, 3, 1.2); parts.R = Math.max(21, w * 1.9);
      for (let i = 0; i < 4; i++) f.g.bl(0xf0f0f0, w * 0.25 + i * 0.5, h + w * 0.1 + 3.4 + i * 1.1, -w * 0.5, 0.5 + i * 0.2, 0.4 + i * 0.14, 0.5 + i * 0.2);
      f.bx(0x9a9486, 0, -0.1, 1.6, 2.4, 0.16, 2.6); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) f.bl([0xe86a8a, 0xf0d040, 0xf4f0f0][i], sx * (2.2 + i * 0.7), 0, 1 + (i % 2) * 0.4, 0.3, 0.5, 0.3);
      return true;
    },
    circle(f, d, parts) {
      const r = Math.max(5, d.w * 0.33);
      for (let i = 0; i < 6; i++) f.bx(0x6a4226, Math.sin(i * 1.05) * 0.5, 0, Math.cos(i * 1.05) * 0.5, 0.2, 0.2, 1.2, 0, i * 1.05);
      parts.push(draw(g => flame(g, 0, 0.3, 0, 3.4)));
      parts.push(draw(g => { for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, p = g.at(Math.sin(a) * r, 0, Math.cos(a) * r, a + Math.PI / 2, 1.35); kit.fig(p, [0xb04a3a, 0xe8dcc0, 0x3a6a9a, 0xd0a040, 0x6a8a4a][i % 5], { h: 1.5, hat: i % 3 ? 'none' : 'cone' }); } }));
      parts.tick = t => { parts[0].scale.set(1, 1 + Math.sin(t * 8) * 0.14 + Math.sin(t * 19) * 0.07, 1); parts[1].rotation.y = t * 0.35; parts[1].position.y = Math.abs(Math.sin(t * 2.8)) * 0.18; };
      return true;
    },
    castle(f, d, parts) {
      const s = Math.max(1, d.w / 15), st = [0x9a9486, 0xc8c0b0], roof = 0x9a3a3a;
      parts.hide = true;
      const a = f.at(0, 0, 0, 0, s);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { a.cy(st, sx * 6, 0, sz * 6, 1.7, 9); a.cn(roof, sx * 6, 9, sz * 6, 2.1, 3.6, 2.1); a.st(0x4a3a2a, sx * 6, 12.4, sz * 6, 0, 1, 0, 1.6, 0.05); a.bx(0xe8c040, sx * 6 + 0.5, 13.4, sz * 6, 1, 0.5, 0.05); }
      for (const sx of [-1, 1]) { a.bx(st, sx * 6, 0, 0, 1, 6, 12); a.bx(st, 0, 0, sx * 6, 12, 6, 1); for (let i = -2; i <= 2; i++) { a.bx(st, sx * 6, 6, i * 2.2, 1, 0.8, 1); a.bx(st, i * 2.2, 6, sx * 6, 1, 0.8, 1); } }
      a.bx(st, 0, 0, 0, 5.4, 11, 5.4); a.cn(roof, 0, 11, 0, 4.4, 4.4, 4.4); a.bx(DARK, 0, 0, 6.52, 2.4, 3.6, 0.1); for (let i = 0; i < 3; i++) a.g.bx(0xffe08a, -1.6 + i * 1.6, 7.5, 2.74, 0.6, 1, 0.05);
      const dog = f.at(1.2 * s, 0, 8 * s, 0.6, 1.2); kit.beast(dog, 0xb07a4a, { c2: 0xd8a870, sit: false, L: 1.3, H: 0.02, W: 0.6, D: 0.5, hs: 0.5, sn: 0.36, ear: 'flop', tail: 'down' });
    }
  };

  // ---------- what is played ----------
  const N = (base, semis) => base * Math.pow(2, semis / 12);
  const TUNES = {
    piano() { const s = [0, 2, 4, 7, 9, 12, 9, 7, 4, 2, 0, -3, 0, 4, 7, 12], out = []; let t = 0; for (let i = 0; i < s.length; i++) { out.push([N(330, s[i]), t, 0.9, 0.16, 'triangle']); t += i % 4 === 3 ? 0.62 : 0.31; } out.push([N(330, -8), t, 2.2, 0.12, 'triangle'], [N(330, 0), t, 2.2, 0.12, 'triangle']); return out; },
    kantele() { const s = [0, 3, 5, 7, 5, 3, 0, -2, 0, 3, 7, 10, 7, 5, 3, 0], out = []; for (let i = 0; i < s.length; i++) { out.push([N(294, s[i]), i * 0.48, 1.8, 0.13, 'triangle']); if (i % 4 === 0) out.push([N(147, s[i]), i * 0.48, 2.4, 0.09, 'sine']); } return out; },
    clock() { const out = [], q = [4, 0, 2, -5, -5, 2, 4, 0]; for (let i = 0; i < 8; i++) out.push([N(392, q[i]), i * 0.55 + (i > 3 ? 0.4 : 0), 1.6, 0.13, 'sine'], [N(784, q[i]), i * 0.55 + (i > 3 ? 0.4 : 0), 0.5, 0.03, 'sine']); for (let i = 0; i < 4; i++) out.push([196, 5.6 + i * 1.3, 2.4, 0.2, 'sine'], [392.6, 5.6 + i * 1.3, 1.6, 0.06, 'sine']); return out; },
    space() { const out = []; let t = 0; for (let i = 0; i < 26; i++) { const f = 900 + ((i * 7919) % 13) * 140; out.push([f, t, 0.09 + (i % 3) * 0.05, 0.06, 'sine', i % 5 === 0 ? f * 1.5 : 0]); t += [0.14, 0.14, 0.3, 0.14, 0.62][i % 5]; } out.push([110, 0, t, 0.03, 'sine']); return out; },
    pipe() { const s = [7, 9, 12, 9, 7, 4, 7, 9, 7, 4, 2, 4, 7, 12, 14, 12], out = []; let t = 0; for (let i = 0; i < s.length; i++) { const l = i % 4 === 3 ? 0.5 : 0.25; out.push([N(523, s[i]), t, l * 1.15, 0.1, 'sine'], [N(1046, s[i]), t, l, 0.015, 'triangle']); t += l; } return out; },
    bremen() { const out = []; for (let i = 0; i < 3; i++) { out.push([190, i * 2.2, 0.35, 0.12, 'sawtooth', 420], [420, i * 2.2 + 0.36, 0.6, 0.12, 'sawtooth', 170]); out.push([N(660, i * 2), i * 2.2 + 1.1, 0.12, 0.08, 'square'], [N(660, i * 2 + 5), i * 2.2 + 1.24, 0.12, 0.08, 'square'], [N(660, i * 2 + 9), i * 2.2 + 1.38, 0.5, 0.08, 'square', N(660, i * 2 + 4)]); } return out; }
  };
  const TUNE_EXTRA = { bremen() { for (let i = 0; i < 3; i++) { setTimeout(() => Sfx.woof(), 500 + i * 2200); setTimeout(() => Sfx.meow(), 1700 + i * 2200); } setTimeout(() => Sfx.bark(), 6900); } };

  // ---------- the view while something is shown ----------
  function lookFrom(px, py, pz, tx, ty, tz) { camera.position.set(px, py, pz); camera.lookAt(tx, ty, tz); }
  function setFov(v) { if (camera.fov !== v) { camera.fov = v; camera.updateProjectionMatrix(); } }
  function unfound() { let n = 0, best = null, bd = 1e9; for (const o of W.active.values()) { if (o.found || o.info.type === 'gate') continue; n++; const d = Math.hypot(o.info.x - P.x, o.info.z - P.z); if (d < bd && d > 30) { bd = d; best = o; } } return { n, best, d: bd }; }

  // What a telescope was left pointing at. Each is drawn about 7 across, facing the eyepiece (+z is toward the eye).
  const STAR = 0xfff4d0;
  const SIGHTS = [
    { say: 'a handful of stars. Join them up and they make a dog. Somebody else noticed, long ago.', make(f) {
      const p = [[-2.6, 0.6], [-1.6, 1.0], [-0.2, 0.9], [1.2, 1.0], [2.0, 1.9], [2.9, 1.6], [2.2, 0.9], [1.3, -1.2], [-1.4, -1.2], [-3.3, 1.5]], l = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3], [3, 7], [1, 8], [0, 9]];
      for (const q of p) f.g.bl(STAR, q[0], q[1], 0, 0.16, 0.16, 0.16);
      for (const q of l) { const a = p[q[0]], b = p[q[1]], dx = b[0] - a[0], dy = b[1] - a[1]; f.g.st(0x8a9ac8, a[0], a[1], 0, dx, dy, 0, Math.hypot(dx, dy), 0.02); }
      for (let i = 0; i < 16; i++) f.g.bl(0xc8d0f0, Math.sin(i * 2.4) * 4, Math.cos(i * 1.7) * 3, -0.5, 0.05, 0.05, 0.05);
    } },
    { say: 'a small striped world with a ring, and two moons that chase each other round it.', make(f, parts) {
      f.g.bl([0xe0a060, 0xf0d0a0], 0, -1.5, 0, 3, 3, 3); f.g.bx(0xc07a4a, 0, -0.3, 0, 2.9, 0.3, 2.9); f.g.bx(0xc07a4a, 0, 0.7, 0, 2.4, 0.2, 2.4);
      f.g.rg(0xf4e4c0, 0, 0, 0, 5, 5, 0.5, Math.PI / 2 - 0.35, 0, 0.2);
      for (let i = 0; i < 2; i++) parts.push(draw(g => g.g.bl(i ? 0xc8d8f0 : 0xf0f0e0, 0, 0, 0, 0.5 - i * 0.14, 0.5 - i * 0.14, 0.5 - i * 0.14)));
      parts.tick = t => { for (let i = 0; i < 2; i++) { const a = t * (0.7 - i * 0.2) + i * 2.6; parts[i].position.set(Math.cos(a) * (3.3 + i * 0.5), Math.sin(a * 1.3) * 0.5, Math.sin(a) * (3.3 + i * 0.5)); } };
    } },
    { say: 'a very small moon. Somebody has laid a table on it, with two chairs.', make(f) {
      f.g.bl([0x9a9aa8, 0xd8d8e0], 0, -5.2, 0, 6.4, 6.4, 6.4); for (let i = 0; i < 5; i++) f.g.ds(0x8a8a98, -2 + i, 0.9 - Math.abs(i - 2) * 0.42, 1.6, 0.5, 0.04, 0.4, 1.2);
      f.g.bx(0xf4f0e4, 0, 1.75, 0, 1.6, 0.08, 1.0); f.g.cy(0x8a6a4a, 0, 1.15, 0, 0.1, 0.6); for (const sx of [-1, 1]) { f.g.bx(0xb04a3a, sx * 1.2, 1.5, 0, 0.5, 0.08, 0.5); f.g.bx(0xb04a3a, sx * 1.45, 1.5, 0, 0.08, 0.8, 0.5); f.g.cy(0x8a6a4a, sx * 1.2, 1.15, 0, 0.06, 0.36); }
      f.g.bl(0x6ac0e0, -0.2, 1.83, 0, 0.3, 0.3, 0.3); f.g.cy(0xf0f0f0, 0.4, 1.83, 0.1, 0.1, 0.14);
    } },
    { say: 'a whale, a long way up, swimming where there is no water.', make(f, parts) {
      parts.push(draw(g => { const b = 0x5a7ab0, b2 = 0x9ab8e0; g.g.bl([b, b2], 0, -0.9, 0, 5.4, 1.9, 2.2); g.g.cn(b, -3.2, 0.1, 0, 0.9, 2, 0.9, 0, 0, 1.2); g.g.bx(b, -4.3, 0.4, 0, 0.3, 1.0, 2.4, 0, 0, 0.6); g.g.bx(b, 0.6, -0.9, 1, 1.2, 0.2, 0.9, 0.5); g.g.bl(0x1a1a2a, 1.9, 0.2, 0.86, 0.12, 0.12, 0.06); for (let i = 0; i < 3; i++) g.g.bl(STAR, 1.2 + i * 0.3, 1.4 + i * 0.5, 0, 0.1, 0.1, 0.1); }));
      for (let i = 0; i < 12; i++) f.g.bl(0xc8d0f0, Math.sin(i * 2.4) * 4.2, Math.cos(i * 1.7) * 3, -1, 0.05, 0.05, 0.05);
      parts.tick = t => { const g = parts[0]; g.position.set(Math.sin(t * 0.25) * 1.2, Math.sin(t * 0.7) * 0.5, 0); g.rotation.z = Math.sin(t * 0.7 + 1) * 0.12; };
    } },
    { say: 'a balloon with a basket under it. Whoever is in the basket is waving.', make(f, parts) {
      parts.push(draw(g => { for (let i = 0; i < 6; i++) g.g.bl(i % 2 ? 0xe86a4a : 0xf4e4c0, 0, 1.6, 0, 2.5, 2.9, 2.5, 0, i * 0.52); g.g.cn(0xe86a4a, 0, -1.9, 0, 1.1, 1.3, 1.1, Math.PI); for (const sx of [-1, 1]) g.g.st(0x6a4a2a, sx * 0.55, -1.8, 0, -sx * 0.06, -1, 0, 1.7, 0.03); g.g.bx(0xa87a4a, 0, -4.2, 0, 1.3, 0.8, 1.3); g.g.bx(0x8a5a3a, 0, -3.5, 0, 1.4, 0.12, 1.4); g.g.bl(0xe8c8a0, 0, -3.1, 0, 0.3, 0.3, 0.3); g.g.bx(0x3a6a9a, 0, -3.45, 0, 0.5, 0.3, 0.4); }));
      parts.push(draw(g => g.g.st(0x3a6a9a, 0, 0, 0, 0.5, 1, 0, 0.7, 0.06))); parts[1].position.set(0.2, -3.2, 0);
      parts.tick = t => { const y = Math.sin(t * 0.6) * 0.3; parts[0].position.y = y; parts[1].position.y = -3.2 + y; parts[1].rotation.z = Math.sin(t * 6) * 0.5; };
    } },
    { say: 'a rock that floats, with a lighthouse on it. The light is still turning.', make(f, parts) {
      f.g.cn([0x5a5a66, 0x8a8a96], 0, -0.2, 0, 4.6, 3.2, 4.6, Math.PI); f.g.ds(0x7a9a6a, 0, -0.25, 0, 2.3, 0.1, 2.3);
      f.g.ct([0xf0f0f0, 0xf0f0f0], 0, -0.2, 0, 0.7, 3, 0.5); f.g.bx(0xc03a2a, 0, 0.8, 0, 1.24, 0.5, 1.24); f.g.cy(0x3a3a44, 0, 2.8, 0, 0.6, 0.5); f.g.cn(0xc03a2a, 0, 3.3, 0, 0.7, 0.6, 0.7);
      parts.push(draw(g => { g.g.bl(0xfff0a0, 0, 0, 0, 0.3, 0.3, 0.3); g.g.cn(0xfff8d0, 2.2, 0, 0, 0.5, 4, 0.5, 0, 0, Math.PI / 2); })); parts[0].position.y = 3.05;
      parts.tick = t => { parts[0].rotation.y = t * 1.1; };
    } }
  ];

  const KINDS = {
    scope: {
      dur: 17,
      begin(c) {
        const o = c.o, aim = o.aim || [0.5, 0.7, 0.5];
        o.group.updateMatrixWorld(true);
        // from well above the trees, along the way the tube points, so that nothing stands in the way
        c.eye = o.group.localToWorld(new THREE.Vector3(aim[0] * 70, 5.9 + aim[1] * 70 + 40, aim[2] * 70));
        c.sky = o.group.localToWorld(new THREE.Vector3(aim[0] * 130, 5.9 + aim[1] * 130 + 40, aim[2] * 130));
        let h = 0; for (let i = 0; i < o.info.id.length; i++) h = (h * 31 + o.info.id.charCodeAt(i)) >>> 0;
        const S = SIGHTS[h % SIGHTS.length], parts = []; c.parts = parts;
        c.g = draw(f => S.make(f, parts)); c.g.position.copy(c.sky); c.g.lookAt(c.eye); for (const p of parts) c.g.add(p); scene.add(c.g);
        const u = unfound(); c.far = u.best ? new THREE.Vector3(u.best.info.x, u.best.group.position.y + 6, u.best.info.z) : null; c.farD = u.d;
        o.group.visible = false; scopeEl.classList.add('on'); say('It was left pointing at ' + S.say, 9);
        M4.lookAt(c.eye, c.sky, UP); c.q = new THREE.Quaternion().setFromRotationMatrix(M4);
      },
      cam(c, dt, T) {
        if (c.parts.tick) c.parts.tick(T);
        const low = c.t > 10 && c.far && c.farD < 270, tgt = low ? c.far : c.sky;
        if (low && !c.fog && scene.fog) { c.fog = [scene.fog.near, scene.fog.far]; scene.fog.near = 220; scene.fog.far = 760; }
        if (low && !c.told) { c.told = true; say('And lower down: something not yet found, about ' + Math.max(10, Math.round(c.farD / 10) * 10) + ' steps away.', 6); }
        M4.lookAt(c.eye, tgt, UP); Q.setFromRotationMatrix(M4); c.q.slerp(Q, 1 - Math.exp(-dt * 1.5));
        camera.position.copy(c.eye); camera.quaternion.copy(c.q);
        camera.rotateZ(Math.sin(c.t * 0.9) * 0.004); camera.rotateX(Math.sin(c.t * 1.7) * 0.002);
        setFov(low ? 11 : 14);
      },
      end(c) { drop(c.g); c.o.group.visible = true; scopeEl.classList.remove('on'); if (c.fog) { scene.fog.near = c.fog[0]; scene.fog.far = c.fog[1]; } }
    },
    top: {
      dur: 15,
      begin(c) {
        const d = dims(c.o); c.h = d.y + (c.def.high || d.h) + 2.4; c.yaw0 = Math.atan2(P.x - c.o.info.x, P.z - c.o.info.z) + Math.PI;
        const u = unfound();
        say(c.def.say || ('From the top Minni can see ' + (u.n > 1 ? u.n + ' lights that still wait.' : u.n === 1 ? 'one light that still waits.' : 'a long way, and nothing she has not already sniffed.')), 9);
      },
      cam(c) {
        const a = c.yaw0 + (c.t / c.dur) * TAU, x = c.o.info.x, z = c.o.info.z;
        lookFrom(x, c.h, z, x + Math.sin(a) * 60, c.h - 9, z + Math.cos(a) * 60); setFov(A.baseFov());
      }
    },
    room: {
      dur: 15,
      begin(c) {
        c.base = new THREE.Vector3(c.o.info.x, P.y + 520, c.o.info.z);
        const parts = []; c.parts = parts;
        // the room belongs to this one place: the same seed every time Minni comes back to it
        let h = 2166136261; for (const ch of String(c.o.info.id)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
        const r = mulberry32(h | 0), el = Math.sin(A.getTime() * TAU);
        const vr = { r, win: el < -0.12 ? 0x34447e : el < 0.16 ? 0xff9a5a : 0xffe8b0, line: null };
        const p = ownColours(c.def.p || {}, r), flip = r() < 0.5; c.ph = r() < 0.5 ? 0 : Math.PI;
        c.g = draw(f => { ROOMS[c.def.v](f, p, parts, vr); furnish(f, c.def.v, p, vr); });
        c.g.position.copy(c.base); for (const q of parts) c.g.add(q); if (flip) c.g.scale.x = -1; scene.add(c.g);
        // the first room of a kind is told as that kind; after that, each one is told by what is in it
        if (!save.rooms) save.rooms = {};
        const n = save.rooms[c.o.info.type] = (save.rooms[c.o.info.type] || 0) + 1;
        say(vr.line && (n > 1 || !c.def.say) ? vr.line : c.def.say);
      },
      cam(c, dt, T) {
        if (c.parts.tick) c.parts.tick(T);
        const a = Math.sin(c.t * 0.36 + c.ph) * 0.95, b = c.base;
        who.position.set(b.x, b.y, b.z + 0.4); who.rotation.set(0, Math.PI + Math.sin(c.t * 0.5 + 1) * 0.6, 0);
        lookFrom(b.x + Math.sin(a) * 4.3, b.y + 2.1 + Math.sin(c.t * 0.3) * 0.25, b.z + 0.4 + Math.cos(a) * 4.3, b.x - Math.sin(a) * 1.2, b.y + 1.75, b.z - 2.4); setFov(Math.max(A.baseFov(), 72));
      },
      end(c) { drop(c.g); }
    },
    // the cannon: Minni and her friends are inside, the eye stands back and watches the shot go. Leaving early leaves them where they were.
    cannon: {
      dur: 9,
      begin(c) {
        const o = c.o, aim = o.aim || { x: 0, y: 0.56, z: 0.83 }, mz = o.muzzle || { x: 0, y: 10, z: 9 }, hl = Math.hypot(aim.x, aim.z) || 1;
        c.aim = aim; c.y0 = o.group.position.y; c.mx = o.info.x + mz.x; c.my = c.y0 + mz.y; c.mz = o.info.z + mz.z; c.n = 0; c.fired = false;
        // back and to one side, so that the barrel and what it points at are in one picture
        c.cx = o.info.x - aim.x / hl * 25 + aim.z / hl * 14; c.cz = o.info.z - aim.z / hl * 25 - aim.x / hl * 14; c.cy = Math.max(W.ground(c.cx, c.cz), c.y0 - 3) + 3.5;
        const spr = (col, n) => { const a = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.glowTex, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); s.visible = false; scene.add(s); a.push(s); } return a; };
        c.shot = spr(0xfff2c8, 1)[0]; c.tail = spr(0xffc860, 6); c.flash = spr(0xfff2c8, 1)[0];
        c.smoke = []; for (let i = 0; i < 8; i++) { const g = draw(f => f.bl(0xf4f0e8, 0, 0, 0, 1, 0.85, 1)); g.visible = false; scene.add(g); c.smoke.push(g); }
        c.hid = (A.party ? A.party() : []).filter(f => f.c && f.c.g && f.c.g.visible); for (const f of c.hid) f.c.g.visible = false;
        say(c.def.say);
      },
      cam(c, dt, T) {
        const o = c.o, B = o.barrel, aim = c.aim, u = c.t - 2.6;
        who.position.set(o.info.x, c.y0 - 40, o.info.z);
        if (c.n < 3 && c.t > 0.6 + c.n * 0.6) { c.n++; if (Sfx.beep) Sfx.beep(); }
        if (u >= 0 && !c.fired) { c.fired = true; if (Sfx.boost) Sfx.boost(); }
        // it shivers while the fuse burns, kicks back, and comes forward again
        if (B) { const k = u < 0 ? 0 : Math.exp(-u * 2.6) * 1.7, sh = u < 0 ? Math.sin(T * 50) * 0.035 * c.t : 0; B.position.set(-aim.x * k + sh, -aim.y * k, -aim.z * k); }
        const d = u < 0 ? 0 : u * 36 + u * u * 24, sx = c.mx + aim.x * d, sy = c.my + aim.y * d, sz = c.mz + aim.z * d;
        // the shot grows faint long before it could reach anything: nobody sees it land
        c.shot.visible = u >= 0; c.shot.position.set(sx, sy, sz); c.shot.scale.setScalar(3.2 + d * 0.035); c.shot.material.opacity = 1 - smooth(3, 5.2, u);
        c.tail.forEach((s, i) => { const b = Math.max(0, d - (i + 1) * (2.5 + d * 0.03)); s.visible = u >= 0 && d > 2; s.position.set(c.mx + aim.x * b, c.my + aim.y * b, c.mz + aim.z * b); s.scale.setScalar((2.4 + d * 0.02) * (1 - i * 0.13)); s.material.opacity = (0.7 - i * 0.1) * (1 - smooth(3, 5.2, u)); });
        c.flash.visible = u >= 0 && u < 0.45; c.flash.position.set(c.mx, c.my, c.mz); c.flash.scale.setScalar(4 + u * 60);
        c.smoke.forEach((g, i) => { const v = u - i * 0.04, a = i * 2.4; g.visible = v > 0 && v < 5; if (g.visible) { const w = 1 - Math.exp(-v * 1.4); g.position.set(c.mx + aim.x * (1 + w * 4 + i * 0.3) + Math.sin(a) * w * 2.4, c.my + aim.y * (1 + w * 4) + Math.cos(a * 1.3) * w * 1.6 + v * 0.5, c.mz + aim.z * (1 + w * 4 + i * 0.3) + Math.cos(a) * w * 2.4); g.scale.setScalar(0.9 + w * 2 + v * 0.25); } });
        const k = smooth(0, 1.8, u), fx = o.info.x + aim.x * 5, fy = c.y0 + 6, fz = o.info.z + aim.z * 5;
        lookFrom(c.cx, c.cy, c.cz, lerp(fx, sx, k), lerp(fy, sy, k), lerp(fz, sz, k)); setFov(A.baseFov());
      },
      end(c) {
        if (c.o.barrel) c.o.barrel.position.set(0, 0, 0);
        for (const s of [c.shot, c.flash].concat(c.tail)) { scene.remove(s); s.material.dispose(); }
        for (const g of c.smoke) drop(g); for (const f of c.hid) f.c.g.visible = true;
        if (c.t >= c.dur && A.rocket) A.rocket(c.def.to);
      }
    },
    past: {
      dur: 14,
      begin(c) {
        const o = c.o, d = dims(o), parts = []; c.d = d; c.parts = parts;
        c.g = draw(f => { PAST[o.info.type](f, d, parts); });
        c.yaw0 = Math.atan2(P.x - o.info.x, P.z - o.info.z);
        c.g.position.copy(o.group.position); c.g.rotation.y = parts.hide ? c.yaw0 + (parts.side ? Math.PI / 2 : 0) : o.group.rotation.y; for (const p of parts) c.g.add(p); scene.add(c.g);
        if (parts.hide) { o.group.visible = false; c.hid = true; }
        canvas.style.filter = 'sepia(0.85) contrast(1.06) brightness(1.04)';
        c.box = dims({ group: c.g }); c.R = parts.R || Math.max(13, c.box.w * 1.1, c.box.h * 1.25); say(c.def.say);
      },
      cam(c, dt, T) {
        if (c.parts.tick) c.parts.tick(T);
        const o = c.o, b = c.box, a = c.yaw0 + (c.t - 4) * 0.11, R = c.R, y0 = o.group.position.y;
        if (c.def.up) { const k = Math.min(1, c.t / 8), e = k * k * (3 - 2 * k); lookFrom(o.info.x + Math.sin(a) * 44, y0 + 3, o.info.z + Math.cos(a) * 44, o.info.x, y0 + 7 + e * 50, o.info.z); }
        else lookFrom(o.info.x + Math.sin(a) * R, y0 + b.h * 0.45 + 3, o.info.z + Math.cos(a) * R, o.info.x, y0 + b.h * 0.42, o.info.z);
        setFov(A.baseFov());
      },
      end(c) { drop(c.g); if (c.hid) c.o.group.visible = true; canvas.style.filter = A.filter ? A.filter() : ''; }
    },
    tune: {
      dur: 11,
      begin(c) {
        const o = c.o; c.d = dims(o); c.yaw0 = Math.atan2(P.x - o.info.x, P.z - o.info.z);
        c.parts = []; for (let i = 0; i < 7; i++) { const g = draw(f => { f.g.bl([0xffe08a, 0xff9ac0, 0x9ad8ff][i % 3], 0, 0, 0, 0.34, 0.26, 0.2); f.g.st(0xffffff, 0.15, 0, 0, 0, 1, 0, 0.8, 0.025); }); scene.add(g); c.parts.push(g); }
        const list = TUNES[c.def.tune](); if (Sfx.tune) Sfx.tune(list); if (TUNE_EXTRA[c.def.tune]) TUNE_EXTRA[c.def.tune]();
        c.dur = Math.max(8, list.reduce((m, n) => Math.max(m, n[1] + n[2]), 0) + 1.5); say(c.def.say);
      },
      cam(c, dt) {
        const o = c.o, a = c.yaw0 + c.t * 0.16, R = Math.max(9, c.d.w * 1.3), y0 = o.group.position.y;
        for (let i = 0; i < c.parts.length; i++) { const u = ((c.t * 0.16 + i / 7) % 1), g = c.parts[i]; g.position.set(o.info.x + Math.sin(i * 2.4 + u * 2) * (1 + u * 2.5), y0 + c.d.h * 0.6 + u * 7, o.info.z + Math.cos(i * 1.7 + u * 2) * (1 + u * 2.5)); g.scale.setScalar(0.5 + Math.sin(u * Math.PI) * 0.8); g.quaternion.copy(camera.quaternion); }
        lookFrom(o.info.x + Math.sin(a) * R, y0 + c.d.h * 0.5 + 2.5, o.info.z + Math.cos(a) * R, o.info.x, y0 + c.d.h * 0.55, o.info.z); setFov(A.baseFov());
      },
      end(c) { for (const g of c.parts) drop(g); if (Sfx.hush) Sfx.hush(); }
    },
    // the small ones
    // sleep: the picture stays (1.9.1: it used to go black, which looked like a fault). Minni lies on the bed and the night goes over.
    sleep: {
      dur: 8.5,
      begin(c) {
        const o = c.o; c.yaw0 = Math.atan2(P.x - o.info.x, P.z - o.info.z); c.t0 = A.getTime(); c.s = o.group.scale.x || 1;
        c.span = (((0.07 - c.t0) % 1) + 1) % 1; if (c.span < 0.1) c.span += 1;
        say('Minni turns round three times and sleeps. The night goes over her without a sound.', 8);
      },
      cam(c, dt) {
        const o = c.o, y0 = o.group.position.y, a = c.yaw0 + c.t * 0.08, turn = Math.min(1, c.t / 1.8);
        A.setTime((c.t0 + c.span * smooth(1.6, c.dur - 1.2, c.t)) % 1);
        who.position.set(o.info.x, y0 + 1.74 * c.s, o.info.z); who.rotation.set(0, o.group.rotation.y + turn * turn * (3 - 2 * turn) * TAU * 3, 0);
        lookFrom(o.info.x + Math.sin(a) * 15, y0 + 6.5, o.info.z + Math.cos(a) * 15, o.info.x, y0 + 2.2, o.info.z); setFov(A.baseFov());
      },
      end(c) { A.setTime(0.07); if (c.t >= c.dur - 0.3) say('When she wakes it is morning, and nothing was missed.', 7); }
    },
    lever: {
      dur: 10,
      begin(c) { c.yaw0 = Math.atan2(P.x - c.o.info.x, P.z - c.o.info.z); say('The lever goes forward. A day goes by, and a night, and another day. Minni has not moved at all.', 9); },
      cam(c, dt) { const k = Math.sin(Math.min(1, c.t / c.dur) * Math.PI); A.setTime((A.getTime() + dt * 0.3 * k) % 1); const o = c.o, a = c.yaw0 + c.t * 0.1; lookFrom(o.info.x + Math.sin(a) * 15, o.group.position.y + 5, o.info.z + Math.cos(a) * 15, o.info.x, o.group.position.y + 9, o.info.z); setFov(A.baseFov()); }
    },
    mirror: {
      dur: 8,
      begin(c) { P.yaw = Math.atan2(c.o.info.x - P.x, c.o.info.z - P.z); say('Minni looks at Minni. Minni approves.', 7); },
      cam(c) { const o = c.o, dx = P.x - o.info.x, dz = P.z - o.info.z, d = Math.hypot(dx, dz) || 1, k = Math.max(0, 1 - 2.6 / d); lookFrom(o.info.x + dx * k + dz / d * Math.sin(c.t * 0.5) * 0.5, P.y + 1.5 * size, o.info.z + dz * k - dx / d * Math.sin(c.t * 0.5) * 0.5, P.x, P.y + 1.25 * size, P.z); setFov(34); }
    },
    well: {
      dur: 8,
      begin(c) { c.yaw0 = Math.atan2(P.x - c.o.info.x, P.z - c.o.info.z); for (let i = 0; i < 3; i++) setTimeout(() => Sfx.plip(), 900 + i * 700); setTimeout(() => Sfx.bark(), 3200); setTimeout(() => Sfx.woof(), 5200); say('Minni barks into the well. After a while the well barks back.', 8); },
      cam(c) { const o = c.o, k = o.group.scale.x, a = c.yaw0 + Math.sin(c.t * 0.4) * 0.25, y0 = o.group.position.y; lookFrom(o.info.x + Math.sin(a) * 1.5 * k, y0 + 5.1 * k, o.info.z + Math.cos(a) * 1.5 * k, o.info.x, y0 + 1.2 * k, o.info.z); setFov(58); }
    }
  };

  // Things that happen at once, with no change of view.
  const NOW = {
    drink() {
      sizeWant = sizeWant < 1 ? 2.3 : sizeWant > 1 ? 1 : 0.34; sizeT = sizeWant === 1 ? 0 : 45;
      say(sizeWant < 1 ? 'Minni is suddenly very small. The grass has become a forest.' : sizeWant > 1 ? 'And now she is very large, which she has always suspected.' : 'Back to the size a dog should be.', 8); Sfx.boost && Sfx.boost();
    },
    rub(o) {
      if (!save.rub) save.rub = {};
      if (save.rub[o.info.id]) { say('The lamp has nothing left to give. It still likes being rubbed.', 7); return; }
      let n = 0; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, x = o.info.x + Math.sin(a) * 11, z = o.info.z + Math.cos(a) * 11; if (W.ground(x, z) > 0.3 && W.addWisp(x, z, 'rub:' + o.info.id + ':' + i)) n++; }
      save.rub[o.info.id] = 1; Sfx.wisp && Sfx.wisp(3);
      say(n ? 'Three wishes is the custom. Minni wished three times for the same thing, and here it is.' : 'The lamp grows warm, and that is all.', 9);
    },
    read() {
      const have = new Set(W.foundType ? W.foundType.values() : []), left = Object.keys(NAME_FIX).filter(k => !have.has(k));
      if (!left.length) { say('Minni has been to every place in every book here. She lies down on the atlas.', 8); return; }
      const k = left[Math.floor(Math.random() * left.length)], st = (typeof STORIES !== 'undefined' && STORIES[k] && STORIES[k][0]) || '', m = st.match(/^.*?[.!?](?=\s|$)/), first = m ? m[0] : '';
      say('A book falls open at "' + NAME_FIX[k] + '". ' + first + ' It is out there somewhere.', 14);
    }
  };

  // ---------- running one ----------
  function start(o) {
    const def = MORE[o.info.type]; if (!def || cur) return;
    save.more[o.info.type] = (save.more[o.info.type] || 0) + 1;
    if (def.k === 'now' && NOW[def.f]) { NOW[def.f](o); btn.classList.remove('on'); near = null; scanT = 4; return; }
    const K = KINDS[def.k === 'now' ? def.f : def.k]; if (!K || !KT()) return;
    cur = { o, def, K, t: 0, dur: K.dur, phase: 'in', pt: 0, fov: camera.fov, live: false, dark: K.dark || 0.34 };
    veil.classList.add('on'); hud.classList.add('busy'); btn.textContent = 'Back'; btn.classList.add('on', 'back');
  }
  function stop() { if (cur && cur.phase === 'run') { cur.phase = 'out'; cur.pt = 0; veil.classList.add('on'); if (said && cur.t < cur.K.dur - 0.5) hint(said, 1.4); } }
  function finish() {
    const c = cur; if (!c) return;
    try { if (c.live && c.K.end) c.K.end(c); } catch (e) { lastErr = e; /* the view goes back whatever happens */ }
    scopeEl.classList.remove('on'); canvas.style.filter = A.filter ? A.filter() : '';
    camera.fov = c.fov; camera.updateProjectionMatrix();
    cur = null; veil.classList.remove('on'); hud.classList.remove('busy'); btn.classList.remove('on', 'back'); near = null; scanT = 1.5;
  }
  btn.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (cur) stop(); else if (near && A.mode() === 'play') start(near); });

  return {
    on: () => !!cur,
    stop() { if (cur) { if (cur.phase === 'in') finish(); else stop(); } },
    size: () => size,
    err: () => lastErr,
    phase: () => (cur ? cur.phase : ''),
    list: () => MORE,
    start,
    update(T, dt, playing) {
      // the size Minni is, after a drink
      if (sizeT > 0 && !cur) { sizeT -= dt; if (sizeT <= 0) { sizeWant = 1; say('It wears off. Minni is Minni-sized again.', 6); } }
      if (size !== sizeWant) { size += (sizeWant - size) * Math.min(1, dt * 3); if (Math.abs(size - sizeWant) < 0.005) size = sizeWant; who.scale.setScalar(1.3 * size); }
      if (cur) {
        const c = cur; c.pt += dt;
        if (c.phase === 'in' && c.pt > c.dark) {
          try { c.K.begin(c); c.live = true; if (c.K.mid) c.K.mid(c); } catch (e) { lastErr = e; finish(); return; }
          c.phase = 'run'; c.pt = 0; if (!c.K.mid) veil.classList.remove('on');
        } else if (c.phase === 'run') { c.t += dt; if (c.t > c.dur || !playing) stop(); }
        else if (c.phase === 'out' && c.pt > 0.34) finish();
        return;
      }
      if (!playing) { if (near) { near = null; btn.classList.remove('on'); } return; }
      scanT -= dt; if (scanT > 0) return; scanT = 0.25;
      let best = null, bd = 1e9;
      for (const o of W.active.values()) {
        if (!o.found || !MORE[o.info.type]) continue;
        const d = Math.hypot(o.info.x - P.x, o.info.z - P.z), reach = Math.max(11, (o.solidR || 0) * (o.group.scale.x || 1) + 6);
        if (d < reach && d < bd) { bd = d; best = o; }
      }
      if (best !== near) {
        near = best;
        if (best) {
          btn.textContent = MORE[best.info.type].w; btn.classList.add('on');
          if (!save.moreHint) { save.moreHint = 1; setTimeout(() => { if (near && !cur) hint('This place has something more. The button above Bark shows what.', 9); }, 6500); }
        } else btn.classList.remove('on');
      }
    },
    // returns true when it has placed the view itself
    camera(dt, T) {
      const c = cur; if (!c || !c.live || !c.K.cam) return false;
      try { c.K.cam(c, dt, T); } catch (e) { lastErr = e; finish(); return false; }
      return true;
    }
  };
}
