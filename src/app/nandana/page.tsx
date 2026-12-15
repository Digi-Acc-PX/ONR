import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Leaf, ShieldCheck, Sun, Utensils } from "lucide-react";
import { NANDANA_CONFIG, NANDANA_FAQS } from "@/lib/nandana/config";
import { getProjectBySlug } from "@/lib/data/cms-queries";
import { PricingCalculator } from "@/components/nandana/PricingCalculator";
import { ThreeTapQualificationWidget } from "@/components/nandana/ThreeTapQualificationWidget";
import {
  InteractiveLayoutAndMap,
  NandanaFaqAccordion,
} from "@/components/nandana/InteractiveLayoutAndMap";

export const metadata: Metadata = {
  title: {
    absolute: "Nandana — Weekend Cottages Near Shadnagar & ORR South | 80% Earth · 20% Cottage",
  },
  description:
    "Explore Nandana, a 60-acre compound-walled weekend cottage estate 30–40 minutes signal-free from Wipro Circle. 80% open earth, private plunge pools, live Garden Kitchen & sub-₹1 Cr entry.",
  openGraph: {
    title: "Nandana — An Extended Home for a Weekend",
    description:
      "60-acre compound-walled estate of private weekend cottages at Eadulapally, 7 km from Shadnagar. 80% living soil & orchard, 20% your home.",
    images: ["/projects/nandana/footage/hero-morning-sky.jpg"],
  },
};

export const dynamic = "force-dynamic";

