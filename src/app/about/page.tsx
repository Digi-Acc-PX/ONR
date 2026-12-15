import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
  Trees,
} from "lucide-react";
import { getGlobalSettings, getPageBySlug } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { BlockRenderer } from "@/components/public/BlockRenderer";

export const metadata = {
  title: "About One Nine Rezo | Real Estate Developer in Hyderabad",
  description:
    "One Nine Rezo Private Limited is a Hyderabad-based real estate developer focused on clean-title land, honest architecture, and living environments designed for generations.",
};

const PILLARS = [
  {
    title: "Clean Legal Title First",
    description:
      "Every parcel undergoes rigorous title, zoning, and statutory due diligence before planning or presentation begins.",
  },
  {
    title: "Thoughtful Masterplanning & 80/20 Living",
    description:
      "Low-density layouts that prioritise natural daylight, cross-ventilation, living soil, and open green reserves.",
  },
  {
    title: "Transparent Role Disclosures",
    description:
      "We clearly state whether One Nine Rezo is the developer and promoter or presenting an independent partner community.",
  },
  {
    title: "Enduring Construction & Delivery",
    description:
      "Disciplined engineering, durable material specifications, and accountable execution milestones across every site.",
  },
  {
    title: "Strategic Hyderabad Corridors",
    description:
      "Focused selectively on high-livability West and South Hyderabad corridors including Kondapur, Kollur, Isnapur, and Shadnagar.",
  },
  {
    title: "Long-Term Community Stewardship",
    description:
      "Designing estates and residences that remain welcoming, functional, and proud places to live decades after handover.",
  },
];

const PORTFOLIO_SNAPSHOT = [
  {
    name: "Nandana",
    role: "Flagship Community · Executed & Presented by One Nine Rezo",
    location: "Eadulapally, 7 km from Shadnagar",
    details: "60-acre gated weekend cottage estate · 80/20 Earth-to-Cottage living.",
    image: "/projects/nandana/footage/hero-morning-sky.jpg",
    href: "/nandana",
  },
  {
    name: "Bollineni's MyCasa",
    role: "Signature Presentation · Presented by One Nine Rezo",
    location: "Isnapur, NH-65 · Near ORR Exit 3",
    details: "37.9 acres · 391 Phase-1 G+2 triplex villas · TG-RERA: P01100009381.",
    image: "/projects/mycasa/street.jpg",
    href: "/projects/bollinenis-mycasa",
  },
  {
    name: "Vajra Residences & Villas",
    role: "Signature Presentation · Presented by One Nine Rezo",
    location: "Mallampet ORR Exit, Hyderabad",
    details: "60–70 residential apartments alongside Vajra Villas · Active Inventory.",
    image: "/projects/mycasa/gardens.jpg",
    href: "/projects/vajra-residences-and-villas",
  },
  {
    name: "Vasavi Enclave",
    role: "Signature Presentation · Presented by One Nine Rezo",
    location: "Pragathi Nagar, Kukatpally",
    details: "10 exclusive 1,250 sq. ft 2 BHK residences · ₹80 Lakhs onwards.",
    image: "/projects/nandana/footage/private-plunge-pool.jpg",
    href: "/projects/vasavi-enclave",
  },
];

