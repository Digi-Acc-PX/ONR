"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";

interface VillaModel {
  id: "west" | "east" | "canopy";
  name: string;
  tag: string;
  areaSft: string;
  facing: string;
  renderImage: string;
  planImage?: string;
  highlights: string[];
}

const VILLA_MODELS: VillaModel[] = [
  {
    id: "west",
    name: "West-Facing 3BHK Villa",
    tag: "Primary Model",
    areaSft: "2,194.5 sft",
    facing: "West Facing",
    renderImage: "/media/nandana/west-villa.jpg",
    planImage: "/media/nandana/west-plan.jpg",
    highlights: [
      "3 spacious bedrooms with natural cross-ventilation",
      "Private veranda overlooking 800 sq. yd. orchard & plunge pool",
      "Open-plan living & dining opening to kitchen garden",
    ],
  },
  {
    id: "east",
    name: "East-Facing 3BHK Villa",
    tag: "Morning Sun Layout",
    areaSft: "2,186.9 sft",
    facing: "East Facing",
    renderImage: "/media/nandana/east-villa.jpg",
    planImage: "/media/nandana/east-plan.jpg",
    highlights: [
      "East-facing morning courtyard & sit-out veranda",
      "3 bedrooms designed for multi-generational weekend stays",
      "Optional biophilic plunge pool & outdoor shower deck",
    ],
  },
  {
    id: "canopy",
    name: "Canopy House",
    tag: "Signature Estate Villa",
    areaSft: "~3,000 sft",
    facing: "Custom Orientation",
    renderImage: "/media/nandana/canopy-house.jpg",
    highlights: [
      "Expansive pavilion-style weekend residence for large families",
      "Double-height living room & wrap-around shaded decks",
      "Dedicated outdoor entertaining terrace & guest suite",
    ],
  },
];

export function VillaShowcaseAndPricing() {
  const [activeId, setActiveId] = useState<VillaModel["id"]>("west");
  const [viewMode, setViewMode] = useState<"render" | "plan">("render");

  const active = VILLA_MODELS.find((v) => v.id === activeId) || VILLA_MODELS[0];
  const canShowPlan = Boolean(active.planImage);
  const displayImg = viewMode === "plan" && active.planImage ? active.planImage : active.renderImage;

  const waUrl = `https://wa.me/919581919198?text=${encodeURIComponent(
    `Hi One Nine Rezo team, please share the itemized 7-day validity cost sheet & floor plan for ${active.name} (${active.areaSft}) at Nandana.`
  )}`;

  return (
    <div id="villa-models" className="space-y-8">
      {/* Model Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {VILLA_MODELS.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={() => {
                setActiveId(model.id);
                if (!model.planImage) setViewMode("render");
              }}
              className={`rounded-lg border px-4 py-2.5 text-left text-xs transition-colors ${
                activeId === model.id
                  ? "border-[#0B71A2] bg-[#0B71A2] text-white"
                  : "border-[#E6D9D0] bg-white text-[#20272B] hover:border-[#0B71A2]"
              }`}
            >
              <div className="font-semibold">{model.name}</div>
              <div
                className={`mt-0.5 text-[11px] tabular-nums ${
                  activeId === model.id ? "text-white/85" : "text-[#4B5866]"
                }`}
              >
                {model.areaSft} · {model.tag}
              </div>
            </button>
          ))}
        </div>

        {canShowPlan && (
          <div className="inline-flex rounded-lg border border-[#E6D9D0] bg-white p-1 text-xs">
            <button
              type="button"
              onClick={() => setViewMode("render")}
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                viewMode === "render" ? "bg-[#20272B] text-white" : "text-[#4B5866]"
              }`}
            >
              Villa Elevation
            </button>
            <button
              type="button"
              onClick={() => setViewMode("plan")}
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                viewMode === "plan" ? "bg-[#20272B] text-white" : "text-[#4B5866]"
              }`}
            >
              Floor Plan
            </button>
          </div>
        )}
      </div>

      {/* Villa Display + Transparent Pricing Card */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="overflow-hidden rounded-xl border border-[#E6D9D0] bg-white lg:col-span-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={displayImg}
            alt={`${active.name} (${active.areaSft})`}
            loading="lazy"
            className={`aspect-[16/10] w-full ${
              viewMode === "plan" ? "bg-[#F6F1EC] object-contain p-4" : "object-cover"
            }`}
          />
        </div>

        <div className="space-y-5 rounded-xl border border-[#E6D9D0] bg-white p-6 sm:p-7 lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-[#1B7A58]">
              {active.facing} · {active.tag}
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-exo2)] text-2xl font-semibold text-[#20272B]">
              {active.name}
            </h3>
            <p className="mt-1 text-sm font-medium tabular-nums text-[#0B71A2]">
              Built-up Area: {active.areaSft}
            </p>
          </div>

          <ul className="space-y-2 border-y border-[#E6E8EB] py-4 text-sm text-[#4B5866]">
            {active.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B7A58]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-2 rounded-lg border border-[#E6D9D0] bg-[#F6F1EC] p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-medium text-[#4B5866]">Land Launch Rate (First 30 Plots)</span>
              <span className="font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#20272B]">
                ₹12,499 / sq. yd.
              </span>
            </div>
            <p className="text-xs text-[#4B5866]">
              Cottage construction cost is additional.
            </p>
            <div className="border-t border-[#E6D9D0] pt-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#0B71A2]">
                  Indicative Turnkey Budget (Plot + 3BHK Villa)
                </span>
                <span className="whitespace-nowrap font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#0B71A2]">
                  From ~₹1.85 Cr
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#4B5866]">
                Indicative estimate; request an itemized 7-day validity cost sheet on WhatsApp.
              </p>
            </div>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#12709D]"
          >
            <MessageCircle className="h-4 w-4" />
            Get Brochure &amp; Cost Sheet on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
