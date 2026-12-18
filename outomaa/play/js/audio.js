'use strict';
// All sound is synthesised: slow notes that drift in and out, a soft drone, and small sounds for what you do.
const Sfx = (() => {
  let ctx = null, master, wet, padGain, pads = [], noiseBuf, on = true, root = 220, night = 0, nextNote = 1.5, padT = 0;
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
      padT += dt; padGain.gain.setTargetAtTime(0.03 + 0.02 * Math.sin(padT * 0.21), ctx.currentTime, 0.5);
      nextNote -= dt;
      if (nextNote <= 0) {
        const i = Math.floor(Math.random() * 5), oct = Math.floor(Math.random() * 3);
        tone(deg(i, oct), 0, 3.4, 0.05 + Math.random() * 0.04, 'sine');
        if (Math.random() < 0.4) tone(deg(i + 2, oct), 0.25 + Math.random() * 0.4, 3, 0.04, 'sine');
        nextNote = 0.9 + Math.random() * 2.8;
      }
    },
    wisp(n) { tone(deg(n, 2), 0, 0.9, 0.11, 'triangle'); tone(deg(n + 2, 2), 0.1, 1.1, 0.08, 'triangle'); },
    discover() { [0, 2, 4, 5].forEach((d, i) => tone(deg(d, 1), i * 0.15, 2.6, 0.13, 'triangle')); tone(deg(0, 0), 0, 3.5, 0.1, 'sine'); },
    gate() { noise(1.8, 0.25, 300, 3000); [0, 2, 4, 7].forEach((d, i) => tone(deg(d, 1 + (i >> 1)), 0.5 + i * 0.12, 3, 0.1, 'sine')); },
    jump() { tone(330, 0, 0.22, 0.05, 'sine', 520); },
    land() { noise(0.12, 0.06, 240); },
    step() { noise(0.06, 0.025, 700 + Math.random() * 300); },
    bark() { for (const w of [0, 0.2]) { tone(430, w, 0.12, 0.16, 'sawtooth', 210); noise(0.1, 0.12, 900, 500, w); } },
    meow() { tone(640, 0, 0.5, 0.07, 'triangle', 1000); tone(980, 0.22, 0.45, 0.05, 'triangle', 590); },
    chirp() { tone(1500, 0, 0.09, 0.035, 'sine', 2100); tone(1900, 0.11, 0.09, 0.03, 'sine', 1500); },
    whale() { tone(110, 0, 4.5, 0.09, 'sine', 174); tone(165, 2.2, 4, 0.06, 'sine', 98); },
    boost() { noise(1.1, 0.2, 500, 2600); tone(260, 0, 0.9, 0.07, 'sine', 780); }
  };
})();
