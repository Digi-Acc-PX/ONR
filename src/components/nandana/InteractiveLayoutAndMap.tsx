"use client";

import React, { useState } from "react";
import { ArrowUpRight, Bus, ChevronDown, Clock, MapPin, Navigation, ShoppingBag } from "lucide-react";
import { NANDANA_FAQS, type LandmarkPopup } from "@/lib/nandana/config";

interface MapNode extends LandmarkPopup {
  id: string;
  shortLabel: string;
  x: number;
  y: number;
  pathD: string;
  highlight: string;
}

const MAP_NODES: MapNode[] = [
  {
    id: "wipro",
    name: "Wipro Circle / Financial District",
    shortLabel: "Wipro Circle",
    driveTime: "30–40 min (Signal-Free)",
    category: "Commute",
    x: 130,
    y: 68,
    pathD: "M 130 68 Q 230 145, 420 330",
    highlight: "Signal-free ORR South express corridor straight to Eadulapally.",
  },
  {
    id: "orr",
    name: "Outer Ring Road (ORR)",
    shortLabel: "ORR South",
    driveTime: "20–25 min",
    category: "Commute",
    x: 270,
    y: 118,
    pathD: "M 270 118 Q 340 215, 420 330",
    highlight: "Multi-lane high-speed ring road access without city bottlenecking.",
  },
  {
    id: "rgia",
    name: "Shamshabad Airport (RGIA)",
    shortLabel: "Airport (RGIA)",
    driveTime: "30 min",
    category: "Commute",
    x: 560,
    y: 86,
    pathD: "M 560 86 Q 500 205, 420 330",
    highlight: "Direct 30-minute drive for NRIs and frequent flyers.",
  },
  {
    id: "orr-exit-1",
    name: "ORR Exit 1",
    shortLabel: "ORR Exit 1",
    driveTime: "10 min",
    category: "Commute",
    x: 365,
    y: 205,
    pathD: "M 365 205 Q 395 268, 420 330",
    highlight: "Final 10-minute green approach off ORR Exit 1.",
  },
  {
    id: "statue-isha",
    name: "Statue of Equality & Upcoming Isha Foundation",
    shortLabel: "Statue of Equality / Isha",
    driveTime: "Corridor Spiritual Anchors",
    category: "Lifestyle",
    x: 645,
    y: 188,
    pathD: "M 645 188 Q 535 260, 420 330",
    highlight: "Cultural & spiritual landmarks anchoring the southern green belt.",
  },
  {
    id: "kanha",
    name: "Kanha Shanti Vanam",
    shortLabel: "Kanha Shanti Vanam",
    driveTime: "Nearby Wellness & Sports Hub",
    category: "Lifestyle",
    x: 165,
    y: 245,
    pathD: "M 165 245 Q 290 290, 420 330",
    highlight: "Quiet wellness sanctuary and international sports hub nearby.",
  },
  {
    id: "pg",
    name: "Procter & Gamble (P&G)",
    shortLabel: "P&G Campus",
    driveTime: "Corridor Anchor",
    category: "Growth",
    x: 615,
    y: 295,
    pathD: "M 615 295 Q 520 315, 420 330",
    highlight: "Global manufacturing campus anchoring regional infrastructure.",
  },
  {
    id: "adaniconnex",
    name: "AdaniConneX 406 MW Data Centre & Warehouses",
    shortLabel: "AdaniConneX 406 MW",
    driveTime: "Corridor Anchor (Shadnagar / Mekaguda)",
    category: "Growth",
    x: 210,
    y: 365,
    pathD: "M 210 365 Q 315 352, 420 330",
    highlight: "Hyperscale digital infrastructure & industrial growth corridor.",
  },
];

