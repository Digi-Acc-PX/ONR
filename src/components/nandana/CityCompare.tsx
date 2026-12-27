"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { Photo } from "./Photo";
import { useNandanaContent } from "./content";
import { nandanaTrack } from "@/lib/nandana/telemetry";

/** Drag the line: the city on one side, the same time of day at Nandana on the other. */
export function CityCompare() {
  const { question } = useNandanaContent();
  const times = question.times;
  // Opens on the last one, the evening.
  const [chosen, setChosen] = useState(times.length - 1);
  const pair = times[chosen] ?? times[0];
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const sweep = useRef(0);

  const stopSweep = () => cancelAnimationFrame(sweep.current);

  // The first time it is seen, the line sweeps once to show that it moves.
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const began = performance.now();
        const frame = (now: number) => {
          const t = Math.min(1, (now - began) / 2600);
          setPos(50 + 32 * Math.sin(t * Math.PI * 2));
          if (t < 1) sweep.current = requestAnimationFrame(frame);
        };
        sweep.current = requestAnimationFrame(frame);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      stopSweep();
    };
  }, []);

  const moveTo = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <div>
      <div role="group" aria-label="Time of day" className="mb-3 flex gap-2">
        {times.map((p, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={chosen === i}
            onClick={() => {
              stopSweep();
              setChosen(i);
              setPos(50);
              nandanaTrack("InteractiveIntent", { action: "city_compare", pair: p.label.toLowerCase() });
            }}
            className={`min-h-[40px] rounded-full border px-4 text-[13px] font-semibold transition-colors ${
              chosen === i ? "border-white bg-white text-[#14231B]" : "border-white/35 text-white"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div
        ref={box}
        className="relative aspect-square w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl sm:aspect-[16/10] short:aspect-auto short:h-[calc(62svh/var(--screen-scale))]"
        onPointerDown={(e) => {
          stopSweep();
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          moveTo(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <Photo k={pair.herePhoto} alt={pair.hereDescription} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Photo k={pair.cityPhoto} alt={pair.cityDescription} className="brightness-75 grayscale" />
        </div>
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
          {question.cityLabel}
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
          {question.hereLabel}
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#12432E] shadow-lg">
            <ChevronsLeftRight className="h-5 w-5" />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => {
            stopSweep();
            setPos(Number(e.target.value));
          }}
          aria-label="Reveal more of the city or more of Nandana"
          className="peer sr-only"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:ring-4 peer-focus-visible:ring-white" />
      </div>
    </div>
  );
}
