"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { LIB, Photo } from "./Photo";
import { prefersStill } from "./motion";
import { useNandanaAudio, type SoundScene } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { h2, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface Shot {
  k: string;
  caption: string;
}

interface Place {
  id: string;
  label: string;
  /** Picture used for this place in the row below the stage. */
  cover: string;
  /** What it sounds like there, when sound is on. */
  sound: SoundScene;
  shots: Shot[];
}

const PLACES: Place[] = [
  {
    id: "gate",
    cover: "gate",
    label: "The gate",
    sound: "evening_dusk",
    shots: [
      { k: "arrive", caption: "Driving in" },
      { k: "gate", caption: "The entry gateway" },
      { k: "lane", caption: "A 30 ft internal lane" },
    ],
  },
  {
    id: "avenue",
    cover: "boulevard",
    label: "The avenue",
    sound: "morning_birds",
    shots: [
      { k: "boulevard", caption: "The jacaranda boulevard" },
      { k: "mist", caption: "Early mist on the avenue" },
      { k: "cycling", caption: "Cycling the boulevard" },
      { k: "walkers", caption: "A morning walk" },
    ],
  },
  {
    id: "parks",
    cover: "park-gazebo",
    label: "Parks",
    sound: "garden_breeze",
    shots: [
      { k: "park-gazebo", caption: "The gazebo in the circular park" },
      { k: "park-linear", caption: "The linear park" },
      { k: "sunrise", caption: "A quiet deck at sunrise" },
    ],
  },
  {
    id: "plot",
    cover: "plot",
    label: "Your plot",
    sound: "garden_breeze",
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
    cover: "cottage-west",
    label: "The cottage",
    sound: "garden_breeze",
    shots: [
      { k: "cottage-west", caption: "A west-facing cottage. Building one is optional." },
      { k: "cottage-east", caption: "An east-facing cottage" },
      { k: "living", caption: "The living room opens to the lawn" },
      { k: "veranda", caption: "Morning on the veranda" },
      { k: "swing", caption: "An afternoon on the swing" },
      { k: "terrace", caption: "Sunset from the upper terrace" },
    ],
  },
  {
    id: "club",
    cover: "pool-twilight",
    label: "Clubhouse",
    sound: "water_calm",
    shots: [
      { k: "club-aerial", caption: "The planned clubhouse and courts" },
      { k: "pool-day", caption: "The pool by day" },
      { k: "pool-twilight", caption: "The pool at dusk" },
      { k: "dining", caption: "Open-air dining" },
      { k: "lawn", caption: "The clubhouse lawn and pool" },
    ],
  },
  {
    id: "play",
    cover: "pickleball",
    label: "Play",
    sound: "morning_birds",
    shots: [
      { k: "courts", caption: "Pickleball and box cricket" },
      { k: "pickleball", caption: "An evening game" },
      { k: "skating", caption: "The skating rink" },
      { k: "barefoot", caption: "Barefoot on the grass" },
      { k: "cricket", caption: "Cricket on your own lawn" },
    ],
  },
  {
    id: "evenings",
    cover: "bonfire",
    label: "Evenings",
    sound: "night_fire",
    shots: [
      { k: "bonfire", caption: "A fire on the lawn" },
      { k: "theatre", caption: "The open-air theatre" },
      { k: "stars", caption: "A sky you can see" },
      { k: "family", caption: "Three generations on the steps" },
    ],
  },
];

const SHOT_MS = 3600;

const arrow =
  "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70 disabled:hidden sm:h-12 sm:w-12";

export function EstateWalk() {
  const [at, setAt] = useState({ place: 0, shot: 0 });
  const { follow } = useNandanaAudio();
  const { weekendOpen } = useNandanaExperience();
  const [touring, setTouring] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [still, setStill] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const press = useRef<number | null>(null);
  const place = PLACES[at.place];
  const shot = place.shots[at.shot];
  const atStart = at.place === 0 && at.shot === 0;
  const atEnd = at.place === PLACES.length - 1 && at.shot === place.shots.length - 1;

  useEffect(() => {
    setStill(prefersStill());
    const el = stage.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (onScreen && !weekendOpen) follow(place.sound);
  }, [onScreen, weekendOpen, place.sound, follow]);

  // Keep the current place in view in the row below, without moving the page.
  useEffect(() => {
    const row = rail.current;
    const card = row?.children[at.place] as HTMLElement | undefined;
    if (row && card) {
      row.scrollTo({ left: card.offsetLeft - (row.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
    }
  }, [at.place]);

  // The tour walks every place in turn, and waits while it is off screen.
  useEffect(() => {
    if (!touring || !onScreen) return;
    const timer = setTimeout(() => {
      setAt((now) => {
        if (now.shot + 1 < PLACES[now.place].shots.length) return { place: now.place, shot: now.shot + 1 };
        return { place: (now.place + 1) % PLACES.length, shot: 0 };
      });
    }, SHOT_MS);
    return () => clearTimeout(timer);
  }, [touring, onScreen, at]);

  const show = (next: { place: number; shot: number }) => {
    setTouring(false);
    setAt(next);
    if (next.place !== at.place) {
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

  const startTour = () => {
    if (touring) return setTouring(false);
    setTouring(true);
    nandanaTrack("InteractiveIntent", { action: "estate_tour" });
    stage.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="gallery" data-cms-section="gallery" className="scroll-mt-16 bg-[#0C1C13] pb-10 pt-5 text-white sm:pt-12">
      <div className={`${wrap} flex items-center justify-between gap-4`}>
        <h2 className={`${h2} !text-white`}>Walk the estate</h2>
        <button
          type="button"
          onClick={startTour}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-white px-4 sm:px-6 text-sm font-semibold text-[#14231B] transition-colors hover:bg-[#E8EEE6]"
        >
          {touring ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
          {touring ? "Pause" : <span className="sm:hidden">Tour</span>}
          {!touring && <span className="hidden sm:inline">Take the tour</span>}
        </button>
      </div>

      <div
        ref={stage}
        className="relative mt-4 aspect-[4/5] sm:mt-6 max-h-[calc(100svh/var(--screen-scale)-184px)] w-full scroll-mt-28 touch-pan-y select-none overflow-hidden bg-[#0C1C13] landscape:aspect-auto landscape:h-[min(calc(84svh/var(--screen-scale)),860px)] landscape:max-h-none"
        onPointerDown={(e) => {
          // Buttons on the picture handle their own taps.
          press.current = (e.target as HTMLElement).closest("button") ? null : e.clientX;
        }}
        onPointerCancel={() => (press.current = null)}
        onPointerUp={(e) => {
          const from = press.current;
          press.current = null;
          if (from !== null && Math.abs(e.clientX - from) > 45) step(e.clientX < from ? 1 : -1);
        }}
      >
        <div key={shot.k} className="nandana-fade absolute inset-0">
          <Photo k={shot.k} alt={shot.caption} className={still ? "" : "nandana-zoom"} />
        </div>

        {/* How far through this place you are. */}
        <div aria-hidden="true" className="absolute inset-x-4 top-3 flex gap-1.5 sm:inset-x-8">
          {place.shots.map((s, i) => (
            <span key={s.k} className={`h-[3px] flex-1 rounded-full ${i <= at.shot ? "bg-white" : "bg-white/35"}`} />
          ))}
        </div>

        <button type="button" aria-label="Previous picture" disabled={atStart} onClick={() => step(-1)} className={`left-3 sm:left-6 ${arrow}`}>
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button type="button" aria-label="Next picture" disabled={atEnd} onClick={() => step(1)} className={`right-3 sm:right-6 ${arrow}`}>
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-4 pt-16 sm:px-8 sm:pb-6">
          <p aria-live="polite" className="mx-auto max-w-[1560px]">
            <span className="block text-[clamp(1.6rem,3.4vw,2.75rem)] font-semibold leading-tight">{place.label}</span>
            <span className="mt-0.5 block text-[15px] text-white/90">{shot.caption}</span>
          </p>
        </div>
      </div>

      {/* The places, as pictures. */}
      <div
        ref={rail}
        role="group"
        aria-label="Places on the estate"
        className="relative mx-auto mt-3 flex max-w-[1624px] gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {PLACES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={i === at.place}
            onClick={() => show({ place: i, shot: 0 })}
            className={`relative h-[84px] w-[124px] shrink-0 overflow-hidden rounded-xl border-2 text-left transition-opacity lg:w-auto lg:flex-1 ${
              i === at.place ? "border-white" : "border-transparent opacity-65 hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${LIB}/${p.cover}-t.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-2 pb-1.5 pt-5 text-[13px] font-semibold leading-tight">
              {p.label}
            </span>
          </button>
        ))}
      </div>

      <p className={`${wrap} mt-3 text-xs text-white/55`}>
        Artist&rsquo;s impressions. Final layout, buildings and planting may differ.
      </p>
    </section>
  );
}
