"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Volume2 } from "lucide-react";
import { useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { NandanaWeekendPlayer } from "./NandanaWeekendPlayer";
import { btnPrimary, wrap } from "./ui";
import { MOMENTS } from "./weekend-moments";
import { nandanaTrack } from "@/lib/nandana/telemetry";

const ANSWERS = [
  {
    id: "rare",
    short: "Once a quarter",
    prompt: "Once a quarter. Resorts take too much planning.",
    reply:
      "Resorts take planning, bookings and 2-hour drives, so they happen twice a year. Your own 1,000 sq. yd. 4 km off NH-44 turns rare escapes into a weekly rhythm.",
  },
  {
    id: "months",
    short: "Months ago",
    prompt: "Months ago. We keep promising the kids.",
    reply: "A child only has about 18 summers before they grow up.",
  },
  {
    id: "forgot",
    short: "Can’t remember",
    prompt: "Honestly, I can’t remember the last one.",
    reply:
      "Success in the city quietly fills every hour. That is why Nandana pairs quiet with Swiggy and medical care minutes away, so going every week feels easy.",
  },
];

export function NandanaWeekendDoor() {
  const { playScene, isPlaying, toggle } = useNandanaAudio();
  const { weekendOpen, setWeekendOpen } = useNandanaExperience();
  const [answer, setAnswer] = useState<string | null>(null);
  const reply = ANSWERS.find((a) => a.id === answer)?.reply;

  const enter = (withSound: boolean) => {
    // Audio has to start inside the tap itself, or phones keep it muted.
    if (withSound && !isPlaying) playScene("city");
    if (!withSound && isPlaying) toggle();
    nandanaTrack("InteractiveIntent", { action: "open_weekend", sound: withSound });
    setWeekendOpen(true);
  };

  return (
    <section
      id="weekend"
      data-cms-section="weekend"
      className="relative flex min-h-[calc(100svh-8rem)] scroll-mt-16 items-center overflow-hidden bg-[#08140D] py-6 md:min-h-[calc(100svh-4rem)] md:py-10"
    >
      <Image
        src="/media/nandana/gallery-bonfire.jpg"
        alt="A family around a fire outside their cottage at NANDANA"
        fill
        unoptimized
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#08140D]/80" />

      <div className={`relative w-full text-white ${wrap}`}>
        <h2 className="max-w-[24ch] text-[clamp(1.6rem,3.8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.01em] [text-wrap:balance]">
          When did your family last spend a full Sunday without traffic, malls, or screens?
        </h2>

        <div className="mt-5 grid grid-cols-3 gap-2 md:mt-6 md:gap-2.5">
          {ANSWERS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={answer === option.id}
              onClick={() => {
                setAnswer(option.id);
                nandanaTrack("InteractiveIntent", {
                  action: "weekend_mirror_answer",
                  answer: option.id,
                });
              }}
              className={`min-h-[52px] rounded-xl border px-2 py-2 text-center text-[13px] font-semibold leading-tight transition-colors md:px-4 md:py-3 md:text-left md:text-sm ${
                answer === option.id
                  ? "border-white bg-white text-[#14231B]"
                  : "border-white/35 text-white hover:border-white"
              }`}
            >
              <span className="md:hidden">{option.short}</span>
              <span className="hidden md:inline">{option.prompt}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 max-w-[68ch] text-[15px] leading-relaxed md:mt-4 md:min-h-[1.5rem]">
          {reply}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 md:mt-6 md:gap-y-3">
          <button type="button" onClick={() => enter(true)} className={`${btnPrimary} w-full sm:w-auto`}>
            <Volume2 className="h-4 w-4" />
            Step inside one weekend
          </button>
          <button
            type="button"
            onClick={() => enter(false)}
            className="min-h-[44px] text-sm font-semibold text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white"
          >
            Without sound
          </button>
        </div>

        {/* The same hours as text, for screen readers and search. */}
        <ol className="sr-only">
          {MOMENTS.map((m) => (
            <li key={m.image}>
              {m.day} {m.time}. {m.title} {m.copy}
            </li>
          ))}
        </ol>
      </div>

      {weekendOpen && <NandanaWeekendPlayer />}
    </section>
  );
}
