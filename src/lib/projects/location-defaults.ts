export type LandmarkCategory =
  | "IT & Financial District"
  | "Commute & ORR"
  | "Schools & Colleges"
  | "Hospitals"
  | "Parks & Lifestyle";

export interface ProjectLandmark {
  id: string;
  name: string;
  shortLabel: string;
  category: LandmarkCategory;
  distance: string;
  travelTime: string;
  lat: number;
  lng: number;
  highlight: string;
  enabled: boolean;
}

export interface ProjectSectionNavConfig {
  enabled: boolean;
  items: {
    overview: boolean;
    highlights: boolean;
    amenities: boolean;
    gallery: boolean;
    specifications: boolean;
    location_map: boolean;
    downloads: boolean;
    enquiry: boolean;
  };
  labels?: Partial<Record<keyof ProjectSectionNavConfig["items"], string>>;
}

export const DEFAULT_SECTION_NAV: ProjectSectionNavConfig = {
  enabled: true,
  items: {
    overview: true,
    highlights: true,
    amenities: true,
    gallery: true,
    specifications: true,
    location_map: true,
    downloads: true,
    enquiry: true,
  },
  labels: {
    overview: "Overview",
    highlights: "Highlights",
    amenities: "Amenities",
    gallery: "Gallery & Footage",
    specifications: "Specifications & Location",
    location_map: "Map & Connectivity",
    downloads: "Brochures & Plans",
    enquiry: "Enquire →",
  },
};

export interface NormalizedProjectDisplayConfig {
  sectionNav: ProjectSectionNavConfig;
  showAqi: boolean;
  aqiMode: "auto" | "custom";
  customAqi: number | null;
  customPm25: number | null;
  customAqiCategory: string;
  showCorridorMap: boolean;
  showNearbyLandmarks: boolean;
  latitude: number | null;
  longitude: number | null;
  nearbyLandmarks: ProjectLandmark[];
}

const CORRIDOR_ANCHOR_COORDS: Array<{ keywords: string[]; lat: number; lng: number }> = [
  { keywords: ["isnapur", "patancheru", "nh-65", "nh 65", "mycasa"], lat: 17.5525, lng: 78.2102 },
  { keywords: ["shadnagar", "eadulapally", "nandana", "nandigama"], lat: 17.11786, lng: 78.19897 },
  { keywords: ["kokapet", "neopolis", "gandipet", "narsingi"], lat: 17.3924, lng: 78.3324 },
  { keywords: ["mokila", "shankarpally", "bhanur"], lat: 17.445, lng: 78.195 },
  { keywords: ["tellapur", "kollur", "osman nagar"], lat: 17.4685, lng: 78.2735 },
  { keywords: ["kondapur", "gachibowli", "hitec", "financial district"], lat: 17.4585, lng: 78.3665 },
  { keywords: ["kompally", "medchal", "shamirpet"], lat: 17.5405, lng: 78.4865 },
  { keywords: ["adibatla", "tukkuguda", "srisailam", "maheshwaram"], lat: 17.2115, lng: 78.4875 },
  { keywords: ["shamshabad", "rgia", "rajendranagar"], lat: 17.258, lng: 78.397 },
];

const ORR_EXITS = [
  {
    id: "orr-exit-3",
    name: "ORR Exit 3 (Patancheru / Muthangi)",
    shortLabel: "ORR Exit 3",
    lat: 17.5225,
    lng: 78.2485,
    highlight: "Direct Outer Ring Road interchange for North-West & NH-65 corridor.",
  },
  {
    id: "orr-exit-2",
    name: "ORR Exit 2 (Kollur)",
    shortLabel: "ORR Exit 2",
    lat: 17.459,
    lng: 78.246,
    highlight: "Signal-free ORR access toward Tellapur, Financial District, and Gachibowli.",
  },
  {
    id: "orr-exit-11",
    name: "ORR Exit 11 / Neopolis (Kokapet)",
    shortLabel: "ORR Exit 11",
    lat: 17.391,
    lng: 78.327,
    highlight: "Direct expressway interchange to Financial District and Wipro Circle.",
  },
  {
    id: "orr-exit-14",
    name: "ORR Exit 14 (Tukkuguda)",
    shortLabel: "ORR Exit 14",
    lat: 17.206,
    lng: 78.484,
    highlight: "Fast ORR access toward Adibatla, RGIA Airport, and Srisailam Highway.",
  },
  {
    id: "orr-exit-15",
    name: "ORR Exit 15 (Pedda Golconda / NH-44)",
    shortLabel: "ORR Exit 15",
    lat: 17.2455,
    lng: 78.3475,
    highlight: "Direct NH-44 expressway interchange for South Hyderabad and Shamshabad.",
  },
  {
    id: "orr-exit-18",
    name: "ORR Exit 18 / Medchal",
    shortLabel: "ORR Exit 18",
    lat: 17.619,
    lng: 78.482,
    highlight: "Northern ORR connectivity for Kompally, Medchal, and Genome Valley.",
  },
];

