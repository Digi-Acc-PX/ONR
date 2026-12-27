"use client";

import React, { useState } from "react";
import { Photo } from "./Photo";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { bodyText, btnPrimary, h2, h3, sectionPad, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

const BUDGET_PRESETS = [
  { label: "₹1.25 Cr · Land", value: 1.25 },
  { label: "₹2.50 Cr · Cottage", value: 2.5 },
  { label: "₹3.75 Cr · Row Villa", value: 3.75 },
  { label: "₹5.00 Cr · City Villa", value: 5.0 },
];

export function BudgetDealRealizer() {
  const { setSelectedPlotSummary, setSelectedTier, scrollToBooking } = useNandanaExperience();
  const [budgetCr, setBudgetCr] = useState<number>(5.0);
  const [plotSize, setPlotSize] = useState<"1000" | "666">("1000");

  const isSignature = plotSize === "1000";
  const plotSqYd = isSignature ? 1000 : 666.66;
  const earthSqYd = isSignature ? 800 : 533;
  const cottageSqYd = isSignature ? 200 : 133;
  const landCostCr = isSignature ? 1.25 : 0.8333;
  const phase4SavingsL = isSignature ? "₹25.01 Lakhs" : "₹16.67 Lakhs";

  const estCottageCr = isSignature ? 1.0 : 0.75;
  const turnkeyTotalCr = landCostCr + estCottageCr;
  const liquidRetainedCr = Math.max(0, budgetCr - turnkeyTotalCr);
  const landOnlyRetainedCr = Math.max(0, budgetCr - landCostCr);

  let cityTitle = "A villa on about 280\u00a0sq.\u00a0yd.";
  let cityDensity = "10–14+ Homes / Acre";
  let citySqYd = 280;
  let cityDetail =
    "About 10–14+ homes to an acre, narrow paved edges and no room for an orchard.";

  if (budgetCr < 2.25) {
    cityTitle = "A high-rise 3BHK flat";
    cityDensity = "80–120 Families / Acre";
    citySqYd = 45;
    cityDetail =
      "Shared lifts, a concrete balcony and no soil of your own, with about 80–120 families to an acre.";
  } else if (budgetCr < 3.75) {
    cityTitle = "A compact row villa";
    cityDensity = "14–18 Homes / Acre";
    citySqYd = 200;
    cityDetail = "About 180–220 sq. yd. of land, close neighbours and city traffic every day.";
  }

  let nandanaTitle = "";
  let nandanaDetail = "";

  if (budgetCr < turnkeyTotalCr) {
    nandanaTitle = `A full ${plotSqYd.toLocaleString("en-IN")}\u00a0sq.\u00a0yd. freehold plot`;
    nandanaDetail = `About ₹${landCostCr.toFixed(2)} Cr at the first-30 rate of ₹12,499/sq. yd., with about ₹${landOnlyRetainedCr.toFixed(2)} Cr left for an optional cottage whenever you choose.`;
  } else {
    nandanaTitle = `${plotSqYd.toLocaleString("en-IN")}\u00a0sq.\u00a0yd. and a cottage, with about ₹${liquidRetainedCr.toFixed(2)} Cr left`;
    nandanaDetail = `About ₹${landCostCr.toFixed(2)} Cr buys the land. Add an optional cottage on about 20% of it, and about ₹${liquidRetainedCr.toFixed(2)} Cr is still yours.`;
  }

  const nandanaFootprintPct = Math.round((plotSqYd / 1000) * 100);

  const handleBudgetChange = (next: number) => {
    setBudgetCr(next);
    nandanaTrack("InteractiveIntent", {
      action: "budget_slider_change",
      budget_cr: next,
      plot_size: plotSize,
    });
  };

  const handleLockSheet = () => {
    setSelectedTier(isSignature ? "signature_1000" : "mid_666");
    setSelectedPlotSummary(
      isSignature
        ? "1,000 sq. yd. (~₹1.25 Cr Plot · First 30 Rate)"
        : "666.66 sq. yd. (~₹83.33 L Plot · First 30 Rate)"
    );
    scrollToBooking("deal_lock_sheet");
  };

  const segment = (active: boolean) =>
    `min-h-[44px] rounded-xl px-2 text-xs font-semibold transition-colors sm:rounded-full sm:px-4 sm:text-[13px] ${
      active ? "bg-[#12432E] text-white" : "text-[#3C4C43] hover:bg-[#14231B]/5"
    }`;
  const segmentRow =
    "grid grid-cols-2 gap-1 rounded-2xl border border-[#14231B]/15 p-1 sm:flex sm:rounded-full";

  return (
    <section id="value" className={`bg-[#F8F8F4] ${sectionPad}`}>
      <div className={wrap}>
        <h2 className={`max-w-[26ch] ${h2}`}>
          What ₹5 crore buys in the city, and what it buys here.
        </h2>

        <div className="mt-8 flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full lg:w-auto">
            <p className="mb-2 text-sm font-semibold text-[#14231B]">Pick a budget</p>
            <div className={segmentRow} role="group" aria-label="Budget">
              {BUDGET_PRESETS.map((preset) => {
                const active = Math.abs(budgetCr - preset.value) < 0.01;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleBudgetChange(preset.value)}
                    className={segment(active)}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`w-full lg:w-auto ${segmentRow} lg:self-end`} role="group" aria-label="Choose Nandana plot size">
            <button type="button" aria-pressed={isSignature} onClick={() => setPlotSize("1000")} className={segment(isSignature)}>
              1,000 sq. yd. (~₹1.25 Cr)
            </button>
            <button type="button" aria-pressed={!isSignature} onClick={() => setPlotSize("666")} className={segment(!isSignature)}>
              666.66 sq. yd. (~₹83.33 L)
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2" aria-live="polite">
          {/* City option, with its land drawn to scale against 1,000 sq. yd. */}
          <div className="flex flex-col rounded-2xl border border-[#14231B]/15 p-5 sm:p-7">
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Photo
                k={budgetCr < 2.25 ? "city-balcony" : "city-street"}
                alt={budgetCr < 2.25 ? "A balcony facing other towers" : "A tight row of city villas"}
                className="grayscale"
              />
              <div className="absolute bottom-3 left-3 flex items-end gap-3 rounded-lg bg-white/95 p-2.5">
                <div aria-hidden="true" className="relative h-16 w-16 rounded border border-dashed border-[#14231B]/40">
                  <div
                    className="absolute bottom-0 left-0 rounded-bl bg-[#7D8A84] transition-all duration-300"
                    style={{
                      width: `${Math.sqrt(citySqYd / 1000) * 100}%`,
                      height: `${Math.sqrt(citySqYd / 1000) * 100}%`,
                    }}
                  />
                </div>
                <p className="text-[12px] leading-snug text-[#5A6A61]">
                  <span className="block text-base font-semibold text-[#14231B]">~{citySqYd} sq. yd.</span>
                  drawn against 1,000
                  <span className="block">{cityDensity}</span>
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm font-semibold text-[#5A6A61]">A typical West Hyderabad option</p>
            <h3 className={`mt-1 ${h3}`}>{cityTitle}</h3>
            <p className={`mt-2 ${bodyText}`}>{cityDetail}</p>
            <dl className="mt-auto grid grid-cols-2 gap-3 pt-5 text-[13px]">
              <div className="border-t border-[#14231B]/12 pt-3">
                <dt className="text-[#5A6A61]">Your own open ground</dt>
                <dd className="font-semibold text-[#14231B]">Minimal / Paved</dd>
              </div>
              <div className="border-t border-[#14231B]/12 pt-3">
                <dt className="text-[#5A6A61]">Money left over</dt>
                <dd className="font-semibold text-[#14231B]">₹0 Cr</dd>
              </div>
            </dl>
          </div>

          {/* NANDANA */}
          <div className="flex flex-col rounded-2xl bg-[#12432E] p-5 text-white sm:p-7">
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Photo
                k={budgetCr < turnkeyTotalCr ? "gardeners" : "cottage-west"}
                alt={budgetCr < turnkeyTotalCr ? "A couple in their own garden" : "A cottage on its own lawn at Nandana"}
              />
            </div>

            <p className="mt-6 text-sm font-semibold text-white/75">
              NANDANA, ₹12,499/sq. yd. for the first 30 plots
            </p>
            <h3 className="mt-1 text-[clamp(1.55rem,2.2vw,2rem)] font-semibold leading-[1.15] text-white">
              {nandanaTitle}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/90">{nandanaDetail}</p>

            <div className="mt-auto pt-5">
              <div className="mb-1.5 flex flex-wrap justify-between gap-2 text-xs text-white/85">
                <span>80% Open Earth ({earthSqYd} sq. yd.)</span>
                <span>20% Optional Cottage ({cottageSqYd} sq. yd.)</span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div className="h-full bg-white transition-all duration-300" style={{ width: `${Math.round(nandanaFootprintPct * 0.8)}%` }} />
                <div className="h-full bg-[#D3922A] transition-all duration-300" style={{ width: `${Math.round(nandanaFootprintPct * 0.2)}%` }} />
              </div>
              <p className="mt-4 border-t border-white/20 pt-3 text-[13px] text-white/90">
                {phase4SavingsL} less than the Phase 4 price. Estate care Monday to Friday.
              </p>
            </div>
          </div>
        </div>

        <button type="button" onClick={handleLockSheet} className={`mt-8 w-full sm:w-auto ${btnPrimary}`}>
          Get the first-30 cost sheet
        </button>
      </div>
    </section>
  );
}
