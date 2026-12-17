import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Droplets,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Trees,
  Utensils,
} from "lucide-react";
import { NANDANA_CONFIG, NANDANA_FAQS } from "@/lib/nandana/config";
import { getProjectBySlug } from "@/lib/data/cms-queries";
import { ExplainerFilmModal } from "@/components/public/ExplainerFilmModal";
import { VillaShowcaseAndPricing } from "@/components/nandana/VillaShowcaseAndPricing";
import { PricingCalculator } from "@/components/nandana/PricingCalculator";
import { ThreeTapQualificationWidget } from "@/components/nandana/ThreeTapQualificationWidget";
import { NandanaLeadForm } from "@/components/nandana/NandanaLeadForm";
import { NandanaQuickAssistant } from "@/components/nandana/NandanaQuickAssistant";
import {
  InteractiveLayoutAndMap,
  NandanaFaqAccordion,
} from "@/components/nandana/InteractiveLayoutAndMap";

export const metadata: Metadata = {
  title: {
    absolute: "NANDANA — 60-Acre Extended Weekend Villas by One Nine Rezo",
  },
  description:
    "Stay connected to nature at Nandana, a 60-acre extended weekend villa community by One Nine Rezo at Eadulapally, Shadnagar Corridor. 1,000 sq. yd. standard plots, 1,585+ avenue trees, 36,000 sq. ft. amenities block, and villas from ₹12,499/sq. yd.",
  openGraph: {
    title: "NANDANA — 60-Acre Extended Weekend Villas by One Nine Rezo",
    description:
      "200 sq. yd. for the house. 800 sq. yd. for everything else. 60-acre compound-walled weekend sanctuary at Eadulapally, Shadnagar Corridor.",
    images: ["/media/nandana/hero-entrance.jpg"],
  },
};

export const dynamic = "force-dynamic";

const AMENITY_GALLERY = [
  {
    title: "10,000–11,860 sq. ft. Clubhouse & Pool",
    subtitle: "Inside the 180' × 200' (36,000 sq. ft.) amenities block",
    image: "/media/nandana/clubhouse-aerial.jpg",
    items: [
      "Swimming Pool & Kids Bio-Pool",
      "VIP Lounge & Guest Cottages",
      "Open Dining & Banquet Hall",
      "Indoor Game Room",
    ],
  },
  {
    title: "Biophilic Plunge Pools & Private Decks",
    subtitle: "Year-round water luxury inside private cottage plots",
    image: "/media/nandana/plunge-pool.jpg",
    items: [
      "Private Biophilic Plunge Pools",
      "Shaded Verandas & Tea Decks",
      "Lily Pond with Fountains",
      "Barefoot Walk & Orchard Trails",
    ],
  },
  {
    title: "Outdoor Sports & Active Recreation",
    subtitle: "Dedicated courts for multi-generational weekends",
    image: "/media/nandana/sports-courts.jpg",
    items: [
      "Box Cricket (90' × 100')",
      "Pickleball (34' × 56') & Tennis Court",
      "Skating Rink & Outdoor Gym",
      "Kids Play Park",
    ],
  },
  {
    title: "Open Dining, Orchards & Garden Kitchen",
    subtitle: "Fresh harvest & twilight community gatherings",
    image: "/media/nandana/open-dining.jpg",
    items: [
      "Live Garden Kitchen Pavilion",
      "Raised Organic Vegetable Beds",
      "7 Themed Flowering & Canopy Lanes",
      "Dedicated On-Site Estate Care Team",
    ],
  },
];

