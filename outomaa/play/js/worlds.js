'use strict';
// Which world has what: its regions, its places, its animals, its sky. The first world (home) keeps everything
// it had. Each later world gets the next entry of WORLD_ORDER that the wanderer has not seen yet, and when
// the list runs out the worlds are put together from a seed, so they never run out.
//
// Region ids (see BIOMES in world.js): 0 soft hills, 1 capwood, 2 shardfield, 3 coral sands, 4 water, 5 terraces,
// 6 lantern thicket, 7 driftrock, 8 empty city, 9 old columns, 10 mammoth steppe, 11 clover meadows, 12 palm dunes,
// 13 bamboo hills, 14 pine and birch woods, 15 savanna, 16 jungle, 17 fern valley, 18 olive hills.
const WORLDS = (() => {
  const mk = (base, o) => Object.assign({}, base, o);
  // ----- body plans (sizes are in body lengths; s is the size in the world) -----
  const deer = { s: 1.3, b: [0.7, 0.75, 1.5], leg: [0.85, 0.13], neck: [0.7, 0.5, 0.14], head: [0.3, 0.3, 0.42], snout: [0.2, 0.18, 0.3], ear: ['p', 0.28], tail: ['short', 0.2], mv: 1.6, graze: 1.2, shy: 1 };
  const horse = { s: 1.5, b: [0.8, 0.85, 1.9], leg: [1.0, 0.15], neck: [0.9, 0.6, 0.2], head: [0.34, 0.36, 0.5], snout: [0.26, 0.24, 0.4], ear: ['p', 0.22], tail: ['bush', 0.9], mv: 2, graze: 1.3 };
  const cow = { s: 1.4, b: [1.0, 0.95, 1.9], leg: [0.7, 0.2], neck: [0.5, 1.1, 0.26], head: [0.5, 0.45, 0.55], snout: [0.38, 0.3, 0.3], ear: ['d', 0.3], tail: ['thin', 0.8], mv: 1.1, graze: 0.8 };
  const cat = { s: 1.5, b: [0.6, 0.6, 1.5], leg: [0.5, 0.15], neck: [0.3, 1.0, 0.2], head: [0.45, 0.4, 0.42], snout: [0.24, 0.18, 0.18], ear: ['r', 0.2], tail: ['thin', 1.0], mv: 1.4 };
  const dog = { s: 1.3, b: [0.5, 0.55, 1.3], leg: [0.55, 0.11], neck: [0.35, 0.9, 0.16], head: [0.32, 0.3, 0.36], snout: [0.18, 0.16, 0.3], ear: ['p', 0.2], tail: ['bush', 0.7], mv: 2.2 };
  const bear = { s: 1.5, b: [1.0, 0.95, 1.7], leg: [0.5, 0.26], neck: [0.3, 1.2, 0.3], head: [0.55, 0.5, 0.5], snout: [0.26, 0.22, 0.26], ear: ['r', 0.2], tail: ['short', 0.15], mv: 1.1 };
  const bird = { s: 1.2, b: [0.4, 0.45, 0.7], leg: [0.5, 0.05, 2], neck: [0.5, 0.25, 0.07], head: [0.2, 0.2, 0.24], tail: ['short', 0.2], mv: 1.2 };
  const flyer = { s: 1.6, b: [0.5, 0.45, 1.2], leg: [0, 0.1, 0], neck: [0.3, 1.4, 0.12], head: [0.26, 0.24, 0.3], n: [3, 4], fly: [38, 55, 0.2] };
  const eleph = { s: 1.5, b: [1.9, 2.0, 3.0], leg: [1.3, 0.55], neck: [0.3, 1.2, 0.6], head: [1.3, 1.4, 1.3], ear: ['f', 1.3], trunk: [1.9, 0.26], horn: ['tusk', 1.0], tail: ['thin', 1.0], mv: 1.3, n: [2, 3] };
  const saur = { s: 1.5, b: [2.6, 2.6, 5.5], leg: [2.0, 0.7], neck: [5.5, 0.6, 0.55], head: [0.8, 0.7, 1.2], tail: ['thick', 6], mv: 1.2, n: [2, 3] };
  const biped = { s: 1.4, up: 1, b: [0.9, 1.5, 0.7], leg: [0.8, 0.26, 2], arm: [1.1, 0.22], neck: [0.1, 0, 0.2], head: [0.6, 0.6, 0.6], mv: 1.0, n: [1, 1] };

  // ----- who they are -----
  const A = {
    // the land of rabbits and deer
    whitehart: mk(deer, { name: 'the white hart', s: 1.6, c: 0xffffff, c2: 0xe8f0ff, horn: ['antler', 0.9, 0xfff0c0], glow: 0xcfe8ff, n: [1, 1], shy: 0, say: 'A white hart. In old tales, whoever sees one is at the start of something.' }),
    larks: mk(flyer, { name: 'skylarks', s: 0.5, c: 0x9a7a5a, c2: 0xe0d0b0, wings: [1.1, 0x8a6a4a, 0xc8b090], beak: [0.12, 0x5a4a3a], tail: ['plume', 0.5, 0x8a6a4a], fly: [16, 20, 0.6], flap: 9, n: [5, 6] }),
    // the thousand isles
    tortoises: { ride: 1, name: 'giant tortoises', s: 1.4, b: [1.1, 0.6, 1.5], c: 0x6a7a4a, shell: 0x5a6a3a, shell2: 0x9aa86a, leg: [0.35, 0.28], neck: [0.5, 1.0, 0.14], head: [0.3, 0.28, 0.36], tail: ['short', 0.1], mv: 0.5, n: [2, 3] },
    crabs: { name: 'red crabs', s: 0.6, b: [1.2, 0.5, 0.8], c: 0xd8402a, c2: 0xff9a6a, leg: [0.3, 0.07, 8], neck: [0.05, 0, 0.1], head: [0.5, 0.3, 0.3], mv: 1.6, n: [4, 6] },
    albatross: mk(flyer, { name: 'albatrosses', s: 1.5, c: 0xffffff, c2: 0xf0f0f0, wings: [2.6, 0xffffff, 0x3a3a44, 0.45], beak: [0.3, 0xffc890], tail: ['plume', 0.5, 0xffffff], fly: [34, 60, 0.18], flap: 1, flapA: 0.14, n: [2, 3] }),
    // the long winter
    penguins: { name: 'penguins', up: 1, s: 0.9, b: [0.5, 0.8, 0.45], c: 0x2a2a34, c2: 0xffffff, leg: [0.12, 0.12, 2, 0xffa040], arm: [0.5, 0.08, 0x2a2a34], neck: [0.05, 0, 0.1], head: [0.3, 0.3, 0.32], beak: [0.2, 0xffa040], mv: 0.8, n: [4, 6] },
    muskox: mk(cow, { ride: 1, name: 'musk oxen', s: 1.3, c: 0x4a3a30, c2: 0x6a5a48, horn: ['wide', 0.4], ruff: 0x3a2a24, n: [2, 3] }),
    yeti: mk(biped, { when: 'dusk', name: 'the Yeti', s: 2.2, c: 0xf0f4f8, c2: 0xd0d8e0, hc: 0xe8eef4, snout: [0.3, 0.25, 0.15, 0x8a9aa8], eye: 0x9adfff, mv: 0.8, say: 'The Yeti, from the stories of the Himalaya. Here it is only shy.' }),
    owls: mk(flyer, { when: 'night', name: 'snowy owls', s: 1.1, c: 0xffffff, c2: 0xf0f0f0, b: [0.6, 0.6, 0.9], head: [0.5, 0.45, 0.4], neck: [0.1, 1.4, 0.2], eye: 0xffd24a, wings: [1.6, 0xffffff, 0xd8d8e0], beak: [0.1, 0x3a3a30], fly: [20, 30, 0.3], flap: 3, n: [1, 2] }),
    // the land of songs
    elk: mk(deer, { ride: 1, name: 'elk', s: 1.9, c: 0x5a4636, c2: 0x8a7460, horn: ['moose', 0.9, 0xc8b898], snout: [0.3, 0.28, 0.45], hump: 1, shy: 0, n: [2, 3], say: 'Elk. In the Finnish songs a hunter skis after the elk of Hiisi.' }),
    bears: mk(bear, { name: 'bears', c: 0x5a3a26, c2: 0x7a5a40, n: [1, 2], say: 'A bear. The old Finnish songs call it Otso, the honey-paw of the forest.' }),
    swans: { name: 'swans', at: 'deep', swim: -0.14, s: 1.3, b: [0.5, 0.45, 0.95], c: 0xffffff, c2: 0xf0f0f0, leg: [0, 0.1, 0], neck: [0.8, 0.12, 0.06], head: [0.18, 0.18, 0.24], beak: [0.2, 0xffa040], tail: ['bush', 0.3], mv: 0.9, n: [2, 4], say: 'Swans. In the Finnish songs one swims on the dark river of Tuonela.' },
    // the sands of the sun boat
    camels: mk(horse, { ride: 1, name: 'camels', s: 1.7, c: 0xc8a068, c2: 0xe0c090, hump: 1, neck: [1.1, 0.45, 0.17], tail: ['thin', 0.6], ear: ['r', 0.12], rug: 0xa8303a, rug2: 0xffd24a, graze: 0, n: [2, 4] }),
    jackals: mk(dog, { when: 'dusk', name: 'black jackals', c: 0x2a2a30, c2: 0x3a3a44, ear: ['p', 0.4], eye: 0xffd24a, n: [2, 3], say: 'Black jackals. The Egyptians gave the guardian Anubis the head of one.' }),
    ibises: mk(bird, { name: 'ibises', at: 'wade', c: 0xffffff, c2: 0xf0f0f0, hc: 0x2a2a30, beak: [0.45, 0x2a2a30, 0.05, -0.55], leg: [0.5, 0.04, 2, 0x2a2a30], n: [3, 4] }),
    ammit: mk(cat, { name: 'Ammit', s: 2.0, b: [0.9, 0.85, 2.0], c: 0xc89a4a, c2: 0x7a7480, hc: 0x4f7a4a, head: [0.5, 0.4, 0.5], snout: [0.4, 0.22, 0.9, 0x4f7a4a, 1], ruff: 0x8a5a2a, ear: null, tail: ['thick', 0.9, 0x6a6a74], leg: [0.5, 0.24, 4, 0x6a6a74], eye: 0xffe08a, n: [1, 1], mv: 0.7, say: 'Ammit, from the Egyptian Book of the Dead: part crocodile, part lion, part hippopotamus. Here it has nothing to weigh, so it naps.' }),
    falcons: mk(flyer, { name: 'falcons', s: 1.1, c: 0x8a6a4a, c2: 0xf0e0c0, wings: [1.7, 0x6a4a34, 0x9a7a5a, 0.5], beak: [0.14, 0xffd24a], tail: ['plume', 0.6, 0x6a4a34], n: [1, 2], fly: [40, 45, 0.3], flap: 1.2, flapA: 0.15, say: 'A falcon. The Egyptian sky god Horus wears its head.' }),
    // the islands of lanterns and cranes
    cranes: mk(bird, { name: 'red-crowned cranes', s: 1.6, c: 0xffffff, c2: 0xf4f4f4, tail: ['bush', 0.45, 0x2a2a30], neck: [0.9, 0.2, 0.05], leg: [0.9, 0.04, 2, 0x3a3a40], beak: [0.3, 0x8a8a6a], horn: ['crest', 0.07, 0xd8402a], graze: 1.6, n: [2, 4] }),
    tanuki: mk(dog, { when: 'dusk', name: 'tanuki', s: 0.9, b: [0.7, 0.65, 1.0], c: 0x8a7458, c2: 0x5a4a3a, ear: ['r', 0.16], tail: ['bush', 0.6, 0x6a5a44], leg: [0.3, 0.14, 4, 0x3a2a24], mv: 1.3, n: [2, 3], say: 'Tanuki. In Japanese folk tales they are cheerful tricksters.' }),
    kitsune: mk(dog, { when: 'dusk', name: 'the Kitsune', s: 1.5, c: 0xf8f4ec, c2: 0xffffff, ear: ['p', 0.34], tail: ['nine', 1.3, 0xf8f4ec, 0xffd27a], eye: 0xffd27a, glow: 0xffe8c0, n: [1, 1], wag: 0.08, mv: 1.4, say: 'A nine-tailed fox, the Kitsune of Japanese tales. The more tails, the older and wiser the fox.' }),
    // the valley of thunder lizards
    longnecks: mk(saur, { ride: 1, name: 'long-necks', c: 0x6a8a5a, c2: 0xc8d8a0, say: 'Long-necks. They eat from the treetops and step around small dogs.' }),
    threehorns: { ride: 1, name: 'three-horns', s: 1.5, b: [1.6, 1.5, 3.0], c: 0x8a6a4a, c2: 0xd8c098, leg: [0.9, 0.42], neck: [0.3, 1.3, 0.5], head: [1.0, 0.9, 1.0], snout: [0.6, 0.5, 0.7], horn: ['three', 0.9], frill: 0xc8704a, tail: ['thick', 2.2], mv: 1.1, graze: 0.5, n: [2, 3] },
    platebacks: { ride: 1, name: 'plate-backs', s: 1.5, b: [1.5, 1.6, 3.2], c: 0x5a7a6a, c2: 0xa8c8a0, plates: [0xd8804a, 0.9], leg: [0.8, 0.4], neck: [0.6, 1.3, 0.3], head: [0.45, 0.4, 0.7], tail: ['thick', 2.6], mv: 0.9, graze: 0.6, n: [1, 2] },
    pteros: mk(flyer, { carry: 'A wing-lizard has heard. It is coming down.', name: 'wing-lizards', s: 2.2, c: 0x8a5a4a, c2: 0xc89a7a, wings: [2.6, 0x9a6a5a, 0xc8a080, 0.8], beak: [0.7, 0xd8c098, 0.09], horn: ['crest', 0.5, 0xd8704a], fly: [45, 70, 0.15], flap: 1.6, flapA: 0.3, n: [2, 3] }),
    // the fjords of the rainbow bridge
    goats: mk(deer, { name: 'goats', s: 1.0, b: [0.6, 0.65, 1.2], leg: [0.6, 0.12], c: 0xe8e0d0, c2: 0xc8b8a0, horn: ['back', 0.5, 0x8a7a6a], beard: 0xe8e0d0, neck: [0.4, 0.5, 0.14], shy: 0, n: [2, 4], say: 'Goats. In the Norse stories two of them pull Thor\'s wagon.' }),
    wolves: mk(dog, { when: 'night', name: 'grey wolves', s: 1.6, c: 0x7a7e88, c2: 0xc8ccd4, n: [2, 3] }),
    sleipnir: mk(horse, { name: 'the eight-legged horse', s: 1.9, c: 0x9aa0a8, c2: 0xd0d4dc, leg: [1.0, 0.13, 8], mane: 0xe8e8f0, tail: ['bush', 1.0, 0xe8e8f0], glow: 0xc8d8ff, n: [1, 1], say: 'An eight-legged grey horse, like Sleipnir, who carries Odin in the Norse stories.' }),
    ravens: mk(flyer, { name: 'two ravens', s: 0.9, c: 0x1a1a24, wings: [1.5, 0x1a1a24, 0x2a2a3a], beak: [0.25, 0x2a2a30], tail: ['plume', 0.6, 0x1a1a24], n: [2, 2], fly: [16, 20, 0.5], flap: 5, say: 'Two ravens. Odin has two, Thought and Memory, who tell him what they see.' }),
    // the mountains of the cloud dragon
    pandas: mk(bear, { name: 'pandas', s: 1.2, c: 0xffffff, c2: 0xf0f0f0, leg: [0.45, 0.26, 4, 0x1a1a20], ear: ['r', 0.2, 0x1a1a20], mv: 0.7, n: [2, 3] }),
    buffalo: mk(cow, { ride: 1, name: 'water buffalo', c: 0x4a4a54, c2: 0x5a5a64, horn: ['wide', 0.6, 0x3a3a40], n: [2, 3] }),
    qilin: mk(deer, { name: 'the Qilin', s: 1.7, c: 0x4fa88a, c2: 0xffe08a, horn: ['oneG', 0.6, 0xffe08a], mane: 0xff8a3a, tail: ['bush', 0.8, 0xff8a3a], fire: 0xff8a3a, spots: 0xffe08a, glow: 0xffe8a0, shy: 0, n: [1, 1], say: 'The Qilin of Chinese stories. It steps so gently that it does not bend the grass.' }),
    // under the great ship
    rovers: { name: 'little rovers', s: 0.8, box: 1, b: [0.8, 0.5, 1.1], c: 0xd0d8e0, c2: 0x8a94a0, leg: [0.3, 0.16, 6, 0x3a4048], neck: [0.5, 0.1, 0.05], head: [0.4, 0.25, 0.3], hc: 0xe0e4e8, visor: 0x7dfff0, ant: 0xff7ab0, gl: 0x7dfff0, mv: 1.4, n: [3, 4], say: 'Little rovers. They are still mapping, long after anyone asked.' },
    visitors: mk(biped, { name: 'the tall visitors', s: 1.6, b: [0.6, 1.3, 0.5], c: 0x7ad8b8, c2: 0xc8ffe8, leg: [1.4, 0.12, 2], arm: [1.3, 0.09], head: [0.7, 0.8, 0.7], eye3: 0xffe08a, ant: 0xffe08a, glow: 0x9affe0, mv: 0.9, n: [2, 3], say: 'Visitors from the great ship. They wave with three fingers.' }),
    // the gardens of the lotus
    paintedElephants: mk(eleph, { ride: 1, name: 'painted elephants', c: 0x8a8a94, c2: 0xa8a8b0, rug: 0xc8402a, rug2: 0xffd24a, say: 'Elephants, painted for a festival.' }),
    peacocks: mk(bird, { name: 'peacocks', s: 1.3, c: 0x1a5ac8, c2: 0x2a8ad8, tail: ['fan', 1.5, 0x2a9a6a, 0x4fd8a0, 0x2a5ac8], horn: ['crest', 0.14, 0x2a8ad8], beak: [0.12, 0xd8c098], wag: 0.05, n: [2, 3] }),
    tiger: mk(cat, { when: 'dusk', name: 'a tiger', s: 2.0, c: 0xe8903a, c2: 0xfff0e0, stripes: 0x2a2228, tail: ['thin', 1.2, 0xe8903a, 0x2a2228], n: [1, 1], mv: 1, say: 'A tiger. It has eaten, and it is in no hurry.' }),
    garuda: mk(flyer, { name: 'Garuda', s: 3.4, c: 0xd8402a, c2: 0xffd24a, hc: 0xffffff, wings: [3.2, 0xd8402a, 0xffd24a, 0.9], beak: [0.4, 0xffd24a, 0.12], horn: ['crest', 0.3, 0xffd24a], tail: ['plume', 1.6, 0xd8402a, 0xffd24a], glow: 0xffd27a, n: [1, 1], fly: [60, 90, 0.12], flap: 1.3, flapA: 0.35, say: 'Garuda, the great bird of the Indian stories, who carries the god Vishnu.' }),
    // the shores of the winged horse
    sheep: { name: 'sheep', s: 1.0, b: [0.8, 0.75, 1.1], c: 0xf4f0e8, c2: 0xe0d8c8, leg: [0.4, 0.1, 4, 0x3a3030], neck: [0.25, 0.9, 0.16], head: [0.3, 0.3, 0.38], hc: 0x3a3030, ear: ['d', 0.2, 0x3a3030], tail: ['short', 0.1], mv: 1, graze: 0.9, n: [4, 5] },
    chimera: mk(cat, { name: 'the Chimera', s: 2.0, c: 0xd8a850, c2: 0xf0d8a0, ruff: 0x9a6a2a, goat: 1, tail: ['snake', 1.1, 0x4f9a4a], eye: 0xffe08a, n: [1, 1], mv: 0.8, say: 'The Chimera of the Greek stories: lion in front, goat in the middle, snake behind. All three are sleepy.' }),
    pegasus: mk(horse, { carry: 'The winged horse has heard. He is coming down.', name: 'the winged horse', s: 1.9, c: 0xffffff, c2: 0xe8f0ff, mane: 0xe8f0ff, tail: ['bush', 1.0, 0xe8f0ff], wings: [3.0, 0xffffff, 0xe8f0ff, 1.1], glow: 0xe8f0ff, n: [1, 1], fly: [34, 60, 0.16], flap: 2, flapA: 0.45, say: 'A winged horse, like Pegasus of the Greek stories. Where his hoof struck the ground, a spring rose.' }),
    // the thousand and one nights
    horses: mk(horse, { ride: 1, name: 'desert horses', c: 0x8a5a34, c2: 0xb8845a, mane: 0x2a2228, tail: ['bush', 1.0, 0x2a2228], shy: 1, n: [3, 4] }),
    oryx: mk(deer, { name: 'oryx', c: 0xf0e8dc, c2: 0xffffff, horn: ['back', 1.0, 0x3a3030], tail: ['thin', 0.6, 0xf0e8dc, 0x2a2228], n: [3, 4] }),
    roc: mk(flyer, { carry: 'The Roc has heard. It is coming down.', name: 'the Roc', s: 6, c: 0x7a5a3a, c2: 0xd8c098, hc: 0xf0e8d8, wings: [3.4, 0x6a4a2a, 0x9a7a4a, 1.0], beak: [0.45, 0xffd24a, 0.14], tail: ['plume', 1.2, 0x6a4a2a, 0x9a7a4a], n: [1, 1], fly: [95, 150, 0.07], flap: 0.9, flapA: 0.3, say: 'The Roc, the giant bird of the Arabian tales. Sindbad tied himself to its leg. Minni will not.' }),
    simurgh: mk(flyer, { name: 'the Simurgh', s: 3, c: 0xc8502a, c2: 0xffd24a, hc: 0x2a9a8a, wings: [3.0, 0xc8502a, 0x8a3ac8, 0.9], tail: ['plume', 2.6, 0x2a9a8a, 0xffd24a, 1], horn: ['crest', 0.3, 0xffd24a], beak: [0.3, 0xffd24a, 0.1], glow: 0xffc880, n: [1, 1], fly: [50, 70, 0.12], flap: 1.4, flapA: 0.35, say: 'The Simurgh of the Persian stories, a kind bird so old that it has seen the world end three times.' }),
    // the jungle of the feathered serpent
    tapirs: mk(cow, { name: 'tapirs', s: 1.0, c: 0x3a3a40, c2: 0x5a5a60, trunk: [0.3, 0.1], ear: ['r', 0.16], tail: ['short', 0.1], n: [2, 3] }),
    llamas: mk(horse, { ride: 1, name: 'llamas', s: 1.1, c: 0xf0e8d8, c2: 0xd8c8a8, neck: [1.0, 0.25, 0.2], rug: 0xd8402a, rug2: 0x2a9a8a, ear: ['p', 0.25], tail: ['short', 0.2], n: [3, 4] }),
    ahuizotl: mk(dog, { when: 'night', name: 'the Ahuizotl', s: 1.4, c: 0x2a3a4a, c2: 0x4a5a6a, ear: ['p', 0.22], tail: ['hand', 1.3, 0x2a3a4a, 0x6a8a9a], eye: 0x7dfff0, plates: [0x1a2a3a, 0.22], n: [1, 1], wag: 0.4, mv: 1.2, say: 'The Ahuizotl of the Aztec stories, a water dog with a hand at the end of its tail. Here the hand only waves.' }),
    quetzals: mk(flyer, { name: 'quetzals', s: 0.9, c: 0x2aa86a, c2: 0xd8402a, wings: [1.4, 0x2aa86a, 0x4fd8a0], tail: ['plume', 2.2, 0x2aa86a, 0x4fd8c8], beak: [0.12, 0xffd24a], n: [2, 3], fly: [16, 24, 0.4], flap: 6 }),
    // the old kingdom of round doors
    ponies: mk(horse, { ride: 1, name: 'hill ponies', s: 1.1, b: [0.85, 0.85, 1.6], leg: [0.7, 0.16], c: 0x8a6a4a, c2: 0xc8a888, mane: 0x3a2a20, tail: ['bush', 0.8, 0x3a2a20], n: [3, 4] }),
    unicorn: mk(horse, { name: 'the unicorn', s: 1.6, c: 0xffffff, c2: 0xf0f4ff, horn: ['oneG', 0.7, 0xffe8a0], mane: 0xe8e0ff, tail: ['thin', 0.9, 0xffffff, 0xe8e0ff], glow: 0xe8e8ff, shy: 1, n: [1, 1], say: 'A unicorn, from the old bestiaries of Europe. It lets itself be seen by the patient.' }),
    dragonling: { name: 'a young dragon', s: 2.0, b: [1.0, 0.9, 2.2], c: 0x4f9a4a, c2: 0xd8d080, leg: [0.5, 0.22], neck: [0.9, 0.7, 0.22], head: [0.45, 0.4, 0.6], snout: [0.3, 0.24, 0.45], horn: ['back', 0.4], plates: [0x2a6a3a, 0.35], tail: ['thick', 2.2], wings: [1.8, 0x3a7a3a, 0x8ac86a], eye: 0xffd24a, n: [1, 1], mv: 0.8, say: 'A young dragon, the kind that old northern tales put on a heap of gold. This one has not found any gold yet.' },
    eagles: mk(flyer, { carry: 'One of the great eagles has heard. It is coming down.', name: 'great eagles', s: 2.6, c: 0x5a4030, c2: 0x8a6a4a, hc: 0xf4f0e8, wings: [3.0, 0x4a3426, 0x6a4a34, 0.9], beak: [0.3, 0xffd24a, 0.1], tail: ['plume', 0.9, 0xf4f0e8], n: [2, 2], fly: [70, 100, 0.09], flap: 1, flapA: 0.25 }),
    // the savanna of the long necks
    giraffes: mk(horse, { name: 'giraffes', s: 1.9, b: [0.9, 1.0, 1.7], leg: [1.9, 0.14], c: 0xe8b860, c2: 0xf4e0b0, spots: 0x9a5a2a, neck: [2.6, 0.35, 0.2], horn: ['oss', 0.22], tail: ['thin', 0.9, 0xe8b860, 0x3a2a20], ear: ['d', 0.2], graze: 0, n: [2, 3] }),
    zebras: mk(horse, { name: 'zebras', s: 1.2, c: 0xffffff, c2: 0xf0f0f0, stripes: 0x1a1a20, mane: 0x1a1a20, tail: ['thin', 0.7, 0xffffff, 0x1a1a20], shy: 1, n: [3, 5] }),
    elephants: mk(eleph, { ride: 1, name: 'elephants', c: 0x8a8a94, c2: 0xa8a8b0 }),
    mokele: mk(saur, { name: 'Mokele-mbembe', at: 'deep', swim: -3.7, s: 1.2, c: 0x5a6a5a, c2: 0x9aa890, n: [1, 1], mv: 0.9, say: 'Mokele-mbembe, the river giant of Congo stories. Only its neck and back show.' }),
    impundulu: mk(flyer, { name: 'the Impundulu', s: 2.4, c: 0xffffff, c2: 0x1a1a24, wings: [2.8, 0x1a1a24, 0xffffff, 0.8], beak: [0.4, 0xd8402a, 0.1], tail: ['plume', 0.9, 0x1a1a24, 0xffffff], glow: 0xc8d8ff, eye: 0x9adfff, n: [1, 1], fly: [50, 70, 0.14], flap: 1.6, flapA: 0.4, say: 'The Impundulu, the lightning bird of southern African stories. Thunder is the beat of its wings.' }),
    // the worlds of single legends
    cattle: mk(cow, { ride: 1, name: 'shaggy cattle', c: 0xb8642a, c2: 0x8a4a20, horn: ['wide', 0.7], ruff: 0xb8642a, n: [2, 4] }),
    kelpie: mk(horse, { when: 'dusk', name: 'the Kelpie', at: 'wade', c: 0x1a2a34, c2: 0x2a4a54, mane: 0x4fa88a, tail: ['bush', 1.0, 0x4fa88a], eye: 0x7dfff0, glow: 0x7dffe0, n: [1, 1], graze: 0, mv: 1.2, say: 'The Kelpie, the water horse of the Scottish lochs. The stories say: never climb on its back. Minni has a whale for that.' }),
    boars: mk(cow, { name: 'wild boars', s: 0.9, c: 0x4a3a30, c2: 0x6a5a48, snout: [0.25, 0.22, 0.35], horn: ['tusk', 0.2], ear: ['p', 0.2], tail: ['thin', 0.3], mv: 1.6, n: [3, 4] }),
    leshy: mk(biped, { when: 'dusk', name: 'the Leshy', s: 2.6, c: 0x5a4a34, c2: 0x3a5a34, moss: 0x4f8a4a, arm: [1.3, 0.2, 0x5a4a34], head: [0.6, 0.7, 0.6], hc: 0x6a5a40, beard: 0x5a9a5a, horn: ['branch', 1.1, 0x5a4030], eye: 0xc8ff7a, mv: 0.7, say: 'The Leshy, the keeper of the forest in Slavic stories. It can be as tall as a tree or as small as grass.' }),
    afanc: { name: 'the Afanc', at: 'deep', swim: -0.5, s: 2.2, b: [1.2, 0.8, 2.6], c: 0x4a4034, c2: 0x7a6a54, leg: [0, 0.1, 0], neck: [0.3, 1.3, 0.4], head: [0.7, 0.5, 0.8], snout: [0.5, 0.3, 0.8, null, 1], tail: ['thick', 1.6], plates: [0x3a3028, 0.3], eye: 0xffe08a, n: [1, 1], mv: 0.8, say: 'The Afanc, the lake beast of Welsh stories, something between a beaver and a crocodile. Long ago it was moved to a quieter lake.' },
    redDragon: { name: 'the red dragon', s: 3, b: [1.0, 0.9, 2.2], c: 0xd8402a, c2: 0xffb080, leg: [0.5, 0.22], neck: [0.9, 1.1, 0.22], head: [0.45, 0.4, 0.6], snout: [0.3, 0.24, 0.45], horn: ['back', 0.4], plates: [0x8a2a20, 0.35], tail: ['thick', 2.2], wings: [3.2, 0xc8382a, 0xff8a6a, 1.2], eye: 0xffd24a, n: [1, 1], fly: [55, 80, 0.12], flap: 1.3, flapA: 0.4, say: 'A red dragon, like the one on the flag of Wales.' },
    haetae: mk(cat, { name: 'the Haetae', s: 1.9, c: 0x4fa8a0, c2: 0xc8e8d8, ruff: 0x2a7a8a, horn: ['one', 0.35, 0xffe08a], spots: 0xffe08a, tail: ['bush', 0.7, 0x2a7a8a], eye: 0xffe08a, glow: 0xa0ffe8, n: [2, 2], mv: 0.9, say: 'Haetae, the horned lion of Korean stories. It guards against fire and knows right from wrong.' }),
    magpies: mk(flyer, { name: 'magpies', s: 0.7, c: 0x1a1a24, c2: 0xffffff, wings: [1.2, 0x1a2a6a, 0xffffff], tail: ['plume', 1.0, 0x1a2a4a], beak: [0.14, 0x1a1a24], fly: [14, 18, 0.5], flap: 7, n: [3, 4], say: 'Magpies. In Korean pictures a magpie and a tiger often share one tree.' }),
    egrets: mk(bird, { name: 'egrets', at: 'wade', s: 1.2, c: 0xffffff, c2: 0xf4f4f4, neck: [0.7, 0.2, 0.05], beak: [0.3, 0xffd24a, 0.04], leg: [0.6, 0.04, 2, 0x2a2a30], n: [3, 4] }),
    lamassu: mk(cow, { name: 'the Lamassu', s: 2.3, c: 0xe0d0b0, c2: 0xf0e8d0, hc: 0xd8b890, head: [0.5, 0.55, 0.5], snout: null, ear: null, beard: 0x3a2a20, crown: 0xffd24a, ruff: 0x3a2a20, wings: [1.9, 0xe0d0b0, 0xb89a6a, 0.9], tail: ['thin', 0.8, 0xe0d0b0, 0x3a2a20], glow: 0xffe8c0, graze: 0, n: [2, 2], mv: 0.7, say: 'Lamassu, the winged bulls that stood at the gates of the Assyrian palaces. They kept bad things out.' }),
    lions: mk(cat, { name: 'lions', s: 1.8, c: 0xd8a850, c2: 0xf0d8a0, ruff: 0x9a6a2a, tail: ['thin', 1.0, 0xd8a850, 0x6a4a2a], n: [1, 2], mv: 1 }),
    hippos: { when: 'dusk', name: 'hippos', at: 'wade', s: 1.4, b: [1.5, 1.2, 2.6], c: 0x7a6a74, c2: 0xb89aa0, leg: [0.5, 0.4], neck: [0.3, 1.3, 0.5], head: [0.9, 0.7, 0.9], snout: [0.8, 0.55, 0.7], ear: ['r', 0.14], tail: ['short', 0.1], mv: 0.6, n: [2, 3] },
    glimmer: { name: 'the Glimmer', at: 'deep', swim: -0.62, s: 1.8, b: [1.3, 1.0, 2.3], c: 0x2a8a8a, c2: 0x9ae8d8, leg: [0, 0.1, 0], neck: [0.2, 1.2, 0.5], head: [0.75, 0.6, 0.7], snout: [0.55, 0.36, 0.4], ear: ['r', 0.1], tail: ['thick', 1.3, 0x2a8a8a, 0x4fd8c8], gl: 0xffe08a, glow: 0x7dffe0, eye: 0xfff4c0, n: [1, 1], mv: 0.5, say: 'The Glimmer. A slow, round swimmer with a light of its own. Where it has passed, the river stays warm for an hour.' },
    capybaras: mk(cow, { when: 'rain', name: 'capybaras', s: 0.7, b: [0.9, 0.85, 1.6], c: 0x9a6a3a, c2: 0xb88a5a, leg: [0.35, 0.16], ear: ['r', 0.1], tail: null, n: [4, 5] }),
    macaws: mk(flyer, { name: 'macaws', s: 0.9, c: 0xd8402a, c2: 0xffd24a, wings: [1.4, 0x2a5ac8, 0xffd24a], tail: ['plume', 1.4, 0xd8402a, 0x2a5ac8], beak: [0.15, 0xf0e8d8, 0.08, -0.6], fly: [18, 24, 0.4], flap: 6, n: [3, 4] }),
    curupira: mk(biped, { name: 'the Curupira', s: 0.9, b: [0.6, 0.9, 0.45], c: 0x8a5a34, c2: 0x6a8a3a, leg: [0.6, 0.16, 2], arm: [0.7, 0.12], head: [0.55, 0.55, 0.55], hair: 0xff5a1a, hair2: 0xffd24a, hairG: 1, back: 1, mv: 1.2, say: 'The Curupira, the forest guardian of Brazilian stories. Its feet point backwards, so its tracks lead the wrong way.' }),
    kangaroos: { name: 'kangaroos', s: 1.3, up: 1, b: [0.6, 1.1, 0.6], c: 0xb87a4a, c2: 0xe0c098, leg: [0.6, 0.18, 2], arm: [0.4, 0.08], neck: [0.3, 0.3, 0.13], head: [0.3, 0.3, 0.42], snout: [0.2, 0.18, 0.25], ear: ['l', 0.35], tail: ['thick', 1.2], hop: 1, mv: 2.4, shy: 1, n: [3, 4] },
    emus: mk(bird, { name: 'emus', s: 1.7, b: [0.6, 0.6, 0.9], c: 0x5a4a3a, neck: [0.8, 0.2, 0.07], hc: 0x4a6a8a, beak: [0.15, 0x3a3a30], leg: [0.8, 0.07, 2, 0x4a4a40], n: [2, 3] }),
    bunyip: { when: 'dusk', name: 'the Bunyip', at: 'deep', swim: -0.8, s: 1.9, b: [1.3, 1.1, 2.0], c: 0x3a3a34, c2: 0x5a5a4a, leg: [0, 0.1, 0], neck: [0.6, 0.5, 0.35], head: [0.6, 0.55, 0.7], snout: [0.4, 0.3, 0.4], ear: ['d', 0.3], horn: ['tusk', 0.3], eye: 0xffe08a, mane: 0x2a2a24, n: [1, 1], mv: 0.5, say: 'The Bunyip. The name comes from the Wemba-Wemba and Wergaia languages of south-eastern Australia. It keeps the billabong, and likes to be left in peace.' },
    // the land of the first pictures, and the moon
    gallopers: mk(horse, { name: 'the galloping horse', c: 0x3a3430, c2: 0x6a5a4a, mane: 0x1a1614, tail: ['bush', 1.0, 0x1a1614], n: [1, 1], mv: 2.6, graze: 0.4, say: 'A horse that never stops galloping. It was photographed once, twelve times in a row, and has been running ever since.' }),
    moonfolk: mk(biped, { name: 'the moon folk', s: 0.7, b: [0.8, 0.85, 0.65], c: 0xb8a8e8, c2: 0xe8e0ff, leg: [0.4, 0.16, 2], arm: [0.6, 0.1], head: [0.85, 0.75, 0.75], eye3: 0xffe08a, ant: 0xff9ac0, glow: 0xc8b8ff, hop: 1, curious: 1, mv: 1.3, n: [3, 5], say: 'The moon folk. They have never seen a dog before. They are trying not to stare, and not managing.' }),
    grazers: mk(cow, { name: 'crater grazers', s: 0.8, b: [0.9, 0.85, 1.6], c: 0xb8bcc8, c2: 0xe4e8f2, leg: [0.35, 0.16], ear: ['r', 0.12], tail: null, glow: 0xdfe8ff, n: [3, 4], mv: 0.5, say: 'Crater grazers. They eat moon dust, slowly, and leave it tidier than they found it.' }),
    moonmoths: mk(flyer, { name: 'moon moths', s: 0.8, c: 0xe8e8f4, c2: 0xb8c0e0, wings: [1.3, 0xf4f4ff, 0xc8d0f0], fly: [9, 14, 0.4], flap: 4, glow: 0xdfe8ff, n: [3, 5], say: 'Moon moths. They have only ever known one lamp, and it is the whole ground.' }),
    squirrels: mk(dog, { name: 'red squirrels', s: 0.45, c: 0xc8602a, c2: 0xf0d8c0, tail: ['bush', 1.0, 0xc8602a], hop: 1, mv: 2.6, n: [3, 4] }),
    condors: mk(flyer, { name: 'condors', s: 3, c: 0x1a1a24, hc: 0xd8a0a0, ruff: 0xffffff, wings: [3.2, 0x1a1a24, 0xffffff, 0.9], beak: [0.2, 0xe8e0d0], tail: ['plume', 0.7, 0x1a1a24], n: [1, 2], fly: [70, 90, 0.08], flap: 0.8, flapA: 0.2 })
  };
  // ----- long ones -----
  const S = {
    lull: { name: 'the Lull', mode: 'sea', R: 22, r: 1.3, n: 18, c: 0x2a7a6a, c2: 0x9ad8b0, fin: 0x1a4a4a, crest: 0x1a4a4a, eye: 0xffe08a, v: 5, say: 'The Lull. A long green swimmer that follows boats and smooths the water behind them. Nobody has ever seen both of its ends at once.' },
    ikuturso: { name: 'Iku-Turso', mode: 'sea', R: 18, r: 1.5, n: 14, c: 0x3a4a5a, c2: 0x8a9aa8, horn: 0xd8d0c0, beard: 0x5a7a6a, fin: 0x2a3a4a, eye: 0xffe08a, v: 4, say: 'Iku-Turso, the sea being of the Finnish songs. Väinämöinen made it promise to stay in the deep. It keeps the promise loosely.' },
    cloudDragon: { name: 'the cloud dragon', mode: 'sky', alt: 55, R: 80, r: 1.8, n: 24, c: 0x2a9a8a, c2: 0xffe08a, fin: 0xff8a3a, horn: 0xf4ecd8, whisk: 0xffe08a, mane: 0xff8a3a, glow: 0xa0ffe0, v: 9, say: 'A dragon of the Chinese kind: no wings, a friend of clouds and rain.' },
    feathered: { name: 'the feathered serpent', mode: 'sky', alt: 48, R: 70, r: 1.6, n: 22, c: 0x2aa86a, c2: 0xffe08a, feather: 0x2aa86a, feather2: 0x4fd8c8, ruff: [0xd8402a, 0xffd24a, 0x2a8ad8, 0x2aa86a], v: 8, say: 'The feathered serpent: Quetzalcoatl to the Aztecs, Kukulkan to the Maya. It brings the wind before the rain.' },
    herensuge: { name: 'Herensuge', mode: 'sky', heads: 7, headS: 0.5, spread: 0.28, alt: 50, R: 75, r: 2, n: 20, c: 0x8a2a3a, c2: 0xffb060, fin: 0x2a2a34, wings: [7, 0x6a2030, 0xa84050], v: 8, say: 'Herensuge, the seven-headed serpent of Basque stories. It flies over the mountains to the sea.' },
    lindworm: { name: 'the Lindworm', mode: 'land', R: 16, r: 1.1, n: 16, c: 0x4f8a4a, c2: 0xd8d080, fin: 0x2a5a2a, horn: 0xd8c8a8, eye: 0xffd24a, v: 3, say: 'A lindworm, the wingless dragon of old German and Nordic stories. This one guards nothing and is glad of it.' },
    rong: { name: 'Rồng', mode: 'sky', alt: 42, R: 70, r: 1.5, n: 26, c: 0xd8a030, c2: 0xfff0a0, fin: 0xd8402a, horn: 0xf4ecd8, whisk: 0xffffff, mane: 0xd8402a, beard: 0xd8402a, glow: 0xffe0a0, v: 8, say: 'Rồng, the dragon of Vietnam. One story says dragons came down into the bay and their jewels became its islands.' },
    leviathan: { name: 'Leviathan', mode: 'sea', R: 40, r: 3.2, n: 22, c: 0x2a4a6a, c2: 0x9ad8e0, fin: 0x1a2a4a, crest: 0x1a2a4a, fins: 0x3a6a8a, dots: 0x7dfff0, v: 6, say: 'Leviathan, the great sea creature of the Hebrew Bible. A psalm says it was made to play in the sea.' },
    amaru: { name: 'Amaru', mode: 'sky', heads: 2, headS: 0.8, spread: 0.7, alt: 45, R: 65, r: 1.7, n: 20, c: 0x8a3a2a, c2: 0xffd24a, fin: 0x2a9a8a, wings: [6, 0xd8a030, 0x2a9a8a], v: 7, say: 'Amaru, the two-headed serpent of the Andes. It moves between the world below and the sky.' }
  };

  const W = {
    home: { home: true, buns: 'hills' },
    // the first three keep the land they had in the earlier version
    meadow: { title: 'The Land of Rabbits and Deer', biomes: [11, 11, 11, 0, 0, 11, 6, 4, 9], hue: 0, grav: 1, deer: 'all', buns: 'all', specks: 'petals',
      places: ['windmill', 'well', 'hay', 'tree', 'windmill', 'hay'], herds: [A.whitehart], fly: [A.larks], air: 'butterfly', sky: [['bigmoon', { color: '#f4ecd8', az: 2.2, el: 0.5, size: 0.8 }]] },
    isles: { title: 'The Thousand Isles', biomes: [4, 4, 4, 4, 3, 0, 4, 3], hue: 0.02, grav: 1, sea: true, specks: 'specks',
      places: ['moai', 'canoe', 'lighthouse', 'ship', 'moai', 'geyser'], herds: [A.tortoises, A.crabs], fly: [A.albatross], serp: [S.lull], sky: [['bakunawa', { az: 0.9, el: 0.62 }]],
      note: 'Look at the moon here. In stories from the Philippines a sea serpent, the Bakunawa, keeps trying to swallow it.' },
    winter: { relic: 'shards', title: 'The Long Winter', biomes: [10, 10, 2, 7, 10, 4], hue: 0, grav: 1, specks: 'snow', aurora: true,
      places: ['igloo', 'stoneman', 'icepalace', 'skeleton', 'igloo'], herds: [A.penguins, A.muskox, A.yeti], fly: [A.owls], sky: [['crescent', { az: 4, el: 0.7, size: 1 }]] },
    songs: { title: 'The Land of Songs', biomes: [14, 14, 4, 14, 0, 4, 14], hue: 0, grav: 1, specks: 'fireflies', aurora: true, names: { 0: 'The Fells', 4: 'The Thousand Lakes' },
      places: ['sampo', 'kantele', 'sauna', 'tree', 'sauna', 'kantele'], herds: [A.elk, A.bears, A.swans], serp: [S.ikuturso], sky: [['stars', { name: 'otava', az: 3.3, el: 0.85 }], ['bigmoon', { color: '#e8f0ff', az: 1.2, el: 0.4, size: 0.6 }]],
      note: 'This is the land of the old Finnish songs: the Sampo, the kantele, the sauna. The seven stars above are Otava.' },
    sands: { relic: 'pots', title: 'The Sands of the Sun Boat', biomes: [12, 12, 3, 12, 5, 4], hue: 0, grav: 1, specks: 'specks', pal: { 3: [0xd8a858, 0xf8e4b0], 5: [0xb8784a, 0xe8b888] }, names: { 3: 'The Golden Sands', 5: 'The Red Cliffs', 4: 'The Long River' },
      places: ['pyramids', 'sphinx', 'obelisks', 'pyramids', 'sphinx'], herds: [A.camels, A.jackals, A.ammit, A.ibises], fly: [A.falcons], sky: [['bigsun', { color: 0xffe0a0, size: 1 }], ['sunboat']],
      note: 'The Egyptians said the sun crosses the sky in a boat. Look up at midday.' },
    lanterns: { title: 'The Islands of Lanterns and Cranes', biomes: [13, 13, 4, 0, 13, 4], hue: 0, grav: 1, specks: 'petals', names: { 0: 'The Cherry Hills', 4: 'The Koi Water' }, pal: { 0: [0x4f8f6a, 0xf0b8c8] },
      places: ['torii', 'pagoda', 'toro', 'bridge', 'torii', 'toro'], herds: [A.cranes, A.tanuki, A.kitsune], air: 'lantern', sky: [['bigmoon', { color: '#ffe8d8', az: 5.2, el: 0.45, size: 1.1 }]] },
    lizards: { relic: 'ribs', title: 'The Valley of Thunder Lizards', biomes: [17, 17, 16, 17, 4, 7], hue: 0, grav: 1, specks: 'embers',
      places: ['nest', 'volcano', 'skeleton', 'nest', 'volcano'], herds: [A.longnecks, A.threehorns, A.platebacks], fly: [A.pteros], air: 'dragonfly', sky: [['mountain', { az: 1.0, fire: 1 }], ['comet', { az: 4.2, el: 0.6 }]] },
    fjords: { relic: 'boats', title: 'The Fjords of the Rainbow Bridge', biomes: [14, 7, 4, 4, 2, 10, 14], hue: 0, grav: 1, specks: 'snow', aurora: true, names: { 4: 'The Fjord', 7: 'The High Fells', 2: 'The Ice Teeth' },
      places: ['longship', 'runestone', 'meadhall', 'runestone', 'longship'], herds: [A.goats, A.wolves, A.sleipnir], fly: [A.ravens], kraken: { name: 'the Kraken', c: 0x8a3a4a, c2: 0xe0a0a0, say: 'The Kraken of the old Norse sailors\' stories. Here it only waves.' }, sky: [['rainbow', { az: 0.4 }], ['tree', { az: 3.6 }]],
      note: 'In the Norse stories a rainbow bridge joins the worlds, and a great tree holds them all up. Both can be seen from here.' },
    clouds: { relic: 'cairns', title: 'The Mountains of the Cloud Dragon', biomes: [13, 2, 13, 5, 4, 7], hue: 0, grav: 1, specks: 'specks', pal: { 2: [0x4a6a5a, 0xa8c8a0], 5: [0x5a9a4a, 0xc8e08a] }, names: { 2: 'The Stone Forest', 5: 'The Rice Terraces', 7: 'The Floating Peaks' },
      places: ['wall', 'tallpagoda', 'liongate', 'wall', 'tallpagoda'], herds: [A.pandas, A.buffalo, A.qilin], serp: [S.cloudDragon], air: 'kite', sky: [['bigmoon', { color: '#fff4d8', az: 2.6, el: 0.55, size: 1, rabbit: 1 }], ['mountain', { az: 5.4 }]],
      note: 'In Chinese stories a rabbit lives on the moon. Minni has already noticed.' },
    ship: { relic: 'fins', saucer: 1, title: 'Under the Great Ship', biomes: [8, 7, 2, 5, 3], hue: 0.5, grav: 0.6, specks: 'specks',
      places: ['saucer', 'dish', 'pods', 'robot', 'saucer', 'pods'], herds: [A.rovers, A.visitors], air: 'drone', moons: 2, sky: [['ship', { az: 0.6, el: 0.55 }], ['planet', { hue: 0.02, size: 0.7, ring: 0, az: 3.4, el: 0.35 }], ['planet', { hue: 0.55, size: 0.3, ring: 1, az: 4.6, el: 0.7 }], ['nebula']] },
    lotus: { title: 'The Gardens of the Lotus', biomes: [16, 11, 4, 16, 9, 11], hue: 0, grav: 1, specks: 'petals', names: { 9: 'The Old Temples', 11: 'The Marigold Fields', 4: 'The Lotus Ponds' },
      places: ['stupa', 'shikhara', 'lotus', 'stupa', 'lotus'], herds: [A.paintedElephants, A.peacocks, A.tiger], fly: [A.garuda], sky: [['bigsun', { color: 0xffb070, size: 0.9 }], ['crescent', { az: 1.4, el: 0.5, size: 0.8 }]] },
    winged: { title: 'The Shores of the Winged Horse', biomes: [18, 9, 4, 18, 3, 4], hue: 0, grav: 1, specks: 'specks', sea: true, names: { 3: 'The White Beaches', 4: 'The Wine-Dark Sea' }, pal: { 3: [0xe0d0a8, 0xfff8e8] },
      places: ['temple', 'woodhorse', 'amphora', 'temple', 'amphora'], herds: [A.sheep, A.chimera], fly: [A.pegasus], sky: [['stars', { name: 'horse', az: 2.0, el: 0.8 }], ['bigmoon', { color: '#f8f8ff', az: 5, el: 0.5, size: 0.7 }]] },
    nights: { relic: 'shells', title: 'The Thousand and One Nights', biomes: [12, 3, 12, 5, 4, 12], hue: 0, grav: 1, specks: 'specks', pal: { 3: [0xd8a858, 0xf8e4b0] }, names: { 3: 'The Golden Sands', 5: 'The Rose Cliffs', 4: 'The Oasis' },
      places: ['palace', 'lamp', 'tents', 'well', 'palace', 'tents'], herds: [A.horses, A.oryx], fly: [A.roc, A.simurgh], air: 'carpet', sky: [['crescent', { az: 0.8, el: 0.6, size: 1.5 }], ['comet', { az: 3.6, el: 0.75 }]] },
    serpent: { relic: 'wheels', title: 'The Jungle of the Feathered Serpent', biomes: [16, 16, 17, 4, 5, 16], hue: 0, grav: 1, specks: 'fireflies', names: { 5: 'The Stone Terraces' },
      places: ['sunstone', 'jaguar', 'pyramid', 'head', 'sunstone', 'jaguar'], herds: [A.tapirs, A.llamas, A.ahuizotl], fly: [A.quetzals], serp: [S.feathered], air: 'butterfly', sky: [['bigsun', { color: 0xffd080, size: 1.1 }]] },
    oldking: { title: 'The Old Kingdom of Round Doors', biomes: [0, 11, 14, 9, 4, 7, 0], hue: 0, grav: 1, specks: 'fireflies', names: { 0: 'The Green Downs', 9: 'The Old King\'s Stones', 14: 'The Deep Wood', 7: 'The Misty Crags' },
      places: ['burrow', 'swordstone', 'tower', 'castle', 'burrow', 'swordstone'], herds: [A.ponies, A.sheep, A.unicorn, A.dragonling], fly: [A.eagles], air: 'spirit', sky: [['mountain', { az: 0.3, lone: 1 }], ['bigmoon', { color: '#f0f0e0', az: 3.9, el: 0.5, size: 0.7 }]] },
    savanna: { relic: 'snags', title: 'The Savanna of the Long Necks', biomes: [15, 15, 15, 4, 5, 15], hue: 0, grav: 1, specks: 'specks', names: { 5: 'The Kopjes', 4: 'The Waterhole' },
      places: ['baobab', 'huts', 'termite', 'baobab', 'termite'], herds: [A.giraffes, A.zebras, A.elephants, A.mokele], fly: [A.impundulu], sky: [['bigsun', { color: 0xff9a50, size: 1.3 }]] },
    // one legend each
    kelpie: { title: 'The Lochs of the Water Horse', biomes: [4, 0, 7, 4, 14, 0], hue: 0, grav: 1, specks: 'specks', pal: { 0: [0x5a6a4a, 0xa87aa8] }, names: { 0: 'The Heather Hills', 4: 'The Loch', 7: 'The Crags' },
      places: ['castle', 'circle', 'runestone', 'well', 'tower'], herds: [A.cattle, A.sheep, A.kelpie], sky: [['bigmoon', { color: '#e8f0f0', az: 1.8, el: 0.4, size: 0.9 }]] },
    leshy: { title: 'The Forest of the Leshy', biomes: [14, 6, 14, 1, 4, 14], hue: 0, grav: 1, specks: 'fireflies',
      places: ['henhut', 'sauna', 'tree', 'well', 'henhut'], herds: [A.boars, A.wolves, A.leshy], fly: [A.owls], air: 'spirit', sky: [['crescent', { az: 2.4, el: 0.55, size: 1 }]],
      note: 'In the Slavic stories a hut on hen\'s legs stands deep in this kind of forest.' },
    haetae: { title: 'The Hills of the Haetae', biomes: [13, 0, 2, 4, 13], hue: 0, grav: 1, specks: 'petals', pal: { 2: [0x5a6a6a, 0xb8c8c0] },
      places: ['liongate', 'tallpagoda', 'lotus', 'well', 'liongate'], herds: [A.haetae, A.tiger], fly: [A.magpies], air: 'kite', sky: [['bigmoon', { color: '#fff0e0', az: 4.4, el: 0.5, size: 0.8 }]] },
    lamassu: { relic: 'columns', title: 'The Gates of the Winged Bulls', biomes: [12, 5, 9, 4, 12], hue: 0, grav: 1, specks: 'specks', names: { 9: 'The Fallen Gates', 4: 'The Two Rivers', 5: 'The Brick Hills' },
      places: ['pyramid', 'tower', 'palace', 'well', 'pyramid'], herds: [A.lamassu, A.lions, A.ibises], fly: [A.falcons], sky: [['crescent', { az: 5.6, el: 0.5, size: 1.2 }], ['bigsun', { color: 0xffe0a0, size: 0.8 }]] },
    rong: { title: 'The Bay of the Descending Dragon', biomes: [4, 2, 13, 4, 16, 4], hue: 0, grav: 1, sea: true, specks: 'fireflies', pal: { 2: [0x4a6a5a, 0x9ab89a] }, names: { 2: 'The Stone Islands', 4: 'The Jade Bay' },
      places: ['tallpagoda', 'lotus', 'lighthouse', 'ship', 'well'], herds: [A.buffalo, A.egrets], serp: [S.rong], air: 'lantern', sky: [['bigmoon', { color: '#fff4d8', az: 0.8, el: 0.5, size: 0.9 }]] },
    afanc: { title: 'The Lake of the Afanc', biomes: [4, 0, 11, 4, 9, 0], hue: 0, grav: 1, specks: 'specks', names: { 4: 'The Deep Lake', 0: 'The Green Valleys' },
      places: ['castle', 'swordstone', 'circle', 'well', 'burrow'], herds: [A.sheep, A.ponies, A.afanc], fly: [A.redDragon], sky: [['mountain', { az: 2.2 }]] },
    curupira: { title: 'The Forest of the Curupira', biomes: [16, 16, 4, 17, 16], hue: 0, grav: 1, specks: 'fireflies', names: { 4: 'The Brown River' },
      places: ['termite', 'tree', 'nest', 'huts', 'geyser'], herds: [A.capybaras, A.tapirs, A.curupira], fly: [A.macaws], air: 'butterfly', sky: [['bigsun', { color: 0xffd080, size: 0.9 }]] },
    bunyip: { relic: 'logs', title: 'The Billabong of the Bunyip', biomes: [15, 5, 4, 3, 15], hue: 0, grav: 1, specks: 'specks', pal: { 15: [0xb8643a, 0xe8a868], 5: [0xa8502a, 0xd8885a], 3: [0xc8704a, 0xf0b888] }, names: { 15: 'The Red Plain', 4: 'The Billabong', 5: 'The Red Rocks', 3: 'The Ochre Sands' },
      places: ['termite', 'baobab', 'skeleton', 'geyser', 'nest'], herds: [A.kangaroos, A.emus, A.bunyip], sky: [['stars', { name: 'cross', az: 3.1, el: 0.7 }], ['bigsun', { color: 0xff9a50, size: 1 }]] },
    herensuge: { title: 'The Peaks of the Seven-Headed Serpent', biomes: [7, 2, 0, 14, 11], hue: 0, grav: 1, specks: 'specks',
      places: ['circle', 'stoneman', 'tower', 'well', 'hay'], herds: [A.ponies, A.sheep], serp: [S.herensuge], sky: [['mountain', { az: 4.0 }], ['crescent', { az: 1.0, el: 0.6, size: 0.9 }]] },
    glimmer: { title: 'The Rivers of the Glimmer', biomes: [16, 4, 15, 4, 16], hue: 0, grav: 1, specks: 'fireflies', names: { 4: 'The Wide River' },
      places: ['huts', 'baobab', 'lotus', 'well', 'tree'], herds: [A.hippos, A.glimmer, A.egrets], fly: [A.macaws], air: 'butterfly', sky: [['bigsun', { color: 0xffb060, size: 1.1 }]] },
    lindworm: { relic: 'menhirs', title: 'The Heath of the Lindworm', biomes: [0, 14, 5, 9, 14], hue: 0, grav: 1, specks: 'specks', pal: { 0: [0x5a6a4a, 0xb890a8] }, names: { 0: 'The Heath' },
      places: ['castle', 'tower', 'swordstone', 'well', 'meadhall'], herds: [A.boars, A.squirrels], serp: [S.lindworm], fly: [A.ravens], sky: [['bigmoon', { color: '#f0e8d8', az: 2.9, el: 0.45, size: 0.8 }]] },
    amaru: { relic: 'geodes', title: 'The Mountains of the Amaru', biomes: [5, 2, 7, 17, 5], hue: 0, grav: 1, specks: 'specks', names: { 5: 'The Terraces', 2: 'The Snow Peaks' },
      places: ['tower', 'pyramid', 'stoneman', 'circle', 'geyser'], herds: [A.llamas], serp: [S.amaru], fly: [A.condors], sky: [['bigsun', { color: 0xfff0c0, size: 1 }], ['mountain', { az: 1.6 }]] },
    reel: { title: 'The Land of the First Pictures', filter: 'grayscale(1) sepia(0.5) contrast(1.08)', biomes: [0, 11, 9, 0, 11, 14], hue: 0, grav: 1, specks: 'specks',
      names: { 0: 'The Grey Downs', 11: 'The Silver Meadows', 9: 'The Painted Columns', 14: 'The Backdrop Wood' },
      places: ['station', 'filmcam', 'screen', 'windmill', 'well'], herds: [A.gallopers], fly: [A.larks], sky: [['bigmoon', { color: '#f6f2e4', az: 0.9, el: 0.6, size: 1.5, face: 1 }]],
      note: 'Everything here is the colour of an old photograph. The moon is looking down, and somewhere somebody has aimed something at it. Now and then a spark goes up.' },
    moon: { title: 'The Moon', noGate: 1, arrive: 1, space: 1, biomes: [5, 7], hue: 0, grav: 0.32, specks: 'none',
      // a small world: nine places in a square of three by three, and then the same nine again
      small: { L: 480, cell: 160, n: 3, places: ['w_moon', 'moonshroom', 'crater', 'moonhome', 'saucer', 'dish', 'monolith', 'geyser', 'o_scope'] },
      names: { 5: 'The Sea of Quiet Dust', 7: 'The Grey Uplands' },
      places: ['crater', 'moonshroom', 'moonhome', 'saucer', 'dish', 'monolith', 'geyser'], herds: [A.moonfolk, A.grazers], fly: [A.moonmoths], sky: [['planet', { hue: 0.58, size: 1.1, az: 1.2, el: 0.62 }], ['nebula']],
      note: 'The moon is small. Walk straight on and Minni comes back to where she began. The cannon here points at the round blue thing in the sky, and that is home.' },
    leviathan: { title: 'The Deep of the Leviathan', biomes: [4, 4, 4, 3, 0, 4], hue: 0.04, grav: 1, sea: true, specks: 'specks',
      places: ['lighthouse', 'tower', 'ship', 'amphora', 'geyser'], herds: [A.tortoises, A.crabs], fly: [A.albatross], serp: [S.leviathan], sky: [['rings'], ['bigmoon', { color: '#e8f4ff', az: 4.8, el: 0.4, size: 1 }]] }
  };
  W.A = A; W.S = S;
  return W;
})();
const WORLD_ORDER = ['meadow', 'isles', 'winter', 'reel', 'songs', 'sands', 'lanterns', 'lizards', 'fjords', 'clouds', 'ship', 'lotus', 'winged', 'nights', 'serpent', 'oldking', 'savanna',
  'kelpie', 'leshy', 'haetae', 'lamassu', 'rong', 'afanc', 'curupira', 'bunyip', 'herensuge', 'glimmer', 'lindworm', 'amaru', 'leviathan'];

