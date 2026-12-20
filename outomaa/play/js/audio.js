'use strict';
// All sound is synthesised. Most of the time the world is heard on its own: wind, water, a bird by day,
// crickets at night. Music is the exception: slow notes over a soft drone that come for a while and go again,
// and come back when something is found.
const Sfx = (() => {
  let ctx = null, master, wet, padGain, pads = [], noiseBuf, rainG = null, on = true, root = 220, night = 0, nextNote = 1.5, padT = 0;
  let windG = null, windF = null, waterG = null, music = 45, rest = 0, voiceT = 7, humT = 0;
  const amb = { water: 0, wind: 0 };
  function bed(freq, q, type) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0;
    s.connect(f); f.connect(g); g.connect(master); s.start(); return [g, f];
  }
  const MAJ = [0, 2, 4, 7, 9], MIN = [0, 3, 5, 7, 10];

  function start() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = on ? 0.9 : 0; master.connect(ctx.destination);
    const delay = ctx.createDelay(1.5), fb = ctx.createGain(), lp = ctx.createBiquadFilter();
    delay.delayTime.value = 0.46; fb.gain.value = 0.5; lp.type = 'lowpass'; lp.frequency.value = 1700;
    wet = ctx.createGain(); wet.gain.value = 0.55;
    wet.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(master);
    const plp = ctx.createBiquadFilter(); plp.type = 'lowpass'; plp.frequency.value = 420;
    padGain = ctx.createGain(); padGain.gain.value = 0.04; plp.connect(padGain); padGain.connect(master);
    for (const m of [0.5, 0.75, 1.002]) {
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = root * m; o.connect(plp); o.start();
      pads.push([o, m]);
    }
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function tone(f, when, dur, vol, type, f2) {
    if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + (when || 0);
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); g.connect(wet); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, vol, freq, f2, when) {
    if (!ctx) return;
    const s = ctx.createBufferSource(), g = ctx.createGain(), lp = ctx.createBiquadFilter(), t = ctx.currentTime + (when || 0);
    s.buffer = noiseBuf; lp.type = 'bandpass'; lp.frequency.setValueAtTime(freq, t);
    if (f2) lp.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(lp); lp.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.05);
  }
  const deg = (i, oct) => root * Math.pow(2, ((night > 0.5 ? MIN : MAJ)[((i % 5) + 5) % 5] + 12 * (oct || 0)) / 12);

  return {
    start,
    // a short piece of notes: [frequency, when, how long, how loud, wave, glide to]
    tune(list) { for (const n of list) tone(n[0], n[1], n[2], n[3], n[4], n[5] || undefined); },
    setOn(v) { on = v; if (ctx) master.gain.setTargetAtTime(v ? 0.9 : 0, ctx.currentTime, 0.05); },
    pause() { if (ctx && ctx.state === 'running') ctx.suspend(); },
    resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); },
    // semis: the key of the realm; n: 0 by day, 1 at night (the scale turns minor after dark)
    setMood(semis, n) {
      night = n;
      const r = 220 * Math.pow(2, semis / 12);
      if (r !== root) { root = r; if (ctx) for (const [o, m] of pads) o.frequency.setTargetAtTime(root * m, ctx.currentTime, 1.5); }
    },
    update(dt) {
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime; padT += dt;
      if (!windG) { const a = bed(380, 0.5, 'lowpass'), b = bed(1100, 0.5, 'bandpass'); windG = a[0]; windF = a[1]; waterG = b[0]; }
      // the place itself: wind that comes in gusts and grows with height, water when it is near
      const gust = 0.5 + 0.5 * Math.sin(padT * 0.13) * Math.sin(padT * 0.31 + 1);
      windG.gain.setTargetAtTime((0.01 + 0.03 * amb.wind) * (0.45 + gust), now, 0.9); windF.frequency.setTargetAtTime(280 + 240 * gust + 320 * amb.wind, now, 1.2);
      waterG.gain.setTargetAtTime(amb.water * 0.03 * (0.8 + 0.2 * Math.sin(padT * 0.9)), now, 0.7);
      voiceT -= dt;
      if (voiceT <= 0) {
        if (night > 0.5) { const f = 4100 + Math.random() * 500, n = 4 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) tone(f, i * 0.075, 0.045, 0.007, 'sine'); voiceT = 2 + Math.random() * 5; }
        else { if (amb.water < 0.8) { const f = 2100 + Math.random() * 1500, n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) tone(f * (1 + (i % 2) * 0.12), i * 0.14, 0.1, 0.013, 'sine', f * 1.22); } voiceT = 5 + Math.random() * 12; }
      }
      // music comes for a while and goes again
      if (music > 0) { music -= dt; if (music <= 0) rest = 55 + Math.random() * 80; } else { rest -= dt; if (rest <= 0) music = 35 + Math.random() * 40; }
      padGain.gain.setTargetAtTime(music > 0 ? 0.028 + 0.018 * Math.sin(padT * 0.21) : 0.005, now, 2.5);
      nextNote -= dt;
      if (nextNote <= 0 && music > 0) {
        const i = Math.floor(Math.random() * 5), oct = Math.floor(Math.random() * 3);
        tone(deg(i, oct), 0, 3.4, 0.05 + Math.random() * 0.04, 'sine');
        if (Math.random() < 0.4) tone(deg(i + 2, oct), 0.25 + Math.random() * 0.4, 3, 0.04, 'sine');
        nextNote = 1.1 + Math.random() * 3.2;
      }
      humT -= dt;
    },
    // how near the water is, and how high up Minni stands (both 0 to 1)
    scene(water, wind) { amb.water = water; amb.wind = wind; },
    // a few notes when a place Minni has not found yet comes near, and the music wakes for it
    motif() { [0, 2, 4].forEach((d, i) => tone(deg(d, 1), i * 0.32, 2.6, 0.055, 'sine')); music = Math.max(music, 22); rest = 0; },
    wake(secs) { music = Math.max(music, secs || 30); rest = 0; },
    // something that sings by itself when Minni is close (v: 0 far to 1 beside it)
    hum(v) { if (!ctx || humT > 0) return; humT = 0.9 + Math.random() * 1.6; const i = Math.floor(Math.random() * 5); tone(deg(i, 1), 0, 2.8, 0.02 + 0.06 * v, 'triangle'); if (Math.random() < 0.35) tone(deg(i + 2, 2), 0.3, 2.4, 0.015 + 0.04 * v, 'sine'); },
    beep() { tone(1180, 0, 0.11, 0.06, 'square'); tone(1570, 0.14, 0.11, 0.06, 'square'); tone(1180, 0.28, 0.16, 0.05, 'square'); },
    wisp(n) { tone(deg(n, 2), 0, 0.9, 0.11, 'triangle'); tone(deg(n + 2, 2), 0.1, 1.1, 0.08, 'triangle'); },
    discover() { music = Math.max(music, 35); rest = 0; [0, 2, 4, 5].forEach((d, i) => tone(deg(d, 1), i * 0.15, 2.6, 0.13, 'triangle')); tone(deg(0, 0), 0, 3.5, 0.1, 'sine'); },
    gate() { music = Math.max(music, 40); rest = 0; noise(1.8, 0.25, 300, 3000); [0, 2, 4, 7].forEach((d, i) => tone(deg(d, 1 + (i >> 1)), 0.5 + i * 0.12, 3, 0.1, 'sine')); },
    jump() { tone(330, 0, 0.22, 0.05, 'sine', 520); },
    splash() { noise(0.5, 0.1, 1800, 450); tone(280, 0, 0.22, 0.04, 'sine', 110); },
    plip() { tone(880, 0, 0.09, 0.05, 'sine', 1500); noise(0.09, 0.035, 2600, 1200, 0.02); },
    spout() { noise(1.4, 0.07, 3600, 900); },
    land() { noise(0.12, 0.06, 240); },
    step() { noise(0.06, 0.025, 700 + Math.random() * 300); },
    bark() { for (const w of [0, 0.2]) { tone(430, w, 0.12, 0.16, 'sawtooth', 210); noise(0.1, 0.12, 900, 500, w); } },
    meow() { tone(640, 0, 0.5, 0.07, 'triangle', 1000); tone(980, 0.22, 0.45, 0.05, 'triangle', 590); },
    woof() { for (const w of [0, 0.26]) { tone(250, w, 0.16, 0.16, 'sawtooth', 130); noise(0.12, 0.1, 600, 300, w); } },
    growl() { for (let i = 0; i < 5; i++) { tone(120 + i * 8, i * 0.4, 0.38, 0.07, 'sawtooth', 95); noise(0.3, 0.05, 260, 180, i * 0.4); } },
    howl() { tone(300, 0, 1.3, 0.11, 'triangle', 590); tone(590, 1.2, 1.3, 0.1, 'triangle', 400); },
    whine() { tone(900, 0, 0.3, 0.07, 'sine', 1500); tone(1400, 0.28, 0.4, 0.05, 'sine', 800); },
    munch() { for (let i = 0; i < 6; i++) noise(0.07, 0.11, 520, 300, 0.3 + i * 0.17); },
    lap() { for (let i = 0; i < 7; i++) noise(0.05, 0.07, 1200, 700, 0.3 + i * 0.22); },
    knock() { for (let i = 0; i < 3; i++) { noise(0.05, 0.3, 320, 160, i * 0.17); tone(170, i * 0.17, 0.08, 0.14, 'sine', 110); } },
    ring() { for (let i = 0; i < 14; i++) tone(i % 2 ? 1320 : 1568, i * 0.085, 0.075, 0.045, 'square'); },
    quack() { tone(540, 0, 0.11, 0.07, 'sawtooth', 380); tone(500, 0.14, 0.12, 0.06, 'sawtooth', 340); },
    buzz() { tone(210, 0, 1.6, 0.03, 'sawtooth', 250); tone(214, 0, 1.6, 0.03, 'sawtooth', 240); },
    sigh() { noise(1.5, 0.1, 800, 220); tone(190, 0.1, 1.3, 0.035, 'sine', 120); },
    habit() { tone(deg(2, 2), 0, 1.8, 0.09, 'sine'); tone(deg(4, 2), 0.16, 2, 0.08, 'sine'); tone(deg(0, 3), 0.34, 2.4, 0.07, 'sine'); },
    finale() { [0, 2, 4, 0, 2, 4, 5].forEach((d, i) => tone(deg(d, 1 + (i > 2 ? 1 : 0)), i * 0.22, 4, 0.11, 'triangle')); tone(deg(0, 0), 0, 6, 0.1, 'sine'); tone(deg(4, 0), 1.6, 5, 0.08, 'sine'); },
    rain(v) {
      if (!ctx) return;
      if (!rainG) {
        if (v < 0.02) return;
        const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); rainG = ctx.createGain();
        s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.4; rainG.gain.value = 0;
        s.connect(f); f.connect(rainG); rainG.connect(master); s.start();
      }
      rainG.gain.setTargetAtTime(v * 0.045, ctx.currentTime, 0.8);
    },
    chirp() { tone(1500, 0, 0.09, 0.035, 'sine', 2100); tone(1900, 0.11, 0.09, 0.03, 'sine', 1500); },
    whale() { tone(110, 0, 4.5, 0.09, 'sine', 174); tone(165, 2.2, 4, 0.06, 'sine', 98); },
    boost() { noise(1.1, 0.2, 500, 2600); tone(260, 0, 0.9, 0.07, 'sine', 780); }
  };
})();
