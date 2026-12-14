"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bus, ChevronDown, Clock, MapPin, Navigation, ShoppingBag } from "lucide-react";
import { NANDANA_CONFIG, NANDANA_FAQS, type LandmarkPopup } from "@/lib/nandana/config";
import "leaflet/dist/leaflet.css";

interface MapNode extends LandmarkPopup {
  id: string;
  shortLabel: string;
  lat: number;
  lng: number;
  routeWaypoints: Array<[number, number]>;
  highlight: string;
}

const NANDANA_COORDS: [number, number] = [NANDANA_CONFIG.lat, NANDANA_CONFIG.lng];

const MAP_NODES: MapNode[] = [
  {
    id: "wipro",
    name: "Wipro Circle / Financial District",
    shortLabel: "Wipro Circle",
    driveTime: "30–40 min (Signal-Free)",
    category: "Commute",
    lat: 17.4192,
    lng: 78.3428,
    routeWaypoints: [
      [17.4192, 78.3428],
      [17.345, 78.328],
      [17.255, 78.32],
      [17.206, 78.368],
      [17.162, 78.282],
      [17.129, 78.228],
      NANDANA_COORDS,
    ],
    highlight: "Signal-free ORR South expressway straight to ORR Exit 1 and Eadulapally.",
  },
  {
    id: "orr",
    name: "Outer Ring Road (ORR)",
    shortLabel: "ORR South",
    driveTime: "20–25 min",
    category: "Commute",
    lat: 17.255,
    lng: 78.32,
    routeWaypoints: [
      [17.255, 78.32],
      [17.206, 78.368],
      [17.162, 78.282],
      [17.129, 78.228],
      NANDANA_COORDS,
    ],
    highlight: "Multi-lane high-speed ring road access without city traffic lights.",
  },
  {
    id: "rgia",
    name: "Shamshabad Airport (RGIA)",
    shortLabel: "RGIA Airport",
    driveTime: "30 min",
    category: "Commute",
    lat: 17.2403,
    lng: 78.4294,
    routeWaypoints: [
      [17.2403, 78.4294],
      [17.206, 78.368],
      [17.162, 78.282],
      [17.129, 78.228],
      NANDANA_COORDS,
    ],
    highlight: "Direct 30-minute airport drive via ORR Exit 1 and NH-44 corridor.",
  },
  {
    id: "orr-exit-1",
    name: "ORR Exit 1",
    shortLabel: "ORR Exit 1",
    driveTime: "10 min",
    category: "Commute",
    lat: 17.206,
    lng: 78.368,
    routeWaypoints: [
      [17.206, 78.368],
      [17.162, 78.282],
      [17.129, 78.228],
      NANDANA_COORDS,
    ],
    highlight: "Final 10-minute green approach off ORR Exit 1 toward Eadulapally.",
  },
  {
    id: "statue-isha",
    name: "Statue of Equality & Upcoming Isha Foundation",
    shortLabel: "Statue of Equality",
    driveTime: "Corridor Spiritual Anchors",
    category: "Lifestyle",
    lat: 17.1865,
    lng: 78.332,
    routeWaypoints: [
      [17.1865, 78.332],
      [17.162, 78.282],
      [17.129, 78.228],
      NANDANA_COORDS,
    ],
    highlight: "Cultural and spiritual landmarks anchoring the southern green belt.",
  },
  {
    id: "kanha",
    name: "Kanha Shanti Vanam",
    shortLabel: "Kanha Shanti Vanam",
    driveTime: "Nearby Wellness & Sports Hub",
    category: "Lifestyle",
    lat: 17.1635,
    lng: 78.268,
    routeWaypoints: [
      [17.1635, 78.268],
      [17.139, 78.248],
      [17.129, 78.228],
      NANDANA_COORDS,
    ],
    highlight: "Quiet wellness sanctuary and international sports hub minutes away.",
  },
  {
    id: "pg",
    name: "Procter & Gamble (P&G)",
    shortLabel: "P&G Campus",
    driveTime: "Corridor Anchor",
    category: "Growth",
    lat: 17.139,
    lng: 78.248,
    routeWaypoints: [
      [17.139, 78.248],
      [17.129, 78.228],
      NANDANA_COORDS,
    ],
    highlight: "Global manufacturing campus anchoring regional infrastructure.",
  },
  {
    id: "adaniconnex",
    name: "AdaniConneX 406 MW Data Centre & Warehouses",
    shortLabel: "AdaniConneX 406 MW",
    driveTime: "Corridor Anchor (Shadnagar / Mekaguda)",
    category: "Growth",
    lat: 17.071,
    lng: 78.205,
    routeWaypoints: [
      [17.071, 78.205],
      [17.095, 78.208],
      NANDANA_COORDS,
    ],
    highlight: "Hyperscale digital infrastructure & industrial growth corridor near Shadnagar.",
  },
];

