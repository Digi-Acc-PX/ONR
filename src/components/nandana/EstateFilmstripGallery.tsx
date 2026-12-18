"use client";

import React, { useRef, useState } from "react";

const FILMSTRIP_FRAMES = [
  {
    src: "/media/nandana/hero-entrance.jpg",
    title: "Arrival Boulevard",
    tag: "110 Kadamba Trees",
  },
  {
    src: "/media/nandana/single-plot-1000-concept.jpg",
    title: "80/20 Living Plot",
    tag: "800 Sq. Yd. Open Earth",
  },
  {
    src: "/media/nandana/clubhouse-aerial.jpg",
    title: "Clubhouse & Bio-Pool",
    tag: "36,000 Sq. Ft. Block",
  },
  {
    src: "/media/nandana/plunge-pool.jpg",
    title: "Private Plunge Decks",
    tag: "Biophilic Water Luxury",
  },
  {
    src: "/media/nandana/garden-kitchen.jpg",
    title: "Live Garden Kitchen",
    tag: "Farm-to-Table Pavilion",
  },
  {
    src: "/media/nandana/sports-courts.jpg",
    title: "Box Cricket & Pickleball",
    tag: "Active Outdoors",
  },
  {
    src: "/media/nandana/open-dining.jpg",
    title: "Twilight Open Dining",
    tag: "Weekend Gatherings",
  },
];

export function EstateFilmstripGallery() {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  return (
    <section className="border-b border-[#E6E8EB] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#1B7A58]">Visual Estate Walk</p>
            <h2 className="mt-1 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
              See the Grounds Before You Step on Them
            </h2>
          </div>
          <span className="text-xs font-medium text-[#4B5866]">
            Drag horizontally or swipe on mobile &rarr;
          </span>
        </div>

        <div
          ref={stripRef}
          onMouseDown={(e) => {
            if (!stripRef.current) return;
            setIsDragging(true);
            dragStart.current = {
              x: e.pageX - stripRef.current.offsetLeft,
              scrollLeft: stripRef.current.scrollLeft,
            };
          }}
          onMouseLeave={() => setIsDragging(false)}
          onMouseUp={() => setIsDragging(false)}
          onMouseMove={(e) => {
            if (!isDragging || !stripRef.current) return;
            e.preventDefault();
            const x = e.pageX - stripRef.current.offsetLeft;
            stripRef.current.scrollLeft = dragStart.current.scrollLeft - (x - dragStart.current.x) * 1.4;
          }}
          className={`flex gap-5 overflow-x-auto pb-3 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ scrollSnapType: "x mandatory" }}
        >
          {FILMSTRIP_FRAMES.map((frame) => (
            <article
              key={frame.title}
              className="w-[78vw] max-w-[400px] shrink-0 overflow-hidden rounded-xl border border-[#E6D9D0] bg-[#F6F1EC]"
              style={{ scrollSnapAlign: "start" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={frame.src}
                alt={frame.title}
                loading="lazy"
                draggable={false}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex items-baseline justify-between gap-3 px-4 py-3.5">
                <h3 className="font-[family-name:var(--font-exo2)] text-base font-semibold text-[#20272B]">
                  {frame.title}
                </h3>
                <span className="whitespace-nowrap text-xs font-medium text-[#1B7A58]">
                  {frame.tag}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
