import { DEFAULT_HOMEPAGE_SECTIONS } from "@/lib/default-data";
import type { HomepageSection, PageBlock } from "@/types/cms";

export interface SectionTemplate {
  id: string;
  name: string;
  description: string;
  block: Omit<PageBlock, "id">;
}

export interface HomepageTemplate {
  id: string;
  name: string;
  description: string;
  sections: () => HomepageSection[];
}

export interface PageTemplate {
  id: string;
  name: string;
  description: string;
  blocks: () => PageBlock[];
}

/* ============================================================================
 * 1. 5 REUSABLE SECTION TEMPLATES (Usable in Pages & Projects)
 * ========================================================================== */
export const SECTION_TEMPLATES: SectionTemplate[] = [
  {
    id: "sec-tpl-hero",
    name: "Daylight Architectural Hero",
    description: "Split hero with headline, subtitle, CTA, and right-aligned architectural plate.",
    block: {
      type: "hero",
      title: "Thoughtful Spaces. Built Around Light.",
      subtitle: "An architectural introduction to the development and its natural surroundings.",
      image: "/projects/nandana/hero.jpg",
      ctaLabel: "Explore Details",
      ctaHref: "#overview",
      imagePosition: "right",
      textAlignment: "left",
      sectionHeight: "standard",
      containerWidth: "wide",
      headingSize: "xl",
    },
  },
  {
    id: "sec-tpl-editorial",
    name: "Editorial Text & Image Plate",
    description: "Balanced 2-column narrative with image on left and architectural copy on right.",
    block: {
      type: "text_image",
      title: "Designed Around Natural Light & Cross-Ventilation",
      body: "Every residence is oriented to maximise daylight, breeze, and views of mature greenery while maintaining quiet privacy.",
      image: "/projects/mycasa/gardens.jpg",
      imagePosition: "left",
      textAlignment: "left",
      sectionHeight: "standard",
      containerWidth: "wide",
      headingSize: "lg",
    },
  },
  {
    id: "sec-tpl-nature",
    name: "Nature & Green Living Banner",
    description: "Sage-green tinted band highlighting landscapes, trees, and outdoor living.",
    block: {
      type: "text_image",
      title: "A Closer Connection With Nature",
      body: "Tree-lined walkways, open lawns, and calm outdoor spaces designed for unhurried living.",
      image: "/projects/nandana/nature.jpg",
      imagePosition: "right",
      textAlignment: "left",
      backgroundColor: "#EEF4EA",
      textColor: "#263746",
      sectionHeight: "standard",
      containerWidth: "wide",
      headingSize: "lg",
    },
  },
  {
    id: "sec-tpl-youtube",
    name: "YouTube Walkthrough & Film",
    description: "Centered widescreen YouTube or direct video showcase.",
    block: {
      type: "video",
      title: "Project Film & Walkthrough",
      subtitle: "Paste any YouTube link (youtube.com/watch?v=... or youtu.be/...) in the editor.",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      textAlignment: "center",
      containerWidth: "standard",
      headingSize: "md",
    },
  },
  {
    id: "sec-tpl-enquiry",
    name: "Direct Enquiry & Consultation",
    description: "Clean lead capture card ready for homebuyers, investors, or landowners.",
    block: {
      type: "enquiry_form",
      title: "Arrange a Private Discussion",
      subtitle: "Share your contact details and our team will respond promptly.",
      enquiryCategory: "project",
      backgroundColor: "#F7FAFC",
    },
  },
  {
    id: "sec-tpl-features-grid",
    name: "Architectural Highlights Grid",
    description: "Structured 4-column feature checklist for project or corporate pillars.",
    block: {
      type: "features",
      title: "Core Architectural Principles",
      subtitle: "Every detail planned for longevity, light, and daily comfort.",
      items: [
        "Cross-ventilated spatial orientation",
        "Low-density master planning",
        "Native tree-lined pedestrian avenues",
        "Transparent governance & documentation",
      ],
      backgroundColor: "#FFFFFF",
    },
  },
  {
    id: "sec-tpl-specs-table",
    name: "Technical Specifications Matrix",
    description: "Clean specification table for materials, structure, and finishes.",
    block: {
      type: "specifications",
      title: "Material & Engineering Specifications",
      specs: [
        { label: "Structure", value: "Earthquake-resistant RCC framed structure" },
        { label: "Flooring", value: "Natural stone & vitrified large-format tiles" },
        { label: "Windows", value: "UPVC / Anodized aluminium with double glazing" },
        { label: "Water & Energy", value: "Rainwater harvesting & solar-ready provisions" },
      ],
    },
  },
  {
    id: "sec-tpl-gallery-strip",
    name: "Curated Photography Gallery",
    description: "Multi-image architectural photography showcase with lightbox support.",
    block: {
      type: "image_gallery",
      title: "Spaces & Perspectives",
      subtitle: "Architectural studies, landscaped courtyards, and finished environments.",
      images: [
        { url: "/projects/nandana/hero.jpg", alt: "Nandana landscape view" },
        { url: "/projects/mycasa/gardens.jpg", alt: "Landscaped central gardens" },
        { url: "/projects/nandana/canopy-house.jpg", alt: "Canopy house architecture" },
      ],
    },
  },
  {
    id: "sec-tpl-location-map",
    name: "Location & Connectivity Band",
    description: "Neighbourhood connectivity highlights paired with map coordinates.",
    block: {
      type: "location_map",
      title: "Location & Arterial Connectivity",
      body: "Positioned along high-growth residential corridors with direct access to ORR, employment hubs, and green belts.",
      backgroundColor: "#EAF5FC",
    },
  },
  {
    id: "sec-tpl-cta-banner",
    name: "Full-Width Statement CTA",
    description: "High-contrast closing call-to-action band for site visits or partnerships.",
    block: {
      type: "cta",
      title: "Experience the Development in Person",
      subtitle: "Schedule a private walkthrough with our planning and advisory team.",
      ctaLabel: "Schedule Site Visit",
      ctaHref: "#enquiry",
      backgroundColor: "#24547A",
      textColor: "#FFFFFF",
      textAlignment: "center",
    },
  },
];

