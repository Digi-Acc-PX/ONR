import type {
  AssetCategory,
  AssetProps,
  AssetVariation,
  DesignAssetDefinition,
  EditablePropertyGroup,
} from "./asset-types";

const NOW = "2026-12-15T00:00:00Z";

function makeAsset(
  id: string,
  name: string,
  category: AssetCategory,
  subcategory: string,
  assetType: string,
  description: string,
  tags: string[],
  defaultProps: AssetProps,
  options?: {
    variations?: AssetVariation[];
    editableGroups?: EditablePropertyGroup[];
    popular?: boolean;
    recommended?: boolean;
  }
): DesignAssetDefinition {
  const defaultGroupsByCategory: Record<AssetCategory, EditablePropertyGroup[]> = {
    text: ["text", "typography", "colors", "spacing", "dimensions", "advanced"],
    shapes: ["colors", "appearance", "dimensions", "advanced"],
    buttons: ["text", "typography", "colors", "appearance", "spacing", "link", "advanced"],
    sections: ["text", "typography", "colors", "appearance", "image", "spacing", "advanced"],
    cards: ["text", "typography", "colors", "appearance", "image", "spacing", "link", "advanced"],
    icons: ["colors", "dimensions", "appearance", "link", "advanced"],
    illustrations: ["colors", "dimensions", "appearance", "advanced"],
    images: ["image", "appearance", "dimensions", "advanced"],
    ecommerce: ["text", "ecommerce", "typography", "colors", "appearance", "image", "link", "advanced"],
    forms: ["text", "typography", "colors", "appearance", "spacing", "advanced"],
    backgrounds: ["colors", "appearance", "dimensions", "advanced"],
    data: ["text", "typography", "colors", "appearance", "dimensions", "advanced"],
  };

  return {
    id,
    name,
    category,
    subcategory,
    assetType,
    description,
    tags,
    popular: options?.popular,
    recommended: options?.recommended,
    variations: options?.variations || ["minimal", "modern", "rounded"],
    editableGroups: options?.editableGroups || defaultGroupsByCategory[category],
    defaultProps: {
      opacity: 100,
      rotation: 0,
      zIndex: 1,
      showDesktop: true,
      showTablet: true,
      showMobile: true,
      ...defaultProps,
    },
    createdAt: NOW,
    updatedAt: NOW,
  };
}

