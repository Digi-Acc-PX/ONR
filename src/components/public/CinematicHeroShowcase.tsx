"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Magnet } from "./Magnet";
import { SmartMedia } from "./SmartMedia";
import { isVideoUrl } from "@/lib/media/video-utils";

export interface HeroScene {
  id: string;
  label: string;
  image: string;
  videoUrl?: string;
  location: string;
  href: string;
}

export const DEFAULT_HERO_SCENES: HeroScene[] = [
  {
    id: "nandana",
    label: "01 · Nandana",
    image: "/projects/nandana/footage/hero-morning-sky.jpg",
    location: "60-Acre Weekend Estate · Shadnagar",
    href: "/nandana",
  },
  {
    id: "mycasa",
    label: "02 · MyCasa",
    image: "/projects/mycasa/street.jpg",
    location: "391 Triplex Villas · Isnapur NH-65",
    href: "/projects/bollinenis-mycasa",
  },
  {
    id: "kitchen",
    label: "03 · Living Soil",
    image: "/projects/nandana/footage/garden-kitchen-pavilion.jpg",
    location: "Garden Kitchen & Organic Orchards",
    href: "/nandana",
  },
  {
    id: "plunge",
    label: "04 · 80/20 Living",
    image: "/projects/nandana/footage/private-plunge-pool.jpg",
    location: "Private Biophilic Plunge Pools",
    href: "/nandana",
  },
];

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
}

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
    <section className="bg-[var(--onr-white)] px-2 pb-8 pt-2 sm:px-4 lg:px-6">
      <div className="mount-enter relative mx-auto flex min-h-[80vh] w-full max-w-[1680px] flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-slate-950 text-white sm:min-h-[85vh]">
        {/* Crossfading Architectural Photography & Video */}
        {scenes.map((scene, idx) => {
          const isCurrent = idx === activeIdx;
          const hasVideo = Boolean(scene.videoUrl || isVideoUrl(scene.image));
          if (hasVideo) {
            return (
              <div
                key={scene.id}
                className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${
                  isCurrent ? "opacity-100 z-0" : "opacity-0 pointer-events-none"
                }`}
              >
                {isCurrent && (
                  <SmartMedia
                    src={scene.image}
                    videoUrl={scene.videoUrl}
                    alt={scene.label}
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
            <img
              key={scene.id}
              src={scene.image}
              alt={scene.label}
              className={`absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-1000 ${
                isCurrent ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          );
        })}

        {/* Atmospheric Architectural Gradient Overlay — keeps center photo clear, grounds bottom text */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,12,18,0.34) 0%, rgba(8,12,18,0.04) 38%, rgba(8,12,18,0.68) 74%, rgba(8,12,18,0.92) 100%)",
          }}
        />

        {/* Top Bar Inside Hero: Scene Switcher + Play/Pause */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-6 sm:p-8">
          <div className="rounded-lg border border-white/15 bg-black/65 px-3 py-1.5 text-xs font-medium text-white/95">
            {eyebrow}
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-black/35 p-1 ring-1 ring-white/15 backdrop-blur-md">
            {scenes.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setPlaying(false);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  idx === activeIdx
                    ? "bg-white text-slate-950"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {s.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause showcase" : "Play showcase"}
              className="flex h-7 w-7 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Architectural Breathing Room (keeps house/pool unobstructed) */}
        <div className="min-h-[22vh] flex-1 sm:min-h-[30vh]" />

        {/* Bottom Content Grid: Anchored cleanly at bottom above Quick Finder */}
        <div className="relative z-10 grid grid-cols-1 items-end gap-6 px-6 pb-6 pt-4 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <h1
              data-cms-field="section:hero.title"
              className="font-heading text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Magnet strength={6}>
                <Link
                  href={primaryCtaHref}
                  className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-100"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Magnet>

              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-black/45 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-black/60"
              >
                {secondaryCtaLabel}
              </Link>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <p
              data-cms-field="section:hero.subtitle"
              className="text-sm leading-relaxed text-white/90 sm:text-base"
            >
              {subtitle}
            </p>

            {/* Clean Tabular Figures (No nested card-in-card) */}
            <Link
              href={active.href}
              className="group flex items-center justify-between gap-4 border-t border-white/20 pt-4 transition-colors hover:border-white/40"
            >
              <div className="grid grid-cols-3 gap-4 divide-x divide-white/20">
                <div>
                  <div className="font-heading text-xl font-medium tabular-nums text-white">10</div>
                  <div className="text-xs text-white/75">Delivered</div>
                </div>
                <div className="pl-4">
                  <div className="font-heading text-xl font-medium tabular-nums text-white">60 Ac</div>
                  <div className="text-xs text-white/75">Nandana</div>
                </div>
                <div className="pl-4">
                  <div className="font-heading text-xl font-medium tabular-nums text-white">391</div>
                  <div className="text-xs text-white/75">MyCasa Villas</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-white/80 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Curated Quick-Navigation Bar */}
        <div className="relative z-10 mx-4 mb-6 grid grid-cols-1 items-stretch gap-4 rounded-xl border border-white/60 bg-white p-4 text-[var(--onr-dark-text)] sm:mx-8 sm:mb-8 sm:p-4 lg:grid-cols-12 lg:items-center lg:gap-0">
          <div className="grid grid-cols-1 divide-y divide-[var(--onr-hairline)] lg:col-span-9 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            <Link
              href="/nandana"
              className="group flex flex-col justify-center py-2.5 pr-4 transition-colors hover:bg-[var(--onr-soft-bg)] lg:py-1 lg:pl-2"
            >
              <span className="text-xs font-medium text-[var(--onr-deep-blue)]">
                Flagship Community
              </span>
              <span className="mt-0.5 text-sm font-medium text-[var(--onr-dark-text)] group-hover:text-[var(--onr-deep-blue)]">
                Nandana: Weekend Villas
              </span>
              <span className="text-xs text-[var(--onr-secondary-text)]">
                60 Acres · Near Shadnagar
              </span>
            </Link>

            <Link
              href="/projects/bollinenis-mycasa"
              className="group flex flex-col justify-center py-2.5 pr-4 transition-colors hover:bg-[var(--onr-soft-bg)] lg:px-5 lg:py-1"
            >
              <span className="text-xs font-medium text-[var(--onr-deep-blue)]">
                Signature Presentation
              </span>
              <span className="mt-0.5 text-sm font-medium text-[var(--onr-dark-text)] group-hover:text-[var(--onr-deep-blue)]">
                Bollineni&apos;s MyCasa
              </span>
              <span className="text-xs text-[var(--onr-secondary-text)]">
                Isnapur, NH-65 · Presented by ONR
              </span>
            </Link>

            <Link
              href="/landowners"
              className="group flex flex-col justify-center py-2.5 pr-4 transition-colors hover:bg-[var(--onr-soft-bg)] lg:px-5 lg:py-1"
            >
              <span className="text-xs font-medium text-[var(--onr-deep-blue)]">
                Partnerships
              </span>
              <span className="mt-0.5 text-sm font-medium text-[var(--onr-dark-text)] group-hover:text-[var(--onr-deep-blue)]">
                JD/JV &amp; Co-Investment
              </span>
              <span className="text-xs text-[var(--onr-secondary-text)]">
                Landowners &amp; Investors
              </span>
            </Link>
          </div>

          <div className="pt-2 lg:col-span-3 lg:pl-4 lg:pt-0">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--onr-deep-blue)] px-5 py-3 text-xs font-medium text-white transition-colors hover:opacity-90 sm:text-sm"
            >
              Book a Site Visit
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
