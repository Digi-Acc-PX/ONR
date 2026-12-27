"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { initGlobalNandanaTracker, nandanaTrack } from "@/lib/nandana/telemetry";
import { useNandanaContent } from "./content";

export type NandanaPlotTierId = "signature_1000" | "mid_666" | "entry_400";

export const LIFESTYLE_CHIPS = [
  "Private Plunge Pool",
  "Mango & Guava Orchard",
  "Bonfire & Star-Gazing Lawn",
  "Organic Kitchen Garden",
] as const;

interface NandanaExperienceContextValue {
  selectedTier: NandanaPlotTierId;
  setSelectedTier: (tier: NandanaPlotTierId) => void;
  selectedPlotSummary: string;
  setSelectedPlotSummary: (summary: string) => void;
  sanctuaryPrefs: string[];
  addSanctuaryPref: (pref: string) => void;
  lifestyleChips: string[];
  toggleLifestyleChip: (chip: string) => void;
  selectedSlot: string;
  setSelectedSlot: (slot: string) => void;
  quickGuideOpen: boolean;
  setQuickGuideOpen: (open: boolean) => void;
  toggleQuickGuide: () => void;
  scrollToBooking: (source?: string | unknown) => void;
  weekendOpen: boolean;
  setWeekendOpen: (open: boolean) => void;
}

const NandanaExperienceContext = createContext<NandanaExperienceContextValue | null>(null);

export function NandanaExperienceProvider({ children }: { children: React.ReactNode }) {
  const [selectedTier, setSelectedTier] = useState<NandanaPlotTierId>("signature_1000");
  const { booking, price } = useNandanaContent();
  const [selectedPlotSummary, setSelectedPlotSummary] = useState<string>(price.large.formSummary);
  const [sanctuaryPrefs, setSanctuaryPrefs] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string>(booking.times[0].label);
  const [quickGuideOpen, setQuickGuideOpen] = useState(false);
  const [weekendOpen, setWeekendOpen] = useState(false);

  const addSanctuaryPref = useCallback((pref: string) => {
    setSanctuaryPrefs((prev) => {
      const next = prev.filter((item) => item !== pref);
      return [...next, pref].slice(-3);
    });
  }, []);

  const toggleLifestyleChip = useCallback((chip: string) => {
    setSanctuaryPrefs((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip]
    );
  }, []);

  const toggleQuickGuide = useCallback(() => {
    setQuickGuideOpen((prev) => !prev);
  }, []);

  const scrollToBooking = useCallback((source?: string | unknown) => {
    if (typeof source === "string" && source) {
      nandanaTrack("InteractiveIntent", { action: "cta_scroll_booking", source });
    }
    document.getElementById("preview-booking")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    initGlobalNandanaTracker();
    nandanaTrack("PageView", { content_name: "NANDANA Extended Home for a Weekend" });
    nandanaTrack("ViewContent", {
      content_category: "Weekend Cottage Plots",
      currency: "INR",
      value: 12499,
    });

    const fired = new Set<number>();
    const milestones = [25, 50, 75, 90];

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.round((scrollTop / maxScroll) * 100));

      for (const m of milestones) {
        if (pct >= m && !fired.has(m)) {
          fired.add(m);
          nandanaTrack("scroll_milestone", { depth_percent: m });
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <NandanaExperienceContext.Provider
      value={{
        selectedTier,
        setSelectedTier,
        selectedPlotSummary,
        setSelectedPlotSummary,
        sanctuaryPrefs,
        addSanctuaryPref,
        lifestyleChips: sanctuaryPrefs,
        toggleLifestyleChip,
        selectedSlot,
        setSelectedSlot,
        quickGuideOpen,
        setQuickGuideOpen,
        toggleQuickGuide,
        scrollToBooking,
        weekendOpen,
        setWeekendOpen,
      }}
    >
      {children}
    </NandanaExperienceContext.Provider>
  );
}

export function useNandanaExperience() {
  const ctx = useContext(NandanaExperienceContext);
  if (!ctx) {
    throw new Error("useNandanaExperience must be used inside NandanaExperienceProvider");
  }
  return ctx;
}
