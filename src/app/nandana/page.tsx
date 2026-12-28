import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { getProjectBySlug } from "@/lib/data/cms-queries";
import { brochureLink } from "@/lib/nandana/brochure";
import { getNandanaContent } from "@/lib/site-content/store";
import { photoSrc } from "@/lib/site-content/photo";
import { NandanaContentProvider } from "@/components/nandana/content";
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

export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getNandanaContent();
  return {
    title: { absolute: search.title },
    description: search.description,
    alternates: { canonical: "https://www.oneninerezo.com/nandana" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "One Nine Rezo — NANDANA",
      url: "https://www.oneninerezo.com/nandana",
      title: search.shareTitle,
      description: search.shareDescription,
      images: [photoSrc(search.shareImage, "w")],
    },
    other: {
      "geo.region": "IN-TG",
      "geo.placename": "Eadulapally, Nandigama Mandal, Shadnagar, Ranga Reddy, Telangana",
      "geo.position": "17.1012;78.2155",
    },
  };
}

export const dynamic = "force-dynamic";

export default async function NandanaLandingPage() {
  const cmsProject = await getProjectBySlug("nandana", true);
  const content = await getNandanaContent();
  const { header, contact, planting, tabs, footer } = content;
  const heroVideoUrl =
    cmsProject?.hero_config?.video_url || process.env.NEXT_PUBLIC_NANDANA_FILM_URL || "";
  const filmVideoUrl = cmsProject?.videos?.[0]?.url || heroVideoUrl;
  // The address itself stays on the server until a visitor leaves their details.
  const hasBrochure = Boolean(brochureLink(cmsProject));
  const telephone = contact.phone.replace(/[^\d+]/g, "");

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.oneninerezo.com/#organization",
        name: "One Nine Rezo Private Limited",
        url: "https://www.oneninerezo.com",
        telephone,
        email: contact.email,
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
          price: String(content.price.ratePerSqYd),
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
    <NandanaContentProvider content={content}>
    <NandanaAmbientAudioProvider>
      <NandanaExperienceProvider>
        <div className="min-h-screen overflow-x-clip bg-[#F8F8F4] text-[#14231B]">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph).replace(/</g, "\\u003c") }}
          />

          <NandanaHeader />

          <main>
            {/* Chapter 1: Full-Bleed 100svh Cinema Hero */}
            <NandanaHeroStage heroVideoUrl={heroVideoUrl} filmVideoUrl={filmVideoUrl} hasBrochure={hasBrochure} />

            {/* The question, then one weekend full screen */}
            <NandanaWeekendDoor />

            {/* Everything about the estate, one topic at a time */}
            <NandanaExplore
              panels={[
                {
                  id: "gallery",
                  label: tabs.estate,
                  node: (
                    <>
                      <EstateWalk />
                      <EstateFilms videos={cmsProject?.videos} />
                    </>
                  ),
                },
                {
                  id: "earth",
                  label: tabs.plot,
                  cover: tabs.plotPhoto,
                  node: <LivingEarthExplorer />,
                },
                {
                  id: "planted",
                  label: tabs.planting,
                  cover: tabs.plantingPhoto,
                  node: (
                    <section
                      id="planted"
                      data-cms-section="planted"
                      className={`bg-[#F8F8F4] ${sectionPad}`}
                    >
                      <div className={wrap}>
                        <h2 className={h2}>{planting.title}</h2>
        
                        <div className="-mx-5 mt-10 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
                          {planting.cards.map((card, i) => (
                            <article key={i} className="w-[82%] shrink-0 snap-start md:w-auto">
                              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                                <Image src={photoSrc(card.photo, "w")} alt={card.photoDescription} fill unoptimized className="object-cover" />
                              </div>
                              <h3 className={`mt-4 ${h3}`}>{card.title}</h3>
                              <p className={`mt-2 ${bodyText}`}>{card.text}</p>
                            </article>
                          ))}
                        </div>
                        <p className="mt-6 border-t border-[#14231B]/12 pt-3 text-xs text-[#5A6A61]">
                          {planting.note}
                        </p>
                      </div>
                    </section>
                  ),
                },
                { id: "value", label: tabs.price, cover: tabs.pricePhoto, node: <BudgetDealRealizer /> },
                {
                  id: "connected",
                  label: tabs.location,
                  cover: tabs.locationPhoto,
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
            <UnifiedPreviewBooking hasBrochure={hasBrochure} />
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
                    src={photoSrc(header.logo, "w")}
                    alt="NANDANA by One Nine Rezo"
                    width={168}
                    height={48}
                    unoptimized
                    className="h-12 w-auto object-contain"
                  />
                  <p className="mt-2 leading-relaxed">
                    {footer.presentedBy.split(/(One Nine Rezo Private Limited)/).map((part, i) =>
                      i % 2 ? <strong key={i}>{part}</strong> : part
                    )}
                  </p>
                </div>

                <div>
                  <div className="mb-1.5 font-bold text-[#101C16]">{footer.officeTitle}</div>
                  <p className="m-0 leading-relaxed">
                    {footer.address} ·{" "}
                    <a href={`tel:${telephone}`} className="inline-block py-1.5 font-semibold hover:text-[#0B71A2]">
                      {contact.phone}
                    </a>{" "}
                    ·{" "}
                    <a href={`mailto:${contact.email}`} className="inline-block py-1.5 font-semibold hover:text-[#0B71A2]">
                      {contact.email}
                    </a>
                  </p>
                </div>

                <div>
                  <div className="mb-1.5 font-bold text-[#101C16]">{footer.disclosuresTitle}</div>
                  <p className="m-0 text-xs leading-relaxed text-[#4A5F54]">{footer.disclosure}</p>
                </div>
              </div>
            </div>
          </footer>

          <StickyWeekendBar />
          <NandanaQuickAssistant />
        </div>
      </NandanaExperienceProvider>
    </NandanaAmbientAudioProvider>
    </NandanaContentProvider>
  );
}
