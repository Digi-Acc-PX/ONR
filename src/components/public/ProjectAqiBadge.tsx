"use client";

import React, { useEffect, useState } from "react";
import { Wind } from "lucide-react";
import type { AqiResponse } from "@/app/api/aqi/route";

interface ProjectAqiBadgeProps {
  location: string;
  latitude?: number | null;
  longitude?: number | null;
  mode?: "auto" | "custom";
  customAqi?: number | null;
  customPm25?: number | null;
  customCategory?: string;
}

function classifyCustomAqi(aqi: number): string {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Sensitive";
  if (aqi <= 200) return "Unhealthy";
  return "Very Unhealthy";
}

export function ProjectAqiBadge({
  location,
  latitude,
  longitude,
  mode = "auto",
  customAqi,
  customPm25,
  customCategory,
}: ProjectAqiBadgeProps) {
  const [data, setData] = useState<AqiResponse | null>(null);

  useEffect(() => {
    if (mode === "custom" && typeof customAqi === "number" && !Number.isNaN(customAqi)) {
      setData({
        available: true,
        aqi: Math.round(customAqi),
        category: customCategory?.trim() || classifyCustomAqi(customAqi),
        pm25: typeof customPm25 === "number" && !Number.isNaN(customPm25) ? customPm25 : null,
        pm10: null,
        locationLabel: location || "Project Site",
        latitude: latitude ?? null,
        longitude: longitude ?? null,
        source: "CMS Configured",
      });
      return;
    }

    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (typeof latitude === "number" && !Number.isNaN(latitude)) {
      params.set("lat", String(latitude));
    }
    if (typeof longitude === "number" && !Number.isNaN(longitude)) {
      params.set("lon", String(longitude));
    }

    fetch(`/api/aqi?${params.toString()}`)
      .then((r) => r.json())
      .then((d: AqiResponse) => setData(d))
      .catch(() => setData(null));
  }, [location, latitude, longitude, mode, customAqi, customPm25, customCategory]);

  if (!data || !data.available || data.aqi === null) {
    return (
      <div className="inline-flex items-center gap-2 rounded-sm border border-[var(--onr-hairline)] bg-white/90 px-3 py-1.5 text-xs text-[var(--onr-secondary-text)]">
        <Wind className="h-3.5 w-3.5 text-[var(--onr-nature-green)]" />
        <span>Checking live air quality…</span>
      </div>
    );
  }

  const badgeTone =
    data.aqi <= 50
      ? "border-[#78966B]/35 bg-[#EEF4EA] text-[#2f4527]"
      : data.aqi <= 100
      ? "border-[#78B5E8]/40 bg-[#EAF5FC] text-[#24547A]"
      : "border-amber-300 bg-amber-50 text-amber-900";

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2.5 rounded-sm border px-3.5 py-2 text-xs ${badgeTone}`}
      title={`Live US AQI (${data.source})`}
    >
      <Wind className="h-3.5 w-3.5 shrink-0" />
      <span className="font-semibold">
        AQI {data.aqi} ({data.category})
      </span>
      {data.pm25 !== null && (
        <span className="border-l border-current/25 pl-2.5 opacity-80">
          PM2.5: {data.pm25} µg/m³
        </span>
      )}
      <span className="border-l border-current/25 pl-2.5 opacity-75">
        {data.locationLabel}
      </span>
    </div>
  );
}
