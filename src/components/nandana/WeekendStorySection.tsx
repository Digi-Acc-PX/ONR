"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";

interface StoryChapter {
  id: string;
  t: number;
  time: string;
  title: string;
  shortTab: string;
  phase: string;
  description: string;
  image: string;
  moodBg: string;
}

const CHAPTERS: StoryChapter[] = [
  {
    id: "fri-evening",
    t: 0,
    time: "Fri 6:30 PM",
    title: "Leave the ORR Behind",
    shortTab: "Fri 6:30 PM · Arrival",
    phase: "Friday · Arrival",
    description:
      "Turn off NH-44 into the 110-tree Kadamba entry boulevard; unwind with welcome refreshments at the VIP Lounge as city noise fades.",
    image: "/media/nandana/hero-entrance.jpg",
    moodBg: "bg-[#EEF4F9]",
  },
  {
    id: "sat-morning",
    t: 0.25,
    time: "Sat 7:00 AM",
    title: "Barefoot Morning",
    shortTab: "Sat 7:00 AM · Barefoot",
    phase: "Saturday · Barefoot Dawn",
    description:
      "Walk the dewy Barefoot Trail, sip filter coffee on your 800 sq. yd. private veranda, and let kids cycle safely along shaded canopy lanes.",
    image: "/media/nandana/single-plot-1000-concept.jpg",
    moodBg: "bg-[#F6F1EC]",
  },
  {
    id: "sat-midday",
    t: 0.5,
    time: "Sat 11:30 AM",
    title: "Bio-Pool & Garden Kitchen",
    shortTab: "Sat 11:30 AM · Kitchen",
    phase: "Saturday · Bio-Pool & Kitchen",
    description:
      "Cool off in the clubhouse bio-pool and gather for fresh farm-to-table food at the Live Garden Kitchen Pavilion.",
    image: "/media/nandana/garden-kitchen.jpg",
    moodBg: "bg-[#EEF4EA]",
  },
  {
    id: "sat-sunset",
    t: 0.75,
    time: "Sat 5:00 PM",
    title: "Sunset Games & Banyan Dusk",
    shortTab: "Sat 5:00 PM · Games",
    phase: "Saturday · Golden Hour Sports",
    description:
      "Friendly match on the 90'×100' Box Cricket turf or 34'×56' Pickleball court, followed by evening conversations under the preserved Heritage Banyan Tree.",
    image: "/media/nandana/sports-courts.jpg",
    moodBg: "bg-[#F6F1EC]",
  },
  {
    id: "sun-morning",
    t: 1,
    time: "Sun 10:00 AM",
    title: "Slow Living",
    shortTab: "Sun 10:00 AM · Harvest",
    phase: "Sunday · Slow Garden Morning",
    description:
      "Harvest from your backyard orchard and drive back to Hyderabad genuinely recharged.",
    image: "/media/nandana/open-dining.jpg",
    moodBg: "bg-[#EEF4F9]",
  },
];

function sunBezier(t: number): [number, number] {
  const u = 1 - t;
  return [
    u * u * 60 + 2 * u * t * 400 + t * t * 740,
    u * u * 132 + 2 * u * t * -22 + t * t * 132,
  ];
}

export function WeekendStorySection() {
  const [activeIdx, setActiveIdx] = useState(1);
  const [dragT, setDragT] = useState<number | null>(null);
  const draggingRef = useRef(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const { scrollToBooking } = useNandanaExperience();
  const active = CHAPTERS[activeIdx] || CHAPTERS[0];
  const currentT = dragT !== null ? dragT : active.t;
  const [orbX, orbY] = sunBezier(currentT);

  const updateFromClientX = (clientX: number, snap = false) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, ((clientX - rect.left) / rect.width - 0.075) / 0.85));
    const nearestIdx = Math.round(t * (CHAPTERS.length - 1));
    setActiveIdx(nearestIdx);
    setDragT(snap ? null : t);
  };

  return (
    <section
      id="weekend-story"
      className={`scroll-mt-20 border-b border-[#E6D9D0] py-16 transition-colors duration-300 lg:py-24 ${active.moodBg}`}
    >
      <div className="mx-auto max-w-[1200px] space-y-8 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B7A58]">
              Drag the Sun · 48 Hours at Nandana
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
              Feel the Light Move Across Your Weekend
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start md:self-auto">
            <div className="text-left md:text-right">
              <div className="font-[family-name:var(--font-exo2)] text-xl font-semibold tabular-nums text-[#0B71A2]">
                {active.time}
              </div>
              <div className="text-xs font-medium text-[#1B7A58]">{active.phase}</div>
            </div>
            <button
              type="button"
              onClick={scrollToBooking}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B71A2] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#12709D]"
            >
              <span>Pick a Visit Slot</span>
            </button>
          </div>
        </div>

        {/* Direct-Drag SVG Sun-Arc */}
        <div className="mx-auto max-w-4xl select-none touch-none">
          <svg
            ref={svgRef}
            viewBox="0 0 800 155"
            className="h-auto w-full cursor-grab overflow-visible active:cursor-grabbing"
            onPointerDown={(e) => {
              draggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) updateFromClientX(e.clientX);
            }}
            onPointerUp={(e) => {
              if (!draggingRef.current) return;
              draggingRef.current = false;
              updateFromClientX(e.clientX, true);
            }}
          >
            <defs>
              <linearGradient id="nandanaSunArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0B71A2" />
                <stop offset="50%" stopColor="#C99E67" />
                <stop offset="100%" stopColor="#1B7A58" />
              </linearGradient>
            </defs>
            <line
              x1="50"
              y1="132"
              x2="750"
              y2="132"
              stroke="#20272B"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <path
              d="M 60 132 Q 400 -22 740 132"
              fill="none"
              stroke="url(#nandanaSunArc)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            {CHAPTERS.map((chap, idx) => {
              const [sx, sy] = sunBezier(chap.t);
              return (
                <circle
                  key={chap.id}
                  cx={sx}
                  cy={sy}
                  r={idx === activeIdx ? 6 : 5}
                  fill={idx === activeIdx ? "#0B71A2" : "#C99E67"}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDragT(null);
                    setActiveIdx(idx);
                  }}
                />
              );
            })}
            <g transform={`translate(${orbX.toFixed(1)}, ${orbY.toFixed(1)})`}>
              <circle r="22" fill="#F2C97D" opacity="0.35" />
              <circle r="12" fill="#D99B38" stroke="#FFFFFF" strokeWidth="3" />
            </g>
          </svg>

          {/* 5-Chapter Horizontal Scrubber */}
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {CHAPTERS.map((chap, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    setDragT(null);
                    setActiveIdx(idx);
                  }}
                  className={`rounded-lg border px-3 py-2 text-center text-xs font-medium transition-colors ${
                    isActive
                      ? "border-[#0B71A2] bg-[#0B71A2] text-white"
                      : "border-[#E6D9D0] bg-white text-[#20272B] hover:border-[#0B71A2]"
                  }`}
                >
                  {chap.time}
                </button>
              );
            })}
          </div>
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
