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
      booking: {
        title: "Booking form",
        help: "{time} in the thank-you message becomes the chosen time. Weekend dates are added by themselves. When the approval numbers arrive, change the approvals line here and the disclosure at the bottom of the page.",
      },
      brochure: {
        title: "Brochure download",
        help: "The button appears once a PDF is added under Projects, Nandana, Brochures.",
      },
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
    id: "developments",
    path: "/projects",
    name: "Developments",
    description:
      "The words on the Developments page and the delivered projects. The projects in the main list are edited under “Projects” in the menu.",
    sections: {
      search: { title: "Google search and sharing" },
      hero: { title: "Page heading" },
      list: {
        title: "Project list",
        help: "{filter} becomes the name of the chosen filter. The filter names follow the project categories and are not edited here.",
      },
      delivered: {
        title: "Delivered projects",
        help: "{total} and {shown} are filled in with numbers. The home page also states how many were delivered, so change that under “Home page” if you add or remove one.",
      },
    },
  },
  {
    id: "projectPages",
    path: "/projects/bollinenis-mycasa",
    name: "Project pages",
    description:
      "The headings and button names shared by the MyCasa, Vasavi and Vajra pages. Each project's facts and photos are edited under “Projects” in the menu.",
    sections: {
      top: { title: "Buttons at the top", help: "A button name set on one project under “Projects” wins over these." },
      menu: { title: "Menu under the top picture" },
      headings: { title: "Section headings" },
      enquiry: { title: "Enquiry block", help: "{project} becomes the project's name. The form itself is not edited here." },
    },
  },
  {
    id: "about",
    path: "/about",
    name: "About",
    description: "Every word and photo on the About page, in the order visitors meet them.",
    sections: {
      search: { title: "Google search and sharing" },
      hero: { title: "Opening section" },
      vision: { title: "Vision" },
      story: { title: "Company story" },
      company: { title: "Company details box" },
      philosophy: { title: "Principles" },
      founder: { title: "Founder" },
      portfolio: { title: "Developments" },
      partnerships: { title: "Landowner and investor cards" },
      headquarters: { title: "Office and map" },
      blocks: {
        title: "Extra blocks added under “Pages”",
        help: "Untick “Show on the page” to hide a block. Add or rearrange blocks under “Pages” in the menu.",
      },
      closing: { title: "Closing banner" },
    },
  },
  {
    id: "investors",
    path: "/investors",
    name: "Investors",
    description: "The words on the Investors page. The enquiry form's own fields stay as they are, so enquiries keep reaching the CRM.",
    sections: {
      search: { title: "Google search and sharing" },
      hero: { title: "Page heading" },
      blocks: { title: "Blocks added under “Pages”", help: "Untick “Show on the page” to hide a block." },
      focus: { title: "Focus areas" },
      form: { title: "Words around the enquiry form" },
    },
  },
  {
    id: "landowners",
    path: "/landowners",
    name: "Landowners",
    description: "The words on the Landowners page. The enquiry form's own fields stay as they are, so enquiries keep reaching the CRM.",
    sections: {
      search: { title: "Google search and sharing" },
      hero: { title: "Page heading" },
      blocks: { title: "Blocks added under “Pages”", help: "Untick “Show on the page” to hide a block." },
      criteria: { title: "What we look for" },
      process: { title: "Steps" },
      office: { title: "Office box" },
      form: { title: "Words around the enquiry form" },
    },
  },
  {
    id: "contact",
    path: "/contact",
    name: "Contact",
    description: "The words on the Contact page. The enquiry form's own fields stay as they are, so enquiries keep reaching the CRM.",
    sections: {
      search: { title: "Google search and sharing" },
      hero: { title: "Page heading" },
      blocks: { title: "Blocks added under “Pages”", help: "Untick “Show on the page” to hide a block." },
      office: {
        title: "Office details",
        help: "Address, phone and email follow the company details until you change them here. This changes the Contact page only.",
      },
      form: { title: "Words above the enquiry form" },
    },
  },
  {
    id: "approach",
    path: "/approach",
    name: "Approach",
    description: "The words on the Our Approach page.",
    sections: {
      search: { title: "Google search and sharing" },
      hero: { title: "Page heading" },
      blocks: { title: "Page content", help: "Add or rearrange blocks under “Pages” in the menu." },
    },
  },
  {
    id: "legal",
    path: "/privacy-policy",
    name: "Legal pages",
    description:
      "Privacy Policy, Terms and Disclaimer. Leave a blank line between paragraphs, start a list line with “- ”, and put **two stars** around words to make them bold. Change the “Last updated” date when you change the wording.",
    sections: {
      privacy: { title: "Privacy Policy" },
      terms: { title: "Terms and Conditions" },
      disclaimer: { title: "Disclaimer" },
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
  pageTitle: "Title in Google and on the browser tab",
  summary: "Summary under the title in Google",
  updated: "“Last updated” date",
  show: "Show on the page",
  priceLine: "Price line on the opening screen ({rate} is filled in)",
  approvals: "Approvals line under the form",
  ready: "Message when the file is ready",
  download: "Download button",
  cardButton: "Link on each project card",
  mainButton: "Main button",
  brochureButton: "Brochure button (shows when a project has a PDF)",
  mapHeading: "Map heading",
  mapHint: "Line under the map heading, after the location",
  completedHeading: "Heading above completed projects",
  emptyMessage: "Message when a filter has no projects",
  openButton: "Button that opens the delivered projects",
  countLine: "Line under the heading",
  soldBadge: "Tag on each picture",
  cardLine: "Line at the bottom of each card",
  largeBadge: "Tag on the large view",
  backButton: "Back button on the large view",
  closeButton: "Close button",
  enquireButton: "Enquire button on the large view",
  area: "Area (also used as a filter)",
  type: "Type of homes",
  addressName: "Words before the address",
  phoneName: "Words before the phone numbers",
  emailName: "Words before the email",
  hoursName: "Words before the visiting hours",
  directorName: "Director: heading",
  mapPlace: "Place shown on the map",
  landTag: "Landowner card: small tag",
  landTitle: "Landowner card: heading",
  landText: "Landowner card: text",
  landButton: "Landowner card: link",
  capitalTag: "Investor card: small tag",
  capitalTitle: "Investor card: heading",
  capitalText: "Investor card: text",
  capitalButton: "Investor card: link",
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
  const name = [bag.label, bag.tab, bag.title, bag.heading, bag.name, bag.question, bag.caption, bag.description].find(
    (v) => typeof v === "string" && v
  ) as string | undefined;
  return [bag.day ? when : "", name].filter(Boolean).join(" · ") || `Item ${index + 1}`;
}
