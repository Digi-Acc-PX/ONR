"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Play, Volume2, X } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { CLIPS } from "./Photo";
import { useOpenWeekend } from "./useOpenWeekend";
import { btnPrimary, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface NandanaHeroStageProps {
  heroImage?: string;
  heroVideoUrl?: string;
  headline?: string;
  subheadline?: string;
  filmVideoUrl?: string;
}

/** Pictures the page ships with. A picture uploaded in the CMS replaces the cloud film. */
const BUILT_IN_PICTURES = "/media/nandana/";

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

const DEFAULT_HEADLINE = "Stay Rooted in Nature. Relive the G(olden) Days.";
const DEFAULT_SUBHEADLINE =
  "Clean morning air, soil under bare feet, and 80% of your plot left open. 4 km off NH-44, near Shadnagar.";

export function NandanaHeroStage({
  heroImage,
  heroVideoUrl,
  headline,
  subheadline,
  filmVideoUrl,
}: NandanaHeroStageProps) {
  const { scrollToBooking } = useNandanaExperience();
  const openWeekend = useOpenWeekend();
  const [cloudFilm, setCloudFilm] = useState(false);
  const [filmRolling, setFilmRolling] = useState(false);
  const [cinemaOpen, setCinemaOpen] = useState(false);

  const customImage = heroImage && !heroImage.startsWith(BUILT_IN_PICTURES) ? heroImage : "";

  const ytId = heroVideoUrl ? extractYouTubeId(heroVideoUrl) : null;
  const isMp4 = Boolean(heroVideoUrl && /\.(mp4|webm|mov)(\?.*)?$/i.test(heroVideoUrl));

  const activeFilmUrl = filmVideoUrl || heroVideoUrl || "";
  const filmYtId = activeFilmUrl ? extractYouTubeId(activeFilmUrl) : null;

  const useCloudFilm = !ytId && !isMp4 && !customImage;

  useEffect(() => {
    if (useCloudFilm && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCloudFilm(true);
    }
  }, [useCloudFilm]);

  function handleOpenCinema() {
    setCinemaOpen(true);
    nandanaTrack("InteractiveIntent", { action: "open_60s_daylight_film" });
  }

  const rawHeadline = headline?.trim() || "";
  const isLegacyHeadline =
    !rawHeadline ||
    rawHeadline === "When was the last time your family walked barefoot on real earth?";
  const resolvedHeadline = isLegacyHeadline ? DEFAULT_HEADLINE : rawHeadline;

  const rawSubheadline = subheadline?.trim() || "";
  const isLegacySubheadline =
    !rawSubheadline ||
    rawSubheadline.startsWith("Clean morning air, barefoot soil, family picnics") ||
    rawSubheadline.startsWith("Meet Nandana — a 60-acre compound-walled estate");
  const resolvedSubheadline = isLegacySubheadline ? DEFAULT_SUBHEADLINE : rawSubheadline;

  return (
    <>
      <section
        id="top"
        data-cms-section="hero"
        className="relative flex flex-col bg-[#0F2A1E] landscape:min-h-[calc(100svh-4rem)] landscape:justify-end"
      >
        {/* The estate seen through the clouds. Above the words on an upright phone. */}
        <div className="relative aspect-[3/2] w-full overflow-hidden landscape:absolute landscape:inset-0 landscape:aspect-auto">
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
            <>
              <Image
                src={customImage || `${CLIPS}/clouds-poster.jpg`}
                alt="NANDANA seen from above, through morning clouds"
                fill
                unoptimized
                priority
                data-cms-field="hero.image"
                className="object-cover"
              />
              {cloudFilm && (
                <video
                  ref={(v) => {
                    if (!v) return;
                    v.muted = true;
                    if (!v.ended) void v.play().catch(() => {});
                  }}
                  src={`${CLIPS}/clouds.mp4`}
                  muted
                  playsInline
                  autoPlay
                  aria-hidden="true"
                  onPlaying={() => setFilmRolling(true)}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    filmRolling ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
            </>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0F2A1E] to-transparent landscape:hidden"
          />
        </div>

        {/* Shade only where the words sit, so the picture keeps its colour. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] hidden landscape:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,20,13,0) 28%, rgba(8,20,13,0.6) 66%, rgba(8,20,13,0.92) 100%), linear-gradient(90deg, rgba(8,20,13,0.5) 0%, rgba(8,20,13,0) 70%)",
          }}
        />

        <div className={`relative z-[2] ${wrap} pb-24 pt-3 sm:pt-6 md:pb-10 landscape:pt-20 short:pt-6`}>
          <h1
            data-cms-field="hero.headline"
            className="max-w-[1000px] text-[1.75rem] font-semibold leading-[1.1] sm:text-[clamp(2.25rem,4.8vw,4rem)] tracking-[-0.015em] text-white [text-wrap:balance]"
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
            className="mt-3 max-w-[54ch] sm:mt-5 text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-white/90"
          >
            {resolvedSubheadline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mt-7">
            {/* Phones have this button in the bottom bar already. */}
            <span className="hidden md:inline-flex">
              <button type="button" onClick={() => scrollToBooking("hero_reserve_slot")} className={btnPrimary}>
                Book a visit
              </button>
            </span>
            <button
              type="button"
              onClick={() => openWeekend(true, "hero")}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/60 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Volume2 className="h-4 w-4" />
              Spend a weekend here
            </button>
            {filmYtId && (
              <button
                type="button"
                onClick={handleOpenCinema}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white/85 hover:text-white"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch the film
              </button>
            )}
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-white/25 pt-5 text-sm font-medium text-white/90 sm:flex sm:flex-wrap sm:justify-between">
            <li>60 Acres</li>
            <li>~4 Cottages per Acre</li>
            <li>Eadulapally</li>
            <li>4 km off NH-44</li>
          </ul>
        </div>
      </section>

      {cinemaOpen && filmYtId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="NANDANA film"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-[#08140D]/95 p-4"
        >
          <div className="aspect-video w-full max-w-[960px]">
            <iframe
              className="h-full w-full border-0"
              src={`https://www.youtube.com/embed/${filmYtId}?autoplay=1&rel=0`}
              title="NANDANA film"
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
            />
          </div>
          <button
            type="button"
            onClick={() => setCinemaOpen(false)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#14231B]"
          >
            <X className="h-4 w-4" />
            Close
          </button>
        </div>
      )}
    </>
  );
}
