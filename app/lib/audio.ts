type AudioContextConstructor = typeof AudioContext;

let audioContext: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;

  const Constructor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: AudioContextConstructor })
      .webkitAudioContext;

  if (!Constructor) return null;

  if (!audioContext) audioContext = new Constructor();
  if (audioContext.state === "suspended") void audioContext.resume();

  return audioContext;
}

interface NoteOptions {
  type?: OscillatorType;
  volume?: number;
  attack?: number;
  release?: number;
}

function playNote(
  context: AudioContext,
  frequency: number,
  start: number,
  { type = "sine", volume = 0.09, attack = 0.015, release = 0.42 }: NoteOptions,
) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + release);

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start(start);
  oscillator.stop(start + release + 0.02);
}

/** Nota cálida y aleatoria al plantar una flor. */
export function playBloom() {
  const context = getContext();
  if (!context) return;

  const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77];
  const frequency = notes[Math.floor(Math.random() * notes.length)];

  playNote(context, frequency, context.currentTime, {
    type: "sine",
    volume: 0.08,
    release: 0.55,
  });
}

/** Arpegio ascendente para acciones mágicas. */
export function playChime() {
  const context = getContext();
  if (!context) return;

  const notes = [659.25, 830.61, 987.77, 1318.51, 1661.22, 1975.53];
  const start = context.currentTime;

  notes.forEach((frequency, index) => {
    playNote(context, frequency, start + index * 0.075, {
      type: "sine",
      volume: 0.075,
      release: 0.4,
    });
  });
}

/** Pequeño destello para confirmaciones. */
export function playSparkle() {
  const context = getContext();
  if (!context) return;

  const start = context.currentTime;
  playNote(context, 1046.5, start, { volume: 0.06, release: 0.3 });
  playNote(context, 1567.98, start + 0.07, { volume: 0.05, release: 0.35 });
}

/** Barrido suave hacia abajo al limpiar el jardín. */
export function playSweep() {
  const context = getContext();
  if (!context) return;

  const start = context.currentTime;
  [880.0, 659.25, 523.25].forEach((frequency, index) => {
    playNote(context, frequency, start + index * 0.06, {
      volume: 0.05,
      release: 0.28,
    });
  });
}
