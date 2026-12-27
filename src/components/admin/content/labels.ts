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