const SCHOOLS_POOL = [
  {
    id: "school-gaudium",
    name: "The Gaudium School & Glendale Academy",
    shortLabel: "Gaudium School",
    lat: 17.4795,
    lng: 78.2685,
    highlight: "Leading IB & CBSE international campus in the Tellapur–Kollur belt.",
  },
  {
    id: "school-oakridge",
    name: "Oakridge International & DPS Khajaguda",
    shortLabel: "Oakridge / DPS",
    lat: 17.4165,
    lng: 78.356,
    highlight: "Established international & CBSE schools near Gachibowli & Financial District.",
  },
  {
    id: "school-symbiosis",
    name: "Symbiosis University & Delhi World School",
    shortLabel: "Symbiosis / DWS",
    lat: 17.1485,
    lng: 78.2285,
    highlight: "Higher education & CBSE schooling along the NH-44 Southern corridor.",
  },
  {
    id: "school-dps-north",
    name: "DRS International & Sadhu Vaswani School",
    shortLabel: "DRS International",
    lat: 17.547,
    lng: 78.489,
    highlight: "Reputed IB & CBSE schools serving Kompally and North Hyderabad.",
  },
];

const HOSPITALS_POOL = [
  {
    id: "hospital-continental",
    name: "Continental Hospitals (Financial District)",
    shortLabel: "Continental Hosp.",
    lat: 17.4178,
    lng: 78.3396,
    highlight: "Multi-super-speciality tertiary care and 24×7 emergency in Financial District.",
  },
  {
    id: "hospital-citizens",
    name: "Citizens Specialty Hospital (Nallagandla)",
    shortLabel: "Citizens Hospital",
    lat: 17.4712,
    lng: 78.3106,
    highlight: "24×7 multi-speciality hospital serving Tellapur, Patancheru, and Lingampally.",
  },
  {
    id: "hospital-aig",
    name: "AIG Hospitals (Gachibowli)",
    shortLabel: "AIG Hospitals",
    lat: 17.4435,
    lng: 78.3652,
    highlight: "Flagship quaternary-care hospital in Gachibowli / HITEC City.",
  },
  {
    id: "hospital-pragnya",
    name: "Pragnya Multi-Speciality Hospital",
    shortLabel: "Pragnya Hospital",
    lat: 17.0745,
    lng: 78.2065,
    highlight: "24×7 emergency, ICU, and family healthcare on the NH-44 corridor.",
  },
];

const PARKS_POOL = [
  {
    id: "park-botanical",
    name: "Kotla Vijayabhaskara Reddy Botanical Garden",
    shortLabel: "Botanical Garden",
    lat: 17.4562,
    lng: 78.3614,
    highlight: "274-acre urban forest park with jogging trails and native flora in Kondapur.",
  },
  {
    id: "park-gandipet",
    name: "Gandipet Lakefront & Eco Landscape Park",
    shortLabel: "Gandipet Park",
    lat: 17.3865,
    lng: 78.3085,
    highlight: "Scenic lakefront promenade, cycling paths, and weekend green zone.",
  },
  {
    id: "park-mrugavani",
    name: "Mrugavani National Park & Deer Sanctuary",
    shortLabel: "Mrugavani Park",
    lat: 17.342,
    lng: 78.336,
    highlight: "Protected 850-acre dry deciduous forest & eco-tourism reserve.",
  },
  {
    id: "park-kanha",
    name: "Kanha Shanti Vanam Green Sanctuary",
    shortLabel: "Kanha Sanctuary",
    lat: 17.1635,
    lng: 78.268,
    highlight: "1,400-acre wellness & nature sanctuary with landscaped parks.",
  },
  {
    id: "park-ameenpur",
    name: "Ameenpur Lake Biodiversity Reserve",
    shortLabel: "Ameenpur Lake",
    lat: 17.521,
    lng: 78.327,
    highlight: "Protected urban biodiversity heritage lake and bird-watching sanctuary.",
  },
];

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  // Road distance factor (~1.25x straight-line in Hyderabad metro)
  return Math.max(1, Math.round(R * c * 1.25 * 10) / 10);
}

