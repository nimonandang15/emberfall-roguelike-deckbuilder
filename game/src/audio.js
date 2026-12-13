// Tiny WebAudio synth: no audio files, every sound is a few oscillators.
let ctx = null;
let enabled = true;
function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
export function setSoundEnabled(on) {
  enabled = on;
  return enabled;
}
export function soundEnabled() {
  return enabled;
}
function tone(freq, dur, type, gain, slideTo, delay) {
  if (!enabled) return;
  const ac = ensureContext();
  if (!ac) return;
  const start = ac.currentTime + (delay || 0);
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain || 0.08, start + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}
export const sfx = {
  card() {
    tone(520, 0.12, "triangle", 0.06, 780);
  },
  hit() {
    tone(180, 0.16, "sawtooth", 0.09, 70);
    tone(90, 0.2, "square", 0.05, 50);
  },
  block() {
    tone(320, 0.14, "triangle", 0.07, 240);
  },
  hurt() {
    tone(240, 0.22, "sawtooth", 0.08, 110);
  },
  poison() {
    tone(660, 0.2, "sine", 0.05, 330);
    tone(495, 0.24, "sine", 0.04, 247, 0.08);
  },
  coin() {
    tone(1320, 0.1, "square", 0.035);
    tone(1760, 0.16, "square", 0.035, null, 0.07);
  },
  heal() {
    tone(523, 0.22, "sine", 0.06);
    tone(659, 0.24, "sine", 0.06, null, 0.1);
    tone(784, 0.3, "sine", 0.06, null, 0.2);
  },
  relic() {
    tone(784, 0.2, "triangle", 0.07);
    tone(988, 0.22, "triangle", 0.07, null, 0.1);
    tone(1175, 0.34, "triangle", 0.07, null, 0.2);
  },
  turn() {
    tone(392, 0.14, "triangle", 0.06, 523);
  },
  victory() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.34, "triangle", 0.08, null, i * 0.13));
  },
  defeat() {
    [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, "triangle", 0.08, null, i * 0.16));
  },
  click() {
    tone(700, 0.07, "triangle", 0.04, 900);
  },
};
