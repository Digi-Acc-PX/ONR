/*
 * The About page's row under "Pages": what it shows for each part, and how a
 * change goes back into the row. The page and the editor both use these rules.
 */

import type { PageBlock, PageData } from "@/types/cms";
import { applyBlocks, applyHero, blockRecords, patchPageRow, type BlockRecords } from "./pages";
import type { Bag } from "./shared";

const PILLARS = [
  {
    title: "Clean Legal Title First",
    text: "Every parcel undergoes rigorous title, zoning, and statutory due diligence before planning or presentation begins.",
  },
  {
    title: "Thoughtful Masterplanning & 80/20 Living",
    text: "Low-density layouts that prioritise natural daylight, cross-ventilation, living soil, and open green reserves.",
  },
  {
    title: "Transparent Role Disclosures",
    text: "We clearly state whether One Nine Rezo is the developer and promoter or presenting an independent partner community.",
  },
  {
    title: "Enduring Construction & Delivery",
    text: "Disciplined engineering, durable material specifications, and accountable execution milestones across every site.",
  },
  {
    title: "Strategic Hyderabad Corridors",
    text: "Focused selectively on high-livability West and South Hyderabad corridors including Kondapur, Kollur, Isnapur, and Shadnagar.",
  },
  {
    title: "Long-Term Community Stewardship",
    text: "Designing estates and residences that remain welcoming, functional, and proud places to live decades after handover.",
  },
];

type Card = { name: string; role: string; location: string; detail: string; photo: string; link: string };

const CARDS: Card[] = [
  {
    name: "Nandana",
    role: "Flagship Community · Executed & Presented by One Nine Rezo",
    location: "Eadulapally, 7 km from Shadnagar",
    detail: "60-acre gated weekend cottage estate · 80/20 Earth-to-Cottage living.",
    photo: "/projects/nandana/footage/hero-morning-sky.jpg",
    link: "/nandana",
  },
  {
    name: "Bollineni's MyCasa",
    role: "Signature Presentation · Presented by One Nine Rezo",
    location: "Isnapur, NH-65 · Near ORR Exit 3",
    detail: "37.9 acres · 391 Phase-1 G+2 triplex villas · TG-RERA: P01100009381.",
    photo: "/projects/mycasa/street.jpg",
    link: "/projects/bollinenis-mycasa",
  },
  {
    name: "Vajra Residences & Villas",
    role: "Signature Presentation · Presented by One Nine Rezo",
    location: "Mallampet ORR Exit, Hyderabad",
    detail: "60–70 residential apartments alongside Vajra Villas · Active Inventory.",
    photo: "/projects/mycasa/gardens.jpg",
    link: "/projects/vajra-residences-and-villas",
  },
  {
    name: "Vasavi Enclave",
    role: "Signature Presentation · Presented by One Nine Rezo",
    location: "Pragathi Nagar, Kukatpally",
    detail: "10 exclusive 1,250 sq. ft 2 BHK residences · ₹80 Lakhs onwards.",
    photo: "/projects/nandana/footage/private-plunge-pool.jpg",
    link: "/projects/vasavi-enclave",
  },
];

/** Extra things this screen keeps on a section, beside what "Pages" edits. */
type Stored = PageBlock & { pillarCount?: number; cards?: Card[] };

const picture = (url: string | undefined, fallback: string) =>
  url && !url.includes("placeholder") ? url : fallback;

/** Which saved section belongs to which part of the page. */
export function aboutSections(page: PageData) {
  const sections = (page.sections || []) as Stored[];
  const byId = (id: string) => sections.find((s) => s.id === id);
  const found = {
    vision: sections.find((s) => s.id === "about-vision" || s.title?.toLowerCase().includes("vision")),
    founder: sections.find((s) => s.type === "founder_message" || s.id === "about-leadership"),
    story: byId("about-story"),
    philosophy: byId("about-philosophy"),
    portfolio: byId("about-portfolio"),
    partnerships: byId("about-partnerships"),
    headquarters: byId("about-hq"),
    closing: byId("about-cta"),
  };
  const known = new Set([
    "about-1", "about-2", "about-story", "about-philosophy", "about-portfolio", "about-partnerships",
    "about-hq", "about-cta", found.vision?.id, found.founder?.id,
  ]);
  const extra = sections.filter((s) => !known.has(s.id) && s.id !== "vision" && s.subtitle !== "Our Vision");
  return { ...found, extra };
}