// A. Typography & Text Assets (15)
const TEXT_ASSETS: DesignAssetDefinition[] = [
  makeAsset("txt-heading-preset", "Heading Preset", "text", "Headings", "text_heading", "Clean editorial display heading.", ["heading", "title", "h1", "typography"], { text: "Architectural Living", fontFamily: "Playfair Display", fontSize: 36, fontWeight: "700", textColor: "#1E293B", textAlign: "left" }, { popular: true, recommended: true }),
  makeAsset("txt-hero-title", "Hero Title Style", "text", "Headings", "text_hero", "Large impact hero headline for landing pages.", ["hero", "headline", "display"], { text: "Design Without Limits", fontFamily: "Plus Jakarta Sans", fontSize: 44, fontWeight: "700", textColor: "#0F172A", textAlign: "center" }, { popular: true }),
  makeAsset("txt-subtitle", "Subtitle Style", "text", "Subtitles", "text_subtitle", "Balanced supporting subheadline.", ["subtitle", "subheading", "intro"], { text: "Crafted for modern brands, studios, and growing teams.", fontFamily: "Inter", fontSize: 18, fontWeight: "500", textColor: "#475569", textAlign: "left" }),
  makeAsset("txt-paragraph", "Paragraph Block", "text", "Body", "text_paragraph", "Readable body copy block with comfortable line height.", ["paragraph", "body", "copy"], { text: "Every space is thoughtfully composed with natural light, enduring materials, and effortless functionality.", fontFamily: "Inter", fontSize: 15, fontWeight: "400", lineHeight: 1.7, textColor: "#475569" }),
  makeAsset("txt-highlighted", "Highlighted Text", "text", "Accents", "text_highlight", "Text with warm marker highlight.", ["highlight", "accent", "marker"], { text: "80% Open Living Earth", fontFamily: "Plus Jakarta Sans", fontSize: 22, fontWeight: "700", textColor: "#1B3B2B", bgColor: "#FEF08A", padding: 8, borderRadius: 6 }),
  makeAsset("txt-gradient", "Gradient Text", "text", "Accents", "text_gradient", "Vibrant multi-color gradient display text.", ["gradient", "modern", "colorful"], { text: "Next-Generation Studio", fontFamily: "Space Grotesk", fontSize: 32, fontWeight: "700", gradient: "linear-gradient(90deg, #2563EB, #9333EA)" }, { popular: true }),
  makeAsset("txt-outlined", "Outlined Text", "text", "Accents", "text_outline", "Hollow stroke display typography.", ["outlined", "stroke", "editorial"], { text: "SIGNATURE 2026", fontFamily: "Oswald", fontSize: 34, fontWeight: "700", textColor: "#0F172A" }),
  makeAsset("txt-animated", "Animated Text", "text", "Motion", "text_animated", "Smooth fade-up kinetic headline.", ["animated", "motion", "kinetic"], { text: "Launching This Season", fontFamily: "Outfit", fontSize: 28, fontWeight: "700", textColor: "#24547A", animation: "fade" }),
  makeAsset("txt-bg-pill", "Text with Background", "text", "Badges", "text_bg", "Text framed in a contrasting pill container.", ["background", "badge", "pill"], { text: "NEW COLLECTION 2026", fontFamily: "Inter", fontSize: 13, fontWeight: "700", textColor: "#FFFFFF", bgColor: "#24547A", padding: 10, borderRadius: 999 }),
  makeAsset("txt-quote", "Quote Block", "text", "Editorial", "text_quote", "Editorial pull quote with accent left border.", ["quote", "blockquote", "editorial"], { text: "Simplicity is about subtracting the obvious and adding the meaningful.", subtitle: "— Design Principle", fontFamily: "Lora", fontSize: 20, fontWeight: "500", textColor: "#1E293B", borderColor: "#24547A", padding: 16 }),
  makeAsset("txt-testimonial", "Testimonial Text", "text", "Social Proof", "text_testimonial", "Customer endorsement copy with attribution.", ["testimonial", "review", "customer"], { text: "\"We launched our entire flagship site in a single afternoon without touching code.\"", subtitle: "Ananya R., Founder", fontFamily: "Inter", fontSize: 16, fontWeight: "500", textColor: "#334155" }),
  makeAsset("txt-counter", "Number Counter", "text", "Metrics", "text_counter", "Bold numeric stat display.", ["number", "counter", "kpi", "stat"], { text: "221+", subtitle: "Private Cottage Plots", fontFamily: "Space Grotesk", fontSize: 40, fontWeight: "700", textColor: "#1B3B2B" }, { popular: true }),
  makeAsset("txt-pricing", "Pricing Text", "text", "Commerce", "text_pricing", "Clear price & billing cadence typography.", ["pricing", "price", "currency"], { text: "₹12,499", subtitle: "per sq. yd. · All-inclusive", fontFamily: "Plus Jakarta Sans", fontSize: 34, fontWeight: "700", textColor: "#0F172A" }),
  makeAsset("txt-label", "Label Text", "text", "UI", "text_label", "Uppercase tracking eyebrow label.", ["label", "eyebrow", "kicker"], { text: "FEATURED RESIDENCES", fontFamily: "Inter", fontSize: 11, fontWeight: "700", letterSpacing: 2, textColor: "#24547A" }),
  makeAsset("txt-callout", "Callout Text", "text", "UI", "text_callout", "Highlighted info callout banner.", ["callout", "notice", "tip"], { text: "Limited Weekend Previews open every Saturday & Sunday.", fontFamily: "Inter", fontSize: 14, fontWeight: "500", textColor: "#1E3A8A", bgColor: "#EFF6FF", borderColor: "#BFDBFE", borderWidth: 1, borderRadius: 10, padding: 14 }),
  makeAsset("txt-scroll-reveal", "Scroll Editorial Reveal", "text", "Motion", "text_animated", "Word-by-word scroll-driven opacity reveal for brand manifestos.", ["scroll", "reveal", "editorial", "animated", "7thcreation"], { text: "Thoughtfully envisioned developments designed around the way people want to live.", fontFamily: "Playfair Display", fontSize: 24, fontWeight: "500", textColor: "#1E293B", animation: "fade" }, { popular: true, recommended: true }),
];

