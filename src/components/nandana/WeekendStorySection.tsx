"use client";

import React, { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";

interface StoryChapter {
  id: string;
  time: string;
  title: string;
  shortTab: string;
  description: string;
  image: string;
  moodBg: string;
}

const CHAPTERS: StoryChapter[] = [
  {
    id: "fri-evening",
    time: "Fri 6:30 PM",
    title: "Leave the ORR Behind",
    shortTab: "Fri 6:30 PM · Arrival",
    description:
      "Turn off NH-44 into the 110-tree Kadamba entry boulevard; unwind with welcome refreshments at the VIP Lounge as city noise fades.",
    image: "/media/nandana/hero-entrance.jpg",
    moodBg: "bg-[#EEF4F9]",
  },
  {
    id: "sat-morning",
    time: "Sat 7:00 AM",
    title: "Barefoot Morning",
    shortTab: "Sat 7:00 AM · Barefoot",
    description:
      "Walk the dewy Barefoot Trail, sip filter coffee on your 800 sq. yd. private veranda, and let kids cycle safely along shaded canopy lanes.",
    image: "/media/nandana/single-plot-1000-concept.jpg",
    moodBg: "bg-[#F6F1EC]",
  },
  {
    id: "sat-midday",
    time: "Sat 11:30 AM",
    title: "Bio-Pool & Garden Kitchen",
    shortTab: "Sat 11:30 AM · Kitchen",
    description:
      "Cool off in the clubhouse bio-pool and gather for fresh farm-to-table food at the Live Garden Kitchen Pavilion.",
    image: "/media/nandana/garden-kitchen.jpg",
    moodBg: "bg-[#EEF4EA]",
  },
  {
    id: "sat-sunset",
    time: "Sat 5:00 PM",
    title: "Sunset Games & Banyan Dusk",
    shortTab: "Sat 5:00 PM · Games",
    description:
      "Friendly match on the 90'×100' Box Cricket turf or 34'×56' Pickleball court, followed by evening conversations under the preserved Heritage Banyan Tree.",
    image: "/media/nandana/sports-courts.jpg",
    moodBg: "bg-[#F6F1EC]",
  },
  {
    id: "sun-morning",
    time: "Sun 10:00 AM",
    title: "Slow Living",
    shortTab: "Sun 10:00 AM · Harvest",
    description:
      "Harvest from your backyard orchard and drive back to Hyderabad genuinely recharged.",
    image: "/media/nandana/open-dining.jpg",
    moodBg: "bg-[#EEF4F9]",
  },
];

export function WeekendStorySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { scrollToBooking } = useNandanaExperience();
  const active = CHAPTERS[activeIdx] || CHAPTERS[0];

  return (
    <section
      id="weekend-story"
      className={`scroll-mt-20 border-b border-[#E6D9D0] py-16 transition-colors duration-300 lg:py-24 ${active.moodBg}`}
    >
      <div className="mx-auto max-w-[1200px] space-y-8 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B7A58]">
              48 Hours at Nandana · Interactive Weekend Story
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
              What a Real Weekend Feels Like Here
            </h2>
          </div>

          <button
            type="button"
            onClick={scrollToBooking}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0B71A2] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#12709D] md:self-auto"
          >
            <span>Feel This Saturday in Person → Pick a Visit Slot</span>
          </button>
        </div>

        {/* 5-Chapter Horizontal Scrubber */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`shrink-0 rounded-lg border px-4 py-2.5 text-left text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[#20272B] bg-[#20272B] text-white"
                    : "border-[#E6D9D0] bg-white text-[#20272B] hover:border-[#0B71A2]"
                }`}
              >
                {chap.shortTab}
              </button>
            );
          })}
        </div>

        {/* Active Chapter Card */}
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-xl border border-[#E6D9D0] bg-white p-4 sm:p-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-lg lg:col-span-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.image}
              alt={`${active.time} — ${active.title}`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="space-y-4 lg:col-span-5 lg:px-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#EEF4F9] px-3 py-1 text-xs font-medium text-[#0B71A2]">
              <Clock className="h-3.5 w-3.5" />
              {active.time}
            </span>
            <h3 className="font-[family-name:var(--font-exo2)] text-2xl font-semibold text-[#20272B] sm:text-3xl">
              {active.title}
            </h3>
            <p className="text-base leading-relaxed text-[#4B5866]">{active.description}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToBooking}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B71A2] hover:underline"
              >
                <span>Feel This Saturday in Person</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