export function aboutRecords(page: PageData) {
  const at = aboutSections(page);
  const hero = page.hero_config;
  // An early version of the page stored unfinished wording here.
  const founder = at.founder?.id === "about-2" ? undefined : at.founder;

  const pillars = Array.from({ length: at.philosophy?.pillarCount ?? PILLARS.length }, (_, i) => {
    const raw = at.philosophy?.items?.[i];
    if (raw && raw.includes(" — ")) {
      const [title, ...rest] = raw.split(" — ");
      return { title, text: rest.join(" — ") };
    }
    return PILLARS[i] ?? PILLARS[0];
  });

  const cards: Card[] = (at.portfolio?.cards ?? CARDS).map((kept, i) => {
    const stock = CARDS[i] ?? CARDS[0];
    const picked = at.portfolio?.gallery?.[i];
    return {
      name: picked?.alt || kept.name || stock.name,
      role: kept.role ?? stock.role,
      location: kept.location ?? stock.location,
      detail: kept.detail ?? stock.detail,
      photo: picked?.url || kept.photo || stock.photo,
      link: kept.link || stock.link,
    };
  });

  return {
    hero: {
      eyebrow: hero?.eyebrow || "About One Nine Rezo",
      headline: hero?.headline || "Building Confidence. Delivering Homes.",
      intro:
        hero?.description ||
        "A Hyderabad real estate developer committed to clean-title land, honest architecture, and living environments designed for generations.",
      photo: picture(hero?.image, "/projects/nandana/footage/hero-morning-sky.jpg"),
    },
    vision: {
      eyebrow: at.vision?.subtitle || "Our Vision",
      title: at.vision?.title || "Building Beyond Today. Nature-Connected Living.",
      text:
        at.vision?.body ||
        "We believe contemporary residential spaces should not isolate people from nature. Our vision centres on tree-lined streets, breathable layouts, natural light, and serene outdoor living spaces across Hyderabad and its emerging green corridors.",
      photo: picture(at.vision?.image, "/projects/nandana/footage/veranda-morning.jpg"),
    },
    story: {
      eyebrow: at.story?.subtitle || "Company Story",
      title: at.story?.title || "Selective Developments, Grounded in Accountability",
      text:
        at.story?.body ||
        "One Nine Rezo Private Limited was established in Hyderabad with a clear conviction: meaningful real estate does not come from chasing volume—it comes from choosing the right land, planning every detail around human wellbeing, and standing behind every promise made to buyers, landowners, and capital partners.\n\nWhether executing our flagship 60-acre weekend cottage estate at Nandana or presenting select partner communities such as Bollineni's MyCasa, Vajra Residences & Villas, and Vasavi Enclave, we maintain unambiguous transparency on project roles, statutory registrations, and site realities.",
    },
    philosophy: {
      eyebrow: at.philosophy?.subtitle || "Our Philosophy",
      title: at.philosophy?.title || "Six Principles That Guide Every Acre",
      pillars,
    },
    founder: {
      name: founder?.title || "Kranthi Kurapati",
      role: founder?.subtitle || "Founder & Director",
      bio:
        founder?.body ||
        "Leads land acquisition, masterplanning direction, landowner structuring, and long-term community delivery across One Nine Rezo's Hyderabad developments.",
      quote:
        founder?.ctaLabel ||
        "At One Nine Rezo, we build developments that stay relevant for decades — rooted in clean title, honest architecture, and thoughtful human spaces.",
      photo: picture(at.founder?.image, "/projects/nandana/footage/veranda-morning.jpg"),
    },
    portfolio: {
      eyebrow: at.portfolio?.subtitle || "Active Developments & Presentations",
      title: at.portfolio?.title || "Portfolio Snapshot",
      cards,
    },
    partnerships: {
      landTitle: at.partnerships?.title || "Joint Development & Land Partnerships",
      landText:
        at.partnerships?.body ||
        "We partner with landowners across high-potential Hyderabad corridors on structured JD, JV, and development management frameworks built on clear title verification and transparent revenue sharing.",
      capitalTitle: at.partnerships?.subtitle || "Structured Real Estate Participation",
      capitalText:
        at.partnerships?.ctaLabel ||
        "Explore project-level collaboration across select residential and gated weekend estate opportunities in West and South Hyderabad with documented governance.",
    },
    headquarters: {
      eyebrow: at.headquarters?.subtitle || "Corporate Headquarters",
      title: at.headquarters?.title || "Kondapur Office, Hyderabad",
    },
    closing: {
      title: at.closing?.title || "Schedule a Private Visit to Our Kondapur Office or Nandana Estate",
      text:
        at.closing?.subtitle ||
        "Speak directly with our leadership and project team — Monday to Sunday, 10:00 AM to 7:00 PM IST.",
    },
    blocks: blockRecords(at.extra),
  };
}

