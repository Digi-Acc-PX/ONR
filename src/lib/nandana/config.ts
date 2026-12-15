export interface PlotTier {
  id: "entry_400" | "mid_666" | "signature_1000";
  label: string;
  shortLabel: string;
  sqYd: number;
  plotRatePerSqYd: number;
  plotCostInr: number;
  allInCottageDisplay: string;
  sroRatePct: number;
  estSroInr: number;
  buyerFit: string;
  earthSqYd: number;
  cottageSqYd: number;
  layoutImage: string;
  renderImage: string;
}

export interface LandmarkPopup {
  name: string;
  driveTime: string;
  category: "Commute" | "Growth" | "Lifestyle";
}

export interface NandanaFaq {
  question: string;
  answer: string;
}

export const NANDANA_CONFIG = {
  developerName:
    process.env.NEXT_PUBLIC_NANDANA_DEVELOPER_NAME || "One Nine Rezo Private Limited",
  contactPhone: process.env.NEXT_PUBLIC_NANDANA_CONTACT_PHONE || "+91 95819 19198",
  contactEmail: process.env.NEXT_PUBLIC_NANDANA_CONTACT_EMAIL || "nandana@oneninerezo.com",
  websiteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://oneninerezo.com",
  privatePreviewCta:
    process.env.NEXT_PUBLIC_PRIVATE_PREVIEW_CTA || "Book Garden Kitchen Preview",
  lpNumber: process.env.NEXT_PUBLIC_NANDANA_LP_NO || "",
  reraNumber: process.env.NEXT_PUBLIC_NANDANA_RERA_NO || "",
  embed3dUrl: process.env.NEXT_PUBLIC_NANDANA_3D_URL || "",
  lat: Number(process.env.NEXT_PUBLIC_NANDANA_LAT || "17.11786"),
  lng: Number(process.env.NEXT_PUBLIC_NANDANA_LNG || "78.19897"),
};

export const NANDANA_TIERS: PlotTier[] = [
  {
    id: "entry_400",
    label: "Entry Sweet Spot (400 sq. yd.)",
    shortLabel: "400 sq. yd.",
    sqYd: 400,
    plotRatePerSqYd: 12499,
    plotCostInr: 5000000,
    allInCottageDisplay: "₹75.0L – ₹78.8L",
    sroRatePct: 0.076,
    estSroInr: 380000,
    buyerFit: "Sub-₹1 Cr IT / CXO families",
    earthSqYd: 320,
    cottageSqYd: 80,
    layoutImage: "/projects/nandana/east-plan.jpg",
    renderImage: "/projects/nandana/footage/plot-3d-siteplan.jpg",
  },
  {
    id: "mid_666",
    label: "Mid-Size Estate (666.66 sq. yd.)",
    shortLabel: "666.66 sq. yd.",
    sqYd: 666.66,
    plotRatePerSqYd: 12499,
    plotCostInr: 8333000,
    allInCottageDisplay: "₹1.21 Cr",
    sroRatePct: 0.076,
    estSroInr: 633308,
    buyerFit: "Upgrading West Hyderabad families",
    earthSqYd: 533.66,
    cottageSqYd: 133,
    layoutImage: "/projects/nandana/west-plan.jpg",
    renderImage: "/projects/nandana/footage/private-plunge-pool.jpg",
  },
  {
    id: "signature_1000",
    label: "Signature Standard (1,000 sq. yd.)",
    shortLabel: "1,000 sq. yd.",
    sqYd: 1000,
    plotRatePerSqYd: 12499,
    plotCostInr: 12500000,
    allInCottageDisplay: "₹1.72 Cr",
    sroRatePct: 0.076,
    estSroInr: 950000,
    buyerFit: "Multi-gen, Business & NRI families",
    earthSqYd: 800,
    cottageSqYd: 200,
    layoutImage: "/projects/nandana/footage/masterplan-topdown.jpg",
    renderImage: "/projects/nandana/footage/veranda-morning.jpg",
  },
];

export const LANDMARK_POPUPS: LandmarkPopup[] = [
  { name: "ORR Exit 15 (Pedda Golconda / NH-44)", driveTime: "~20–25 min (~22 km)", category: "Commute" },
  { name: "Outer Ring Road (ORR South)", driveTime: "~20–25 min (~22 km)", category: "Commute" },
  { name: "Shamshabad Airport (RGIA)", driveTime: "~30 min (~28 km)", category: "Commute" },
  { name: "Wipro Circle / Financial District", driveTime: "~40–45 min (Signal-Free)", category: "Commute" },
  { name: "AdaniConneX 406 MW Data Centre & Warehouses", driveTime: "Corridor Anchor (Shadnagar / Mekaguda)", category: "Growth" },
  { name: "Procter & Gamble (P&G)", driveTime: "Corridor Anchor", category: "Growth" },
  { name: "Kanha Shanti Vanam", driveTime: "10.7 km · ~19 min", category: "Lifestyle" },
  { name: "Statue of Equality & Upcoming Isha Foundation", driveTime: "Corridor Spiritual Anchors", category: "Lifestyle" },
];

export const NANDANA_FAQS: NandanaFaq[] = [
  {
    question: "Who cares for my garden and optional native cow Monday–Friday?",
    answer:
      "Our on-site estate maintenance team tends kitchen gardens, fruit trees, and optional native cows or natu kollu Monday through Friday so your family arrives Friday evening to fresh harvest.",
  },
  {
    question: "Why private plunge pools instead of a central artificial water body?",
    answer:
      "Large artificial water bodies in Telangana face evaporation, algae, and high recurring upkeep. Private biophilic plunge pools inside your cottage plot plus the Clubhouse swimming pool deliver cleaner, year-round water luxury.",
  },
  {
    question: "Is it practical for regular weekend or hybrid-work living?",
    answer:
      "Yes — it is ~40–45 minutes signal-free from Wipro Circle, ~20–25 minutes from ORR Exit 15 (Pedda Golconda / NH-44), and ~30 minutes from Shamshabad Airport, with 20+ school buses before 8:30 AM and live Zomato/MedPlus/Rapido service today.",
  },
  {
    question: "Is the ₹12,499/sq. yd. price negotiable?",
    answer:
      "Pricing is fixed to protect compound wall, road, and landscaping quality, with a strict ₹200–300/sq. yd. cap tied exclusively to accelerated payment schedules.",
  },
  {
    question: "How can I review plot-level legal and NALA documentation?",
    answer:
      "Complete plot-specific title, NALA conversion, and approval documents are shared transparently during your on-site advisory walkthrough prior to any booking commitment.",
  },
];
