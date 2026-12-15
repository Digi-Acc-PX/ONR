"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, MapPin, Pause, Play, Search } from "lucide-react";
import { Magnet } from "./Magnet";

interface HeroScene {
  id: string;
  label: string;
  image: string;
  location: string;
  href: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: "nandana",
    label: "01 · NANDANA",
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
}: CinematicHeroShowcaseProps) {
  const scenes = primaryImage
    ? [
        {
          id: "cms-primary",
          label: "01 · Featured",
          image: primaryImage,
          location: "One Nine Rezo Flagship",
          href: "/projects",
        },
        ...HERO_SCENES.filter((s) => s.image !== primaryImage),
      ]
    : HERO_SCENES;

  const router = useRouter();
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [finderType, setFinderType] = useState<"all" | "weekend" | "villas" | "land">("all");
  const [finderLocation, setFinderLocation] = useState("All Hyderabad");

  function handleFinderSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (finderType === "weekend") {
      router.push("/nandana");
    } else if (finderType === "villas") {
      router.push("/projects/bollinenis-mycasa");
    } else if (finderType === "land") {
      router.push("/#partnerships");
    } else {
      router.push("/projects");
    }
  }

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
      <div className="relative mx-auto flex min-h-[80vh] w-full max-w-[1680px] flex-col justify-between overflow-hidden rounded-3xl bg-slate-950 text-white shadow-[0_32px_90px_-24px_rgba(15,23,42,0.55)] ring-1 ring-black/10 sm:min-h-[85vh]">
        {/* Crossfading Architectural Photography */}
        {scenes.map((scene, idx) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={scene.id}
            src={scene.image}
            alt={scene.label}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
              idx === activeIdx ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          />
        ))}

        {/* Atmospheric Architectural Gradient Overlay — keeps center photo clear, grounds bottom text */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,12,18,0.34) 0%, rgba(8,12,18,0.04) 38%, rgba(8,12,18,0.68) 74%, rgba(8,12,18,0.92) 100%)",
          }}
        />

        {/* Top Bar Inside Hero: Scene Switcher + Play/Pause */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-5 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {eyebrow}
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-full bg-black/30 p-1 ring-1 ring-white/20 backdrop-blur-2xl">
            {scenes.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setPlaying(false);
                }}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-all duration-300 ${
                  idx === activeIdx
                    ? "bg-white text-slate-950 shadow-sm"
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
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
          </div>
        </div>

        {/* Architectural Breathing Room (keeps house/pool unobstructed) */}
        <div className="min-h-[22vh] flex-1 sm:min-h-[30vh]" />

        {/* Bottom Content Grid: Anchored cleanly at bottom above Quick Finder */}
        <div className="relative z-10 grid grid-cols-1 items-end gap-6 px-6 pb-5 pt-4 sm:px-10 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <h1 className="font-heading text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnet strength={6}>
                <Link
                  href={primaryCtaHref}
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-slate-100"
                >
                  <span>{primaryCtaLabel}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-white transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Magnet>

              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
              >
                {secondaryCtaLabel}
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <p className="text-sm leading-relaxed text-white/85 sm:text-base">{subtitle}</p>

            {/* Frosted Glass Architectural Proof Card (macOS Vibrancy) */}
            <Link
              href={active.href}
              className="group flex items-center justify-between gap-4 rounded-2xl bg-white/12 p-4 ring-1 ring-white/25 backdrop-blur-2xl transition-all duration-300 hover:bg-white/20"
            >
              <div className="grid grid-cols-3 gap-4 divide-x divide-white/15">
                <div>
                  <div className="font-heading text-xl font-semibold text-white">10+</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/75">
                    Delivered
                  </div>
                </div>
                <div className="pl-4">
                  <div className="font-heading text-xl font-semibold text-white">60 Ac</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/75">
                    NANDANA
                  </div>
                </div>
                <div className="pl-4">
                  <div className="font-heading text-xl font-semibold text-white">391</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/75">
                    MyCasa Villas
                  </div>
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-transform group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Apple macOS Dock-Style Frosted Quick Finder Bar */}
        <form
          onSubmit={handleFinderSubmit}
          className="relative z-10 mx-4 mb-5 grid grid-cols-1 items-center gap-3 rounded-2xl bg-white/85 p-3.5 text-slate-900 shadow-[0_24px_60px_rgba(0,0,0,0.3)] ring-1 ring-white/60 backdrop-blur-2xl sm:mx-8 sm:mb-7 sm:grid-cols-12 sm:p-4"
        >
          <div className="sm:col-span-4">
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Looking For
            </label>
            <select
              value={finderType}
              onChange={(e) => setFinderType(e.target.value as typeof finderType)}
              className="mt-0.5 w-full bg-transparent text-xs font-semibold text-slate-900 outline-none sm:text-sm"
            >
              <option value="all">All Active Developments</option>
              <option value="weekend">Weekend Cottage Estate (NANDANA)</option>
              <option value="villas">G+2 Triplex Villas (Bollineni&apos;s MyCasa)</option>
              <option value="land">Land &amp; Capital Partnerships</option>
            </select>
          </div>
          <div className="border-t border-slate-100 pt-2 sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Location Corridor
            </label>
            <div className="mt-0.5 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--onr-deep-blue)]" />
              <select
                value={finderLocation}
                onChange={(e) => setFinderLocation(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold text-slate-900 outline-none sm:text-sm"
              >
                <option value="All Hyderabad">All Hyderabad Corridors</option>
                <option value="Shadnagar">Shadnagar · ORR Exit 1 (NANDANA)</option>
                <option value="Isnapur">Isnapur · NH-65 (MyCasa)</option>
                <option value="Financial District">Financial District · West</option>
              </select>
            </div>
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-xs font-semibold text-white transition hover:bg-slate-800 sm:text-sm"
            >
              <Search className="h-3.5 w-3.5" /> Explore
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
