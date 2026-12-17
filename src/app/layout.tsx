import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ReEnquiryEmbed } from "@/components/public/ReEnquiryEmbed";
import { CmsLiveEditBridge } from "@/components/public/CmsLiveEditBridge";
import {
  Cormorant_Garamond,
  DM_Sans,
  Exo_2,
  Herr_Von_Muellerhoff,
  Inter,
  Outfit,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { getGlobalSettings } from "@/lib/data/cms-queries";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const exo2 = Exo_2({ subsets: ["latin"], variable: "--font-exo2", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

const signatureFont = Herr_Von_Muellerhoff({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "swap",
});

const PRELOADED_FONT_VARS: Record<string, string> = {
  Inter: "var(--font-inter), system-ui, sans-serif",
  "Plus Jakarta Sans": "var(--font-jakarta), system-ui, sans-serif",
  "Exo 2": "var(--font-exo2), system-ui, sans-serif",
  "Playfair Display": "var(--font-playfair), Georgia, serif",
  "Cormorant Garamond": "var(--font-cormorant), Georgia, serif",
  "Space Grotesk": "var(--font-space-grotesk), system-ui, sans-serif",
  "DM Sans": "var(--font-dm-sans), system-ui, sans-serif",
  Outfit: "var(--font-outfit), system-ui, sans-serif",
};

function resolveFontCss(fontName: string | undefined, fallback: string): string {
  if (!fontName) return fallback;
  return PRELOADED_FONT_VARS[fontName] || `"${fontName}", ${fallback}`;
}

function getFontPairVars(pairing?: string): { heading: string; body: string } {
  switch (pairing) {
    case "luxury-serif":
      return {
        heading: "var(--font-cormorant), Georgia, serif",
        body: "var(--font-inter), system-ui, sans-serif",
      };
    case "editorial-serif":
      return {
        heading: "var(--font-playfair), Georgia, serif",
        body: "var(--font-dm-sans), system-ui, sans-serif",
      };
    case "swiss-grotesk":
      return {
        heading: "var(--font-space-grotesk), system-ui, sans-serif",
        body: "var(--font-dm-sans), system-ui, sans-serif",
      };
    case "humanist-display":
      return {
        heading: "var(--font-outfit), system-ui, sans-serif",
        body: "var(--font-inter), system-ui, sans-serif",
      };
    case "modern-sans":
    default:
      return {
        heading: "var(--font-jakarta), system-ui, sans-serif",
        body: "var(--font-dm-sans), system-ui, sans-serif",
      };
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getGlobalSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://oneninerezo.com";

  return {
    metadataBase: new URL(baseUrl),
    icons: {
      icon: settings.favicon_url || "/favicon.svg",
    },
    title: {
      default: `${settings.company_name} — ${settings.brand_motto}`,
      template: `%s${settings.seo_defaults?.title_suffix || " | One Nine Rezo"}`,
    },
    description: settings.seo_defaults?.default_description,
    openGraph: {
      type: "website",
      siteName: settings.company_name,
      title: `${settings.company_name} — ${settings.brand_motto}`,
      description: settings.seo_defaults?.default_description,
      images: settings.seo_defaults?.og_image ? [settings.seo_defaults.og_image] : [],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getGlobalSettings();
  const c = settings.brand_colors;

  const typo = (settings.typography || {}) as Record<string, string>;
  const fontPair = getFontPairVars(typo.font_pairing);
  const isDark = typo.is_dark === "true";
  const resolvedHeading = resolveFontCss(typo.heading_font, fontPair.heading);
  const resolvedBody = resolveFontCss(typo.body_font, fontPair.body);
  const extraFonts = [typo.heading_font, typo.body_font].filter(
    (f): f is string => Boolean(f && !PRELOADED_FONT_VARS[f])
  );
  const extraFontsUrl =
    extraFonts.length > 0
      ? `https://fonts.googleapis.com/css2?${Array.from(new Set(extraFonts))
          .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}:wght@400;500;600;700`)
          .join("&")}&display=swap`
      : null;

  const cssVars = {
    "--onr-primary-blue": c.primary_blue,
    "--onr-deep-blue": c.deep_blue,
    "--onr-light-blue": c.light_blue,
    "--onr-white": c.pure_white,
    "--onr-soft-bg": c.soft_bg,
    "--onr-nature-green": c.nature_green,
    "--onr-light-green": c.light_green,
    "--onr-dark-text": c.dark_text,
    "--onr-secondary-text": c.secondary_text,
    "--onr-hairline": typo.hairline_color || (isDark ? "#263147" : "#DCE6EE"),
    "--onr-radius": typo.button_radius || "0.375rem",
    "--onr-font-heading": resolvedHeading,
    "--onr-font-body": resolvedBody,
  } as React.CSSProperties;

  const fontClasses = [
    inter.variable,
    jakarta.variable,
    exo2.variable,
    playfair.variable,
    cormorant.variable,
    spaceGrotesk.variable,
    dmSans.variable,
    outfit.variable,
    signatureFont.variable,
  ].join(" ");

  return (
    <html
      lang="en"
      className={fontClasses}
      style={cssVars}
      data-theme-dark={isDark ? "true" : "false"}
      data-card-style={typo.card_style || "hairline"}
      data-section-style={typo.section_style || "editorial-alternating"}
      data-titlebar-style={typo.title_bar_style || "editorial-split"}
      data-footer-style={typo.footer_style || "multi-column"}
    >
      <body className="min-h-screen bg-[var(--onr-white)] text-[var(--onr-dark-text)] antialiased">
        {extraFontsUrl && <link rel="stylesheet" href={extraFontsUrl} />}
        {children}
        <Suspense fallback={null}>
          <CmsLiveEditBridge />
        </Suspense>
        <Analytics />
        <ReEnquiryEmbed />
      </body>
    </html>
  );
}