/* ============================================================================
 * 2. 5 HOMEPAGE TEMPLATES (Selectable in /admin/homepage)
 * ========================================================================== */
function cloneSections(
  keys?: string[],
  overrides?: Record<string, Partial<HomepageSection> & { contentPatch?: Record<string, unknown> }>
): HomepageSection[] {
  const list = keys
    ? keys
        .map((k) => DEFAULT_HOMEPAGE_SECTIONS.find((s) => s.section_key === k))
        .filter((s): s is HomepageSection => Boolean(s))
    : DEFAULT_HOMEPAGE_SECTIONS;

  return list.map((s, idx) => {
    const ov = overrides?.[s.section_key];
    return {
      ...s,
      ...(ov || {}),
      content: {
        ...(s.content || {}),
        ...(ov?.contentPatch || {}),
      },
      id: `sec-${s.section_key}-${Date.now()}-${idx}`,
      sort_order: idx + 1,
      is_visible: true,
      is_published: true,
    };
  });
}

export interface HomepageSectionBlueprint {
  id: string;
  name: string;
  description: string;
  layoutMode: string;
  create: () => Omit<HomepageSection, "id" | "sort_order">;
}

export const HOMEPAGE_SECTION_BLUEPRINTS: HomepageSectionBlueprint[] = [
  {
    id: "bp-full-bleed",
    name: "Full-Bleed Hero Banner",
    description: "Dark architectural overlay with centered headline and dual CTAs.",
    layoutMode: "full-bleed-banner",
    create: () => ({
      section_key: `banner_${Date.now()}`,
      section_type: "custom_banner",
      title: "Architecture Shaped by Light & Landscape.",
      subtitle: "Select residential developments and nature-connected sanctuaries.",
      content: {
        layoutMode: "full-bleed-banner",
        backgroundColor: "#0F172A",
        textColor: "#FFFFFF",
        textAlignment: "center",
        sectionHeight: "tall",
      },
      media_url: "/projects/nandana/hero.jpg",
      mobile_media_url: "",
      video_url: "",
      overlay_opacity: 0.55,
      cta_primary_label: "Explore Developments",
      cta_primary_href: "/projects",
      cta_secondary_label: "Partner With Us",
      cta_secondary_href: "/landowners",
      is_visible: true,
      is_published: true,
    }),
  },
  {
    id: "bp-split-left",
    name: "Split Editorial (Media Left)",
    description: "Architectural photograph on the left with structured narrative on the right.",
    layoutMode: "split-left",
    create: () => ({
      section_key: `editorial_${Date.now()}`,
      section_type: "custom_content",
      title: "Designed for Long-Term Livability",
      subtitle: "Every site is evaluated for natural light, ventilation, and enduring neighbourhood value.",
      content: {
        layoutMode: "split-left",
        imagePosition: "left",
        backgroundColor: "#FFFFFF",
        textColor: "#263746",
        textAlignment: "left",
        sectionHeight: "standard",
      },
      media_url: "/projects/mycasa/gardens.jpg",
      mobile_media_url: "",
      video_url: "",
      overlay_opacity: 0.2,
      cta_primary_label: "Our Approach",
      cta_primary_href: "/approach",
      cta_secondary_label: "",
      cta_secondary_href: "",
      is_visible: true,
      is_published: true,
    }),
  },
  {
    id: "bp-panoramic",
    name: "Panoramic 21:9 Showcase",
    description: "Bold headline above a full-width widescreen architectural frame.",
    layoutMode: "panoramic-stack",
    create: () => ({
      section_key: `panoramic_${Date.now()}`,
      section_type: "custom_showcase",
      title: "Quiet Scale. Measured Execution.",
      subtitle: "From urban residential plots to weekend retreats around Hyderabad.",
      content: {
        layoutMode: "panoramic-stack",
        backgroundColor: "#F7FAFC",
        textColor: "#263746",
        textAlignment: "center",
        sectionHeight: "standard",
      },
      media_url: "/projects/nandana/nature.jpg",
      mobile_media_url: "",
      video_url: "",
      overlay_opacity: 0.2,
      cta_primary_label: "View Portfolio",
      cta_primary_href: "/projects",
      cta_secondary_label: "",
      cta_secondary_href: "",
      is_visible: true,
      is_published: true,
    }),
  },
  {
    id: "bp-pillars",
    name: "3-Column Feature Cards",
    description: "Structured three-card grid for principles, highlights, or specifications.",
    layoutMode: "feature-cards",
    create: () => ({
      section_key: `pillars_${Date.now()}`,
      section_type: "custom_pillars",
      title: "Core Development Principles",
      subtitle: "Three commitments guiding every One Nine Rezo project.",
      content: {
        layoutMode: "feature-cards",
        backgroundColor: "#EEF4EA",
        textColor: "#263746",
        textAlignment: "left",
        sectionHeight: "standard",
        pillars: [
          { title: "01. Site Discipline", description: "Careful land selection with clear title and access." },
          { title: "02. Biophilic Design", description: "Daylight, cross-ventilation, and mature greenery." },
          { title: "03. Plain Disclosure", description: "Transparent role clarity on every development." },
        ],
      },
      media_url: "",
      mobile_media_url: "",
      video_url: "",
      overlay_opacity: 0.2,
      cta_primary_label: "",
      cta_primary_href: "",
      cta_secondary_label: "",
      cta_secondary_href: "",
      is_visible: true,
      is_published: true,
    }),
  },
  {
    id: "bp-centered-cta",
    name: "High-Contrast CTA Statement",
    description: "Centered typographic callout band with high-contrast background.",
    layoutMode: "centered-statement",
    create: () => ({
      section_key: `statement_${Date.now()}`,
      section_type: "custom_cta",
      title: "Discuss a Development Opportunity",
      subtitle: "Connect directly with our team for landowner joint developments or private enquiries.",
      content: {
        layoutMode: "centered-statement",
        backgroundColor: "#24547A",
        textColor: "#FFFFFF",
        textAlignment: "center",
        sectionHeight: "standard",
      },
      media_url: "",
      mobile_media_url: "",
      video_url: "",
      overlay_opacity: 0.2,
      cta_primary_label: "Start a Conversation",
      cta_primary_href: "/contact",
      cta_secondary_label: "For Landowners",
      cta_secondary_href: "/landowners",
      is_visible: true,
      is_published: true,
    }),
  },
];