export function InteractiveLayoutAndMap() {
  const [selectedId, setSelectedId] = useState<string>("wipro");
  const [categoryFilter, setCategoryFilter] = useState<"All" | LandmarkPopup["category"]>("All");
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<import("leaflet").Map | null>(null);
  const layerGroupRef = useRef<import("leaflet").LayerGroup | null>(null);

  const activeNode = MAP_NODES.find((n) => n.id === selectedId) || MAP_NODES[0];
  const visibleNodes =
    categoryFilter === "All"
      ? MAP_NODES
      : MAP_NODES.filter((n) => n.category === categoryFilter);

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${NANDANA_CONFIG.lat},${NANDANA_CONFIG.lng}`;

  // Initialize Leaflet map with CartoDB Positron light tiles
  useEffect(() => {
    let mounted = true;

    async function initMap() {
      const container = mapContainerRef.current;
      if (!container || mapInstanceRef.current) return;

      const L = (await import("leaflet")).default;
      if (!mounted) return;

      const map = L.map(container, {
        center: [17.24, 78.29],
        zoom: 10,
        scrollWheelZoom: false,
        attributionControl: true,
      });

      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        subdomains: "abcd",
        maxZoom: 18,
      }).addTo(map);

      const group = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
      layerGroupRef.current = group;
    }

    initMap();

    return () => {
      mounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        layerGroupRef.current = null;
      }
    };
  }, []);

  // Update markers & road-following polyline when activeNode or filter changes
  useEffect(() => {
    let cancelled = false;

    async function renderLayers() {
      const map = mapInstanceRef.current;
      const group = layerGroupRef.current;
      if (!map || !group) {
        // Retry briefly if dynamic Leaflet import is still settling
        const t = setTimeout(renderLayers, 150);
        return () => clearTimeout(t);
      }

      const L = (await import("leaflet")).default;
      if (cancelled) return;

      group.clearLayers();

      // Road-following polyline for selected landmark
      const activeLine = L.polyline(activeNode.routeWaypoints, {
        color: "#A67C00",
        weight: 4,
        opacity: 0.95,
        dashArray: "8 6",
      }).addTo(group);

      // Landmark markers
      visibleNodes.forEach((node) => {
        const isActive = node.id === activeNode.id;
        const icon = L.divIcon({
          className: "nandana-map-pin",
          html: `<div style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;padding:4px 10px;border-radius:9999px;font-size:11px;font-weight:600;background:${
            isActive ? "#1B3B2B" : "#FFFFFF"
          };color:${isActive ? "#FFFFFF" : "#1E2622"};border:2px solid ${
            isActive ? "#A67C00" : "#1B3B2B"
          };box-shadow:0 2px 6px rgba(0,0,0,0.16);cursor:pointer;">
            <span style="width:7px;height:7px;border-radius:9999px;background:${
              isActive ? "#A67C00" : "#1B3B2B"
            };"></span>
            ${node.shortLabel}
          </div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 14],
        });

        const marker = L.marker([node.lat, node.lng], { icon }).addTo(group);
        marker.on("click", () => setSelectedId(node.id));
      });

      // NANDANA destination pin
      const nandanaIcon = L.divIcon({
        className: "nandana-map-pin",
        html: `<div style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;padding:5px 12px;border-radius:8px;font-size:12px;font-weight:700;letter-spacing:0.08em;background:#1B3B2B;color:#FFFFFF;border:2px solid #A67C00;box-shadow:0 4px 12px rgba(27,59,43,0.35);">
          <span style="width:8px;height:8px;border-radius:9999px;background:#A67C00;"></span>
          NANDANA
        </div>`,
        iconSize: [0, 0],
        iconAnchor: [48, 16],
      });
      L.marker(NANDANA_COORDS, { icon: nandanaIcon, zIndexOffset: 500 }).addTo(group);

      const bounds = activeLine.getBounds().pad(0.22);
      map.fitBounds(bounds, { animate: true, maxZoom: 12 });
    }

    renderLayers();

    return () => {
      cancelled = true;
    };
  }, [activeNode, visibleNodes]);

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
                const first =
                  cat === "All" ? MAP_NODES[0] : MAP_NODES.find((n) => n.category === cat);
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

      {/* Real Live Roads Leaflet Map + Route Info Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="relative overflow-hidden rounded-xl border border-[#D6D0C4] bg-[#F7F5EF] shadow-sm lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#D6D0C4] bg-[#F7F5EF] px-4 py-2.5 text-[11px] font-medium text-[#4E5A54]">
            <span>Live Corridor Roads (ORR South, NH-44, ORR Exit 1, Shadnagar, Eadulapally)</span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-[#A67C00]" />
              Active Route Polyline
            </span>
          </div>
          <div
            ref={mapContainerRef}
            className="h-[380px] w-full sm:h-[440px]"
            aria-label="Interactive corridor map showing real Hyderabad roads to NANDANA"
          />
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
