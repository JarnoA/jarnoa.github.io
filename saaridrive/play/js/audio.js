'use strict';
// All sound is synthesised with Web Audio, so the game ships no audio files.
const Sfx = (function () {
  let ctx = null, master, eng1, eng2, engGain, engFilter, scrGain, windGain, noise;
  let on = true;

  function start() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try { ctx = new AC(); } catch (e) { ctx = null; return; }
    master = ctx.createGain();
    master.gain.value = on ? 0.9 : 0;
    master.connect(ctx.destination);

    engFilter = ctx.createBiquadFilter();
    engFilter.type = 'lowpass';
    engFilter.frequency.value = 500;
    engGain = ctx.createGain();
    engGain.gain.value = 0;
    engFilter.connect(engGain);
    engGain.connect(master);
    eng1 = ctx.createOscillator(); eng1.type = 'sawtooth';
    eng2 = ctx.createOscillator(); eng2.type = 'square';
    const g2 = ctx.createGain(); g2.gain.value = 0.5;
    eng1.connect(engFilter); eng2.connect(g2); g2.connect(engFilter);
    eng1.start(); eng2.start();

    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    const n1 = ctx.createBufferSource(); n1.buffer = noise; n1.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 2.5;
    scrGain = ctx.createGain(); scrGain.gain.value = 0;
    n1.connect(bp); bp.connect(scrGain); scrGain.connect(master); n1.start();

    const n2 = ctx.createBufferSource(); n2.buffer = noise; n2.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420;
    windGain = ctx.createGain(); windGain.gain.value = 0;
    n2.connect(lp); lp.connect(windGain); windGain.connect(master); n2.start();
  }

  // speedNorm is 0..1.3 of the car's top speed; fakes five gears.
  function engine(speedNorm, throttle, nitro) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const s = clamp(speedNorm, 0, 1.3);
    const gear = Math.min(4, Math.floor(s * 5));
    const rev = s * 5 - gear;
    const f = 58 + gear * 9 + rev * 92 + (throttle ? 9 : 0) + (nitro ? 22 : 0);
    eng1.frequency.setTargetAtTime(f, t, 0.05);
    eng2.frequency.setTargetAtTime(f * 0.5, t, 0.05);
    engFilter.frequency.setTargetAtTime(320 + rev * 850 + (throttle ? 520 : 0), t, 0.06);
    engGain.gain.setTargetAtTime(0.04 + (throttle ? 0.05 : 0) + 0.02 * s, t, 0.08);
  }

  function screech(v) { if (ctx) scrGain.gain.setTargetAtTime(clamp(v, 0, 1) * 0.15, ctx.currentTime, 0.05); }
  function wind(v) { if (ctx) windGain.gain.setTargetAtTime(clamp(v, 0, 1.4) * 0.16, ctx.currentTime, 0.1); }

  function tone(f, dur, type, vol, slideTo) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.03);
  }

  function thump(v) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const n = ctx.createBufferSource(); n.buffer = noise;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
    const g = ctx.createGain();
    g.gain.setValueAtTime(clamp(v, 0.1, 1) * 0.7, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    n.connect(lp); lp.connect(g); g.connect(master);
    n.start(t); n.stop(t + 0.32);
  }

  return {
    start, engine, screech, wind, thump,
    coin() { tone(990, 0.09, 'square', 0.07); setTimeout(() => tone(1480, 0.18, 'square', 0.07), 70); },
    beep(go) { tone(go ? 880 : 440, go ? 0.55 : 0.16, 'square', 0.09); },
    checkpoint() { tone(660, 0.12, 'triangle', 0.16); setTimeout(() => tone(990, 0.22, 'triangle', 0.16), 90); },
    cash() { tone(520, 0.1, 'triangle', 0.14); setTimeout(() => tone(780, 0.1, 'triangle', 0.14), 80); setTimeout(() => tone(1040, 0.25, 'triangle', 0.14), 160); },
    whoosh() { tone(180, 0.5, 'sawtooth', 0.07, 720); },
    setOn(v) { on = v; if (master) master.gain.value = v ? 0.9 : 0; },
    pause() { if (ctx && ctx.state === 'running') ctx.suspend(); },
    resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); },
  };
})();