// B. Shapes & Geometric Elements (15)
const SHAPE_DEFS: Array<[string, string, string, string, string]> = [
  ["shp-rect", "Rectangle", "rect", "#24547A", "Solid rectangular block for framing and dividers."],
  ["shp-round-rect", "Rounded Rectangle", "rounded_rect", "#3B82F6", "Soft-cornered container shape."],
  ["shp-circle", "Circle", "circle", "#10B981", "Perfect geometric circle badge or backdrop."],
  ["shp-ellipse", "Ellipse", "ellipse", "#6366F1", "Horizontal oval accent shape."],
  ["shp-triangle", "Triangle", "triangle", "#F59E0B", "Directional geometric triangle."],
  ["shp-polygon", "Polygon", "polygon", "#8B5CF6", "Multi-sided geometric badge."],
  ["shp-star", "Star", "star", "#EAB308", "Five-point rating or highlight star."],
  ["shp-hexagon", "Hexagon", "hexagon", "#0D9488", "Six-sided honeycomb emblem."],
  ["shp-diamond", "Diamond", "diamond", "#EC4899", "Rotated square luxury accent."],
  ["shp-line", "Line", "line", "#94A3B8", "Clean horizontal rule divider."],
  ["shp-arrow", "Arrow", "arrow", "#1E293B", "Directional pointer vector."],
  ["shp-curved-line", "Curved Line", "curved_line", "#6366F1", "Flowing organic connector wave."],
  ["shp-blob", "Blob Shape", "blob", "#A7F3D0", "Soft organic background blob."],
  ["shp-organic", "Abstract Organic Shape", "organic", "#DDD6FE", "Layered modern fluid silhouette."],
  ["shp-custom-svg", "Custom SVG Shape", "custom_svg", "#1B3B2B", "Editable geometric arch emblem."],
];
const SHAPE_ASSETS: DesignAssetDefinition[] = SHAPE_DEFS.map(([id, name, shapeKind, bgColor, description], i) =>
  makeAsset(id, name, "shapes", "Geometry", "shape_svg", description, ["shape", "geometry", shapeKind, "svg"], {
    shapeKind,
    bgColor,
    borderColor: "#0F172A",
    borderWidth: 0,
    borderRadius: shapeKind === "rounded_rect" ? 16 : 0,
    width: "120px",
    height: "90px",
  }, { popular: i < 4 })
);

// C. Buttons & Interactive Elements (15)
const BUTTON_DEFS: Array<[string, string, AssetVariation, string, string, string]> = [
  ["btn-primary", "Primary Button", "modern", "Get Started", "#24547A", "#FFFFFF"],
  ["btn-secondary", "Secondary Button", "minimal", "Learn More", "#E2E8F0", "#0F172A"],
  ["btn-outline", "Outline Button", "outline", "View Details", "transparent", "#24547A"],
  ["btn-gradient", "Gradient Button", "gradient", "Upgrade Now", "#4F46E5", "#FFFFFF"],
  ["btn-icon", "Icon Button", "modern", "Book Visit", "#1B3B2B", "#FFFFFF"],
  ["btn-fab", "Floating Action Button", "rounded", "+", "#2563EB", "#FFFFFF"],
  ["btn-animated", "Animated Button", "modern", "Explore Studio", "#0F172A", "#FFFFFF"],
  ["btn-social", "Social Login Button", "outline", "Continue with Google", "#FFFFFF", "#0F172A"],
  ["btn-download", "Download Button", "modern", "Download Brochure", "#059669", "#FFFFFF"],
  ["btn-add-cart", "Add to Cart Button", "modern", "Add to Cart", "#111827", "#FFFFFF"],
  ["btn-buy-now", "Buy Now Button", "gradient", "Buy Now", "#F97316", "#FFFFFF"],
  ["btn-newsletter", "Newsletter CTA", "rounded", "Subscribe Free", "#7C3AED", "#FFFFFF"],
  ["btn-glass", "Glassmorphism Button", "glass", "Preview Live", "rgba(255,255,255,0.25)", "#0F172A"],
  ["btn-pill", "Pill Button", "rounded", "Schedule Tour", "#1B3B2B", "#FFFFFF"],
  ["btn-arrow", "Button with Arrow", "modern", "Continue", "#24547A", "#FFFFFF"],
  ["btn-magnetic-pill", "Magnetic Arrow Pill CTA", "rounded", "Explore Developments", "#18181B", "#FFFFFF"],
];
const BUTTON_ASSETS: DesignAssetDefinition[] = BUTTON_DEFS.map(([id, name, variation, buttonText, bgColor, textColor], i) =>
  makeAsset(
    id,
    name,
    "buttons",
    "Interactive",
    "button",
    `Customizable ${name.toLowerCase()} with editable label, colors, radius, and link.`,
    ["button", "cta", "interactive", name.toLowerCase()],
    {
      buttonText,
      variation,
      bgColor,
      textColor,
      borderColor: variation === "outline" ? "#24547A" : "transparent",
      borderWidth: variation === "outline" ? 2 : 0,
      borderRadius: variation === "rounded" ? 999 : 8,
      padding: 12,
      fontSize: 14,
      fontWeight: "600",
      linkUrl: "/contact",
      gradient: variation === "gradient" ? "linear-gradient(135deg, #4F46E5, #06B6D4)" : undefined,
    },
    {
      variations: ["minimal", "modern", "rounded", "glass", "gradient", "bold", "outline"],
      popular: i < 5,
      recommended: i === 0 || i === 14,
    }
  )
);