export default async function NandanaLandingPage() {
  const cmsProject = await getProjectBySlug("nandana", true);
  const heroImage = cmsProject?.hero_config?.image || "/media/nandana/hero-entrance.jpg";
  const heroVideoUrl = cmsProject?.hero_config?.video_url || process.env.NEXT_PUBLIC_NANDANA_FILM_URL || "";

  const waBrochureUrl =
    "https://wa.me/919581919198?text=Hi%20One%20Nine%20Rezo%20team%2C%20please%20share%20the%20Nandana%20brochure%20and%20pricing%20sheet.";

  const listingSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: "NANDANA — 60-Acre Extended Weekend Villas by One Nine Rezo",
    url: "https://oneninerezo.com/nandana",
    description:
      "60-acre compound-walled weekend villa estate with 1,000 sq. yd. standard plots, 1,585+ avenue trees, and a 36,000 sq. ft. amenities block at Eadulapally, Shadnagar Corridor.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Eadulapally, Nandigama Mandal",
      addressLocality: "Ranga Reddy District",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "12499",
      unitText: "per square yard",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "One Nine Rezo Private Limited",
    url: "https://oneninerezo.com",
    telephone: "+91-95819-19198",
    email: "info@oneninerezo.com",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Unit 109, Block-B, First Floor, Asian Sun City, Behind AMB Mall, Kothaguda X Road, Kondapur",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500084",
      addressCountry: "IN",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: NANDANA_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20 text-[#20272B] md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Corporate Return Bar */}
      <div className="border-b border-[#E6E8EB] bg-[#20272B] text-white/90">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6">
          <Link href="/" className="inline-flex items-center gap-1.5 font-medium hover:text-white">
            &larr; One Nine Rezo
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/projects" className="hidden hover:text-white sm:inline">
              All Developments
            </Link>
            <a href="tel:+919581919198" className="font-medium text-[#E6D9D0] hover:text-white">
              +91 95819 19198
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E6D9D0] bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <a
              href="#top"
              className="font-[family-name:var(--font-exo2)] text-xl font-semibold tracking-[0.14em] text-[#20272B]"
            >
              NANDANA
            </a>
            <Link
              href="/"
              className="hidden border-l border-[#E6E8EB] pl-3 text-xs text-[#4B5866] hover:text-[#0B71A2] sm:inline"
            >
              by One Nine Rezo
            </Link>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#20272B] md:flex">
            <a href="#concept" className="hover:text-[#0B71A2]">
              1,000 Sq. Yd. Concept
            </a>
            <a href="#ecology" className="hover:text-[#0B71A2]">
              Ecology
            </a>
            <a href="#amenities" className="hover:text-[#0B71A2]">
              Clubhouse &amp; Amenities
            </a>
            <a href="#pricing" className="hover:text-[#0B71A2]">
              Villas &amp; Pricing
            </a>
            <a href="#corridor-map" className="hover:text-[#0B71A2]">
              Map
            </a>
          </nav>

          <a
            href="#preview-booking"
            className="rounded-lg bg-[#0B71A2] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#12709D] sm:text-sm"
          >
            Book a Weekend Site Visit
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1. Hero Section (Above the Fold) */}
        <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#223037] text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImage}
            alt="Nandana 60-acre extended weekend villa entrance by One Nine Rezo"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(32,39,43,0.88) 0%, rgba(34,48,55,0.68) 55%, rgba(32,39,43,0.45) 100%)",
            }}
          />

          <div className="mount-enter relative z-10 mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#E6D9D0]">
                Eadulapally, Shadnagar Corridor · One Nine Rezo Private Limited
              </p>
              <h1 className="mt-3 font-[family-name:var(--font-exo2)] text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                NANDANA
                <span className="mt-2 block text-2xl font-medium text-[#E6D9D0] sm:text-3xl">
                  60-Acre Extended Weekend Villas by One Nine Rezo
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                Stay Connected to Nature &amp; Experience the G(olden) Days — Eadulapally, Shadnagar
                Corridor.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={waBrochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B71A2] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#12709D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Get Brochure &amp; Pricing on WhatsApp
                </a>
                <a
                  href="#preview-booking"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-[#20272B]/70 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#20272B]"
                >
                  Book a Weekend Site Visit
                  <ArrowRight className="h-4 w-4" />
                </a>
                <ExplainerFilmModal
                  buttonLabel="Play Explainer Film"
                  videoUrl={heroVideoUrl}
                  buttonClassName="inline-flex items-center gap-2 rounded-lg border border-[#E6D9D0]/50 bg-white px-5 py-3.5 text-sm font-medium text-[#20272B] transition-colors hover:bg-[#F6F1EC]"
                />
              </div>

              {/* Compact Trust Strip (4 Stat Pills) */}
              <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/20 pt-6 sm:grid-cols-4">
                {[
                  "60 Acres",
                  "1,000 Sq. Yd. Standard Plots",
                  "1,585+ Avenue Trees",
                  "36,000 Sq. Ft. Amenities Block",
                ].map((stat) => (
                  <div
                    key={stat}
                    className="rounded-lg border border-white/15 bg-[#20272B]/65 px-3.5 py-2.5 text-xs font-medium text-white"
                  >
                    {stat}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. The 1,000 Sq. Yd. Concept ("200 for the House. 800 for Everything Else.") */}
        <section id="concept" className="scroll-mt-20 border-b border-[#E6D9D0] bg-[#F6F1EC] py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-sm font-medium text-[#1B7A58]">
                The 1,000 Sq. Yd. Concept · ~218–222 Plots Across 60 Acres
              </p>
              <h2 className="font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
                200 for the House. 800 for Everything Else.
              </h2>
              <p className="text-base leading-relaxed text-[#4B5866]">
                On a standard <strong>1,000 sq. yd. (90&apos; × 100&apos;)</strong> plot,{" "}
                <strong>80% open green (80/20 split)</strong> remains living soil, plantation, and
                kitchen gardens — paired with select <strong>666.66 sq. yd.</strong> mid-size and
                corner configurations.
              </p>

              {/* NRI & Weekend Living Callout */}
              <div className="rounded-xl border border-[#E6D9D0] bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0B71A2]">
                  <Utensils className="h-4 w-4" />
                  NRI &amp; Weekend Living — 2-Day Turnkey Sanctuary
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5866]">
                  Designed for families who want a real weekend sanctuary without farm-maintenance
                  chores. Our on-site estate team tends your orchards and kitchen beds Monday to
                  Friday so your family arrives Friday evening to fresh produce, clean plunge-pool
                  water, and shaded verandas.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E6D9D0] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/nandana/single-plot-1000-concept.jpg"
                  alt="Nandana 1,000 sq. yd. single-plot green concept render with cottage and open plantation"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="border-t border-[#E6E8EB] px-4 py-3 text-xs text-[#4B5866]">
                  1,000 sq. yd. (90&apos; × 100&apos;) single-plot concept — 80% open green
                  (80/20 split) &amp; private veranda
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Verified Landscape & Ecology Showcase (Sumanjali Masterplan) */}
        <section id="ecology" className="scroll-mt-20 border-b border-[#E6E8EB] bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1B7A58]">
                Sumanjali Masterplan · Verified Landscape &amp; Ecology
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
                Planted at Estate Scale from Day One
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="rounded-xl border border-[#E6E8EB] bg-[#F6F1EC] p-6">
                <Trees className="h-5 w-5 text-[#1B7A58]" />
                <div className="mt-4 font-[family-name:var(--font-exo2)] text-2xl font-semibold tabular-nums text-[#20272B]">
                  1,585 Avenue &amp; Median Trees
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5866]">
                  6–10 ft mature saplings: 110 <em>Kadamba</em> entry boulevard trees, 100 tropical
                  median trees, and 1,375 trees across 7 themed flowering and canopy lanes.
                </p>
              </article>

              <article className="rounded-xl border border-[#E6E8EB] bg-[#F6F1EC] p-6">
                <Leaf className="h-5 w-5 text-[#1B7A58]" />
                <div className="mt-4 font-[family-name:var(--font-exo2)] text-2xl font-semibold tabular-nums text-[#20272B]">
                  2,487 Entry-Stretch Shrubs
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5866]">
                  Dense layered plantings of <em>Spider Lily</em>, <em>Bougainvillea</em>,{" "}
                  <em>Torch Ginger</em>, and <em>Eugenia</em> framing the arrival corridor.
                </p>
              </article>

              <article className="rounded-xl border border-[#E6E8EB] bg-[#F6F1EC] p-6">
                <Droplets className="h-5 w-5 text-[#0B71A2]" />
                <div className="mt-4 font-[family-name:var(--font-exo2)] text-2xl font-semibold text-[#20272B]">
                  Heritage Banyan &amp; RWHP Network
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5866]">
                  Centered around a preserved Heritage Banyan Tree focal node with Rainwater
                  Harvesting Pits (RWHP) integrated across internal lanes.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Clubhouse & 36,000 Sq. Ft. Amenities Gallery */}
        <section id="amenities" className="scroll-mt-20 border-b border-[#E6D9D0] bg-[#F6F1EC] py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#0B71A2]">
                180&apos; × 200&apos; (36,000 Sq. Ft.) Amenities Block
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
                Clubhouse, Water Luxury &amp; Outdoor Sports
              </h2>
              <p className="mt-3 text-base text-[#4B5866]">
                Anchored by a 10,000–11,860 sq. ft. Clubhouse inside a 36,000 sq. ft. lifestyle
                block.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {AMENITY_GALLERY.map((card) => (
                <article
                  key={card.title}
                  className="overflow-hidden rounded-xl border border-[#E6D9D0] bg-white"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <p className="text-xs font-medium text-[#0B71A2]">{card.subtitle}</p>
                    <h3 className="mt-1 font-[family-name:var(--font-exo2)] text-xl font-semibold text-[#20272B]">
                      {card.title}
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs text-[#4B5866] sm:grid-cols-2">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-center gap-1.5">
                          <span className="h-1 w-1 rounded-full bg-[#1B7A58]" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Villa Configurations & Transparent Pricing */}
        <section id="pricing" className="scroll-mt-20 border-b border-[#E6E8EB] bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] space-y-12 px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#0B71A2]">
                Villa Models &amp; Transparent Fixed Pricing
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
                Three Villa Configurations · ₹12,499 / sq. yd. Land Rate
              </h2>
              <p className="mt-3 text-base text-[#4B5866]">
                Compare the West-Facing 3BHK (2,194.5 sft), East-Facing 3BHK (2,186.9 sft), and
                Canopy House (~3,000 sft).
              </p>
            </div>

            <VillaShowcaseAndPricing />

            <div className="border-t border-[#E6E8EB] pt-10">
              <h3 className="mb-4 font-[family-name:var(--font-exo2)] text-xl font-semibold text-[#20272B]">
                Plot &amp; Villa Budget Estimator
              </h3>
              <PricingCalculator />
            </div>
          </div>
        </section>

        {/* 6. Zero-API-Cost Interactive Connectivity Map */}
        <section id="corridor-map" className="scroll-mt-20 border-b border-[#E6D9D0] bg-[#F6F1EC] py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] space-y-6 px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#0B71A2]">
                <MapPin className="h-4 w-4" />
                Eadulapally, Nandigama Mandal, Ranga Reddy District
              </div>
              <Link
                href="/nandana/map"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B71A2] bg-white px-3.5 py-2 text-xs font-medium text-[#0B71A2] hover:bg-[#EEF4F9]"
              >
                <Compass className="h-3.5 w-3.5" />
                Open Shareable Brochure Map (/nandana/map)
              </Link>
            </div>
            <InteractiveLayoutAndMap />
          </div>
        </section>

        {/* 7. Conversion, CRM-Ready Lead Capture & 3-Tap Assistant */}
        <section id="preview-booking" className="scroll-mt-20 border-b border-[#E6E8EB] bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] space-y-12 px-4 sm:px-6">
            <NandanaLeadForm />
            <ThreeTapQualificationWidget />
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="bg-[#F6F1EC] py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="mb-8 max-w-2xl">
              <p className="text-sm font-medium text-[#0B71A2]">Common Questions</p>
              <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B]">
                Frequently Asked Questions
              </h2>
            </div>
            <NandanaFaqAccordion />
          </div>
        </section>
      </main>

      {/* Footer & Statutory Compliance Block */}
      <footer className="border-t border-[#E6E8EB] bg-[#20272B] py-12 text-xs text-white/85">
        <div className="mx-auto max-w-[1200px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="font-[family-name:var(--font-exo2)] text-xl font-semibold tracking-[0.14em] text-white">
                NANDANA
              </div>
              <p className="mt-1 text-white/70">
                Eadulapally, Nandigama Mandal, Ranga Reddy District, Telangana
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-white/85">
              <span>Developer: {NANDANA_CONFIG.developerName}</span>
              <span>
                Phone:{" "}
                <a href="tel:+919581919198" className="hover:text-white underline-offset-2 hover:underline">
                  +91 95819 19198
                </a>{" "}
                |{" "}
                <a href="tel:+919581951919" className="hover:text-white underline-offset-2 hover:underline">
                  +91 95819 51919
                </a>
              </span>
              <span>
                Email:{" "}
                <a href="mailto:info@oneninerezo.com" className="hover:text-white underline-offset-2 hover:underline">
                  info@oneninerezo.com
                </a>{" "}
                |{" "}
                <a href="mailto:sales@oneninerezo.com" className="hover:text-white underline-offset-2 hover:underline">
                  sales@oneninerezo.com
                </a>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[11px] text-white/70">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {NANDANA_CONFIG.lpNumber || NANDANA_CONFIG.reraNumber ? (
                <>
                  {NANDANA_CONFIG.lpNumber && <span>LP No.: {NANDANA_CONFIG.lpNumber}</span>}
                  {NANDANA_CONFIG.reraNumber && <span>RERA No.: {NANDANA_CONFIG.reraNumber}</span>}
                </>
              ) : (
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1B7A58]" />
                  Plot-specific title, NALA &amp; statutory approvals available for review at site
                  advisory
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
              <Link href="/disclaimer" className="hover:text-white">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Quick-Action Assistant Drawer */}
      <NandanaQuickAssistant />

      {/* Sticky Bottom Mobile Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#E6D9D0] bg-white p-3 md:hidden">
        <a
          href={waBrochureUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[#0B71A2] py-2.5 text-center text-xs font-semibold text-[#0B71A2]"
        >
          WhatsApp Brochure
        </a>
        <a
          href="#preview-booking"
          className="rounded-lg bg-[#0B71A2] py-2.5 text-center text-xs font-semibold text-white"
        >
          Book Site Visit
        </a>
      </div>
    </div>
  );
}
