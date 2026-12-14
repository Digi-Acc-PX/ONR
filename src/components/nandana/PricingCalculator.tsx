"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { NANDANA_TIERS, type PlotTier } from "@/lib/nandana/config";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function trackNandanaEvent(event: string, params?: Record<string, unknown>) {
  try {
    window.gtag?.("event", event, params);
    window.fbq?.("trackCustom", event, params);
  } catch {
    // Non-blocking analytics
  }
}

function formatInr(val: number): string {
  if (val >= 10000000) {
    return `₹${(val / 10000000).toFixed(2)} Cr`;
  }
  return `₹${(val / 100000).toFixed(2)} L`;
}

export function PricingCalculator() {
  const [selectedId, setSelectedId] = useState<PlotTier["id"]>("entry_400");
  const tier = NANDANA_TIERS.find((t) => t.id === selectedId) || NANDANA_TIERS[0];

  function selectTier(id: PlotTier["id"]) {
    setSelectedId(id);
    trackNandanaEvent("select_pricing_tier", { tier_id: id });
  }

  return (
    <div className="rounded-xl border border-[#D6D0C4] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#D6D0C4] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C00]">
            Instant Quote Calculator
          </p>
          <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#1E2622]">
            Select Your Plot &amp; Cottage Tier
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {NANDANA_TIERS.map((t) => {
            const active = t.id === selectedId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTier(t.id)}
                className={`rounded-md border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "border-[#1B3B2B] bg-[#1B3B2B] text-white"
                    : "border-[#D6D0C4] bg-[#F7F5EF] text-[#1E2622] hover:border-[#1B3B2B]"
                }`}
              >
                {t.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left breakdown */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#D6D0C4]/70 pb-3">
            <span className="text-sm text-[#4E5A54]">Selected Tier</span>
            <span className="font-semibold text-[#1E2622]">{tier.label}</span>
          </div>
          <div className="flex items-center justify-between border-b border-[#D6D0C4]/70 pb-3">
            <span className="text-sm text-[#4E5A54]">80/20 Split (Open Earth / Cottage Footprint)</span>
            <span className="font-semibold tabular-nums text-[#1E2622]">
              {tier.earthSqYd} sq. yd. Earth · {tier.cottageSqYd} sq. yd. Cottage
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-[#D6D0C4]/70 pb-3">
            <span className="text-sm text-[#4E5A54]">Inaugural Plot Rate</span>
            <span className="font-semibold tabular-nums text-[#1E2622]">
              ₹{tier.plotRatePerSqYd.toLocaleString("en-IN")} / sq. yd.
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-[#D6D0C4]/70 pb-3">
            <span className="text-sm text-[#4E5A54]">Open Plot Value</span>
            <span className="font-semibold tabular-nums text-[#1E2622]">
              {formatInr(tier.plotCostInr)}
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-[#D6D0C4]/70 pb-3">
            <span className="text-sm text-[#4E5A54]">Estimated SRO Registration (7.60%)</span>
            <span className="font-semibold tabular-nums text-[#1E2622]">
              {formatInr(tier.estSroInr)}
            </span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-sm font-medium text-[#1E2622]">Ideal Buyer Fit</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B]">
              <CheckCircle2 className="h-4 w-4 text-[#A67C00]" />
              {tier.buyerFit}
            </span>
          </div>
        </div>

        {/* Right summary card */}
        <div className="flex flex-col justify-between rounded-lg border border-[#D6D0C4] bg-[#F7F5EF] p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4E5A54]">
              All-In Cottage Estimate
            </p>
            <p className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold tabular-nums text-[#1B3B2B] sm:text-4xl">
              {tier.allInCottageDisplay}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#4E5A54]">
              Includes open plot at inaugural ₹12,499/sq. yd. pricing plus turnkey private weekend
              cottage construction and biophilic landscape preparation.
            </p>
          </div>

          <a
            href="#preview-booking"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1B3B2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#254F3A]"
          >
            Book Preview for {tier.shortLabel}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Required Footnotes */}
      <div className="mt-7 space-y-1.5 border-t border-[#D6D0C4] pt-5 text-xs leading-relaxed text-[#4E5A54]">
        <p>
          • Telangana Gram Panchayat SRO (2026, G.O. Ms. No. 59) ={" "}
          <span className="font-semibold tabular-nums">7.60%</span> (5.5% stamp duty + 2.0%
          registration + 0.1% mutation) on plot value.
        </p>
        <p>
          • GST: <span className="font-semibold">0%</span> on open plots ·{" "}
          <span className="font-semibold">5%</span> (no ITC) on bundled residential construction ·{" "}
          <span className="font-semibold">18%</span> on standalone works contracts.
        </p>
        <p>
          • Illustrative Composite Loan Reference (subject to approved residential layout title
          eligibility): up to 80% LTV for totals ≤ ₹75L (~₹52,069/mo EMI on ₹60L @ 8.5% for 20 yrs)
          and 75% LTV above ₹75L.
        </p>
      </div>
    </div>
  );
}