export type AboutRecords = ReturnType<typeof aboutRecords>;

type Changes = { [K in keyof AboutRecords]?: Partial<AboutRecords[K]> };

/** Only the named fields that were changed, under the names the section stores. */
const renamed = (change: object | undefined, names: Record<string, string>) =>
  Object.fromEntries(
    Object.entries((change ?? {}) as Bag).flatMap(([key, value]) => (names[key] ? [[names[key], value]] : []))
  );

export async function writeAboutRecords(changed: Changes, userId?: string) {
  await patchPageRow(
    "about",
    (page) => {
      const at = aboutSections(page);
      let sections = applyBlocks(page.sections || [], changed.blocks as Record<string, Partial<BlockRecords>>);

      const put = (current: PageBlock | undefined, id: string, type: PageBlock["type"], fields: Partial<Stored>) => {
        if (!Object.keys(fields).length) return;
        const target = current?.id ?? id;
        sections = sections.some((s) => s.id === target)
          ? sections.map((s) => (s.id === target ? { ...s, ...fields } : s))
          : [...sections, { id: target, type, ...fields }];
      };
      const words = { eyebrow: "subtitle", title: "title", text: "body", photo: "image" };

      put(at.vision, "about-vision", "text_image", renamed(changed.vision, words));
      put(at.story, "about-story", "custom_content", renamed(changed.story, words));
      put(at.founder, "about-leadership", "founder_message",
        renamed(changed.founder, { name: "title", role: "subtitle", bio: "body", quote: "ctaLabel", photo: "image" }));

      const pillars = changed.philosophy?.pillars;
      put(at.philosophy, "about-philosophy", "features", {
        ...renamed(changed.philosophy, words),
        ...(pillars && { items: pillars.map((p) => `${p.title} — ${p.text}`), pillarCount: pillars.length }),
      });

      const cards = changed.portfolio?.cards;
      put(at.portfolio, "about-portfolio", "custom_content", {
        ...renamed(changed.portfolio, words),
        ...(cards && { cards, gallery: cards.map((c) => ({ url: c.photo, alt: c.name })) }),
      });

      put(at.partnerships, "about-partnerships", "custom_content",
        renamed(changed.partnerships, { landTitle: "title", landText: "body", capitalTitle: "subtitle", capitalText: "ctaLabel" }));
      put(at.headquarters, "about-hq", "custom_content", renamed(changed.headquarters, words));
      put(at.closing, "about-cta", "custom_content", renamed(changed.closing, { title: "title", text: "subtitle" }));

      return { hero_config: applyHero(page, changed.hero ?? {}), sections };
    },
    userId
  );
}