// D. Website Sections & Layouts (20)
const SECTION_DEFS: Array<[string, string, string, string, string]> = [
  ["sec-hero", "Hero Section", "When was the last time you felt truly at home?", "Full-width flagship banner with headline, subtitle, and primary action.", "/projects/nandana/footage/hero-morning-sky.jpg"],
  ["sec-split-hero", "Split Hero Section", "Modern Living, Thoughtfully Designed", "Two-column hero pairing editorial copy with architectural photography.", "/projects/nandana/footage/private-plunge-pool.jpg"],
  ["sec-image-hero", "Image Hero Section", "Spaces Built for Generations", "Immersive full-bleed photographic hero with subtle overlay.", "/projects/nandana/footage/garden-kitchen-pavilion.jpg"],
  ["sec-video-hero", "Video Hero Section", "Experience the Estate in Motion", "Cinematic video showcase header with play overlay.", "/projects/nandana/footage/hero-morning-sky.jpg"],
  ["sec-navbar", "Navigation Bar", "ONE NINE REZO", "Clean responsive top navigation header with CTA button.", ""],
  ["sec-mega-menu", "Mega Menu", "Explore Developments & Services", "Multi-column structured navigation dropdown bar.", ""],
  ["sec-footer", "Footer Section", "One Nine Rezo Private Limited", "Multi-column corporate footer with links and legal notice.", ""],
  ["sec-about", "About Section", "Building Confidence. Delivering Homes.", "Company story paired with key pillars and visual framing.", "/projects/mycasa/gardens.jpg"],
  ["sec-services", "Services Section", "What We Deliver", "Structured 3-column capability showcase.", ""],
  ["sec-features", "Features Section", "Designed Around Real Earth", "Icon-backed grid highlighting key differentiators.", ""],
  ["sec-portfolio", "Portfolio Section", "Selected Developments", "Visual project showcase grid with status badges.", "/projects/nandana/facade.jpg"],
  ["sec-team", "Team Section", "Leadership & Architects", "Team profile grid with roles and bios.", ""],
  ["sec-contact", "Contact Section", "Start a Conversation", "Clean contact details paired with an instant enquiry card.", ""],
  ["sec-faq", "FAQ Section", "Frequently Asked Questions", "Expandable Q&A accordion for clear buyer answers.", ""],
  ["sec-newsletter", "Newsletter Section", "Stay Updated on New Launches", "High-converting email capture band.", ""],
  ["sec-logos", "Logo Showcase", "Trusted Partners & Consultants", "Clean partner logo strip.", ""],
  ["sec-brand-story", "Brand Story Section", "Our Philosophy & Craft", "Narrative band with pull quote and editorial image.", "/projects/mycasa/street.jpg"],
  ["sec-stats", "Statistics Section", "By the Numbers", "4-column impact metrics row.", ""],
  ["sec-timeline", "Timeline Section", "Development Milestones", "Chronological progress roadmap.", ""],
  ["sec-cta", "Call-to-Action Section", "Book Your Private Weekend Preview", "High-contrast closing conversion banner.", ""],
  ["sec-cinematic-hero", "Cinematic Hero Showcase", "Building Confidence. Delivering Homes.", "Full-bleed architectural stage with scene switcher & frosted stats card.", "/projects/nandana/footage/hero-morning-sky.jpg"],
  ["sec-arch-marquee", "Architectural Footage Marquee", "Featured Estates Gallery", "Dual-row opposite-scrolling photography showcase.", "/projects/mycasa/street.jpg"],
];
const SECTION_ASSETS: DesignAssetDefinition[] = SECTION_DEFS.map(([id, name, text, description, imageUrl], i) =>
  makeAsset(
    id,
    name,
    "sections",
    "Layouts",
    "section_block",
    description,
    ["section", "layout", name.toLowerCase()],
    {
      text,
      subtitle: description,
      buttonText: "Explore More",
      imageUrl: imageUrl || undefined,
      bgColor: i % 2 === 0 ? "#FFFFFF" : "#F8FAFC",
      textColor: "#0F172A",
      padding: 24,
      borderRadius: 12,
      variation: i === 1 ? "split" : i === 2 ? "image-bg" : "modern",
      items: ["Thoughtful Masterplanning", "Transparent Documentation", "Sustainable Materials"],
    },
    {
      variations: ["minimal", "split", "image-bg", "product-showcase", "typography", "video-bg"],
      popular: i < 5,
      recommended: i === 0 || i === 19,
    }
  )
);

