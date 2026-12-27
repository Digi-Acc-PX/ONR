"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Play, Volume2, X } from "lucide-react";
import { useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { btnPrimary, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface NandanaHeroStageProps {
  heroImage?: string;
  heroVideoUrl?: string;
  headline?: string;
  subheadline?: string;
  galleryImages?: Array<{ url: string; alt?: string }>;
  filmVideoUrl?: string;
}

const DEFAULT_HERO_FRAMES = [
  {
    src: "/media/nandana/hero-entrance.jpg",
    alt: "Sunlit arrival avenue and greenery at NANDANA",
  },
  {
    src: "/media/nandana/single-plot-1000-concept.jpg",
    alt: "A 1,000 sq. yd. plot with cottage and garden at NANDANA",
  },
  {
    src: "/media/nandana/plunge-pool.jpg",
    alt: "Biophilic plunge pool and lush courtyard lawn",
  },
  {
    src: "/media/nandana/open-dining.jpg",
    alt: "Shaded open dining and orchard trail at NANDANA",
  },
];

const DEFAULT_CINEMA_FRAMES = [
  {
    img: "/media/nandana/hero-entrance.jpg",
    ch: "01 / 06 · 7:15 AM Arrival",
    txt: "Turn off NH-44. The first thing you notice is silence.",
  },
  {
    img: "/media/nandana/gallery-jacaranda-boulevard.jpg",
    ch: "02 / 06 · 7:45 AM Avenue",
    txt: "1,585+ planned avenue trees and open morning sky.",
  },
  {
    img: "/media/nandana/canopy-house.jpg",
    ch: "03 / 06 · 9:00 AM Lawn",
    txt: "Cool dew on natural grass while breakfast comes from your garden.",
  },
  {
    img: "/media/nandana/sports-courts.jpg",
    ch: "04 / 06 · 10:30 AM Childhood",
    txt: "Isuka Tinnelu sand pits and barefoot play—not screens.",
  },
  {
    img: "/media/nandana/garden-kitchen.jpg",
    ch: "05 / 06 · 4:30 PM Clubhouse",
    txt: "Bio-pool, pickleball, and fresh produce at the Garden Kitchen.",
  },
  {
    img: "/media/nandana/open-dining.jpg",
    ch: "06 / 06 · 6:15 PM Dusk",
    txt: "60 acres, ~4 cottages per acre—your weekend sanctuary.",
  },
];

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

const DEFAULT_HEADLINE = "Stay Rooted in Nature. Relive the G(olden) Days.";
const DEFAULT_SUBHEADLINE =
  "Clean morning air, barefoot soil, family picnics, and 80% open earth—minutes from Shadnagar, Swiggy, and Hyderabad.";

export function NandanaHeroStage({
  heroImage,
  heroVideoUrl,
  headline,
  subheadline,
  galleryImages,
  filmVideoUrl,
}: NandanaHeroStageProps) {
  const { playScene } = useNandanaAudio();
  const { scrollToBooking } = useNandanaExperience();
  const [heroIdx, setHeroIdx] = useState(0);
  const [cinemaOpen, setCinemaOpen] = useState(false);
  const [cinemaIdx, setCinemaIdx] = useState(0);

  const cmsGalleryFrames =
    galleryImages && galleryImages.length > 0
      ? galleryImages.slice(0, 4).map((g) => ({
          src: g.url,
          alt: g.alt || "NANDANA 60-acre weekend estate",
        }))
      : DEFAULT_HERO_FRAMES;

  const frames = heroImage
    ? [
        { src: heroImage, alt: "NANDANA 60-acre weekend estate" },
        ...cmsGalleryFrames.filter((f) => f.src !== heroImage),
      ].slice(0, 4)
    : cmsGalleryFrames;

  const ytId = heroVideoUrl ? extractYouTubeId(heroVideoUrl) : null;
  const isMp4 = Boolean(heroVideoUrl && /\.(mp4|webm|mov)(\?.*)?$/i.test(heroVideoUrl));

  const activeFilmUrl = filmVideoUrl || heroVideoUrl || "";
  const filmYtId = activeFilmUrl ? extractYouTubeId(activeFilmUrl) : null;

  const cinemaFrames = DEFAULT_CINEMA_FRAMES.map((frame, i) => ({
    ...frame,
    img: galleryImages?.[i]?.url || frame.img,
  }));

  useEffect(() => {
    if (ytId || isMp4 || frames.length < 2) return;
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % frames.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [frames.length, isMp4, ytId]);

  useEffect(() => {
    if (!cinemaOpen || filmYtId) return;
    const timer = setInterval(() => {
      setCinemaIdx((prev) => (prev + 1) % cinemaFrames.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [cinemaOpen, cinemaFrames.length, filmYtId]);

  function handleStepInSound() {
    playScene("evening_dusk");
    nandanaTrack("InteractiveIntent", { action: "hero_morning_sound" });
    document.getElementById("weekend")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleOpenCinema() {
    setCinemaIdx(0);
    setCinemaOpen(true);
    nandanaTrack("InteractiveIntent", { action: "open_60s_daylight_film" });
  }

  const currentCinema = cinemaFrames[cinemaIdx] || cinemaFrames[0];
  const rawHeadline = headline?.trim() || "";
  const isLegacyHeadline =
    !rawHeadline ||
    rawHeadline === "When was the last time your family walked barefoot on real earth?";
  const resolvedHeadline = isLegacyHeadline ? DEFAULT_HEADLINE : rawHeadline;

  const rawSubheadline = subheadline?.trim() || "";
  const isLegacySubheadline =
    !rawSubheadline ||
    rawSubheadline.startsWith("Meet Nandana — a 60-acre compound-walled estate");
  const resolvedSubheadline = isLegacySubheadline ? DEFAULT_SUBHEADLINE : rawSubheadline;

  return (
    <>
      <section
        id="top"
        data-cms-section="hero"
        className="relative flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-[#0F2A1E]"
      >
        <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          {ytId ? (
            <iframe
              className="pointer-events-none absolute left-1/2 top-1/2 h-[177.78%] w-[177.78%] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 scale-110 border-0"
              src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&disablekb=1`}
              title="NANDANA Aerial Daylight Reel"
              allow="autoplay; encrypted-media"
              tabIndex={-1}
            />
          ) : isMp4 && heroVideoUrl ? (
            <video
              src={heroVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover object-center"
            />
          ) : (
            frames.map((frame, i) => (
              <Image
                key={`${frame.src}-${i}`}
                src={frame.src}
                alt={frame.alt}
                fill
                unoptimized
                priority={i === 0}
                data-cms-field={i === 0 ? "hero.image" : undefined}
                className={`object-cover object-[center_42%] transition-opacity duration-[1300ms] ${
                  i === heroIdx ? "opacity-100" : "opacity-0"
                }`}
              />
            ))
          )}
        </div>

        {/* Shade only where the words sit, so the photograph keeps its colour. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,20,13,0) 30%, rgba(8,20,13,0.55) 66%, rgba(8,20,13,0.9) 100%), linear-gradient(90deg, rgba(8,20,13,0.45) 0%, rgba(8,20,13,0) 70%)",
          }}
        />

        <div className={`relative z-[2] ${wrap} pb-24 pt-24 md:pb-10`}>
          <h1
            data-cms-field="hero.headline"
            className="max-w-[1000px] text-[clamp(2.25rem,4.8vw,4rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-white [text-wrap:balance]"
          >
            {resolvedHeadline === DEFAULT_HEADLINE ? (
              <>
                Stay Rooted in Nature.
                <br />
                Relive the G(olden) Days.
              </>
            ) : (
              resolvedHeadline
            )}
          </h1>

          <p
            data-cms-field="hero.subheadline"
            className="mt-5 max-w-[54ch] text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-white/90"
          >
            {resolvedSubheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            <button type="button" onClick={() => scrollToBooking("hero_reserve_slot")} className={btnPrimary}>
              Reserve Slot
            </button>
            <button
              type="button"
              onClick={handleOpenCinema}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/50 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              60s Daylight Film
            </button>
            <button
              type="button"
              onClick={handleStepInSound}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white/85 hover:text-white"
            >
              <Volume2 className="h-4 w-4" />
              Step Into a Weekend, With Sound
            </button>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-white/25 pt-5 text-sm font-medium text-white/90 sm:flex sm:flex-wrap sm:justify-between">
            <li>60 Acres</li>
            <li>~4 Cottages per Acre</li>
            <li>Eadulapally</li>
            <li>4 km off NH-44</li>
          </ul>
        </div>
      </section>

      {/* 60s Daylight Film Modal */}
      {cinemaOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="60-second daylight film"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#FAF8F4]/97 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-[960px] overflow-hidden rounded-xl border border-[#12432E]/25 bg-white shadow-2xl">
            <div className="relative aspect-video overflow-hidden bg-[#F3EFE7]">
              {filmYtId ? (
                <iframe
                  className="h-full w-full border-0"
                  src={`https://www.youtube.com/embed/${filmYtId}?autoplay=1&rel=0`}
                  title="NANDANA Daylight Film"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                />
              ) : (
                <Image
                  src={currentCinema.img}
                  alt={currentCinema.ch}
                  fill
                  unoptimized
                  className="object-cover"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#12432E]">
                  {filmYtId ? "NANDANA Official Film" : currentCinema.ch}
                </div>
                <div className="mt-0.5 font-[family-name:var(--font-cormorant)] text-[1.38rem] font-medium text-[#101C16]">
                  {filmYtId ? "60 acres of daylight living at Eadulapally." : currentCinema.txt}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!filmYtId && (
                  <button
                    type="button"
                    onClick={() => setCinemaIdx((prev) => (prev + 1) % cinemaFrames.length)}
                    className="inline-flex min-h-[38px] items-center rounded-full border border-[#12432E]/25 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#101C16] hover:border-[#12432E]"
                  >
                    Next &rarr;
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCinemaOpen(false)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#12432E] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#0B2C1D]"
                >
                  <X className="h-3.5 w-3.5" />
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