export default async function NandanaLandingPage() {
  const cmsProject = await getProjectBySlug("nandana", true);
  const heroImage =
    cmsProject?.hero_config?.image || "/projects/nandana/footage/hero-morning-sky.jpg";
  const heroHeadline =
    cmsProject?.hero_config?.headline ||
    "When was the last time your family walked barefoot on real earth?";
  const heroSubheadline =
    cmsProject?.hero_config?.subheadline ||
    "Meet Nandana — a 60-acre compound-walled estate of private weekend cottages where 80% stays living soil, air, and orchard, and 20% is your home.";
  const residenceSchema = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: "Nandana",
    description:
      "60-acre compound-walled weekend cottage estate with 80% open earth and 20% private cottage living.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Eadulapally, Nandigama Mandal",
      addressLocality: "Ranga Reddy District",
      addressRegion: "Telangana",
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
    <div
      className="min-h-screen bg-[#FFFFFF] pb-20 text-[#1E2622] md:pb-0"
      style={
        {
          "--nandana-canopy": "#1B3B2B",
          "--nandana-canopy-hover": "#254F3A",
          "--nandana-gold": "#A67C00",
          "--nandana-linen": "#F7F5EF",
          "--nandana-white": "#FFFFFF",
          "--nandana-terracotta": "#8B5E3C",
          "--nandana-ink": "#1E2622",
          "--nandana-muted": "#4E5A54",
          "--nandana-border": "#D6D0C4",
        } as React.CSSProperties
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(residenceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Corporate Return Bar */}
      <div className="border-b border-[#D6D0C4]/70 bg-[#1B3B2B] text-white/90">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-2 text-[11px] sm:px-6">
          <Link href="/" className="inline-flex items-center gap-1.5 font-medium hover:text-white">
            &larr; Back to One Nine Rezo
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/projects" className="hidden hover:text-white sm:inline">
              All Developments
            </Link>
            <a href="tel:+919581919198" className="font-semibold text-[#E8D599] hover:text-white">
              +91 95819 19198
            </a>
          </div>
        </div>
      </div>

      {/* Section 0: Minimal Sticky Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#D6D0C4] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <a
              href="#top"
              className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-[0.14em] text-[#1B3B2B]"
            >
              Nandana
            </a>
            <Link
              href="/"
              className="hidden border-l border-[#D6D0C4] pl-3 text-[11px] font-medium text-[#4E5A54] hover:text-[#1B3B2B] sm:inline"
            >
              oneninerezo.com
            </Link>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#1E2622] md:flex">
            <a href="#philosophy" className="hover:text-[#1B3B2B]">
              Philosophy
            </a>
            <a href="#living" className="hover:text-[#1B3B2B]">
              80/20 Living
            </a>
            <a href="#corridor-map" className="hover:text-[#1B3B2B]">
              Corridor &amp; Drive
            </a>
            <a href="#pricing" className="hover:text-[#1B3B2B]">
              Pricing
            </a>
          </nav>

          <a
            href="#preview-booking"
            className="rounded-md bg-[#1B3B2B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#254F3A] sm:text-sm"
          >
            {NANDANA_CONFIG.privatePreviewCta}
          </a>
        </div>
      </header>

      <main id="top">
        {/* Section 1: Above-the-Fold Hero */}
        <section className="relative flex min-h-[76vh] items-center overflow-hidden bg-[#1B3B2B] text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImage}
            alt="Nandana 60-acre estate morning sky masterplan"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(27,59,43,0.45), rgba(27,59,43,0.72))",
            }}
          />
          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 lg:py-28">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F7F5EF]/90">
                EADULAPALLY · 7 KM FROM SHADNAGAR · 30–40 MIN SIGNAL-FREE FROM WIPRO CIRCLE
              </p>
              <h1 className="mt-5 font-[family-name:var(--font-playfair)] text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {heroHeadline}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F7F5EF]/90 sm:text-lg">
                {heroSubheadline}
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <a
                  href="#preview-booking"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#F7F5EF]"
                >
                  Book Garden Kitchen Preview
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#corridor-map"
                  className="inline-flex items-center gap-2 rounded-md border border-white/50 bg-[#1B3B2B]/40 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15"
                >
                  Explore Corridor &amp; Drive
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Verified Scale & Trust Strip */}
        <section className="border-b border-[#D6D0C4] bg-[#F7F5EF] py-10">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            {[
              {
                metric: "60 Acres",
                label: "100% Compound Walled (“Our property is boundary”)",
              },
              {
                metric: "221 Plots",
                label: "~4 Cottages/Acre (vs. 14–15/acre in Kollur/Kokapet)",
              },
              {
                metric: "30–40 Min",
                label: "Signal-Free to Wipro Circle · 30 Min to Airport",
              },
              {
                metric: "₹12,499 / sq. yd.",
                label: "Inaugural Fixed Pricing (Entry Cottage < ₹1 Cr)",
              },
            ].map((item) => (
              <div key={item.metric} className="border-l-2 border-[#A67C00] pl-4">
                <div className="font-[family-name:var(--font-playfair)] text-2xl font-semibold tabular-nums text-[#1B3B2B]">
                  {item.metric}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#4E5A54]">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: The 3 Primary Emotional USPs */}
        <section id="philosophy" className="bg-white py-14 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C00]">
                An Extended Home for a Weekend
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#1E2622] sm:text-4xl">
                Three Things Urban Apartments Cannot Offer
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  icon: Leaf,
                  title: "Earth & Barefoot Soil",
                  img: "/projects/nandana/footage/entry-gateway.jpg",
                  alt: "Nandana compound-walled estate avenue and living soil",
                  copy: "800 sq. yd. of open earth on a standard 1,000 sq. yd. plot, natural stone walls, and sand pits (iska tinnelu) so children play barefoot away from screens.",
                },
                {
                  icon: Sun,
                  title: "Pure Air & Vitamin D Sunlight",
                  img: "/projects/nandana/usp-sunlight.jpg",
                  alt: "Nandana morning sunlight streaming through orchard trees onto an empty cottage veranda",
                  copy: "Zero urban pollution addressing apartment oxygen fatigue and India's 95% Vitamin D deficit, with open sunrises, sunsets, moon, and stargazing.",
                },
                {
                  icon: Utensils,
                  title: "Farming & Pure Food",
                  img: "/projects/nandana/footage/garden-kitchen-pavilion.jpg",
                  alt: "Nandana stone-and-teakwood Garden Kitchen pavilion with raised organic tomato and greens beds",
                  copy: "Kitchen and medicinal gardens (gongura, kothimeera, palakura, tomatoes, brinjal, cluster beans, chillies) plus optional native cow or country chickens (natu kollu) — cared for Monday–Friday by our on-site estate team.",
                },
              ].map((usp) => {
                const Icon = usp.icon;
                return (
                  <article
                    key={usp.title}
                    className="overflow-hidden rounded-xl border border-[#D6D0C4] bg-[#F7F5EF]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={usp.img}
                      alt={usp.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="p-6">
                      <Icon className="h-5 w-5 text-[#A67C00]" />
                      <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#1E2622]">
                        {usp.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#4E5A54]">{usp.copy}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: The 80/20 Architecture & Water Pivot */}
        <section id="living" className="border-y border-[#D6D0C4] bg-[#F7F5EF] py-14 lg:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C00]">
                80% Earth · 20% Cottage
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#1E2622] sm:text-4xl">
                Space to Breathe, Not Concrete Walls
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E5A54]">
                Private biophilic plunge pools and outdoor bathtubs inside individual cottage plots
                pair with the Clubhouse swimming pool—delivering clean, private water luxury
                year-round.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border-2 border-[#1B3B2B] bg-white p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1B3B2B]">
                    Nandana Estate
                  </span>
                  <div className="mt-2 font-[family-name:var(--font-playfair)] text-xl font-semibold tabular-nums text-[#1B3B2B]">
                    ~4 Cottages / Acre
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E5A54]">
                    800 sq. yd. open earth + 200 sq. yd. cottage (customizable; 400 sq. yd. entry
                    tier available) in a quiet orchard microclimate.
                  </p>
                </div>

                <div className="rounded-lg border border-[#D6D0C4] bg-white/70 p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
                    West Hyderabad Concrete
                  </span>
                  <div className="mt-2 font-[family-name:var(--font-playfair)] text-xl font-semibold tabular-nums text-[#1E2622]">
                    14–15 Units / Acre
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E5A54]">
                    Kollur/Kokapet density: ₹2 Cr for 165 sq. yd. where outstretched arms touch
                    neighbor walls; ₹5–8 Cr for &lt; 200 sq. yd.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/nandana/footage/private-plunge-pool.jpg"
                alt="Nandana 800 sq. yd. private garden and biophilic plunge pool"
                loading="lazy"
                className="aspect-[16/9] w-full rounded-xl border border-[#D6D0C4] object-cover shadow-sm"
              />
            </div>
          </div>
        </section>

        {/* Section 5: Interactive Visual Map Projection & Directions (#corridor-map) */}
        <section id="corridor-map" className="bg-white py-14 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <InteractiveLayoutAndMap />
          </div>
        </section>

        {/* Section 6: Celebratory Clubhouse, Sports, Garden Kitchen & Hard Timelines */}
        <section className="border-y border-[#D6D0C4] bg-[#F7F5EF] py-14 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C00]">
                Community &amp; Celebrations
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#1E2622] sm:text-4xl">
                Clubhouse, Sports &amp; Live Garden Kitchen
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="overflow-hidden rounded-xl border border-[#D6D0C4] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/nandana/footage/clubhouse-aerial.jpg"
                  alt="Nandana 2-Cottage Clubhouse and swimming pool aerial"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-6">
                  <Compass className="h-5 w-5 text-[#A67C00]" />
                  <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#1E2622]">
                    2-Cottage Clubhouse (200&apos; × 180&apos;)
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E5A54]">
                    Stay rooms and swimming pool built for family Mehndis, Sangeets, birthdays, and
                    pool gatherings, plus Open Dining, VIP Lounge, and Indoor Games.
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#D6D0C4] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/nandana/footage/empty-sports-courts.jpg"
                  alt="Nandana empty outdoor Pickleball Courts and Box Cricket Zone surrounded by orchard trees"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-6">
                  <ShieldCheck className="h-5 w-5 text-[#A67C00]" />
                  <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#1E2622]">
                    Active Sports &amp; Landmarks
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E5A54]">
                    2 Pickleball Courts, Box Cricket (78&apos; × 138&apos;), Basketball Court,
                    Elevated +1 360° Watchtower, and a landscaped Entrance Arch.
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#D6D0C4] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/nandana/footage/garden-kitchen-pavilion.jpg"
                  alt="Nandana stone-and-teakwood Garden Kitchen pavilion and organic beds"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-6">
                  <Utensils className="h-5 w-5 text-[#A67C00]" />
                  <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#1E2622]">
                    Garden Kitchen
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E5A54]">
                    Organic vegetable beds serving fresh pluck-and-cook food{" "}
                    <strong>complimentary to every visiting family</strong>, whether they buy or not.
                  </p>
                </div>
              </div>
            </div>

            {/* Hard Delivery Timeline Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 rounded-xl border border-[#D6D0C4] bg-white p-6 md:grid-cols-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1B3B2B]" />
                <div>
                  <div className="text-sm font-semibold text-[#1E2622]">
                    2 Months (Jan End) — Model Cottages &amp; Garden Kitchen
                  </div>
                  <p className="mt-1 text-xs text-[#4E5A54]">
                    2 Model Cottages (90&apos; × 100&apos;) ready + Garden Kitchen live for weekend
                    family visits.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A67C00]" />
                <div>
                  <div className="text-sm font-semibold text-[#1E2622]">
                    6–8 Months (Worst-Case) — Full Estate Delivery
                  </div>
                  <p className="mt-1 text-xs text-[#4E5A54]">
                    Full Clubhouse, Sports Amenities, and Buyer Cottages delivered on schedule.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Transparent 3-Tier Pricing & Instant Quote Calculator */}
        <section id="pricing" className="bg-white py-14 lg:py-24">
          <div className="mx-auto max-w-[1200px] space-y-8 px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C00]">
                Transparent Fixed Pricing Policy
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#1E2622] sm:text-4xl">
                Inaugural ₹12,499 / sq. yd. Fixed Pricing
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4E5A54]">
                Zero quality-compromising discounts (maximum ₹200–300/sq. yd. strictly for
                accelerated payment schedules).
              </p>
            </div>

            {/* Rate Ladder Bar */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { rate: "₹12,499", stage: "First 30 Plots (Now)", active: true },
                { rate: "₹12,999", stage: "Next Tranche", active: false },
                { rate: "₹14,000", stage: "Clubhouse Starts", active: false },
                { rate: "₹15,000", stage: "Clubhouse Ready", active: false },
              ].map((step) => (
                <div
                  key={step.rate}
                  className={`rounded-lg border p-4 ${
                    step.active
                      ? "border-[#1B3B2B] bg-[#1B3B2B] text-white"
                      : "border-[#D6D0C4] bg-[#F7F5EF] text-[#1E2622]"
                  }`}
                >
                  <div className="font-[family-name:var(--font-playfair)] text-xl font-semibold tabular-nums">
                    {step.rate}
                  </div>
                  <div className={`mt-1 text-xs ${step.active ? "text-white/80" : "text-[#4E5A54]"}`}>
                    {step.stage}
                  </div>
                </div>
              ))}
            </div>

            <PricingCalculator />
          </div>
        </section>

        {/* Section 8: Reverse-Selection & 3-Tap Conversion Flow */}
        <section id="preview-booking" className="border-y border-[#D6D0C4] bg-[#F7F5EF] py-14 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <ThreeTapQualificationWidget />
          </div>
        </section>

        {/* Section 9: Concise FAQ Accordion */}
        <section className="bg-white py-14 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="mb-8 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C00]">
                Common Questions
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#1E2622]">
                Frequently Asked Questions
              </h2>
            </div>
            <NandanaFaqAccordion />
          </div>
        </section>
      </main>

      {/* Section 10: Footer & Statutory Compliance Block */}
      <footer className="border-t border-[#D6D0C4] bg-[#1B3B2B] py-12 text-xs text-[#F7F5EF]/85">
        <div className="mx-auto max-w-[1200px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-[0.14em] text-white">
                Nandana
              </div>
              <p className="mt-1 text-[#F7F5EF]/75">
                Eadulapally, Nandigama Mandal, Ranga Reddy District, Telangana
              </p>
            </div>
            <div className="flex flex-wrap gap-6">
              <span>Developer: {NANDANA_CONFIG.developerName}</span>
              <span>Contact: {NANDANA_CONFIG.contactPhone}</span>
              <span>Email: {NANDANA_CONFIG.contactEmail}</span>
              <span>Website: {NANDANA_CONFIG.websiteUrl}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[11px] text-[#F7F5EF]/70">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {NANDANA_CONFIG.lpNumber || NANDANA_CONFIG.reraNumber ? (
                <>
                  {NANDANA_CONFIG.lpNumber && <span>LP No.: {NANDANA_CONFIG.lpNumber}</span>}
                  {NANDANA_CONFIG.lpNumber && NANDANA_CONFIG.reraNumber && (
                    <span aria-hidden className="text-white/40">
                      ·
                    </span>
                  )}
                  {NANDANA_CONFIG.reraNumber && (
                    <span>RERA No.: {NANDANA_CONFIG.reraNumber}</span>
                  )}
                </>
              ) : (
                <span>
                  Plot-specific title, NALA &amp; statutory approvals available for review at site
                  advisory
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <span>
                Promoter: One Nine Rezo Private Limited &middot; Eadulapally, 7 km from Shadnagar &middot;
                All pricing and configurations subject to final agreement and statutory approvals.
              </span>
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

      {/* Sticky Bottom Mobile Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#D6D0C4] bg-white/95 p-3 backdrop-blur-md md:hidden">
        <a
          href="#corridor-map"
          className="rounded-md border border-[#1B3B2B] py-2.5 text-center text-xs font-semibold text-[#1B3B2B]"
        >
          Corridor &amp; Drive
        </a>
        <a
          href="#preview-booking"
          className="rounded-md bg-[#1B3B2B] py-2.5 text-center text-xs font-semibold text-white"
        >
          Book Preview
        </a>
      </div>
    </div>
  );
}