export const HOMEPAGE_TEMPLATES: HomepageTemplate[] = [
  {
    id: "home-daylight-monograph",
    name: "1. Daylight Monograph (Full Corporate)",
    description: "Complete 11-section alternating light/sky/sage corporate architecture.",
    sections: () =>
      cloneSections(undefined, {
        hero: { contentPatch: { layoutMode: "split-right", backgroundColor: "#EAF5FC", textColor: "#263746" } },
        intro: { contentPatch: { layoutMode: "split-right", backgroundColor: "#FFFFFF", textColor: "#263746" } },
        vision: { contentPatch: { layoutMode: "split-left", backgroundColor: "#EEF4EA", textColor: "#263746" } },
        why_onr: { contentPatch: { layoutMode: "feature-cards", backgroundColor: "#F7FAFC", textColor: "#263746" } },
        final_cta: { contentPatch: { layoutMode: "centered-statement", backgroundColor: "#24547A", textColor: "#FFFFFF" } },
      }),
  },
  {
    id: "home-minimal-editorial",
    name: "2. Obsidian Luxury Editorial",
    description: "Dark obsidian full-bleed hero, panoramic 21:9 intro, and champagne-dark editorial bands.",
    sections: () =>
      cloneSections(["hero", "intro", "portfolio", "founder", "final_cta"], {
        hero: { contentPatch: { layoutMode: "full-bleed-banner", backgroundColor: "#0B111E", textColor: "#F8FAFC", textAlignment: "center", sectionHeight: "tall" } },
        intro: { contentPatch: { layoutMode: "panoramic-stack", backgroundColor: "#121A2B", textColor: "#F8FAFC", textAlignment: "center" } },
        portfolio: { contentPatch: { layoutMode: "split-left", backgroundColor: "#0B111E", textColor: "#F8FAFC" } },
        founder: { contentPatch: { layoutMode: "split-right", backgroundColor: "#162033", textColor: "#F8FAFC" } },
        final_cta: { contentPatch: { layoutMode: "centered-statement", backgroundColor: "#090F1A", textColor: "#D4B483", textAlignment: "center" } },
      }),
  },
  {
    id: "home-nature-weekend",
    name: "3. Nature & Weekend Sanctuary",
    description: "Warm limestone & sage-green layout spotlighting Vision, Weekend Homes & Portfolio.",
    sections: () =>
      cloneSections(["hero", "vision", "weekend_homes", "portfolio", "founder", "final_cta"], {
        hero: { contentPatch: { layoutMode: "panoramic-stack", backgroundColor: "#FAF7F0", textColor: "#2D241E", textAlignment: "center" } },
        vision: { contentPatch: { layoutMode: "full-bleed-banner", backgroundColor: "#2F4527", textColor: "#FFFFFF", textAlignment: "center" } },
        weekend_homes: { contentPatch: { layoutMode: "split-left", backgroundColor: "#EEF4EA", textColor: "#182822" } },
        portfolio: { contentPatch: { layoutMode: "split-right", backgroundColor: "#FCF9F5", textColor: "#2D241E" } },
        founder: { contentPatch: { layoutMode: "split-left", backgroundColor: "#F4EDE4", textColor: "#2D241E" } },
        final_cta: { contentPatch: { layoutMode: "centered-statement", backgroundColor: "#5E7250", textColor: "#FFFFFF" } },
      }),
  },
  {
    id: "home-partnerships-capital",
    name: "4. Partnerships & Capital Pitch",
    description: "Structured grid pitch leading with Approach, Investors, Landowners, and Credibility.",
    sections: () =>
      cloneSections(["hero", "approach", "investors", "landowners", "why_onr", "final_cta"], {
        hero: { contentPatch: { layoutMode: "split-left", backgroundColor: "#EFF6FF", textColor: "#0B0F19" } },
        approach: { contentPatch: { layoutMode: "feature-cards", backgroundColor: "#FFFFFF", textColor: "#0B0F19" } },
        investors: { contentPatch: { layoutMode: "split-right", backgroundColor: "#F4F6FA", textColor: "#0B0F19" } },
        landowners: { contentPatch: { layoutMode: "split-left", backgroundColor: "#FFFFFF", textColor: "#0B0F19" } },
        why_onr: { contentPatch: { layoutMode: "feature-cards", backgroundColor: "#0F172A", textColor: "#F8FAFC" } },
        final_cta: { contentPatch: { layoutMode: "centered-statement", backgroundColor: "#1D4ED8", textColor: "#FFFFFF" } },
      }),
  },
  {
    id: "home-flagship-launch",
    name: "5. Flagship Monochrome Gallery",
    description: "High-contrast gallery white & jet-black showcase with centered statements and panoramic plates.",
    sections: () =>
      cloneSections(["hero", "portfolio", "approach", "founder", "final_cta"], {
        hero: { contentPatch: { layoutMode: "centered-statement", backgroundColor: "#09090B", textColor: "#FFFFFF", textAlignment: "center", sectionHeight: "tall" } },
        portfolio: { contentPatch: { layoutMode: "panoramic-stack", backgroundColor: "#FFFFFF", textColor: "#09090B", textAlignment: "left" } },
        approach: { contentPatch: { layoutMode: "feature-cards", backgroundColor: "#F4F4F5", textColor: "#09090B" } },
        founder: { contentPatch: { layoutMode: "split-left", backgroundColor: "#FFFFFF", textColor: "#09090B" } },
        final_cta: { contentPatch: { layoutMode: "centered-statement", backgroundColor: "#09090B", textColor: "#FFFFFF" } },
      }),
  },
  {
    id: "home-obsidian-luxury",
    name: "6. Obsidian & Champagne Luxury",
    description: "Dark evening luxury canvas with warm champagne accents and cinematic full-bleed framing.",
    sections: () =>
      cloneSections(["hero", "intro", "portfolio", "why_onr", "founder", "final_cta"], {
        hero: { contentPatch: { layoutMode: "centered-statement", backgroundColor: "#0B111E", textColor: "#F8FAFC", sectionHeight: "tall" } },
        intro: { contentPatch: { layoutMode: "split-right", backgroundColor: "#121A2B", textColor: "#F8FAFC" } },
        portfolio: { contentPatch: { layoutMode: "panoramic-stack", backgroundColor: "#0B111E", textColor: "#F8FAFC" } },
      }),
  },
  {
    id: "home-terracotta-warm",
    name: "7. Terracotta & Limestone Editorial",
    description: "Warm Mediterranean limestone tones with centered editorial storytelling and weekend retreats.",
    sections: () =>
      cloneSections(["hero", "vision", "weekend_homes", "portfolio", "founder", "final_cta"], {
        hero: { contentPatch: { layoutMode: "centered-statement", backgroundColor: "#FCF9F5", textColor: "#2D241E" } },
        vision: { contentPatch: { layoutMode: "split-left", backgroundColor: "#F4EDE4", textColor: "#2D241E" } },
        weekend_homes: { contentPatch: { layoutMode: "split-right", backgroundColor: "#EBF0E6", textColor: "#2D241E" } },
      }),
  },
  {
    id: "home-swiss-brutalist",
    name: "8. Cobalt Swiss Structural Grid",
    description: "Architectural grid discipline with crisp borders, direct portfolio, and investor clarity.",
    sections: () =>
      cloneSections(["hero", "portfolio", "approach", "investors", "landowners", "final_cta"], {
        hero: { contentPatch: { layoutMode: "split-right", backgroundColor: "#FFFFFF", textColor: "#0B0F19" } },
        approach: { contentPatch: { layoutMode: "feature-cards", backgroundColor: "#F4F6FA", textColor: "#0B0F19" } },
      }),
  },
  {
    id: "home-nordic-minimal",
    name: "9. Nordic Ice & Slate Minimal",
    description: "Restrained Scandinavian composition with airy whitespace and focused 5-section flow.",
    sections: () =>
      cloneSections(["hero", "intro", "portfolio", "why_onr", "final_cta"], {
        hero: { contentPatch: { layoutMode: "split-right", backgroundColor: "#F8FAFC", textColor: "#0F172A" } },
        intro: { contentPatch: { layoutMode: "split-left", backgroundColor: "#EFF4F9", textColor: "#0F172A" } },
      }),
  },
  {
    id: "home-land-stewardship",
    name: "10. Land Stewardship & Farmland",
    description: "Nature-first layout highlighting weekend retreats, ecological vision, and landowner JVs.",
    sections: () =>
      cloneSections(["hero", "vision", "weekend_homes", "landowners", "founder", "final_cta"], {
        hero: { contentPatch: { layoutMode: "split-left", backgroundColor: "#FAF9F6", textColor: "#182822" } },
        vision: { contentPatch: { layoutMode: "split-right", backgroundColor: "#DFF0E8", textColor: "#182822" } },
      }),
  },
];

