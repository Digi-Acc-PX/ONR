/**
 * The estate's sound, made in the browser and matched to the scene on screen.
 * A soft chord and a few bell notes, with birds, leaves, water, crickets or a
 * fire on top. There is no audio file to download or license.
 */

export type SoundScene =
  | "morning_birds"
  | "garden_breeze"
  | "water_calm"
  | "evening_dusk"
  | "night_fire"
  | "city";

interface Mood {
  label: string;
  level: number;
  /** Chords as note numbers (60 is middle C), one after another. */
  chords: number[][];
  chordSeconds: number;
  padCutoff: number;
  padLevel: number;
  /** Seconds between bell notes, from and to. Empty for none. */
  bells?: [number, number];
  birds?: [number, number];
  crickets?: number;
  water?: number;
  leaves?: number;
  fire?: number;
  traffic?: number;
}

export const MOODS: Record<SoundScene, Mood> = {
  morning_birds: {
    label: "Morning birds",
    level: 1,
    chords: [[48, 55, 64, 71, 74], [53, 60, 64, 69], [45, 57, 60, 67], [43, 55, 62, 64]],
    chordSeconds: 8,
    padCutoff: 1500,
    padLevel: 0.05,
    bells: [1.6, 3.4],
    birds: [1.2, 3.6],
    leaves: 0.012,
  },
  garden_breeze: {
    label: "Garden breeze",
    level: 1,
    chords: [[50, 57, 66, 69], [43, 59, 62, 66], [45, 57, 61, 64], [47, 57, 62, 66]],
    chordSeconds: 8,
    padCutoff: 1400,
    padLevel: 0.052,
    bells: [1.8, 3.8],
    birds: [4, 9],
    leaves: 0.03,
  },
  water_calm: {
    label: "By the pool",
    level: 1,
    chords: [[53, 60, 67, 69], [48, 55, 64, 74], [50, 57, 65, 72], [46, 58, 62, 69]],
    chordSeconds: 9,
    padCutoff: 1200,
    padLevel: 0.05,
    bells: [2.2, 4.4],
    water: 0.05,
  },
  evening_dusk: {
    label: "Evening",
    level: 1,
    chords: [[45, 55, 60, 71], [41, 57, 60, 64], [48, 55, 59, 64], [40, 55, 62, 67]],
    chordSeconds: 9,
    padCutoff: 1000,
    padLevel: 0.06,
    bells: [2.6, 5],
    crickets: 0.006,
  },
  night_fire: {
    label: "By the fire",
    level: 1,
    chords: [[38, 53, 60, 64], [45, 52, 60, 67], [41, 53, 57, 64], [43, 50, 58, 65]],
    chordSeconds: 10,
    padCutoff: 800,
    padLevel: 0.062,
    bells: [4, 8],
    crickets: 0.008,
    fire: 0.09,
  },
  city: {
    label: "City traffic",
    level: 0.9,
    chords: [],
    chordSeconds: 8,
    padCutoff: 400,
    padLevel: 0,
    traffic: 0.3,
  },
};

const hz = (note: number) => 440 * Math.pow(2, (note - 69) / 12);
const between = (from: number, to: number) => from + Math.random() * (to - from);

export interface Soundscape {
  /** Fades from whatever is playing into this scene. */
  play: (scene: SoundScene) => void;
  /** Lines up every sound due before this time. Call it often while playing. */
  tick: (until: number) => void;
  fade: (to: number, seconds: number) => void;
}

