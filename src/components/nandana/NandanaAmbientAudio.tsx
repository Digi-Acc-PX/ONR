"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createSoundscape, type Soundscape, type SoundScene } from "./soundscape";

export type { SoundScene };

interface AudioContextValue {
  isPlaying: boolean;
  /** Start the sound. Must be called from a tap. */
  start: (scene?: SoundScene) => void;
  stop: () => void;
  /** Tell the sound what is on screen. It changes to match if it is playing. */
  follow: (scene: SoundScene) => void;
}

const AmbientAudioContext = createContext<AudioContextValue | null>(null);

const TICK_MS = 500;
const AHEAD_SECONDS = 1.6;

export function NandanaAmbientAudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audio = useRef<{ ctx: AudioContext; sound: Soundscape } | null>(null);
  const scene = useRef<SoundScene>("morning_birds");
  const playing = useRef(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const sleep = useRef<ReturnType<typeof setTimeout> | null>(null);

  const tick = useCallback(() => {
    const a = audio.current;
    if (a && playing.current) a.sound.tick(a.ctx.currentTime + AHEAD_SECONDS);
  }, []);

  const start = useCallback(
    (next?: SoundScene) => {
      if (!audio.current) {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        // iPhones otherwise silence this when the side switch is on silent.
        const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
        if (session) session.type = "playback";
        const ctx = new AC();
        audio.current = { ctx, sound: createSoundscape(ctx) };
      }
      if (next) scene.current = next;
      if (sleep.current) clearTimeout(sleep.current);
      const { ctx, sound } = audio.current;
      void ctx.resume();
      playing.current = true;
      setIsPlaying(true);
      sound.play(scene.current);
      sound.fade(0.9, 0.8);
      tick();
      if (!timer.current) timer.current = setInterval(tick, TICK_MS);
    },
    [tick]
  );

  const stop = useCallback(() => {
    if (!playing.current) return;
    playing.current = false;
    setIsPlaying(false);
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    const a = audio.current;
    if (!a) return;
    a.sound.fade(0, 0.4);
    sleep.current = setTimeout(() => void a.ctx.suspend(), 600);
  }, []);

  const follow = useCallback(
    (next: SoundScene) => {
      scene.current = next;
      if (!playing.current) return;
      audio.current?.sound.play(next);
      tick();
    },
    [tick]
  );

  // Quiet while the visitor is in another tab.
  useEffect(() => {
    const onVisibility = () => {
      const a = audio.current;
      if (!a || !playing.current) return;
      if (document.hidden) void a.ctx.suspend();
      else void a.ctx.resume();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      if (timer.current) clearInterval(timer.current);
      if (sleep.current) clearTimeout(sleep.current);
      void audio.current?.ctx.close();
    };
  }, []);

  const value = useMemo(() => ({ isPlaying, start, stop, follow }), [isPlaying, start, stop, follow]);

  return <AmbientAudioContext.Provider value={value}>{children}</AmbientAudioContext.Provider>;
}

export function useNandanaAudio() {
  const ctx = useContext(AmbientAudioContext);
  if (!ctx) {
    throw new Error("useNandanaAudio must be used inside NandanaAmbientAudioProvider");
  }
  return ctx;
}
