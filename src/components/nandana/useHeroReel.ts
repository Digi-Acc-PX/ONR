"use client";

import { useEffect, useState, type RefObject } from "react";
import { prefersStill, type ClipName } from "./Film";

/** The opening film, one scene after another. Edit the words here. */
export const REEL: Array<{ clip: ClipName; label: string; line: string; ms: number }> = [
  { clip: "clouds", label: "From above", line: "Sixty acres, seen through the morning cloud", ms: 8000 },
  { clip: "arrive", label: "Arrive", line: "Friday evening, through the gate", ms: 4500 },
  { clip: "morning", label: "Morning", line: "Saturday, mist on the avenue", ms: 6000 },
  { clip: "garden", label: "Outside", line: "Bare feet on real grass", ms: 6000 },
  { clip: "pool", label: "Clubhouse", line: "The planned pool and lawn", ms: 5000 },
  { clip: "swing", label: "Rest", line: "An afternoon with nothing in it", ms: 6500 },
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

  // No need to play films nobody can see.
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
    running,
    goTo: (index: number) => setStep({ index, elapsed: 0 }),
    toggle: () => {
      setStill(false);
      setPaused((p) => !p);
    },
  };
}
