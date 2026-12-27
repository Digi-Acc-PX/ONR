"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type SoundScene =
  | "morning_birds"
  | "garden_breeze"
  | "water_calm"
  | "evening_dusk"
  | "city"
  | "dawn"
  | "breeze"
  | "water";

type CanonicalScene =
  | "morning_birds"
  | "garden_breeze"
  | "water_calm"
  | "evening_dusk"
  | "city";

const SCENE_ALIASES: Record<SoundScene, CanonicalScene> = {
  morning_birds: "morning_birds",
  garden_breeze: "garden_breeze",
  water_calm: "water_calm",
  evening_dusk: "evening_dusk",
  city: "city",
  dawn: "morning_birds",
  breeze: "garden_breeze",
  water: "water_calm",
};

const SCENE_PRESETS: Record<
  CanonicalScene,
  { freq: number; q: number; vol: number; label: string }
> = {
  morning_birds: { freq: 340, q: 0.7, vol: 0.18, label: "Morning Birds" },
  garden_breeze: { freq: 480, q: 0.55, vol: 0.28, label: "Tree Breeze" },
  water_calm: { freq: 920, q: 1.1, vol: 0.2, label: "Bio-Pool Calm" },
  evening_dusk: { freq: 240, q: 0.9, vol: 0.15, label: "Evening Dusk" },
  city: { freq: 130, q: 0.4, vol: 0.55, label: "City Traffic" },
};

interface AudioContextValue {
  isPlaying: boolean;
  scene: CanonicalScene;
  sceneLabel: string;
  toggle: () => void;
  playScene: (next: SoundScene) => void;
  syncIfPlaying: (next: SoundScene) => void;
  /** Start or switch to a scene, whether or not sound is already on. */
  start: (next?: SoundScene) => void;
  stop: () => void;
}

const AmbientAudioContext = createContext<AudioContextValue | null>(null);

