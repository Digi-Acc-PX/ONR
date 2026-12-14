import type { BrandColors } from "@/types/cms";

export type HeroVariant =
  | "split-right"
  | "split-left"
  | "full-bleed"
  | "editorial-stacked"
  | "asymmetric"
  | "duotone-frame"
  | "cinematic-overlay"
  | "minimal-typographic"
  | "bento-showcase"
  | "architectural-grid";

export type HeaderStyle =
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

export type FontPairing =
  | "modern-sans"
  | "luxury-serif"
  | "editorial-serif"
  | "swiss-grotesk"
  | "humanist-display";

export type TitleBarStyle =
  | "editorial-split"
  | "centered-monument"
  | "dark-band"
  | "minimal-hairline"
  | "accent-stripe"
  | "architectural-grid";

export type SectionStyle =
  | "editorial-alternating"
  | "card-framed"
  | "brutalist-grid"
  | "asymmetric-magazine"
  | "minimal-lined"
  | "tinted-bands"
  | "bento-modular"
  | "split-sticky"
  | "monolith-contrast"
  | "gallery-canvas";

export type FooterStyle =
  | "multi-column"
  | "dark-monolith"
  | "minimal-editorial"
  | "centered-brand"
  | "bordered-grid";

export type CardStyle = "hairline" | "elevated" | "tinted" | "brutalist" | "glass";

export interface SiteTheme {
  id: string;
  name: string;
  tagline: string;
  isDark?: boolean;
  fontPairing: FontPairing;
  headerStyle: HeaderStyle;
  heroVariant: HeroVariant;
  titleBarStyle: TitleBarStyle;
  sectionStyle: SectionStyle;
  footerStyle: FooterStyle;
  buttonRadius: "0px" | "0.375rem" | "0.75rem" | "9999px";
  cardStyle: CardStyle;
  hairlineColor?: string;
  isCustom?: boolean;
  colors: BrandColors;
}

