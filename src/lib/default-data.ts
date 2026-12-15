import type {
  DomainMapping,
  GlobalSettings,
  HomepageSection,
  PageData,
  Project,
  ProjectRelationshipType,
} from "@/types/cms";

export const RELATIONSHIP_META: Record<
  ProjectRelationshipType,
  { label: string; badge: string; description: string }
> = {
  onr_developed: {
    label: "ONR Developed",
    badge: "Developed by One Nine Rezo",
    description:
      "A residential or land development envisioned, planned, and developed directly by One Nine Rezo Private Limited.",
  },
  onr_promoted: {
    label: "ONR Promoted / Development Partner",
    badge: "ONR Development Partnership",
    description:
      "A project where One Nine Rezo Private Limited holds an officially documented development, promotion, or joint-development role.",
  },
  third_party_marketed: {
    label: "Signature Presentation · Presented by One Nine Rezo",
    badge: "Presented by One Nine Rezo",
    description:
      "An independent partner development presented by One Nine Rezo Private Limited. Promoter and RERA details are explicitly disclosed on this project.",
  },
};

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  site_key: "default",
  company_name: "One Nine Rezo Private Limited",
  brand_motto: "Building Confidence. Delivering Homes.",
  founder_name: "Kurapati Kranti Kumar Raju",
  logo_light_url: "/brand/ONR_Logo.png",
  logo_dark_url: "/brand/ONR_White_Logo.png",
  secondary_logo_url: "",
  favicon_url: "/favicon.svg",
  brand_colors: {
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
  typography: {
    heading_font: "Plus Jakarta Sans",
    body_font: "Inter",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Developments", href: "/projects" },
    { label: "Partnerships", href: "/landowners" },
    { label: "Investors", href: "/investors" },
    { label: "Contact", href: "/contact" },
  ],
  header_ctas: {
    primary: { label: "Book a Site Visit", href: "/contact" },
    secondary: { label: "", href: "" },
  },
  footer_config: {
    description:
      "One Nine Rezo Private Limited is a Hyderabad-based real estate developer focused on select residential developments, greener living environments, and structured development partnerships.",
    copyright: "© 2026 One Nine Rezo Private Limited. All rights reserved.",
  },
  contact_details: {
    office_address:
      "Unit 109, Block-B, First Floor, Asian Sun City, Behind Sarath City Capital Mall (AMB Mall), Kothaguda X Road, Kondapur, Hyderabad, Telangana 500084",
    phone: "+91 95819 19198",
    email: "info@oneninerezo.com",
    investor_email: "info@oneninerezo.com",
    landowner_email: "info@oneninerezo.com",
  },
  social_links: {
    linkedin: "",
    instagram: "",
    youtube: "",
  },
  seo_defaults: {
    title_suffix: " | One Nine Rezo Private Limited",
    default_description:
      "Building Confidence. Delivering Homes. Thoughtfully envisioned residential developments, greener weekend-home communities, and transparent real estate partnerships in Hyderabad.",
    og_image: "/projects/nandana/footage/hero-morning-sky.jpg",
  },
};

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSection[] = [
  {
    id: "sec-hero",
    section_key: "hero",
    section_type: "hero",
    title: "Building Confidence. Delivering Homes.",
    subtitle:
      "Thoughtfully envisioned developments, greener living environments and spaces designed around the way people want to live.",
    content: { eyebrow: "One Nine Rezo Private Limited • Hyderabad", alignment: "left" },
    media_url: "/projects/nandana/hero.jpg",
    mobile_media_url: "/projects/nandana/hero.jpg",
    video_url: "",
    overlay_opacity: 0.35,
    cta_primary_label: "Explore Our Developments",
    cta_primary_href: "/projects",
    cta_secondary_label: "Partner With Us",
    cta_secondary_href: "/landowners",
    sort_order: 1,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-intro",
    section_key: "intro",
    section_type: "text_image",
    title: "A Thoughtful Approach to Real Estate Development",
    subtitle:
      "At One Nine Rezo, we believe that the quality of a development goes beyond the structures we create. It begins with the land, the vision behind it and the discipline to deliver spaces people can trust.",
    content: {
      body_secondary:
        "We do not pursue volume for its own sake. Instead, we concentrate our planning, architectural, and execution capabilities on select opportunities that offer lasting value.",
      principles: [
        {
          title: "Selective Planning",
          description:
            "Every parcel of land is studied for orientation, natural light, infrastructure, and long-term livability.",
        },
        {
          title: "Disciplined Execution",
          description:
            "Structured coordination across design, statutory diligence, and practical architectural delivery.",
        },
        {
          title: "Confidence Through Transparency",
          description:
            "Clear communication of project roles, documentation, and realistic timelines.",
        },
      ],
    },
    media_url: "/projects/mycasa/gardens.jpg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Discover One Nine Rezo",
    cta_primary_href: "/about",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 2,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-portfolio",
    section_key: "portfolio",
    section_type: "portfolio_grid",
    title: "Spaces. Communities. Possibilities.",
    subtitle:
      "One Nine Rezo focuses on a select portfolio of residential and nature-connected developments—each chosen for land fundamentals, architectural clarity, and enduring value.",
    content: {
      categories: [
        "All",
        "Residential Developments",
        "Weekend & Green Living",
      ],
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Explore All Developments",
    cta_primary_href: "/projects",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 3,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-vision",
    section_key: "vision",
    section_type: "vision_banner",
    title: "Building Beyond Today.",
    subtitle:
      "We envision developments that bring together thoughtful architecture, responsible land use and a deeper connection with the natural environment.",
    content: {
      body_secondary:
        "Our ambition is to contribute to Hyderabad's evolving residential landscape through spaces that are planned with purpose and built with a long-term perspective.",
    },
    media_url: "/projects/nandana/nature.jpg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0.25,
    cta_primary_label: "Explore Our Vision",
    cta_primary_href: "/vision",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 4,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-weekend",
    section_key: "weekend_homes",
    section_type: "weekend_homes",
    title: "NANDANA — An Extended Home for a Weekend.",
    subtitle:
      "A 60-acre compound-walled estate of private weekend cottages at Eadulapally, 7 km from Shadnagar, where 80% stays living soil and orchard.",
    content: {
      badge: "Flagship Weekend Estate",
      note: "Open for private Garden Kitchen weekend previews · Direct ORR Exit 1 connectivity.",
    },
    media_url: "/projects/nandana/footage/private-plunge-pool.jpg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Explore NANDANA",
    cta_primary_href: "/nandana",
    cta_secondary_label: "Book Weekend Preview",
    cta_secondary_href: "/nandana#preview-booking",
    sort_order: 5,
    is_visible: false,
    is_published: true,
  },
  {
    id: "sec-approach",
    section_key: "approach",
    section_type: "approach_stages",
    title: "Clarity in Every Step.",
    subtitle:
      "A structured, disciplined development methodology from initial land evaluation to final handover.",
    content: {
      stages: [
        {
          step: "01",
          title: "Identify",
          description: "Understand the land, opportunity and development potential.",
        },
        {
          step: "02",
          title: "Evaluate",
          description: "Examine project fundamentals, feasibility and relevant requirements.",
        },
        {
          step: "03",
          title: "Plan",
          description: "Establish a clear development approach and execution framework.",
        },
        {
          step: "04",
          title: "Deliver",
          description: "Work towards responsible execution and customer confidence.",
        },
      ],
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Learn About Our Approach",
    cta_primary_href: "/approach",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 6,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-investors",
    section_key: "investors",
    section_type: "investors_section",
    title: "Building Partnerships Around Opportunity.",
    subtitle:
      "We welcome conversations with investors and strategic capital partners interested in exploring carefully evaluated real estate development opportunities across Hyderabad and its growth corridors.",
    content: {
      points: [
        {
          title: "Opportunity Assessment",
          description:
            "Structured evaluation of land fundamentals, corridor growth, and project viability.",
        },
        {
          title: "Transparent Discussions",
          description:
            "Open sharing of project structure, roles, and execution frameworks.",
        },
        {
          title: "Long-Term Partnerships",
          description:
            "Aligned capital relationships built on clarity rather than short-term speculation.",
        },
      ],
      disclaimer:
        "All discussions are exploratory and subject to formal documentation. One Nine Rezo does not make claims of guaranteed returns or assured appreciation.",
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Discuss Investment Opportunities",
    cta_primary_href: "/investors",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 7,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-landowners",
    section_key: "landowners",
    section_type: "landowners_section",
    title: "Have Land With Development Potential?",
    subtitle:
      "We are open to engaging with landowners and strategic partners to explore residential development opportunities through structured and transparent discussions.",
    content: {
      disclaimer:
        "Submitting an enquiry does not constitute a binding agreement, offer, or development commitment.",
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Discuss a Development Partnership",
    cta_primary_href: "/landowners",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 8,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-why",
    section_key: "why_onr",
    section_type: "credibility",
    title: "Why One Nine Rezo",
    subtitle:
      "Focused capability, disciplined land assessment, and clear governance across every engagement.",
    content: {
      pillars: [
        {
          title: "Selective Opportunity Assessment",
          description:
            "We evaluate every parcel rigorously, choosing only developments where location, design, and feasibility align.",
        },
        {
          title: "Structured Execution Capability",
          description:
            "End-to-end coordination across planning, design, statutory diligence, and delivery milestones.",
        },
        {
          title: "Clear Role Disclosure",
          description:
            "Straightforward disclosure of our role — whether developer, partner, or authorised marketing representative.",
        },
        {
          title: "Long-Term Perspective",
          description:
            "Designing spaces and communities intended to age gracefully and retain enduring value.",
        },
      ],
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "",
    cta_primary_href: "",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 9,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-founder",
    section_key: "founder",
    section_type: "founder_message",
    title: "A Vision for What Comes Next.",
    subtitle:
      "Real estate should inspire confidence long before construction begins — through honesty, thoughtful land stewardship, and spaces built for real human life.",
    content: {
      founder_name: "Kranthi Kurapati",
      founder_role: "Founder & Director, One Nine Rezo Private Limited",
      bio: "Founder & Director of One Nine Rezo Private Limited, leading land acquisition, architectural direction, and community delivery across Hyderabad.",
      message:
        "At One Nine Rezo, we build developments that stay relevant for decades — rooted in clean title, honest architecture, and thoughtful human spaces.",
    },
    media_url: "/projects/nandana/footage/veranda-morning.jpg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Read About One Nine Rezo",
    cta_primary_href: "/about",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 10,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-final-cta",
    section_key: "final_cta",
    section_type: "final_cta",
    title: "Let's Build Something Meaningful.",
    subtitle:
      "Whether you are exploring a residential opportunity, considering a development partnership or looking to invest in future possibilities, we welcome the conversation.",
    content: {},
    media_url: "/projects/mycasa/clubhouse.jpg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0.25,
    cta_primary_label: "Discuss a Project",
    cta_primary_href: "/landowners",
    cta_secondary_label: "Contact One Nine Rezo",
    cta_secondary_href: "/contact",
    sort_order: 11,
    is_visible: true,
    is_published: true,
  },
];

export const DEFAULT_PAGES: PageData[] = [
  {
    id: "page-about",
    slug: "about",
    title: "About One Nine Rezo",
    page_type: "corporate",
    hero_config: {
      eyebrow: "About Us",
      headline: "Building Confidence. Delivering Homes.",
      description:
        "One Nine Rezo Private Limited is an emerging Hyderabad-based real estate developer and promoter focused on boutique urban residences, greener weekend-home communities, and transparent partnerships.",
    },
    sections: [
      {
        id: "about-1",
        type: "text_image",
        title: "Who We Are",
        body: "One Nine Rezo Private Limited was founded with a clear purpose: to approach real estate development with architectural thoughtfulness, transparent communication, and respect for the land. Rather than operating as a volume-driven brokerage, we focus on curated residential environments, regenerative farmland concepts, and structured joint-development partnerships.",
        image: "/projects/mycasa/gardens.jpg",
      },
      {
        id: "about-2",
        type: "founder_message",
        title: "Leadership",
        subtitle: "Kurapati Kranti Kumar Raju — Founder & Managing Director",
        body: "Kurapati Kranti Kumar Raju leads One Nine Rezo Private Limited with a focus on architectural clarity, transparent governance, and sustainable land stewardship across Hyderabad.",
        image: "/projects/nandana/footage/veranda-morning.jpg",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-vision",
    slug: "vision",
    title: "Our Vision",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Our Vision",
      headline: "Building Beyond Today.",
      description:
        "Thoughtful architecture, responsible land use, and a deeper connection with the natural environment.",
    },
    sections: [
      {
        id: "vision-1",
        type: "text_image",
        title: "Nature-Connected Living",
        body: "We believe contemporary residential spaces should not isolate people from nature. Our vision centres on tree-lined streets, breathable layouts, natural light, and serene outdoor living spaces across Hyderabad and its emerging green corridors.",
        image: "/projects/nandana/footage/morning-mist-spine.jpg",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-approach",
    slug: "approach",
    title: "Our Approach",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Our Approach",
      headline: "Clarity in Every Step.",
      description:
        "From identifying land potential to delivering spaces people trust, our process is built on diligence.",
    },
    sections: [
      {
        id: "approach-1",
        type: "features",
        title: "Four-Stage Development Framework",
        items: [
          "01. Identify — Understand the land, opportunity and development potential.",
          "02. Evaluate — Examine project fundamentals, feasibility and relevant requirements.",
          "03. Plan — Establish a clear development approach and execution framework.",
          "04. Deliver — Work towards responsible execution and customer confidence.",
        ],
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-weekend-homes",
    slug: "weekend-homes",
    title: "Weekend Homes",
    page_type: "concept",
    hero_config: {
      eyebrow: "Upcoming Concept",
      headline: "A Different Way to Experience Home.",
      description:
        "An evolving vision of weekend living, where open landscapes, thoughtful spaces and a closer connection with nature create room to slow down and reconnect.",
      image: "/projects/nandana/footage/private-plunge-pool.jpg",
    },
    sections: [
      {
        id: "wh-1",
        type: "text_image",
        title: "Greener Living, Unhurried Weekends",
        body: "This upcoming concept reflects our interest in regenerative landscapes, contemporary countryside architecture, and quiet outdoor spaces. Specific project names, locations, land extents, pricing, and launch schedules are not yet announced and remain subject to formal planning.",
        image: "/projects/nandana/footage/private-plunge-pool.jpg",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-investors",
    slug: "investors",
    title: "Investors & Capital Partners",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Capital Partnerships",
      headline: "Building Partnerships Around Opportunity.",
      description:
        "Structured real estate development conversations across Hyderabad and its growth corridors.",
    },
    sections: [],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-landowners",
    slug: "landowners",
    title: "Landowners & Development Partnerships",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Land & Joint Development",
      headline: "Have Land With Development Potential?",
      description:
        "Explore residential development opportunities through structured and transparent discussions.",
    },
    sections: [],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-contact",
    slug: "contact",
    title: "Contact One Nine Rezo",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Get In Touch",
      headline: "Start a Conversation.",
      description:
        "Reach out to our team for residential enquiries, partnerships, or general information.",
    },
    sections: [],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-privacy",
    slug: "privacy-policy",
    title: "Privacy Policy",
    page_type: "legal",
    hero_config: {
      eyebrow: "Legal",
      headline: "Privacy Policy",
      description:
        "How One Nine Rezo Private Limited collects, uses, and safeguards your information.",
    },
    sections: [
      {
        id: "pp-1",
        type: "custom_content",
        title: "Information Collection & Use",
        body: "Information submitted through enquiry forms on oneninerezo.com and its associated microsites is used solely to respond to your request and is never sold or shared with unauthorised third-party brokers.",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-terms",
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    page_type: "legal",
    hero_config: {
      eyebrow: "Legal",
      headline: "Terms and Conditions",
      description:
        "Terms governing the use of oneninerezo.com and associated project microsites.",
    },
    sections: [
      {
        id: "tc-1",
        type: "custom_content",
        title: "Website Terms",
        body: "By accessing oneninerezo.com or any project microsite operated by One Nine Rezo Private Limited, you agree to use published materials for informational purposes only and subject to applicable project disclosures.",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-disclaimer",
    slug: "disclaimer",
    title: "Disclaimer",
    page_type: "legal",
    hero_config: {
      eyebrow: "Legal",
      headline: "Disclaimer",
      description:
        "Important disclosures regarding project information, visuals, and third-party developments.",
    },
    sections: [
      {
        id: "disc-1",
        type: "custom_content",
        title: "General & Project Disclaimer",
        body: "All architectural illustrations, concept visuals, and project descriptions on this website are for informational purposes only and do not constitute an offer, contract, or guarantee. Partner developments presented by One Nine Rezo are developed by their respective independent promoters, whose details are explicitly disclosed on each project page.",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "11111111-1111-4111-8111-111111111100",
    slug: "nandana",
    name: "NANDANA",
    category: "Weekend Homes",
    status_label: "Open for Previews",
    relationship_type: "onr_developed",
    relationship_disclosure:
      "Flagship Community · Executed & Presented by One Nine Rezo Private Limited.",
    developer_name: "One Nine Rezo Private Limited",
    location: "Eadulapally, 7 km from Shadnagar (ORR South)",
    short_description:
      "60-acre compound-walled weekend cottage estate with 80% living soil & orchard and 20% private biophilic cottage living — 30–40 min signal-free from Wipro Circle.",
    full_description:
      "NANDANA is a 60-acre gated weekend cottage community of 221 plots at Eadulapally (7 km from Shadnagar). Designed around an 80/20 Earth-to-Cottage ratio, every 400, 666.66, or 1,000 sq. yd. plot combines private orchard land, a biophilic plunge pool, and a live Garden Kitchen.",
    hero_config: {
      headline: "When was the last time your family walked barefoot on real earth?",
      subheadline:
        "Meet NANDANA — a 60-acre compound-walled estate of private weekend cottages where 80% stays living soil, air, and orchard, and 20% is your home.",
      image: "/projects/nandana/footage/hero-morning-sky.jpg",
    },
    sections: [
      {
        id: "n1",
        type: "hero",
        title: "An Extended Home for a Weekend",
        subtitle: "60-acre compound-walled estate at Eadulapally, 7 km from Shadnagar.",
        image: "/projects/nandana/footage/hero-morning-sky.jpg",
      },
      {
        id: "n2",
        type: "features",
        title: "Estate Highlights",
        items: [
          "80% Earth · 20% Private Cottage Footprint",
          "Live Garden Kitchen & Organic Produce Beds",
          "Private Biophilic Plunge Pool Option",
          "30–40 min Signal-Free Drive from Wipro Circle via ORR Exit 1",
        ],
      },
    ],
    highlights: [
      "60-acre compound-walled estate with 221 cottage plots",
      "400, 666.66 & 1,000 sq. yd. plot configurations",
      "80% living soil & fruit orchard, 20% private cottage",
      "30 min to Shamshabad Airport (RGIA) · 10 min to ORR Exit 1",
    ],
    amenities: [
      "Garden Kitchen & Farm-to-Table Pavilion",
      "Private Biophilic Plunge Pools",
      "Pickleball & Outdoor Sports Courts",
      "24/7 Compound-Walled Security",
    ],
    specifications: [
      { label: "Total Estate Area", value: "60 Acres · 221 Plots" },
      { label: "Plot Sizes", value: "400 / 666.66 / 1,000 sq. yd." },
      { label: "Location", value: "Eadulapally, Shadnagar Corridor" },
      { label: "Role", value: "ONR Developed" },
    ],
    location_advantages: [
      "30–40 min signal-free from Wipro Circle / Financial District",
      "30 min from Rajiv Gandhi International Airport (RGIA)",
      "10 min from ORR Exit 1 · 7 km from Shadnagar Town",
      "Near Kanha Shanti Vanam, AdaniConneX & Symbiosis University",
    ],
    floor_plans: [],
    brochures: [],
    gallery: [
      { url: "/projects/nandana/footage/hero-morning-sky.jpg", alt: "NANDANA 60-acre estate morning view" },
      { url: "/projects/nandana/footage/garden-kitchen-pavilion.jpg", alt: "NANDANA Garden Kitchen Pavilion" },
      { url: "/projects/nandana/footage/private-plunge-pool.jpg", alt: "NANDANA 80/20 Private Plunge Pool" },
      { url: "/projects/nandana/footage/clubhouse-aerial.jpg", alt: "NANDANA Clubhouse Aerial View" },
      { url: "/projects/nandana/footage/entry-gateway.jpg", alt: "NANDANA Estate Entry Gateway" },
      { url: "/projects/nandana/footage/veranda-morning.jpg", alt: "NANDANA Morning Veranda" },
    ],
    videos: [],
    is_featured: true,
    is_published: true,
    is_microsite_enabled: true,
    microsite_branding: {
      logo_url: "",
      primary_color: "#1B3B2B",
      accent_color: "#A67C00",
      background_color: "#F7F5EF",
      text_color: "#1E2622",
      show_onr_attribution: true,
      attribution_text: "Developed by One Nine Rezo Private Limited",
    },
  },
  {
    id: "11111111-1111-4111-8111-111111111101",
    slug: "vajra-residences-and-villas",
    name: "Vajra Residences & Villas",
    category: "Residential Developments",
    status_label: "Active Inventory",
    relationship_type: "third_party_marketed",
    relationship_disclosure:
      "Signature Presentation · Presented by One Nine Rezo Private Limited.",
    developer_name: "Vajra Group",
    location: "Mallampet ORR Exit, Hyderabad",
    short_description:
      "60–70 residential apartments near Mallampet ORR Exit alongside Vajra Villas — well-connected urban homes with direct Outer Ring Road access.",
    full_description:
      "Vajra Residences & Villas brings together 60–70 thoughtfully planned residential apartments alongside Vajra Villas near the Mallampet ORR Exit, offering rapid connectivity to Miyapur, Bachupally, and the Financial District.",
    hero_config: {
      headline: "Vajra Residences & Villas",
      subheadline:
        "Signature Presentation · Presented by One Nine Rezo · Mallampet ORR Exit",
      image: "/projects/mycasa/gardens.jpg",
    },
    sections: [
      {
        id: "vr-stats",
        type: "statistics",
        title: "At a Glance",
        stats: [
          { label: "Inventory", value: "60–70 Apartments" },
          { label: "Enclave", value: "Vajra Villas" },
          { label: "Corridor", value: "Mallampet ORR" },
          { label: "Role", value: "Presented by ONR" },
        ],
      },
      {
        id: "vr-enq",
        type: "enquiry_form",
        title: "Request Availability & Floor Plans",
        subtitle: "Connect with One Nine Rezo at info@oneninerezo.com or +91 95819 19198 for unit availability and site visits.",
        enquiryCategory: "project",
      },
    ],
    highlights: [
      "60–70 residential apartments alongside Vajra Villas",
      "Direct access to Mallampet ORR Exit & Miyapur corridor",
      "Presented by One Nine Rezo Private Limited",
    ],
    amenities: [
      "Landscaped Open Spaces",
      "Dedicated Covered Parking",
      "24/7 Gated Security",
      "Power Backup & Rainwater Harvesting",
    ],
    specifications: [
      { label: "Presentation", value: "Presented by One Nine Rezo" },
      { label: "Location", value: "Mallampet ORR Exit, Hyderabad" },
      { label: "Status", value: "Active Inventory" },
    ],
    location_advantages: [
      "Direct connectivity to Mallampet ORR Exit",
      "Quick commute to Bachupally, Miyapur & HITEC City",
    ],
    floor_plans: [],
    brochures: [],
    gallery: [
      { url: "/projects/mycasa/gardens.jpg", alt: "Vajra Residences & Villas landscaped surroundings" },
    ],
    videos: [],
    is_featured: true,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#24547A",
      accent_color: "#78B5E8",
      background_color: "#FFFFFF",
      text_color: "#263746",
      show_onr_attribution: true,
      attribution_text: "Presented by One Nine Rezo Private Limited",
    },
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    slug: "vasavi-enclave",
    name: "Vasavi Enclave",
    category: "Residential Developments",
    status_label: "Active Inventory",
    relationship_type: "third_party_marketed",
    relationship_disclosure:
      "Signature Presentation · Presented by One Nine Rezo Private Limited.",
    developer_name: "Vasavi Developers",
    location: "Pragathi Nagar, Kukatpally, Hyderabad",
    short_description:
      "10 exclusive 1,250 sq. ft 2 BHK residences in Pragathi Nagar, Kukatpally — starting ₹80 Lakhs onwards.",
    full_description:
      "Vasavi Enclave offers a boutique collection of 10 exclusive 1,250 sq. ft 2 BHK residences in established Pragathi Nagar, Kukatpally, designed for practical family living close to schools, metro access, and retail.",
    hero_config: {
      headline: "Vasavi Enclave",
      subheadline: "10 Exclusive 2 BHK Residences · Pragathi Nagar, Kukatpally · ₹80 Lakhs Onwards",
      image: "/projects/mycasa/street.jpg",
    },
    sections: [
      {
        id: "ve-stats",
        type: "statistics",
        title: "At a Glance",
        stats: [
          { label: "Residences", value: "10 Exclusive Units" },
          { label: "Configuration", value: "1,250 sq. ft · 2 BHK" },
          { label: "Location", value: "Pragathi Nagar" },
          { label: "Guide Price", value: "₹80 Lakhs Onwards" },
        ],
      },
      {
        id: "ve-enq",
        type: "enquiry_form",
        title: "Schedule a Residence Visit",
        subtitle: "Write to info@oneninerezo.com or call +91 95819 19198 to arrange a private walkthrough.",
        enquiryCategory: "project",
      },
    ],
    highlights: [
      "10 exclusive low-density 2 BHK residences (1,250 sq. ft)",
      "Established neighbourhood in Pragathi Nagar, Kukatpally",
      "₹80 Lakhs onwards · Presented by One Nine Rezo",
    ],
    amenities: [
      "Elevator Access",
      "Stilt Covered Parking",
      "24/7 Power Backup",
      "CCTV & Security Provision",
    ],
    specifications: [
      { label: "Unit Size", value: "1,250 sq. ft (2 BHK)" },
      { label: "Guide Price", value: "₹80 Lakhs onwards" },
      { label: "Presentation", value: "Presented by One Nine Rezo" },
    ],
    location_advantages: [
      "Pragathi Nagar, Kukatpally — established schools, hospitals, and JNTU Metro access",
    ],
    floor_plans: [],
    brochures: [],
    gallery: [
      { url: "/projects/mycasa/street.jpg", alt: "Vasavi Enclave residential streetscape" },
    ],
    videos: [],
    is_featured: true,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#24547A",
      accent_color: "#78B5E8",
      background_color: "#FFFFFF",
      text_color: "#263746",
      show_onr_attribution: true,
      attribution_text: "Presented by One Nine Rezo Private Limited",
    },
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    slug: "bollinenis-mycasa",
    name: "Bollineni's MyCasa",
    category: "Residential Developments",
    status_label: "Available",
    relationship_type: "third_party_marketed",
    relationship_disclosure:
      "Signature Presentation · Presented by One Nine Rezo. Promoter: Shangrila Infracon India Pvt. Ltd. TG-RERA: P01100009381. One Nine Rezo is not the promoter, developer or builder of this project.",
    developer_name: "Shangrila Infracon India Pvt. Ltd.",
    developer_details: {
      promoter: "Shangrila Infracon India Pvt. Ltd.",
      rera_number: "P01100009381",
      completion: "Jan 8, 2028",
      price_line: "Villas from ₹2.30 Cr",
    },
    location: "Isnapur, NH-65 · 8–10 mins from ORR Exit 3",
    short_description:
      "391 Phase-1 G+2 triplex villas on 37.9 acres, with a 50,000 sft clubhouse. From ₹2.30 Cr.",
    full_description:
      "A gated villa community of 391 Phase-1 G+2 triplex villas (2,925–3,420 sft on 167–200 sq. yd plots) across 37.9 acres at Isnapur on NH-65, built with precast / Mivan technology and a 50,000 sft clubhouse.",
    hero_config: {
      headline: "Bollineni's MyCasa",
      subheadline: "Signature Presentation · Presented by One Nine Rezo · TG-RERA P01100009381",
      image: "/projects/mycasa/street.jpg",
    },
    sections: [
      {
        id: "m-stats",
        type: "statistics",
        title: "At a Glance",
        stats: [
          { label: "Land", value: "37.9 Acres" },
          { label: "Phase-1 Villas", value: "391" },
          { label: "Clubhouse", value: "50,000 sft" },
          { label: "From", value: "₹2.30 Cr" },
        ],
      },
      {
        id: "m-enq",
        type: "enquiry_form",
        title: "Request a Private Viewing",
        subtitle: "Presented by One Nine Rezo. Write to info@oneninerezo.com or submit below to arrange a visit.",
        enquiryCategory: "project",
      },
    ],
    highlights: [
      "37.9 acres · 391 G+2 triplex villas (Phase 1)",
      "2,925–3,420 sft on 167–200 sq. yd plots",
      "50,000 sft clubhouse · Precast / Mivan construction",
      "₹2.30 Cr onwards · TG-RERA P01100009381",
    ],
    amenities: [
      "50,000 sft clubhouse with infinity pool",
      "4-acre outdoor ecosystem & cycling track",
      "Indoor gym, yoga deck, spa & coworking space",
      "5 kW solar panels for each villa",
    ],
    specifications: [
      { label: "Promoter", value: "Shangrila Infracon India Pvt. Ltd." },
      { label: "TG-RERA", value: "P01100009381" },
      { label: "Built-up Area", value: "2,925–3,420 sft" },
      { label: "Plot Sizes", value: "167–200 sq. yd" },
    ],
    location_advantages: ["Isnapur, NH-65 · 8–10 mins from ORR Exit 3"],
    floor_plans: [
      { title: "2,925 sft Villa Floor Plan", url: "/projects/mycasa/plan-2925.jpg" },
      { title: "3,420 sft Villa Floor Plan", url: "/projects/mycasa/plan-3420.jpg" },
    ],
    brochures: [],
    gallery: [
      { url: "/projects/mycasa/street.jpg", alt: "Bollineni's MyCasa villa streetscape" },
      { url: "/projects/mycasa/clubhouse.jpg", alt: "50,000 sft clubhouse" },
      { url: "/projects/mycasa/gardens.jpg", alt: "Landscaped central gardens" },
      { url: "/projects/mycasa/yoga-deck.jpg", alt: "Outdoor yoga & wellness deck" },
    ],
    videos: [],
    is_featured: true,
    is_published: true,
    is_microsite_enabled: true,
    microsite_branding: {
      logo_url: "",
      primary_color: "#2D5A4C",
      accent_color: "#8AA67A",
      background_color: "#FAFBF9",
      text_color: "#1F2D27",
      show_onr_attribution: true,
      attribution_text: "Presented by One Nine Rezo Private Limited",
    },
  },
];

export const DEFAULT_DOMAINS: DomainMapping[] = [
  {
    id: "dom-1",
    domain: "mycasa.oneninerezo.com",
    domain_type: "subdomain",
    project_id: "11111111-1111-4111-8111-111111111103",
    verification_status: "verified",
    verification_token: "token-bollinenis-mycasa",
    ssl_status: "active",
    is_primary: true,
  },
];
