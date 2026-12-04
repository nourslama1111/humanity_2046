/** All sound is synthesised, so the game needs no audio files. */
export type SoundName = 'open' | 'close' | 'focus' | 'discover' | 'unlock' | 'complete';

type Note = [frequency: number, start: number, duration: number, level: number, wave?: OscillatorType];

const sounds: Record<SoundName, Note[]> = {
  open: [[440, 0, 0.09, 0.1], [660, 0.05, 0.12, 0.08]],
  close: [[520, 0, 0.08, 0.08], [350, 0.05, 0.1, 0.07]],
  focus: [[880, 0, 0.05, 0.035]],
  discover: [[523, 0, 0.35, 0.12, 'triangle'], [659, 0.12, 0.35, 0.11, 'triangle'], [988, 0.26, 0.7, 0.1, 'triangle']],
  unlock: [[70, 0, 1.8, 0.22, 'sawtooth'], [105, 0.2, 1.6, 0.12], [392, 1.2, 1.2, 0.07, 'triangle']],
  complete: [[392, 0, 0.5, 0.11, 'triangle'], [523, 0.25, 0.5, 0.11, 'triangle'], [659, 0.5, 0.5, 0.11, 'triangle'], [784, 0.75, 1.6, 0.12, 'triangle']],
};

let context: AudioContext | null = null;
let master: GainNode | null = null;
let ambientGain: GainNode | null = null;
let enabled = true;

/** Browsers only allow audio after a click or key press, so this is called from one. */
export function unlockAudio() {
  if (!context) {
    if (typeof AudioContext === 'undefined') return;
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = enabled ? 1 : 0;
    master.connect(context.destination);
    startAmbience(context, master);
  }
  if (context.state === 'suspended') void context.resume();
}

/** A soft hall tone: two slightly detuned low notes that slowly breathe. */
function startAmbience(audio: AudioContext, output: AudioNode) {
  ambientGain = audio.createGain();
  ambientGain.gain.value = 0.05;
  const filter = audio.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  ambientGain.connect(filter).connect(output);

  for (const frequency of [55, 82.6, 110.4]) {
    const oscillator = audio.createOscillator();
    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;
    oscillator.connect(ambientGain);
    oscillator.start();
  }
  const breath = audio.createOscillator();
  const depth = audio.createGain();
  breath.frequency.value = 0.08;
  depth.gain.value = 0.018;
  breath.connect(depth).connect(ambientGain.gain);
  breath.start();
}

export function setSoundEnabled(value: boolean) {
  enabled = value;
  if (master && context) master.gain.setTargetAtTime(value ? 1 : 0, context.currentTime, 0.05);
}

/** The sealed room hums lower and louder than the rest of the museum. */
export function setSecretAmbience(secret: boolean) {
  if (ambientGain && context) ambientGain.gain.setTargetAtTime(secret ? 0.11 : 0.05, context.currentTime, 0.8);
}

export function playSound(name: SoundName) {
  if (!enabled || !context || !master || context.state !== 'running') return;
  const now = context.currentTime;
  for (const [frequency, start, duration, level, wave = 'sine'] of sounds[name]) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = wave;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, now + start);
    gain.gain.linearRampToValueAtTime(level, now + start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
    oscillator.connect(gain).connect(master);
    oscillator.start(now + start);
    oscillator.stop(now + start + duration + 0.05);
  }
}