// E. Cards & Containers (15)
const CARD_DEFS: Array<[string, string, string, string, string]> = [
  ["crd-product", "Product Card", "Artisan Stoneware Lamp", "₹4,990", "/projects/nandana/footage/garden-kitchen-pavilion.jpg"],
  ["crd-service", "Service Card", "Architectural Masterplanning", "End-to-end site & landscape design.", ""],
  ["crd-profile", "Profile Card", "Vikramaditya Rao", "Principal Architect · Hyderabad", ""],
  ["crd-testimonial", "Testimonial Card", "\"Calm, sunlit, and effortless to maintain.\"", "Meera & Karthik · Plot Owners", ""],
  ["crd-pricing", "Pricing Card", "400 sq. yd. Cottage Plot", "₹49.99 Lakhs", ""],
  ["crd-blog", "Blog Card", "Why 80/20 Biophilic Living Matters", "5 min read · Architecture", "/projects/nandana/footage/hero-morning-sky.jpg"],
  ["crd-feature", "Feature Card", "Signal-Free 30 Min Drive", "Direct ORR Exit 1 connectivity.", ""],
  ["crd-glass", "Glass Card", "Glassmorphism Highlight", "Frosted translucent surface card.", ""],
  ["crd-gradient", "Gradient Card", "Gradient Spotlight Card", "Vibrant hero callout container.", ""],
  ["crd-image", "Image Card", "Orchard Pavilion", "60-acre living soil sanctuary.", "/projects/nandana/footage/private-plunge-pool.jpg"],
  ["crd-horizontal", "Horizontal Card", "Garden Kitchen Pavilion", "Organic farm-to-table dining.", "/projects/nandana/footage/garden-kitchen-pavilion.jpg"],
  ["crd-stats", "Statistics Card", "221 Plots", "Low-density gated community", ""],
  ["crd-notification", "Notification Card", "Preview Confirmed", "Saturday 10:30 AM slot reserved.", ""],
  ["crd-review", "Review Card", "4.9 / 5.0 Verified Rating", "Based on 120+ family visits", ""],
  ["crd-portfolio", "Portfolio Card", "NANDANA Weekend Estate", "Eadulapally · Shadnagar", "/projects/nandana/facade.jpg"],
];
const CARD_ASSETS: DesignAssetDefinition[] = CARD_DEFS.map(([id, name, text, subtitle, imageUrl], i) =>
  makeAsset(
    id,
    name,
    "cards",
    "Containers",
    "card",
    `Editable ${name.toLowerCase()} with customizable typography, image, colors, and shadows.`,
    ["card", "container", name.toLowerCase()],
    {
      text,
      subtitle,
      imageUrl: imageUrl || undefined,
      buttonText: "View",
      bgColor: id === "crd-gradient" ? "#4F46E5" : "#FFFFFF",
      textColor: id === "crd-gradient" ? "#FFFFFF" : "#0F172A",
      gradient: id === "crd-gradient" ? "linear-gradient(135deg, #4F46E5, #9333EA)" : undefined,
      borderColor: "#E2E8F0",
      borderWidth: 1,
      borderRadius: 12,
      shadow: "soft",
      padding: 16,
      variation: id === "crd-glass" ? "glass" : id === "crd-gradient" ? "gradient" : "modern",
    },
    {
      variations: ["minimal", "elegant", "modern", "shadow", "borderless", "glass", "gradient"],
      popular: i < 4,
    }
  )
);

