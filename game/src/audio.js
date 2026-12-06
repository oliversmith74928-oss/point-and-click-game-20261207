// audio.js — small procedural sounds from WebAudio: no sound files, nothing fetched.
let ctx = null;

export function ensureAudio() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      ctx = null;
    }
  }
  if (ctx && ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gainValue, when = 0) {
  const ac = ensureAudio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, ac.currentTime + when);
  gain.gain.exponentialRampToValueAtTime(gainValue, ac.currentTime + when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + dur + 0.05);
}

export function playClick() {
  tone(660, 0.08, 'sine', 0.08);
}

export function playPickup() {
  tone(523, 0.12, 'triangle', 0.12);
  tone(784, 0.16, 'triangle', 0.1, 0.09);
}

export function playUnlock() {
  tone(392, 0.1, 'square', 0.06);
  tone(523, 0.1, 'square', 0.06, 0.1);
  tone(659, 0.18, 'square', 0.06, 0.2);
}

export function playWin() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((n, i) => tone(n, 0.35, 'triangle', 0.12, i * 0.16));
}
