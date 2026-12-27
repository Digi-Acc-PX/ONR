import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { getProjectBySlug } from "@/lib/data/cms-queries";
import { bodyText, h2, h3, sectionPad, wrap } from "@/components/nandana/ui";
import { NandanaAmbientAudioProvider } from "@/components/nandana/NandanaAmbientAudio";
import { NandanaExperienceProvider } from "@/components/nandana/NandanaExperienceContext";
import { NandanaHeader } from "@/components/nandana/NandanaHeader";
import { NandanaHeroStage } from "@/components/nandana/NandanaHeroStage";
import { NandanaWeekendDoor } from "@/components/nandana/NandanaWeekendDoor";
import { NandanaExplore } from "@/components/nandana/NandanaExplore";
import { LivingEarthExplorer } from "@/components/nandana/LivingEarthExplorer";
import { BudgetDealRealizer } from "@/components/nandana/BudgetDealRealizer";
import { ConnectedCountrysideMap } from "@/components/nandana/ConnectedCountrysideMap";
import { EstateWalk } from "@/components/nandana/EstateWalk";
import { EstateFilms } from "@/components/nandana/EstateFilms";
import { DriveDown } from "@/components/nandana/DriveDown";
import { UnifiedPreviewBooking } from "@/components/nandana/UnifiedPreviewBooking";
import { StickyWeekendBar } from "@/components/nandana/StickyWeekendBar";
import { NandanaQuickAssistant } from "@/components/nandana/NandanaQuickAssistant";

export const metadata: Metadata = {
  title: {
    absolute:
      "NANDANA by One Nine Rezo — 60-Acre Low-Density Weekend Cottage Plots Near Hyderabad (Shadnagar)",
  },
  description:
    "Experience NANDANA at Eadulapally, 4 km off NH-44 near Shadnagar, Hyderabad. 60-acre walled weekend estate with ~4 cottages per acre, 80% open living earth, 1,585 avenue trees, 1,000 sq. yd. plots from ₹12,499/sq. yd. (first 30 plots), Swiggy & hospital minutes away.",
  alternates: {
    canonical: "https://www.oneninerezo.com/nandana",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "One Nine Rezo — NANDANA",
    url: "https://www.oneninerezo.com/nandana",
    title: "NANDANA — Stay Rooted in Nature. Relive the G(olden) Days.",
    description:
      "60-acre connected countryside weekend estate near Shadnagar, Hyderabad. ~4 cottages/acre, 80% open earth, barefoot soil, native gardens & everyday city convenience.",
    images: ["/media/nandana/hero-entrance.jpg"],
  },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Eadulapally, Nandigama Mandal, Shadnagar, Ranga Reddy, Telangana",
    "geo.position": "17.1012;78.2155",
  },
};

export const dynamic = "force-dynamic";

const PLANTED_CARDS = [
  {
    image: "/media/nandana/lib/boulevard-w.jpg",
    alt: "Jacaranda and canopy trees lining the boulevard",
    title: "1,585 avenue and median trees",
    copy: "6–10 ft mature saplings: 110 Kadamba entry boulevard trees, 100 tropical median trees, and 1,375 trees across 7 themed flowering and canopy lanes.",
  },
  {
    image: "/media/nandana/lib/gate-w.jpg",
    alt: "Layered shrubs around the entry gateway",
    title: "2,487 shrubs along the entry",
    copy: "Dense layered plantings of Spider Lily, Bougainvillea, Torch Ginger, and Eugenia framing the 50 ft arrival corridor.",
  },
  {
    image: "/media/nandana/lib/lane-w.jpg",
    alt: "A planted internal lane",
    title: "Heritage Banyan and rainwater pits",
    copy: "A preserved Heritage Banyan is the focal point, with rainwater harvesting pits along the internal lanes.",
  },
];