// F. Icons (10) & Illustrations (5) = 15
const ICON_DEFS: Array<[string, string, string]> = [
  ["icn-business", "Business Icon", "Briefcase"],
  ["icn-ecommerce", "Ecommerce Icon", "ShoppingBag"],
  ["icn-social", "Social Media Icon", "Share2"],
  ["icn-navigation", "Navigation Icon", "Compass"],
  ["icn-tech", "Technology Icon", "Cpu"],
  ["icn-finance", "Finance Icon", "TrendingUp"],
  ["icn-education", "Education Icon", "GraduationCap"],
  ["icn-food", "Food Icon", "Utensils"],
  ["icn-travel", "Travel Icon", "Plane"],
  ["icn-health", "Healthcare Icon", "HeartPulse"],
];
const ICON_ASSETS: DesignAssetDefinition[] = ICON_DEFS.map(([id, name, iconName], i) =>
  makeAsset(id, name, "icons", "Vector Icons", "icon", `Crisp scalable ${name.toLowerCase()}.`, ["icon", "vector", iconName.toLowerCase()], {
    iconName,
    textColor: "#24547A",
    bgColor: "#EFF6FF",
    borderRadius: 12,
    padding: 14,
  }, { popular: i < 3 })
);

const ILLUSTRATION_DEFS: Array<[string, string, string]> = [
  ["ill-abstract", "Abstract Illustration", "Modern layered geometric composition."],
  ["ill-business", "Business Illustration", "Growth & collaboration editorial artwork."],
  ["ill-character", "Character Illustration", "Friendly minimalist creator portrait."],
  ["ill-decorative", "Decorative Illustration", "Botanical leaf & sun line art."],
  ["ill-handdrawn", "Hand-Drawn Illustration", "Sketch-style architectural accent."],
];
const ILLUSTRATION_ASSETS: DesignAssetDefinition[] = ILLUSTRATION_DEFS.map(([id, name, description]) =>
  makeAsset(id, name, "illustrations", "Artwork", "illustration", description, ["illustration", "artwork", name.toLowerCase()], {
    shapeKind: id,
    bgColor: "#EEF2FF",
    textColor: "#4F46E5",
    borderRadius: 14,
    padding: 16,
  })
);

// G. Image & Media Placeholders (10)
const IMAGE_DEFS: Array<[string, string, string, number]> = [
  ["img-standard", "Standard Image Placeholder", "/projects/nandana/footage/hero-morning-sky.jpg", 12],
  ["img-fullwidth", "Full-Width Image Placeholder", "/projects/nandana/footage/garden-kitchen-pavilion.jpg", 8],
  ["img-circular", "Circular Image Placeholder", "/projects/nandana/footage/private-plunge-pool.jpg", 999],
  ["img-product", "Product Image Placeholder", "/projects/nandana/facade.jpg", 12],
  ["img-team", "Team Member Placeholder", "/projects/mycasa/gardens.jpg", 999],
  ["img-video", "Video Placeholder", "/projects/nandana/footage/hero-morning-sky.jpg", 12],
  ["img-bg", "Background Image Placeholder", "/projects/mycasa/street.jpg", 8],
  ["img-gallery", "Gallery Placeholder", "/projects/nandana/footage/garden-kitchen-pavilion.jpg", 12],
  ["img-before-after", "Before & After Placeholder", "/projects/nandana/footage/private-plunge-pool.jpg", 12],
  ["img-device", "Device Mockup Placeholder", "/projects/nandana/footage/hero-morning-sky.jpg", 16],
];
const IMAGE_ASSETS: DesignAssetDefinition[] = IMAGE_DEFS.map(([id, name, imageUrl, borderRadius], i) =>
  makeAsset(id, name, "images", "Media", "image_placeholder", `Replaceable ${name.toLowerCase()}.`, ["image", "media", "photo", name.toLowerCase()], {
    imageUrl,
    text: name,
    borderRadius,
    shadow: "soft",
  }, { popular: i < 3 })
);

