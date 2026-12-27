"use client";

import React from "react";
import { Volume2 } from "lucide-react";
import { CityCompare } from "./CityCompare";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { NandanaWeekendPlayer } from "./NandanaWeekendPlayer";
import { useOpenWeekend } from "./useOpenWeekend";
import { wrap } from "./ui";
import { useNandanaContent } from "./content";

export function NandanaWeekendDoor() {
  const { weekendOpen } = useNandanaExperience();
  const openWeekend = useOpenWeekend();
  const { question, weekend } = useNandanaContent();
  const labels = { sound: question.button, silent: question.silentButton };

  return (
    <section
      id="weekend"
      data-cms-section="weekend"
      className="scroll-mt-16 bg-[#0C1C13] py-10 text-white sm:py-16"
    >
      <div className={`${wrap} grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12`}>
        <div>
          <h2 className="max-w-[20ch] text-[clamp(1.6rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.01em] [text-wrap:balance]">
            {question.heading}
          </h2>
          <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-white/80">
            {question.intro}
          </p>
          <div className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-3 lg:flex">
            <EnterButtons labels={labels} onEnter={(sound) => openWeekend(sound, "door")} />
          </div>
        </div>

        <CityCompare />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:hidden">
          <EnterButtons labels={labels} onEnter={(sound) => openWeekend(sound, "door")} />
        </div>

        {/* The same hours as text, for screen readers and search. */}
        <ol className="sr-only">
          {weekend.hours.map((m, i) => (
            <li key={i}>
              {m.day} {m.time}. {m.title} {m.text}
            </li>
          ))}
        </ol>
      </div>

      {weekendOpen && <NandanaWeekendPlayer />}
    </section>
  );
}

function EnterButtons({
  labels,
  onEnter,
}: {
  labels: { sound: string; silent: string };
  onEnter: (withSound: boolean) => void;
}) {
  return (
    <>
      <button type="button" onClick={() => onEnter(true)} className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#14231B] transition-colors hover:bg-[#E8EEE6] sm:w-auto">
        <Volume2 className="h-4 w-4" />
        {labels.sound}
      </button>
      <button
        type="button"
        onClick={() => onEnter(false)}
        className="min-h-[44px] text-sm font-semibold text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white"
      >
        {labels.silent}
      </button>
    </>
  );
}
