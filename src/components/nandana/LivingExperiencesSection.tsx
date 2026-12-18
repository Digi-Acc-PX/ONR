"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Volume2 } from "lucide-react";
import { type SoundScene, useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface ExperienceTab {
  label: string;
  tabTitle: string;
  kicker: string;
  title: string;
  desc: string;
  strip: string;
  mediaUrl: string;
  sound: SoundScene;
}

const SIX_WAYS: ExperienceTab[] = [
  {
    label: "Screen-Free Childhood",
    tabTitle: "1. Screen-Free Childhood",
    kicker: "10:30 AM Barefoot Play",
    title: "Mud on their feet, Isuka Tinnelu sand pits, and zero tablet glare.",
    desc: "Give your children the outdoor childhood you still talk about—cycling down traffic-free 30 ft lanes, climbing trees, and playing barefoot on natural grass.",
    strip:
      "Traditional Isuka Tinnelu Sand Pits · Traffic-Free Internal Lanes · 800 Sq. Yd. Play Lawn",
    mediaUrl: "/media/nandana/sports-courts.jpg",
    sound: "garden_breeze",
  },
  {
    label: "Planting Earth & Native Dairy",
    tabTitle: "2. Planting Earth & Native Dairy",
    kicker: "8:00 AM Harvest Walk",
    title: "Your grocery list starts with a barefoot walk in your garden.",
    desc: "Grow fresh coriander, tangy gongura, tomatoes, and seasonal fruit trees—with the freedom to nurture native cows or country hens for an honest, earth-rooted lifestyle.",
    strip:
      "80% Open Living Earth · Organic Kitchen Beds · Option to Nurture Native Cows & Hens",
    mediaUrl: "/media/nandana/single-plot-1000-concept.jpg",
    sound: "garden_breeze",
  },
  {
    label: "Parents’ Slow Mornings",
    tabTitle: "3. Parents’ Slow Mornings",
    kicker: "6:30 AM Porch Light",
    title: "Filter coffee on a shaded veranda under 1,585+ planned trees.",
    desc: "Wake up to birdsong instead of traffic. Walk barefoot on real soil, pause under the preserved Heritage Banyan node, and breathe unfiltered countryside air.",
    strip: "Barefoot Walk · Heritage Banyan Focal Node · Rainwater Harvesting Lanes",
    mediaUrl: "/media/nandana/canopy-house.jpg",
    sound: "morning_birds",
  },
  {
    label: "Bio-Pool & Sunset Plunge",
    tabTitle: "4. Bio-Pool & Sunset Plunge",
    kicker: "5:00 PM Clubhouse Glow",
    title: "Bio-swimming pool evenings, pickleball matches, and open skies.",
    desc: "Gather at the planned 36,000 sq. ft. (200' × 180') clubhouse featuring a bio-swimming pool, box cricket, 2 pickleball courts, skating rink, and open-air theatre.",
    strip: "Planned 200’ × 180’ Clubhouse · Bio-Swimming Pool · 2 Pickleball Courts & Box Cricket",
    mediaUrl: "/media/nandana/plunge-pool.jpg",
    sound: "water_calm",
  },
  {
    label: "Live Garden Kitchen",
    tabTitle: "5. Live Garden Kitchen",
    kicker: "12:30 PM Pluck-and-Cook",
    title: "Complimentary organic produce for every visiting family.",
    desc: "At Nandana’s signature planned Garden Kitchen, visiting families—whether they own a plot or are visiting for the first time—can pluck fresh vegetables straight from the beds.",
    strip: "Signature Garden Kitchen · Open Family Dining · Stay Rooms & VIP Lounge",
    mediaUrl: "/media/nandana/garden-kitchen.jpg",
    sound: "morning_birds",
  },
  {
    label: "WFH & NRI 2-Day Sanctuary",
    tabTitle: "6. WFH & NRI 2-Day Sanctuary",
    kicker: "Friday to Monday Rhythm",
    title: "Zero-traffic remote workdays—and flexible hosting whenever you choose.",
    desc: "Take weekday calls overlooking trees just 4 km off NH-44 (51 min to RGIA Airport), or explore occasional curated weekend stays subject to community guidelines.",
    strip: "51 Min to RGIA Airport · Swiggy & Hospital Minutes Away · Optional Weekend Hosting",
    mediaUrl: "/media/nandana/open-dining.jpg",
    sound: "evening_dusk",
  },
];

interface LivingExperiencesSectionProps {
  galleryImages?: Array<{ url: string; alt?: string }>;
}

export function LivingExperiencesSection({ galleryImages }: LivingExperiencesSectionProps) {
  const { playScene, syncIfPlaying, isPlaying, scene } = useNandanaAudio();
  const { addSanctuaryPref, scrollToBooking } = useNandanaExperience();
  const [activeIdx, setActiveIdx] = useState(2);

  const current = SIX_WAYS[activeIdx];
  const currentImage = galleryImages?.[activeIdx]?.url || current.mediaUrl;
  const soundActive = isPlaying && scene === current.sound;

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    const chosen = SIX_WAYS[idx];
    syncIfPlaying(chosen.sound);
    addSanctuaryPref(chosen.label);
    nandanaTrack("InteractiveIntent", {
      action: "six_experiences_tab",
      experience: chosen.label,
    });
  };

  return (
    <section
      id="six-ways"
      data-cms-section="six_ways"
      className="border-t border-[#12432E]/15 bg-[#FAF8F4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
              Six Ways Life Feels Different Here
            </p>
            <h2 className="mt-1.5 max-w-[19ch] font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
              We don’t sell square yards.{" "}
              <span className="italic text-[#12432E]">
                We give your family back its weekends.
              </span>
            </h2>
          </div>

          <p className="m-0 max-w-[38ch] text-sm leading-relaxed text-[#283B32]">
            Select any experience below to preview how your family spends Saturday and Sunday—and
            add it to your personalized site visit brief.
          </p>
        </div>

        {/* 6 Experience Tabs */}
        <div className="mt-5 flex flex-wrap gap-2" role="tablist">
          {SIX_WAYS.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => handleSelect(idx)}
              className={`min-h-[42px] rounded-lg border px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                activeIdx === idx
                  ? "border-[#12432E] bg-[#12432E] text-white"
                  : "border-[#12432E]/25 bg-white text-[#101C16] hover:border-[#12432E]"
              }`}
            >
              {item.tabTitle}
            </button>
          ))}
        </div>

        {/* Showcase Card */}
        <div className="mt-5 grid overflow-hidden rounded-2xl border border-[#12432E]/25 bg-white lg:grid-cols-[1.25fr_0.85fr]">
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
            <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#07547A]">
              {current.kicker}
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-cormorant)] text-[clamp(1.42rem,2.4vw,2rem)] font-medium leading-[1.16] text-[#101C16]">
              {current.title}
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#283B32]">{current.desc}</p>

            <div className="mt-3.5 rounded-lg border border-[#12432E]/15 bg-[#F3EFE7] px-3.5 py-3 text-[13px] font-semibold text-[#283B32]">
              {current.strip}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => playScene(current.sound)}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
                  soundActive
                    ? "border-[#12432E] bg-[#12432E] text-white"
                    : "border-[#12432E] bg-[#EFF5F0] text-[#0B2C1D] hover:bg-[#DFECE3]"
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                Hear This Moment
              </button>

              <button
                type="button"
                onClick={() => scrollToBooking("six_walk_this")}
                className="text-sm font-bold text-[#07547A] hover:underline"
              >
                Walk This Experience This Weekend &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