// H. Ecommerce Assets (15)
const ECOM_DEFS: Array<[string, string, string, string]> = [
  ["eco-showcase", "Product Showcase", "Signature Teak Lounge Chair", "₹24,500"],
  ["eco-gallery", "Product Gallery", "Multi-Angle Product Viewer", "₹18,900"],
  ["eco-zoom", "Product Image with Zoom", "High-Res Fabric Detail", "₹6,400"],
  ["eco-price", "Product Price Block", "₹12,499", "₹15,000"],
  ["eco-discount", "Discount Badge", "SAVE 25%", "Limited Launch Offer"],
  ["eco-sale", "Sale Badge", "FESTIVE SALE", "Ends Sunday"],
  ["eco-rating", "Product Rating", "4.9 ★ (128 Reviews)", "Verified Buyers"],
  ["eco-reviews", "Star Review System", "Customer Ratings Breakdown", "98% Recommend"],
  ["eco-add-cart", "Add-to-Cart Section", "Linen Throw Blanket", "₹3,200"],
  ["eco-qty", "Quantity Selector", "1", "In Stock · Ships Today"],
  ["eco-variants", "Product Variants Selector", "400 sq. yd. · 666 sq. yd. · 1,000 sq. yd.", "Select Size"],
  ["eco-features", "Product Feature List", "100% Organic Cotton · Pre-Washed", "Included"],
  ["eco-shipping", "Shipping Information Block", "Free Express Delivery Across India", "3–5 Business Days"],
  ["eco-trust", "Trust Badges", "100% Secure Checkout · 30-Day Returns", "Verified Store"],
  ["eco-related", "Related Products Section", "You May Also Like", "Curated Pairings"],
];
const ECOM_ASSETS: DesignAssetDefinition[] = ECOM_DEFS.map(([id, name, text, price], i) =>
  makeAsset(
    id,
    name,
    "ecommerce",
    "Storefront",
    "ecommerce",
    `Editable ecommerce ${name.toLowerCase()} component.`,
    ["ecommerce", "shop", "product", "store", name.toLowerCase()],
    {
      text,
      price,
      comparePrice: "₹29,900",
      discount: "20% OFF",
      rating: 4.9,
      reviewCount: 128,
      variants: ["Small", "Medium", "Large"],
      buttonText: "Add to Cart",
      imageUrl: "/projects/nandana/footage/garden-kitchen-pavilion.jpg",
      bgColor: "#FFFFFF",
      textColor: "#0F172A",
      borderColor: "#E2E8F0",
      borderRadius: 12,
      padding: 16,
    },
    { popular: i < 4, recommended: i === 0 || i === 8 }
  )
);

// I. Forms & Input Components (10)
const FORM_DEFS: Array<[string, string, string, string]> = [
  ["frm-text", "Text Input", "Full Name", "Enter your full name"],
  ["frm-email", "Email Input", "Email Address", "you@example.com"],
  ["frm-password", "Password Input", "Password", "••••••••"],
  ["frm-search", "Search Bar", "Search", "Search products, projects, or pages..."],
  ["frm-dropdown", "Dropdown Selector", "Select Interest", "Weekend Cottage · Farmland · Villa"],
  ["frm-checkbox", "Checkbox", "I agree to receive project updates", ""],
  ["frm-radio", "Radio Button", "Preferred Visit: Saturday Morning", ""],
  ["frm-toggle", "Toggle Switch", "Enable Email Notifications", ""],
  ["frm-contact", "Contact Form", "Send Us a Message", "Complete lead capture form"],
  ["frm-newsletter", "Newsletter Signup Form", "Join Our Private Dispatch", "Monthly launches & insights"],
];
const FORM_ASSETS: DesignAssetDefinition[] = FORM_DEFS.map(([id, name, text, subtitle]) =>
  makeAsset(id, name, "forms", "Inputs", "form_component", `Interactive ${name.toLowerCase()} with customizable labels and colors.`, ["form", "input", "lead", name.toLowerCase()], {
    text,
    subtitle,
    formKind: id,
    buttonText: "Submit",
    bgColor: "#FFFFFF",
    textColor: "#0F172A",
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 14,
  })
);

