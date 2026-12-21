// Tiny synthesized soundscape: rain, a far bell, and the clicks of locks.
// No audio files — everything is oscillators and filtered noise.
let ctx = null, master = null, rainGain = null;

export function wakeAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    startRain();
  } catch { ctx = null; }
}

function startRain() {
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.04 * w) / 1.04; d[i] = last * 3.2; }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 900;
  rainGain = ctx.createGain(); rainGain.gain.value = 0.05;
  src.connect(filt).connect(rainGain).connect(master); src.start();
}

function tone(freq, dur, type = 'sine', vol = 0.18, slideTo = null, delay = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05);
}

export const sfx = {
  click:  () => tone(1400, 0.06, 'square', 0.05),
  pickup: () => { tone(660, 0.12, 'triangle', 0.16); tone(990, 0.18, 'triangle', 0.14, null, 0.07); },
  dial:   () => tone(2200, 0.04, 'square', 0.06),
  keypad: () => tone(1180, 0.07, 'sine', 0.12),
  deny:   () => { tone(180, 0.22, 'sawtooth', 0.10); tone(150, 0.3, 'sawtooth', 0.10, null, 0.12); },
  unlock: () => { tone(520, 0.1, 'square', 0.08); tone(780, 0.16, 'triangle', 0.16, null, 0.09); tone(1170, 0.3, 'triangle', 0.14, null, 0.2); },
  creak:  () => tone(90, 0.7, 'sawtooth', 0.06, 55),
  bell:   () => { tone(392, 2.4, 'sine', 0.22); tone(587, 1.8, 'sine', 0.10); tone(784, 1.2, 'sine', 0.06); },
  win:    () => { sfx.bell(); [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.9, 'triangle', 0.16, null, 0.25 + i * 0.22)); },
};
