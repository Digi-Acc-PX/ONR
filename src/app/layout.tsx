import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import {
  Cormorant_Garamond,
  DM_Sans,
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
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
        body: "var(--font-inter), system-ui, sans-serif",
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
    "--onr-font-heading": fontPair.heading,
    "--onr-font-body": fontPair.body,
  } as React.CSSProperties;

  const fontClasses = [
    inter.variable,
    jakarta.variable,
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
        {children}
        <Analytics />
        <Script
          src="https://re.productionx.in/capture.js"
          data-re-key="fc1d581e-ece3-4e72-a19e-4a6779361a59"
          strategy="afterInteractive"
        />
        {/* RE Enquiry Form Embed */}
        <div
          id="productionx-enquiry-form"
          data-connection-id="fc1d581e-ece3-4e72-a19e-4a6779361a59"
          data-project-id="5ec3a5c8-2279-4627-bccb-4aa3c09b88cc"
          data-title="Enquire Now"
          data-button="Schedule Site Visit"
        />
        <Script
          src="https://re.productionx.in/forms/embed.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