// J. Decorative & Background Assets (10)
const BG_DEFS: Array<[string, string, string]> = [
  ["bg-gradient", "Gradient Background", "linear-gradient(135deg, #1E3A8A, #0EA5E9)"],
  ["bg-mesh", "Mesh Gradient", "radial-gradient(at 20% 20%, #818CF8 0, transparent 50%), radial-gradient(at 80% 80%, #34D399 0, transparent 50%), #0F172A"],
  ["bg-noise", "Noise Texture", "#F8FAFC"],
  ["bg-dots", "Dot Pattern", "#FFFFFF"],
  ["bg-grid", "Grid Pattern", "#FFFFFF"],
  ["bg-waves", "Waves Backdrop", "#EFF6FF"],
  ["bg-abstract", "Abstract Background", "linear-gradient(120deg, #FDF2F8, #EEF2FF)"],
  ["bg-blur", "Blur Effect Glow", "#EEF2FF"],
  ["bg-lines", "Decorative Lines", "#FFFFFF"],
  ["bg-floating", "Floating Decorative Elements", "#FAF5FF"],
];
const BG_ASSETS: DesignAssetDefinition[] = BG_DEFS.map(([id, name, gradient]) =>
  makeAsset(id, name, "backgrounds", "Surfaces", "background", `Stylized ${name.toLowerCase()} surface.`, ["background", "texture", "pattern", name.toLowerCase()], {
    bgKind: id,
    gradient: gradient.includes("gradient") ? gradient : undefined,
    bgColor: gradient.includes("gradient") ? "#FFFFFF" : gradient,
    borderRadius: 14,
    padding: 20,
    height: "140px",
  })
);

// K. Data Visualization & Business Elements (10)
const DATA_DEFS: Array<[string, string, AssetProps["chartKind"]]> = [
  ["dat-bar", "Bar Chart", "bar"],
  ["dat-line", "Line Chart", "line"],
  ["dat-pie", "Pie Chart", "pie"],
  ["dat-progress", "Progress Bar", "progress"],
  ["dat-circular", "Circular Progress Indicator", "circular"],
  ["dat-counter", "Statistics Counter", "counter"],
  ["dat-table", "Comparison Table", "table"],
  ["dat-comparison", "Feature Comparison", "comparison"],
  ["dat-steps", "Process Steps", "steps"],
  ["dat-milestone", "Milestone Indicator", "milestone"],
];
const DATA_ASSETS: DesignAssetDefinition[] = DATA_DEFS.map(([id, name, chartKind], i) =>
  makeAsset(id, name, "data", "Analytics", "data_viz", `Editable ${name.toLowerCase()} for business metrics & comparisons.`, ["chart", "data", "analytics", "business", name.toLowerCase()], {
    text: name,
    subtitle: "Q1–Q4 Performance Overview",
    chartKind,
    chartValues: [42, 68, 54, 88, 95],
    items: ["Discovery & Brief", "Design & Masterplan", "Launch & Handover"],
    bgColor: "#FFFFFF",
    textColor: "#0F172A",
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 16,
  }, { popular: i < 3 })
);

export const DESIGN_ASSETS_CATALOG: DesignAssetDefinition[] = [
  ...TEXT_ASSETS,
  ...SHAPE_ASSETS,
  ...BUTTON_ASSETS,
  ...SECTION_ASSETS,
  ...CARD_ASSETS,
  ...ICON_ASSETS,
  ...ILLUSTRATION_ASSETS,
  ...IMAGE_ASSETS,
  ...ECOM_ASSETS,
  ...FORM_ASSETS,
  ...BG_ASSETS,
  ...DATA_ASSETS,
];
