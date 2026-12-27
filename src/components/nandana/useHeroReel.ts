"use client";

import { useEffect, useState, type RefObject } from "react";
import { prefersStill } from "./motion";
import type { SoundScene } from "./NandanaAmbientAudio";

/** The opening presentation, one picture after another. Edit the words here. */
export const REEL: Array<{ k: string; label: string; line: string; focus: string; sound: SoundScene; ms: number }> = [
  { k: "arrive", label: "Arrive", line: "Friday evening, through the gate", focus: "68%", sound: "evening_dusk", ms: 6000 },
  { k: "mist", label: "Morning", line: "Saturday, mist on the avenue", focus: "50%", sound: "morning_birds", ms: 6000 },
  { k: "barefoot", label: "Outside", line: "Bare feet on real grass", focus: "55%", sound: "morning_birds", ms: 6000 },
  { k: "lawn", label: "Clubhouse", line: "The planned pool and lawn", focus: "35%", sound: "water_calm", ms: 6000 },
  { k: "swing", label: "Rest", line: "An afternoon with nothing in it", focus: "32%", sound: "garden_breeze", ms: 6000 },
  { k: "terrace", label: "Evening", line: "Sunset from the upper terrace", focus: "62%", sound: "evening_dusk", ms: 6000 },
];

const TICK_MS = 100;

export function useHeroReel(enabled: boolean, stage: RefObject<HTMLElement | null>) {
  const [step, setStep] = useState({ index: 0, elapsed: 0 });
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(true);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const calm = prefersStill();
    setStill(calm);
    setPaused(calm);
  }, []);

  // No need to move on while nobody is looking.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [stage]);

  const running = enabled && !paused && onScreen;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setStep((s) => {
        const next = s.elapsed + TICK_MS;
        return next >= REEL[s.index].ms
          ? { index: (s.index + 1) % REEL.length, elapsed: 0 }
          : { index: s.index, elapsed: next };
      });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [running]);

  return {
    index: step.index,
    progress: Math.min(1, step.elapsed / REEL[step.index].ms),
    paused,
    still,
    onScreen,
    running,
    goTo: (index: number) => setStep({ index, elapsed: 0 }),
    toggle: () => {
      setStill(false);
      setPaused((p) => !p);
    },
  };
}