export function estimateDriveTime(km: number): string {
  const mins = Math.max(5, Math.round((km / 42) * 60));
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `~${hrs} hr ${rem} min` : `~${hrs} hr`;
  }
  return `~${mins} min`;
}

export function resolveProjectCoords(
  location: string,
  lat?: number | null,
  lng?: number | null
): { lat: number; lng: number } {
  if (typeof lat === "number" && !Number.isNaN(lat) && typeof lng === "number" && !Number.isNaN(lng)) {
    return { lat, lng };
  }
  const lower = (location || "").toLowerCase();
  for (const entry of CORRIDOR_ANCHOR_COORDS) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return { lat: entry.lat, lng: entry.lng };
    }
  }
  // Default Hyderabad central reference
  return { lat: 17.385, lng: 78.4867 };
}

function pickNearest<T extends { lat: number; lng: number }>(
  items: T[],
  lat: number,
  lng: number
): T & { km: number } {
  let best = items[0];
  let bestKm = haversineKm(lat, lng, best.lat, best.lng);
  for (let i = 1; i < items.length; i++) {
    const d = haversineKm(lat, lng, items[i].lat, items[i].lng);
    if (d < bestKm) {
      best = items[i];
      bestKm = d;
    }
  }
  return { ...best, km: bestKm };
}

export function generateDefaultLandmarksForLocation(
  location: string,
  lat?: number | null,
  lng?: number | null
): ProjectLandmark[] {
  const origin = resolveProjectCoords(location, lat, lng);

  const finDistKm = haversineKm(origin.lat, origin.lng, 17.4192, 78.3428);
  const gachibowliKm = haversineKm(origin.lat, origin.lng, 17.4401, 78.3489);
  const rgiaKm = haversineKm(origin.lat, origin.lng, 17.2403, 78.4294);

  const nearestOrr = pickNearest(ORR_EXITS, origin.lat, origin.lng);
  const nearestSchool = pickNearest(SCHOOLS_POOL, origin.lat, origin.lng);
  const nearestHospital = pickNearest(HOSPITALS_POOL, origin.lat, origin.lng);
  const nearestPark = pickNearest(PARKS_POOL, origin.lat, origin.lng);

  return [
    {
      id: "financial-district",
      name: "Financial District (Wipro Circle)",
      shortLabel: "Financial District",
      category: "IT & Financial District",
      distance: `~${finDistKm} km`,
      travelTime: estimateDriveTime(finDistKm),
      lat: 17.4192,
      lng: 78.3428,
      highlight: "Primary IT & corporate employment hub connected via Outer Ring Road.",
      enabled: true,
    },
    {
      id: "gachibowli",
      name: "Gachibowli / HITEC City",
      shortLabel: "Gachibowli",
      category: "IT & Financial District",
      distance: `~${gachibowliKm} km`,
      travelTime: estimateDriveTime(gachibowliKm),
      lat: 17.4401,
      lng: 78.3489,
      highlight: "Major tech, retail, and social infrastructure hub in West Hyderabad.",
      enabled: true,
    },
    {
      id: nearestOrr.id,
      name: nearestOrr.name,
      shortLabel: nearestOrr.shortLabel,
      category: "Commute & ORR",
      distance: `~${nearestOrr.km} km`,
      travelTime: estimateDriveTime(nearestOrr.km),
      lat: nearestOrr.lat,
      lng: nearestOrr.lng,
      highlight: nearestOrr.highlight,
      enabled: true,
    },
    {
      id: "rgia-airport",
      name: "Rajiv Gandhi International Airport (RGIA)",
      shortLabel: "RGIA Airport",
      category: "Commute & ORR",
      distance: `~${rgiaKm} km`,
      travelTime: estimateDriveTime(rgiaKm),
      lat: 17.2403,
      lng: 78.4294,
      highlight: "Signal-free airport connectivity via Hyderabad Outer Ring Road.",
      enabled: true,
    },
    {
      id: nearestSchool.id,
      name: nearestSchool.name,
      shortLabel: nearestSchool.shortLabel,
      category: "Schools & Colleges",
      distance: `~${nearestSchool.km} km`,
      travelTime: estimateDriveTime(nearestSchool.km),
      lat: nearestSchool.lat,
      lng: nearestSchool.lng,
      highlight: nearestSchool.highlight,
      enabled: true,
    },
    {
      id: nearestHospital.id,
      name: nearestHospital.name,
      shortLabel: nearestHospital.shortLabel,
      category: "Hospitals",
      distance: `~${nearestHospital.km} km`,
      travelTime: estimateDriveTime(nearestHospital.km),
      lat: nearestHospital.lat,
      lng: nearestHospital.lng,
      highlight: nearestHospital.highlight,
      enabled: true,
    },
    {
      id: nearestPark.id,
      name: nearestPark.name,
      shortLabel: nearestPark.shortLabel,
      category: "Parks & Lifestyle",
      distance: `~${nearestPark.km} km`,
      travelTime: estimateDriveTime(nearestPark.km),
      lat: nearestPark.lat,
      lng: nearestPark.lng,
      highlight: nearestPark.highlight,
      enabled: true,
    },
  ];
}

