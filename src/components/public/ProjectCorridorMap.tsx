"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Navigation } from "lucide-react";
import type { LandmarkCategory, ProjectLandmark } from "@/lib/projects/location-defaults";
import { resolveProjectCoords } from "@/lib/projects/location-defaults";
import "leaflet/dist/leaflet.css";

interface ProjectCorridorMapProps {
  projectName: string;
  location: string;
  latitude?: number | null;
  longitude?: number | null;
  landmarks: ProjectLandmark[];
  showLandmarksList?: boolean;
  primaryColor?: string;
  accentColor?: string;
}

const ALL_CATEGORIES: Array<"All" | LandmarkCategory> = [
  "All",
  "IT & Financial District",
  "Commute & ORR",
  "Schools & Colleges",
  "Hospitals",
  "Parks & Lifestyle",
];

export function ProjectCorridorMap({
  projectName,
  location,
  latitude,
  longitude,
  landmarks,
  showLandmarksList = true,
  primaryColor = "#24547A",
  accentColor = "#78966B",
}: ProjectCorridorMapProps) {
  const enabledLandmarks = useMemo(
    () => landmarks.filter((l) => l.enabled !== false),
    [landmarks]
  );

  const [categoryFilter, setCategoryFilter] = useState<"All" | LandmarkCategory>("All");
  const [selectedId, setSelectedId] = useState<string>(enabledLandmarks[0]?.id || "");
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<import("leaflet").Map | null>(null);
  const layerGroupRef = useRef<import("leaflet").LayerGroup | null>(null);

  const projectCoords = useMemo(
    () => resolveProjectCoords(location, latitude, longitude),
    [location, latitude, longitude]
  );

  const availableCategories = useMemo(() => {
    const present = new Set(enabledLandmarks.map((l) => l.category));
    return ALL_CATEGORIES.filter((c) => c === "All" || present.has(c));
  }, [enabledLandmarks]);

  const visibleNodes = useMemo(
    () =>
      categoryFilter === "All"
        ? enabledLandmarks
        : enabledLandmarks.filter((n) => n.category === categoryFilter),
    [enabledLandmarks, categoryFilter]
  );

  const activeNode =
    enabledLandmarks.find((n) => n.id === selectedId) || visibleNodes[0] || enabledLandmarks[0];

  const googleMapsUrl =
    typeof latitude === "number" && typeof longitude === "number"
      ? `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
      : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
          location || projectName
        )}`;

  // Initialize Leaflet map with free OpenStreetMap tiles (zero API key required)
  useEffect(() => {
    let mounted = true;

    async function initMap() {
      const container = mapContainerRef.current;
      if (!container || mapInstanceRef.current) return;

      const L = (await import("leaflet")).default;
      if (!mounted) return;

      const map = L.map(container, {
        center: [projectCoords.lat, projectCoords.lng],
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
  }, [projectCoords.lat, projectCoords.lng]);

  // Update markers & polyline when activeNode or filter changes
  useEffect(() => {
    let cancelled = false;

    async function renderLayers() {
      const map = mapInstanceRef.current;
      const group = layerGroupRef.current;
      if (!map || !group) {
        setTimeout(renderLayers, 150);
        return;
      }

      const L = (await import("leaflet")).default;
      if (cancelled) return;

      group.clearLayers();

      const originTuple: [number, number] = [projectCoords.lat, projectCoords.lng];
      let boundsTarget: L.LatLngBounds | null = null;

      if (activeNode) {
        const activeLine = L.polyline(
          [
            [activeNode.lat, activeNode.lng],
            originTuple,
          ],
          {
            color: accentColor,
            weight: 4,
            opacity: 0.9,
            dashArray: "8 6",
          }
        ).addTo(group);
        boundsTarget = activeLine.getBounds();
      }

      visibleNodes.forEach((node) => {
        const isActive = activeNode && node.id === activeNode.id;

        if (isActive) {
          const activeIcon = L.divIcon({
            className: "onr-map-pin",
            html: `<div style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;padding:5px 11px;border-radius:9999px;font-size:11px;font-weight:600;background:${primaryColor};color:#FFFFFF;border:2px solid ${accentColor};box-shadow:0 3px 10px rgba(0,0,0,0.25);cursor:pointer;">
              <span style="width:7px;height:7px;border-radius:9999px;background:${accentColor};"></span>
              <span>${node.shortLabel || node.name}</span>
              <span style="opacity:0.85;font-weight:500;">· ${node.travelTime || node.distance}</span>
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
            className: "onr-map-pin",
            html: `<div style="width:12px;height:12px;border-radius:9999px;background:${primaryColor};border:2px solid #FFFFFF;box-shadow:0 1px 4px rgba(0,0,0,0.3);cursor:pointer;"></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6],
          });
          const marker = L.marker([node.lat, node.lng], { icon: dotIcon }).addTo(group);
          marker.bindTooltip(`${node.shortLabel || node.name} (${node.travelTime || node.distance})`, {
            direction: "top",
            offset: [0, -6],
          });
          marker.on("click", () => setSelectedId(node.id));
        }
      });

      // Project Site Pin
      const siteIcon = L.divIcon({
        className: "onr-map-pin",
        html: `<div style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;padding:5px 12px;border-radius:8px;font-size:11px;font-weight:700;letter-spacing:0.04em;background:${primaryColor};color:#FFFFFF;border:2px solid ${accentColor};box-shadow:0 4px 12px rgba(0,0,0,0.3);">
          <span style="width:8px;height:8px;border-radius:9999px;background:${accentColor};"></span>
          <span>${projectName}</span>
        </div>`,
        iconSize: [0, 0],
        iconAnchor: [70, 16],
      });
      L.marker(originTuple, { icon: siteIcon, zIndexOffset: 500 }).addTo(group);

      if (boundsTarget) {
        map.fitBounds(boundsTarget, {
          padding: [56, 56],
          animate: true,
          maxZoom: 13,
        });
      } else {
        map.setView(originTuple, 12);
      }
    }

    renderLayers();

    return () => {
      cancelled = true;
    };
  }, [activeNode, visibleNodes, projectCoords, projectName, primaryColor, accentColor]);

  if (enabledLandmarks.length === 0) return null;

  return (
    <div className="space-y-6">
      {/* Header & Category Filter */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow" style={{ color: accentColor }}>
            Location &amp; Connectivity · {location || "Hyderabad"}
          </p>
          <h2 className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)] sm:text-3xl">
            Interactive Corridor &amp; Drive Map
          </h2>
        </div>

        {showLandmarksList && availableCategories.length > 2 && (
          <div className="flex flex-wrap gap-1.5">
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat);
                  const first =
                    cat === "All"
                      ? enabledLandmarks[0]
                      : enabledLandmarks.find((n) => n.category === cat);
                  if (first) setSelectedId(first.id);
                }}
                style={
                  categoryFilter === cat
                    ? { backgroundColor: primaryColor, borderColor: primaryColor, color: "#FFFFFF" }
                    : undefined
                }
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  categoryFilter === cat
                    ? ""
                    : "border-[var(--onr-hairline)] bg-white text-[var(--onr-secondary-text)] hover:border-[var(--onr-primary-blue)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Real Roads OpenStreetMap + Route Info Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div
          className={`flex flex-col overflow-hidden rounded-xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] shadow-xs ${
            showLandmarksList ? "lg:col-span-8" : "lg:col-span-12"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[var(--onr-hairline)] bg-white px-4 py-2.5 text-[11px] font-medium text-[var(--onr-secondary-text)]">
            <span className="truncate">
              Interactive Map · {projectName} ({location || "Hyderabad"})
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              Click any pin to view drive distance &amp; time
            </span>
          </div>

          <div className="relative flex-1 min-h-[420px]">
            <div ref={mapContainerRef} className="h-full min-h-[420px] w-full z-10" />
            <style jsx global>{`
              .onr-map-pin {
                background: transparent !important;
                border: none !important;
                outline: none !important;
              }
              .leaflet-tile-pane {
                filter: sepia(10%) saturate(85%) brightness(1.02) contrast(0.96);
              }
              .leaflet-container *:focus {
                outline: none !important;
              }
            `}</style>
          </div>
        </div>

        {/* Right-Hand Route Info & Quick Switch Card */}
        {showLandmarksList && activeNode && (
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--onr-hairline)] bg-white p-5 shadow-xs lg:col-span-4">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Clock className="h-3 w-3" />
                    {activeNode.travelTime || activeNode.distance}
                  </span>
                  <span className="text-[11px] font-medium text-[var(--onr-secondary-text)]">
                    {activeNode.distance}
                  </span>
                </div>
                <h3 className="font-heading mt-2.5 text-lg font-semibold text-[var(--onr-dark-text)]">
                  {activeNode.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--onr-secondary-text)]">
                  {activeNode.highlight}
                </p>
              </div>

              <div className="border-t border-[var(--onr-hairline)] pt-3">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--onr-secondary-text)]">
                  Nearby Commutes &amp; Landmarks ({visibleNodes.length})
                </p>
                <div className="max-h-[240px] space-y-1.5 overflow-y-auto pr-1">
                  {visibleNodes.map((node) => {
                    const isSelected = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        style={
                          isSelected
                            ? { backgroundColor: primaryColor, borderColor: primaryColor, color: "#FFFFFF" }
                            : undefined
                        }
                        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? ""
                            : "border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)]/60 text-[var(--onr-dark-text)] hover:bg-[var(--onr-light-blue)]/40"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2 font-medium">
                          <MapPin className="h-3.5 w-3.5 shrink-0 opacity-75" />
                          <span className="truncate">{node.shortLabel || node.name}</span>
                        </span>
                        <span className="shrink-0 text-[11px] opacity-85">
                          {node.distance} · {node.travelTime}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: primaryColor }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Navigation className="h-3.5 w-3.5" />
              Open Live Directions in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
