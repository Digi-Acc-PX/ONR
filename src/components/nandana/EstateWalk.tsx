"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LIB, Photo } from "./Photo";
import { bodyText, h2, sectionPad, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface Shot {
  k: string;
  caption: string;
}

/** `pin` is where the place sits on the top view, in percent. */
interface Place {
  id: string;
  label: string;
  pin?: { x: number; y: number; label: string };
  shots: Shot[];
}

const MAP = "map";

const PLACES: Place[] = [
  {
    id: "sky",
    label: "From the sky",
    shots: [
      { k: MAP, caption: "Tap a marker on the plan to go there." },
      { k: "sky-clouds", caption: "Through the clouds" },
      { k: "sky-morning", caption: "A clear morning over the estate" },
      { k: "sky-golden", caption: "Golden hour" },
      { k: "sky-night", caption: "After dark" },
    ],
  },
  {
    id: "gate",
    label: "The gate",
    shots: [
      { k: "gate", caption: "The entry gateway" },
      { k: "arrive", caption: "Driving in" },
      { k: "lane", caption: "A 30 ft internal lane" },
    ],
  },
  {
    id: "avenue",
    label: "The avenue",
    pin: { x: 40.7, y: 46, label: "Avenue" },
    shots: [
      { k: "boulevard", caption: "The jacaranda boulevard" },
      { k: "spine", caption: "The 50 ft central avenue" },
      { k: "mist", caption: "Early mist on the avenue" },
      { k: "cycling", caption: "Cycling the boulevard" },
      { k: "walkers", caption: "A morning walk" },
    ],
  },
  {
    id: "parks",
    label: "Parks",
    pin: { x: 30, y: 8.5, label: "Park" },
    shots: [
      { k: "park-aerial", caption: "The circular park from above" },
      { k: "park-gazebo", caption: "The gazebo in the circular park" },
      { k: "park-linear", caption: "The linear park" },
      { k: "sunrise", caption: "A quiet deck at sunrise" },
    ],
  },
  {
    id: "plot",
    label: "Your plot",
    pin: { x: 19.3, y: 67, label: "A plot" },
    shots: [
      { k: "plot", caption: "One 1,000 sq. yd. plot, 90 × 100 ft" },
      { k: "plots", caption: "Plots side by side" },
      { k: "plot-pool", caption: "A garden of your own, with an optional plunge pool" },
      { k: "gardeners", caption: "Your own vegetable beds" },
      { k: "sapling", caption: "Planting together" },
    ],
  },
  {
    id: "cottage",
    label: "The cottage",
    pin: { x: 82.6, y: 39.4, label: "Cottage" },
    shots: [
      { k: "cottage-west", caption: "A west-facing cottage. Building one is optional." },
      { k: "cottage-east", caption: "An east-facing cottage" },
      { k: "living", caption: "The living room opens to the lawn" },
      { k: "veranda", caption: "Morning on the veranda" },
      { k: "terrace", caption: "Sunset from the upper terrace" },
    ],
  },
  {
    id: "club",
    label: "Clubhouse",
    pin: { x: 55.8, y: 80.8, label: "Clubhouse" },
    shots: [
      { k: "club-aerial", caption: "The planned clubhouse and courts" },
      { k: "pool-day", caption: "The pool by day" },
      { k: "pool-twilight", caption: "The pool at dusk" },
      { k: "dining", caption: "Open-air dining" },
      { k: "lawn", caption: "The clubhouse lawn" },
    ],
  },
  {
    id: "play",
    label: "Play",
    pin: { x: 48.9, y: 91, label: "Courts" },
    shots: [
      { k: "courts", caption: "Pickleball and box cricket" },
      { k: "pickleball", caption: "An evening game" },
      { k: "skating", caption: "The skating rink" },
      { k: "cricket", caption: "Cricket on your own lawn" },
    ],
  },
  {
    id: "evenings",
    label: "Evenings",
    shots: [
      { k: "bonfire", caption: "A fire on the lawn" },
      { k: "theatre", caption: "The open-air theatre" },
      { k: "stars", caption: "A sky you can see" },
      { k: "family", caption: "Three generations on the steps" },
    ],
  },
];

const arrow =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#14231B]/20 text-[#14231B] transition-colors hover:border-[#14231B] disabled:opacity-30";

export function EstateWalk() {
  const [at, setAt] = useState({ place: 0, shot: 0 });
  const chips = useRef<HTMLDivElement>(null);
  const press = useRef<number | null>(null);
  const place = PLACES[at.place];
  const shot = place.shots[at.shot];
  const atStart = at.place === 0 && at.shot === 0;
  const atEnd = at.place === PLACES.length - 1 && at.shot === place.shots.length - 1;

  const show = (next: { place: number; shot: number }) => {
    setAt(next);
    if (next.place !== at.place) {
      // Keep the chosen stop in view in the scrolling row.
      const row = chips.current;
      const chip = row?.children[next.place] as HTMLElement | undefined;
      if (row && chip) row.scrollTo({ left: chip.offsetLeft - 20, behavior: "smooth" });
      nandanaTrack("InteractiveIntent", { action: "estate_walk", place: PLACES[next.place].id });
    }
  };

  const step = (by: 1 | -1) => {
    if (by === 1 ? atEnd : atStart) return;
    const s = at.shot + by;
    if (s >= 0 && s < place.shots.length) show({ place: at.place, shot: s });
    else if (by === 1) show({ place: at.place + 1, shot: 0 });
    else show({ place: at.place - 1, shot: PLACES[at.place - 1].shots.length - 1 });
  };

  const goPlace = (id: string) => show({ place: PLACES.findIndex((p) => p.id === id), shot: 0 });

  return (
    <section id="gallery" data-cms-section="gallery" className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <h2 className={h2}>Walk the estate</h2>
        <p className={`mt-3 max-w-[60ch] ${bodyText}`}>
          Start above the clouds, then come down to the gate, the avenue, your plot and the
          clubhouse. Tap the plan, pick a stop or swipe.
        </p>

        <div
          ref={chips}
          role="group"
          aria-label="Places on the estate"
          className="relative -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {PLACES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={i === at.place}
              onClick={() => show({ place: i, shot: 0 })}
              className={`min-h-[40px] shrink-0 rounded-full border px-4 text-[13px] font-semibold transition-colors ${
                i === at.place
                  ? "border-[#12432E] bg-[#12432E] text-white"
                  : "border-[#14231B]/20 text-[#14231B] hover:border-[#14231B]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div
          className="relative mt-4 aspect-[4/5] max-h-[78svh] w-full touch-pan-y select-none overflow-hidden rounded-2xl bg-[#0C1C13] landscape:aspect-[16/9]"
          onPointerDown={(e) => (press.current = e.clientX)}
          onPointerCancel={() => (press.current = null)}
          onPointerUp={(e) => {
            const from = press.current;
            press.current = null;
            if (from !== null && Math.abs(e.clientX - from) > 45) step(e.clientX < from ? 1 : -1);
          }}
        >
          {shot.k === MAP ? (
            <div key={MAP} className="nandana-fade absolute inset-0 flex items-center justify-center">
              <Photo k="sky-clouds" alt="" className="scale-110 opacity-35 blur-md" />
              <div className="relative aspect-[1120/1040] w-full landscape:h-full landscape:w-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${LIB}/estate-map.jpg`}
                  alt="Plan of the estate seen from directly above"
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full"
                />
                {PLACES.filter((p) => p.pin).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => goPlace(p.id)}
                    style={{ left: `${p.pin!.x}%`, top: `${p.pin!.y}%` }}
                    className="absolute flex min-h-[30px] -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 text-[11px] font-bold text-[#14231B] shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-transform hover:scale-110 sm:min-h-[36px] sm:px-3.5 sm:text-[13px]"
                  >
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#0B71A2]" />
                    {p.pin!.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div key={shot.k} className="nandana-fade absolute inset-0">
              <Photo k={shot.k} alt={shot.caption} />
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center gap-3">
          <p aria-live="polite" className="min-w-0 flex-1 text-[15px] font-semibold text-[#14231B]">
            {shot.caption}
          </p>
          <button type="button" aria-label="Previous picture" disabled={atStart} onClick={() => step(-1)} className={arrow}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next picture" disabled={atEnd} onClick={() => step(1)} className={arrow}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div
          role="group"
          aria-label={`Pictures: ${place.label}`}
          className="mt-2 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {place.shots.map((s, i) => (
            <button
              key={s.k}
              type="button"
              aria-label={s.k === MAP ? "The plan" : s.caption}
              aria-pressed={i === at.shot}
              onClick={() => show({ place: at.place, shot: i })}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity sm:h-16 sm:w-24 ${
                i === at.shot ? "border-[#12432E]" : "border-transparent opacity-65 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.k === MAP ? `${LIB}/estate-map.jpg` : `${LIB}/${s.k}-t.jpg`}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>

        <p className="mt-3 text-xs text-[#5A6A61]">
          Artist&rsquo;s impressions. Final layout, buildings and planting may differ.
        </p>
      </div>
    </section>
  );
}
