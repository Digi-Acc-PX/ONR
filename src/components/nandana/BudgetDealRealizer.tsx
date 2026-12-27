"use client";

import React, { useState } from "react";
import { Photo } from "./Photo";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { useNandanaContent } from "./content";
import { bodyText, btnPrimary, h2, h3, sectionPad, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

/** Puts the numbers into a sentence written in the CMS. */
const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(size|land|left|rate|saving)\}/g, (whole, key: string) => values[key] ?? whole);

export function BudgetDealRealizer() {
  const { setSelectedPlotSummary, setSelectedTier, scrollToBooking } = useNandanaExperience();
  const { price } = useNandanaContent();
  // Opens on the biggest budget, the city villa.
  const [budgetCr, setBudgetCr] = useState<number>(price.budgets[price.budgets.length - 1].crore);
  const [plotSize, setPlotSize] = useState<"1000" | "666">("1000");

  const isSignature = plotSize === "1000";
  const plotSqYd = isSignature ? 1000 : 666.66;
  const earthSqYd = isSignature ? 800 : 533;
  const cottageSqYd = isSignature ? 200 : 133;
  const size = isSignature ? price.large : price.small;
  const landCostCr = size.landCrore;
  const estCottageCr = size.cottageCrore;
  const turnkeyTotalCr = landCostCr + estCottageCr;
  const liquidRetainedCr = Math.max(0, budgetCr - turnkeyTotalCr);
  const landOnlyRetainedCr = Math.max(0, budgetCr - landCostCr);

  const options = price.cityOptions;
  const city = budgetCr < 2.25 ? options.flat : budgetCr < 3.75 ? options.rowVilla : options.villa;

  const landOnly = budgetCr < turnkeyTotalCr;
  const values = {
    size: plotSqYd.toLocaleString("en-IN"),
    land: landCostCr.toFixed(2),
    left: (landOnly ? landOnlyRetainedCr : liquidRetainedCr).toFixed(2),
    rate: price.ratePerSqYd.toLocaleString("en-IN"),
    saving: size.saving,
  };
  const nandanaTitle = fill(landOnly ? price.landOnlyTitle : price.cottageTitle, values);
  const nandanaDetail = fill(landOnly ? price.landOnlyText : price.cottageText, values);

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
    setSelectedPlotSummary(size.formSummary);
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
          {price.title}
        </h2>

        <div className="mt-8 flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full lg:w-auto">
            <p className="mb-2 text-sm font-semibold text-[#14231B]">{price.budgetLabel}</p>
            <div className={segmentRow} role="group" aria-label="Budget">
              {price.budgets.map((preset, i) => {
                const active = Math.abs(budgetCr - preset.crore) < 0.01;
                return (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleBudgetChange(preset.crore)}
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
              {price.large.button}
            </button>
            <button type="button" aria-pressed={!isSignature} onClick={() => setPlotSize("666")} className={segment(!isSignature)}>
              {price.small.button}
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2" aria-live="polite">
          {/* City option, with its land drawn to scale against 1,000 sq. yd. */}
          <div className="flex flex-col rounded-2xl border border-[#14231B]/15 p-5 sm:p-7">
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Photo
                k={city.photo}
                alt={city.photoDescription}
                className="grayscale"
              />
              <div className="absolute bottom-3 left-3 flex items-end gap-3 rounded-lg bg-white/95 p-2.5">
                <div aria-hidden="true" className="relative h-16 w-16 rounded border border-dashed border-[#14231B]/40">
                  <div
                    className="absolute bottom-0 left-0 rounded-bl bg-[#7D8A84] transition-all duration-300"
                    style={{
                      width: `${Math.sqrt(city.sqYd / 1000) * 100}%`,
                      height: `${Math.sqrt(city.sqYd / 1000) * 100}%`,
                    }}
                  />
                </div>
                <p className="text-[12px] leading-snug text-[#5A6A61]">
                  <span className="block text-base font-semibold text-[#14231B]">~{city.sqYd} sq. yd.</span>
                  {price.drawnAgainst}
                  <span className="block">{city.density}</span>
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm font-semibold text-[#5A6A61]">{price.cityHeading}</p>
            <h3 className={`mt-1 ${h3}`}>{city.title}</h3>
            <p className={`mt-2 ${bodyText}`}>{city.text}</p>
            <dl className="mt-auto grid grid-cols-2 gap-3 pt-5 text-[13px]">
              <div className="border-t border-[#14231B]/12 pt-3">
                <dt className="text-[#5A6A61]">{price.cityGroundLabel}</dt>
                <dd className="font-semibold text-[#14231B]">{price.cityGroundValue}</dd>
              </div>
              <div className="border-t border-[#14231B]/12 pt-3">
                <dt className="text-[#5A6A61]">{price.cityMoneyLabel}</dt>
                <dd className="font-semibold text-[#14231B]">{price.cityMoneyValue}</dd>
              </div>
            </dl>
          </div>

          {/* NANDANA */}
          <div className="flex flex-col rounded-2xl bg-[#12432E] p-5 text-white sm:p-7">
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Photo
                k={landOnly ? price.landOnlyPhoto : price.cottagePhoto}
                alt={landOnly ? price.landOnlyPhotoDescription : price.cottagePhotoDescription}
              />
            </div>

            <p className="mt-6 text-sm font-semibold text-white/75">
              {fill(price.hereHeading, values)}
            </p>
            <h3 className="mt-1 text-[clamp(1.55rem,2.2vw,2rem)] font-semibold leading-[1.15] text-white">
              {nandanaTitle}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/90">{nandanaDetail}</p>

            <div className="mt-auto pt-5">
              <div className="mb-1.5 flex flex-wrap justify-between gap-2 text-xs text-white/85">
                <span>{price.openEarthLabel} ({earthSqYd} sq. yd.)</span>
                <span>{price.cottageShareLabel} ({cottageSqYd} sq. yd.)</span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div className="h-full bg-white transition-all duration-300" style={{ width: `${Math.round(nandanaFootprintPct * 0.8)}%` }} />
                <div className="h-full bg-[#D3922A] transition-all duration-300" style={{ width: `${Math.round(nandanaFootprintPct * 0.2)}%` }} />
              </div>
              <p className="mt-4 border-t border-white/20 pt-3 text-[13px] text-white/90">
                {fill(price.savingLine, values)}
              </p>
            </div>
          </div>
        </div>

        <button type="button" onClick={handleLockSheet} className={`mt-8 w-full sm:w-auto ${btnPrimary}`}>
          {price.costSheetButton}
        </button>
      </div>
    </section>
  );
}
