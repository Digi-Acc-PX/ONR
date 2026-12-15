"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bus, ChevronDown, Clock, MapPin, Navigation, ShoppingBag } from "lucide-react";
import { NANDANA_CONFIG, NANDANA_FAQS } from "@/lib/nandana/config";
import "leaflet/dist/leaflet.css";

type CorridorCategory =
  | "Commute & NH-44"
  | "Hospitals & Schools"
  | "Growth Anchors"
  | "Lifestyle";

interface MapNode {
  id: string;
  name: string;
  shortLabel: string;
  driveTime: string;
  badgeText: string;
  category: CorridorCategory;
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
    driveTime: "~40–45 min (Signal-Free)",
    badgeText: "~40–45 min",
    category: "Commute & NH-44",
    lat: 17.4192,
    lng: 78.3428,
    routeWaypoints: [
      [17.4192, 78.3428],
      [17.345, 78.328],
      [17.2455, 78.3475],
      [17.206, 78.32],
      [17.162, 78.282],
      [17.132, 78.225],
      NANDANA_COORDS,
    ],
    highlight: "Signal-free ORR expressway via ORR Exit 15 (Pedda Golconda / NH-44) to Eadulapally (~50 km).",
  },
  {
    id: "rgia",
    name: "Shamshabad Airport (RGIA)",
    shortLabel: "RGIA Airport",
    driveTime: "~30 min (~28 km)",
    badgeText: "~30 min",
    category: "Commute & NH-44",
    lat: 17.2403,
    lng: 78.4294,
    routeWaypoints: [
      [17.2403, 78.4294],
      [17.2455, 78.3475],
      [17.206, 78.32],
      [17.162, 78.282],
      [17.132, 78.225],
      NANDANA_COORDS,
    ],
    highlight: "Direct ~30-minute airport drive via NH-44 and ORR Exit 15 (~28 km).",
  },
  {
    id: "orr",
    name: "Outer Ring Road (ORR South)",
    shortLabel: "ORR South",
    driveTime: "~20–25 min (~22 km)",
    badgeText: "~20–25 min",
    category: "Commute & NH-44",
    lat: 17.255,
    lng: 78.32,
    routeWaypoints: [
      [17.255, 78.32],
      [17.2455, 78.3475],
      [17.162, 78.282],
      [17.132, 78.225],
      NANDANA_COORDS,
    ],
    highlight: "Multi-lane high-speed ring road access via ORR Exit 15 without city traffic lights.",
  },
  {
    id: "orr-exit-15",
    name: "ORR Exit 15 (Pedda Golconda / NH-44)",
    shortLabel: "ORR Exit 15",
    driveTime: "~20–25 min (~22 km)",
    badgeText: "~20–25 min",
    category: "Commute & NH-44",
    lat: 17.2455,
    lng: 78.3475,
    routeWaypoints: [
      [17.2455, 78.3475],
      [17.195, 78.305],
      [17.162, 78.282],
      [17.132, 78.225],
      NANDANA_COORDS,
    ],
    highlight: "Direct ~22 km NH-44 expressway approach from ORR Exit 15 (Pedda Golconda) to Eadulapally.",
  },
  {
    id: "nh44",
    name: "NH-44 Bengaluru Highway Access",
    shortLabel: "NH-44 Access",
    driveTime: "~4 km · Direct Expressway Spine to Airport & ORR",
    badgeText: "~4 km",
    category: "Commute & NH-44",
    lat: 17.134,
    lng: 78.234,
    routeWaypoints: [
      [17.134, 78.234],
      [17.125, 78.216],
      NANDANA_COORDS,
    ],
    highlight: "Direct expressway spine connecting Shamshabad Airport, ORR, and Shadnagar.",
  },
  {
    id: "shadnagar",
    name: "Shadnagar Railway Station (SHNR) & Town",
    shortLabel: "Shadnagar (SHNR)",
    driveTime: "7 km · ~10–15 min",
    badgeText: "7 km · ~10–15m",
    category: "Commute & NH-44",
    lat: 17.0715,
    lng: 78.2095,
    routeWaypoints: [
      [17.0715, 78.2095],
      [17.095, 78.205],
      NANDANA_COORDS,
    ],
    highlight: "7 km to Shadnagar Town, rail connectivity, daily markets, and local helpers.",
  },
  {
    id: "symbiosis",
    name: "Symbiosis University Hyderabad (SIBM & SIT, Nandigama)",
    shortLabel: "Symbiosis Univ.",
    driveTime: "4.7 km · ~10 min",
    badgeText: "4.7 km · ~10m",
    category: "Hospitals & Schools",
    lat: 17.1485,
    lng: 78.2285,
    routeWaypoints: [
      [17.1485, 78.2285],
      [17.134, 78.215],
      NANDANA_COORDS,
    ],
    highlight: "Premier SIBM & SIT campus in Nandigama just 4.7 km from the estate.",
  },
  {
    id: "pragnya",
    name: "Pragnya Multi-Speciality Hospital (Shadnagar)",
    shortLabel: "Pragnya Hospital",
    driveTime: "~7 km · 24×7 Emergency, ICU & Paediatrics",
    badgeText: "~7 km · 24×7",
    category: "Hospitals & Schools",
    lat: 17.0745,
    lng: 78.2065,
    routeWaypoints: [
      [17.0745, 78.2065],
      [17.098, 78.203],
      NANDANA_COORDS,
    ],
    highlight: "Full 24×7 emergency care, ICU, and paediatrics within 10 minutes.",
  },
  {
    id: "schools",
    name: "Delhi World School & NATCO CBSE School",
    shortLabel: "DWS & NATCO",
    driveTime: "~5–7 km · + 20+ School Buses before 8:30 AM",
    badgeText: "~5–7 km",
    category: "Hospitals & Schools",
    lat: 17.095,
    lng: 78.221,
    routeWaypoints: [
      [17.095, 78.221],
      [17.107, 78.21],
      NANDANA_COORDS,
    ],
    highlight: "Established CBSE schools nearby plus 20+ school buses before 8:30 AM.",
  },
  {
    id: "microsoft-adani",
    name: "Microsoft Data Centre (Nandigama) & AdaniConneX 406 MW",
    shortLabel: "Microsoft & Adani",
    driveTime: "NH-44 Tech & Data Corridor",
    badgeText: "Tech Corridor",
    category: "Growth Anchors",
    lat: 17.157,
    lng: 78.239,
    routeWaypoints: [
      [17.157, 78.239],
      [17.136, 78.218],
      NANDANA_COORDS,
    ],
    highlight: "Hyperscale Microsoft & AdaniConneX 406 MW data centres anchoring NH-44 South.",
  },
  {
    id: "pg",
    name: "Procter & Gamble (P&G)",
    shortLabel: "P&G Campus",
    driveTime: "Corridor Anchor",
    badgeText: "Anchor",
    category: "Growth Anchors",
    lat: 17.139,
    lng: 78.248,
    routeWaypoints: [
      [17.139, 78.248],
      [17.129, 78.225],
      NANDANA_COORDS,
    ],
    highlight: "Global manufacturing campus anchoring regional road & power infrastructure.",
  },
  {
    id: "kanha",
    name: "Kanha Shanti Vanam",
    shortLabel: "Kanha Shanti Vanam",
    driveTime: "10.7 km · ~19 min",
    badgeText: "10.7 km · ~19m",
    category: "Lifestyle",
    lat: 17.1635,
    lng: 78.268,
    routeWaypoints: [
      [17.1635, 78.268],
      [17.142, 78.236],
      [17.129, 78.22],
      NANDANA_COORDS,
    ],
    highlight: "Serene 1,400-acre wellness sanctuary and sports hub 10.7 km away.",
  },
  {
    id: "statue-isha",
    name: "Statue of Equality & Upcoming Isha Foundation",
    shortLabel: "Statue of Equality",
    driveTime: "Corridor Spiritual Anchor",
    badgeText: "Spiritual Hub",
    category: "Lifestyle",
    lat: 17.1865,
    lng: 78.332,
    routeWaypoints: [
      [17.1865, 78.332],
      [17.162, 78.282],
      [17.132, 78.225],
      NANDANA_COORDS,
    ],
    highlight: "Cultural and spiritual landmarks anchoring the southern green belt.",
  },
];

