'use strict';
// Animals and story beings that belong to single worlds. Who lives where is listed in worlds.js; this file
// only knows how to build a body from a short description and how to move it.
function buildBeasts(env) {
  const { scene, W, P, save, ride } = env, K = W.kit, { T, M, seg, Builder, C } = K, rnd = Math.random;
  const stick = (b, x, y, z, dx, dy, dz, len, rad, c, c2, t) => { const l = Math.hypot(dx, dy, dz) || 1; seg(b, t || T.cyl, x, y, z, dx / l, dy / l, dz / l, len, rad, c, c2); };
  const DARK = C(0x1a1418), IVORY = C(0xf4ecd8), GOLD = C(0xffd24a);
  const col = (v, d) => (v != null ? C(v) : d);
  let geos = [], objs = [], mats = [], herds = [], flyers = [], serps = [], floats = null, kraken = null, theme = {};

  const geoOf = b => { const m = b.mesh(K.litMat); if (!m) return null; geos.push(m.geometry); return m.geometry; };
  function aura(color, size) {
    const mat = new THREE.SpriteMaterial({ map: W.glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55 });
    mats.push(mat); const s = new THREE.Sprite(mat); s.scale.setScalar(size); return s;
  }

  // ---------- a body from a description (front is +z) ----------
  function kind(sp) {
    const B = new Builder(), G = new Builder(), H = new Builder(), HG = new Builder(), Lg = new Builder(), Tl = new Builder(), TG = new Builder(), Wg = new Builder();
    const c = C(sp.c), c2 = col(sp.c2, c), bw = sp.b[0], bh = sp.b[1], bl = sp.b[2], lg = sp.leg || [0, 0.1, 0], L = lg[0], up = !!sp.up, yb = L + bh / 2, lc = col(lg[3], c);
    if (sp.box) B.add(T.box, M(0, L, 0, bw, bh, bl), c2, c); else B.add(T.ball, M(0, yb, 0, bw / 2, bh / 2, bl / 2), c2, c);
    if (sp.arm) for (const s of [-1, 1]) B.add(T.box, M(s * (bw / 2 + sp.arm[1] * 0.35), yb + bh * 0.32 - sp.arm[0], 0, sp.arm[1], sp.arm[0], sp.arm[1], 0, 0, s * 0.1), col(sp.arm[2], c));
    for (let i = 0; i < (sp.hump || 0); i++) B.add(T.ball, M(0, L + bh * 0.98, bl * (0.1 - i * 0.3) + (sp.hump === 1 ? -bl * 0.05 : 0), bw * 0.3, bh * 0.42, bl * 0.16), c);
    if (sp.shell != null) B.add(T.cap, M(0, L + bh * 0.3, 0, bw * 0.66, bh * 1.0, bl * 0.6), C(sp.shell), col(sp.shell2, C(sp.shell)));
    if (sp.rug != null) B.add(T.cap, M(0, yb + bh * 0.1, 0, bw * 0.54, bh * 0.44, bl * 0.3), C(sp.rug), col(sp.rug2, C(sp.rug)));
    if (sp.plates) for (let i = 0; i < 7; i++) { const k = Math.sin((i + 0.5) / 7 * Math.PI), s = sp.plates[1] * (0.4 + 0.6 * k); B.add(T.oct, M(0, L + bh * (0.78 + 0.2 * k) + s * 0.5, bl * (0.42 - i * 0.14), 0.05, s, s * 0.7), C(sp.plates[0])); }
    if (sp.spots != null) for (let i = 0; i < 10; i++) { const sd = i % 2 ? 1 : -1, a = 0.45 + (i % 3) * 0.32, z = (i / 9 - 0.5) * bl * 0.7, kz = Math.sqrt(1 - 4 * z * z / (bl * bl)) * 0.97, r = bw * 0.075; B.add(T.ico, M(Math.sin(a) * sd * bw / 2 * kz, yb + Math.cos(a) * bh / 2 * kz, z, r, r, r), C(sp.spots)); }
    if (sp.stripes != null) for (let i = 0; i < 5; i++) { const z = (i / 4 - 0.5) * bl * 0.62, kz = Math.sqrt(1 - 4 * z * z / (bl * bl)) * 1.02; B.add(T.ring, M(0, yb, z, bw / 2 * kz, bh / 2 * kz, bw * 1.1), C(sp.stripes)); }
    if (sp.goat) { stick(B, 0, L + bh * 0.85, -bl * 0.05, 0, 1, 0.3, bh * 0.75, bw * 0.13, C(0xd8d0c0)); B.add(T.ball, M(0, L + bh * 1.62, bl * 0.14, bw * 0.2, bw * 0.2, bw * 0.3), C(0xe8e0d0)); for (const s of [-1, 1]) stick(B, s * bw * 0.1, L + bh * 1.75, bl * 0.1, s * 0.3, 0.7, -0.7, bh * 0.5, bw * 0.05, IVORY, IVORY, T.cone); }
    if (sp.gl != null) for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, z = ((i >> 1) / 2 - 0.5) * bl * 0.6, r = bw * 0.07; G.add(T.ico, M(sd * bw * (sp.box ? 0.51 : 0.46), yb + bh * 0.05, z, r, r, r), C(sp.gl)); }
    if (sp.fire != null) for (const s of [-1, 1]) for (const z of [0.3, -0.3]) stick(G, s * bw * 0.42, yb + bh * 0.2, bl * z, s * 0.5, 0.6, -0.7, bh * 0.7, bw * 0.13, C(sp.fire), GOLD, T.cone);
    if (sp.moss != null) B.add(T.cap, M(0, yb + bh * 0.2, 0, bw * 0.45, bh * 0.35, bl * 0.4), C(sp.moss));
    // legs: every one is the same piece, hung from its top
    const LL = L + (sp.box ? 0.04 : bh * 0.22), nLeg = lg[2] != null ? lg[2] : 4, legAt = [];
    if (nLeg) Lg.add(T.box, M(0, -LL, 0, lg[1], LL, lg[1]), col(sp.hoof, lc), lc);
    if (nLeg === 2) { legAt.push([bw * 0.24, sp.legZ || 0], [-bw * 0.24, sp.legZ || 0]); }
    else for (let i = 0; i < nLeg / 2; i++) { const z = nLeg === 4 ? (i ? -0.3 : 0.3) : 0.36 - i * 0.72 / (nLeg / 2 - 1); legAt.push([bw * 0.3, bl * z], [-bw * 0.3, bl * z]); }
    // neck and head
    const nk = sp.neck || [0.1, 0, 0.15], cy = Math.cos(nk[1]), sz = Math.sin(nk[1]), hp = up ? [0, L + bh * 0.93, bw * 0.04] : [0, L + bh * 0.66, bl * 0.4];
    const hd = sp.head, hw = hd[0], hh = hd[1], hl = hd[2], hc = col(sp.hc, c), hy = nk[0] * cy + hh * 0.15, hz = nk[0] * sz + hl * 0.2;
    if (nk[0] > 0.12) stick(H, 0, 0, 0, 0, cy, sz, nk[0], nk[2], c2, c);
    if (sp.box) H.add(T.box, M(0, hy - hh / 2, hz, hw, hh, hl), hc); else H.add(T.ball, M(0, hy, hz, hw / 2, hh / 2, hl / 2), hc);
    let tipZ = hz + hl * 0.5;
    if (sp.snout) {
      const sn = sp.snout, sc = col(sn[3], hc);
      if (sn[4]) H.add(T.box, M(0, hy - hh * 0.3, hz + hl * 0.3 + sn[2] / 2, sn[0], sn[1], sn[2]), sc); else H.add(T.ball, M(0, hy - hh * 0.12, hz + hl * 0.4 + sn[2] * 0.38, sn[0] / 2, sn[1] / 2, sn[2] / 2), sc);
      tipZ = hz + hl * 0.4 + sn[2] * 0.86; const e = Math.max(0.03, sn[0] * 0.14); H.add(T.ico, M(0, hy - hh * 0.08, tipZ, e, e, e), DARK);
    }
    if (sp.beak) stick(H, 0, hy - hh * 0.05, hz + hl * 0.38, 0, sp.beak[3] || -0.12, 1, sp.beak[0], sp.beak[2] || hw * 0.22, C(sp.beak[1]), C(sp.beak[1]), T.cone);
    { const e = Math.max(0.035, hw * 0.1); for (const s of [-1, 1]) (sp.eye != null ? HG : H).add(T.ico, M(s * hw * 0.39, hy + hh * 0.12, hz + hl * 0.26, e, e, e), sp.eye != null ? C(sp.eye) : DARK); }
    if (sp.eye3) HG.add(T.ico, M(0, hy + hh * 0.3, hz + hl * 0.4, hw * 0.1, hw * 0.1, hw * 0.1), C(sp.eye3));
    if (sp.ear) {
      const k = sp.ear[0], es = sp.ear[1], ec = col(sp.ear[2], hc);
      for (const s of [-1, 1]) {
        if (k === 'p') H.add(T.cone, M(s * hw * 0.32, hy + hh * 0.33, hz - hl * 0.12, es * 0.4, es, es * 0.25, 0, 0, -s * 0.25), ec);
        else if (k === 'r') H.add(T.ball, M(s * hw * 0.42, hy + hh * 0.42, hz - hl * 0.1, es * 0.5, es * 0.5, es * 0.2), ec);
        else if (k === 'l') H.add(T.box, M(s * hw * 0.2, hy + hh * 0.3, hz - hl * 0.15, es * 0.22, es, es * 0.1, -0.2, 0, -s * 0.15), ec);
        else if (k === 'f') H.add(T.ball, M(s * (hw * 0.5 + es * 0.33), hy + hh * 0.05, hz - hl * 0.15, es * 0.5, es * 0.6, es * 0.1, 0, -s * 0.5, 0), ec);
        else H.add(T.ball, M(s * hw * 0.54, hy + hh * 0.08, hz - hl * 0.1, es * 0.16, es * 0.5, es * 0.3, 0, 0, s * 0.5), ec);
      }
    }
    if (sp.horn) {
      const k = sp.horn[0], hs = sp.horn[1], hn = col(sp.horn[2], IVORY), ty = hy + hh * 0.38;
      if (k === 'one' || k === 'oneG') stick(k === 'one' ? H : HG, 0, ty, hz + hl * 0.18, 0, 0.9, 0.45, hs, hs * 0.09, hn, hn, T.cone);
      if (k === 'crest') for (let i = 0; i < 3; i++) stick(H, 0, ty, hz - i * hl * 0.2, 0, 1, -0.4 - i * 0.25, hs * (1 - i * 0.2), hs * 0.12, hn, hn, T.cone);
      for (const s of [-1, 1]) {
        const x = s * hw * 0.27;
        if (k === 'antler') { stick(H, x, ty, hz - hl * 0.1, s * 0.5, 1, -0.2, hs, hs * 0.05, hn); stick(H, x + s * hs * 0.18, ty + hs * 0.36, hz - hl * 0.1 - hs * 0.07, s * 0.2, 0.8, 0.6, hs * 0.42, hs * 0.04, hn); stick(H, x + s * hs * 0.32, ty + hs * 0.64, hz - hl * 0.1 - hs * 0.13, s * 0.9, 0.5, 0, hs * 0.36, hs * 0.04, hn); }
        else if (k === 'moose') { stick(H, x, ty, hz - hl * 0.1, s, 0.4, 0, hs * 0.4, hs * 0.06, hn); H.add(T.ball, M(x + s * hs * 0.62, ty + hs * 0.3, hz - hl * 0.1, hs * 0.42, hs * 0.07, hs * 0.3, 0, 0, s * 0.5), hn); for (let i = 0; i < 4; i++) stick(H, x + s * hs * (0.55 + i * 0.13), ty + hs * (0.3 + i * 0.08), hz - hl * 0.1 + (i - 1.5) * hs * 0.12, s * 0.3, 1, 0, hs * 0.3, hs * 0.04, hn, hn, T.cone); }
        else if (k === 'two') stick(H, x, ty, hz, s * 0.25, 1, 0, hs, hs * 0.16, hn, hn, T.cone);
        else if (k === 'back') stick(H, x, ty, hz - hl * 0.1, s * 0.25, 0.75, -0.65, hs, hs * 0.07, hn, hn, T.cone);
        else if (k === 'wide') { stick(H, x, ty, hz - hl * 0.1, s, 0.4, 0.1, hs * 0.7, hs * 0.07, hn); stick(H, x + s * hs * 0.65, ty + hs * 0.26, hz - hl * 0.03, s * 0.35, 1, 0.1, hs * 0.55, hs * 0.07, hn, hn, T.cone); }
        else if (k === 'tusk') stick(H, s * (sp.snout ? sp.snout[0] : hw) * 0.42, hy - hh * 0.34, hz + hl * 0.34, s * 0.15, -0.35, 1, hs, hs * 0.08, hn, hn, T.cone);
        else if (k === 'three') stick(H, x, hy + hh * 0.28, hz + hl * 0.15, s * 0.1, 0.5, 1, hs, hs * 0.09, hn, hn, T.cone);
        else if (k === 'branch') { stick(H, x, ty, hz, s * 0.5, 1, 0, hs, hs * 0.06, hn); stick(H, x + s * hs * 0.22, ty + hs * 0.45, hz, s * 1, 0.6, 0.3, hs * 0.5, hs * 0.045, hn); stick(H, x + s * hs * 0.36, ty + hs * 0.72, hz, -s * 0.4, 1, -0.3, hs * 0.4, hs * 0.04, hn); for (const q of [[0.45, 0.9, 0], [0.62, 0.7, 0.15], [0.26, 1.08, -0.1]]) H.add(T.ico, M(x + s * hs * q[0], ty + hs * q[1], hz + hs * q[2], hs * 0.16, hs * 0.13, hs * 0.16), C(0x4f9a4a)); }
        else if (k === 'oss') { stick(H, x * 0.7, ty, hz - hl * 0.1, s * 0.1, 1, 0, hs, hs * 0.14, hc); H.add(T.ico, M(x * 0.7 + s * hs * 0.1, ty + hs, hz - hl * 0.1, hs * 0.2, hs * 0.2, hs * 0.2), DARK); }
        else if (k === 'ram') H.add(T.ring, M(s * hw * 0.55, hy + hh * 0.1, hz - hl * 0.1, hs * 0.4, hs * 0.4, hs * 1.3, 0, Math.PI / 2, 0), hn);
      }
      if (k === 'three') { stick(H, 0, hy, tipZ - 0.1, 0, 1, 0.5, hs * 0.45, hs * 0.1, hn, hn, T.cone); H.add(T.ball, M(0, hy + hh * 0.3, hz - hl * 0.42, hw * 0.9, hh * 0.95, hl * 0.12, -0.4, 0, 0), col(sp.frill, c), c2); }
    }
    if (sp.trunk) stick(H, 0, hy - hh * 0.15, hz + hl * 0.44, 0, -1, 0.22, sp.trunk[0], sp.trunk[1], hc, hc, T.cylT);
    if (sp.mane != null) { const mc = C(sp.mane), r = nk[2] * 0.95; for (let i = 0; i < 5; i++) { const k = (i + 0.5) / 5; H.add(T.ico, M(0, nk[0] * cy * k + sz * r * 1.15, nk[0] * sz * k - cy * r * 1.15, r * 0.5, r, r), mc); } H.add(T.ico, M(0, hy + hh * 0.48, hz - hl * 0.15, hw * 0.2, hh * 0.25, hl * 0.3), mc); }
    if (sp.ruff != null) H.add(T.ball, M(0, hy - hh * 0.05, hz - hl * 0.28, hw * 0.86, hh * 0.9, hl * 0.5), C(sp.ruff));
    if (sp.beard != null) H.add(T.cone, M(0, hy - hh * 0.45, hz + hl * 0.3, hw * 0.16, -hh * 0.7, hw * 0.16), C(sp.beard));
    if (sp.crown != null) HG.add(T.cyl, M(0, hy + hh * 0.42, hz, hw * 0.32, hh * 0.3, hw * 0.32), C(sp.crown));
    if (sp.hair != null) for (let i = 0; i < 6; i++) { const a = i * TAU / 6; stick(sp.hairG ? HG : H, Math.cos(a) * hw * 0.2, hy + hh * 0.35, hz + Math.sin(a) * hl * 0.2, Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5 - 0.3, hh * (0.7 + (i % 2) * 0.3), hw * 0.17, C(sp.hair), col(sp.hair2, C(sp.hair)), T.cone); }
    if (sp.ant != null) { stick(H, 0, hy + hh * 0.5, hz, 0, 1, 0, hh * 0.8, 0.02, DARK); HG.add(T.ico, M(0, hy + hh * 1.35, hz, 0.07, 0.07, 0.07), C(sp.ant)); }
    if (sp.visor != null) HG.add(T.box, M(0, hy - hh * 0.05, hz + hl * 0.46, hw * 0.75, hh * 0.3, hl * 0.12), C(sp.visor));
    // tail
    const tp = up ? [0, L + bh * 0.18, -bl * 0.42] : [0, L + bh * 0.62, -bl * 0.46];
    if (sp.tail) {
      const k = sp.tail[0], tl = sp.tail[1], tc = col(sp.tail[2], c), tc2 = col(sp.tail[3], tc);
      if (k === 'thin') { stick(Tl, 0, 0, 0, 0, -0.75, -0.65, tl, bw * 0.05, tc); if (sp.tail[3] != null) Tl.add(T.ico, M(0, -tl * 0.75, -tl * 0.65, bw * 0.13, bw * 0.16, bw * 0.13), tc2); }
      else if (k === 'bush') { Tl.add(T.ball, M(0, tl * 0.15, -tl * 0.45, bw * 0.22, bw * 0.22, tl * 0.55, -0.35, 0, 0), tc); if (sp.tail[3] != null) Tl.add(T.ball, M(0, tl * 0.31, -tl * 0.88, bw * 0.15, bw * 0.15, tl * 0.16, -0.35, 0, 0), tc2); }
      else if (k === 'thick' || k === 'club') { stick(Tl, 0, 0, 0, 0, -0.18, -1, tl, bw * 0.34, tc, tc2, T.cone); if (k === 'club') Tl.add(T.ico, M(0, -tl * 0.17, -tl * 0.95, bw * 0.3, bw * 0.24, bw * 0.34), tc2); }
      else if (k === 'short') Tl.add(T.ball, M(0, 0, -0.04, bw * 0.17, bw * 0.17, bw * 0.17), tc);
      else if (k === 'fan') for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.3, ex = Math.sin(a) * tl, ey = Math.cos(a) * 0.94 * tl, ez = -Math.cos(a) * 0.343 * tl; Tl.add(T.box, M(0, 0, 0, tl * 0.14, tl, 0.03, -0.35, 0, -a), tc, tc2); TG.add(T.ico, M(ex * 0.9, ey * 0.9, ez * 0.9 + 0.04, tl * 0.06, tl * 0.07, 0.03), col(sp.tail[4], GOLD)); }
      else if (k === 'nine') for (let i = 0; i < (sp.tail[4] || 9); i++) { const a = (i - ((sp.tail[4] || 9) - 1) / 2) * 0.24, ex = Math.sin(a) * tl, ey = Math.cos(a) * 0.878 * tl, ez = -Math.cos(a) * 0.479 * tl - 0.05; Tl.add(T.ball, M(ex * 0.5, ey * 0.5, ez * 0.5, bw * 0.15, tl * 0.5, bw * 0.15, -0.5, 0, -a), tc); TG.add(T.ico, M(ex * 0.93, ey * 0.93, ez * 0.93, bw * 0.12, bw * 0.16, bw * 0.12), tc2); }
      else if (k === 'snake') { stick(Tl, 0, 0, 0, 0, 0.8, -0.6, tl, bw * 0.07, tc); Tl.add(T.ball, M(0, tl * 0.84, -tl * 0.6, bw * 0.12, bw * 0.1, bw * 0.17), tc); for (const s of [-1, 1]) TG.add(T.ico, M(s * bw * 0.08, tl * 0.87, -tl * 0.52, 0.03, 0.03, 0.03), GOLD); }
      else if (k === 'hand') { stick(Tl, 0, 0, 0, 0, 0.5, -0.86, tl * 0.6, bw * 0.06, tc); stick(Tl, 0, tl * 0.3, -tl * 0.52, 0, 1, 0.25, tl * 0.5, bw * 0.05, tc); Tl.add(T.ico, M(0, tl * 0.82, -tl * 0.4, bw * 0.12, bw * 0.12, bw * 0.08), tc2); for (let i = 0; i < 4; i++) stick(Tl, (i - 1.5) * bw * 0.06, tl * 0.88, -tl * 0.4, (i - 1.5) * 0.3, 1, 0.2, bw * 0.2, bw * 0.025, tc2); }
      else if (k === 'plume') for (const s of [-1, 0, 1]) stick(s ? Tl : (sp.tail[4] ? TG : Tl), s * bw * 0.1, 0, 0, s * 0.14, -0.1 - Math.abs(s) * 0.05, -1, tl * (s ? 0.75 : 1), bw * 0.13, s ? tc : tc2, s ? tc2 : tc, T.cone);
    }
    // wings: one piece along +x, mirrored for the other side
    if (sp.wings) { const ws = sp.wings[0], wc = C(sp.wings[1]), wc2 = col(sp.wings[2], wc), ch = sp.wings[3] || bl * 0.55; Wg.add(T.box, M(ws * 0.25, 0, 0, ws * 0.5, 0.05, ch), wc); Wg.add(T.box, M(ws * 0.66, 0.01, -ch * 0.12, ws * 0.4, 0.04, ch * 0.72), wc2); Wg.add(T.box, M(ws * 0.92, 0.02, -ch * 0.22, ws * 0.2, 0.03, ch * 0.4), wc); }
    return { sp, B: geoOf(B), G: geoOf(G), H: geoOf(H), HG: geoOf(HG), L: geoOf(Lg), Tl: geoOf(Tl), TG: geoOf(TG), Wg: geoOf(Wg), legAt, legY: LL, hp, tp, wx: bw * 0.3, wy: L + bh * 0.8, wz: bl * 0.1, mid: yb, top: L + bh };
  }
  function member(k, scale) {
    const sp = k.sp, g = new THREE.Group(); g.rotation.order = 'YXZ';
    const add = (geo, mat, parent) => { if (!geo) return null; const m = new THREE.Mesh(geo, mat); (parent || g).add(m); return m; };
    add(k.B, K.litMat); add(k.G, K.glowMat);
    const legs = []; for (const p of k.legAt) { const m = add(k.L, K.litMat); m.position.set(p[0], k.legY, p[1]); legs.push(m); }
    const head = new THREE.Group(); head.position.set(k.hp[0], k.hp[1], k.hp[2]); g.add(head); add(k.H, K.litMat, head); add(k.HG, K.glowMat, head);
    let tail = null; if (k.Tl || k.TG) { tail = new THREE.Group(); tail.position.set(k.tp[0], k.tp[1], k.tp[2]); g.add(tail); add(k.Tl, K.litMat, tail); add(k.TG, K.glowMat, tail); }
    const wings = []; if (k.Wg) for (const s of [1, -1]) { const m = add(k.Wg, K.litMat); m.position.set(s * k.wx, k.wy, k.wz); m.scale.x = s; wings.push(m); }
    if (sp.glow != null) { const a = aura(sp.glow, Math.max(sp.b[1], sp.b[2]) * 2.6); a.position.y = k.mid; g.add(a); }
    const size = sp.s * scale; g.scale.setScalar(size); g.visible = false; scene.add(g); objs.push(g);
    return { g, legs, head, tail, wings, x: 0, z: 0, a: 0, ph: rnd() * 6, st: 0, tm: rnd() * 4, nk: 0, size };
  }
  // one creature is introduced at a time, and never on top of a new world's own words
  let quiet = 0;
  function meet(h) {
    if (h.met || quiet > 0) return; h.met = true; quiet = 12;
    const sp = h.sp; env.joy(2); env.hint(sp.say || 'These are ' + sp.name + '. They live only in this world.', 9); Sfx.chirp();
    if (sp.ride && (save.tipRide || 0) < 3) { save.tipRide = (save.tipRide || 0) + 1; tip = { t: 12, text: 'They look strong enough to carry a small dog. Jump right beside one.' }; }
    if (sp.carry && steed && steed.st === 'away') tip = { t: 12, text: 'They say it comes down for those who call. Bark, and wait.' };
    if (!save.seenAt) save.seenAt = {};
    if (!save.seenAt[sp.name]) { save.seenAt[sp.name] = env.stamp(sp.when); env.persist(); }
    if (!save.seen) save.seen = [];
    if (save.seen.indexOf(sp.name) < 0) { save.seen.push(sp.name); env.persist(); }
  }

  // ---------- herds on land and in water ----------
  function okAt(sp, x, z) { const g = W.ground(x, z); return sp.at === 'deep' ? g < -1.5 : sp.at === 'wade' ? g > -0.8 && g < 0.6 : g > 1; }
  function makeHerd(sp) {
    const k = kind(sp), n = sp.n ? sp.n[0] + Math.floor(rnd() * (sp.n[1] - sp.n[0] + 1)) : 3 + Math.floor(rnd() * 2), mem = [];
    for (let i = 0; i < n; i++) mem.push(member(k, i === n - 1 && n > 2 ? 0.62 : 0.9 + rnd() * 0.22));
    return { sp, mem, live: false, retry: 0.4 + rnd(), met: false, cx: 0, cz: 0, top: k.top, rider: null };
  }
  // some creatures keep their own hours: only after dark, only at dusk and dawn, only in the rain
  // the day runs from 0 (sunrise) through 0.25 (noon) and 0.5 (sunset) to 0.75 (midnight)
  function awake(sp) { const w = sp.when; if (!w) return true; const d = env.time(); return w === 'night' ? d > 0.5 && d < 0.99 : w === 'dusk' ? (d > 0.39 && d < 0.6) || d > 0.9 || d < 0.09 : w === 'rain' ? env.rain() > 0.4 : true; }
  function placeHerd(h, dist) {
    if (!awake(h.sp)) { h.retry = 4; return false; }
    for (let k = 0; k < 7; k++) {
      const a = rnd() * TAU, d = dist || 50 + rnd() * 100, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
      if (!okAt(h.sp, x, z)) continue;
      for (const m of h.mem) {
        m.x = x; m.z = z;
        for (let j = 0; j < 5; j++) { const b = rnd() * TAU, r = (2 + rnd() * 6) * (1 + m.size * 0.5), tx = x + Math.cos(b) * r, tz = z + Math.sin(b) * r; if (okAt(h.sp, tx, tz)) { m.x = tx; m.z = tz; break; } }
        m.a = rnd() * TAU; m.g.visible = true; m.st = 0; m.tm = rnd() * 4;
      }
      h.live = true; h.cx = x; h.cz = z; return true;
    }
    h.live = false; for (const m of h.mem) m.g.visible = false; h.retry = 2.5; return false;
  }
  function updateHerd(h, t, dt, playing) {
    if (!h.live) { h.retry -= dt; if (h.retry <= 0) placeHerd(h); return; }
    const sp = h.sp, speed = sp.mv || 1.2, psp = Math.hypot(P.vx, P.vz); let cx = 0, cz = 0;
    for (const m of h.mem) {
      const dx = P.x - m.x, dz = P.z - m.z, d = Math.hypot(dx, dz) || 1; let mv = 0, look = false;
      if (h.rider === m && !ride.on) { h.rider = null; m.st = 0; m.tm = 4; }
      const mine = h.rider === m;
      if (mine) { if (ride.steer != null) m.a += angDiff(ride.steer, m.a) * Math.min(1, dt * 1.5); mv = 2; }
      else if (sp.shy && m.st !== 2 && playing && d < 11 && psp > 8 && -(P.vx * dx + P.vz * dz) / d > 5) { m.st = 2; m.tm = 1.6 + rnd(); m.a = Math.atan2(-dx, -dz) + (rnd() - 0.5) * 0.9; }
      if (!mine && sp.curious && m.st < 2 && playing && d < 18 && d > 7 && rnd() < dt * 0.4) { m.st = 3; m.tm = 5 + rnd() * 6; }   // comes over without being called
      if (mine) { /* carrying Minni */ }
      else if (m.st === 3) {   // called by a bark: comes over to see
        m.tm -= dt; if (d > 5 + m.size * 2.5) { m.a += angDiff(Math.atan2(dx, dz), m.a) * Math.min(1, dt * 3); mv = 1.8; } else { m.a += angDiff(Math.atan2(dx, dz), m.a) * Math.min(1, dt * 3); look = true; }
        if (m.tm <= 0) { m.st = 0; m.tm = 3 + rnd() * 3; }
      }
      else if (m.st === 2) { mv = 3; m.tm -= dt; if (m.tm <= 0) { m.st = 0; m.tm = 2 + rnd() * 3; } }
      else if (d < 5 + m.size * 2.5) { m.a += angDiff(Math.atan2(dx, dz), m.a) * Math.min(1, dt * 3); look = true; }
      else {
        m.tm -= dt;
        if (m.tm <= 0) { m.st = m.st ? 0 : 1; m.tm = m.st ? 3 + rnd() * 5 : 2 + rnd() * 6; if (m.st) m.a = Math.hypot(h.cx - m.x, h.cz - m.z) > 20 ? Math.atan2(h.cx - m.x, h.cz - m.z) : m.a + (rnd() - 0.5) * 2.4; }
        mv = sp.still ? 0 : m.st;
      }
      if (mv) {
        m.a += Math.sin(t * 0.3 + m.ph) * dt * 0.25;
        const v = mine ? Math.max(5.5, speed * 2.6) : speed * mv, nx = m.x + Math.sin(m.a) * v * dt, nz = m.z + Math.cos(m.a) * v * dt, la = 2 + m.size;
        if (!okAt(sp, nx + Math.sin(m.a) * la, nz + Math.cos(m.a) * la)) m.a += dt * 2.5 * mv; else { m.x = nx; m.z = nz; }
      }
      m.ph += dt * Math.min(mv, 2) * (sp.hop ? 5 : 2 + speed);
      const hop = sp.hop && mv ? Math.abs(Math.sin(m.ph)) * 0.7 * m.size : 0;
      const y = sp.at === 'deep' ? (sp.swim || -1) * m.size + Math.sin(t * 0.9 + m.ph) * 0.08 : W.ground(m.x, m.z) - 0.04;
      m.g.position.set(m.x, y + hop, m.z); m.g.rotation.y = m.a + (sp.back && mv ? Math.PI : 0);
      if (mine) { ride.x = m.x; ride.z = m.z; ride.y = y + hop + h.top * m.size * 0.97; ride.cy = ride.y; ride.yaw = m.a; }
      else if (sp.ride && playing && !ride.on && !sp.at && m.size * h.top > 1.5 && env.mountOk(m.x, m.z, 2 + m.size * 1.8, y)) {
        h.rider = m; ride.on = true; ride.kind = 'beast'; ride.x = m.x; ride.z = m.z; ride.y = y + h.top * m.size * 0.97; ride.cy = ride.y; ride.yaw = m.a; ride.steer = null;
        env.joy(5); env.partyHop(); env.hint('Minni is riding. Push the stick to steer. Jump to hop off.', 7);
      }
      const s1 = Math.sin(m.ph) * 0.5 * Math.min(1, mv), nl = m.legs.length;
      for (let i = 0; i < nl; i++) m.legs[i].rotation.x = sp.hop ? (i < 2 ? s1 : -s1) : nl === 2 ? (i ? -s1 : s1) : ((i + (i >> 1)) % 2 ? -s1 : s1);
      m.nk += ((sp.graze && m.st === 0 && !look ? 1 : 0) - m.nk) * Math.min(1, dt * 2.5);
      m.head.rotation.x = m.nk * (sp.graze || 0) + (look ? 0 : Math.sin(t * 0.7 + m.ph) * 0.04); m.head.rotation.z = look ? Math.sin(t * 1.5 + m.ph) * 0.12 : 0;
      if (m.tail) m.tail.rotation.y = Math.sin(t * 2 + m.ph) * (sp.wag != null ? sp.wag : 0.25);
      if (m.wings.length) { const f = 0.95 + Math.sin(t * 1.2 + m.ph) * 0.08; m.wings[0].rotation.z = f; m.wings[1].rotation.z = -f; m.wings[0].rotation.y = -0.5; m.wings[1].rotation.y = 0.5; }
      cx += m.x; cz += m.z;
      if (playing && d < 8 + m.size * 3) meet(h);
    }
    h.cx = cx / h.mem.length; h.cz = cz / h.mem.length;
    if (!h.rider && (Math.hypot(h.cx - P.x, h.cz - P.z) > 290 || (!awake(sp) && Math.hypot(h.cx - P.x, h.cz - P.z) > 70))) { h.live = false; h.retry = 0.5; for (const m of h.mem) m.g.visible = false; }
  }

  // ---------- flyers: they circle high over a spot that drifts ----------
  function makeFlyer(sp) {
    const k = kind(sp), n = sp.n ? sp.n[0] + Math.floor(rnd() * (sp.n[1] - sp.n[0] + 1)) : 3, mem = [];
    for (let i = 0; i < n; i++) mem.push(member(k, i ? 0.8 + rnd() * 0.2 : 1));
    const f = { sp, mem, cx: 0, cz: 0, da: rnd() * TAU, s: rnd() * 6, y: 0, met: false };
    placeFlyer(f, false); return f;
  }
  function placeFlyer(f, far) { const a = rnd() * TAU, d = far ? 170 + rnd() * 80 : 30 + rnd() * 130; f.cx = P.x + Math.sin(a) * d; f.cz = P.z + Math.cos(a) * d; f.da = a + Math.PI + (rnd() - 0.5) * 2; f.y = Math.max(W.ground(f.cx, f.cz), 0); for (const m of f.mem) m.g.visible = true; }
  function updateFlyer(f, t, dt, playing) {
    const sp = f.sp, alt = sp.fly[0], R = sp.fly[1], up = awake(sp);
    if (f.up !== up) { f.up = up; for (const m of f.mem) m.g.visible = up; }
    if (!up) return;
    f.cx += Math.sin(f.da) * 2.5 * dt; f.cz += Math.cos(f.da) * 2.5 * dt; f.s += dt * sp.fly[2];
    if (Math.hypot(f.cx - P.x, f.cz - P.z) > 340) placeFlyer(f, true);
    f.y += (Math.max(W.ground(f.cx, f.cz), 0) - f.y) * Math.min(1, dt * 0.3);
    f.mem.forEach((m, i) => {
      const s = f.s - i * (4 + m.size * 3.5) / R, r = R * (1 + (i % 2 ? 0.1 : -0.06) * Math.min(i, 3));
      m.x = f.cx + Math.cos(s) * r; m.z = f.cz + Math.sin(s) * r;
      m.g.position.set(m.x, f.y + alt + Math.sin(s * 2 + i) * alt * 0.07, m.z); m.g.rotation.set(Math.cos(s * 2 + i) * 0.08, Math.atan2(-Math.sin(s), Math.cos(s)), 0.22);
      const fl = Math.sin(t * (sp.flap || 3) + i * 1.3) * (sp.flapA || 0.55) + 0.1;
      m.wings[0].rotation.z = fl; m.wings[1].rotation.z = -fl;
      const s1 = Math.sin(t * 5 + i) * 0.5; for (let j = 0; j < m.legs.length; j++) m.legs[j].rotation.x = (j < 2 ? 0.7 : -0.7) + ((j + (j >> 1)) % 2 ? -s1 : s1);
      if (m.tail) m.tail.rotation.y = Math.sin(t * 1.4 + i) * 0.12;
      if (playing && Math.hypot(m.x - P.x, m.z - P.z) < 55) meet(f);
    });
  }

  // ---------- serpents: a long body that follows a winding line, in the sky, in the sea or on the ground ----------
  function makeSerpent(sp) {
    const n = sp.n || 20, r = sp.r || 1.4, gap = r * 1.5, S = new Builder(), SG = new Builder(), H = new Builder(), HG = new Builder(), c = C(sp.c), c2 = col(sp.c2, c);
    S.add(T.ball, M(0, 0, 0, r, r, gap * 0.74), c2, c);
    if (sp.fin != null) (sp.finG ? SG : S).add(T.oct, M(0, r * 1.05, 0, 0.08 * r, r * 0.75, r * 0.6), C(sp.fin));
    if (sp.feather != null) for (const s of [-1, 1]) S.add(T.cone, M(s * r * 0.75, r * 0.15, -r * 0.2, r * 0.35, r * 1.2, 0.07 * r, 0, 0, -s * 1.9), C(sp.feather), col(sp.feather2, C(sp.feather)));
    if (sp.dots != null) for (const s of [-1, 1]) SG.add(T.ico, M(s * r * 0.92, 0, 0, r * 0.16, r * 0.16, r * 0.16), C(sp.dots));
    H.add(T.ball, M(0, 0, r * 0.5, r * 1.25, r * 1.05, r * 1.7), c2, c);
    H.add(T.ball, M(0, -r * 0.2, r * 2.3, r * 0.8, r * 0.55, r * 1.1), c2, c);
    for (const s of [-1, 1]) {
      HG.add(T.ico, M(s * r * 0.9, r * 0.5, r * 1.15, r * 0.26, r * 0.26, r * 0.26), col(sp.eye, C(0xffe08a)));
      H.add(T.ico, M(s * r * 0.3, r * 0.12, r * 3.3, r * 0.1, r * 0.1, r * 0.1), DARK);
      if (sp.horn != null) { stick(H, s * r * 0.6, r * 0.8, r * 0.1, s * 0.3, 0.7, -0.8, r * 2.4, r * 0.14, C(sp.horn), C(sp.horn), T.cone); stick(H, s * r * 0.95, r * 1.45, -r * 0.7, s * 0.2, 1, 0.4, r * 0.9, r * 0.09, C(sp.horn), C(sp.horn), T.cone); }
      if (sp.whisk != null) stick(HG, s * r * 0.7, -r * 0.1, r * 3, s * 0.8, 0.25, 0.5, r * 3.2, r * 0.06, C(sp.whisk));
      if (sp.fins != null) H.add(T.ball, M(s * r * 1.3, 0, -r * 0.2, r * 0.9, r * 0.08, r * 0.7, 0, 0, -s * 0.5), C(sp.fins));
    }
    if (sp.mane != null) for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; stick(H, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.8, -r * 0.7, Math.cos(a) * 0.6, Math.sin(a) * 0.6, -0.8, r * 1.7, r * 0.32, C(sp.mane), col(sp.mane2, C(sp.mane)), T.cone); }
    if (sp.ruff) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; H.add(T.cone, M(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, -r * 0.6, r * 0.5, r * 2.2, r * 0.08, -1.1, -a + Math.PI / 2, 0), C(sp.ruff[i % sp.ruff.length])); }
    if (sp.crest != null) for (let i = 0; i < 3; i++) H.add(T.oct, M(0, r * (1.25 - i * 0.1), r * (0.9 - i * 0.9), 0.1 * r, r * (0.9 - i * 0.15), r * 0.6), C(sp.crest));
    if (sp.beard != null) H.add(T.cone, M(0, -r * 0.6, r * 2.2, r * 0.3, -r * 1.4, r * 0.3), C(sp.beard));
    const gS = geoOf(S), gSG = geoOf(SG), gH = geoOf(H), gHG = geoOf(HG), segs = [], heads = [], nh = sp.heads || 1;
    for (let i = 0; i < n; i++) { const g = new THREE.Group(); g.add(new THREE.Mesh(gS, K.litMat)); if (gSG) g.add(new THREE.Mesh(gSG, K.glowMat)); g.visible = false; scene.add(g); objs.push(g); segs.push(g); }
    for (let i = 0; i < nh; i++) { const g = new THREE.Group(), q = new THREE.Group(); q.add(new THREE.Mesh(gH, K.litMat)); if (gHG) q.add(new THREE.Mesh(gHG, K.glowMat)); if (nh > 1) { q.scale.setScalar(sp.headS || 0.5); q.position.z = r * 3.2; const nb = new Builder(); stick(nb, 0, 0, 0, 0, 0, 1, r * 3.2, r * 0.4, c2, c); const nm = new THREE.Mesh(geoOf(nb), K.litMat); g.add(nm); } g.add(q); if (sp.glow != null && i === 0) g.add(aura(sp.glow, r * 9)); g.visible = false; scene.add(g); objs.push(g); heads.push(g); }
    let wings = null;
    if (sp.wings) { wings = []; const wb = new Builder(), ws = sp.wings[0], wc = C(sp.wings[1]), wc2 = col(sp.wings[2], wc); wb.add(T.box, M(ws * 0.25, 0, 0, ws * 0.5, 0.06, ws * 0.42), wc); wb.add(T.box, M(ws * 0.68, 0, -ws * 0.06, ws * 0.42, 0.05, ws * 0.3), wc2); wb.add(T.box, M(ws * 0.94, 0, -ws * 0.1, ws * 0.2, 0.04, ws * 0.16), wc); const wg = geoOf(wb); for (const s of [1, -1]) { const m = new THREE.Mesh(wg, K.litMat); m.scale.x = s; m.position.set(s * r * 0.6, r * 0.5, 0); segs[2].add(m); wings.push(m); } }
    return { sp, n, r, gap, segs, heads, wings, cx: 0, cz: 0, s: rnd() * 6, live: false, retry: 0.5 + rnd(), met: false, base: 0, da: rnd() * TAU };
  }
  const _p = [0, 0, 0];
  function serpPos(q, len, k) {
    const sp = q.sp, R = sp.R, a = len / R, r = q.r;
    if (sp.mode === 'sky') { const rr = R * (1 + 0.2 * Math.sin(a * 2.3)); _p[0] = q.cx + Math.cos(a) * rr; _p[2] = q.cz + Math.sin(a) * rr; _p[1] = q.base + sp.alt + Math.sin(len / (r * 4.5)) * r * 2; }
    else if (sp.mode === 'sea') { const rr = R + Math.sin(len / (r * 5.3)) * r * 1.5; _p[0] = q.cx + Math.cos(a) * rr; _p[2] = q.cz + Math.sin(a) * rr; _p[1] = -r * 0.65 + Math.sin(len / (r * 2.4)) * r * 1.3 + r * 1.7 * Math.max(0, k); }
    else { const rr = R + Math.sin(len / (r * 3.2)) * r * 2.4; _p[0] = q.cx + Math.cos(a) * rr; _p[2] = q.cz + Math.sin(a) * rr; _p[1] = Math.max(W.ground(_p[0], _p[2]), -0.4) + r * 0.7 + r * 1.4 * Math.max(0, k); }
    return _p;
  }
  function placeSerpent(q) {
    const sp = q.sp;
    for (let k = 0; k < 8; k++) {
      const a = rnd() * TAU, d = sp.mode === 'sky' ? 20 + rnd() * 160 : sp.R + 25 + rnd() * 110, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
      let ok = true;
      if (sp.mode !== 'sky') for (let i = 0; i < 6 && ok; i++) { const g = W.ground(x + Math.cos(i * TAU / 6) * sp.R, z + Math.sin(i * TAU / 6) * sp.R); ok = sp.mode === 'sea' ? g < -1.5 : g > 1; }
      if (!ok) continue;
      q.cx = x; q.cz = z; q.base = Math.max(W.ground(x, z), 0); q.live = true; q.segs.forEach(g => { g.visible = true; }); q.heads.forEach(g => { g.visible = true; }); return;
    }
    q.live = false; q.retry = 3; q.segs.forEach(g => { g.visible = false; }); q.heads.forEach(g => { g.visible = false; });
  }
  function updateSerpent(q, t, dt, playing) {
    if (!q.live) { q.retry -= dt; if (q.retry <= 0) placeSerpent(q); return; }
    const sp = q.sp, r = q.r;
    if (sp.mode === 'sky') { q.cx += Math.sin(q.da) * 2 * dt; q.cz += Math.cos(q.da) * 2 * dt; q.base += (Math.max(W.ground(q.cx, q.cz), 0) - q.base) * Math.min(1, dt * 0.3); }
    if (Math.hypot(q.cx - P.x, q.cz - P.z) > (sp.mode === 'sky' ? 420 : 330)) { placeSerpent(q); return; }
    q.s += dt * (sp.v || 6);
    let p = serpPos(q, q.s, 1); const hx = p[0], hy = p[1], hz = p[2];
    p = serpPos(q, q.s + r * 2, 1);
    q.heads.forEach((g, i) => {
      g.position.set(hx, hy, hz); g.lookAt(p[0], p[1], p[2]);
      if (q.heads.length > 1) { const k = i - (q.heads.length - 1) / 2; g.rotateY(k * (sp.spread || 0.3) + Math.sin(t * 0.8 + i) * 0.06); g.rotateX(-0.25 - Math.abs(k) * 0.05 + Math.sin(t * 0.6 + i * 2) * 0.1); }
    });
    for (let i = 0; i < q.n; i++) {
      const len = q.s - (i + 1) * q.gap, g = q.segs[i]; p = serpPos(q, len, 1 - (i + 1) / 4);
      g.position.set(p[0], p[1], p[2]); p = serpPos(q, len + r, 1 - i / 4); g.lookAt(p[0], p[1], p[2]);
      g.scale.setScalar(1 - Math.pow(i / q.n, 1.7) * 0.8);
    }
    if (q.wings) { const f = Math.sin(t * 2.2) * 0.5 + 0.15; q.wings[0].rotation.z = f; q.wings[1].rotation.z = -f; }
    if (playing && Math.hypot(hx - P.x, hz - P.z) < (sp.mode === 'sky' ? 95 : 45)) meet(q);
  }

  // ---------- the kraken: arms that rise out of deep water and wave ----------
  function makeKraken(sp) {
    const B = new Builder(), HB = new Builder(), HG = new Builder(), c = C(sp.c), c2 = col(sp.c2, c), arms = [];
    let x = 0, y = 0;
    for (let j = 0; j < 8; j++) { const a = j * 0.22, len = 2.2, rad = 0.95 - j * 0.1; stick(B, x, y, 0, Math.sin(a), Math.cos(a), 0, len * 1.08, rad, c2, c, T.cylT); x += Math.sin(a) * len; y += Math.cos(a) * len; }
    const g = geoOf(B);
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(g, K.litMat); m.rotation.order = 'YXZ'; m.visible = false; scene.add(m); objs.push(m); arms.push(m); }
    HB.add(T.cap, M(0, 0, 0, 5, 4, 6), c2, c);
    for (const s of [-1, 1]) HG.add(T.ico, M(s * 2.6, 1.6, 4, 0.7, 0.5, 0.4), C(0xffe08a));
    const head = new THREE.Group(); head.add(new THREE.Mesh(geoOf(HB), K.litMat)); head.add(new THREE.Mesh(geoOf(HG), K.glowMat)); head.visible = false; scene.add(head); objs.push(head);
    return { sp, arms, head, x: 0, z: 0, a: 0, live: false, retry: 1, met: false };
  }
  function updateKraken(q, t, dt, playing) {
    if (!q.live) {
      q.retry -= dt; if (q.retry > 0) return; q.retry = 3;
      for (let k = 0; k < 8; k++) {
        const a = rnd() * TAU, d = 45 + rnd() * 110, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
        let ok = W.ground(x, z) < -2; for (let i = 0; i < 6 && ok; i++) ok = W.ground(x + Math.cos(i) * 10, z + Math.sin(i) * 10) < -1.6;
        if (!ok) continue;
        q.x = x; q.z = z; q.a = Math.atan2(P.x - x, P.z - z); q.live = true; q.up = 0; q.arms.forEach(m => { m.visible = true; }); q.head.visible = true; return;
      }
      return;
    }
    const d = Math.hypot(q.x - P.x, q.z - P.z);
    if (d > 300) { q.live = false; q.arms.forEach(m => { m.visible = false; }); q.head.visible = false; return; }
    q.up = Math.min(1, q.up + dt * 0.15); const up = q.up * q.up * (3 - 2 * q.up);
    q.arms.forEach((m, i) => {
      const a = q.a + (i - 2.5) * 0.9 + Math.PI * (i > 2 ? 0.25 : -0.25), rr = 8 + (i % 2) * 2.5;
      m.position.set(q.x + Math.sin(a) * rr, -15 + up * 13.5 + Math.sin(t * 0.5 + i * 1.7) * 1.2, q.z + Math.cos(a) * rr);
      m.rotation.set(Math.sin(t * 0.6 + i) * 0.2, a + Math.PI / 2 + Math.sin(t * 0.35 + i * 2) * 0.6, Math.sin(t * 0.8 + i * 1.3) * 0.3 - 0.15);
    });
    q.head.position.set(q.x, -4.6 + up * 3 + Math.sin(t * 0.4) * 0.3, q.z); q.head.rotation.y = q.a;
    if (playing && d < 48) meet(q);
  }

  // ---------- small things that float in the air ----------
  const FLOAT = {
    lantern: { n: 9, alt: [5, 28], v: 0.8, s: [1, 1.9], glow: 0xffa040, make(B, G) { G.add(T.cyl, M(0, 0, 0, 0.7, 1.3, 0.7), C(0xff8a3a), C(0xffe08a)); B.add(T.cyl, M(0, -0.12, 0, 0.5, 0.14, 0.5), C(0x5a2a20)); B.add(T.cyl, M(0, 1.3, 0, 0.74, 0.1, 0.74), C(0x5a2a20)); } },
    carpet: { n: 6, alt: [6, 20], v: 5, s: [1, 1.4], wave: 1, make(B, G, i) { B.add(T.box, M(0, 0, 0, 2.2, 0.08, 3.4), C([0xa8303a, 0x2a5aa8, 0x2a8a6a][i % 3])); B.add(T.box, M(0, 0.05, 0, 1.6, 0.06, 2.6), C([0xd8a030, 0xc8402a, 0xe8d8b0][i % 3])); G.add(T.box, M(0, 0.1, 0, 0.5, 0.04, 0.9), GOLD); for (const a of [-1, 1]) for (const b of [-1, 1]) G.add(T.ico, M(a * 1.1, 0, b * 1.7, 0.12, 0.12, 0.12), GOLD); } },
    drone: { n: 7, alt: [8, 32], v: 3, s: [0.9, 1.8], spin: 1.5, glow: 0x7dfff0, make(B, G) { B.add(T.ball, M(0, 0, 0, 1.2, 0.3, 1.2), C(0x8a94a0), C(0xd0d8e0)); G.add(T.cap, M(0, 0.1, 0, 0.5, 0.45, 0.5), C(0x7dfff0)); for (let k = 0; k < 4; k++) G.add(T.ico, M(Math.cos(k * 1.57) * 0.95, 0, Math.sin(k * 1.57) * 0.95, 0.1, 0.1, 0.1), C(0xff7ab0)); } },
    butterfly: { n: 10, alt: [1.2, 4.5], low: 1, v: 2.2, s: [0.5, 0.95], flap: 9, make(B, G, i) { const c = C([0xffa040, 0x5ab8ff, 0xfff3a0, 0xff7ab8][i % 4]), c2 = C([0x5a2a20, 0x1a2a6a, 0xffffff, 0x8a2a5a][i % 4]); for (const s of [-1, 1]) { B.add(T.ball, M(s * 0.55, 0, 0.2, 0.5, 0.03, 0.42), c2, c); B.add(T.ball, M(s * 0.4, 0, -0.38, 0.35, 0.03, 0.3), c); } B.add(T.ball, M(0, 0, 0, 0.07, 0.07, 0.45), DARK); } },
    dragonfly: { n: 8, alt: [1.5, 8], low: 1, v: 5, s: [1, 1.8], flap: 22, make(B, G, i) { G.add(T.ball, M(0, 0, -0.3, 0.08, 0.08, 0.9), C([0x4fd8c8, 0xff7a5a, 0x7ab0ff][i % 3])); B.add(T.ico, M(0, 0, 0.6, 0.16, 0.14, 0.16), DARK); for (const s of [-1, 1]) for (const z of [0.3, 0]) B.add(T.ball, M(s * 0.6, 0.02, z, 0.6, 0.015, 0.13), C(0xe8f8ff)); } },
    kite: { n: 6, alt: [22, 46], v: 1, s: [1.2, 2.2], sway: 1, make(B, G, i) { B.add(T.oct, M(0, 0, 0, 1.1, 1.5, 0.05), C([0xd8402a, 0xffd24a, 0x2a8ad8][i % 3]), C([0xffd24a, 0xd8402a, 0xffffff][i % 3])); for (let k = 0; k < 6; k++) G.add(T.ico, M(Math.sin(k) * 0.3, -1.7 - k * 0.6, 0, 0.13, 0.13, 0.05), C(k % 2 ? 0xffd24a : 0xff7a5a)); } },
    balloon: { n: 5, alt: [26, 58], v: 1.2, s: [1.4, 2.4], make(B, G, i) { B.add(T.ball, M(0, 3.2, 0, 2.2, 2.6, 2.2), C([0xd8402a, 0x2a8ad8, 0xffd24a][i % 3]), C([0xffd24a, 0xffffff, 0xd8402a][i % 3])); B.add(T.box, M(0, -0.6, 0, 0.8, 0.7, 0.8), C(0x8a5a34)); for (let k = 0; k < 4; k++) stick(B, Math.cos(k * 1.57 + 0.78) * 0.5, 0.1, Math.sin(k * 1.57 + 0.78) * 0.5, Math.cos(k * 1.57 + 0.78) * 0.3, 1, Math.sin(k * 1.57 + 0.78) * 0.3, 1.4, 0.02, DARK); G.add(T.ico, M(0, 0.5, 0, 0.2, 0.3, 0.2), C(0xffb060)); } },
    spirit: { n: 9, alt: [1.5, 6], low: 1, v: 0.9, s: [0.6, 1.1], glow: 0xbfe8ff, make(B, G) { G.add(T.ball, M(0, 0, 0, 0.5, 0.6, 0.5), C(0xe8f8ff)); G.add(T.cone, M(0, -0.3, 0, 0.4, -0.7, 0.4), C(0xe8f8ff), C(0x9ad8ff)); for (const s of [-1, 1]) B.add(T.ico, M(s * 0.18, 0.08, 0.44, 0.07, 0.09, 0.05), DARK); } },
    bubble: { n: 9, alt: [3, 26], v: 0.6, s: [0.8, 2.6], glow: 0x9adfff, make(B, G, i) { G.add(T.ring, M(0, 0, 0, 1, 1, 0.6), C([0x9adfff, 0xffb0e0, 0xc8ffb0][i % 3])); G.add(T.ring, M(0, 0, 0, 1, 1, 0.6, 0, Math.PI / 2, 0), C([0xffb0e0, 0xc8ffb0, 0x9adfff][i % 3])); G.add(T.ico, M(0.35, 0.4, 0.3, 0.12, 0.12, 0.12), C(0xffffff)); } }
  };
  function makeFloats(name) {
    const F = FLOAT[name]; if (!F) return null;
    const vars = [], list = [];
    for (let i = 0; i < 3; i++) { const B = new Builder(), G = new Builder(); F.make(B, G, i); vars.push([geoOf(B), geoOf(G)]); }
    for (let i = 0; i < F.n; i++) {
      const g = new THREE.Group(), v = vars[i % 3]; g.rotation.order = 'YXZ';
      if (v[0]) g.add(new THREE.Mesh(v[0], K.litMat)); if (v[1]) g.add(new THREE.Mesh(v[1], K.glowMat));
      if (F.glow != null) g.add(aura(F.glow, 3.2));
      const s = F.s[0] + rnd() * (F.s[1] - F.s[0]); g.scale.setScalar(s); scene.add(g); objs.push(g);
      const o = { g, s, x: 0, y: 0, z: 0, a: rnd() * TAU, ph: rnd() * 6, h: F.alt[0] + rnd() * (F.alt[1] - F.alt[0]) }; placeFloat(o, true); list.push(o);
    }
    return { F, list, name, met: false, sp: { name: name === 'spirit' ? 'little spirits' : name + 's', say: F.say } };
  }
  function placeFloat(o, near) { const a = rnd() * TAU, d = near ? 14 + rnd() * 190 : 150 + rnd() * 120; o.x = P.x + Math.sin(a) * d; o.z = P.z + Math.cos(a) * d; o.y = Math.max(W.ground(o.x, o.z), 0) + o.h; }
  function updateFloats(q, t, dt) {
    const F = q.F;
    for (const o of q.list) {
      o.a += (rnd() - 0.5) * dt * (F.low ? 3 : 1); o.x += Math.sin(o.a) * F.v * dt; o.z += Math.cos(o.a) * F.v * dt;
      if (Math.hypot(o.x - P.x, o.z - P.z) > 300) placeFloat(o, false);
      if (F.low) o.y += (Math.max(W.ground(o.x, o.z), 0) + o.h - o.y) * Math.min(1, dt * 2);
      o.g.position.set(o.x, o.y + Math.sin(t * (F.low ? 2.2 : 0.5) + o.ph) * (F.low ? 0.5 : 1.6), o.z);
      o.g.rotation.set(F.wave ? Math.sin(t * 2 + o.ph) * 0.12 : 0, F.spin ? t * F.spin + o.ph : F.sway ? Math.sin(t * 0.4 + o.ph) * 0.8 : o.a, F.wave ? Math.sin(t * 1.3 + o.ph) * 0.15 : F.sway ? Math.sin(t * 0.7 + o.ph) * 0.25 : 0);
      if (F.flap) o.g.scale.x = o.s * (0.2 + 0.8 * Math.abs(Math.sin(t * F.flap + o.ph)));
    }
  }

  // ---------- one who comes when Minni barks, and carries her through the air ----------
  let steed = null, tip = null, herdSaid = 0;
  function makeSteed(sp) {
    let m, top;
    if (sp.saucer) {
      const B = new Builder(), G = new Builder(), g = new THREE.Group(); g.rotation.order = 'YXZ';
      B.add(T.ball, M(0, 0.5, 0, 3.4, 0.55, 3.4), C(0x8a94a0), C(0xd8e0e8)); B.add(T.cyl, M(0, -0.25, 0, 1.5, 0.5, 1.5), C(0x5a6470));
      for (let k = 0; k < 10; k++) G.add(T.ico, M(Math.cos(k * TAU / 10) * 3.15, 0.5, Math.sin(k * TAU / 10) * 3.15, 0.17, 0.17, 0.17), C(k % 2 ? 0xff7ab0 : 0x7dfff0));
      G.add(T.ring, M(0, 1.06, 0, 2.2, 2.2, 0.3, Math.PI / 2, 0, 0), C(0x7dfff0)); G.add(T.cone, M(0, -0.3, 0, 1.1, -1.5, 1.1), C(0xbffff4));
      g.add(new THREE.Mesh(geoOf(B), K.litMat)); g.add(new THREE.Mesh(geoOf(G), K.glowMat)); const au = aura(0x7dfff0, 9); au.position.y = -0.6; g.add(au);
      g.visible = false; scene.add(g); objs.push(g); m = { g, legs: [], wings: [], tail: null, size: 1 }; top = 1.05;
    } else { const k = kind(sp); m = member(k, Math.max(1, 3.2 / sp.s)); top = k.top * m.size; }
    // span: how far a wing reaches from the middle, so the eye can stay outside it
    return { sp, m, top, span: sp.saucer ? 3.8 : sp.wings ? sp.wings[0] * m.size * 1.05 : m.size * 1.2, bk: 0, ts: 1, st: 'away', t: 0, cd: 5, x: 0, y: 0, z: 0, a: 0, lx: 0, lz: 0, v: 0 };
  }
  function callSteed(s) {
    for (let k = 0; k < 7; k++) {
      const a = P.yaw + (k ? (rnd() - 0.5) * 2.4 : 0), d = 7 + s.top * 0.6, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d, gy = W.ground(x, z);
      if (gy < 0.6 || W.blocked(x, z, gy) || W.solidFloor(x, z, gy + 1) > gy + 0.2) continue;
      const b = rnd() * TAU; s.lx = x; s.lz = z; s.x = x + Math.sin(b) * 150; s.z = z + Math.cos(b) * 150; s.y = gy + 66; s.a = b + Math.PI; s.st = 'come'; s.t = 0; s.m.g.visible = true; return true;
    }
    return false;
  }
  function updateSteed(s, t, dt, playing) {
    const m = s.m, sp = s.sp; s.cd -= dt;
    if (s.st === 'away') return;
    s.t += dt;
    let pitch = 0, bank = 0, flap = 1, air = true;
    if (s.st === 'come') {
      const dx = s.lx - s.x, dz = s.lz - s.z, d = Math.hypot(dx, dz), gy = Math.max(W.ground(s.lx, s.lz), 0);
      if (d < 1) { s.st = 'wait'; s.t = 0; s.x = s.lx; s.z = s.lz; s.y = gy; Sfx.land(); }
      else { const v = Math.min(34, 5 + d * 0.8), st = Math.min(d, v * dt); s.a += angDiff(Math.atan2(dx, dz), s.a) * Math.min(1, dt * 4); s.x += dx / d * st; s.z += dz / d * st; s.y = gy + Math.min(66, d * 0.44); pitch = 0.18; }
    } else if (s.st === 'wait' || s.st === 'rest') {
      flap = 0.12; air = false; s.y = Math.max(W.ground(s.x, s.z), 0) + (sp.saucer ? 0.55 + Math.sin(t * 2) * 0.08 : 0);
      if (s.st === 'wait' && playing && !ride.on && env.mountOk(s.x, s.z, 3 + s.top * 0.5, s.y)) {
        s.st = 'fly'; s.t = 0; s.v = 2; ride.on = true; ride.kind = 'steed'; ride.steer = null; env.joy(6); env.partyHop(); Sfx.boost();
        env.hint('Up they go. Push the stick to steer. Jump to let go and glide down.', 8);
      } else if (s.t > (s.st === 'wait' ? 24 : 3.5)) { s.st = 'leave'; s.t = 0; }
    } else if (s.st === 'fly' || s.st === 'down') {
      if (!ride.on) { s.st = 'leave'; s.t = 0; }
      else {
        // asked to turn right round, it keeps to the side it began on instead of twitching between the two
        let want = ride.steer != null ? angDiff(ride.steer, s.a) : 0.1;
        if (Math.abs(want) > 2.4) want = Math.abs(want) * s.ts; else if (Math.abs(want) > 0.05) s.ts = want < 0 ? -1 : 1;
        const turn = clamp(want, -1, 1);
        s.a += turn * dt * 0.9; bank = -turn * 0.3;
        s.x += Math.sin(s.a) * s.v * dt; s.z += Math.cos(s.a) * s.v * dt;
        const gy = Math.max(W.ground(s.x, s.z), 0), ahead = Math.max(W.ground(s.x + Math.sin(s.a) * 26, s.z + Math.cos(s.a) * 26), 0);
        if (s.st === 'fly') {
          s.v += (15 - s.v) * Math.min(1, dt * 0.6);
          let want = Math.max(gy, ahead) + 24 + Math.sin(t * 0.4) * 2;
          for (const o of W.active.values()) if (Math.hypot(o.info.x - s.x, o.info.z - s.z) < 60) { want += 26; break; }
          s.y += clamp(want - s.y, -5 * dt, 7 * dt); pitch = -0.06;
          if (s.t > 55) { s.st = 'down'; env.hint('Time to come down.', 4); }
        } else if (W.ground(s.x, s.z) > 0.8 || s.t > 85) {
          s.v += (6 - s.v) * Math.min(1, dt); s.y += clamp(gy - s.y, -7 * dt, 7 * dt); pitch = 0.12;
          if (s.y - gy < 0.2) { ride.on = false; s.st = 'rest'; s.t = 0; s.cd = 25; Sfx.land(); }
        }
      }
    } else if (s.st === 'leave') {
      s.y += 9 * dt; s.x += Math.sin(s.a) * 17 * dt; s.z += Math.cos(s.a) * 17 * dt; pitch = -0.25;
      if (s.t > 8) { s.st = 'away'; m.g.visible = false; s.cd = 14; }
    }
    if (ride.on && ride.kind === 'steed') { ride.x = s.x; ride.z = s.z; ride.y = s.y + s.top; ride.cy = ride.y; ride.yaw = s.a; ride.span = s.span; }
    s.bk += (bank - s.bk) * Math.min(1, dt * 2.2); bank = s.bk;   // it leans into a turn slowly, as a big animal would
    m.g.position.set(s.x, s.y, s.z);
    if (sp.saucer) { m.g.rotation.set(pitch * 0.4, t * 1.4, bank * 0.5); return; }
    m.g.rotation.set(pitch, s.a, bank);
    if (m.wings.length) { const fl = air ? Math.sin(t * (sp.flap || 3) * 1.6) * (sp.flapA || 0.55) + 0.1 : 0.55 + Math.sin(t * 1.3) * 0.05; m.wings[0].rotation.z = fl; m.wings[1].rotation.z = -fl; m.wings[0].rotation.y = air ? 0 : -0.4; m.wings[1].rotation.y = air ? 0 : 0.4; }
    for (let j = 0; j < m.legs.length; j++) m.legs[j].rotation.x = air ? (j < 2 ? 0.7 : -0.7) : 0;
    if (m.tail) m.tail.rotation.y = Math.sin(t * 1.4) * 0.12;
  }

  function clear() {
    for (const o of objs) scene.remove(o); for (const g of geos) g.dispose(); for (const m of mats) m.dispose();
    objs = []; geos = []; mats = []; herds = []; flyers = []; serps = []; floats = null; kraken = null; steed = null; tip = null;
    if (ride.on && ride.kind !== 'whale') ride.on = false;
  }
  return {
    setWorld(th) {
      clear(); theme = th || {}; quiet = theme.note ? 28 : 9;
      for (const sp of theme.herds || []) herds.push(makeHerd(sp));
      for (const sp of theme.fly || []) flyers.push(makeFlyer(sp));
      for (const sp of theme.serp || []) serps.push(makeSerpent(sp));
      if (theme.kraken) kraken = makeKraken(theme.kraken);
      if (theme.air) floats = makeFloats(theme.air);
      const cs = (theme.fly || []).find(sp => sp.carry);
      if (cs) steed = makeSteed(cs); else if (theme.saucer) { steed = makeSteed({ saucer: 1, name: 'a small saucer' }); tip = { t: 75, text: 'A small saucer keeps passing overhead. It seems to listen. Bark, and wait.' }; }
    },
    // somebody comes to see who has arrived
    greet() { for (const h of herds) if (!h.sp.at && awake(h.sp) && placeHerd(h, 26)) return h.sp.name; return null; },
    // Minni barks: the bold come closer, the shy look up, and the one that carries comes down
    onBark() {
      let any = null;
      for (const h of herds) if (h.live && !h.sp.at && !h.sp.still) for (const m of h.mem) {
        if (h.rider === m || m.st === 2) continue;
        const d = Math.hypot(m.x - P.x, m.z - P.z);
        if (d < 75 && d > 7) { if (h.sp.shy) { m.st = 0; m.tm = 4; m.a = Math.atan2(P.x - m.x, P.z - m.z); } else { m.st = 3; m.tm = 10; } if (herdSaid <= 0) any = 'They heard that.'; }
      }
      if (any) herdSaid = 40;
      if (steed && steed.st === 'away' && steed.cd <= 0 && !ride.on && !P.swim && callSteed(steed)) any = steed.sp.saucer ? 'The little saucer has heard. It is coming down.' : steed.sp.carry;
      return any;
    },
    update(t, dt, playing) {
      if (playing && quiet > 0) quiet -= dt;
      herdSaid -= dt;
      if (tip && playing) { tip.t -= dt; if (tip.t <= 0) { if (!ride.on && (!steed || steed.st === 'away' || !/Bark/.test(tip.text))) env.hint(tip.text, 9); tip = null; } }
      if (steed) updateSteed(steed, t, dt, playing);
      for (const h of herds) updateHerd(h, t, dt, playing);
      for (const f of flyers) updateFlyer(f, t, dt, playing);
      for (const q of serps) updateSerpent(q, t, dt, playing);
      if (kraken) updateKraken(kraken, t, dt, playing);
      if (floats) updateFloats(floats, t, dt);
    },
    // for looking at one kind up close while testing
    show(sp, dist) { const h = makeHerd(Object.assign({}, sp, { at: null, n: [1, 1] })); herds.push(h); const m = h.mem[0], d = dist || 6 + sp.s * 3; m.x = P.x + Math.sin(P.yaw) * d; m.z = P.z + Math.cos(P.yaw) * d; m.a = P.yaw + 2.2; m.g.visible = true; h.live = true; h.cx = m.x; h.cz = m.z; h.met = true; m.tm = 1e6; return m; },
    get debug() { return { herds, flyers, serps, floats, kraken, placeHerd, steed }; }
  };
}
