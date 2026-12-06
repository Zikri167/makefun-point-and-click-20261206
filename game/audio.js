// audio.js — Karang Bay heard, not sampled: every sound is synthesized with WebAudio.
//
// Waves are filtered noise breathing on a slow LFO, Sinta cries in two falling chirps, pickups
// chime, stones thud deep, the lantern hisses as it catches, and the ending rings a harbour bell.
// Audio starts on the first user gesture, as browsers require, and M silences the whole bay.

let audioContext = null;
let masterGain = null;
let wavesStarted = false;
let muted = false;

/** Create the context on the first gesture and start the waves. Safe to call repeatedly. */
export function ensureAudio() {
  if (audioContext) {
    if (audioContext.state === 'suspended') audioContext.resume();
    return;
  }
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return;
  audioContext = new Ctor();
  masterGain = audioContext.createGain();
  masterGain.gain.value = muted ? 0 : 0.9;
  masterGain.connect(audioContext.destination);
  startWaves();
}

export function isMuted() {
  return muted;
}

/** Mute or unmute the whole bay; returns the new muted state. */
export function toggleMute() {
  muted = !muted;
  if (masterGain) masterGain.gain.value = muted ? 0 : 0.9;
  return muted;
}

/** The harbour's breathing: looped noise through a low-pass filter on a slow swell. */
function startWaves() {
  if (!audioContext || wavesStarted) return;
  wavesStarted = true;
  const length = audioContext.sampleRate * 3;
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.96 + white * 0.04;
    data[i] = last * 3.2;
  }
  const source = audioContext.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = audioContext.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const swell = audioContext.createGain();
  swell.gain.value = 0.16;
  const lfo = audioContext.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = audioContext.createGain();
  lfoGain.gain.value = 0.09;
  lfo.connect(lfoGain);
  lfoGain.connect(swell.gain);
  source.connect(filter);
  filter.connect(swell);
  swell.connect(masterGain);
  source.start();
  lfo.start();
}

function tone(freqFrom, freqTo, seconds, type, peak, delay = 0) {
  if (!audioContext || muted) return;
  const start = audioContext.currentTime + delay;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqFrom, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(freqTo, 1), start + seconds);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(peak, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(start);
  osc.stop(start + seconds + 0.05);
}

/** Sinta's cry: two falling chirps, smug as a gull with a key. */
export function playGull() {
  tone(1500, 900, 0.16, 'sawtooth', 0.05);
  tone(1350, 820, 0.2, 'sawtooth', 0.045, 0.17);
}

/** The bright two-note chime of a thing picked up. */
export function playChime() {
  tone(880, 880, 0.14, 'sine', 0.12);
  tone(1318, 1318, 0.22, 'sine', 0.1, 0.09);
}

/** A tide stone settling: low, deep, satisfied. */
export function playStone() {
  tone(120, 55, 0.4, 'sine', 0.22);
  tone(240, 110, 0.25, 'triangle', 0.08);
}

/** The lantern catching: a breath of hiss under a small warm tone. */
export function playHiss() {
  if (!audioContext || muted) return;
  const length = audioContext.sampleRate * 0.5;
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const source = audioContext.createBufferSource();
  source.buffer = buffer;
  const filter = audioContext.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 2400;
  const gain = audioContext.createGain();
  gain.gain.value = 0.14;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  source.start();
  tone(392, 392, 0.5, 'sine', 0.05, 0.1);
}

/** The harbour bell at dawn: three slow strokes as the light blooms. */
export function playBell() {
  for (let i = 0; i < 3; i++) {
    tone(523, 520, 1.4, 'sine', 0.14, i * 0.55);
    tone(1046, 1040, 0.9, 'sine', 0.05, i * 0.55);
  }
}

/** Play a named sound from a puzzle result. */
export function playSound(name) {
  if (!name) return;
  ensureAudio();
  if (name === 'gull') playGull();
  else if (name === 'chime') playChime();
  else if (name === 'stone') playStone();
  else if (name === 'hiss') playHiss();
  else if (name === 'bell') playBell();
}