export function NandanaAmbientAudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [scene, setScene] = useState<CanonicalScene>("morning_birds");

  const ctxRef = useRef<AudioContext | null>(null);
  const windGainRef = useRef<GainNode | null>(null);
  const windFilterRef = useRef<BiquadFilterNode | null>(null);
  const accentTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playingRef = useRef(false);
  const sceneRef = useRef<CanonicalScene>("morning_birds");

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return false;
    if (!ctxRef.current) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return false;

      const ctx = new AC();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < data.length; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.95 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2) * 0.16;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 340;
      filter.Q.value = 0.7;

      const gain = ctx.createGain();
      gain.gain.value = 0.0001;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();

      ctxRef.current = ctx;
      windFilterRef.current = filter;
      windGainRef.current = gain;
    }

    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }
    return true;
  }, []);

  const chirp = useCallback((f1: number, f2: number, dur: number, vol: number) => {
    const ctx = ctxRef.current;
    if (!ctx || !playingRef.current) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f1, now);
    osc.frequency.exponentialRampToValueAtTime(f2, now + dur * 0.6);
    osc.frequency.exponentialRampToValueAtTime(f1 * 0.92, now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + dur * 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }, []);

  const scheduleAccent = useCallback(() => {
    if (accentTimerRef.current) {
      clearTimeout(accentTimerRef.current);
      accentTimerRef.current = null;
    }
    if (!playingRef.current) return;

    const activeScene = sceneRef.current;
    if (activeScene === "morning_birds") {
      const base = 2100 + Math.random() * 1400;
      chirp(base, base * 1.28, 0.14, 0.032);
      setTimeout(() => chirp(base * 1.12, base * 0.88, 0.18, 0.026), 190);
    } else if (activeScene === "water_calm") {
      const d = 520 + Math.random() * 480;
      chirp(d, d * 1.45, 0.09, 0.018);
    } else if (activeScene === "city") {
      // Two flat tones together, like a horn somewhere down the road.
      chirp(392, 396, 0.28, 0.022);
      chirp(494, 498, 0.28, 0.016);
    } else if (activeScene === "evening_dusk") {
      chirp(3900, 4050, 0.06, 0.012);
      setTimeout(() => chirp(3900, 4050, 0.06, 0.012), 110);
    }

    accentTimerRef.current = setTimeout(scheduleAccent, 1400 + Math.random() * 2400);
  }, [chirp]);

  const applyScene = useCallback(
    (next: CanonicalScene) => {
      sceneRef.current = next;
      setScene(next);
      const ctx = ctxRef.current;
      const filter = windFilterRef.current;
      const gain = windGainRef.current;
      if (!ctx || !filter || !gain || !playingRef.current) return;
      const preset = SCENE_PRESETS[next];
      const now = ctx.currentTime;
      filter.frequency.setTargetAtTime(preset.freq, now, 0.4);
      filter.Q.setTargetAtTime(preset.q, now, 0.4);
      gain.gain.setTargetAtTime(preset.vol, now, 0.4);
      scheduleAccent();
    },
    [scheduleAccent]
  );

  const start = useCallback(
    (next?: SoundScene) => {
      if (!ensureAudio()) return;
      playingRef.current = true;
      setIsPlaying(true);
      const canonical = next ? SCENE_ALIASES[next] : sceneRef.current;
      applyScene(canonical);
    },
    [applyScene, ensureAudio]
  );

  const stop = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    if (accentTimerRef.current) {
      clearTimeout(accentTimerRef.current);
      accentTimerRef.current = null;
    }
    if (windGainRef.current && ctxRef.current) {
      windGainRef.current.gain.setTargetAtTime(0.0001, ctxRef.current.currentTime, 0.2);
    }
  }, []);

  const toggle = useCallback(() => {
    if (playingRef.current) {
      stop();
    } else {
      start("morning_birds");
    }
  }, [start, stop]);

  const playScene = useCallback(
    (next: SoundScene) => {
      const canonical = SCENE_ALIASES[next];
      if (playingRef.current && sceneRef.current === canonical) {
        stop();
      } else {
        start(canonical);
      }
    },
    [start, stop]
  );

  const syncIfPlaying = useCallback(
    (next: SoundScene) => {
      const canonical = SCENE_ALIASES[next];
      if (playingRef.current && canonical !== sceneRef.current) {
        applyScene(canonical);
      }
    },
    [applyScene]
  );

  useEffect(() => {
    return () => {
      if (accentTimerRef.current) clearTimeout(accentTimerRef.current);
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return (
    <AmbientAudioContext.Provider
      value={{
        isPlaying,
        scene,
        sceneLabel: isPlaying ? SCENE_PRESETS[scene].label : "Nature Sound",
        toggle,
        playScene,
        syncIfPlaying,
        start,
        stop,
      }}
    >
      {children}
    </AmbientAudioContext.Provider>
  );
}

export function useNandanaAudio() {
  const ctx = useContext(AmbientAudioContext);
  if (!ctx) {
    throw new Error("useNandanaAudio must be used inside NandanaAmbientAudioProvider");
  }
  return ctx;
}

export function MorningAudioButton() {
  const { isPlaying, sceneLabel, toggle } = useNandanaAudio();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isPlaying}
      className={`inline-flex min-h-[38px] items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
        isPlaying
          ? "border-[#12432E] bg-[#12432E] text-white"
          : "border-[#12432E]/25 bg-white text-[#101C16] hover:border-[#12432E]"
      }`}
    >
      <span className="inline-flex h-3 items-end gap-0.5" aria-hidden="true">
        <span
          className={`w-[2.5px] rounded-sm bg-current ${
            isPlaying ? "h-3 animate-pulse" : "h-1"
          }`}
        />
        <span
          className={`w-[2.5px] rounded-sm bg-current ${
            isPlaying ? "h-2 animate-pulse" : "h-1"
          }`}
        />
        <span
          className={`w-[2.5px] rounded-sm bg-current ${
            isPlaying ? "h-3 animate-pulse" : "h-1"
          }`}
        />
      </span>
      <span>{sceneLabel}</span>
    </button>
  );
}