export default async function NandanaLandingPage() {
  const cmsProject = await getProjectBySlug("nandana", true);
  const heroImage = cmsProject?.hero_config?.image || "/media/nandana/hero-entrance.jpg";
  const heroVideoUrl =
    cmsProject?.hero_config?.video_url || process.env.NEXT_PUBLIC_NANDANA_FILM_URL || "";
  const heroHeadline = cmsProject?.hero_config?.headline || "";
  const heroSubheadline = cmsProject?.hero_config?.subheadline || "";
  const cmsGallery = cmsProject?.gallery || [];
  const filmVideoUrl = cmsProject?.videos?.[0]?.url || heroVideoUrl;
  const logoUrl = cmsProject?.microsite_branding?.logo_url || "/media/nandana/nandana-logo.png";

  // A picture uploaded in the CMS wins; the ones the site shipped with do not.
  const uploaded = (url?: string) => (url && !url.startsWith("/media/nandana/") ? url : "");
  const plantedCards = [
    { ...PLANTED_CARDS[0], image: uploaded(cmsGallery[3]?.url) || PLANTED_CARDS[0].image },
    { ...PLANTED_CARDS[1], image: uploaded(cmsGallery[4]?.url) || PLANTED_CARDS[1].image },
    { ...PLANTED_CARDS[2], image: uploaded(cmsGallery[6]?.url) || PLANTED_CARDS[2].image },
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.oneninerezo.com/#organization",
        name: "One Nine Rezo Private Limited",
        url: "https://www.oneninerezo.com",
        telephone: "+91-95819-19198",
        email: "nandana@oneninerezo.com",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Unit 109, Block-B, First Floor, Asian Sun City, Behind AMB Mall, Kothaguda X Road, Kondapur",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          postalCode: "500084",
          addressCountry: "IN",
        },
      },
      {
        "@type": "RealEstateListing",
        "@id": "https://www.oneninerezo.com/nandana#listing",
        name: "NANDANA — An Extended Home for a Weekend",
        url: "https://www.oneninerezo.com/nandana",
        description:
          "60-acre low-density walled weekend estate in Eadulapally, 4 km off NH-44 near Shadnagar, Hyderabad, with 221 mapped plots (~4 cottages per acre), 80% open living earth, 1,585 avenue trees, 2,487 entry shrubs, preserved Heritage Banyan node, and a planned 36,000 sq. ft. clubhouse with bio-pool and Garden Kitchen.",
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "12499",
          unitText: "per sq. yd. (Inaugural first 30 plots; plot cost only; optional cottage separate)",
          availability: "https://schema.org/PreOrder",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 17.1012,
          longitude: 78.2155,
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.oneninerezo.com/nandana#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "How is NANDANA different from a traditional farmhouse far outside Hyderabad?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "NANDANA sits at Eadulapally, 4 km off NH-44 near Shadnagar—10 min from Symbiosis University, 13 min from Shadnagar Government Hospital, 19 min from Kanha Shanti Vanam, and minutes from Shadnagar Town with active Swiggy delivery and pharmacies.",
            },
          },
          {
            "@type": "Question",
            name: "What is the 80/20 Earth and Cottage philosophy at NANDANA?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "On a 1,000 sq. yd. example plot, roughly 80% (~800 sq. yd.) is open living earth for gardens, orchards, lawns, Isuka Tinnelu sand pits, or native cows and hens, while ~20% (~200 sq. yd.) fits an optional cottage built on your own timeline.",
            },
          },
          {
            "@type": "Question",
            name: "How does NANDANA compare to a ₹5 Cr city gated villa in Hyderabad?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Typical ₹4–5+ Cr city gated villas sit on ~250–320 sq. yd. with 10–14+ homes per acre. NANDANA offers ~4 cottages per acre across 60 acres with inaugural plot pricing of ₹12,499/sq. yd. (~₹1.25 Cr for 1,000 sq. yd. plot; optional cottage separate).",
            },
          },
        ],
      },
    ],
  };

  return (
    <NandanaAmbientAudioProvider>
      <NandanaExperienceProvider>
        <div className="min-h-screen overflow-x-clip bg-[#F8F8F4] text-[#14231B]">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
          />

          <NandanaHeader logoUrl={logoUrl} />

          <main>
            {/* Chapter 1: Full-Bleed 100svh Cinema Hero */}
            <NandanaHeroStage
              heroImage={heroImage}
              heroVideoUrl={heroVideoUrl}
              headline={heroHeadline}
              subheadline={heroSubheadline}
              filmVideoUrl={filmVideoUrl}
            />

            {/* The question, then one weekend full screen */}
            <NandanaWeekendDoor />

            {/* Everything about the estate, one topic at a time */}
            <NandanaExplore
              panels={[
                {
                  id: "gallery",
                  label: "Estate",
                  node: (
                    <>
                      <EstateWalk />
                      <EstateFilms videos={cmsProject?.videos} />
                    </>
                  ),
                },
                {
                  id: "earth",
                  label: "Your plot",
                  cover: "plot",
                  node: <LivingEarthExplorer plotImage="/media/nandana/plot-top-view-1000.jpg" />,
                },
                {
                  id: "planted",
                  label: "Planting",
                  cover: "boulevard",
                  node: (
                    <section
                      id="planted"
                      data-cms-section="planted"
                      className={`bg-[#F8F8F4] ${sectionPad}`}
                    >
                      <div className={wrap}>
                        <h2 className={h2}>Planted from day one</h2>
        
                        <div className="-mx-5 mt-10 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
                          {plantedCards.map((card) => (
                            <article key={card.title} className="w-[82%] shrink-0 snap-start md:w-auto">
                              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                                <Image src={card.image} alt={card.alt} fill unoptimized className="object-cover" />
                              </div>
                              <h3 className={`mt-4 ${h3}`}>{card.title}</h3>
                              <p className={`mt-2 ${bodyText}`}>{card.copy}</p>
                            </article>
                          ))}
                        </div>
                        <p className="mt-6 border-t border-[#14231B]/12 pt-3 text-xs text-[#5A6A61]">
                          Quantities from the Sumanjali Landscape bill of quantities.
                        </p>
                      </div>
                    </section>
                  ),
                },
                { id: "value", label: "Price", cover: "cottage-west", node: <BudgetDealRealizer /> },
                {
                  id: "connected",
                  label: "Location",
                  cover: "drive-nh44",
                  node: (
                    <>
                      <ConnectedCountrysideMap />
                      <DriveDown />
                    </>
                  ),
                  lazy: true,
                },
              ]}
            />

            {/* Chapter 10: 90-Minute Zero-Pressure Garden Kitchen Preview */}
            <UnifiedPreviewBooking />
          </main>

          {/* Footer */}
          <footer
            id="nandana-footer"
            className="bg-[#EEF0EA] pb-28 pt-12 text-sm text-[#3C4C43] md:pb-14"
          >
            <div className={wrap}>
              <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
                <div>
                  <Image
                    src={logoUrl}
                    alt="NANDANA by One Nine Rezo"
                    width={168}
                    height={48}
                    unoptimized
                    className="h-12 w-auto object-contain"
                  />
                  <p className="mt-2 leading-relaxed">
                    Presented by <strong>One Nine Rezo Private Limited</strong>, led by Kranthi
                    Kurapati.
                  </p>
                </div>

                <div>
                  <div className="mb-1.5 font-bold text-[#101C16]">Corporate Office</div>
                  <p className="m-0 leading-relaxed">
                    Unit 109, Block-B, First Floor, Asian Sun City, Behind AMB Mall, Kothaguda X
                    Road, Kondapur, Hyderabad 500084 ·{" "}
                    <a href="tel:+919581919198" className="inline-block py-1.5 font-semibold hover:text-[#0B71A2]">
                      +91 95819 19198
                    </a>{" "}
                    ·{" "}
                    <a
                      href="mailto:nandana@oneninerezo.com"
                      className="inline-block py-1.5 font-semibold hover:text-[#0B71A2]"
                    >
                      nandana@oneninerezo.com
                    </a>
                  </p>
                </div>

                <div>
                  <div className="mb-1.5 font-bold text-[#101C16]">Disclosures</div>
                  <p className="m-0 text-xs leading-relaxed text-[#4A5F54]">
                    Plot ownership is independent of optional cottage construction. TG RERA &amp;
                    LP approvals in process (Expression of Interest / Private Preview). Pictures
                    on this page are artist&rsquo;s impressions.
                  </p>
                </div>
              </div>
            </div>
          </footer>

          <StickyWeekendBar />
          <NandanaQuickAssistant />
        </div>
      </NandanaExperienceProvider>
    </NandanaAmbientAudioProvider>
  );
}
