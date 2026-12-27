"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { SmartMedia } from "./SmartMedia";
import { isVideoUrl } from "@/lib/media/video-utils";
import { btnPrimary, wrap } from "./home-ui";
import { DEFAULT_HERO_SCENES, HOME_OWN, type HeroScene, type HomeOwn } from "@/lib/site-content/areas/home";

export type { HeroScene };

export { DEFAULT_HERO_SCENES };

interface CinematicHeroShowcaseProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  primaryImage?: string;
  scenes?: HeroScene[];
  destinations?: HomeOwn["developments"]["cards"];
  phoneButton?: string;
}


/** Scene labels arrive as "01 · Name"; the number adds nothing on a button. */
const sceneName = (label: string) => label.replace(/^\s*\d+\s*[·.\-–]\s*/, "");

export function CinematicHeroShowcase({
  eyebrow = "ONE NINE REZO PRIVATE LIMITED • HYDERABAD",
  title,
  subtitle,
  primaryCtaLabel = "Explore Our Developments",
  primaryCtaHref = "/projects",
  secondaryCtaLabel = "Partner With Us",
  secondaryCtaHref = "/#partnerships",
  primaryImage,
  scenes: customScenes,
  destinations = HOME_OWN.developments.cards,
  phoneButton = HOME_OWN.hero.phoneButton,
}: CinematicHeroShowcaseProps) {
  const scenes =
    customScenes && customScenes.length > 0
      ? customScenes.filter((s) => s && s.image)
      : primaryImage
        ? [
            {
              id: "cms-primary",
              label: "01 · Featured",
              image: primaryImage,
              location: "One Nine Rezo Flagship",
              href: "/projects",
            },
            ...DEFAULT_HERO_SCENES.filter((s) => s.image !== primaryImage),
          ]
        : DEFAULT_HERO_SCENES;

  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || scenes.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % scenes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [playing, scenes.length]);

  const active = scenes[activeIdx] || scenes[0];

  return (
    <>
      <section className="relative flex flex-col justify-end overflow-hidden bg-slate-950 text-white sm:h-[calc(100svh/var(--screen-scale)-69px)] sm:max-h-[860px] sm:min-h-[600px]">
        {/* Phones show the photo above the text; wider screens lay the text over it. */}
        <div className="relative h-[calc(44svh/var(--screen-scale))] min-h-[17rem] sm:absolute sm:inset-0 sm:h-auto">
        {scenes.map((scene, idx) => {
          const isCurrent = idx === activeIdx;
          const layer = `absolute inset-0 h-full w-full transition-opacity duration-1000 ${
            isCurrent ? "opacity-100" : "pointer-events-none opacity-0"
          }`;
          if (scene.videoUrl || isVideoUrl(scene.image)) {
            return (
              <div key={scene.id} className={layer}>
                {isCurrent && (
                  <SmartMedia
                    src={scene.image}
                    videoUrl={scene.videoUrl}
                    alt={sceneName(scene.label)}
                    autoPlayVideo
                    controls={false}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            );
          }
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={scene.id} src={scene.image} alt={sceneName(scene.label)} className={`${layer} object-cover`} />
          );
        })}

        {/* Darkens only where text sits, so faces and architecture stay clear. */}
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-slate-950 to-transparent sm:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-slate-950/95 via-slate-950/45 via-40% to-transparent to-65% sm:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-slate-950/45 to-transparent to-50% lg:block" />
        </div>

        <div className={`${wrap} relative pb-4 pt-1`}>
          <div className="grid items-end gap-x-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm text-white/80">{eyebrow}</p>
              <h1
                data-cms-field="section:hero.title"
                className="font-heading mt-3 max-w-[14ch] text-balance text-[2rem] font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
              >
                {title}
              </h1>
            </div>
            <p
              data-cms-field="section:hero.subtitle"
              className="mt-4 max-w-xl text-base leading-relaxed text-white/90 lg:col-span-5 lg:mt-0 lg:pb-1"
            >
              {subtitle}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {primaryCtaLabel && (
              <Link href={primaryCtaHref || "/projects"} className={`${btnPrimary} max-sm:px-4`}>
                {primaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {secondaryCtaLabel && (
              <Link
                href={secondaryCtaHref || "/#partnerships"}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-white/45 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                {secondaryCtaLabel}
              </Link>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t sm:mt-8 border-white/25 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <Link href={active.href} className="group inline-flex items-center gap-2 text-sm text-white">
              <span className="underline-offset-4 group-hover:underline">{active.location}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="flex min-w-0 gap-x-4 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
              {scenes.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={idx === activeIdx}
                  onClick={() => {
                    setActiveIdx(idx);
                    setPlaying(false);
                  }}
                  className={`border-b-2 py-2 text-xs font-medium transition-colors ${
                    idx === activeIdx ? "border-white text-white" : "border-transparent text-white/70 hover:text-white"
                  }`}
                >
                  {sceneName(s.label)}
                </button>
              ))}
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause showcase" : "Play showcase"}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/80 hover:bg-white/15 hover:text-white"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Our developments and partnerships" className="border-b border-[var(--onr-hairline)] bg-white">
        <div className={`${wrap} grid grid-cols-2 gap-x-4 gap-y-1 py-4 lg:grid-cols-4 lg:gap-x-8`}>
          {destinations.map((d, i) => (
            <Link key={i} href={d.link || "/"} className="group py-2">
              <span className="block text-xs text-[var(--onr-deep-blue)]">{d.label}</span>
              <span className="font-heading mt-1 block text-sm font-semibold text-[var(--onr-dark-text)] underline-offset-4 group-hover:underline sm:text-base">
                {d.title}
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-[var(--onr-secondary-text)]">{d.detail}</span>
            </Link>
          ))}
          <Link href="/contact" className={`${btnPrimary} col-span-2 mt-2 lg:hidden`}>
            {phoneButton}
          </Link>
        </div>
      </nav>
    </>
  );
}