const CATEGORY_TABS: Array<"All" | CorridorCategory> = [
  "All",
  "Commute & NH-44",
  "Hospitals & Schools",
  "Growth Anchors",
  "Lifestyle",
];

export function InteractiveLayoutAndMap() {
  const [selectedId, setSelectedId] = useState<string>("wipro");
  const [categoryFilter, setCategoryFilter] = useState<"All" | CorridorCategory>("All");
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<import("leaflet").Map | null>(null);
  const layerGroupRef = useRef<import("leaflet").LayerGroup | null>(null);

  const activeNode = MAP_NODES.find((n) => n.id === selectedId) || MAP_NODES[0];
  const visibleNodes =
    categoryFilter === "All"
      ? MAP_NODES
      : MAP_NODES.filter((n) => n.category === categoryFilter);

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${NANDANA_CONFIG.lat},${NANDANA_CONFIG.lng}`;

  // Initialize Leaflet map with free OpenStreetMap tiles (zero API key required)
  useEffect(() => {
    let mounted = true;

    async function initMap() {
      const container = mapContainerRef.current;
      if (!container || mapInstanceRef.current) return;

      const L = (await import("leaflet")).default;
      if (!mounted) return;

      const map = L.map(container, {
        center: [17.22, 78.26],
        zoom: 11,
        zoomControl: false,
        scrollWheelZoom: false,
        attributionControl: true,
      });

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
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

      // Landmark markers: compact 12px dot pins when unselected; expanded floating pill for active node only
      visibleNodes.forEach((node) => {
        const isActive = node.id === activeNode.id;

        if (isActive) {
          const activeIcon = L.divIcon({
            className: "nandana-map-pin",
            html: `<div style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;padding:5px 11px;border-radius:9999px;font-size:11px;font-weight:600;background:#1B3B2B;color:#FFFFFF;border:2px solid #A67C00;box-shadow:0 3px 10px rgba(27,59,43,0.3);cursor:pointer;">
              <span style="width:7px;height:7px;border-radius:9999px;background:#A67C00;"></span>
              <span>${node.shortLabel}</span>
              <span style="opacity:0.8;font-weight:500;">· ${node.badgeText}</span>
            </div>`,
            iconSize: [0, 0],
            iconAnchor: [0, 14],
          });
          const marker = L.marker([node.lat, node.lng], {
            icon: activeIcon,
            zIndexOffset: 400,
          }).addTo(group);
          marker.on("click", () => setSelectedId(node.id));
        } else {
          const dotIcon = L.divIcon({
            className: "nandana-map-pin",
            html: `<div style="width:12px;height:12px;border-radius:9999px;background:#1B3B2B;border:2px solid #FFFFFF;box-shadow:0 1px 4px rgba(0,0,0,0.3);cursor:pointer;"></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6],
          });
          const marker = L.marker([node.lat, node.lng], { icon: dotIcon }).addTo(group);
          marker.bindTooltip(`${node.shortLabel} (${node.badgeText})`, {
            direction: "top",
            offset: [0, -6],
          });
          marker.on("click", () => setSelectedId(node.id));
        }
      });

      // Nandana destination expanded pill
      const nandanaIcon = L.divIcon({
        className: "nandana-map-pin",
        html: `<div style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;padding:5px 12px;border-radius:8px;font-size:11px;font-weight:700;letter-spacing:0.06em;background:#1B3B2B;color:#FFFFFF;border:2px solid #A67C00;box-shadow:0 4px 12px rgba(27,59,43,0.35);">
          <span style="width:8px;height:8px;border-radius:9999px;background:#A67C00;"></span>
          <span>Nandana · Eadulapally (7 km Shadnagar)</span>
        </div>`,
        iconSize: [0, 0],
        iconAnchor: [110, 16],
      });
      L.marker(NANDANA_COORDS, { icon: nandanaIcon, zIndexOffset: 500 }).addTo(group);

      map.fitBounds(activeLine.getBounds(), {
        padding: [56, 56],
        animate: true,
        maxZoom: 13,
      });
    }

    renderLayers();

    return () => {
      cancelled = true;
    };
  }, [activeNode, visibleNodes]);

  return (
    <div className="space-y-8">
      {/* Header & 4-Tab Category Filter */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C00]">
            Corridor &amp; Drive · Eadulapally, 7 km from Shadnagar
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#1E2622] sm:text-4xl">
            South Hyderabad → ORR Exit 15 → Nandana
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategoryFilter(cat);
                const first =
                  cat === "All" ? MAP_NODES[0] : MAP_NODES.find((n) => n.category === cat);
                if (first) setSelectedId(first.id);
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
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

      {/* Real Live Roads OpenStreetMap + Route Info Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col overflow-hidden rounded-xl border border-[#D6D0C4] bg-[#F7F5EF] shadow-sm lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#D6D0C4] bg-[#F7F5EF] px-4 py-2.5 text-[11px] font-medium text-[#4E5A54]">
            <span>Real Roads: ORR South, NH-44 Bengaluru Hwy, ORR Exit 15, Shadnagar &amp; Eadulapally</span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-[#A67C00]" />
              Active Route
            </span>
          </div>
          <div className="relative flex-1">
            <div
              ref={mapContainerRef}
              className="h-full min-h-[460px] w-full"
              aria-label="Interactive OpenStreetMap showing real Hyderabad roads to Nandana"
            />
            <div className="absolute left-3 top-3 z-[400] flex flex-col overflow-hidden rounded-lg border border-[#D6D0C4] bg-white shadow-md">
              <button
                type="button"
                onClick={() => mapInstanceRef.current?.zoomIn()}
                aria-label="Zoom in map"
                className="flex h-8 w-8 items-center justify-center border-b border-[#D6D0C4] text-base font-semibold text-[#1B3B2B] hover:bg-[#F7F5EF]"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => mapInstanceRef.current?.zoomOut()}
                aria-label="Zoom out map"
                className="flex h-8 w-8 items-center justify-center text-base font-semibold text-[#1B3B2B] hover:bg-[#F7F5EF]"
              >
                −
              </button>
            </div>
          </div>
        </div>

        {/* Compact Route Info Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[#D6D0C4] bg-white p-6 shadow-sm lg:col-span-4">
          <div className="space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5EF] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#A67C00]">
                <MapPin className="h-3 w-3" />
                {activeNode.category}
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

            {/* Quick Route Switch List with Commute Times */}
            <div className="border-t border-[#D6D0C4] pt-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#4E5A54]">
                Quick Route Switch
              </p>
              <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
                {visibleNodes.map((n) => {
                  const isActive = n.id === activeNode.id;
                  return (
                    <button
                      key={`pill-${n.id}`}
                      type="button"
                      onClick={() => setSelectedId(n.id)}
                      className={`flex items-center justify-between gap-2 rounded px-3 py-1.5 text-left text-[11px] font-medium transition-colors ${
                        isActive
                          ? "bg-[#1B3B2B] text-white"
                          : "bg-[#F7F5EF] text-[#1E2622] hover:bg-[#D6D0C4]/50"
                      }`}
                    >
                      <span className="truncate">{n.shortLabel}</span>
                      <span
                        className={`shrink-0 tabular-nums text-[10px] ${
                          isActive ? "text-[#F7F5EF]/90" : "text-[#4E5A54]"
                        }`}
                      >
                        {n.badgeText}
                      </span>
                    </button>
                  );
                })}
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
