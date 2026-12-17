"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  LIFESTYLE_CHIPS,
  type NandanaPlotTierId,
  useNandanaExperience,
} from "./NandanaExperienceContext";

interface TierSpec {
  id: NandanaPlotTierId;
  tabLabel: string;
  sizeLabel: string;
  totalSft: string;
  openEarth: string;
  cottageArea: string;
  launchLand: string;
  phase4Savings: string;
  turnkeyNote: string;
}

const TIER_SPECS: TierSpec[] = [
  {
    id: "signature_1000",
    tabLabel: "1,000 sq. yd. (Signature · 9,000 sft earth)",
    sizeLabel: "1,000 sq. yd.",
    totalSft: "9,000 sft earth",
    openEarth: "800 sq. yd.",
    cottageArea: "200 sq. yd.",
    launchLand: "~₹1.25 Cr",
    phase4Savings: "₹25.01 Lakhs",
    turnkeyNote: "From ~₹1.85 Cr (Turnkey 3BHK)",
  },
  {
    id: "mid_666",
    tabLabel: "666.66 sq. yd. (Mid-Size / Corner · ~6,000 sft earth)",
    sizeLabel: "666.66 sq. yd.",
    totalSft: "~6,000 sft earth",
    openEarth: "~533 sq. yd.",
    cottageArea: "~133 sq. yd.",
    launchLand: "~₹83.33 L",
    phase4Savings: "~₹16.67 Lakhs",
    turnkeyNote: "Plot + Custom 3BHK Quote on Request",
  },
  {
    id: "entry_400",
    tabLabel: "400 sq. yd. (Entry Sweet Spot · 3,600 sft earth)",
    sizeLabel: "400 sq. yd.",
    totalSft: "3,600 sft earth",
    openEarth: "320 sq. yd.",
    cottageArea: "80 sq. yd.",
    launchLand: "~₹50.00 L",
    phase4Savings: "₹10.00 Lakhs",
    turnkeyNote: "₹75.0L – ₹78.8L (Indicative Plot + Cottage)",
  },
];

export function SanctuaryMathBuilder() {
  const {
    selectedTier,
    setSelectedTier,
    lifestyleChips,
    toggleLifestyleChip,
    scrollToBooking,
  } = useNandanaExperience();

  const current = TIER_SPECS.find((t) => t.id === selectedTier) || TIER_SPECS[0];

  return (
    <div className="space-y-8 rounded-2xl border border-[#E6D9D0] bg-[#F6F1EC] p-6 sm:p-8">
      <div>
        <p className="text-sm font-medium text-[#1B7A58]">
          Shape Your Sanctuary &amp; See the Real Math
        </p>
        <h3 className="mt-1 font-[family-name:var(--font-exo2)] text-2xl font-semibold text-[#20272B] sm:text-3xl">
          80/20 Land-to-Villa Calculator
        </h3>
        <p className="mt-1 text-sm text-[#4B5866]">
          Select your plot size and weekend features to pre-fill your site visit sheet.
        </p>
      </div>

      {/* Plot Size Switcher Tabs */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {TIER_SPECS.map((tier) => {
          const isSelected = tier.id === selectedTier;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedTier(tier.id)}
              className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "border-[#0B71A2] bg-[#0B71A2] text-white"
                  : "border-[#E6D9D0] bg-white text-[#20272B] hover:border-[#0B71A2]"
              }`}
            >
              <div className="font-[family-name:var(--font-exo2)] text-base font-semibold tabular-nums">
                {tier.sizeLabel}
              </div>
              <div
                className={`mt-0.5 text-xs ${
                  isSelected ? "text-white/85" : "text-[#4B5866]"
                }`}
              >
                {tier.totalSft}
              </div>
            </button>
          );
        })}
      </div>

      {/* Real Math Breakdown */}
      <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#E6D9D0] bg-white p-5 sm:grid-cols-4">
        <div>
          <div className="text-xs text-[#4B5866]">80% Open Earth</div>
          <div className="mt-1 font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#1B7A58]">
            {current.openEarth}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#4B5866]">20% Cottage Zone</div>
          <div className="mt-1 font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#20272B]">
            {current.cottageArea}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#4B5866]">Launch Land (@ ₹12,499)</div>
          <div className="mt-1 font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#0B71A2]">
            {current.launchLand}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#4B5866]">Phase 4 Savings (vs ₹15k)</div>
          <div className="mt-1 font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#1B7A58]">
            {current.phase4Savings}
          </div>
        </div>
      </div>

      {/* Interactive Lifestyle Toggles */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-[#20272B]">
          Customize Your 80% Open Earth (Select Features to Walk Through):
        </div>
        <div className="flex flex-wrap gap-2">
          {LIFESTYLE_CHIPS.map((chip) => {
            const active = lifestyleChips.includes(chip);
            return (
              <button
                key={chip}
                type="button"
                onClick={() => toggleLifestyleChip(chip)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#1B7A58] bg-[#1B7A58] text-white"
                    : "border-[#E6D9D0] bg-white text-[#20272B] hover:border-[#1B7A58]"
                }`}
              >
                {active && <Check className="h-3.5 w-3.5" />}
                <span>{chip}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Summary Card + CTA */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#0B71A2]/30 bg-white p-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#0B71A2]">
            Your Custom Weekend Sanctuary
          </div>
          <div className="font-[family-name:var(--font-exo2)] text-lg font-semibold text-[#20272B]">
            {current.sizeLabel} ({current.openEarth} open earth) ·{" "}
            <span className="whitespace-nowrap text-[#0B71A2]">{current.turnkeyNote}</span>
          </div>
          <p className="text-xs text-[#4B5866]">
            Includes:{" "}
            {lifestyleChips.length > 0 ? lifestyleChips.join(" · ") : "Open Orchard & Living Soil"}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToBooking}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#12709D]"
        >
          <span>Walk a Real {current.sizeLabel} Plot This Weekend</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
