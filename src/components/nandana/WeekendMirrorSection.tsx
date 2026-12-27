"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useNandanaAudio } from "./NandanaAmbientAudio";
import { sectionPad, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

const MIRROR_OPTIONS = [
  {
    id: "rare",
    prompt: "Once a quarter — resorts take too much planning.",
    reply:
      "Resorts take planning, bookings, and 2-hour drives—so they happen twice a year. Your own 1,000 sq. yd. earth 4 km off NH-44 turns rare escapes into an effortless weekly rhythm.",
  },
  {
    id: "months",
    prompt: "Months ago — we keep promising the kids.",
    reply:
      "A child only has about 18 summers before they grow up. Bring your family for a 90-minute Garden Kitchen preview this Saturday morning—zero pressure.",
  },
  {
    id: "forgot",
    prompt: "Honestly, I can’t remember the last one.",
    reply:
      "Success in the city quietly fills every hour. That is why Nandana pairs zero-traffic silence with Swiggy and medical care minutes away—so going every week feels effortless.",
  },
];

export function WeekendMirrorSection() {
  const { syncIfPlaying } = useNandanaAudio();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [breathPct, setBreathPct] = useState(0);
  const [breathDone, setBreathDone] = useState(false);
  const [holding, setHolding] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const selectedOption = MIRROR_OPTIONS.find((o) => o.id === selectedId);

  const startHold = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (breathDone) return;
    syncIfPlaying("garden_breeze");
    setHolding(true);
    startRef.current = performance.now();

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - startRef.current) / 3000) * 100);
      setBreathPct(pct);
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setHolding(false);
        setBreathDone(true);
        nandanaTrack("InteractiveIntent", { action: "breath_pause_completed" });
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const cancelHold = () => {
    if (breathDone) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setHolding(false);
    setBreathPct(0);
  };

  return (
    <section id="mirror" className={`relative overflow-hidden ${sectionPad}`}>
      <Image
        src="/media/nandana/canopy-house.jpg"
        alt="Shaded canopy pathway at NANDANA"
        fill
        unoptimized
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#08140D]/80" />

      <div className={`relative z-[2] text-white ${wrap}`}>
        <h2 className="max-w-[24ch] text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.06] tracking-[-0.01em] text-white [text-wrap:balance]">
          When did your family last spend a full Sunday without traffic, malls, or screens?
        </h2>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {MIRROR_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={selectedId === opt.id}
              onClick={() => {
                setSelectedId(opt.id);
                nandanaTrack("InteractiveIntent", {
                  action: "weekend_mirror_answer",
                  answer: opt.id,
                });
              }}
              className={`min-h-[60px] rounded-xl border px-5 py-4 text-left text-sm font-semibold transition-colors ${
                selectedId === opt.id
                  ? "border-white bg-white text-[#14231B]"
                  : "border-white/35 text-white hover:border-white"
              }`}
            >
              {opt.prompt}
            </button>
          ))}
        </div>

        {selectedOption && (
          <p aria-live="polite" className="mt-5 max-w-[70ch] text-base leading-relaxed text-white">
            {selectedOption.reply}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-6">
          <p className="text-sm text-white/85">
            {breathDone
              ? "Imagine waking up to that exact stillness every Saturday morning."
              : "Press & hold for 3 seconds—with live morning breeze sound."}
          </p>

          <button
            type="button"
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            className="relative min-h-[48px] touch-none select-none overflow-hidden rounded-full border border-white/50 px-6 text-sm font-semibold text-white"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 bg-white/25"
              style={{ width: `${breathPct}%` }}
            />
            <span className="relative z-[1]">
              {breathDone
                ? "That Calm — Every Weekend ✓"
                : holding
                  ? "Inhale Slowly…"
                  : "Hold to Breathe (3s)"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
