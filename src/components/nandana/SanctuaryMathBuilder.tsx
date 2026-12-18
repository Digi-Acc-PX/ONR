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
  const hasPool = lifestyleChips.includes("Private Plunge Pool");
  const hasOrchard = lifestyleChips.includes("Mango & Guava Orchard");
  const hasBonfire = lifestyleChips.includes("Bonfire & Star-Gazing Lawn");
  const hasKitchen = lifestyleChips.includes("Organic Kitchen Garden");

  return (
    <div className="space-y-8 rounded-2xl border border-[#E6D9D0] bg-[#F6F1EC] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-[#1B7A58]">
            Shape Your Sanctuary &amp; See the Real Math
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-exo2)] text-2xl font-semibold text-[#20272B] sm:text-3xl">
            80/20 Living Garden Blueprint &amp; Calculator
          </h3>
          <p className="mt-1 text-sm text-[#4B5866]">
            Select your plot size and toggle backyard features—your choices sync to the weekend
            booking sheet below.
          </p>
        </div>
        <span className="inline-block self-start rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[#1B7A58] border border-[#E6D9D0] md:self-auto">
          {current.openEarth} Earth · {current.cottageArea} Cottage
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive SVG 80/20 Architectural Plot Blueprint */}
        <div className="rounded-xl border border-[#E6D9D0] bg-white p-4 sm:p-5 lg:col-span-6">
          <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-[#20272B]">
            <span>{current.sizeLabel} Freehold Plot</span>
            <span className="text-[#1B7A58]">{current.totalSft}</span>
          </div>
          <div className="overflow-hidden rounded-lg border border-[#E6E8EB] bg-[#F7FAF6] p-2.5">
            <svg
              viewBox="0 0 600 350"
              className="h-auto w-full"
              role="img"
              aria-label="Interactive 80/20 plot layout showing 20% cottage and 80% open garden zones"
            >
              <defs>
                <pattern id="onrPaperGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke="#1B7A58"
                    strokeOpacity="0.08"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect x="0" y="0" width="600" height="350" rx="10" fill="url(#onrPaperGrid)" />
              <rect
                x="14"
                y="14"
                width="572"
                height="322"
                rx="10"
                fill="none"
                stroke="#1B7A58"
                strokeWidth="2.5"
                strokeDasharray="8 5"
                opacity="0.45"
              />

              {/* 20% Cottage */}
              <g>
                <rect
                  x="36"
                  y="36"
                  width="168"
                  height="122"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#0B71A2"
                  strokeWidth="2"
                />
                <rect x="36" y="138" width="168" height="20" rx="4" fill="#EAF4F9" />
                <text
                  x="120"
                  y="88"
                  textAnchor="middle"
                  fill="#20272B"
                  fontSize="13"
                  fontWeight="700"
                >
                  YOUR COTTAGE (20%)
                </text>
                <text x="120" y="108" textAnchor="middle" fill="#0B71A2" fontSize="10">
                  {current.cottageArea} Footprint
                </text>
                <text
                  x="120"
                  y="152"
                  textAnchor="middle"
                  fill="#0B71A2"
                  fontSize="9"
                  fontWeight="600"
                >
                  SHADED VERANDA
                </text>
              </g>

              {/* Organic Kitchen Garden */}
              <g opacity={hasKitchen ? 1 : 0.22}>
                <rect
                  x="36"
                  y="194"
                  width="168"
                  height="118"
                  rx="10"
                  fill="#E2F1E8"
                  stroke="#1B7A58"
                  strokeWidth="1.5"
                />
                <line
                  x1="56"
                  y1="222"
                  x2="184"
                  y2="222"
                  stroke="#1B7A58"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  opacity="0.6"
                />
                <line
                  x1="56"
                  y1="246"
                  x2="184"
                  y2="246"
                  stroke="#1B7A58"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  opacity="0.6"
                />
                <line
                  x1="56"
                  y1="270"
                  x2="184"
                  y2="270"
                  stroke="#1B7A58"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  opacity="0.6"
                />
                <text
                  x="120"
                  y="298"
                  textAnchor="middle"
                  fill="#20272B"
                  fontSize="10"
                  fontWeight="700"
                >
                  KITCHEN GARDEN
                </text>
              </g>

              {/* Private Plunge Pool */}
              <g opacity={hasPool ? 1 : 0.22}>
                <rect
                  x="232"
                  y="36"
                  width="150"
                  height="76"
                  rx="10"
                  fill="#D4EEF9"
                  stroke="#0B71A2"
                  strokeWidth="1.8"
                />
                <text
                  x="307"
                  y="72"
                  textAnchor="middle"
                  fill="#047096"
                  fontSize="11"
                  fontWeight="700"
                >
                  PLUNGE POOL
                </text>
                <text x="307" y="90" textAnchor="middle" fill="#0B71A2" fontSize="9">
                  Sun deck &amp; palms
                </text>
              </g>

              {/* Mango & Guava Orchard */}
              <g opacity={hasOrchard ? 1 : 0.22}>
                <rect
                  x="408"
                  y="36"
                  width="154"
                  height="156"
                  rx="12"
                  fill="#E5F3EA"
                  stroke="#1B7A58"
                  strokeWidth="1.5"
                />
                <circle cx="448" cy="78" r="18" fill="#5CB48A" opacity="0.65" />
                <circle cx="518" cy="86" r="21" fill="#3A8F6B" opacity="0.55" />
                <circle cx="484" cy="140" r="22" fill="#1B7A58" opacity="0.5" />
                <text
                  x="485"
                  y="180"
                  textAnchor="middle"
                  fill="#20272B"
                  fontSize="10"
                  fontWeight="700"
                >
                  MANGO &amp; GUAVA ORCHARD
                </text>
              </g>

              {/* Bonfire & Star-Gazing Lawn */}
              <g opacity={hasBonfire ? 1 : 0.22}>
                <circle
                  cx="316"
                  cy="236"
                  r="62"
                  fill="#FBF2E1"
                  stroke="#C99E67"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
                <text
                  x="316"
                  y="232"
                  textAnchor="middle"
                  fill="#20272B"
                  fontSize="10"
                  fontWeight="700"
                >
                  BONFIRE &amp; LAWN
                </text>
                <text x="316" y="248" textAnchor="middle" fill="#8C622B" fontSize="9">
                  Star-gazing &amp; barefoot grass
                </text>
              </g>

              <text x="485" y="308" textAnchor="middle" fill="#1B7A58" fontSize="11" fontWeight="600">
                Tended Mon–Fri by Estate Team
              </text>
            </svg>
          </div>
          <p className="mt-3 text-xs text-[#4B5866]">
            Toggle the backyard features on the right to preview your 80% open-earth layout.
          </p>
        </div>

        {/* Right: Plot Size Switcher, Math Breakdown & Toggles */}
        <div className="space-y-5 lg:col-span-6">
          {/* Plot Size Switcher Tabs */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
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
          <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#E6D9D0] bg-white p-5">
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