// A world past the end of the list: its places, its sky and what flies there are drawn from the seed of that world.
function wildWorld(rnd) {
  const all = Object.keys(PLACE_DEFS).concat(['tree', 'monolith', 'skeleton', 'tower', 'head', 'circle', 'geyser', 'pyramid', 'castle', 'robot', 'ship']);
  const pick = list => list[Math.floor(rnd() * list.length)], places = [];
  while (places.length < 5) { const p = pick(all); if (places.indexOf(p) < 0) places.push(p); }
  const hue = rnd(), c1 = new THREE.Color().setHSL(hue, 0.6, 0.55).getHex(), c2 = new THREE.Color().setHSL((hue + 0.12) % 1, 0.7, 0.8).getHex();
  const bird = Object.assign({}, WORLDS.A.larks, { name: 'bright birds', s: 0.6 + rnd() * 1.2, c: c1, c2, wings: [1.2 + rnd(), c1, c2], tail: ['plume', 0.5 + rnd() * 1.5, c1, c2], fly: [16 + rnd() * 30, 20 + rnd() * 40, 0.25 + rnd() * 0.3], flap: 3 + rnd() * 5, n: [2, 5], say: null });
  const skies = [['planet', { hue: rnd(), size: 0.3 + rnd() * 0.9, ring: rnd() < 0.5 ? 1 : 0, az: rnd() * 6.28, el: 0.3 + rnd() * 0.5 }], ['bigmoon', { color: '#' + new THREE.Color().setHSL(rnd(), 0.3, 0.85).getHexString(), az: rnd() * 6.28, el: 0.35 + rnd() * 0.4, size: 0.5 + rnd() }], ['crescent', { az: rnd() * 6.28, el: 0.4 + rnd() * 0.4, size: 0.7 + rnd() }], ['comet', { az: rnd() * 6.28, el: 0.5 + rnd() * 0.3 }], ['nebula'], ['rings'], ['mountain', { az: rnd() * 6.28 }], ['twin'], ['ship', { az: rnd() * 6.28, el: 0.45 + rnd() * 0.3 }]];
  const sky = []; while (sky.length < 2) { const s = pick(skies); if (sky.indexOf(s) < 0 && (s[0] !== 'ship' || rnd() < 0.4)) sky.push(s); }
  const th = { wild: true, places, fly: [bird], air: pick(['bubble', 'balloon', 'spirit', 'butterfly', 'dragonfly', 'kite', 'lantern', 'drone', null, null]), sky };
  if (rnd() < 0.22) { const s = Object.assign({}, pick([WORLDS.S.cloudDragon, WORLDS.S.lull, WORLDS.S.lindworm]), { name: 'a long wanderer', c: c1, c2, say: 'A long wanderer of this world. It has no story yet.' }); th.serp = [s]; }
  return th;
}
