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
import { NandanaExperienceProvider } from "@/components/nandana/NandanaExperienceContext";
import { WeekendStorySection } from "@/components/nandana/WeekendStorySection";
import { SanctuaryMathBuilder } from "@/components/nandana/SanctuaryMathBuilder";
import { VillaShowcaseAndPricing } from "@/components/nandana/VillaShowcaseAndPricing";
import { UnifiedPreviewBooking } from "@/components/nandana/UnifiedPreviewBooking";
import { NandanaQuickAssistant } from "@/components/nandana/NandanaQuickAssistant";
import { StickyWeekendBar } from "@/components/nandana/StickyWeekendBar";
import {
  MorningAudioButton,
  NandanaAmbientAudioProvider,
  SoundscapeSelector,
} from "@/components/nandana/NandanaAmbientAudio";
import { ScrollProgressBar } from "@/components/nandana/ScrollProgressBar";
import { CityVsNandanaVeil } from "@/components/nandana/CityVsNandanaVeil";
import { LivingExperiencesSection } from "@/components/nandana/LivingExperiencesSection";
import {
  InteractiveLayoutAndMap,
  NandanaFaqAccordion,
} from "@/components/nandana/InteractiveLayoutAndMap";

export const metadata: Metadata = {
  title: {
    absolute: "NANDANA — 60-Acre Extended Weekend Villas by One Nine Rezo",
  },
  description:
    "Live a weekend at Nandana — a 60-acre extended weekend villa community by One Nine Rezo at Eadulapally, Shadnagar Corridor. 1,000 sq. yd. standard plots (80/20 split), 1,585+ avenue trees, 36,000 sq. ft. amenities block, and launch land from ₹12,499/sq. yd.",
  openGraph: {
    title: "NANDANA — 60-Acre Extended Weekend Villas by One Nine Rezo",
    description:
      "200 for the house. 800 for everything else. 60-acre compound-walled weekend sanctuary at Eadulapally, Shadnagar Corridor (~55–63 min from Financial District).",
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
  const heroVideoUrl =
    cmsProject?.hero_config?.video_url || process.env.NEXT_PUBLIC_NANDANA_FILM_URL || "";

  const waBrochureUrl =
    "https://wa.me/919581919198?text=Hi%20One%20Nine%20Rezo%20team%2C%20please%20share%20the%20Nandana%20brochure%20and%207-day%20cost%20sheet.";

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
    <NandanaAmbientAudioProvider>
      <NandanaExperienceProvider>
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
          <ScrollProgressBar />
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

            <nav className="hidden items-center gap-6 text-sm font-medium text-[#20272B] md:flex">
              <a href="#weekend-story" className="hover:text-[#0B71A2]">
                48 Hours Here
              </a>
              <a href="#sanctuary-math" className="hover:text-[#0B71A2]">
                Shape &amp; Math
              </a>
              <a href="#amenities" className="hover:text-[#0B71A2]">
                Amenities
              </a>
              <a href="#pricing" className="hover:text-[#0B71A2]">
                Villas
              </a>
              <a href="#corridor-map" className="hover:text-[#0B71A2]">
                Map
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <MorningAudioButton />
              <a
                href="#preview-booking"
                className="rounded-lg bg-[#0B71A2] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#12709D] sm:text-sm"
              >
                Reserve 90-Min Preview
              </a>
            </div>
          </div>
        </header>

        <main id="top">
          {/* Section 1: Hero + Trust Strip */}
          <section className="relative flex min-h-[76vh] items-center overflow-hidden bg-[#223037] text-white">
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
                  "linear-gradient(120deg, rgba(32,39,43,0.9) 0%, rgba(34,48,55,0.72) 55%, rgba(32,39,43,0.48) 100%)",
              }}
            />

            <div className="mount-enter relative z-10 mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
              <div className="max-w-3xl">
                <p className="text-sm font-medium text-[#E6D9D0]">
                  Eadulapally, Shadnagar Corridor · ~55–63 min from Financial District &amp; Wipro Circle
                </p>
                <h1 className="mt-3 font-[family-name:var(--font-exo2)] text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  NANDANA
                  <span className="mt-2 block text-2xl font-medium text-[#E6D9D0] sm:text-3xl">
                    60-Acre Extended Weekend Villas by One Nine Rezo
                  </span>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                  Stay Connected to Nature &amp; Experience the G(olden) Days — 80% open living
                  soil, 20% your private cottage.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#preview-booking"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B71A2] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#12709D]"
                  >
                    Reserve a 90-Min Weekend Preview
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={waBrochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-[#20272B]/70 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#20272B]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Get Brochure &amp; Cost Sheet on WhatsApp
                  </a>
                  <ExplainerFilmModal
                    buttonLabel="Play Explainer Film"
                    videoUrl={heroVideoUrl}
                    buttonClassName="inline-flex items-center gap-2 rounded-lg border border-[#E6D9D0]/50 bg-white px-5 py-3.5 text-sm font-medium text-[#20272B] transition-colors hover:bg-[#F6F1EC]"
                  />
                </div>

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

          {/* Section 2: "What 52 Weekends in Concrete Actually Cost You" (Contrast + Real Math) */}
          <section className="border-b border-[#E6E8EB] bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-[1200px] space-y-10 px-4 sm:px-6">
              <div className="max-w-3xl">
                <p className="text-sm font-medium text-[#0B71A2]">
                  The Real Cost of Waiting
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
                  What 52 Weekends in Concrete Actually Cost You
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Left Card — Status Quo */}
                <div className="rounded-2xl border border-[#E6E8EB] bg-[#F6F7F9] p-6 sm:p-8">
                  <span className="inline-block rounded-md bg-[#E6E8EB] px-3 py-1 text-xs font-semibold text-[#20272B]">
                    Status Quo · What You&apos;re Losing
                  </span>
                  <div className="mt-6 space-y-5">
                    <div>
                      <h3 className="font-[family-name:var(--font-exo2)] text-lg font-semibold text-[#20272B]">
                        The Resort Trap
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5866]">
                        15 weekend getaways/year × ₹20,000 ={" "}
                        <strong className="tabular-nums text-[#20272B]">₹3,00,000/year</strong> (
                        <strong className="tabular-nums text-[#20272B]">₹30 Lakhs in 10 years</strong>)
                        spent on crowded resorts with zero ownership.
                      </p>
                    </div>
                    <div className="border-t border-[#E6E8EB] pt-4">
                      <h3 className="font-[family-name:var(--font-exo2)] text-lg font-semibold text-[#20272B]">
                        The Concrete Trap
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5866]">
                        A ₹1.8–₹2.5 Cr apartment in Gachibowli/Kokapet buys ~2,000 sq. ft. of shared
                        air and <strong className="text-[#20272B]">0 sq. ft. of freehold earth</strong>.
                      </p>
                    </div>
                    <div className="border-t border-[#E6E8EB] pt-4">
                      <h3 className="font-[family-name:var(--font-exo2)] text-lg font-semibold text-[#20272B]">
                        The Maintenance Excuse
                      </h3>
                      <p className="mt-1 text-sm italic text-[#4B5866]">
                        &ldquo;A farmhouse is a headache to maintain.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Card — The Nandana Solution */}
                <div className="rounded-2xl border-2 border-[#0B71A2] bg-[#F6F1EC] p-6 sm:p-8">
                  <span className="inline-block rounded-md bg-[#0B71A2] px-3 py-1 text-xs font-semibold text-white">
                    The Nandana Solution · 60-Acre Turnkey Earth
                  </span>
                  <div className="mt-6 space-y-5">
                    <div>
                      <h3 className="font-[family-name:var(--font-exo2)] text-lg font-semibold text-[#20272B]">
                        Real Freehold Scale
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5866]">
                        <strong className="tabular-nums text-[#20272B]">
                          9,000 sq. ft. (1,000 sq. yd.)
                        </strong>{" "}
                        of freehold land at{" "}
                        <strong className="tabular-nums text-[#0B71A2]">₹12,499/sq. yd. (~₹1.25 Cr)</strong>
                        —or{" "}
                        <strong className="whitespace-nowrap tabular-nums text-[#0B71A2]">
                          From ~₹1.85 Cr
                        </strong>{" "}
                        turnkey with a 2,194.5 sft 3BHK villa and{" "}
                        <strong className="text-[#1B7A58]">80% open living soil</strong>.
                      </p>
                    </div>
                    <div className="border-t border-[#E6D9D0] pt-4">
                      <h3 className="font-[family-name:var(--font-exo2)] text-lg font-semibold text-[#20272B]">
                        Launch Ladder Advantage
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5866]">
                        First 30 plots at{" "}
                        <strong className="tabular-nums text-[#20272B]">₹12,499/sq. yd.</strong> vs.
                        Phase 4 target of{" "}
                        <strong className="tabular-nums text-[#20272B]">₹15,000/sq. yd.</strong> (and
                        Shadnagar&apos;s current median asking rate of ₹22,500/sq. yd.) ={" "}
                        <strong className="tabular-nums text-[#1B7A58]">
                          ₹25.01 Lakhs early-mover advantage
                        </strong>{" "}
                        on 1,000 sq. yd.
                      </p>
                    </div>
                    <div className="border-t border-[#E6D9D0] pt-4">
                      <h3 className="font-[family-name:var(--font-exo2)] text-lg font-semibold text-[#20272B]">
                        Mon–Fri Zero-Headache Estate Care
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5866]">
                        Our team tends the 1,585 trees, plunge pools, and living soil Mon–Fri—you
                        just arrive Friday at 6 PM.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <CityVsNandanaVeil />
            </div>
          </section>

          {/* Six Real Living Experiences Showcase */}
          <LivingExperiencesSection />

          {/* Section 3: "48 Hours at Nandana" Interactive Weekend Story */}
          <WeekendStorySection />

          {/* Section 4: "3 Things a Phone Screen Cannot Show You" (Curiosity Gap) */}
          <section className="border-b border-[#E6E8EB] bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-[1200px] space-y-8 px-4 sm:px-6">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#0B71A2]">Why Families Walk the Land</p>
                <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
                  3 Things a Phone Screen Cannot Show You
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  {
                    num: "01",
                    title: "The Silence 4 km off NH-44",
                    body: "Hear what 60 acres of living canopy sounds like once city traffic disappears.",
                  },
                  {
                    num: "02",
                    title: "The Real Scale of 800 Sq. Yd. Open Earth",
                    body: "Numbers look small on a screen—stand inside a 90' × 100' plot to feel the breeze and sightlines.",
                  },
                  {
                    num: "03",
                    title: "Live Ecosystem Proof",
                    body: "See the real Kadamba entry, Heritage Banyan node, and active neighborhood (20+ school buses, 10–20 min Zomato/MedPlus access) firsthand.",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl border border-[#E6E8EB] bg-[#F6F7F9] p-6"
                  >
                    <span className="font-[family-name:var(--font-exo2)] text-xs font-semibold text-[#0B71A2]">
                      {item.num}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-exo2)] text-lg font-semibold text-[#20272B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5866]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 5: 1,000 Sq. Yd. Concept + Upgraded "Shape Your Sanctuary & See the Real Math" */}
          <section id="sanctuary-math" className="scroll-mt-20 border-b border-[#E6D9D0] bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-[1200px] space-y-12 px-4 sm:px-6">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-6">
                  <p className="text-sm font-medium text-[#1B7A58]">
                    The 1,000 Sq. Yd. Concept · ~218–222 Plots Across 60 Acres
                  </p>
                  <h2 className="font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
                    200 for the House. 800 for Everything Else.
                  </h2>
                  <p className="text-base leading-relaxed text-[#4B5866]">
                    On a standard <strong>1,000 sq. yd. (90&apos; × 100&apos;)</strong> plot,{" "}
                    <strong>80% open green (80/20 split)</strong> remains living soil, plantation,
                    and kitchen gardens — paired with select <strong>666.66 sq. yd.</strong>{" "}
                    mid-size and <strong>400 sq. yd.</strong> entry options.
                  </p>

                  <div className="rounded-xl border border-[#E6D9D0] bg-[#F6F1EC] p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0B71A2]">
                      <Utensils className="h-4 w-4" />
                      NRI &amp; Weekend Living — 2-Day Turnkey Sanctuary
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5866]">
                      Our on-site estate team tends your orchards and kitchen beds Monday to Friday
                      so your family arrives Friday evening to fresh produce, clean plunge-pool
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

              <SanctuaryMathBuilder />
            </div>
          </section>

          {/* Section 6A: Verified Landscape & Ecology Showcase (Sumanjali Masterplan) */}
          <section id="ecology" className="scroll-mt-20 border-b border-[#E6E8EB] bg-[#F6F7F9] py-16 lg:py-24">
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
                <article className="rounded-xl border border-[#E6E8EB] bg-white p-6">
                  <Trees className="h-5 w-5 text-[#1B7A58]" />
                  <div className="mt-4 font-[family-name:var(--font-exo2)] text-2xl font-semibold tabular-nums text-[#20272B]">
                    1,585 Avenue &amp; Median Trees
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5866]">
                    6–10 ft mature saplings: 110 <em>Kadamba</em> entry boulevard trees, 100 tropical
                    median trees, and 1,375 trees across 7 themed flowering and canopy lanes.
                  </p>
                </article>

                <article className="rounded-xl border border-[#E6E8EB] bg-white p-6">
                  <Leaf className="h-5 w-5 text-[#1B7A58]" />
                  <div className="mt-4 font-[family-name:var(--font-exo2)] text-2xl font-semibold tabular-nums text-[#20272B]">
                    2,487 Entry-Stretch Shrubs
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5866]">
                    Dense layered plantings of <em>Spider Lily</em>, <em>Bougainvillea</em>,{" "}
                    <em>Torch Ginger</em>, and <em>Eugenia</em> framing the arrival corridor.
                  </p>
                </article>

                <article className="rounded-xl border border-[#E6E8EB] bg-white p-6">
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

          {/* Section 6B: Clubhouse & 36,000 Sq. Ft. Amenities Gallery */}
          <section id="amenities" className="scroll-mt-20 border-b border-[#E6D9D0] bg-[#F6F1EC] py-16 lg:py-24">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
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
                <SoundscapeSelector />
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

          {/* Section 6C: Villa Configurations & Transparent Pricing */}
          <section id="pricing" className="scroll-mt-20 border-b border-[#E6E8EB] bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-[1200px] space-y-10 px-4 sm:px-6">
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
            </div>
          </section>

          {/* Section 6D: Zero-API-Cost Interactive Connectivity Map */}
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

          {/* Section 7: SINGLE MERGED Conversion Destination */}
          <section id="preview-booking" className="scroll-mt-20 border-b border-[#E6E8EB] bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
              <UnifiedPreviewBooking />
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

        {/* Footer & Statutory Compliance Block (with pb-24 clearance for floating UI) */}
        <footer className="border-t border-[#E6E8EB] bg-[#20272B] pb-24 pt-12 text-xs text-white/85 md:pb-16">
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
                  <a href="tel:+919581919198" className="underline-offset-2 hover:text-white hover:underline">
                    +91 95819 19198
                  </a>{" "}
                  |{" "}
                  <a href="tel:+919581951919" className="underline-offset-2 hover:text-white hover:underline">
                    +91 95819 51919
                  </a>
                </span>
                <span>
                  Email:{" "}
                  <a href="mailto:info@oneninerezo.com" className="underline-offset-2 hover:text-white hover:underline">
                    info@oneninerezo.com
                  </a>{" "}
                  |{" "}
                  <a href="mailto:sales@oneninerezo.com" className="underline-offset-2 hover:text-white hover:underline">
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

        {/* Subtle Sticky Preview Bar & Quick Guide (Auto-hidden at #preview-booking & footer) */}
        <StickyWeekendBar />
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
            Reserve Slot
          </a>
        </div>
      </div>
      </NandanaExperienceProvider>
    </NandanaAmbientAudioProvider>
  );
}
