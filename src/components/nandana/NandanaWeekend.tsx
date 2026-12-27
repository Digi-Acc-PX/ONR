"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Plus, Volume2, VolumeX } from "lucide-react";
import { type SoundScene, useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { btnPrimary, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface Moment {
  day: string;
  time: string;
  title: string;
  copy: string;
  /** What the same hour tends to look like back home. */
  city: string;
  image: string;
  /** Keeps the subject in frame when the picture is cropped tall on phones. */
  focus: string;
  sound: SoundScene;
  /** Saved into the visit request when the visitor picks this moment. */
  keep?: string;
}

const MOMENTS: Moment[] = [
  {
    day: "Friday",
    time: "6:30 pm",
    title: "Leave the highway. Breathe out.",
    copy: "Turn off NH-44. Four kilometres later, roll the windows down as 110 Kadamba avenue trees and the evening breeze bring your family in.",
    city: "The same red signal, for the third time.",
    image: "/media/nandana/hero-entrance.jpg",
    focus: "62% 50%",
    sound: "evening_dusk",
  },
  {
    day: "Saturday",
    time: "6:30 am",
    title: "Coffee before anyone calls.",
    copy: "Wake to birdsong instead of traffic. Filter coffee on a shaded veranda, then bare feet on real soil.",
    city: "An alarm, and a truck reversing under the window.",
    image: "/media/nandana/gallery-veranda.jpg",
    focus: "55% 50%",
    sound: "morning_birds",
    keep: "Parents’ Slow Mornings",
  },
  {
    day: "Saturday",
    time: "8:00 am",
    title: "Breakfast starts in your garden.",
    copy: "Pick coriander, tangy gongura and tomatoes from your own beds. Keep native cows or country hens, if you would like to.",
    city: "Vegetables arrive in a plastic bag, ordered on a phone.",
    image: "/media/nandana/gallery-garden-harvest.jpg",
    focus: "34% 50%",
    sound: "garden_breeze",
    keep: "Organic Kitchen Garden",
  },
  {
    day: "Saturday",
    time: "10:30 am",
    title: "The children are outside. All of them.",
    copy: "Cycling down traffic-free 30 ft lanes, climbing trees, playing barefoot in Isuka Tinnelu sand pits.",
    city: "A tablet, because there is nowhere safe to send them.",
    image: "/media/nandana/gallery-family-cycling.jpg",
    focus: "62% 50%",
    sound: "morning_birds",
    keep: "Screen-Free Childhood",
  },
  {
    day: "Saturday",
    time: "12:30 pm",
    title: "Cook what you just picked.",
    copy: "At the planned Garden Kitchen, visiting families pick fresh vegetables straight from the beds, whether they own a plot or are here for the first time.",
    city: "Forty minutes waiting for a table at the mall.",
    image: "/media/nandana/garden-kitchen.jpg",
    focus: "58% 50%",
    sound: "garden_breeze",
    keep: "Live Garden Kitchen",
  },
  {
    day: "Saturday",
    time: "5:00 pm",
    title: "A swim, then a match.",
    copy: "The planned 36,000 sq. ft. clubhouse has a bio-swimming pool, box cricket, 2 pickleball courts, a skating rink and an open-air theatre.",
    city: "Four walls, waiting for the day to cool down.",
    image: "/media/nandana/clubhouse-aerial.jpg",
    focus: "32% 50%",
    sound: "water_calm",
    keep: "Bio-Pool & Sunset Plunge",
  },
  {
    day: "Saturday",
    time: "7:30 pm",
    title: "A long table, and nobody in a hurry.",
    copy: "Dinner in the open air, with grandparents, children and friends passing the same dishes.",
    city: "Dinner in front of a screen, everyone at a different time.",
    image: "/media/nandana/open-dining.jpg",
    focus: "45% 50%",
    sound: "evening_dusk",
  },
  {
    day: "Saturday",
    time: "9:30 pm",
    title: "A fire on your own lawn.",
    copy: "Chairs pulled close, stars overhead, and 800 sq. yd. of open earth around you.",
    city: "The neighbour’s television, through the wall.",
    image: "/media/nandana/gallery-bonfire.jpg",
    focus: "38% 50%",
    sound: "evening_dusk",
    keep: "Bonfire & Star-Gazing Lawn",
  },
];

const stageHeight = "lg:h-[calc(100svh-4rem)]";

export function NandanaWeekend() {
  const { isPlaying, playScene, syncIfPlaying, toggle } = useNandanaAudio();
  const { sanctuaryPrefs, toggleLifestyleChip, scrollToBooking } = useNandanaExperience();
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const momentRefs = useRef<Array<HTMLLIElement | null>>([]);
  const returnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The moment crossing the middle of the screen is the one being lived.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.moment));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    momentRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = returnRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setLeaving(entry.isIntersecting),
      { threshold: 0.45 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    syncIfPlaying(MOMENTS[active].sound);
  }, [active, syncIfPlaying]);

  const toggleSound = () => {
    if (isPlaying) toggle();
    else playScene(MOMENTS[active].sound);
    nandanaTrack("InteractiveIntent", { action: "weekend_sound", on: !isPlaying });
  };

  const goTo = (index: number) => {
    momentRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" });
    nandanaTrack("InteractiveIntent", {
      action: "weekend_jump",
      moment: `${MOMENTS[index].day} ${MOMENTS[index].time}`,
    });
  };

  const soundButton = (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={isPlaying}
      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/45 bg-[#08140D]/50 px-5 text-sm font-semibold text-white transition-colors hover:border-white"
    >
      {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      {isPlaying ? "Sound is on" : "Turn on the sound"}
    </button>
  );

  return (
    <section id="weekend" data-cms-section="weekend" className="scroll-mt-16 bg-[#08140D] text-white">
      <div className={`flex flex-wrap items-end justify-between gap-6 py-12 sm:py-16 ${wrap}`}>
        <div>
          <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.015em] [text-wrap:balance]">
            Spend one weekend here
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-white/80">
            From Friday evening to Sunday evening, one hour at a time. Scroll slowly.
          </p>
        </div>
        {soundButton}
      </div>

      <div className="relative">
        {/* Wide screens: the picture holds still while the hours scroll over it. */}
        <div className={`sticky top-16 hidden overflow-hidden lg:block ${stageHeight}`}>
          {MOMENTS.map((moment, index) => (
            <Image
              key={moment.image}
              src={moment.image}
              alt=""
              fill
              unoptimized
              className={`object-cover transition-[opacity,transform] duration-[1400ms] ease-out motion-reduce:transition-none ${
                index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
              }`}
            />
          ))}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,20,13,0.92) 0%, rgba(8,20,13,0.72) 30%, rgba(8,20,13,0) 58%)",
            }}
          />
          <nav
            aria-label="Hours of the weekend"
            className="absolute right-5 top-1/2 flex -translate-y-1/2 flex-col items-stretch gap-0.5 rounded-2xl bg-[#08140D]/70 p-2 backdrop-blur-sm"
          >
            {MOMENTS.map((moment, index) => (
              <button
                key={moment.image}
                type="button"
                aria-current={index === active ? "step" : undefined}
                onClick={() => goTo(index)}
                className={`rounded-lg px-3 py-1.5 text-right text-xs font-semibold tabular-nums transition-colors ${
                  index === active ? "bg-white text-[#14231B]" : "text-white/75 hover:text-white"
                }`}
              >
                {moment.day.slice(0, 3)} {moment.time}
              </button>
            ))}
          </nav>
          <div className="absolute bottom-6 right-44">{soundButton}</div>
        </div>

        <ol className="relative lg:-mt-[calc(100svh-4rem)]">
          {MOMENTS.map((moment, index) => {
            const kept = moment.keep ? sanctuaryPrefs.includes(moment.keep) : false;
            return (
              <li
                key={moment.image}
                data-moment={index}
                ref={(node) => {
                  momentRefs.current[index] = node;
                }}
                className="pointer-events-none pb-14 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:pb-0"
              >
                <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:hidden">
                  <Image
                    src={moment.image}
                    alt={moment.title}
                    fill
                    unoptimized
                    className="object-cover"
                    style={{ objectPosition: moment.focus }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#08140D] to-transparent"
                  />
                </div>

                <div className={`relative w-full ${wrap}`}>
                  <div className="pointer-events-auto -mt-16 lg:mt-0 lg:max-w-[400px]">
                    <p className="flex items-baseline gap-3 tabular-nums">
                      <span className="text-[clamp(3rem,6vw,4.5rem)] font-light leading-none tracking-[-0.03em]">
                        {moment.time}
                      </span>
                      <span className="text-base text-white/75">{moment.day}</span>
                    </p>
                    <h3 className="mt-4 text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-[1.15] [text-wrap:balance]">
                      {moment.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-white/90">{moment.copy}</p>

                    <p className="mt-6 border-t border-white/20 pt-4 text-sm leading-relaxed text-[#BEC4C1]">
                      Same hour in the city: {moment.city}
                    </p>

                    {moment.keep && (
                      <button
                        type="button"
                        aria-pressed={kept}
                        onClick={() => {
                          toggleLifestyleChip(moment.keep!);
                          nandanaTrack("InteractiveIntent", {
                            action: "weekend_keep",
                            moment: moment.keep,
                          });
                        }}
                        className={`mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                          kept
                            ? "border-white bg-white text-[#14231B]"
                            : "border-white/45 text-white hover:border-white"
                        }`}
                      >
                        {kept ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        {kept ? "Added to my visit" : "Add to my visit"}
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Sunday evening: the colour leaves with you. */}
      <div ref={returnRef} className="relative flex min-h-[calc(100svh-4rem)] items-end overflow-hidden">
        <Image
          src="/media/nandana/hero-entrance.jpg"
          alt="The Nandana gate, on the way out"
          fill
          unoptimized
          className={`object-cover transition-[filter] duration-[3200ms] ease-in-out motion-reduce:transition-none ${
            leaving ? "brightness-[0.55] grayscale" : "brightness-100 grayscale-0"
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08140D] via-[#08140D]/70 to-[#08140D]/10"
        />
        <div className={`relative w-full pb-28 pt-40 md:pb-16 ${wrap}`}>
          <h3 className="max-w-[18ch] text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.015em] [text-wrap:balance]">
            Sunday, 6 pm. Time to head back.
          </h3>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-white/90">
            Tomorrow it is traffic, lifts and screens again. Or stay into Monday, work with the trees
            outside your window, and leave when you are ready. Estate care looks after the grounds
            from Monday to Friday.
          </p>
          <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-white/70">
            Fifteen resort weekends a year at ₹20,000 each is ₹3 lakh gone every year, on places you
            never own.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={() => scrollToBooking("weekend_return")} className={btnPrimary}>
              Visit this Saturday
            </button>
            <button
              type="button"
              onClick={() => goTo(0)}
              className="min-h-[44px] text-sm font-semibold text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              Live the weekend again
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
