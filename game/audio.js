// audio.js — the end of the world heard, not sampled: every sound is synthesized.
//
// A soft wind of filtered noise breathes under the cliff scenes, pickups blip, dialogue
// advances tick, puzzles chime, and the burner whooshes when she wakes. No audio files, no
// network — one AudioContext, created on the first user gesture, mutable with M.

let audioCtx = null;
let masterGain = null;
let muted = false;
let windStarted = false;

export function ensureAudio() {
  if (audioCtx) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  audioCtx = new Ctor();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = muted ? 0 : 0.5;
  masterGain.connect(audioCtx.destination);
  startWind();
  return audioCtx;
}

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  if (masterGain) masterGain.gain.value = muted ? 0 : 0.5;
  return muted;
}

function startWind() {
  if (!audioCtx || windStarted) return;
  windStarted = true;
  const len = audioCtx.sampleRate * 2;
  const buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
  const src = audioCtx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const gain = audioCtx.createGain();
  gain.gain.value = 0.028;
  const lfo = audioCtx.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.value = 0.016;
  lfo.connect(lfoGain);
  lfoGain.connect(gain.gain);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  src.start();
  lfo.start();
}

function tone(freq, dur, type = 'sine', vol = 0.16, slideTo = null, delay = 0) {
  if (!audioCtx || muted) return;
  const t0 = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, vol, freqFrom, freqTo) {
  if (!audioCtx || muted) return;
  const len = Math.floor(audioCtx.sampleRate * dur);
  const buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = audioCtx.createBufferSource();
  src.buffer = buffer;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 0.8;
  const t0 = audioCtx.currentTime;
  filter.frequency.setValueAtTime(freqFrom, t0);
  filter.frequency.exponentialRampToValueAtTime(freqTo, t0 + dur);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  src.start();
}

export function playSound(name) {
  if (!audioCtx || muted) return;
  switch (name) {
    case 'pickup':
      tone(660, 0.12, 'triangle', 0.14, 880);
      break;
    case 'talk':
      tone(440, 0.07, 'sine', 0.07, 470);
      break;
    case 'advance':
      tone(520, 0.05, 'sine', 0.06, 560);
      break;
    case 'soft':
      tone(300, 0.16, 'sine', 0.1, 240);
      break;
    case 'chime':
      tone(784, 0.3, 'sine', 0.14);
      tone(988, 0.34, 'sine', 0.12, null, 0.09);
      tone(1175, 0.42, 'sine', 0.1, null, 0.18);
      break;
    case 'whoosh':
      noiseBurst(1.1, 0.3, 300, 1400);
      tone(98, 0.9, 'sawtooth', 0.05, 130);
      break;
    case 'step':
      noiseBurst(0.05, 0.03, 500, 300);
      break;
    default:
      break;
  }
}
