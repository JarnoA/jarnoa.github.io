'use strict';
// Fairy tales, rhymes and old novels of western Europe, and two from America.
tales({
  t_slipper: ['French fairy tale', 0xbfe8ff, 'The Glass Slipper', 'One glass slipper on a cushion, far too big for anyone. In the French tale the other one was enough to find her.'],
  t_pumpkin: ['French fairy tale', 0xffb060, 'The Pumpkin Coach', 'A pumpkin on four wheels. In the tale it is a coach until midnight. Here it seems to be a little after.'],
  t_beanstalk: ['English folktale', 0x9dff9a, 'The Beanstalk', 'It grew overnight from a handful of beans. In the English tale Jack climbed it to a giant\'s house. The leaves hold a dog too.'],
  t_gingerbread: ['German fairy tale', 0xffc890, 'The Gingerbread House', 'Walls of gingerbread and a roof of icing, as in the German tale of the two lost children. Minni has licked one corner. Only one.'],
  t_rapunzel: ['German fairy tale', 0xffe08a, 'The Tower Without a Door', 'A tower with one window and no door or stair. In the German tale the only way up was the long braid of the girl who lived at the top.'],
  t_spindle: ['French fairy tale', 0xe0b0ff, 'The Spinning Wheel', 'It still turns. In the tale one prick of the spindle put a whole castle to sleep for a hundred years.'],
  t_pea: ['Danish fairy tale', 0xb8ffb0, 'The Princess\'s Bed', 'Twenty mattresses, and one pea under them all. In Andersen\'s tale only a real princess could feel it. Minni would sleep fine.'],
  t_tellapple: ['Swiss legend', 0xff9a80, 'The Apple and the Arrow', 'An apple on a post with a crossbow bolt through the middle. In the Swiss legend William Tell had to shoot it off his own son\'s head. He did not miss.'],
  t_bremen: ['German fairy tale', 0xffd8a0, 'The Town Musicians', 'A donkey, a dog, a cat and a rooster, standing on one another. In the German tale they were too old to work, set out to be musicians, and frightened a gang of robbers out of a house. Minni approves of the dog.'],
  t_frogking: ['German fairy tale', 0x9affc8, 'The Frog and the Golden Ball', 'A frog in a small crown, minding a golden ball. In the German tale he fetched it from the well, and in return wanted to eat from the princess\'s plate and sleep on her pillow. Minni understands.'],
  t_piper: ['German legend', 0xd0c0ff, 'The Piper\'s Pipe', 'A long pipe, and a line of stone rats that seem to be following it. The town of Hamelin promised the piper his pay and then did not give it. That was the mistake.'],
  t_pinocchio: ['Italian story', 0xffd090, 'The Wooden Boy', 'A wooden puppet, sitting down, with a nose so long that a bird has landed on it. In the Italian story it grew every time he told a lie.'],
  t_drinkme: ['English story', 0xa0e0ff, 'The Bottle and the Little Door', 'A bottle with a label that says DRINK ME, beside a door too small even for Minni. In the English story about Alice, the trouble was never being the right size.'],
  t_grin: ['English story', 0xffb0e0, 'The Grin Without a Cat', 'A tree with a wide smile on one branch and no cat around it. In the English story the cat faded away slowly, and the grin stayed for some time after the rest had gone.'],
  t_watch: ['Irish story', 0xffe6a0, 'The Giant\'s Watch', 'A pocket watch the size of a pond, with small ladders leaned against it. In Swift\'s story the little people decided it must be the giant\'s god, because he never did anything without looking at it.'],
  t_treasure: ['Scottish story', 0xffd060, 'The Spot Marked X', 'An open chest, a spade, and an X scratched in the ground. A Scottish story about a boy, a map and an island made everybody expect exactly this.'],
  t_ozhouse: ['American story', 0xffe870, 'The House That Came by Whirlwind', 'A farmhouse, set down crooked as if dropped from high up. In the American story a whirlwind carried it to another land, with a girl and her small dog inside. The dog was called Toto. He did fine.'],
  t_pigs: ['English fairy tale', 0xffc0b0, 'The Three Little Houses', 'Three small houses in a row: straw, sticks and brick. In the English tale only one was still standing at the end. A wolf did the testing.'],
  t_chairs: ['English fairy tale', 0xf0d0a0, 'The Three Chairs', 'Three chairs: too big, too small, and just right. In the English tale somebody tried them all without asking, and then the bears came home.'],
  t_humpty: ['English rhyme', 0xfff0d0, 'The One Who Sat on a Wall', 'Somebody round and calm, sitting on a wall. The English rhyme never actually says he is an egg. Everybody just knows.'],
  t_cowmoon: ['English rhyme', 0xe8f0ff, 'The Cow and the Moon', 'A cow in the middle of a jump over the moon. In the English rhyme the little dog laughed to see such fun. Minni is that dog.'],
  t_holle: ['German fairy tale', 0xe8f4ff, 'Mother Holle\'s Window', 'A window with a feather bed hung out of it, and snow coming down from the feathers. In the German tale the bed must be shaken well, for that is how it snows on earth.'],
  t_rose: ['French fairy tale', 0xff8aa8, 'The Rose in the Snow', 'A rose in flower with snow all round it. In the French tale a merchant picked one for his youngest daughter. The garden turned out to belong to a beast.'],
  t_nutcracker: ['German story', 0xff8070, 'The Nutcracker', 'A wooden soldier with a great jaw, made for cracking nuts. In the German story he led the toys to war against the Mouse King on Christmas night.'],
  t_tinsoldier: ['Danish fairy tale', 0xa0c8ff, 'The Paper Boat', 'A boat folded from newspaper, with a tin soldier standing in it on his one leg. In Andersen\'s tale he sailed down a gutter, was swallowed by a fish, and came home to the very same table.'],
  t_tinderbox: ['Danish fairy tale', 0xffd070, 'The Dog With Eyes Like Teacups', 'A dog with eyes as big as teacups, sitting on a chest of coins. In Andersen\'s tale there were three, and the biggest had eyes like round towers. Minni kept her distance, and then wagged.'],
  t_emperor: ['Danish fairy tale', 0xe0c8ff, 'The Emperor\'s New Clothes', 'Two looms with nothing on them, and a stand for a suit that is not there. In Andersen\'s tale everybody admired the cloth, until a child said what all of them could see.'],
  t_munchausen: ['German tall tale', 0xc8d0e0, 'The Baron\'s Cannonball', 'A cannon, and a cannonball with a saddle mark on it. Baron Munchausen said he rode one over the enemy\'s walls, changed his mind halfway, and came back on another going the other way.']
}, H => ({
  t_slipper(f, a) {
    a.base(6);
    f.bx([0x8a2444, 0xc84a70], 0, 0.2, 0, 8, 1.6, 5.4); for (const sx of [-1, 1]) for (const sz of [-1, 1]) f.g.ic(0xffd060, sx * 4, 1, sz * 2.7, 0.3, 0.4, 0.3);
    const g = [0x9ad4ff, 0xeaf8ff];
    f.bx(g, 0, 2.5, 0.3, 1.7, 0.2, 4.6, 0.3); f.bl(g, 0, 2.3, 2.3, 0.95, 0.62, 1.3); f.bx(g, 0, 2.9, -1.9, 1.7, 1.5, 0.24, -0.1);
    for (const sx of [-1, 1]) f.bx(g, sx * 0.8, 2.6, 0.2, 0.14, 0.8, 4, 0.3);
    f.ct(g, 0, 1.8, -1.8, 0.2, 1.5, 0.5); f.g.oc(0xffffff, 0, 3.3, 2.3, 0.2, 0.3, 0.2); f.g.oc(0xffffff, 0, 4.7, -1.9, 0.12, 0.2, 0.12);
    return 3.4;
  },
  t_pumpkin(f, a) {
    for (let i = 0; i < 6; i++) f.bl([0xe07818, 0xffa040], Math.sin(i * 1.047) * 1.5, 4.4, Math.cos(i * 1.047) * 1.5, 2.6, 3.4, 2.6);
    f.st(0x4f8a3a, 0, 7.6, 0, 0.3, 1, 0, 1.3, 0.3, 1); f.st(0x4f8a3a, 0, 8.6, 0, 1, 0.3, 0.4, 2.2, 0.09);
    f.g.bx(0xfff0b0, 0, 3.4, 4.02, 1.6, 2.2, 0.1); f.g.bx(0xfff0b0, 4.02, 4.2, 0, 0.1, 1.3, 1.4);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { f.rg(0xd8a84a, sx * 3.9, 1.7, sz * 2.9, 1.7, 1.7, 1.2, 0, Math.PI / 2); for (let k = 0; k < 4; k++) f.st(0xd8a84a, sx * 3.9, 1.7, sz * 2.9, 0, Math.cos(k * 0.785), Math.sin(k * 0.785), 1.6, 0.06); }
    f.bx(0x7a5236, 0, 1.6, 0, 7.6, 0.3, 0.3); f.bx(0x7a5236, 0, 1.4, 5.6, 0.3, 0.3, 3.2);
    a.wall(3.6); return 6;
  },
  t_beanstalk(f, a) {
    a.base(5, [0x6a5a3a, 0x7a9a4a]);
    let x = 0, z = 0;
    for (let i = 0; i < 26; i++) {
      const an = i * 0.7, nx = Math.sin(an) * 2.2, nz = Math.cos(an) * 2.2;
      f.st([0x3a8a3a, 0x6aba4a], x, i * 2.2, z, nx - x, 2.3, nz - z, 3.2, 1.25 - i * 0.03); x = nx; z = nz;
      // a leaf to stand on at every turn: a broad block, so it is a real step
      f.bx([0x4aa040, 0x7ad050], Math.sin(an) * 5.2, i * 2.2 + 1.0, Math.cos(an) * 5.2, 4.6, 0.5, 4.6, 0, an);
      if (i % 3 === 0) f.g.bl(0xd8ff9a, Math.sin(an + 1.6) * 2.6, i * 2.2 + 1.6, Math.cos(an + 1.6) * 2.6, 0.4, 0.7, 0.4);
    }
    f.cp([0xffffff, 0xf0f4ff], 0, 56, 0, 9, 3, 9); f.cp(0xffffff, 5, 55.4, 3, 5, 2.4, 5); f.cp(0xffffff, -5, 55.4, -2, 6, 2.2, 6);
    a.orb(0x9dff9a, 58, 16); return 3;
  },
  t_gingerbread(f, a) {
    a.base(8, [0x8a8478, 0xe8f0e0]);
    f.bx([0x8a5226, 0xb87a3a], 0, 0.2, 0, 8, 5, 7);
    for (const s of [-1, 1]) f.bx(0xfff8f0, s * 2.1, 6.9, 0, 5.8, 0.5, 8, 0, 0, -s * 0.72);
    f.bx(0xfff8f0, 0, 5.2, 0, 8.2, 0.4, 7.4); for (const sz of [-1, 1]) f.cn(0x8a5226, 0, 5.4, sz * 3.3, 4, 3.3, 0.2);
    f.bx(0x5a2a1a, 0, 0.2, 3.52, 1.8, 3.2, 0.1); f.g.bl(0xff5060, 0.6, 1.8, 3.62, 0.14, 0.14, 0.14);
    for (const sx of [-1, 1]) { f.g.bx(0xffe9a0, sx * 2.6, 2.2, 3.52, 1.3, 1.4, 0.1); f.st([0xff4050, 0xffffff], sx * 4.3, 0.2, 3.9, 0, 1, 0, 4.4, 0.22); f.rg(0xff4050, sx * 4.3 - sx * 0.5, 4.6, 3.9, 0.5, 0.5, 1.6); }
    const sw = [0xff5060, 0x60d060, 0xffd040, 0x60a0ff, 0xff80c0];
    for (let i = 0; i < 12; i++) f.g.bl(sw[i % 5], (i % 2 ? 1 : -1) * (0.9 + (i % 3) * 1.2), 5.9 + (i % 4) * 0.55, (i - 6) * 0.6, 0.26, 0.2, 0.26);
    f.ct(0x8a5226, 2.6, 6, -1.6, 0.7, 3, 0.7); f.g.bl(0xfff8f0, 2.6, 9.6, -1.6, 0.8, 0.6, 0.8);
    return 6;
  },
  t_rapunzel(f, a) {
    a.base(5);
    f.cy([0x9a968c, 0xc0bcb0], 0, 0.2, 0, 2.8, 22, 2.8); f.cy([0xb0aca0, 0xc8c4b8], 0, 22, 0, 3.6, 4.5, 3.6); f.cn([0x7a3a3a, 0xb05a4a], 0, 26.5, 0, 4.4, 6, 4.4);
    f.g.bx(0xfff0b0, 0, 23, 3.5, 1.6, 2.4, 0.3); f.bx(0x7a5236, 0, 22.7, 3.7, 2.2, 0.3, 0.5);
    // the braid, all the way down
    for (let i = 0; i < 11; i++) f.g.bl(0xf0c040, Math.sin(i * 1.3) * 0.25, 22 - i * 2, 3.9 + (i > 8 ? (i - 8) * 0.7 : 0), 0.42, 1.15, 0.42);
    f.g.bl(0xf0c040, 0, 0.5, 6.2, 0.6, 0.4, 0.9); f.g.bx(0xff6080, 0, 1.6, 5.3, 0.9, 0.3, 0.3);
    a.orb(0xfff0b0, 24, 9, 0, 4); a.wall(3.1); return 3;
  },
  t_spindle(f, a) {
    a.base(4.5);
    f.bx([0x6a4226, 0x9a6a42], 0, 0.2, 0, 1.6, 0.5, 6.4); for (const sz of [-1, 1]) for (const sx of [-1, 1]) f.st(0x6a4226, sx * 0.7, 0.3, sz * 2.8, sx * 0.3, -1, 0, 0.6, 0.14);
    for (const sx of [-1, 1]) f.bx(0x7a5236, sx * 0.55, 0.7, -1.2, 0.26, 4.4, 0.4);
    const wheel = a.mv(p => { p.rg([0x7a5236, 0xa87a52], 0, 0, 0, 3, 3, 1.6, 0, Math.PI / 2); for (let i = 0; i < 6; i++) p.st(0xa87a52, 0, 0, 0, 0, Math.cos(i * 1.047), Math.sin(i * 1.047), 3, 0.08); p.bl(0x6a4226, 0, 0, 0, 0.4, 0.4, 0.4); });
    wheel.position.set(0, 4.6, -1.2); a.tick(t => { wheel.rotation.x = t * 0.9; });
    f.bx(0x7a5236, 0, 0.7, 2.4, 0.3, 3.2, 0.3); f.st(0xa87a52, 0, 3.9, 2.4, 0, 0.2, 1, 1.8, 0.1); f.g.cn(0xfff0ff, 0, 4.26, 4.2, 0.07, 0.7, 0.07, Math.PI / 2);
    f.bl(0xf4f0e8, 0, 3.4, 2.4, 0.5, 0.8, 0.5); f.g.st(0xf4f0e8, 0, 3.9, 2.4, 0, 0.2, -1, 3.8, 0.03);
    return 4.6;
  },
  t_pea(f, a) {
    a.base(5);
    f.bx([0x6a4226, 0x9a6a42], 0, 0.2, 0, 5.2, 0.8, 7.4); f.g.bl(0x7aff60, 0, 1.2, 0, 0.3, 0.3, 0.3);
    const cols = [0xf0a0b0, 0xa0c8f0, 0xf0e0a0, 0xb0e0b0, 0xd0b0f0, 0xf4f0e8];
    for (let i = 0; i < 20; i++) f.bx([cols[i % 6], 0xffffff], Math.sin(i * 2.1) * 0.12, 1.3 + i * 0.62, Math.cos(i * 1.7) * 0.12, 4.8 - (i % 3) * 0.1, 0.6, 7);
    f.bx(0xffffff, 0, 13.7, 2.4, 3.2, 0.5, 1.4); f.bx([0xc8443a, 0xe86a5a], 0, 13.7, -1, 4.9, 0.3, 4.6);
    for (const sx of [-1, 1]) f.st(0x7a5236, sx * 0.6, 0.2, 6.6, 0, 1, -0.2, 14, 0.1); for (let i = 1; i < 13; i++) f.bx(0xa87a52, 0, i * 1.05, 6.6 - i * 0.21, 1.3, 0.12, 0.12);
    return 8;
  },
  t_tellapple(f, a) {
    a.base(4);
    f.cy([0x6a4226, 0x9a6a42], 0, 0.2, 0, 0.5, 5.4, 0.5); f.ds(0x9a6a42, 0, 5.6, 0, 0.5, 1, 0.5);
    f.bl([0xc8242a, 0xff6050], 0, 7.2, 0, 1.9, 1.7, 1.9); f.st(0x6a4226, 0, 8.7, 0, 0.2, 1, 0, 0.8, 0.09); f.bl(0x4aa040, 0.6, 9.3, 0, 0.7, 0.1, 0.36, 0, 0, 0.4);
    f.st(0xc8a060, -4.4, 7.2, 0, 1, 0, 0, 8.8, 0.09); f.cn(0xb8c0c8, 4.4, 7.2, 0, 0.28, 0.9, 0.28, 0, 0, -Math.PI / 2);
    for (const s of [-1, 1]) f.bx(0xf4f0e8, -4.1, 7.2, s * 0.22, 0.9, 0.5, 0.04, 0, 0, 0);
    // the crossbow, left where it was fired
    f.bx(0x7a5236, 0, 0.5, 9, 0.4, 0.4, 4); f.st(0x4a4654, -2.2, 0.75, 10.4, 1, 0, 0, 4.4, 0.1);
    return 7.2;
  },
  t_bremen(f, a) {
    a.base(4.5);
    H.beast(f.at(0, 0.2, 0, 0, 2.6), 0x8a8a94, { c2: 0xb0b0b8, L: 1.7, H: 0.75, ear: 'long', sn: 0.45, nose: 0xe0dcd4 });
    H.beast(f.at(0, 4.1, -0.3, 0, 1.9), 0xb88a52, { c2: 0xd8b07a, L: 1.4, H: 0.5, ear: 'flop', tail: 'up', earc: 0x7a5236 });
    H.beast(f.at(0, 6.4, -0.2, 0, 1.3), 0x3a3a44, { c2: 0x5a5a66, L: 1.2, H: 0.4, tail: 'up', sn: 0.15 });
    H.bird(f.at(0, 7.9, -0.1, 0, 1.5), 0xf4f0e8, { c2: 0xd87a3a, comb: 1, tailc: 0x3a6a4a });
    f.g.oc(0xffe9a0, 0, 10.4, 0.6, 0.2, 0.3, 0.2);
    return 6;
  },
  t_frogking(f, a) {
    f.dr([0x8a8e96, 0xa8acb4], 0, -2.4, 0, 4.2, 3.6); f.g.ds(0x4ac8e0, 0, 1.25, 0, 3.6, 1, 3.6); f.rg(0x7a7e86, 0, 1.2, 0, 4.1, 4.1, 2.4, Math.PI / 2);
    for (const sx of [-1, 1]) f.bx(0x7a5236, sx * 3.9, 1.2, 0, 0.4, 5, 0.4); f.bx(0x7a5236, 0, 6.2, 0, 8.6, 0.4, 0.4); f.cn([0x8a3a2a, 0xb85a3a], 0, 6.6, 0, 5.2, 2.4, 2.2);
    // the frog on the rim
    const g = f.at(0, 1.3, 4.1, 0, 1.6);
    g.bl([0x3a9a3a, 0x7ad050], 0, 0.5, 0, 0.7, 0.5, 0.8); for (const sx of [-1, 1]) { g.bl(0x7ad050, sx * 0.34, 0.95, 0.4, 0.2, 0.2, 0.2); g.bl(0x2a2630, sx * 0.36, 1, 0.55, 0.08, 0.08, 0.06); g.bl(0x3a9a3a, sx * 0.7, 0.25, -0.2, 0.3, 0.25, 0.55); }
    g.cy(0xf0c040, 0, 1.0, 0.1, 0.22, 0.2, 0.22); for (let i = 0; i < 4; i++) g.g.oc(0xffe080, Math.sin(i * 1.57) * 0.2, 1.3, 0.1 + Math.cos(i * 1.57) * 0.2, 0.05, 0.1, 0.05);
    const ball = a.mv(p => p.g.bl(0xffd040, 0, 0, 0, 0.8, 0.8, 0.8)); ball.position.set(1.2, 1.9, 0.6); a.tick(t => { ball.position.y = 1.9 + Math.sin(t * 1.1) * 0.25; });
    a.wall(4.2); return 3;
  },
  t_piper(f, a) {
    a.base(3.5);
    for (const sx of [-1, 1]) f.st(0x7a5236, sx * 0.01, 0.2, sx * 1.4, 0, 1, -sx * 0.5, 4.6, 0.14);
    f.st([0xa87a52, 0xd8b07a], 0, 3.9, -6, 0, 0.12, 1, 12, 0.42); f.cn(0xd8a84a, 0, 5.36, 6, 0.9, 1.4, 0.9, Math.PI / 2); f.rg(0xd8a84a, 0, 4, -5, 0.5, 0.5, 1.4);
    for (let i = 0; i < 6; i++) f.bl(0x2a2630, 0, 4.72 + i * 0.12, -3 + i * 1.2, 0.16, 0.06, 0.16);
    for (let i = 0; i < 9; i++) { const an = 0.4 + i * 0.36, d = 7 + i * 1.5, q = f.at(Math.sin(an) * d * 0.5 - 3, 0, 7 + i * 1.9, 3.4 - an * 0.3, 0.8); q.bl([0x7a7e86, 0x9a9ea6], 0, 0.3, 0, 0.3, 0.28, 0.55); q.bl(0x9a9ea6, 0, 0.42, 0.5, 0.18, 0.17, 0.24); q.st(0xc8a0a0, 0, 0.25, -0.5, 0, 0.2, -1, 0.8, 0.03); for (const sx of [-1, 1]) q.bl(0xc8a0a0, sx * 0.14, 0.6, 0.42, 0.09, 0.09, 0.03); }
    a.o.hum = 1; return 5;
  },
  t_pinocchio(f, a) {
    a.base(5);
    const w = [0xc89858, 0xe8c080];
    f.bx(w, 0, 0.2, 0, 2.6, 1.2, 2.2); for (const sx of [-1, 1]) { f.bx(w, sx * 0.8, 0.3, 2.6, 0.8, 0.8, 3.4); f.bx(0x6a4226, sx * 0.8, 0.3, 4.6, 0.9, 1.5, 0.9); f.st(w, sx * 1.5, 4.6, 0, sx * 0.4, -1, 0.5, 3.2, 0.32); }
    f.bx([0xc8443a, 0xe86a5a], 0, 1.4, 0, 2.5, 3.4, 1.7); f.bx(0x3a5a9a, 0, 1.4, 0.3, 2.6, 1.1, 1.8);
    f.bl(w, 0, 6.3, 0, 1.5, 1.5, 1.5); f.cn([0xffd040, 0xf0a030], 0, 7.4, 0, 1.3, 2.2, 1.3);
    for (const sx of [-1, 1]) f.bl(0x2a2630, sx * 0.55, 6.6, 1.36, 0.16, 0.2, 0.08);
    f.st(w, 0, 6.2, 1.4, 0, 0.05, 1, 5.4, 0.2); f.bl(0x4aa040, 0.2, 6.6, 5.6, 0.5, 0.08, 0.3); f.bl(0x4aa040, -0.3, 6.7, 4.6, 0.4, 0.08, 0.26);
    H.bird(f.at(0, 6.6, 3.6, 1.2, 0.9), 0xd84a3a, { c2: 0xf0a060, y: 0.05 });
    return 6.5;
  },
  t_drinkme(f, a) {
    a.base(5);
    f.cy([0x8ad0e8, 0xc8f0ff], -1.6, 0.2, 0, 1.9, 5, 1.9); f.cn([0xc8f0ff, 0xa8e0f8], -1.6, 5.2, 0, 1.9, 1.6, 1.9); f.cy(0xc8f0ff, -1.6, 6.3, 0, 0.6, 1.5, 0.6); f.dr(0xb88a52, -1.6, 7.6, 0, 0.7, 0.8);
    f.g.cy(0xff80c0, -1.6, 0.3, 0, 1.7, 3.2, 1.7);
    f.bx(0xfff8e8, -0.3, 5.4, 1.2, 2.2, 1.3, 0.08, 0, 0.3, 0.1); f.st(0xc8a060, -1.5, 7.2, 0.5, 0.6, -0.4, 0.4, 2.2, 0.03);
    for (let i = 0; i < 3; i++) f.bx(0x2a2630, -0.6 + i * 0.5, 5.8 + i * 0.05, 1.3 - i * 0.14, 0.36, 0.5, 0.05, 0, 0.3, 0.1);
    // the door that is too small
    f.bx([0xb0aca0, 0xc8c4b8], 3.4, 0.2, 0, 3, 2.2, 0.6); f.bx([0x3a7a5a, 0x5a9a7a], 3.4, 0.2, 0.33, 0.7, 1.1, 0.06); f.g.bl(0xffe080, 3.62, 0.7, 0.4, 0.06, 0.06, 0.06);
    f.g.bx(0xfff0a0, 2.4, 0.22, 2.2, 0.5, 0.05, 0.2, 0, 0.6);
    a.wall(0); return 4.5;
  },
  t_grin(f, a) {
    a.base(4, [0x6a5a3a, 0x7a9a4a]);
    f.st([0x5a4030, 0x7a5a42], 0, 0, 0, 0.1, 1, 0, 9, 1.1, 1); f.st(0x6a4a36, 0.6, 6.5, 0, 1, 0.25, 0.2, 8, 0.5, 1); f.st(0x6a4a36, 0, 8, 0, -0.8, 1, -0.3, 5, 0.45, 1);
    f.bl([0x4a8a4a, 0x7aba6a], -3, 12.5, -1, 4.4, 3, 4); f.bl([0x4a8a4a, 0x7aba6a], 3, 11.5, 1.5, 3.6, 2.6, 3.6); f.bl([0x5a9a5a, 0x8aca7a], 0.5, 14, 0, 3.4, 2.6, 3.4);
    const g = a.mv(p => { for (let i = -5; i <= 5; i++) p.g.bx(0xffffff, i * 0.34, Math.pow(Math.abs(i) / 5, 2) * 1.5, 0, 0.3, 0.44, 0.1, 0, 0, i * 0.11); for (const sx of [-1, 1]) p.g.oc(0xffe060, sx * 1.1, 2.6, 0, 0.3, 0.42, 0.1); });
    g.position.set(4.6, 8.4, 1.4); a.tick(t => { const k = 0.55 + 0.45 * Math.sin(t * 0.5); g.scale.setScalar(0.8 + k * 0.35); g.position.y = 8.4 + Math.sin(t * 0.8) * 0.15; });
    a.wall(1.2); return 9.5;
  },
  t_watch(f, a) {
    a.turn = false; a.base(9);
    f.cy([0xb89040, 0xe8c060], 0, 0.2, 0, 8, 1.6, 8); f.ds(0xfff8e8, 0, 1.82, 0, 7.4, 1, 7.4); f.rg(0xe8c060, 0, 1.8, 0, 7.8, 7.8, 3, Math.PI / 2);
    for (let i = 0; i < 12; i++) f.bx(0x2a2630, Math.sin(i * 0.5236) * 6.4, 1.84, Math.cos(i * 0.5236) * 6.4, 0.3, 0.06, i % 3 ? 0.8 : 1.5, 0, i * 0.5236);
    const h1 = a.mv(p => p.bx(0x2a2630, 0, 0, 2.4, 0.4, 0.1, 4.8)), h2 = a.mv(p => p.bx(0x2a2630, 0, 0, 3.2, 0.22, 0.1, 6.4)), h3 = a.mv(p => p.g.bx(0xd83a2a, 0, 0, 3, 0.08, 0.06, 6.6));
    for (const h of [h1, h2, h3]) h.position.y = 1.95; h2.position.y = 2.05; h3.position.y = 2.15;
    a.tick(t => { h3.rotation.y = -Math.floor(t) * 0.1047; h2.rotation.y = -t * 0.012; h1.rotation.y = -1 - t * 0.001; });
    f.cy(0xe8c060, 0, 0.6, -8.8, 0.9, 0.9, 0.9, Math.PI / 2); f.rg(0xe8c060, 0, 1, -10.4, 1.3, 1.3, 1.6, Math.PI / 2);
    for (const an of [0.6, 2.4, 4.3]) { const q = f.at(Math.sin(an) * 8.6, 0, Math.cos(an) * 8.6, an); for (const sx of [-1, 1]) q.st(0x7a5236, sx * 0.22, 0, 0.7, 0, 1, -0.33, 2.2, 0.04); for (let i = 1; i < 6; i++) q.bx(0xa87a52, 0, i * 0.34, 0.7 - i * 0.11, 0.44, 0.05, 0.05); }
    a.o.hum = 1; return 3;
  },
  t_treasure(f, a) {
    a.base(5, [0x8a7a4a, 0xe8d8a0]);
    f.bx([0x6a4226, 0x9a6a42], 0, 0.2, 0, 4.4, 2.4, 2.8); for (const sx of [-1.6, 0, 1.6]) f.bx(0xd8a84a, sx, 0.2, 0, 0.3, 2.45, 2.86);
    f.bx([0x6a4226, 0x9a6a42], 0, 2.6, -1.9, 4.4, 0.4, 2.8, -1.1); f.bx(0xd8a84a, 0, 2.7, -1.95, 0.3, 0.44, 2.86, -1.1);
    for (let i = 0; i < 16; i++) f.g.bl(0xffd040, Math.sin(i * 2.4) * 1.7, 2.6 + (i % 3) * 0.16, Math.cos(i * 1.7) * 1.0, 0.36, 0.14, 0.36);
    f.g.oc(0xff4060, 0.8, 3.1, 0.3, 0.3, 0.4, 0.3); f.g.oc(0x40c0ff, -1, 3.1, -0.2, 0.26, 0.36, 0.26);
    for (const s of [-1, 1]) f.g.bx(0xc8243a, 0, 0.25, 5.4, 0.5, 0.06, 3.4, 0, s * 0.785);
    f.st(0x7a5236, 3.6, 0.2, 2.2, 0.15, 1, 0.1, 3.6, 0.1); f.bx(0xb8c0c8, 3.5, -0.4, 2.14, 0.8, 1, 0.08, 0.1, 0, -0.15);
    return 3.4;
  },
  t_ozhouse(f, a) {
    a.base(8, [0x6a7a4a, 0x8aba5a]);
    const h = f.at(0, 0.3, 0, 0, 1);
    f.bx([0xd8d4c8, 0xf0ece0], 0, 0.2, 0, 7, 5, 6, 0.05, 0, 0.13);
    for (const s of [-1, 1]) f.bx([0x5a4a4a, 0x7a6a6a], s * 2 - 0.9, 6.5 + s * 0.3, 0.3, 5, 0.4, 6.8, 0.05, 0, 0.13 - s * 0.7);
    f.bx(0x7a3a2a, -1.2, 0.3, 3.05, 1.4, 2.8, 0.1, 0.05, 0, 0.13); f.g.bx(0xfff0b0, 1.7, 2.3, 3.05, 1.3, 1.3, 0.1, 0.05, 0, 0.13);
    f.bx(0x8a5a4a, 1.6, 6, -1.4, 1, 3, 1, 0.05, 0, 0.13);
    // the first bricks of a yellow road, starting in a curl at the door
    for (let i = 0; i < 26; i++) { const an = i * 0.5, d = 1 + i * 0.36; f.g.bx(i % 2 ? 0xf0c020 : 0xffe060, -1.2 + Math.sin(an) * d, 0.22, 5 + Math.cos(an) * d * 0.5 + i * 0.3, 0.9, 0.06, 0.6, 0, an); }
    H.beast(f.at(-3.4, 0.2, 5.2, 0.6, 0.9), 0x2a2630, { c2: 0x4a4654, L: 1.1, H: 0.35, ear: 'up', tail: 'up' });
    void h; return 5;
  },
  t_pigs(f, a) {
    a.turn = false; a.base(10);
    // straw
    f.cy([0xd8b850, 0xf0d870], -6.4, 0.2, 0, 2.2, 2.6, 2.2); f.cn([0xc8a040, 0xf0d870], -6.4, 2.8, 0, 2.9, 2.6, 2.9); f.bx(0x5a3a1a, -6.4, 0.2, 2.2, 1, 1.7, 0.1);
    // sticks
    f.bx([0x8a6238, 0xa87a52], 0, 0.2, 0, 3.8, 2.8, 3.6); for (let i = -3; i <= 3; i++) f.st(0x6a4226, i * 0.6, 0.2, 1.84, 0, 1, 0, 2.8, 0.07);
    for (const s of [-1, 1]) f.bx(0x6a4226, s * 1.05, 3.8, 0, 2.9, 0.25, 4.2, 0, 0, -s * 0.7); f.bx(0x3a2a1a, 0, 0.2, 1.86, 0.9, 1.6, 0.1);
    // brick
    f.bx([0xa8482a, 0xc8684a], 6.4, 0.2, 0, 4.2, 3.4, 4);
    for (let j = 0; j < 5; j++) f.bx(0xe8d8c8, 6.4, 0.75 + j * 0.62, 0, 4.24, 0.06, 4.04);
    for (const s of [-1, 1]) f.bx([0x5a4a4a, 0x7a6a6a], 6.4 + s * 1.15, 4.5, 0, 3.2, 0.3, 4.6, 0, 0, -s * 0.7); f.bx(0xa8482a, 7.6, 4, -0.8, 0.9, 2.6, 0.9); f.g.bl(0xf0f0f0, 7.6, 7.2, -0.8, 0.5, 0.4, 0.5);
    f.bx(0x3a5a3a, 6.4, 0.2, 2.02, 1, 1.9, 0.1); f.g.bx(0xfff0b0, 7.7, 1.7, 2.02, 0.8, 0.8, 0.1);
    // somebody pink at the brick window, somebody grey outside
    f.bl(0xf0a0a8, 7.7, 2.1, 2.1, 0.3, 0.26, 0.1);
    H.beast(f.at(-2.8, 0.2, 5.6, 2.2, 1.5), 0x6a6e78, { c2: 0x9a9ea8, L: 1.5, H: 0.6, ear: 'up', tail: 'bush', sn: 0.5 });
    return 4;
  },
  t_chairs(f, a) {
    a.turn = false; a.base(8);
    const chair = (x, s, c, c2) => { const q = f.at(x, 0.2, 0, 0, s); q.bx([c, c2], 0, 1.5, 0, 1.6, 0.26, 1.6); for (const sx of [-1, 1]) { q.bx(c, sx * 0.68, 0, 0.68, 0.22, 1.5, 0.22); q.bx(c, sx * 0.68, 0, -0.68, 0.22, 3.6, 0.22); } q.bx([c, c2], 0, 2.5, -0.68, 1.5, 1, 0.16); q.bx(c2, 0, 1.76, 0, 1.3, 0.14, 1.3); };
    chair(-5, 2.6, 0x6a4226, 0x9a6a42); chair(0.6, 1.7, 0x7a5236, 0xa87a52); chair(5, 1, 0x8a6238, 0xc8a070);
    // three bowls on the middle chair's arm of ground: big, middling, small
    for (const b of [[-5, 4.6, 0.9, 0xc8443a], [0.6, 3.2, 0.65, 0x3a7ab8], [5, 2, 0.42, 0xd8a030]]) { f.cp(b[3], b[0], b[1] + 0.2, 0, b[2], -b[2] * 0.7, b[2]); f.g.ds(0xfff0d0, b[0], b[1] + 0.16, 0, b[2] * 0.85, 1, b[2] * 0.85); }
    return 5;
  },
  t_humpty(f, a) {
    a.turn = false; a.base(7);
    f.bx([0xa8482a, 0xc8684a], 0, 0.2, 0, 11, 5, 1.8); for (let j = 0; j < 7; j++) f.bx(0xe8d8c8, 0, 0.8 + j * 0.62, 0, 11.04, 0.06, 1.84); f.bx(0xc8c4b8, 0, 5.2, 0, 11.4, 0.3, 2.2);
    const e = a.mv(p => {
      p.bl([0xf8f0e0, 0xfffaf0], 0, 2, 0, 1.6, 2.1, 1.6);
      for (const sx of [-1, 1]) { p.bl(0x2a2630, sx * 0.5, 2.6, 1.38, 0.13, 0.16, 0.08); p.st(0x3a5a9a, sx * 0.6, 0.6, 0.9, sx * 0.1, -0.3, 1, 1.5, 0.16); p.bl(0x6a4226, sx * 0.75, 0.2, 2.4, 0.2, 0.2, 0.34); p.st(0xf8f0e0, sx * 1.5, 2, 0.2, sx, -0.6, 0.3, 1.2, 0.1); }
      p.g.bx(0xd8442a, 0, 2.0, 1.56, 0.7, 0.1, 0.08); p.bx(0x3a5a9a, 0, 0.2, 0, 1.8, 0.8, 1.6); p.bx(0xd8442a, 0, 1.3, 1.5, 0.5, 0.3, 0.1);
    });
    e.position.set(0, 5.3, 0); a.tick(t => { e.rotation.z = Math.sin(t * 0.7) * 0.07; });
    return 7.5;
  },
  t_cowmoon(f, a) {
    a.turn = false; a.base(6);
    f.g.bl(0xfff8d0, -1, 6.4, 0, 3.6, 3.6, 3.6); for (const q of [[-2.2, 7.6, 0.8], [0.2, 5.2, 0.6], [-0.4, 7.9, 0.5]]) f.bl(0xe8dcb0, q[0], q[1], 3.2, q[2], q[2], 0.3); f.st(0x8a8e96, -1, 0.2, 0, 0, 1, 0, 3, 0.3, 1);
    const cow = a.mv(p => H.beast(p.at(0, 0, 0, Math.PI / 2, 2.2), 0xf4f0e8, { c2: 0xffffff, L: 1.9, H: 0.7, ear: 'horn', sn: 0.4, nose: 0xf0a0a8 }));
    a.mv(p => { for (const q of [[0.3, 0.2], [-0.5, -0.3], [0.1, -0.7]]) p.bl(0x2a2630, q[0], 0, q[1], 0.01, 0.01, 0.01); });
    a.tick(t => { const k = (t * 0.25) % 1, an = Math.PI * (1 - k); cow.position.set(Math.cos(an) * 9 - 1, 2 + Math.sin(an) * 12.5, 0); cow.rotation.z = (k - 0.5) * 1.3; });
    H.beast(f.at(5, 0.2, 4.6, -2.3, 1), 0xc08a4a, { c2: 0xd8b07a, L: 1.2, H: 0.4, sit: 1, ear: 'flop', earc: 0x7a5236 });
    a.orb(0xfff8d0, 6.4, 13, -1, 0); return false;
  },
  t_holle(f, a) {
    a.turn = false; a.base(5);
    f.bx([0xd8d4c8, 0xf0ece0], 0, 0.2, 0, 7, 12, 1.2); f.bx([0x7a3a3a, 0xa05a4a], 0, 12.2, 0, 8, 0.5, 2.6); for (const s of [-1, 1]) f.bx([0x7a3a3a, 0xa05a4a], s * 1.9, 13.7, 0, 4.8, 0.4, 2.6, 0, 0, -s * 0.6);
    f.bx(0x3a2a2a, 0, 7.2, 0.5, 3, 3.4, 0.4); for (const sx of [-1, 1]) f.bx([0x3a7a5a, 0x5a9a7a], sx * 2.3, 7.2, 0.7, 1.5, 3.4, 0.14, 0, sx * 0.5);
    f.bl([0xfff4f4, 0xffffff], 0, 7.4, 1.2, 1.5, 0.9, 0.8); f.bx([0xf0d0d8, 0xffffff], 0, 5.2, 1.3, 2.6, 2.4, 0.5, -0.12);
    const sn = a.mv(p => { for (let i = 0; i < 46; i++) p.g.ic(0xffffff, Math.sin(i * 2.4) * 2.6, (i * 0.37) % 6, 1.6 + Math.cos(i * 1.3) * 1.4, 0.09, 0.09, 0.09); });
    const sn2 = a.mv(p => { for (let i = 0; i < 46; i++) p.g.ic(0xffffff, Math.cos(i * 1.9) * 2.6, (i * 0.41) % 6, 1.8 + Math.sin(i * 2.7) * 1.4, 0.08, 0.08, 0.08); });
    a.tick(t => { sn.position.y = 5.6 - ((t * 0.9) % 6); sn2.position.y = 5.6 - ((t * 0.9 + 3) % 6); });
    f.cp([0xf4f8ff, 0xffffff], 0, 0.2, 2.4, 3.2, 0.7, 1.8);
    return 7.5;
  },
  t_rose(f, a) {
    f.dr([0xe8f0f8, 0xffffff], 0, -2.4, 0, 6, 2.7);
    f.st([0x2a6a3a, 0x4a9a4a], 0, 0.2, 0, 0.12, 1, 0.05, 7.4, 0.32); f.st(0x3a8a3a, 0.4, 3, 0.1, 1, 0.5, 0.3, 2.4, 0.12); f.st(0x3a8a3a, 0.5, 4.6, 0.2, -1, 0.5, -0.2, 2.2, 0.12);
    for (const q of [[2.6, 4.3, 0.8, 0.3], [-1.7, 5.9, -0.3, -0.4]]) f.bl([0x3a8a3a, 0x6aba5a], q[0], q[1], q[2], 1.2, 0.12, 0.6, 0, 0, q[3]);
    for (let i = 0; i < 7; i++) f.cn(0x2a6a3a, 0.3 + Math.sin(i * 2.2) * 0.3, 1 + i * 0.8, Math.cos(i * 2.2) * 0.3, 0.07, 0.4, 0.07, Math.cos(i * 2.2) * 1.2, 0, -Math.sin(i * 2.2) * 1.2);
    const r = a.mv(p => { p.bl([0xb81838, 0xe83a5a], 0, 0, 0, 1.2, 1.3, 1.2); for (let i = 0; i < 7; i++) p.bl([0xc8243a, 0xff6a80], Math.sin(i * 0.9) * 1.05, -0.1 + (i % 2) * 0.3, Math.cos(i * 0.9) * 1.05, 0.9, 1.1, 0.34, 0, i * 0.9); for (let i = 0; i < 5; i++) p.bl(0x3a8a3a, Math.sin(i * 1.26) * 0.9, -1.2, Math.cos(i * 1.26) * 0.9, 0.24, 0.6, 0.24); });
    r.position.set(0.9, 8.6, 0.38); a.tick(t => { r.rotation.y = Math.sin(t * 0.4) * 0.3; });
    f.g.bl(0xff6a80, 2.4, 0.4, 1.2, 0.5, 0.06, 0.34, 0, 0.5); f.cp(0xffffff, -2.6, 0.3, 1.6, 1.6, 0.5, 1.2);
    return 8.6;
  },
  t_nutcracker(f, a) {
    a.base(4.5);
    for (const sx of [-1, 1]) { f.bx([0xf4f0e8, 0xffffff], sx * 0.75, 1.2, 0, 1.1, 3.8, 1.2); f.bx(0x2a2630, sx * 0.75, 0.2, 0.15, 1.2, 1.3, 1.6); f.bx([0xc8243a, 0xe84a5a], sx * 2, 5, 0, 0.8, 3.6, 1); f.bl(0xf4f0e8, sx * 2, 4.7, 0, 0.45, 0.45, 0.45); f.g.bx(0xf0c040, sx * 2, 8.4, 0, 1.1, 0.3, 1.2); }
    f.bx([0xc8243a, 0xe84a5a], 0, 5, 0, 3.2, 3.8, 1.9); for (let i = 0; i < 3; i++) f.g.bx(0xf0c040, 0, 5.6 + i * 1, 0.98, 2.2, 0.16, 0.06);
    f.bx(0x2a2630, 0, 4.7, 0, 3.3, 0.5, 2); f.g.bx(0xf0c040, 0, 4.75, 1.02, 0.7, 0.4, 0.06);
    f.bx([0xe8c8a0, 0xf0d8b8], 0, 9.6, 0, 2.3, 1.8, 2); const jaw = a.mv(p => { p.bx(0xe8c8a0, 0, -0.9, 0.3, 2.1, 0.9, 1.7); for (let i = -2; i <= 2; i++) p.bx(0xffffff, i * 0.38, -0.2, 1.06, 0.3, 0.34, 0.1); });
    jaw.position.set(0, 9.6, 0); a.tick(t => { jaw.position.y = 9.6 - Math.max(0, Math.sin(t * 1.6)) * 0.5; });
    for (let i = -2; i <= 2; i++) f.bx(0xffffff, i * 0.38, 9.6, 1.02, 0.3, 0.3, 0.1);
    for (const sx of [-1, 1]) f.bl(0x2a2630, sx * 0.55, 10.7, 1.02, 0.18, 0.22, 0.08); f.bx(0xf4f0e8, 0, 9.5, 0, 2.5, 1.3, 2.2, 0, 0, 0); f.bx(0x2a2630, 0, 11.4, 0, 2.5, 2.6, 2.2); f.g.bx(0xf0c040, 0, 11.5, 1.12, 2.5, 0.3, 0.06); f.g.oc(0xf0c040, 0, 14.6, 0, 0.3, 0.6, 0.3);
    f.bx([0x8a6238, 0xa87a52], 0, 5.4, -1.4, 0.5, 5, 0.6, 0.5);
    return 9;
  },
  t_tinsoldier(f, a) {
    a.base(6, [0x6a7a8a, 0x8ab8d8]);
    const pb = [0xf4f0e8, 0xffffff];
    const boat = a.mv(p => {
      p.cn(pb, 0, 0.9, 0, 1.9, 5.4, 1, Math.PI / 2); p.cn(pb, 0, 0.9, 0, 1.9, 5.4, 1, -Math.PI / 2); p.cn(pb, 0, 0.7, 0, 2, 3.8, 0.5);
      for (let i = 0; i < 5; i++) p.bx(0x8a8e96, -1.2 + Math.abs(i - 2) * 0.36, 0.7 + (i % 2) * 0.3, -2.2 + i * 1.1, 0.04, 0.1, 0.8, 0, (i - 2) * -0.16);
      const s = p.at(0, 1.7, 1.9, 0, 1.1);
      s.bx([0x3a5a9a, 0x5a7aba], 0, 0, 0, 0.26, 1.2, 0.26); s.bx([0xc8243a, 0xe84a5a], 0, 1.2, 0, 0.8, 1.1, 0.5); s.bl(0xe8c8a0, 0, 2.6, 0, 0.3, 0.3, 0.3); s.bx(0x2a2630, 0, 2.8, 0, 0.5, 0.7, 0.5); s.st(0x8a8e96, 0.5, 1.1, 0, 0, 1, 0, 2, 0.04); s.g.cn(0xd8dce4, 0.5, 3.1, 0, 0.05, 0.4, 0.05);
    });
    a.tick(t => { boat.position.y = 0.5 + Math.sin(t * 1.1) * 0.2; boat.rotation.z = Math.sin(t * 0.8) * 0.06; boat.rotation.x = Math.sin(t * 0.6) * 0.04; });
    f.g.ds(0x7ad8f0, 0, 0.26, 0, 5.4, 1, 5.4);
    return 5;
  },
  t_tinderbox(f, a) {
    a.base(5);
    f.bx([0x6a4226, 0x9a6a42], 0, 0.2, 0, 4.6, 2.6, 3.2); for (const sx of [-1.7, 0, 1.7]) f.bx(0x8a8e96, sx, 0.2, 0, 0.3, 2.66, 3.26); for (let i = 0; i < 10; i++) f.g.bl(0xf0c040, Math.sin(i * 2.3) * 2.6, 0.3, 2.2 + Math.cos(i * 1.7) * 0.8, 0.3, 0.1, 0.3);
    const d = f.at(0, 2.8, -0.2, 0, 3);
    H.beast(d, 0x5a5048, { c2: 0x7a7068, L: 1.5, H: 0.5, sit: 1, ear: 'flop', earc: 0x3a3028, hs: 0.7, sn: 0.3 });
    for (const sx of [-1, 1]) { f.g.ds(0xffffff, sx * 0.72, 7.9, 2.86, 0.62, 1, 0.62, Math.PI / 2); f.rg(0x3a7ab8, sx * 0.72, 7.9, 2.9, 0.62, 0.62, 0.5); f.bl(0x2a2630, sx * 0.72, 7.9, 2.94, 0.22, 0.22, 0.06); }
    // the tinderbox itself, small, by the chest
    f.bx(0xb88a52, 3.4, 0.2, 1.6, 0.9, 0.5, 0.6); f.g.oc(0xffa040, 3.4, 1, 1.6, 0.12, 0.24, 0.12);
    return 7;
  },
  t_emperor(f, a) {
    a.turn = false; a.base(8);
    for (const sx of [-1, 1]) {
      const q = f.at(sx * 4.6, 0.2, -1, sx * -0.4, 1);
      for (const x of [-1.5, 1.5]) for (const z of [-1.2, 1.2]) q.bx(0x7a5236, x, 0, z, 0.24, 4.4, 0.24);
      for (const z of [-1.2, 1.2]) { q.bx(0xa87a52, 0, 4.4, z, 3.3, 0.24, 0.24); q.st(0xa87a52, -1.6, 2.2, z, 1, 0, 0, 3.2, 0.14); }
      q.bx(0x9a6a42, 0, 1.2, 2.4, 2.6, 0.2, 0.9); q.g.bx(0xf0c040, 0.9, 1.4, 2.4, 0.4, 0.14, 0.14);
    }
    // the suit that is not there: a stand, a hanger, a crown above nothing
    f.st(0x7a5236, 0, 0.2, 3, 0, 1, 0, 5.4, 0.1); f.bx(0x7a5236, 0, 0.2, 3, 1.6, 0.14, 0.2); f.bx(0x7a5236, 0, 0.2, 3, 0.2, 0.14, 1.6); f.st(0xa87a52, -1.5, 4.9, 3, 1, 0.14, 0, 1.52, 0.07); f.st(0xa87a52, 1.5, 4.9, 3, -1, 0.14, 0, 1.52, 0.07);
    const cr = a.mv(p => { p.cy(0xf0c040, 0, 0, 0, 0.6, 0.4, 0.6); for (let i = 0; i < 6; i++) p.g.oc(i % 2 ? 0xff4060 : 0xffe080, Math.sin(i * 1.047) * 0.56, 0.6, Math.cos(i * 1.047) * 0.56, 0.12, 0.22, 0.12); });
    cr.position.set(0, 6.6, 3); a.tick(t => { cr.position.y = 6.6 + Math.sin(t * 0.9) * 0.18; cr.rotation.y = t * 0.3; });
    return 6;
  },
  t_munchausen(f, a) {
    a.turn = false; a.base(6);
    for (const sx of [-1, 1]) { f.rg(0x6a4226, sx * 1.7, 1.9, 0, 1.7, 1.7, 1.6, 0, Math.PI / 2); for (let k = 0; k < 4; k++) f.st(0x6a4226, sx * 1.7, 1.9, 0, 0, Math.cos(k * 0.785), Math.sin(k * 0.785), 1.6, 0.07); }
    f.bx(0x7a5236, 0, 1.5, -1.4, 2.8, 0.7, 4.6, 0.2); f.st([0x3a3a44, 0x5a5a66], 0, 2.2, -3.2, 0, 0.5, 1, 8, 0.95); f.rg(0x2a2630, 0, 5.8, 4, 1.05, 1.05, 2); f.bl(0x3a3a44, 0, 2.2, -3.2, 0.95, 0.95, 0.95);
    const ball = a.mv(p => { p.bl([0x2a2630, 0x5a5a66], 0, 0, 0, 1.2, 1.2, 1.2); p.bx(0x9a6a42, 0, 1.05, 0, 0.9, 0.2, 1.3); p.bx(0x7a5236, 0, 1.2, -0.5, 0.8, 0.4, 0.2); for (const sx of [-1, 1]) p.st(0xd8a84a, sx * 0.5, 1.1, 0, sx * 0.4, -1, 0.2, 1, 0.03); });
    a.tick(t => { const k = (t * 0.2) % 1, an = Math.PI * k; ball.position.set(0, 7.5 + Math.sin(an) * 12, 7 + k * 26 - (k > 0.5 ? (k - 0.5) * 52 : 0)); ball.rotation.x = t * 2; });
    for (let i = 0; i < 4; i++) f.bl(0x2a2630, 2.6 + (i % 2) * 1, 0.6, -1 + Math.floor(i / 2) * 1, 0.5, 0.5, 0.5);
    return 5;
  }
}));
