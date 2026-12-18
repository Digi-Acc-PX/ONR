"use client";

import React, { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { nandanaTrack } from "@/lib/nandana/telemetry";

type CategoryKey = "essentials" | "wellness" | "future";

interface LandmarkItem {
  name: string;
  note: string;
  time: string;
  status: string;
  coords: [number, number];
}

const NANDANA_COORDS: [number, number] = [17.1012, 78.2155];

const CATEGORIES: Array<{ key: CategoryKey; label: string }> = [
  { key: "essentials", label: "Swiggy & Medical" },
  { key: "wellness", label: "Universities & Wellness" },
  { key: "future", label: "Data Centers & Growth" },
];

const LANDMARKS_BY_CAT: Record<CategoryKey, LandmarkItem[]> = {
  essentials: [
    {
      name: "Shadnagar Town & Swiggy Hub",
      note: "Doorstep food delivery, groceries & pharmacies (4 km)",
      time: "~13–20 min",
      status: "Active",
      coords: [17.0715, 78.2035],
    },
    {
      name: "Shadnagar Government Hospital",
      note: "Accessible medical care minutes away",
      time: "13 min",
      status: "Active",
      coords: [17.0695, 78.2062],
    },
    {
      name: "Shadnagar Railway Station",
      note: "Rail connectivity with ongoing upgrade works",
      time: "20 min",
      status: "Active",
      coords: [17.068, 78.2015],
    },
    {
      name: "RGIA International Airport",
      note: "Direct NH-44 corridor to Shamshabad",
      time: "51 min",
      status: "Active",
      coords: [17.2403, 78.4294],
    },
  ],
  wellness: [
    {
      name: "Symbiosis International University",
      note: "SIT & SIBM Hyderabad in Nandigama Mandal",
      time: "10 min",
      status: "Operational",
      coords: [17.1368, 78.2141],
    },
    {
      name: "Kanha Shanti Vanam",
      note: "Heartfulness global meditation sanctuary",
      time: "19 min",
      status: "Operational",
      coords: [17.1764, 78.2741],
    },
    {
      name: "Heartfulness International School",
      note: "Nature-integrated schooling nearby",
      time: "22 min",
      status: "Operational",
      coords: [17.179, 78.279],
    },
    {
      name: "NRSC (ISRO) Campus",
      note: "National Remote Sensing Centre, Shadnagar",
      time: "29 min",
      status: "Operational",
      coords: [17.0285, 78.1872],
    },
  ],
  future: [
    {
      name: "AWS Data Center (Chandanvelly)",
      note: "Operational Hyderabad cloud campus, expanding",
      time: "~25–30 min",
      status: "Operational",
      coords: [17.2121, 78.1857],
    },
    {
      name: "Penjerla & Kothur Industrial Belt",
      note: "Logistics & employment growth corridor",
      time: "33 min",
      status: "Operational",
      coords: [17.152, 78.292],
    },
    {
      name: "Regional Ring Road (RRR)",
      note: "Southern Telangana orbital connectivity",
      time: "Corridor",
      status: "Proposed",
      coords: [17.095, 78.26],
    },
    {
      name: "Isha Yoga Center (Shabad)",
      note: "300-acre wellness campus reported in Shabad",
      time: "Nearby Belt",
      status: "Reported / Proposed",
      coords: [17.153, 78.141],
    },
  ],
};

const QUICK_FAQS = [
  {
    q: "How is NANDANA different from a remote farmhouse?",
    a: "At Eadulapally (4 km off NH-44), NANDANA is 10 min from Symbiosis University, 13 min from Shadnagar Government Hospital, 19 min from Kanha Shanti Vanam, and minutes from Shadnagar Town with active Swiggy delivery and pharmacies.",
  },
  {
    q: "Do I have to build a cottage right away?",
    a: "No. Plot ownership is independent of cottage construction—enjoy your 1,000 or 666.66 sq. yd. land as a garden first and build an optional ~20% footprint cottage on your own timeline (separate scope, cost & approvals).",
  },
  {
    q: "Can I work from home here or host occasional weekend stays?",
    a: "Yes—zero internal traffic and quick NH-44/Airport reach make it ideal for calm remote workweeks, and owners may explore occasional weekend hosting subject to community guidelines and local norms.",
  },
];

export function ConnectedCountrysideMap() {
  const [activeCat, setActiveCat] = useState<CategoryKey>("essentials");
  const [activeIndex, setActiveIndex] = useState(0);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const nandanaPinRef = useRef<import("leaflet").CircleMarker | null>(null);
  const markersRef = useRef<import("leaflet").CircleMarker[]>([]);
  const leafletRef = useRef<typeof import("leaflet") | null>(null);

  const items = LANDMARKS_BY_CAT[activeCat];

  useEffect(() => {
    let cancelled = false;
    if (!mapContainerRef.current || mapRef.current) return;

    void import("leaflet").then((L) => {
      if (cancelled || !mapContainerRef.current) return;
      leafletRef.current = L;

      const map = L.map(mapContainerRef.current, {
        scrollWheelZoom: false,
      }).setView(NANDANA_COORDS, 11);

      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri",
          maxZoom: 17,
        }
      ).addTo(map);

      const nandanaPin = L.circleMarker(NANDANA_COORDS, {
        radius: 9,
        fillColor: "#12432E",
        color: "#FFFFFF",
        weight: 3,
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup("<strong>NANDANA</strong><br/>60 Acres · Eadulapally")
        .openPopup();

      mapRef.current = map;
      nandanaPinRef.current = nandanaPin;

      // Render initial markers
      const initialItems = LANDMARKS_BY_CAT.essentials;
      const newMarkers: import("leaflet").CircleMarker[] = [];
      initialItems.forEach((item) => {
        const m = L.circleMarker(item.coords, {
          radius: 7,
          fillColor: "#0B71A2",
          color: "#FFFFFF",
          weight: 2,
          fillOpacity: 0.95,
        })
          .addTo(map)
          .bindPopup(`<strong>${item.name}</strong><br/>${item.time}`);
        newMarkers.push(m);
      });
      markersRef.current = newMarkers;
      map.fitBounds(L.featureGroup([nandanaPin, ...newMarkers]).getBounds().pad(0.22));
    });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    const nandanaPin = nandanaPinRef.current;
    if (!L || !map || !nandanaPin) return;

    markersRef.current.forEach((m) => map.removeLayer(m));
    const nextMarkers: import("leaflet").CircleMarker[] = [];
    items.forEach((item) => {
      const m = L.circleMarker(item.coords, {
        radius: 7,
        fillColor: "#0B71A2",
        color: "#FFFFFF",
        weight: 2,
        fillOpacity: 0.95,
      })
        .addTo(map)
        .bindPopup(`<strong>${item.name}</strong><br/>${item.time}`);
      nextMarkers.push(m);
    });
    markersRef.current = nextMarkers;
    map.fitBounds(L.featureGroup([nandanaPin, ...nextMarkers]).getBounds().pad(0.22));
  }, [activeCat, items]);

  const handleLandmarkClick = (idx: number) => {
    setActiveIndex(idx);
    const map = mapRef.current;
    const marker = markersRef.current[idx];
    if (map && marker) {
      map.flyTo(items[idx].coords, 12, { duration: 0.7 });
      marker.openPopup();
    }
    nandanaTrack("InteractiveIntent", {
      action: "corridor_landmark",
      landmark: items[idx].name,
    });
  };

  return (
    <section
      id="connected"
      className="border-t border-[#12432E]/15 bg-[#FAF8F4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#07547A]">
          First in Its Segment · Connected Countryside
        </p>
        <h2 className="mt-1.5 max-w-[22ch] font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
          Farmhouse calm—
          <span className="italic text-[#12432E]">
            with Swiggy, hospital &amp; universities minutes away.
          </span>
        </h2>

        {/* 3 Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => {
                setActiveCat(cat.key);
                setActiveIndex(0);
              }}
              className={`min-h-[42px] rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${
                activeCat === cat.key
                  ? "border-[#0B71A2] bg-[#0B71A2] text-white"
                  : "border-[#12432E]/25 bg-white text-[#101C16] hover:border-[#0B71A2]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Landmarks List + Keyless ArcGIS Leaflet Map */}
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="border-t border-[#12432E]/25">
            {items.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => handleLandmarkClick(idx)}
                className={`flex w-full items-baseline justify-between gap-3 border-b border-[#12432E]/15 px-2.5 py-3.5 text-left transition-colors ${
                  activeIndex === idx ? "bg-[#0B71A2]/[0.07]" : "hover:bg-[#0B71A2]/[0.05]"
                }`}
              >
                <div>
                  <div className="text-[15px] font-semibold text-[#101C16]">
                    {item.name}{" "}
                    <span className="ml-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[#07547A]">
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-[#4A5F54]">{item.note}</div>
                </div>
                <div className="text-xs font-bold text-[#12432E] whitespace-nowrap tabular-nums">
                  {item.time}
                </div>
              </button>
            ))}
          </div>

          <div
            ref={mapContainerRef}
            aria-label="Interactive Shadnagar corridor map"
            className="z-[1] h-[320px] w-full rounded-xl border border-[#12432E]/25 bg-[#F3EFE7] sm:h-[390px]"
          />
        </div>

        {/* Collapsed AEO FAQs */}
        <div className="mt-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
            Quick Answers Before You Drive Down
          </p>
          <div className="mt-4 border-t border-[#12432E]/25">
            {QUICK_FAQS.map((faq) => (
              <details key={faq.q} className="group border-b border-[#12432E]/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3.5 font-[family-name:var(--font-cormorant)] text-[1.3rem] font-medium text-[#101C16] [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <span className="font-sans text-base font-bold text-[#12432E] group-open:hidden">
                    +
                  </span>
                  <span className="hidden font-sans text-base font-bold text-[#12432E] group-open:inline">
                    &minus;
                  </span>
                </summary>
                <div className="max-w-[72ch] pb-4 text-sm leading-relaxed text-[#283B32]">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
