"use client";

import React, { createContext, useContext, useState } from "react";

export type NandanaPlotTierId = "signature_1000" | "mid_666" | "entry_400";

export const LIFESTYLE_CHIPS = [
  "Private Plunge Pool",
  "Mango & Guava Orchard",
  "Bonfire & Star-Gazing Lawn",
  "Organic Kitchen Garden",
] as const;

export const WEEKEND_SLOTS = [
  "This Saturday · 9:30 AM (Morning Light)",
  "This Saturday · 4:00 PM (Golden Hour)",
  "This Sunday · 9:30 AM (Family Preview)",
  "NRI Live Video Walkthrough (WhatsApp / Zoom)",
] as const;

interface NandanaExperienceContextValue {
  selectedTier: NandanaPlotTierId;
  setSelectedTier: (tier: NandanaPlotTierId) => void;
  lifestyleChips: string[];
  toggleLifestyleChip: (chip: string) => void;
  selectedSlot: string;
  setSelectedSlot: (slot: string) => void;
  scrollToBooking: () => void;
}

const NandanaExperienceContext = createContext<NandanaExperienceContextValue | null>(null);

export function NandanaExperienceProvider({ children }: { children: React.ReactNode }) {
  const [selectedTier, setSelectedTier] = useState<NandanaPlotTierId>("signature_1000");
  const [lifestyleChips, setLifestyleChips] = useState<string[]>([
    "Private Plunge Pool",
    "Organic Kitchen Garden",
  ]);
  const [selectedSlot, setSelectedSlot] = useState<string>(WEEKEND_SLOTS[0]);

  function toggleLifestyleChip(chip: string) {
    setLifestyleChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  }

  function scrollToBooking() {
    document.getElementById("preview-booking")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <NandanaExperienceContext.Provider
      value={{
        selectedTier,
        setSelectedTier,
        lifestyleChips,
        toggleLifestyleChip,
        selectedSlot,
        setSelectedSlot,
        scrollToBooking,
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
