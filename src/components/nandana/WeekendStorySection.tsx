"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Volume2 } from "lucide-react";
import { type SoundScene, useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { bodyText, h2, h3, sectionPad, tab, tabRow, textLink, wrap } from "./ui";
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

/** Section colour for each stop, so the sky follows the sun. */
const SKY = ["#F2E2D2", "#F5ECDB", "#E3EEF3", "#F4E3C6", "#E8F0E4"];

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
      className={`transition-colors duration-700 ${sectionPad}`}
      style={{ backgroundColor: SKY[activeIdx] }}
    >
      <div className={wrap}>
        <h2 className={`mx-auto max-w-[20ch] text-center ${h2}`}>
          Feel the Light Move Across Your Weekend
        </h2>
        <p className={`mt-3 text-center ${bodyText}`}>Drag the sun · 48 Hours at Nandana</p>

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
          className="mx-auto mt-8 max-w-[860px] select-none touch-none"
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

        <div className={`mx-auto mt-4 max-w-[860px] justify-between max-sm:gap-1 ${tabRow}`} role="tablist">
          {SUN_STOPS.map((stop, idx) => (
            <button
              key={stop.time}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => selectStop(idx)}
              className={`${tab(activeIdx === idx)} max-sm:flex-1 max-sm:whitespace-normal max-sm:text-xs`}
            >
              {stop.time}
            </button>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/10]">
            <Image src={currentImage} alt={current.title} fill unoptimized className="object-cover" />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#07547A]">{current.sub}</p>
            <h3 className={`mt-2 ${h3}`}>{current.title}</h3>
            <p className={`mt-3 ${bodyText}`}>{current.copy}</p>

            <div className="mt-5 flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={() => playScene(current.sound)}
                aria-pressed={soundActive}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                  soundActive
                    ? "border-[#12432E] bg-[#12432E] text-white"
                    : "border-[#14231B]/25 text-[#14231B] hover:border-[#14231B]"
                }`}
              >
                <Volume2 className="h-4 w-4" />
                {current.soundLabel}
              </button>
              <button type="button" onClick={() => scrollToBooking("sun_feel_saturday")} className={textLink}>
                Feel This Saturday in Person
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
