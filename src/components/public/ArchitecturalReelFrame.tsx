"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

interface ReelSlide {
  src: string;
  caption: string;
}

interface ArchitecturalReelFrameProps {
  primaryImage: string;
  mobileImage?: string;
  title: string;
  slides?: ReelSlide[];
}

const DEFAULT_REEL_SLIDES: ReelSlide[] = [
  { src: "/projects/nandana/footage/hero-morning-sky.jpg", caption: "NANDANA · 60-Acre Estate" },
  { src: "/projects/mycasa/street.jpg", caption: "Bollineni's MyCasa · Villas" },
  { src: "/projects/nandana/footage/garden-kitchen-pavilion.jpg", caption: "Garden Kitchen & Living Soil" },
  { src: "/projects/mycasa/clubhouse.jpg", caption: "50,000 sft Clubhouse & Wellness" },
];

/**
 * Interactive architectural showcase frame with subtle mouse-tilt reframing
 * and a calm, Remotion-style multi-scene timeline reel with play/pause & chapter scrub.
 */
export function ArchitecturalReelFrame({
  primaryImage,
  mobileImage,
  title,
  slides,
}: ArchitecturalReelFrameProps) {
  const reel =
    slides && slides.length > 0
      ? slides
      : [
          { src: primaryImage, caption: title },
          ...DEFAULT_REEL_SLIDES.filter((s) => s.src !== primaryImage),
        ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!playing || reel.length <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reel.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [playing, reel.length]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -4, y: nx * 4 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1)",
      }}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white bg-[var(--onr-light-blue)] shadow-[0_28px_70px_-28px_rgba(36,84,122,0.4)]"
    >
      {reel.map((slide, idx) => {
        const isCurrent = idx === activeIdx;
        const src = idx === 0 && mobileImage ? slide.src : slide.src;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={slide.src + idx}
            src={src}
            alt={slide.caption || title}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-out ${
              isCurrent ? "scale-[1.03] opacity-100" : "scale-100 opacity-0"
            }`}
          />
        );
      })}

      {/* Subtle Bottom Controls Bar */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 bg-gradient-to-t from-slate-950/65 via-slate-950/25 to-transparent px-4 pb-3.5 pt-8 text-white">
        <div className="min-w-0">
          <div className="truncate text-xs font-medium tracking-wide text-white/95">
            {reel[activeIdx]?.caption}
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            {reel.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View scene ${idx + 1}`}
                onClick={() => setActiveIdx(idx)}
                className={`h-1 rounded-full transition-all ${
                  idx === activeIdx ? "w-7 bg-white" : "w-3 bg-white/45 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause showcase" : "Play showcase"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur transition-colors hover:bg-white/30"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