export default async function AboutPage() {
  const [settings, cmsPage] = await Promise.all([getGlobalSettings(), getPageBySlug("about")]);

  const heroEyebrow = cmsPage?.hero_config?.eyebrow || "About One Nine Rezo";
  const heroHeadline =
    cmsPage?.hero_config?.headline || "Building Confidence. Delivering Homes.";
  const heroDescription =
    cmsPage?.hero_config?.description ||
    "A Hyderabad real estate developer committed to clean-title land, honest architecture, and living environments designed for generations.";
  const rawHeroImg = cmsPage?.hero_config?.image || "";
  const heroImage =
    rawHeroImg && !rawHeroImg.includes("placeholder")
      ? rawHeroImg
      : "/projects/nandana/footage/hero-morning-sky.jpg";

  const sections = cmsPage?.sections || [];
  const visionBlock = sections.find(
    (s) => s.id === "about-vision" || s.title?.toLowerCase().includes("vision")
  );
  const founderBlock = sections.find(
    (s) => s.type === "founder_message" || s.id === "about-leadership"
  );

  const visionTitle =
    visionBlock?.title || "Building Beyond Today. Nature-Connected Living.";
  const visionEyebrow = visionBlock?.subtitle || "Our Vision";
  const visionBody =
    visionBlock?.body ||
    "We believe contemporary residential spaces should not isolate people from nature. Our vision centres on tree-lined streets, breathable layouts, natural light, and serene outdoor living spaces across Hyderabad and its emerging green corridors.";
  const visionImage =
    visionBlock?.image && !visionBlock.image.includes("placeholder")
      ? visionBlock.image
      : "/projects/nandana/footage/veranda-morning.jpg";

  const isLegacyFounder = founderBlock?.id === "about-2";
  const founderName =
    founderBlock?.title && !isLegacyFounder ? founderBlock.title : "Kranthi Kurapati";
  const founderRole =
    founderBlock?.subtitle && !isLegacyFounder ? founderBlock.subtitle : "Founder & Director";
  const founderBio =
    founderBlock?.body && !isLegacyFounder
      ? founderBlock.body
      : "Leads land acquisition, masterplanning direction, landowner structuring, and long-term community delivery across One Nine Rezo's Hyderabad developments.";
  const founderQuote =
    founderBlock?.ctaLabel && !isLegacyFounder
      ? founderBlock.ctaLabel
      : "At One Nine Rezo, we build developments that stay relevant for decades — rooted in clean title, honest architecture, and thoughtful human spaces.";
  const founderImage =
    founderBlock?.image && !founderBlock.image.includes("placeholder")
      ? founderBlock.image
      : "/projects/nandana/footage/veranda-morning.jpg";

  const customSections = sections.filter(
    (s) =>
      s.id !== "about-1" &&
      s.id !== "about-2" &&
      s.id !== visionBlock?.id &&
      s.id !== founderBlock?.id
  );

  const corporationSchema = {
    "@context": "https://schema.org",
    "@type": "Corporation",
    name: "One Nine Rezo Private Limited",
    url: "https://www.oneninerezo.com",
    foundingDate: "2024-06-20",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Unit 109, Block-B, First Floor, Asian Sun City, Behind Sarath City Capital Mall (AMB Mall), Kothaguda X Road, Kondapur",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500084",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-95819-19198",
      email: "info@oneninerezo.com",
      contactType: "customer service",
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[var(--onr-dark-text)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(corporationSchema) }}
      />
      <Navbar settings={settings} />

      <main className="flex-1">
        {/* Section 1: Editorial Hero */}
        <section
          data-cms-section="hero"
          className={`relative overflow-hidden border-b border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] ${
            cmsPage?.hero_config?.imagePosition === "top" ? "py-14 lg:py-20" : "py-16 lg:py-24"
          }`}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div
              className={
                cmsPage?.hero_config?.imagePosition === "top"
                  ? "order-2 lg:col-span-12"
                  : cmsPage?.hero_config?.imagePosition === "left"
                  ? "lg:col-span-6 lg:order-2"
                  : "lg:col-span-6"
              }
            >
              <p
                data-cms-field="hero.eyebrow"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--onr-deep-blue)]"
              >
                {heroEyebrow}
              </p>
              <h1
                data-cms-field="hero.headline"
                className="font-heading mt-3 text-4xl font-semibold tracking-tight text-[var(--onr-dark-text)] sm:text-5xl"
              >
                {heroHeadline}
              </h1>
              <p
                data-cms-field="hero.description"
                className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)] sm:text-lg"
              >
                {heroDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/projects" className="btn btn-solid">
                  Explore Our Developments
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn btn-line">
                  Visit Kondapur HQ
                </Link>
              </div>
            </div>
            <div
              className={
                cmsPage?.hero_config?.imagePosition === "top"
                  ? "order-1 lg:col-span-12"
                  : cmsPage?.hero_config?.imagePosition === "left"
                  ? "lg:col-span-6 lg:order-1"
                  : "lg:col-span-6"
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-cms-field="hero.image"
                src={heroImage}
                alt="Nandana 60-acre living estate by One Nine Rezo"
                style={{
                  width: cmsPage?.hero_config?.imageScale
                    ? `${cmsPage.hero_config.imageScale}%`
                    : undefined,
                  height: cmsPage?.hero_config?.imageHeight
                    ? `${cmsPage.hero_config.imageHeight}px`
                    : undefined,
                  objectPosition: cmsPage?.hero_config?.imageFocal || undefined,
                }}
                className={`mx-auto w-full rounded-2xl border border-[var(--onr-hairline)] object-cover shadow-lg ${
                  cmsPage?.hero_config?.imageHeight ? "" : "aspect-[16/10]"
                }`}
              />
            </div>
          </div>
        </section>

        {/* Section 1B: Our Vision (Merged from /vision, editable in /admin/pages) */}
        <section
          id="vision"
          data-cms-section={visionBlock?.id || "about-vision"}
          className={`border-b border-[var(--onr-hairline)] bg-white ${
            visionBlock?.sectionHeight === "compact"
              ? "py-10"
              : visionBlock?.sectionHeight === "tall"
              ? "py-24 lg:py-28"
              : "py-16 lg:py-20"
          }`}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div
              className={
                visionBlock?.imagePosition === "top"
                  ? "order-2 lg:col-span-12"
                  : visionBlock?.imagePosition === "left"
                  ? "lg:col-span-6 lg:order-2"
                  : "lg:col-span-6"
              }
            >
              <p
                data-cms-field={`section:${visionBlock?.id || "about-vision"}.subtitle`}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-nature-green)]"
              >
                {visionEyebrow}
              </p>
              <h2
                data-cms-field={`section:${visionBlock?.id || "about-vision"}.title`}
                className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl"
              >
                {visionTitle}
              </h2>
              <p
                data-cms-field={`section:${visionBlock?.id || "about-vision"}.body`}
                className="mt-5 whitespace-pre-line text-base leading-relaxed text-[var(--onr-secondary-text)]"
              >
                {visionBody}
              </p>
            </div>
            <div
              className={
                visionBlock?.imagePosition === "top"
                  ? "order-1 lg:col-span-12"
                  : visionBlock?.imagePosition === "left"
                  ? "lg:col-span-6 lg:order-1"
                  : "lg:col-span-6"
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-cms-field={`section:${visionBlock?.id || "about-vision"}.image`}
                src={visionImage}
                alt={visionTitle}
                style={{
                  width: visionBlock?.imageScale ? `${visionBlock.imageScale}%` : undefined,
                  height: visionBlock?.imageHeight ? `${visionBlock.imageHeight}px` : undefined,
                  objectPosition: visionBlock?.imageFocal || undefined,
                }}
                className={`mx-auto w-full rounded-2xl border border-[var(--onr-hairline)] object-cover shadow-md ${
                  visionBlock?.imageHeight ? "" : "aspect-[16/10]"
                }`}
              />
            </div>
          </div>
        </section>

        {/* Section 2: Company Story & Corporate Identity */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                Company Story
              </p>
              <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]">
                Selective Developments, Grounded in Accountability
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                One Nine Rezo Private Limited was established in Hyderabad with a clear conviction:
                meaningful real estate does not come from chasing volume—it comes from choosing the
                right land, planning every detail around human wellbeing, and standing behind every
                promise made to buyers, landowners, and capital partners.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                Whether executing our flagship 60-acre weekend cottage estate at Nandana or
                presenting select partner communities such as Bollineni&apos;s MyCasa, Vajra
                Residences &amp; Villas, and Vasavi Enclave, we maintain unambiguous transparency on
                project roles, statutory registrations, and site realities.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                  <Building2 className="h-4 w-4" />
                  Verified Corporate Identity
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[var(--onr-hairline)] pb-2.5">
                    <dt className="text-[var(--onr-secondary-text)]">Legal Name</dt>
                    <dd className="text-right font-semibold">One Nine Rezo Private Limited</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[var(--onr-hairline)] pb-2.5">
                    <dt className="text-[var(--onr-secondary-text)]">Incorporated</dt>
                    <dd className="text-right font-medium">June 20, 2024 (RoC Hyderabad)</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[var(--onr-hairline)] pb-2.5">
                    <dt className="text-[var(--onr-secondary-text)]">Corporate Status</dt>
                    <dd className="text-right font-semibold text-[#1B3B2B]">Active</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--onr-secondary-text)]">Director (Statutory)</dt>
                    <dd className="mt-0.5 text-xs font-medium text-[var(--onr-dark-text)]">
                      Kurapati Kranti Kumar Raju · DIN: 10209539
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--onr-secondary-text)]">Headquarters</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[var(--onr-dark-text)]">
                      Unit 109, Block-B, First Floor, Asian Sun City, Behind Sarath City Capital
                      Mall (AMB Mall), Kothaguda X Road, Kondapur, Hyderabad 500084
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Our Philosophy & Core Pillars (3x2 Grid) */}
        <section className="border-y border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                Our Philosophy
              </p>
              <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]">
                Six Principles That Guide Every Acre
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[var(--onr-hairline)] bg-white p-6"
                >
                  <span className="text-xs font-semibold tracking-widest text-[var(--onr-deep-blue)]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading mt-2 text-lg font-semibold text-[var(--onr-dark-text)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Leadership */}
        <section
          data-cms-section={founderBlock?.id || "about-leadership"}
          className={
            founderBlock?.sectionHeight === "compact"
              ? "py-10"
              : founderBlock?.sectionHeight === "tall"
              ? "py-24 lg:py-28"
              : "py-16 lg:py-20"
          }
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                Leadership
              </p>
              <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]">
                Founder &amp; Director
              </h2>
            </div>

            <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-6 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                <div
                  className={
                    founderBlock?.imagePosition === "top"
                      ? "order-1 md:col-span-12"
                      : founderBlock?.imagePosition === "right"
                      ? "md:col-span-5 md:order-2"
                      : "md:col-span-5"
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    data-cms-field={`section:${founderBlock?.id || "about-leadership"}.image`}
                    src={founderImage}
                    alt={`${founderName} — ${founderRole}, One Nine Rezo`}
                    style={{
                      width: founderBlock?.imageScale ? `${founderBlock.imageScale}%` : undefined,
                      height: founderBlock?.imageHeight ? `${founderBlock.imageHeight}px` : undefined,
                      objectPosition: founderBlock?.imageFocal || undefined,
                    }}
                    className={`mx-auto w-full rounded-xl object-cover shadow-sm ${
                      founderBlock?.imageHeight ? "" : "aspect-[4/5]"
                    }`}
                  />
                </div>
                <div
                  className={
                    founderBlock?.imagePosition === "top"
                      ? "order-2 md:col-span-12"
                      : founderBlock?.imagePosition === "right"
                      ? "md:col-span-7 md:order-1"
                      : "md:col-span-7"
                  }
                >
                  <p
                    data-cms-field={`section:${founderBlock?.id || "about-leadership"}.subtitle`}
                    className="text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]"
                  >
                    {founderRole}
                  </p>
                  <h3
                    data-cms-field={`section:${founderBlock?.id || "about-leadership"}.title`}
                    className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]"
                  >
                    {founderName}
                  </h3>
                  <p
                    data-cms-field={`section:${founderBlock?.id || "about-leadership"}.body`}
                    className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--onr-secondary-text)]"
                  >
                    {founderBio}
                  </p>
                  {founderQuote && (
                    <blockquote
                      data-cms-field={`section:${founderBlock?.id || "about-leadership"}.ctaLabel`}
                      className="mt-4 border-l-2 border-[var(--onr-primary-blue)] pl-4 text-sm italic text-[var(--onr-dark-text)]"
                    >
                      &ldquo;{founderQuote}&rdquo;
                    </blockquote>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Track Record & Portfolio Snapshot */}
        <section className="border-y border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                  Active Developments &amp; Presentations
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]">
                  Portfolio Snapshot
                </h2>
              </div>
              <Link href="/projects" className="text-sm font-semibold text-[var(--onr-deep-blue)] hover:underline">
                View All Developments &rarr;
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PORTFOLIO_SNAPSHOT.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-white transition-all hover:-translate-y-0.5 hover:border-[var(--onr-deep-blue)] hover:shadow-lg"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)] backdrop-blur-sm">
                      {item.role}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)] group-hover:text-[var(--onr-deep-blue)]">
                        {item.name}
                      </h3>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--onr-deep-blue)] transition-transform group-hover:translate-x-1" />
                    </div>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--onr-secondary-text)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--onr-primary-blue)]" />
                      {item.location}
                    </p>
                    <p className="mt-3 text-sm text-[var(--onr-secondary-text)]">{item.details}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Landowner & Investor Partnerships */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--onr-nature-green)]">
                  <Trees className="h-4 w-4" />
                  For Landowners
                </div>
                <h3 className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]">
                  Joint Development &amp; Land Partnerships
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                  We partner with landowners across high-potential Hyderabad corridors on
                  structured JD, JV, and development management frameworks built on clear title
                  verification and transparent revenue sharing.
                </p>
                <Link
                  href="/landowners"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:underline"
                >
                  Discuss a Land Partnership <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                  <ShieldCheck className="h-4 w-4" />
                  For Capital Partners
                </div>
                <h3 className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]">
                  Structured Real Estate Participation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                  Explore project-level collaboration across select residential and gated weekend
                  estate opportunities in West and South Hyderabad with documented governance.
                </p>
                <Link
                  href="/investors"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:underline"
                >
                  Explore Investor Relations <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Headquarters */}
        <section className="border-t border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                Corporate Headquarters
              </p>
              <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]">
                Kondapur Office, Hyderabad
              </h2>
              <div className="mt-5 space-y-3 text-sm text-[var(--onr-secondary-text)]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                  <span>
                    Unit 109, Block-B, First Floor, Asian Sun City, Behind Sarath City Capital Mall
                    (AMB Mall), Kothaguda X Road, Kondapur, Hyderabad, Telangana 500084
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                  <span>+91 95819 19198 · +91 95819 51919</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Compass className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                  <span>info@oneninerezo.com · sales@oneninerezo.com</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1B3B2B]" />
                  <span>Monday – Sunday · 10:00 AM – 7:00 PM IST</span>
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Asian+Sun+City+Kondapur+Hyderabad+500084"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line mt-6 inline-flex"
              >
                View on Google Maps
              </a>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-white shadow-sm">
                <iframe
                  title="One Nine Rezo Kondapur Headquarters Map"
                  src="https://www.google.com/maps?q=Asian+Sun+City+Kondapur+Hyderabad+500084&output=embed"
                  className="h-[300px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Custom CMS Sections added in /admin/pages */}
        {customSections.length > 0 && (
          <BlockRenderer blocks={customSections} sourcePage="/about" />
        )}

        {/* Section 8: Bottom CTA Band */}
        <section className="bg-[var(--onr-deep-blue)] py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
                Schedule a Private Visit to Our Kondapur Office or Nandana Estate
              </h2>
              <p className="mt-2 text-sm text-white/80">
                Speak directly with our leadership and project team — Monday to Sunday, 10:00 AM to
                7:00 PM IST.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[var(--onr-deep-blue)] transition-opacity hover:opacity-90"
              >
                Book a Site Visit
              </Link>
              <Link
                href="/nandana"
                className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore Nandana
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </div>
  );
}