export const SITE_THEMES: SiteTheme[] = [
  {
    id: "daylight-monograph",
    name: "01. Daylight Monograph",
    tagline: "Crisp architectural monograph with Plus Jakarta Sans, split hero & hairline cards.",
    isDark: false,
    fontPairing: "modern-sans",
    headerStyle: "classic",
    heroVariant: "split-right",
    titleBarStyle: "editorial-split",
    sectionStyle: "editorial-alternating",
    footerStyle: "multi-column",
    buttonRadius: "0.375rem",
    cardStyle: "hairline",
    hairlineColor: "#DCE6EE",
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
    id: "obsidian-champagne",
    name: "02. Obsidian & Champagne",
    tagline: "Dark luxury obsidian canvas, Cormorant Garamond serif, frosted glass & full-bleed hero.",
    isDark: true,
    fontPairing: "luxury-serif",
    headerStyle: "minimal-floating",
    heroVariant: "full-bleed",
    titleBarStyle: "dark-band",
    sectionStyle: "asymmetric-magazine",
    footerStyle: "dark-monolith",
    buttonRadius: "0px",
    cardStyle: "glass",
    hairlineColor: "#263147",
    colors: {
      primary_blue: "#D4B483",
      deep_blue: "#D4B483",
      light_blue: "#1A2234",
      pure_white: "#0B111E",
      soft_bg: "#121A2B",
      nature_green: "#8CA884",
      light_green: "#162420",
      dark_text: "#F8FAFC",
      secondary_text: "#A3B1C6",
    },
  },
  {
    id: "terracotta-limestone",
    name: "03. Terracotta & Limestone",
    tagline: "Warm Mediterranean limestone, Playfair Display serif, centered monument headers.",
    isDark: false,
    fontPairing: "editorial-serif",
    headerStyle: "centered",
    heroVariant: "editorial-stacked",
    titleBarStyle: "centered-monument",
    sectionStyle: "card-framed",
    footerStyle: "centered-brand",
    buttonRadius: "9999px",
    cardStyle: "elevated",
    hairlineColor: "#E8DDD1",
    colors: {
      primary_blue: "#C26D4A",
      deep_blue: "#8C3F23",
      light_blue: "#F8EDE6",
      pure_white: "#FCF9F5",
      soft_bg: "#F4EDE4",
      nature_green: "#5E7250",
      light_green: "#EBF0E6",
      dark_text: "#2D241E",
      secondary_text: "#6E5D53",
    },
  },
  {
    id: "emerald-ivory",
    name: "04. Emerald & Ivory",
    tagline: "Biophilic sanctuary in deep forest emerald, ivory & soft pill silhouettes.",
    isDark: false,
    fontPairing: "humanist-display",
    headerStyle: "topbar-split",
    heroVariant: "split-left",
    titleBarStyle: "accent-stripe",
    sectionStyle: "tinted-bands",
    footerStyle: "multi-column",
    buttonRadius: "0.75rem",
    cardStyle: "tinted",
    hairlineColor: "#D6E2DA",
    colors: {
      primary_blue: "#2E7D62",
      deep_blue: "#14493A",
      light_blue: "#E7F4EE",
      pure_white: "#FAF9F6",
      soft_bg: "#F0F5F2",
      nature_green: "#2E7D62",
      light_green: "#DFF0E8",
      dark_text: "#182822",
      secondary_text: "#566860",
    },
  },
  {
    id: "cobalt-swiss-grid",
    name: "05. Cobalt Swiss Grid",
    tagline: "Space Grotesk brutalist typography, hard 0px edges, exposed structural grids.",
    isDark: false,
    fontPairing: "swiss-grotesk",
    headerStyle: "brutalist-bar",
    heroVariant: "asymmetric",
    titleBarStyle: "architectural-grid",
    sectionStyle: "brutalist-grid",
    footerStyle: "bordered-grid",
    buttonRadius: "0px",
    cardStyle: "brutalist",
    hairlineColor: "#0F172A",
    colors: {
      primary_blue: "#2563EB",
      deep_blue: "#1D4ED8",
      light_blue: "#EFF6FF",
      pure_white: "#FFFFFF",
      soft_bg: "#F4F6FA",
      nature_green: "#0F766E",
      light_green: "#ECFDF5",
      dark_text: "#0B0F19",
      secondary_text: "#475569",
    },
  },
  {
    id: "nordic-ice-slate",
    name: "06. Nordic Ice & Slate",
    tagline: "Scandinavian minimalism with airy hairline rules, elevated header & ice slate.",
    isDark: false,
    fontPairing: "modern-sans",
    headerStyle: "elevated",
    heroVariant: "duotone-frame",
    titleBarStyle: "minimal-hairline",
    sectionStyle: "minimal-lined",
    footerStyle: "minimal-editorial",
    buttonRadius: "0.375rem",
    cardStyle: "hairline",
    hairlineColor: "#CBD5E1",
    colors: {
      primary_blue: "#0284C7",
      deep_blue: "#1E293B",
      light_blue: "#E0F2FE",
      pure_white: "#F8FAFC",
      soft_bg: "#EFF4F9",
      nature_green: "#475569",
      light_green: "#E2E8F0",
      dark_text: "#0F172A",
      secondary_text: "#64748B",
    },
  },
  {
    id: "deep-teal-copper",
    name: "07. Deep Teal & Copper",
    tagline: "Moody architectural dark teal, burnished copper, full-bleed hero & glass panels.",
    isDark: true,
    fontPairing: "swiss-grotesk",
    headerStyle: "glass-pill",
    heroVariant: "cinematic-overlay",
    titleBarStyle: "dark-band",
    sectionStyle: "monolith-contrast",
    footerStyle: "dark-monolith",
    buttonRadius: "0.75rem",
    cardStyle: "glass",
    hairlineColor: "#1E4448",
    colors: {
      primary_blue: "#E08E6D",
      deep_blue: "#E08E6D",
      light_blue: "#143538",
      pure_white: "#0B1E20",
      soft_bg: "#102A2D",
      nature_green: "#5FA897",
      light_green: "#163834",
      dark_text: "#F1F5F4",
      secondary_text: "#9AB8B6",
    },
  },
  {
    id: "warm-sand-olive",
    name: "08. Warm Sand & Olive",
    tagline: "Earthy parchment editorial layout, serif headings, warm tinted cards & centred footer.",
    isDark: false,
    fontPairing: "editorial-serif",
    headerStyle: "editorial-underline",
    heroVariant: "minimal-typographic",
    titleBarStyle: "centered-monument",
    sectionStyle: "split-sticky",
    footerStyle: "centered-brand",
    buttonRadius: "0.375rem",
    cardStyle: "tinted",
    hairlineColor: "#DDD6C8",
    colors: {
      primary_blue: "#8C7A5B",
      deep_blue: "#5C5338",
      light_blue: "#EFECE4",
      pure_white: "#FAF7F0",
      soft_bg: "#F2ECE0",
      nature_green: "#6A7A4C",
      light_green: "#E9EEDF",
      dark_text: "#2A261E",
      secondary_text: "#696154",
    },
  },
  {
    id: "royal-indigo-pearl",
    name: "09. Royal Indigo & Pearl",
    tagline: "Dark-contrast header, pearl canvas, soft violet highlights & floating elevated cards.",
    isDark: false,
    fontPairing: "humanist-display",
    headerStyle: "dark-contrast",
    heroVariant: "bento-showcase",
    titleBarStyle: "accent-stripe",
    sectionStyle: "bento-modular",
    footerStyle: "dark-monolith",
    buttonRadius: "9999px",
    cardStyle: "elevated",
    hairlineColor: "#E0E4F2",
    colors: {
      primary_blue: "#6366F1",
      deep_blue: "#312E81",
      light_blue: "#EEF2FF",
      pure_white: "#FFFFFF",
      soft_bg: "#F5F7FC",
      nature_green: "#0D9488",
      light_green: "#CCFBF1",
      dark_text: "#1E1B4B",
      secondary_text: "#5B5D7A",
    },
  },
  {
    id: "monochrome-gallery",
    name: "10. Monochrome Gallery",
    tagline: "Museum-grade black & gallery white, luxury serif, razor-sharp 0px grid lines.",
    isDark: false,
    fontPairing: "luxury-serif",
    headerStyle: "split-utility",
    heroVariant: "architectural-grid",
    titleBarStyle: "architectural-grid",
    sectionStyle: "gallery-canvas",
    footerStyle: "bordered-grid",
    buttonRadius: "0px",
    cardStyle: "brutalist",
    hairlineColor: "#18181B",
    colors: {
      primary_blue: "#52525B",
      deep_blue: "#09090B",
      light_blue: "#F4F4F5",
      pure_white: "#FFFFFF",
      soft_bg: "#F4F4F5",
      nature_green: "#27272A",
      light_green: "#E4E4E7",
      dark_text: "#09090B",
      secondary_text: "#52525B",
    },
  },
];
