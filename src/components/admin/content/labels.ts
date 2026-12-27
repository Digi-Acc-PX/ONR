export interface AreaInfo {
  id: string;
  /** Where visitors see it. */
  path: string;
  name: string;
  description: string;
  sections: Record<string, { title: string; help?: string }>;
}

export const AREA_INFO: AreaInfo[] = [
  {
    id: "nandana",
    path: "/nandana",
    name: "Nandana page",
    description:
      "Every word and photo on the Nandana page, in the order visitors meet them. Videos are added under Projects, Nandana.",
    sections: {
      search: { title: "Google search and sharing", help: "What Google and WhatsApp previews show." },
      contact: { title: "Phone, WhatsApp and email", help: "WhatsApp number: country code then number, digits only." },
      header: { title: "Top bar and menu" },
      opening: {
        title: "Opening screen",
        help: "The pictures that play first. Choosing a single photo replaces them all.",
      },
      question: { title: "City or Nandana question" },
      weekend: { title: "The weekend, hour by hour" },
      tabs: { title: "Tab names" },
      estate: { title: "Walk the estate" },
      plot: { title: "Your plot, from above", help: "Marker positions are percentages across the picture." },
      planting: { title: "Planting" },
      price: {
        title: "Price comparison",
        help: "In sentences, {size}, {land}, {left}, {rate} and {saving} are filled in with numbers. The price is also written out in Google search, the plot size buttons and the question answers, so change those too.",
      },
      location: { title: "Location, map and questions" },
      drive: { title: "The drive down" },
      booking: { title: "Booking form", help: "{time} in the thank-you message becomes the chosen time." },
      phoneBar: { title: "Bottom bar on phones" },
      help: { title: "Questions button" },
      footer: { title: "Bottom of the page" },
    },
  },
  {
    id: "home",
    path: "/",
    name: "Home page",
    description:
      "Every word and photo on the home page, in the order visitors meet them. Section order, visibility and colours stay under “Home page layout” in the menu.",
    sections: {
      hero: { title: "Opening screen", help: "Each slide is one large picture with its name underneath." },
      developments: { title: "Four links under the opening picture" },
      nandana: { title: "Nandana block" },
      photoStrip: { title: "Moving photo strip" },
      intro: { title: "About the company" },
      approach: { title: "How we build" },
      partnerships: {
        title: "Investors and landowners: tabs and form",
        help: "The enquiry form's own fields are not edited here, so enquiries keep reaching the CRM.",
      },
      investors: { title: "Investors tab" },
      landowners: { title: "Landowners tab" },
      reasons: { title: "Why One Nine Rezo" },
      founder: { title: "Founder's message" },
      closing: { title: "Closing banner" },
      faq: { title: "Questions and answers" },
    },
  },
  {
    id: "site",
    path: "/",
    name: "Header & footer",
    description: "The logo, menu, buttons and contact details that repeat across the website.",
    sections: {
      header: { title: "Header and menu" },
      footer: { title: "Footer and contact details", help: "Also holds the floating Enquire button." },
    },
  },
];

const LABELS: Record<string, string> = {
  title: "Heading",
  shortTitle: "Short heading",
  text: "Text",
  intro: "Introduction",
  photo: "Photo",
  photoDescription: "Photo description (read aloud to blind visitors)",
  cityDescription: "City photo description",
  hereDescription: "Nandana photo description",
  homePhotoDescription: "Photo description",
  description: "Photo description",
  singlePhoto: "One photo instead of the moving pictures",
  focus: "Which part to keep in view on narrow screens (0 left, 100 right)",
  mirrored: "Flip this picture left to right",
  seconds: "Seconds on screen",
  sound: "Sound",
  goesTo: "Takes visitors to",
  addToVisit: "What “Add to my visit” notes (leave empty for no button)",
  markerFromTop: "Marker position from the top (%)",
  markerFromLeft: "Marker position from the left (%)",
  crore: "Amount in ₹ crore",
  ratePerSqYd: "Rate per sq. yd. (₹)",
  landCrore: "Plot cost in ₹ crore",
  cottageCrore: "Cottage cost in ₹ crore",
  sqYd: "Land in sq. yd.",
  formSummary: "How the booking form names this size",
  kind: "Type of visit",
  whatsappNumber: "WhatsApp number",
  cityLine: "The same hour in the city",
  latitude: "Map latitude",
  longitude: "Map longitude",
  day: "Day",
  time: "Time",
  eyebrow: "Small line above the heading",
  link: "Opens (page like /projects, or a web address)",
  primaryButton: "First button",
  primaryLink: "First button opens",
  secondaryButton: "Second button",
  secondaryLink: "Second button opens",
  button: "Button",
  buttonLink: "Button opens",
  secondButton: "Second button",
  secondButtonLink: "Second button opens",
  videoUrl: "Video link instead of the photo (optional)",
  moreText: "Second paragraph",
  smallPrint: "Small print",
  place: "Place line",
  detail: "Line underneath",
  badge: "Small tag (optional)",
  notes: "Extra line under each step, in the same order",
  developments: "Drop-down under the menu item that opens /projects",
  floatingButton: "Floating button",
};

export const labelFor = (key: string) =>
  LABELS[key] ??
  key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/whatsapp/i, "WhatsApp")
    .replace(/nandana/i, "Nandana");

/** What to call one entry of a list, so it can be found without opening it. */
export function itemName(item: unknown, index: number): string {
  if (typeof item === "string") return item || `Item ${index + 1}`;
  const bag = (item ?? {}) as Record<string, unknown>;
  const when = [bag.day, bag.time].filter((v) => typeof v === "string" && v).join(" ");
  const name = [bag.label, bag.tab, bag.title, bag.name, bag.question, bag.caption, bag.description].find(
    (v) => typeof v === "string" && v
  ) as string | undefined;
  return [bag.day ? when : "", name].filter(Boolean).join(" · ") || `Item ${index + 1}`;
}
