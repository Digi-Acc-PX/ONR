"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { wrap } from "./home-ui";

export interface MarqueeTile {
  src: string;
  label: string;
  href: string;
}

export const DEFAULT_MARQUEE_TILES: MarqueeTile[] = [
  { src: "/projects/nandana/footage/hero-morning-sky.jpg", label: "80% Living Soil · Nandana", href: "/nandana" },
  { src: "/projects/nandana/footage/private-plunge-pool.jpg", label: "Private Plunge Pools", href: "/nandana" },
  { src: "/projects/nandana/footage/veranda-morning.jpg", label: "Morning Verandas", href: "/nandana" },
  { src: "/projects/nandana/footage/garden-kitchen-pavilion.jpg", label: "Garden Kitchen", href: "/nandana" },
  { src: "/projects/mycasa/street.jpg", label: "Triplex Architecture · MyCasa", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/entry-gateway.jpg", label: "Gated Estates", href: "/nandana" },
  { src: "/projects/nandana/footage/open-dining-twilight.jpg", label: "Starry Sky Decks", href: "/nandana" },
  { src: "/projects/nandana/footage/clubhouse-aerial.jpg", label: "Orchard Walks", href: "/nandana" },
  { src: "/projects/mycasa/gardens.jpg", label: "Central Landscaped Spine", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/hero-morning-sky.jpg", label: "222 Signature Plots", href: "/nandana" },
  { src: "/projects/nandana/footage/entry-gateway.jpg", label: "20–25 Min ORR Exit 15", href: "/nandana" },
  { src: "/projects/nandana/footage/veranda-morning.jpg", label: "Built for Generations", href: "/about" },
];

/** One row of project photos that the visitor scrolls. */
export function ArchitecturalMarquee({ tiles }: { tiles?: MarqueeTile[] }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const source = tiles && tiles.length > 0 ? tiles : DEFAULT_MARQUEE_TILES;
  // A photo listed twice under different captions is shown once.
  const photos = source.filter((t, i) => source.findIndex((o) => o.src === t.src) === i);

  const scroll = (direction: 1 | -1) => {
    const row = rowRef.current;
    row?.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: "smooth" });
  };
  const arrow =
    "flex h-10 w-10 items-center justify-center rounded-full border border-[var(--onr-hairline)] bg-white text-[var(--onr-dark-text)] transition-colors hover:border-[var(--onr-deep-blue)] hover:text-[var(--onr-deep-blue)]";

  return (
    <section aria-label="Project photos" className="bg-[var(--onr-soft-bg)] py-8 sm:py-10">
      <div
        ref={rowRef}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scroll-padding-inline:1rem] [scrollbar-width:none] sm:px-6 sm:[scroll-padding-inline:1.5rem] lg:px-[max(2rem,calc((100%-1560px)/2+2rem))] lg:[scroll-padding-inline:max(2rem,calc((100%-1560px)/2+2rem))]"
      >
        {photos.map((tile) => (
          <Link key={tile.src} href={tile.href} className="group w-[78%] shrink-0 snap-start sm:w-[360px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={tile.src} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
            <span className="mt-2 block text-sm text-[var(--onr-dark-text)] underline-offset-4 group-hover:underline">
              {tile.label}
            </span>
          </Link>
        ))}
      </div>
      <div className={`${wrap} mt-4 hidden justify-end gap-2 sm:flex`}>
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous photos" className={arrow}>
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next photos" className={arrow}>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
