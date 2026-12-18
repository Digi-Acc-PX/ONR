"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ExplainerFilmModal } from "@/components/public/ExplainerFilmModal";

interface HeroScene {
  label: string;
  src: string;
  alt: string;
}

export function NandanaHeroStage({
  heroImage,
  heroVideoUrl,
  waBrochureUrl,
}: {
  heroImage: string;
  heroVideoUrl: string;
  waBrochureUrl: string;
}) {
  const scenes: HeroScene[] = [
    {
      label: "01 · Morning Arrival",
      src: heroImage,
      alt: "Nandana 60-acre extended weekend villa entrance by One Nine Rezo",
    },
    {
      label: "02 · 80/20 Living Plot",
      src: "/media/nandana/single-plot-1000-concept.jpg",
      alt: "1,000 sq. yd. single-plot concept with 80% open living soil",
    },
    {
      label: "03 · Bio-Pool Club",
      src: "/media/nandana/clubhouse-aerial.jpg",
      alt: "36,000 sq. ft. clubhouse and bio-pool amenities block",
    },
    {
      label: "04 · Garden Kitchen",
      src: "/media/nandana/garden-kitchen.jpg",
      alt: "Live Garden Kitchen Pavilion and raised organic beds",
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % scenes.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [scenes.length]);

  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#223037] text-white">
      {scenes.map((scene, idx) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={scene.label}
          src={scene.src}
          alt={scene.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            idx === activeIdx ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(32,39,43,0.92) 0%, rgba(34,48,55,0.72) 55%, rgba(32,39,43,0.48) 100%)",
        }}
      />

      <div className="mount-enter relative z-10 mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#E6D9D0]">
              Eadulapally, Shadnagar Corridor · ~55–63 min from Financial District &amp; Wipro Circle
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-exo2)] text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              NANDANA
              <span className="mt-2 block text-2xl font-medium text-[#E6D9D0] sm:text-3xl">
                60-Acre Extended Weekend Villas by One Nine Rezo
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Stay Connected to Nature &amp; Experience the G(olden) Days — 80% open living soil,
              20% your private cottage.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#preview-booking"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B71A2] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#12709D]"
              >
                Reserve a 90-Min Weekend Preview
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={waBrochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-[#20272B]/70 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#20272B]"
              >
                <MessageCircle className="h-4 w-4" />
                Get Brochure &amp; Cost Sheet on WhatsApp
              </a>
              <ExplainerFilmModal
                buttonLabel="Play Explainer Film"
                videoUrl={heroVideoUrl}
                buttonClassName="inline-flex items-center gap-2 rounded-lg border border-[#E6D9D0]/50 bg-white px-5 py-3.5 text-sm font-medium text-[#20272B] transition-colors hover:bg-[#F6F1EC]"
              />
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/20 pt-6 sm:grid-cols-4">
              {[
                "60 Acres",
                "1,000 Sq. Yd. Standard Plots",
                "1,585+ Avenue Trees",
                "36,000 Sq. Ft. Amenities Block",
              ].map((stat) => (
                <div
                  key={stat}
                  className="rounded-lg border border-white/15 bg-[#20272B]/65 px-3.5 py-2.5 text-xs font-medium text-white"
                >
                  {stat}
                </div>
              ))}
            </div>
          </div>

          {/* 4-Scene Atmosphere Switcher */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-white/20 bg-[#20272B]/75 p-4 backdrop-blur-sm">
              <div className="mb-3 flex items-center justify-between text-xs font-medium text-[#E6D9D0]">
                <span>Estate Views</span>
                <span className="tabular-nums">0{activeIdx + 1} / 04</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {scenes.map((scene, idx) => (
                  <button
                    key={scene.label}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                      idx === activeIdx
                        ? "border-white bg-white text-[#20272B]"
                        : "border-white/20 bg-white/5 text-white/85 hover:border-white/50"
                    }`}
                  >
                    {scene.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
