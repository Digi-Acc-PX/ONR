"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Photo } from "./Photo";
import { wrap } from "./ui";
import { useNandanaContent } from "./content";
import { nandanaTrack } from "@/lib/nandana/telemetry";

export interface ExplorePanel {
  /** Matches the id of the section inside, so links such as #value still work. */
  id: string;
  label: string;
  /** Picture shown on the "next" link that leads here. */
  cover?: string;
  node: React.ReactNode;
  /** Build only once opened. The map needs a visible box to size itself. */
  lazy?: boolean;
}

/** Everything about the estate in one place, one topic at a time. */
export function NandanaExplore({ panels }: { panels: ExplorePanel[] }) {
  const { tabs } = useNandanaContent();
  const [active, setActive] = useState(panels[0].id);
  const [seen, setSeen] = useState<string[]>([panels[0].id]);
  const topRef = useRef<HTMLDivElement>(null);
  const ids = panels.map((p) => p.id).join(",");

  const open = useCallback((id: string, scroll: boolean) => {
    setActive(id);
    setSeen((prev) => (prev.includes(id) ? prev : [...prev, id]));
    // The map was possibly resized while hidden; ask it to measure itself again.
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    if (scroll) {
      requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth" }));
    }
  }, []);

  useEffect(() => {
    const known = ids.split(",");
    // Header and menu links point at sections that may be on a closed tab.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest?.('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      if (id && known.includes(id)) {
        e.preventDefault();
        open(id, true);
      }
    };
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (known.includes(id)) open(id, true);
    };
    fromHash();
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", fromHash);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [ids, open]);

  const next = panels[panels.findIndex((p) => p.id === active) + 1];

  return (
    <div ref={topRef} id="explore" className="scroll-mt-16">
      <div className="sticky top-16 z-30 border-b border-[#14231B]/12 bg-[#F8F8F4]/97 backdrop-blur-md">
        <div role="tablist" aria-label="About the estate" className={`grid grid-cols-5 ${wrap} !px-2 sm:!px-8`}>
          {panels.map((panel) => (
            <button
              key={panel.id}
              id={`tab-${panel.id}`}
              type="button"
              role="tab"
              aria-selected={active === panel.id}
              aria-controls={`panel-${panel.id}`}
              onClick={() => {
                open(panel.id, true);
                nandanaTrack("InteractiveIntent", { action: "explore_tab", tab: panel.id });
              }}
              className={`min-h-[48px] border-b-[3px] px-1 text-[13px] font-semibold leading-tight transition-colors sm:text-[15px] ${
                active === panel.id
                  ? "border-[#12432E] text-[#14231B]"
                  : "border-transparent text-[#5A6A61] hover:text-[#14231B]"
              }`}
            >
              {panel.label}
            </button>
          ))}
        </div>
      </div>

      {panels.map((panel) => (
        <div
          key={panel.id}
          id={`panel-${panel.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${panel.id}`}
          hidden={active !== panel.id}
        >
          {(!panel.lazy || seen.includes(panel.id)) && panel.node}
        </div>
      ))}

      {next && (
        <button
          type="button"
          onClick={() => open(next.id, true)}
          className="group relative block h-32 w-full overflow-hidden bg-[#0C1C13] sm:h-44"
        >
          {next.cover && (
            <Photo
              k={next.cover}
              alt=""
              className="opacity-70 transition-[transform,opacity] duration-700 group-hover:scale-105 group-hover:opacity-90"
            />
          )}
          <span className="relative flex h-full items-center justify-center gap-2 text-[clamp(1.25rem,2.4vw,2rem)] font-semibold text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.8)]">
            {tabs.nextWord} {next.label}
            <ArrowRight className="h-6 w-6" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