/* ============================================================================
 * 3. 5 LANDING PAGE TEMPLATES (Selectable in /admin/pages)
 * ========================================================================== */
export const LANDING_PAGE_TEMPLATES: PageTemplate[] = [
  {
    id: "lp-corporate-story",
    name: "1. Corporate Story & Leadership",
    description: "Narrative text & image, 4 credibility pillars, and founder message.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "text_image",
        title: "Our Philosophy",
        body: "We approach real estate development with clarity, thoughtful planning, and long-term stewardship.",
        image: "/projects/mycasa/gardens.jpg",
        imagePosition: "right",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "features",
        title: "Core Principles",
        items: ["Thoughtful Planning", "Responsible Development", "Transparent Communication", "Long-Term Perspective"],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "founder_message",
        title: "Leadership",
        subtitle: "Kranthi Kurapati — Founder & Director",
        body: "At One Nine Rezo, we build developments that stay relevant for decades — rooted in clean title, honest architecture, and thoughtful human spaces.",
        image: "/projects/nandana/footage/veranda-morning.jpg",
      },
    ],
  },
  {
    id: "lp-concept-launch",
    name: "2. Concept / Campaign Launch",
    description: "Nature hero, concept overview, key highlights, and interest registration form.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "hero",
        title: "A New Way to Experience Living",
        subtitle: "Thoughtfully planned open spaces and contemporary architecture.",
        image: "/projects/nandana/canopy-house.jpg",
        backgroundColor: "#EEF4EA",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "features",
        title: "Concept Pillars",
        items: ["Open Green Landscapes", "Low-Density Planning", "Natural Materials"],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Register Your Interest",
        subtitle: "Receive updates as planning progresses.",
        enquiryCategory: "weekend_homes",
      },
    ],
  },
  {
    id: "lp-investor-brief",
    name: "3. Investor & Capital Brief",
    description: "Opportunity overview, structured 4-stage approach, and investor enquiry form.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "text_image",
        title: "Structured Capital Partnerships",
        body: "Transparent evaluations across Hyderabad's residential and land development corridors. No guaranteed return claims.",
        image: "/projects/nandana/hero.jpg",
        imagePosition: "left",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "specifications",
        title: "Evaluation Framework",
        specs: [
          { label: "Stage 01", value: "Land & Corridor Assessment" },
          { label: "Stage 02", value: "Feasibility & Legal Diligence" },
          { label: "Stage 03", value: "Structured Development Plan" },
        ],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Discuss Investment Opportunities",
        enquiryCategory: "investor",
      },
    ],
  },
  {
    id: "lp-landowner-pitch",
    name: "4. Landowner Joint-Development Pitch",
    description: "Partnership overview, collaboration models, and landowner submission form.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "text_image",
        title: "Unlocking Land Potential With Clarity",
        body: "We collaborate with landowners through structured Joint Development and Joint Venture frameworks.",
        image: "/projects/nandana/nature.jpg",
        imagePosition: "right",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "enquiry_form",
        title: "Share Land Details",
        subtitle: "Submitting an enquiry does not constitute a binding commitment.",
        enquiryCategory: "landowner",
      },
    ],
  },
  {
    id: "lp-video-gallery",
    name: "5. Video & Gallery Showcase",
    description: "YouTube walkthrough, architectural photo gallery, and CTA.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "video",
        title: "Architectural Walkthrough",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "image_gallery",
        title: "Visual Showcase",
        images: [
          { url: "/projects/nandana/hero.jpg", alt: "Estate view" },
          { url: "/projects/mycasa/clubhouse.jpg", alt: "Clubhouse view" },
          { url: "/projects/mycasa/gardens.jpg", alt: "Garden view" },
        ],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "cta",
        title: "Schedule a Conversation",
        ctaLabel: "Contact Us",
        ctaHref: "/contact",
      },
    ],
  },
  {
    id: "lp-weekend-retreat",
    name: "6. Weekend Retreat & Farmland",
    description: "Biophilic retreat landing page with nature narrative, amenities, and interest form.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "hero",
        title: "Unhurried Living Amidst Mature Trees",
        subtitle: "Low-density weekend homes and regenerative farmland within reach of Hyderabad.",
        image: "/projects/nandana/nature.jpg",
        ctaLabel: "Register Interest",
        ctaHref: "#enquiry",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "features",
        title: "Retreat Highlights",
        items: ["Native tree canopy", "Walkable trail network", "Rainwater harvesting", "Managed community maintenance"],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Request Retreat Concept Note",
        enquiryCategory: "weekend_homes",
      },
    ],
  },
  {
    id: "lp-joint-development",
    name: "7. Landowner Joint Development",
    description: "Structured JD/JV proposal page with governance pillars and document upload.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "hero",
        title: "Unlock Your Land's Long-Term Value",
        subtitle: "Transparent joint development and joint venture partnerships with One Nine Rezo.",
        image: "/projects/mycasa/gardens.jpg",
        ctaLabel: "Submit Land Details",
        ctaHref: "#enquiry",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "specifications",
        title: "Partnership Models",
        specs: [
          { label: "Joint Development (JD)", value: "Revenue or area-share model" },
          { label: "Joint Venture (JV)", value: "Co-investment & shared governance" },
          { label: "Development Management", value: "End-to-end planning & execution" },
        ],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Share Land Parcel Details",
        enquiryCategory: "landowner",
      },
    ],
  },
  {
    id: "lp-investor-brief",
    name: "8. Investor & Capital Brief",
    description: "Institutional-grade capital brief with thesis, governance, and partner enquiry.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "hero",
        title: "Disciplined Real Estate Capital",
        subtitle: "Curated residential and land opportunities backed by clear legal and architectural due diligence.",
        image: "/projects/nandana/facade.jpg",
        ctaLabel: "Request Brief",
        ctaHref: "#enquiry",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "features",
        title: "Investment Principles",
        items: ["Clear title & regulatory diligence", "Transparent role disclosure", "Low-density high-livability planning", "Structured reporting cadence"],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Discuss Capital Partnership",
        enquiryCategory: "investor",
      },
    ],
  },
  {
    id: "lp-video-showcase",
    name: "9. Architectural Film & Walkthrough",
    description: "Video-first landing page pairing a widescreen film with gallery and lead capture.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "video",
        title: "Architectural Walkthrough",
        subtitle: "Explore spatial flow, natural light, and landscape integration.",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "image_gallery",
        title: "Still Frames & Perspectives",
        images: [
          { url: "/projects/nandana/hero.jpg", alt: "Aerial perspective" },
          { url: "/projects/mycasa/clubhouse.jpg", alt: "Clubhouse pavilion" },
        ],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Book a Private Viewing",
        enquiryCategory: "project",
      },
    ],
  },
  {
    id: "lp-press-governance",
    name: "10. Governance & Corporate Profile",
    description: "Clean corporate profile page for disclosures, leadership, and media enquiries.",
    blocks: () => [
      {
        id: `blk-${Date.now()}-1`,
        type: "text_image",
        title: "Stewardship & Accountability",
        body: "One Nine Rezo Private Limited states its exact role—Developer, Development Partner, or Marketing Partner—plainly on every development.",
        image: "/projects/mycasa/street.jpg",
      },
      {
        id: `blk-${Date.now()}-2`,
        type: "specifications",
        title: "Corporate Details",
        specs: [
          { label: "Entity", value: "One Nine Rezo Private Limited" },
          { label: "Headquarters", value: "Hyderabad, Telangana" },
          { label: "Leadership", value: "Kurapati Kranti Kumar Raju" },
        ],
      },
      {
        id: `blk-${Date.now()}-3`,
        type: "cta",
        title: "Connect With Our Corporate Team",
        ctaLabel: "Contact Office",
        ctaHref: "/contact",
      },
    ],
  },
];

