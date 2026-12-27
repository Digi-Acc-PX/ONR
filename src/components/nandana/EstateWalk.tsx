"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Map as MapIcon, Pause, Play } from "lucide-react";
import { LIB, Photo } from "./Photo";
import { Film, prefersStill, type ClipName } from "./Film";
import { h2, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface Shot {
  k: string;
  caption: string;
  film?: ClipName;
}

/** `pin` is where the place sits on the top view, in percent. */
interface Place {
  id: string;
  label: string;
  /** Picture used for this place in the row below the stage. */
  cover: string;
  pin?: { x: number; y: number; label: string };
  shots: Shot[];
}

const MAP = "map";

const PLACES: Place[] = [
  {
    id: "sky",
    cover: "sky-clouds",
    label: "From the sky",
    shots: [
      { k: MAP, caption: "Tap a marker on the plan to go there." },
      { k: "sky-clouds", caption: "Through the clouds", film: "clouds" },
      { k: "sky-morning", caption: "A clear morning over the estate" },
      { k: "sky-golden", caption: "Golden hour" },
      { k: "sky-night", caption: "After dark" },
    ],
  },
  {
    id: "gate",
    cover: "gate",
    label: "The gate",
    shots: [
      { k: "arrive", caption: "Driving in", film: "arrive" },
      { k: "gate", caption: "The entry gateway" },
      { k: "lane", caption: "A 30 ft internal lane" },
    ],
  },
  {
    id: "avenue",
    cover: "boulevard",
    label: "The avenue",
    pin: { x: 40.7, y: 46, label: "Avenue" },
    shots: [
      { k: "boulevard", caption: "The jacaranda boulevard" },
      { k: "spine", caption: "The 50 ft central avenue" },
      { k: "mist", caption: "Early mist on the avenue", film: "morning" },
      { k: "cycling", caption: "Cycling the boulevard" },
      { k: "walkers", caption: "A morning walk" },
    ],
  },
  {
    id: "parks",
    cover: "park-gazebo",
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
    cover: "plot",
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
    cover: "cottage-west",
    label: "The cottage",
    pin: { x: 82.6, y: 39.4, label: "Cottage" },
    shots: [
      { k: "cottage-west", caption: "A west-facing cottage. Building one is optional." },
      { k: "cottage-east", caption: "An east-facing cottage" },
      { k: "living", caption: "The living room opens to the lawn" },
      { k: "veranda", caption: "Morning on the veranda" },
      { k: "swing", caption: "An afternoon on the swing", film: "swing" },
      { k: "terrace", caption: "Sunset from the upper terrace" },
    ],
  },
  {
    id: "club",
    cover: "pool-twilight",
    label: "Clubhouse",
    pin: { x: 55.8, y: 80.8, label: "Clubhouse" },
    shots: [
      { k: "club-aerial", caption: "The planned clubhouse and courts" },
      { k: "pool-day", caption: "The pool by day" },
      { k: "pool-twilight", caption: "The pool at dusk" },
      { k: "dining", caption: "Open-air dining" },
      { k: "lawn", caption: "The clubhouse lawn and pool", film: "pool" },
    ],
  },
  {
    id: "play",
    cover: "pickleball",
    label: "Play",
    pin: { x: 48.9, y: 91, label: "Courts" },
    shots: [
      { k: "courts", caption: "Pickleball and box cricket" },
      { k: "pickleball", caption: "An evening game" },
      { k: "skating", caption: "The skating rink" },
      { k: "barefoot", caption: "Barefoot on the grass", film: "garden" },
      { k: "cricket", caption: "Cricket on your own lawn" },
    ],
  },
  {
    id: "evenings",
    cover: "bonfire",
    label: "Evenings",
    shots: [
      { k: "bonfire", caption: "A fire on the lawn" },
      { k: "theatre", caption: "The open-air theatre" },
      { k: "stars", caption: "A sky you can see" },
      { k: "family", caption: "Three generations on the steps" },
    ],
  },
];

const STILL_MS = 3400;
const FILM_MS = 6000;

const arrow =
  "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70 disabled:hidden sm:h-12 sm:w-12";

export function EstateWalk() {
  const [at, setAt] = useState({ place: 1, shot: 0 }); // Opens at the gate.
  const [touring, setTouring] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [still, setStill] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const press = useRef<number | null>(null);
  const place = PLACES[at.place];
  const shot = place.shots[at.shot];
  const onPlan = shot.k === MAP;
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
    const timer = setTimeout(
      () => {
        setAt((now) => {
          const shots = PLACES[now.place].shots;
          if (now.shot + 1 < shots.length) return { place: now.place, shot: now.shot + 1 };
          const nextPlace = (now.place + 1) % PLACES.length;
          // The plan is for tapping, so the tour starts after it.
          return { place: nextPlace, shot: PLACES[nextPlace].shots[0].k === MAP ? 1 : 0 };
        });
      },
      shot.film ? FILM_MS : STILL_MS
    );
    return () => clearTimeout(timer);
  }, [touring, onScreen, at, shot.film]);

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

  const goPlace = (id: string) => show({ place: PLACES.findIndex((p) => p.id === id), shot: 0 });

  const startTour = () => {
    if (touring) return setTouring(false);
    if (onPlan) setAt({ place: 0, shot: 1 });
    setTouring(true);
    nandanaTrack("InteractiveIntent", { action: "estate_tour" });
    stage.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pins = PLACES.filter((p) => p.pin);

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
        className="relative mt-4 aspect-[4/5] sm:mt-6 max-h-[calc(100svh-184px)] w-full scroll-mt-28 touch-pan-y select-none overflow-hidden bg-[#0C1C13] landscape:aspect-auto landscape:h-[min(84svh,860px)] landscape:max-h-none"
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
        {onPlan ? (
          <div key={MAP} className="nandana-fade absolute inset-0 flex items-center justify-center pb-20 landscape:pb-0">
            <div className="relative aspect-[1120/1040] w-full landscape:ml-auto landscape:mr-[max(2rem,calc(50%-600px))] landscape:h-[94%] landscape:w-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${LIB}/estate-map.jpg`}
                alt="Plan of the estate seen from directly above"
                loading="lazy"
                draggable={false}
                className="h-full w-full rounded-lg"
              />
              {pins.map((p) => (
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
            <Photo k={shot.k} alt={shot.caption} className={shot.film || still ? "" : "nandana-zoom"} />
            {shot.film && !still && <Film name={shot.film} active={onScreen} />}
          </div>
        )}

        {/* How far through this place you are. */}
        {!onPlan && (
          <div aria-hidden="true" className="absolute inset-x-4 top-3 flex gap-1.5 sm:inset-x-8">
            {place.shots.map((s, i) =>
              s.k === MAP ? null : (
                <span key={s.k} className={`h-[3px] flex-1 rounded-full ${i <= at.shot ? "bg-white" : "bg-white/35"}`} />
              )
            )}
          </div>
        )}

        <button type="button" aria-label="Previous picture" disabled={atStart} onClick={() => step(-1)} className={`left-3 sm:left-6 ${arrow}`}>
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button type="button" aria-label="Next picture" disabled={atEnd} onClick={() => step(1)} className={`right-3 sm:right-6 ${arrow}`}>
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Where you are on the plan. */}
        {!onPlan && (
          <div className="absolute right-4 top-7 z-10 sm:right-8">
            <button
              type="button"
              onClick={() => show({ place: 0, shot: 0 })}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-black/50 px-4 text-[13px] font-semibold text-white backdrop-blur-sm hover:bg-black/70 lg:hidden"
            >
              <MapIcon className="h-4 w-4" />
              Plan
            </button>
            <div className="relative hidden aspect-[1120/1040] w-[210px] overflow-hidden rounded-xl border-2 border-white/80 shadow-xl lg:block">
              <button type="button" aria-label="Open the plan" onClick={() => show({ place: 0, shot: 0 })} className="absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${LIB}/estate-map.jpg`} alt="" loading="lazy" className="h-full w-full" />
              </button>
              {pins.map((p) => {
                const here = p.id === place.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Go to ${p.label}`}
                    onClick={() => goPlace(p.id)}
                    style={{ left: `${p.pin!.x}%`, top: `${p.pin!.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white transition-all ${
                      here ? "h-6 w-6 animate-pulse bg-[#D3922A]" : "h-3.5 w-3.5 bg-[#0B71A2] hover:h-5 hover:w-5"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}

        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4 pt-16 sm:px-8 sm:pb-6 ${
            onPlan ? "" : "bg-gradient-to-t from-black/80 to-transparent"
          }`}
        >
          <div className="mx-auto max-w-[1200px]">
            {onPlan ? (
              <p className="max-w-[18ch] text-[clamp(1.25rem,2.6vw,2.25rem)] font-semibold leading-tight landscape:mb-[20%]">
                Tap a marker to go there.
              </p>
            ) : (
              <p aria-live="polite">
                <span className="block text-[clamp(1.6rem,3.4vw,2.75rem)] font-semibold leading-tight">
                  {place.label}
                </span>
                <span className="mt-0.5 block text-[15px] text-white/90">{shot.caption}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* The places, as pictures. */}
      <div
        ref={rail}
        role="group"
        aria-label="Places on the estate"
        className="relative mx-auto mt-3 flex max-w-[1264px] gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden"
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
