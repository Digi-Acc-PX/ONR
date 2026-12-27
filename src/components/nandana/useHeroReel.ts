"use client";

import { useEffect, useState, type RefObject } from "react";
import { prefersStill } from "./motion";

const TICK_MS = 100;

export function useHeroReel(
  enabled: boolean,
  stage: RefObject<HTMLElement | null>,
  scenes: ReadonlyArray<{ seconds: number }>
) {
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
        return next >= scenes[s.index].seconds * 1000
          ? { index: (s.index + 1) % scenes.length, elapsed: 0 }
          : { index: s.index, elapsed: next };
      });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [running, scenes]);

  return {
    index: step.index,
    progress: Math.min(1, step.elapsed / (scenes[step.index].seconds * 1000)),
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
