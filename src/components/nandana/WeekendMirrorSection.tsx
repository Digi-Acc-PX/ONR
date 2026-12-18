"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useNandanaAudio } from "./NandanaAmbientAudio";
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
    <section
      id="mirror"
      className="relative overflow-hidden border-t border-[#12432E]/15 py-14 sm:py-20"
    >
      <Image
        src="/media/nandana/canopy-house.jpg"
        alt="Shaded canopy pathway at NANDANA"
        fill
        unoptimized
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(250,248,244,0.88) 0%, rgba(239,245,240,0.85) 100%)",
        }}
      />

      <div className="relative z-[2] mx-auto max-w-[920px] px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
          Pause &amp; Reflect
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
          When did your family last spend a full Sunday{" "}
          <span className="italic text-[#12432E]">without traffic, malls, or screens?</span>
        </h2>

        <div className="mt-5 grid gap-2.5 md:grid-cols-3">
          {MIRROR_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setSelectedId(opt.id);
                nandanaTrack("InteractiveIntent", {
                  action: "weekend_mirror_answer",
                  answer: opt.id,
                });
              }}
              className={`min-h-[62px] rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                selectedId === opt.id
                  ? "border-[#0B2C1D] bg-[#0B2C1D] text-white"
                  : "border-[#12432E]/25 bg-white/95 text-[#101C16] hover:border-[#12432E]"
              }`}
            >
              {opt.prompt}
            </button>
          ))}
        </div>

        {selectedOption && (
          <div
            aria-live="polite"
            className="mt-3.5 rounded-xl border-l-[3px] border-[#12432E] bg-white/96 p-4 text-sm font-medium leading-relaxed text-[#101C16]"
          >
            {selectedOption.reply}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3.5 rounded-xl border border-[#12432E]/25 bg-white/92 p-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#12432E]">
              Interactive Sensory Pause
            </div>
            <div className="mt-0.5 text-sm text-[#283B32]">
              {breathDone
                ? "Imagine waking up to that exact stillness every Saturday morning."
                : "Press & hold for 3 seconds—with live morning breeze sound."}
            </div>
          </div>

          <button
            type="button"
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            className="relative min-h-[44px] select-none overflow-hidden rounded-full border-[1.5px] border-[#12432E] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0B2C1D]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 bg-[#12432E]/20"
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
