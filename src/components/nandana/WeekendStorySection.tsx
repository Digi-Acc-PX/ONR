"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Volume2 } from "lucide-react";
import { type SoundScene, useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface SunStop {
  time: string;
  sub: string;
  title: string;
  mediaUrl: string;
  sound: SoundScene;
  soundLabel: string;
  copy: string;
}

const SUN_STOPS: SunStop[] = [
  {
    time: "Fri 6:30 PM",
    sub: "Friday · Turning Off NH-44",
    title: "Golden Dusk Arrival",
    mediaUrl: "/media/nandana/hero-entrance.jpg",
    sound: "evening_dusk",
    soundLabel: "Hear Evening Dusk Calm",
    copy: "Leave weekday traffic behind 4 km off NH-44. Roll the windows down as 110 Kadamba avenue trees and twilight breeze welcome your family home.",
  },
  {
    time: "Sat 7:00 AM",
    sub: "Saturday · Barefoot Dawn",
    title: "Barefoot Morning",
    mediaUrl: "/media/nandana/canopy-house.jpg",
    sound: "morning_birds",
    soundLabel: "Hear Morning Birds & Breeze",
    copy: "Walk the dewy barefoot trail under 1,585+ planned avenue trees, sip filter coffee on your 800 sq. yd. open garden, and let kids cycle safely along zero-traffic shaded lanes.",
  },
  {
    time: "Sat 11:30 AM",
    sub: "Saturday · Garden & Picnics",
    title: "Harvest & Family Picnic",
    mediaUrl: "/media/nandana/garden-kitchen.jpg",
    sound: "garden_breeze",
    soundLabel: "Hear Breeze Through Trees",
    copy: "Pluck fresh coriander, tangy gongura, and tomatoes straight from your earth—while friends gather for an unhurried lawn lunch and children play in Isuka Tinnelu sand pits.",
  },
  {
    time: "Sat 5:00 PM",
    sub: "Saturday · Sunset Clubhouse",
    title: "Bio-Pool & Pickleball Dusk",
    mediaUrl: "/media/nandana/clubhouse-aerial.jpg",
    sound: "water_calm",
    soundLabel: "Hear Bio-Pool Water Calm",
    copy: "Cool off beside the planned bio-swimming pool, play a set on the 2 pickleball courts or box cricket turf, and stay for open-air dining under the stars.",
  },
  {
    time: "Sun 10:00 AM",
    sub: "Sunday · Unhurried Stillness",
    title: "Restored — Not Drained",
    mediaUrl: "/media/nandana/open-dining.jpg",
    sound: "morning_birds",
    soundLabel: "Hear Sunday Morning Stillness",
    copy: "Enjoy a slow Sunday breakfast outdoors—or stay into Monday for a zero-traffic work-from-nature morning, with Swiggy and Shadnagar essentials minutes away.",
  },
];

const SUN_COORDS = [
  { x: 40, y: 108, color: "#0B71A2" },
  { x: 220, y: 58, color: "#D3922A" },
  { x: 400, y: 41, color: "#D3922A" },
  { x: 580, y: 58, color: "#236847" },
  { x: 760, y: 108, color: "#12432E" },
];

interface WeekendStorySectionProps {
  galleryImages?: Array<{ url: string; alt?: string }>;
}

export function WeekendStorySection({ galleryImages }: WeekendStorySectionProps) {
  const { syncIfPlaying, playScene, isPlaying, scene } = useNandanaAudio();
  const { scrollToBooking } = useNandanaExperience();
  const [activeIdx, setActiveIdx] = useState(1);
  const arcRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const selectStop = (idx: number) => {
    const safeIdx = Math.max(0, Math.min(SUN_STOPS.length - 1, idx));
    if (safeIdx !== activeIdx) {
      setActiveIdx(safeIdx);
      syncIfPlaying(SUN_STOPS[safeIdx].sound);
      nandanaTrack("InteractiveIntent", {
        action: "drag_sun_stop",
        time: SUN_STOPS[safeIdx].time,
      });
    }
  };

  const updateFromPointer = (clientX: number) => {
    if (!arcRef.current) return;
    const rect = arcRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    selectStop(Math.round(ratio * 4));
  };

  const current = SUN_STOPS[activeIdx];
  const currentImage = galleryImages?.[activeIdx]?.url || current.mediaUrl;
  const pt = SUN_COORDS[activeIdx];
  const soundActive = isPlaying && scene === current.sound;

  return (
    <section
      id="sun-weekend"
      data-cms-section="sun_weekend"
      className="border-t border-[#12432E]/15 bg-[#F3EFE7] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
              Drag the Sun · 48 Hours at Nandana
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
              Feel the Light Move Across Your Weekend
            </h2>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="text-right">
              <div className="text-base font-bold text-[#07547A]">{current.time}</div>
              <div className="text-xs font-semibold text-[#12432E]">{current.sub}</div>
            </div>
            <button
              type="button"
              onClick={() => scrollToBooking("sun_pick_slot")}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0B71A2] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#07547A]"
            >
              Pick a Visit Slot
            </button>
          </div>
        </div>

        {/* Interactive Curved Bezier Sun Arc */}
        <div
          ref={arcRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromPointer(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromPointer(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          aria-label="Drag the sun across 48 hours"
          className="mx-auto mb-3.5 mt-6 max-w-[820px] select-none touch-none"
        >
          <svg
            className="block h-auto w-full cursor-pointer overflow-visible"
            viewBox="0 0 800 130"
            fill="none"
          >
            <line
              x1="40"
              y1="108"
              x2="760"
              y2="108"
              stroke="rgba(18,67,46,0.16)"
              strokeWidth="1.5"
            />
            <path
              d="M 40 108 Q 400 -26 760 108"
              stroke="url(#nandanaSunArcGrad)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              fill="none"
            />
            <defs>
              <linearGradient
                id="nandanaSunArcGrad"
                x1="40"
                y1="108"
                x2="760"
                y2="108"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0B71A2" />
                <stop offset="50%" stopColor="#D3922A" />
                <stop offset="100%" stopColor="#12432E" />
              </linearGradient>
            </defs>
            {SUN_COORDS.map((coord, idx) => (
              <circle
                key={coord.x}
                cx={coord.x}
                cy={coord.y}
                r="6"
                fill={coord.color}
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  selectStop(idx);
                }}
              />
            ))}
            <g transform={`translate(${pt.x}, ${pt.y})`} style={{ cursor: "grab" }}>
              <circle r="22" fill="rgba(211, 146, 42, 0.22)" />
              <circle r="11" fill="#D3922A" stroke="#FFFFFF" strokeWidth="3" />
            </g>
          </svg>
        </div>

        {/* 5 Clickable Time Pills */}
        <div
          className="mx-auto mb-6 grid max-w-[820px] grid-cols-3 gap-2 sm:grid-cols-5"
          role="tablist"
        >
          {SUN_STOPS.map((stop, idx) => (
            <button
              key={stop.time}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => selectStop(idx)}
              className={`min-h-[42px] rounded-lg border px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
                activeIdx === idx
                  ? "border-[#0B71A2] bg-[#0B71A2] text-white"
                  : "border-[#12432E]/25 bg-white text-[#283B32] hover:border-[#0B71A2]"
              }`}
            >
              {stop.time}
            </button>
          ))}
        </div>

        {/* Active Stage Card */}
        <div className="grid overflow-hidden rounded-2xl border border-[#12432E]/25 bg-white shadow-[0_12px_32px_rgba(16,28,22,0.05)] lg:grid-cols-[1.25fr_0.85fr]">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#F3EFE7]">
            <Image
              src={currentImage}
              alt={current.title}
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-9">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#EBF5FA] px-3 py-1 text-xs font-bold text-[#07547A]">
              {current.time}
            </span>
            <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-[clamp(1.42rem,2.4vw,2rem)] font-medium leading-[1.16] text-[#101C16]">
              {current.title}
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#283B32]">{current.copy}</p>

            <button
              type="button"
              onClick={() => playScene(current.sound)}
              className={`mt-4 inline-flex min-h-[38px] w-fit items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
                soundActive
                  ? "border-[#12432E] bg-[#12432E] text-white"
                  : "border-[#12432E] bg-[#EFF5F0] text-[#0B2C1D] hover:bg-[#DFECE3]"
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" />
              {current.soundLabel}
            </button>

            <button
              type="button"
              onClick={() => scrollToBooking("sun_feel_saturday")}
              className="mt-4 w-fit text-left text-sm font-bold text-[#07547A] hover:underline"
            >
              Feel This Saturday in Person &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
