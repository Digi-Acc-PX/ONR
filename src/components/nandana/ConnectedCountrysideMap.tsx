"use client";

import React, { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { h2, h3, sectionPad, tab, tabRow, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";
import { useNandanaContent } from "./content";

const NANDANA_COORDS: [number, number] = [17.1012, 78.2155];

/** Popups take HTML, so words typed in the CMS are made safe first. */
const plain = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

type Place = { name: string; time: string; latitude: number; longitude: number };

function pin(L: typeof import("leaflet"), map: import("leaflet").Map, place: Place) {
  return L.circleMarker([place.latitude, place.longitude], {
    radius: 7,
    fillColor: "#0B71A2",
    color: "#FFFFFF",
    weight: 2,
    fillOpacity: 0.95,
  })
    .addTo(map)
    .bindPopup(`<strong>${plain(place.name)}</strong><br/>${plain(place.time)}`);
}

export function ConnectedCountrysideMap() {
  const { location } = useNandanaContent();
  const groups = location.groups;
  const [activeCat, setActiveCat] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const nandanaPinRef = useRef<import("leaflet").CircleMarker | null>(null);
  const markersRef = useRef<import("leaflet").CircleMarker[]>([]);
  const leafletRef = useRef<typeof import("leaflet") | null>(null);

  const items = (groups[activeCat] ?? groups[0]).places;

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
        .bindPopup(`<strong>NANDANA</strong><br/>${plain(location.mapLabel)}`)
        .openPopup();

      mapRef.current = map;
      nandanaPinRef.current = nandanaPin;

      const newMarkers = groups[0].places.map((place) => pin(L, map, place));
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
    const nextMarkers = items.map((place) => pin(L, map, place));
    markersRef.current = nextMarkers;
    map.fitBounds(L.featureGroup([nandanaPin, ...nextMarkers]).getBounds().pad(0.22));
  }, [activeCat, items]);

  const handleLandmarkClick = (idx: number) => {
    setActiveIndex(idx);
    const map = mapRef.current;
    const marker = markersRef.current[idx];
    if (map && marker) {
      map.flyTo([items[idx].latitude, items[idx].longitude], 12, { duration: 0.7 });
      marker.openPopup();
    }
    nandanaTrack("InteractiveIntent", {
      action: "corridor_landmark",
      landmark: items[idx].name,
    });
  };

  return (
    <section id="connected" className={`bg-[#EEF0EA] ${sectionPad}`}>
      <div className={wrap}>
        <h2 className={`max-w-[26ch] ${h2}`}>
          {location.title}
        </h2>

        <div className={`mt-8 ${tabRow}`}>
          {groups.map((group, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={activeCat === i}
              onClick={() => {
                setActiveCat(i);
                setActiveIndex(0);
              }}
              className={tab(activeCat === i)}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Landmarks List + Keyless ArcGIS Leaflet Map */}
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            {items.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleLandmarkClick(idx)}
                className={`flex w-full items-baseline justify-between gap-3 border-b border-[#12432E]/15 px-2.5 py-3.5 text-left transition-colors ${
                  activeIndex === idx ? "bg-[#0B71A2]/[0.07]" : "hover:bg-[#0B71A2]/[0.05]"
                }`}
              >
                <div>
                  <div className="text-[15px] font-semibold text-[#101C16]">
                    {item.name}{" "}
                    <span className="ml-1 text-xs font-medium text-[#07547A]">{item.status}</span>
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
            className="z-[1] h-[320px] w-full rounded-2xl bg-[#EEF0EA] sm:h-[390px]"
          />
        </div>

        <div className="mt-14 max-w-[820px]">
          <h3 className={h3}>{location.questionsTitle}</h3>
          <div className="mt-4 border-t border-[#14231B]/15">
            {location.questions.map((faq, i) => (
              <details key={i} className="group border-b border-[#14231B]/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-[#14231B] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span aria-hidden="true" className="text-lg text-[#12432E] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-lg text-[#12432E] group-open:inline">&minus;</span>
                </summary>
                <div className="max-w-[68ch] pb-5 text-[15px] leading-relaxed text-[#3C4C43]">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
