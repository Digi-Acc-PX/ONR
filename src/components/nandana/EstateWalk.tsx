"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Photo } from "./Photo";
import { useNandanaContent } from "./content";
import { photoSrc } from "@/lib/site-content/photo";
import { prefersStill } from "./motion";
import { useNandanaAudio, type SoundScene } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { h2, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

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
  const { estate } = useNandanaContent();
  const PLACES = estate.places;
  const place = PLACES[at.place];
  const shot = place.pictures[at.shot];
  const atStart = at.place === 0 && at.shot === 0;
  const atEnd = at.place === PLACES.length - 1 && at.shot === place.pictures.length - 1;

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
    if (onScreen && !weekendOpen) follow(place.sound as SoundScene);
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
        if (now.shot + 1 < PLACES[now.place].pictures.length) return { place: now.place, shot: now.shot + 1 };
        return { place: (now.place + 1) % PLACES.length, shot: 0 };
      });
    }, SHOT_MS);
    return () => clearTimeout(timer);
  }, [touring, onScreen, at, PLACES]);

  const show = (next: { place: number; shot: number }) => {
    setTouring(false);
    setAt(next);
    if (next.place !== at.place) {
      nandanaTrack("InteractiveIntent", { action: "estate_walk", place: PLACES[next.place].label });
    }
  };

  const step = (by: 1 | -1) => {
    if (by === 1 ? atEnd : atStart) return;
    const s = at.shot + by;
    if (s >= 0 && s < place.pictures.length) show({ place: at.place, shot: s });
    else if (by === 1) show({ place: at.place + 1, shot: 0 });
    else show({ place: at.place - 1, shot: PLACES[at.place - 1].pictures.length - 1 });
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
        <h2 className={`${h2} !text-white`}>{estate.title}</h2>
        <button
          type="button"
          onClick={startTour}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-white px-4 sm:px-6 text-sm font-semibold text-[#14231B] transition-colors hover:bg-[#E8EEE6]"
        >
          {touring ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
          {touring ? estate.pauseButton : <span className="sm:hidden">{estate.tourShortButton}</span>}
          {!touring && <span className="hidden sm:inline">{estate.tourButton}</span>}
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
        <div key={`${at.place}-${at.shot}`} className="nandana-fade absolute inset-0">
          <Photo k={shot.photo} alt={shot.caption} className={still ? "" : "nandana-zoom"} />
        </div>

        {/* How far through this place you are. */}
        <div aria-hidden="true" className="absolute inset-x-4 top-3 flex gap-1.5 sm:inset-x-8">
          {place.pictures.map((_, i) => (
            <span key={i} className={`h-[3px] flex-1 rounded-full ${i <= at.shot ? "bg-white" : "bg-white/35"}`} />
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
            key={i}
            type="button"
            aria-pressed={i === at.place}
            onClick={() => show({ place: i, shot: 0 })}
            className={`relative h-[84px] w-[124px] shrink-0 overflow-hidden rounded-xl border-2 text-left transition-opacity lg:w-auto lg:flex-1 ${
              i === at.place ? "border-white" : "border-transparent opacity-65 hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoSrc(p.cover, "t")} alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-2 pb-1.5 pt-5 text-[13px] font-semibold leading-tight">
              {p.label}
            </span>
          </button>
        ))}
      </div>

      <p className={`${wrap} mt-3 text-xs text-white/55`}>
        {estate.note}
      </p>
    </section>
  );
}