export function InteractiveLayoutAndMap() {
  const [selectedId, setSelectedId] = useState<string>("wipro");
  const [categoryFilter, setCategoryFilter] = useState<"All" | LandmarkPopup["category"]>("All");

  const activeNode = MAP_NODES.find((n) => n.id === selectedId) || MAP_NODES[0];
  const visibleNodes =
    categoryFilter === "All"
      ? MAP_NODES
      : MAP_NODES.filter((n) => n.category === categoryFilter);

  const googleMapsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=Eadulapally,Nandigama+Mandal,Telangana";

  return (
    <div className="space-y-8">
      {/* Header & Category Filter */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C00]">
            Corridor &amp; Drive · Eadulapally, 7 km from Shadnagar
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#1E2622] sm:text-4xl">
            South Hyderabad → ORR Exit 1 → NANDANA
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", "Commute", "Growth", "Lifestyle"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategoryFilter(cat);
                const first = cat === "All" ? MAP_NODES[0] : MAP_NODES.find((n) => n.category === cat);
                if (first) setSelectedId(first.id);
              }}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                categoryFilter === cat
                  ? "border-[#1B3B2B] bg-[#1B3B2B] text-white"
                  : "border-[#D6D0C4] bg-[#F7F5EF] text-[#4E5A54] hover:border-[#1B3B2B]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Map Projection + Route Info Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Stylized SVG Map Projection */}
        <div className="relative overflow-hidden rounded-xl border border-[#D6D0C4] bg-[#F7F5EF] p-4 shadow-sm sm:p-6 lg:col-span-8">
          <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-[#4E5A54]">
            <span>Interactive Corridor Map Projection (Click any landmark node)</span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-[#A67C00]" />
              Golden Harvest Route Arc
            </span>
          </div>

          <svg
            viewBox="0 0 760 420"
            className="h-auto w-full select-none rounded-lg border border-[#D6D0C4]/80 bg-[#F7F5EF]"
            role="img"
            aria-label="Interactive map projection from South Hyderabad and ORR Exit 1 to NANDANA"
          >
            <defs>
              <pattern id="nandana-grid" width="38" height="38" patternUnits="userSpaceOnUse">
                <path
                  d="M 38 0 L 0 0 0 38"
                  fill="none"
                  stroke="#D6D0C4"
                  strokeWidth="0.6"
                  strokeOpacity="0.55"
                />
              </pattern>
            </defs>

            {/* Subtle Topographic Grid */}
            <rect width="760" height="420" fill="url(#nandana-grid)" />

            {/* Stylized ORR Corridor Curve */}
            <path
              d="M 40 135 Q 340 85, 720 140"
              fill="none"
              stroke="#1B3B2B"
              strokeOpacity="0.16"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <text
              x="445"
              y="102"
              fill="#4E5A54"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.4"
            >
              OUTER RING ROAD (ORR SOUTH)
            </text>

            {/* Route Arcs */}
            {MAP_NODES.map((node) => {
              const isVisible =
                categoryFilter === "All" || node.category === categoryFilter;
              const isActive = node.id === activeNode.id;
              if (!isVisible) return null;
              return (
                <path
                  key={`arc-${node.id}`}
                  d={node.pathD}
                  fill="none"
                  stroke={isActive ? "#A67C00" : "#1B3B2B"}
                  strokeOpacity={isActive ? 1 : 0.22}
                  strokeWidth={isActive ? 3.5 : 1.5}
                  strokeDasharray={isActive ? "8 5" : "none"}
                  className={isActive ? "nandana-route-arc" : ""}
                />
              );
            })}

            {/* Clickable Landmark Nodes */}
            {visibleNodes.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                >
                  {isActive && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="16"
                      fill="#A67C00"
                      fillOpacity="0.18"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isActive ? 8 : 6}
                    fill={isActive ? "#A67C00" : "#FFFFFF"}
                    stroke="#1B3B2B"
                    strokeWidth="2.5"
                  />
                  <rect
                    x={node.x - 68}
                    y={node.y + 12}
                    width="136"
                    height="22"
                    rx="4"
                    fill={isActive ? "#1B3B2B" : "#FFFFFF"}
                    stroke={isActive ? "#1B3B2B" : "#D6D0C4"}
                    strokeWidth="1"
                  />
                  <text
                    x={node.x}
                    y={node.y + 26}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill={isActive ? "#FFFFFF" : "#1E2622"}
                  >
                    {node.shortLabel}
                  </text>
                </g>
              );
            })}

            {/* Destination: NANDANA */}
            <g>
              <circle cx="420" cy="330" r="28" fill="#1B3B2B" fillOpacity="0.12" />
              <circle cx="420" cy="330" r="14" fill="#1B3B2B" stroke="#A67C00" strokeWidth="3" />
              <rect
                x="342"
                y="354"
                width="156"
                height="34"
                rx="6"
                fill="#1B3B2B"
              />
              <text
                x="420"
                y="370"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                letterSpacing="2"
                fill="#FFFFFF"
              >
                NANDANA
              </text>
              <text
                x="420"
                y="382"
                textAnchor="middle"
                fontSize="8.5"
                fill="#F7F5EF"
                opacity="0.85"
              >
                Eadulapally · 7 km from Shadnagar
              </text>
            </g>
          </svg>
        </div>

        {/* Compact Route Info Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[#D6D0C4] bg-white p-6 shadow-sm lg:col-span-4">
          <div className="space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5EF] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#A67C00]">
                <MapPin className="h-3 w-3" />
                {activeNode.category} Node
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#1E2622]">
                {activeNode.name}
              </h3>
              <div className="mt-2 inline-flex items-center gap-2 rounded-md bg-[#1B3B2B] px-3 py-1.5 text-xs font-semibold tabular-nums text-white">
                <Clock className="h-3.5 w-3.5 text-[#A67C00]" />
                {activeNode.driveTime}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4E5A54]">
                {activeNode.highlight}
              </p>
            </div>

            {/* Quick Node Selector Pills */}
            <div className="border-t border-[#D6D0C4] pt-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#4E5A54]">
                Quick Route Switch
              </p>
              <div className="flex flex-wrap gap-1.5">
                {visibleNodes.map((n) => (
                  <button
                    key={`pill-${n.id}`}
                    type="button"
                    onClick={() => setSelectedId(n.id)}
                    className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      n.id === activeNode.id
                        ? "bg-[#1B3B2B] text-white"
                        : "bg-[#F7F5EF] text-[#1E2622] hover:bg-[#D6D0C4]/50"
                    }`}
                  >
                    {n.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Ecosystem Proof */}
            <div className="space-y-2 rounded-lg border border-[#D6D0C4] bg-[#F7F5EF] p-4 text-xs text-[#1E2622]">
              <div className="font-semibold uppercase tracking-wider text-[#1B3B2B]">
                Live Daily Ecosystem
              </div>
              <div className="flex items-center gap-2">
                <Bus className="h-3.5 w-3.5 shrink-0 text-[#A67C00]" />
                <span>20+ School Buses passing before 8:30 AM</span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-[#A67C00]" />
                <span>Live Zomato 10–20 min · MedPlus &amp; Rapido active</span>
              </div>
            </div>
          </div>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1B3B2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#254F3A]"
          >
            <Navigation className="h-4 w-4" />
            Open Live Directions in Google Maps
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function NandanaFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D6D0C4] rounded-xl border border-[#D6D0C4] bg-white">
      {NANDANA_FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="px-6 py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-[family-name:var(--font-playfair)] text-base font-semibold text-[#1E2622] sm:text-lg">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#1B3B2B] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-[#4E5A54]">{faq.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
