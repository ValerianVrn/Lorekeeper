// Every sound of the game, made in the browser: no file to download, and it works offline.

/** One part of a sound: a note, or a breath of noise, that slides from one pitch to another and fades */
interface Part {
  wave: 'sine' | 'triangle' | 'noise';
  /** In hertz. For noise, the pitch that is let through */
  from: number;
  to?: number;
  /** Seconds after the start, and until silence */
  at?: number;
  lasts: number;
  loud: number;
}

/** A plucked string, as on a lyre */
const pluck = (pitch: number, at: number, loud = 0.35): Part[] => [
  { wave: 'triangle', from: pitch, at, lasts: 0.7, loud },
  { wave: 'sine', from: pitch * 2, at, lasts: 0.25, loud: loud * 0.35 },
];
/** A body that lands: low, short, with dust */
const thud = (at: number, loud: number): Part[] => [
  { wave: 'sine', from: 130, to: 45, at, lasts: 0.28, loud },
  { wave: 'noise', from: 900, to: 180, at, lasts: 0.16, loud: loud * 1.6 },
  // Heard by the small speakers of a phone, which play nothing so low
  { wave: 'triangle', from: 320, to: 110, at, lasts: 0.14, loud: loud * 0.5 },
];

const SOUNDS = {
  /** The player can act */
  turn: pluck(587, 0, 0.16),
  choice: pluck(392, 0, 0.18),
  swing: [{ wave: 'noise', from: 500, to: 2400, lasts: 0.2, loud: 1.2 }],
  hit: thud(0, 0.75),
  /** The same blow, stopped by a guard */
  blocked: [
    ...thud(0, 0.4),
    { wave: 'triangle', from: 740, to: 690, lasts: 0.35, loud: 0.22 },
    { wave: 'sine', from: 1873, lasts: 0.25, loud: 0.1 },
  ],
  big: [...thud(0, 1), { wave: 'sine', from: 62, to: 30, lasts: 0.7, loud: 0.7 }],
  charge: [
    { wave: 'noise', from: 120, to: 420, lasts: 1.1, loud: 1.4 },
    { wave: 'triangle', from: 110, to: 165, lasts: 1.1, loud: 0.4 },
  ],
  trick: [
    { wave: 'noise', from: 2600, to: 700, lasts: 0.3, loud: 1 },
    { wave: 'noise', from: 700, to: 2600, at: 0.25, lasts: 0.3, loud: 1 },
  ],
  guard: [
    { wave: 'triangle', from: 294, to: 440, lasts: 0.3, loud: 0.3 },
    { wave: 'sine', from: 1175, at: 0.05, lasts: 0.4, loud: 0.08 },
  ],
  ability: [
    { wave: 'noise', from: 300, to: 3000, lasts: 0.35, loud: 1 },
    ...thud(0.02, 0.8),
    ...pluck(880, 0.05, 0.22),
  ],
  heal: [...pluck(523, 0, 0.22), ...pluck(659, 0.09, 0.22), ...pluck(784, 0.18, 0.22)],
  won: [
    ...pluck(392, 0),
    ...pluck(494, 0.13),
    ...pluck(587, 0.26),
    ...pluck(784, 0.42),
    ...pluck(587, 0.42, 0.2),
  ],
  lost: [...pluck(294, 0), ...pluck(262, 0.25), ...pluck(196, 0.55)],
  reward: [...pluck(587, 0, 0.28), ...pluck(880, 0.12, 0.28)],
} satisfies Record<string, Part[]>;

export type Sound = keyof typeof SOUNDS;

const VOLUME = 0.5;
let allowed = true;
let context: AudioContext | undefined;

/** The setting « Effets sonores » */
export const allowSounds = (yes: boolean) => {
  allowed = yes;
};

/** Browsers stay silent until the player has touched the page */
export function play(name: Sound, milliseconds = 0) {
  if (!allowed || !navigator.userActivation?.hasBeenActive) return;
  try {
    context ??= new AudioContext();
    if (context.state === 'suspended') context.resume().catch(() => undefined);
    build(context, name, context.currentTime + milliseconds / 1000);
  } catch {
    // A device without sound plays in silence
  }
}

/** Puts the parts of a sound together */
function build(on: BaseAudioContext, name: Sound, start: number) {
  const volume = on.createGain();
  volume.gain.value = VOLUME;
  volume.connect(on.destination);
  for (const part of SOUNDS[name] as Part[]) {
    const { wave, from, to = from, at = 0, lasts, loud } = part;
    const begin = start + at;
    const end = begin + lasts;
    const fade = on.createGain();
    fade.gain.setValueAtTime(0, begin);
    fade.gain.linearRampToValueAtTime(loud, begin + 0.008);
    fade.gain.exponentialRampToValueAtTime(0.001, end);
    fade.connect(volume);
    const source = wave === 'noise' ? noise(on, lasts) : on.createOscillator();
    let pitch: AudioParam;
    if (source instanceof OscillatorNode) {
      if (wave !== 'noise') source.type = wave;
      pitch = source.frequency;
      source.connect(fade);
    } else {
      const filter = on.createBiquadFilter();
      filter.type = 'bandpass';
      pitch = filter.frequency;
      source.connect(filter).connect(fade);
    }
    pitch.setValueAtTime(from, begin);
    pitch.exponentialRampToValueAtTime(to, end);
    source.start(begin);
    source.stop(end);
  }
}

function noise(on: BaseAudioContext, seconds: number): AudioBufferSourceNode {
  const buffer = on.createBuffer(1, Math.ceil(seconds * on.sampleRate), on.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;
  const source = on.createBufferSource();
  source.buffer = buffer;
  return source;
}