export function parseProjectDisplayConfig(
  developerDetails: Record<string, unknown> | undefined | null,
  location: string,
  slug?: string
): NormalizedProjectDisplayConfig {
  const raw = (developerDetails || {}) as Record<string, unknown>;
  const rawNav = (raw.section_nav || {}) as Partial<ProjectSectionNavConfig>;
  const sectionNav: ProjectSectionNavConfig = {
    enabled: rawNav.enabled !== false,
    items: {
      overview: rawNav.items?.overview !== false,
      highlights: rawNav.items?.highlights !== false,
      amenities: rawNav.items?.amenities !== false,
      gallery: rawNav.items?.gallery !== false,
      specifications: rawNav.items?.specifications !== false,
      location_map: rawNav.items?.location_map !== false,
      downloads: rawNav.items?.downloads !== false,
      enquiry: rawNav.items?.enquiry !== false,
    },
    labels: {
      ...DEFAULT_SECTION_NAV.labels,
      ...(rawNav.labels || {}),
    },
  };

  const lat = typeof raw.latitude === "number" && !Number.isNaN(raw.latitude) ? raw.latitude : null;
  const lng = typeof raw.longitude === "number" && !Number.isNaN(raw.longitude) ? raw.longitude : null;

  const hasSavedLandmarks = Array.isArray(raw.nearby_landmarks);
  const nearbyLandmarks: ProjectLandmark[] = hasSavedLandmarks
    ? (raw.nearby_landmarks as ProjectLandmark[])
    : generateDefaultLandmarksForLocation(location, lat, lng);

  return {
    sectionNav,
    showAqi: raw.show_aqi !== false && slug !== "bollinenis-mycasa",
    aqiMode: raw.aqi_mode === "custom" ? "custom" : "auto",
    customAqi: typeof raw.custom_aqi === "number" ? raw.custom_aqi : null,
    customPm25: typeof raw.custom_pm25 === "number" ? raw.custom_pm25 : null,
    customAqiCategory: typeof raw.custom_aqi_category === "string" ? raw.custom_aqi_category : "",
    showCorridorMap: raw.show_corridor_map !== false,
    showNearbyLandmarks: raw.show_nearby_landmarks !== false,
    latitude: lat,
    longitude: lng,
    nearbyLandmarks,
  };
}
