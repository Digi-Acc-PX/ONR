import { NextRequest, NextResponse } from "next/server";

export interface AqiResponse {
  available: boolean;
  aqi: number | null;
  category: string;
  pm25: number | null;
  pm10: number | null;
  locationLabel: string;
  latitude: number | null;
  longitude: number | null;
  source: string;
}

function classifyAqi(aqi: number): string {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Sensitive";
  if (aqi <= 200) return "Unhealthy";
  return "Very Unhealthy";
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const latParam = searchParams.get("lat");
  const lonParam = searchParams.get("lon");
  const locationQuery = (searchParams.get("location") || "Hyderabad").trim();

  let lat = latParam ? Number(latParam) : NaN;
  let lon = lonParam ? Number(lonParam) : NaN;
  let resolvedName = locationQuery;

  try {
    // Geocode location name if coordinates were not explicitly provided
    if (Number.isNaN(lat) || Number.isNaN(lon)) {
      const cleanQuery = locationQuery.replace(/\(placeholder\)/gi, "").split(",")[0].trim() || "Hyderabad";
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanQuery)}&count=1&language=en&format=json`,
        { next: { revalidate: 3600 } }
      );
      if (geoRes.ok) {
        const geo = await geoRes.json();
        const first = geo?.results?.[0];
        if (first) {
          lat = first.latitude;
          lon = first.longitude;
          resolvedName = `${first.name}${first.admin1 ? `, ${first.admin1}` : ""}`;
        }
      }
    }

    // Default coordinates for Hyderabad if geocoding returned no match
    if (Number.isNaN(lat) || Number.isNaN(lon)) {
      lat = 17.385;
      lon = 78.4867;
    }

    const aqiRes = await fetch(
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5,pm10`,
      { next: { revalidate: 1800 } }
    );

    if (!aqiRes.ok) {
      return NextResponse.json<AqiResponse>({
        available: false,
        aqi: null,
        category: "Unavailable",
        pm25: null,
        pm10: null,
        locationLabel: resolvedName,
        latitude: lat,
        longitude: lon,
        source: "Open-Meteo",
      });
    }

    const data = await aqiRes.json();
    const current = data?.current;
    const aqiVal = typeof current?.us_aqi === "number" ? Math.round(current.us_aqi) : null;

    return NextResponse.json<AqiResponse>({
      available: aqiVal !== null,
      aqi: aqiVal,
      category: aqiVal !== null ? classifyAqi(aqiVal) : "Unavailable",
      pm25: typeof current?.pm2_5 === "number" ? Number(current.pm2_5.toFixed(1)) : null,
      pm10: typeof current?.pm10 === "number" ? Number(current.pm10.toFixed(1)) : null,
      locationLabel: resolvedName,
      latitude: lat,
      longitude: lon,
      source: "Open-Meteo Air Quality",
    });
  } catch {
    return NextResponse.json<AqiResponse>({
      available: false,
      aqi: null,
      category: "Unavailable",
      pm25: null,
      pm10: null,
      locationLabel: resolvedName,
      latitude: Number.isNaN(lat) ? null : lat,
      longitude: Number.isNaN(lon) ? null : lon,
      source: "Open-Meteo",
    });
  }
}