export function createSoundscape(ctx: BaseAudioContext): Soundscape {
  // Everything passes through one gentle limiter, so nothing can jump out.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.ratio.value = 6;
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(limiter);
  limiter.connect(ctx.destination);

  // A small synthetic room, so notes hang in the air instead of stopping dead.
  const room = ctx.createConvolver();
  const tail = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.6), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = tail.getChannelData(channel);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
    }
  }
  room.buffer = tail;
  const roomLevel = ctx.createGain();
  roomLevel.gain.value = 0.5;
  room.connect(roomLevel);
  roomLevel.connect(master);

  // Soft (brown-ish) noise, the raw material for leaves, water, fire and traffic.
  const noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  let drift = 0;
  for (let i = 0; i < samples.length; i++) {
    drift = (drift + 0.04 * (Math.random() * 2 - 1)) / 1.02;
    samples[i] = drift * 3.2;
  }

  let layer: ReturnType<typeof createLayer> | null = null;
  let current: SoundScene | null = null;

  function createLayer(scene: SoundScene) {
    const mood = MOODS[scene];
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, ctx.currentTime);
    out.gain.linearRampToValueAtTime(mood.level, ctx.currentTime + 2);
    out.connect(master);
    const send = ctx.createGain();
    send.gain.value = 0.6;
    send.connect(room);
    const beds: AudioScheduledSourceNode[] = [];

    const voice = (to: AudioNode, pan = 0, wet = true) => {
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      if (pan && "createStereoPanner" in ctx) {
        const panner = ctx.createStereoPanner();
        panner.pan.value = pan;
        gain.connect(panner);
        panner.connect(to);
        if (wet) panner.connect(send);
      } else {
        gain.connect(to);
        if (wet) gain.connect(send);
      }
      return gain;
    };

    const tone = (
      type: OscillatorType,
      freq: number,
      at: number,
      length: number,
      into: AudioNode,
      detune = 0
    ) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, at);
      osc.detune.value = detune;
      osc.connect(into);
      osc.start(at);
      osc.stop(at + length);
      return osc;
    };

    /** A looping bed of filtered noise that slowly swells and settles. */
    const bed = (type: BiquadFilterType, freq: number, q: number, level: number, swell: number) => {
      const source = ctx.createBufferSource();
      source.buffer = noise;
      source.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = freq;
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.value = level;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = swell;
      const depth = ctx.createGain();
      depth.gain.value = level * 0.55;
      lfo.connect(depth);
      depth.connect(gain.gain);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      source.start();
      lfo.start();
      beds.push(source, lfo);
    };

    if (mood.leaves) bed("bandpass", 2600, 0.5, mood.leaves * 1.1, 0.09);
    if (mood.water) {
      bed("bandpass", 700, 0.9, mood.water * 0.9, 0.23);
      bed("bandpass", 1600, 1.4, mood.water * 0.4, 0.41);
    }
    if (mood.fire) bed("lowpass", 260, 0.6, mood.fire * 1.2, 0.3);
    if (mood.traffic) {
      bed("lowpass", 220, 0.8, mood.traffic, 0.12);
      bed("bandpass", 900, 0.5, mood.traffic * 0.35, 0.19);
    }

    const start = ctx.currentTime + 0.05;
    const next = {
      chord: start,
      bell: start + 1.2,
      bird: start + 0.6,
      cricket: start + 0.3,
      drop: start + 0.5,
      spark: start + 0.2,
      horn: start + 0.7,
    };
    let chordIndex = 0;

    const chord = (at: number) => {
      const notes = mood.chords[chordIndex++ % mood.chords.length];
      const length = mood.chordSeconds + 3;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = mood.padCutoff;
      const gain = voice(out);
      filter.connect(gain);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.linearRampToValueAtTime(mood.padLevel, at + 3);
      gain.gain.setValueAtTime(mood.padLevel, at + mood.chordSeconds - 0.5);
      gain.gain.linearRampToValueAtTime(0.0001, at + length);
      notes.forEach((note) => {
        tone("triangle", hz(note), at, length, filter, -3);
        tone("sine", hz(note), at, length, filter, 3);
      });
    };

    const bell = (at: number) => {
      const notes = mood.chords[Math.max(0, chordIndex - 1) % mood.chords.length];
      let note = notes[1 + Math.floor(Math.random() * (notes.length - 1))] + 12;
      if (note < 72) note += 12;
      const gain = voice(out, between(-0.5, 0.5));
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.linearRampToValueAtTime(0.075, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 2.4);
      tone("sine", hz(note), at, 2.5, gain);
      const shimmer = ctx.createGain();
      shimmer.gain.value = 0.18;
      shimmer.connect(gain);
      tone("sine", hz(note) * 2.01, at, 0.9, shimmer);
    };

    /** A short phrase from one bird: a few quick slides in pitch. */
    const bird = (at: number) => {
      const base = between(2300, 4200);
      const notes = 2 + Math.floor(Math.random() * 4);
      const gain = voice(out, between(-0.85, 0.85));
      const loud = between(0.03, 0.07);
      let time = at;
      for (let i = 0; i < notes; i++) {
        const length = between(0.05, 0.13);
        const from = base * between(0.85, 1.2);
        const osc = tone("sine", from, time, length + 0.02, gain);
        osc.frequency.exponentialRampToValueAtTime(from * between(0.75, 1.4), time + length);
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(loud, time + length * 0.3);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
        time += length + between(0.03, 0.09);
      }
    };

    const cricket = (at: number) => {
      const gain = voice(out, between(-0.7, 0.7), false);
      const pitch = between(4300, 4900);
      for (let i = 0; i < 3; i++) {
        const t = at + i * 0.055;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(mood.crickets!, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      }
      tone("sine", pitch, at, 0.2, gain);
    };

    const drop = (at: number) => {
      const gain = voice(out, between(-0.6, 0.6));
      const pitch = between(600, 1300);
      const osc = tone("sine", pitch, at, 0.16, gain);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.7, at + 0.09);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.linearRampToValueAtTime(0.022, at + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.14);
    };

    const spark = (at: number) => {
      const source = ctx.createBufferSource();
      source.buffer = noise;
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = between(900, 2800);
      const gain = voice(out, between(-0.3, 0.3), false);
      source.connect(filter);
      filter.connect(gain);
      gain.gain.setValueAtTime(between(0.15, 0.7), at);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + between(0.008, 0.03));
      source.start(at, Math.random() * 3, 0.05);
    };

    const horn = (at: number) => {
      const gain = voice(out, between(-0.8, 0.8));
      const length = between(0.2, 0.55);
      const pitch = between(330, 470);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.linearRampToValueAtTime(0.02, at + 0.03);
      gain.gain.setValueAtTime(0.02, at + length);
      gain.gain.linearRampToValueAtTime(0.0001, at + length + 0.05);
      tone("square", pitch, at, length + 0.1, gain);
      tone("square", pitch * 1.26, at, length + 0.1, gain);
    };

    const every = (
      key: keyof typeof next,
      until: number,
      gap: () => number,
      sound: (at: number) => void
    ) => {
      // After a pause, carry on from now rather than replaying what was missed.
      if (next[key] < ctx.currentTime - 1) next[key] = ctx.currentTime;
      while (next[key] < until) {
        sound(next[key]);
        next[key] += gap();
      }
    };

    return {
      tick(until: number) {
        if (mood.chords.length) every("chord", until, () => mood.chordSeconds, chord);
        if (mood.bells) every("bell", until, () => between(...mood.bells!), bell);
        if (mood.birds) every("bird", until, () => between(...mood.birds!), bird);
        if (mood.crickets) every("cricket", until, () => between(0.35, 1.3), cricket);
        if (mood.water) every("drop", until, () => between(0.25, 1.6), drop);
        if (mood.fire) every("spark", until, () => between(0.04, 0.4), spark);
        if (mood.traffic) every("horn", until, () => between(1.2, 3.5), horn);
      },
      /** Fades out and switches off. */
      end() {
        const now = ctx.currentTime;
        [out.gain, send.gain].forEach((gain) => {
          gain.cancelScheduledValues(now);
          gain.setValueAtTime(gain.value, now);
          gain.linearRampToValueAtTime(0.0001, now + 2);
        });
        beds.forEach((source) => source.stop(now + 2.2));
        setTimeout(() => {
          out.disconnect();
          send.disconnect();
        }, 2600);
      },
    };
  }

  return {
    play(scene) {
      if (scene === current) return;
      layer?.end();
      current = scene;
      layer = createLayer(scene);
    },
    tick(until) {
      layer?.tick(until);
    },
    fade(to, seconds) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(to, now + seconds);
    },
  };
}