/* ============================================================================
 * 4. 5 PROJECT LANDING PAGE TEMPLATES (Selectable in /admin/projects)
 * ========================================================================== */
export const PROJECT_TEMPLATES: PageTemplate[] = [
  {
    id: "proj-urban-residences",
    name: "1. Boutique Urban Residences",
    description: "Architectural narrative, key features, gallery, and enquiry section.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "text_image",
        title: "Architectural Vision",
        body: "Designed around natural light, cross-ventilation, and calm residential proportions.",
        image: "/projects/mycasa/clubhouse.jpg",
        imagePosition: "right",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "features",
        title: "Key Highlights",
        items: ["Low-Density Planning", "Cross-Ventilated Layouts", "Landscaped Courtyards"],
      },
      {
        id: `pblk-${Date.now()}-3`,
        type: "cta",
        title: "Interested in This Residence?",
        ctaLabel: "Enquire Now",
        ctaHref: "#project-enquiry",
      },
    ],
  },
  {
    id: "proj-weekend-farmland",
    name: "2. Weekend Homes & Regenerative Farmland",
    description: "Nature-first story, open space amenities, and YouTube walkthrough.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "text_image",
        title: "Room to Slow Down",
        body: "Mature tree canopies, walking trails, and serene countryside architecture.",
        image: "/projects/nandana/canopy-house.jpg",
        imagePosition: "left",
        backgroundColor: "#EEF4EA",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "amenities",
        title: "Landscape & Outdoor Living",
        items: ["Native Tree Groves", "Walking Trails", "Community Pavilion", "Rainwater Harvesting"],
      },
      {
        id: `pblk-${Date.now()}-3`,
        type: "video",
        title: "Site & Landscape Film",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      },
    ],
  },
  {
    id: "proj-third-party-microsite",
    name: "3. Third-Party Marketed Microsite",
    description: "Independent developer highlights, specifications table, and downloads.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "features",
        title: "Development Highlights",
        items: ["Independent Developer Project", "Authorised Marketing by One Nine Rezo", "Transparent Documentation"],
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "specifications",
        title: "Project Summary",
        specs: [
          { label: "Developer", value: "[Enter Third-Party Developer Name]" },
          { label: "ONR Role", value: "Authorised Marketing Partner" },
        ],
      },
    ],
  },
  {
    id: "proj-prelaunch-eoi",
    name: "4. Pre-Launch / Expression of Interest",
    description: "Minimal teaser banner, 3 core pillars, and interest registration.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "full_width_image",
        title: "Concept Preview — Details Subject to Formal Planning",
        image: "/projects/nandana/nature.jpg",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "features",
        title: "Early Concept Focus",
        items: ["Carefully Evaluated Location", "Thoughtful Master Planning", "Transparent Updates"],
      },
    ],
  },
  {
    id: "proj-video-spec",
    name: "5. Video Walkthrough & Spec Sheet",
    description: "YouTube walkthrough, specifications, and location map embed.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "video",
        title: "Project Walkthrough",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "specifications",
        title: "Technical Specifications",
        specs: [
          { label: "Structure", value: "RCC Framed Earthquake-Resistant Structure" },
          { label: "Flooring", value: "Italian Marble & Engineered Wood" },
        ],
      },
      {
        id: `pblk-${Date.now()}-3`,
        type: "location_map",
        title: "Location & Connectivity",
        body: "Paste a Google Maps embed URL in the CMS to display an interactive map.",
      },
    ],
  },
  {
    id: "proj-villa-enclave",
    name: "6. Gated Villa Community",
    description: "Triplex & duplex villa showcase with clubhouse, specs, and site-visit booking.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "hero",
        title: "Private Villa Living",
        subtitle: "Spacious courtyards, double-height living volumes, and landscaped streets.",
        image: "/projects/mycasa/street.jpg",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "features",
        title: "Villa Community Features",
        items: ["100% Vaastu-compliant plans", "Dedicated clubhouse & pool", "Underground utilities", "24/7 gated security"],
      },
      {
        id: `pblk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Schedule a Villa Tour",
        enquiryCategory: "project",
      },
    ],
  },
  {
    id: "proj-farmland-plots",
    name: "7. Managed Farmland & Plots",
    description: "Ecological farmland layout with plantation highlights and connectivity map.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "hero",
        title: "Managed Farmland Sanctuaries",
        subtitle: "Fertile soils, native fruit orchards, and weekend pavilion access.",
        image: "/projects/nandana/nature.jpg",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "location_map",
        title: "Corridor & Access",
        body: "Situated along key regional growth corridors with all-weather approach roads.",
      },
      {
        id: `pblk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Request Plot Layout & Pricing",
        enquiryCategory: "project",
      },
    ],
  },
  {
    id: "proj-boutique-apartments",
    name: "8. Boutique Low-Rise Apartments",
    description: "Intimate urban residences focused on daylight, acoustics, and low density.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "text_image",
        title: "Only 2 Residences Per Floor",
        subtitle: "Designed for privacy, cross-breeze, and zero shared walls.",
        image: "/projects/nandana/facade.jpg",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "specifications",
        title: "Residence Specifications",
        specs: [
          { label: "Typology", value: "3 & 4 BHK Boutique Homes" },
          { label: "Ceiling Height", value: "10.5 ft clear floor-to-ceiling" },
          { label: "Parking", value: "EV-ready covered stilt & basement" },
        ],
      },
      {
        id: `pblk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Request Floor Plans",
        enquiryCategory: "project",
      },
    ],
  },
  {
    id: "proj-third-party-microsite",
    name: "9. Third-Party Partner Microsite",
    description: "Standalone microsite blueprint with explicit developer & marketing role disclosure.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "hero",
        title: "Curated Partner Development",
        subtitle: "Marketed exclusively by One Nine Rezo with transparent developer attribution.",
        image: "/projects/mycasa/clubhouse.jpg",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "image_gallery",
        title: "Project Gallery",
        images: [
          { url: "/projects/mycasa/gardens.jpg", alt: "Gardens" },
          { url: "/projects/mycasa/yoga-deck.jpg", alt: "Wellness deck" },
        ],
      },
      {
        id: `pblk-${Date.now()}-3`,
        type: "enquiry_form",
        title: "Connect With Marketing Desk",
        enquiryCategory: "project",
      },
    ],
  },
  {
    id: "proj-upcoming-teaser",
    name: "10. Upcoming Concept Teaser",
    description: "Pre-launch teaser page to collect early-access registrations cleanly.",
    blocks: () => [
      {
        id: `pblk-${Date.now()}-1`,
        type: "hero",
        title: "Coming Soon — New Architectural Concept",
        subtitle: "Register for early previews, master-plan updates, and priority discussions.",
        image: "/projects/nandana/canopy-house.jpg",
      },
      {
        id: `pblk-${Date.now()}-2`,
        type: "enquiry_form",
        title: "Join Priority Preview List",
        enquiryCategory: "project",
      },
    ],
  },
];

/* ============================================================================
 * 5. HEADER TEMPLATES, BRAND PALETTE PRESETS & SECTION DESIGN THEMES
 * ========================================================================== */
export interface HeaderTemplate {
  id:
    | "classic"
    | "centered"
    | "elevated"
    | "minimal-floating"
    | "topbar-split"
    | "dark-contrast"
    | "glass-pill"
    | "editorial-underline"
    | "split-utility"
    | "brutalist-bar";
  name: string;
  description: string;
}

export const HEADER_TEMPLATES: HeaderTemplate[] = [
  { id: "classic", name: "01. Classic Architectural", description: "Logo left, centered links, primary CTA right." },
  { id: "centered", name: "02. Centered Editorial", description: "Centered logo above clean single-row navigation." },
  { id: "elevated", name: "03. Elevated Tinted Bar", description: "Soft sky-blue header with subtle shadow & border." },
  { id: "minimal-floating", name: "04. Minimal Floating", description: "Detached rounded floating bar with backdrop blur." },
  { id: "topbar-split", name: "05. Topbar Split", description: "Motto & contact utility strip above main navigation." },
  { id: "dark-contrast", name: "06. Dark Contrast", description: "Obsidian header with crisp white links & button." },
  { id: "glass-pill", name: "07. Frosted Glass Pill", description: "Translucent pill navigation cluster centered in header." },
  { id: "editorial-underline", name: "08. Editorial Underline", description: "Uppercase tracked links with hover underline rule." },
  { id: "split-utility", name: "09. Split Utility", description: "Brand + links left, direct phone & CTA right." },
  { id: "brutalist-bar", name: "10. Brutalist Grid Bar", description: "Sharp 0px structural bar with bold 2px border." },
];

export const BRAND_THEME_PRESETS = [
  {
    id: "onr-daylight",
    name: "1. Daylight Sky & Sage (ONR Classic)",
    colors: {
      primary_blue: "#78B5E8",
      deep_blue: "#24547A",
      light_blue: "#EAF5FC",
      pure_white: "#FFFFFF",
      soft_bg: "#F7FAFC",
      nature_green: "#78966B",
      light_green: "#EEF4EA",
      dark_text: "#263746",
      secondary_text: "#6B7782",
    },
  },
  {
    id: "coastal-azure-pine",
    name: "2. Coastal Azure & Pine",
    colors: {
      primary_blue: "#4A90D9",
      deep_blue: "#1B3B5A",
      light_blue: "#EBF4FC",
      pure_white: "#FFFFFF",
      soft_bg: "#F5F9FC",
      nature_green: "#4D7C5B",
      light_green: "#EAF2EC",
      dark_text: "#1B2A38",
      secondary_text: "#5A6B7A",
    },
  },
  {
    id: "morning-mist-eucalyptus",
    name: "3. Morning Mist & Eucalyptus",
    colors: {
      primary_blue: "#89C2E8",
      deep_blue: "#2C5270",
      light_blue: "#EFF7FC",
      pure_white: "#FAFDFB",
      soft_bg: "#F4F9F7",
      nature_green: "#6B947E",
      light_green: "#ECF4F0",
      dark_text: "#243642",
      secondary_text: "#647682",
    },
  },
  {
    id: "cerulean-botanical",
    name: "4. Cerulean & Botanical Leaf",
    colors: {
      primary_blue: "#5B9BD5",
      deep_blue: "#1E4363",
      light_blue: "#E8F2FB",
      pure_white: "#FFFFFF",
      soft_bg: "#F6FAF7",
      nature_green: "#5E8C4A",
      light_green: "#EEF5EA",
      dark_text: "#1E3040",
      secondary_text: "#5E6E7B",
    },
  },
  {
    id: "glacier-forest-canopy",
    name: "5. Glacier White & Forest Canopy",
    colors: {
      primary_blue: "#7AAED6",
      deep_blue: "#234766",
      light_blue: "#EDF5FA",
      pure_white: "#F9FCFB",
      soft_bg: "#F2F7F4",
      nature_green: "#3F6A4E",
      light_green: "#E6EFE9",
      dark_text: "#1C2D38",
      secondary_text: "#5A6A73",
    },
  },
];

export const SECTION_THEME_PRESETS = [
  { id: "daylight", name: "Clean White", bg: "#FFFFFF", text: "#263746" },
  { id: "soft-bg", name: "Soft Mist", bg: "#F7FAFC", text: "#263746" },
  { id: "sky", name: "Light Sky", bg: "#EAF5FC", text: "#24547A" },
  { id: "sage", name: "Nature Sage", bg: "#EEF4EA", text: "#263746" },
  { id: "navy", name: "Deep Navy", bg: "#24547A", text: "#FFFFFF" },
];
