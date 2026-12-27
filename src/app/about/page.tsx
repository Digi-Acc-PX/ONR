import { notFound } from "next/navigation";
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
import { getAboutContent, getAboutOwn } from "@/lib/site-content/store";
import { aboutSections } from "@/lib/site-content/records/about";

export async function generateMetadata() {
  const { search } = await getAboutOwn();
  return { title: search.pageTitle, description: search.summary };
}

export default async function AboutPage() {
  const [settings, cmsPage] = await Promise.all([getGlobalSettings(), getPageBySlug("about")]);
  // Null means the page was unpublished in the CMS.
  if (!cmsPage) notFound();

  // The saved blocks also carry the layout choices made under "Pages".
  const {
    vision: visionBlock,
    founder: founderBlock,
    story: storyBlock,
    philosophy: philBlock,
    extra: customSections,
  } = aboutSections(cmsPage);
  const { hero, vision, story, company, philosophy, founder, portfolio, partnerships, headquarters, closing } =
    await getAboutContent(cmsPage);
  const mapQuery = encodeURIComponent(headquarters.mapPlace).replace(/%20/g, "+");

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
          {cmsPage?.hero_config?.imagePosition === "background" && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-cms-field="hero.image"
                src={hero.photo}
                alt={hero.photoDescription}
                style={{
                  opacity:
                    cmsPage?.hero_config?.imageOpacity !== undefined
                      ? cmsPage.hero_config.imageOpacity / 100
                      : 0.35,
                  filter: cmsPage?.hero_config?.imageBlur
                    ? `blur(${cmsPage.hero_config.imageBlur}px)`
                    : undefined,
                  objectPosition: cmsPage?.hero_config?.imageFocal || undefined,
                }}
                className="absolute inset-0 z-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-white/90 via-white/75 to-white/40" />
            </>
          )}
          <div className="relative z-10 mx-auto grid max-w-[1560px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div
              className={
                cmsPage?.hero_config?.imagePosition === "top" ||
                cmsPage?.hero_config?.imagePosition === "background"
                  ? "order-2 lg:col-span-12"
                  : cmsPage?.hero_config?.imagePosition === "left"
                  ? "lg:col-span-6 lg:order-2"
                  : "lg:col-span-6"
              }
            >
              <p
                data-cms-field="hero.eyebrow"
                className="text-xs font-semibold text-[var(--onr-deep-blue)]"
              >
                {hero.eyebrow}
              </p>
              <h1
                data-cms-field="hero.headline"
                className="font-heading mt-3 text-4xl font-semibold tracking-tight text-[var(--onr-dark-text)] sm:text-5xl"
              >
                {hero.headline}
              </h1>
              <p
                data-cms-field="hero.description"
                className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)] sm:text-lg"
              >
                {hero.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/projects" className="btn btn-solid">
                  {hero.primaryButton}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn btn-line">
                  {hero.secondaryButton}
                </Link>
              </div>
            </div>
            {cmsPage?.hero_config?.imagePosition !== "background" && (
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
                  src={hero.photo}
                  alt={hero.photoDescription}
                  style={{
                    width: cmsPage?.hero_config?.imageScale
                      ? `${cmsPage.hero_config.imageScale}%`
                      : undefined,
                    height: cmsPage?.hero_config?.imageHeight
                      ? `${cmsPage.hero_config.imageHeight}px`
                      : undefined,
                    opacity:
                      cmsPage?.hero_config?.imageOpacity !== undefined
                        ? cmsPage.hero_config.imageOpacity / 100
                        : undefined,
                    filter: cmsPage?.hero_config?.imageBlur
                      ? `blur(${cmsPage.hero_config.imageBlur}px)`
                      : undefined,
                    objectPosition: cmsPage?.hero_config?.imageFocal || undefined,
                  }}
                  className={`mx-auto w-full rounded-2xl border border-[var(--onr-hairline)] object-cover shadow-lg ${
                    cmsPage?.hero_config?.imageHeight ? "" : "aspect-[16/10]"
                  }`}
                />
              </div>
            )}
          </div>
        </section>

        {/* Section 1B: Our Vision (Merged from /vision, editable in /admin/pages) */}
        <section
          id="vision"
          data-cms-section={visionBlock?.id || "about-vision"}
          className={`scroll-mt-20 relative overflow-hidden border-b border-[var(--onr-hairline)] bg-white ${
            visionBlock?.sectionHeight === "compact"
              ? "py-10"
              : visionBlock?.sectionHeight === "tall"
              ? "py-24 lg:py-28"
              : "py-16 lg:py-20"
          }`}
        >
          {visionBlock?.imagePosition === "background" && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-cms-field={`section:${visionBlock?.id || "about-vision"}.image`}
                src={vision.photo}
                alt={vision.title}
                style={{
                  opacity:
                    visionBlock?.imageOpacity !== undefined
                      ? visionBlock.imageOpacity / 100
                      : 0.3,
                  filter: visionBlock?.imageBlur ? `blur(${visionBlock.imageBlur}px)` : undefined,
                  objectPosition: visionBlock?.imageFocal || undefined,
                }}
                className="absolute inset-0 z-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-white/90 via-white/80 to-white/45" />
            </>
          )}
          <div className="relative z-10 mx-auto grid max-w-[1560px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div
              className={
                visionBlock?.imagePosition === "top" || visionBlock?.imagePosition === "background"
                  ? "order-2 lg:col-span-12"
                  : visionBlock?.imagePosition === "left"
                  ? "lg:col-span-6 lg:order-2"
                  : "lg:col-span-6"
              }
            >
              <p
                data-cms-field={`section:${visionBlock?.id || "about-vision"}.subtitle`}
                className="text-xs font-semibold text-[var(--onr-nature-green)]"
              >
                {vision.eyebrow}
              </p>
              <h2
                data-cms-field={`section:${visionBlock?.id || "about-vision"}.title`}
                className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl"
              >
                {vision.title}
              </h2>
              <p
                data-cms-field={`section:${visionBlock?.id || "about-vision"}.body`}
                className="mt-5 max-w-2xl whitespace-pre-line text-base leading-relaxed text-[var(--onr-secondary-text)]"
              >
                {vision.text}
              </p>
            </div>
            {visionBlock?.imagePosition !== "background" && (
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
                  src={vision.photo}
                  alt={vision.title}
                  style={{
                    width: visionBlock?.imageScale ? `${visionBlock.imageScale}%` : undefined,
                    height: visionBlock?.imageHeight ? `${visionBlock.imageHeight}px` : undefined,
                    opacity:
                      visionBlock?.imageOpacity !== undefined
                        ? visionBlock.imageOpacity / 100
                        : undefined,
                    filter: visionBlock?.imageBlur ? `blur(${visionBlock.imageBlur}px)` : undefined,
                    objectPosition: visionBlock?.imageFocal || undefined,
                  }}
                  className={`mx-auto w-full rounded-2xl border border-[var(--onr-hairline)] object-cover shadow-md ${
                    visionBlock?.imageHeight ? "" : "aspect-[16/10]"
                  }`}
                />
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Company Story & Corporate Identity */}
        <section
          data-cms-section="about-story"
          className={
            storyBlock?.sectionHeight === "compact"
              ? "py-10"
              : storyBlock?.sectionHeight === "tall"
              ? "py-24 lg:py-28"
              : "py-16 lg:py-20"
          }
        >
          <div className="mx-auto grid max-w-[1560px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p
                data-cms-field="section:about-story.subtitle"
                className="text-xs font-semibold text-[var(--onr-deep-blue)]"
              >
                {story.eyebrow}
              </p>
              <h2
                data-cms-field="section:about-story.title"
                className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]"
              >
                {story.title}
              </h2>
              <p
                data-cms-field="section:about-story.body"
                className="mt-5 whitespace-pre-line text-base leading-relaxed text-[var(--onr-secondary-text)]"
              >
                {story.text}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--onr-deep-blue)]">
                  <Building2 className="h-4 w-4" />
                  {company.heading}
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  {company.rows.map((row, i) => (
                    <div key={i} className="flex justify-between gap-4 border-b border-[var(--onr-hairline)] pb-2.5">
                      <dt className="text-[var(--onr-secondary-text)]">{row.name}</dt>
                      <dd className={`text-right ${i === 1 ? "font-medium" : "font-semibold"} ${i === 2 ? "text-[#1B3B2B]" : ""}`}>
                        {row.value}
                      </dd>
                    </div>
                  ))}
                  <div>
                    <dt className="text-[var(--onr-secondary-text)]">{company.directorName}</dt>
                    <dd className="mt-0.5 text-xs font-medium text-[var(--onr-dark-text)]">
                      {company.director}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--onr-secondary-text)]">{company.addressName}</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[var(--onr-dark-text)]">
                      {company.address}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Our Philosophy & Core Pillars (3x2 Grid) */}
        <section
          data-cms-section="about-philosophy"
          className={`border-y border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] ${
            philBlock?.sectionHeight === "compact"
              ? "py-10"
              : philBlock?.sectionHeight === "tall"
              ? "py-24 lg:py-28"
              : "py-16 lg:py-20"
          }`}
        >
          <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p
                data-cms-field="section:about-philosophy.subtitle"
                className="text-xs font-semibold text-[var(--onr-deep-blue)]"
              >
                {philosophy.eyebrow}
              </p>
              <h2
                data-cms-field="section:about-philosophy.title"
                className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]"
              >
                {philosophy.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {philosophy.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--onr-hairline)] bg-white p-6"
                >
                  <span className="text-xs font-semibold tracking-widest text-[var(--onr-deep-blue)]">
                    0{idx + 1}
                  </span>
                  <h3
                    data-cms-field={`section:about-philosophy.pillar_${idx}_title`}
                    className="font-heading mt-2 text-lg font-semibold text-[var(--onr-dark-text)]"
                  >
                    {pillar.title}
                  </h3>
                  <p
                    data-cms-field={`section:about-philosophy.pillar_${idx}_desc`}
                    className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]"
                  >
                    {pillar.text}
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
          <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                {founder.eyebrow}
              </p>
              <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]">
                {founder.heading}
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
                    src={founder.photo}
                    alt={`${founder.name} — ${founder.role}, One Nine Rezo`}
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
                    className="text-xs font-semibold text-[var(--onr-deep-blue)]"
                  >
                    {founder.role}
                  </p>
                  <h3
                    data-cms-field={`section:${founderBlock?.id || "about-leadership"}.title`}
                    className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]"
                  >
                    {founder.name}
                  </h3>
                  <p
                    data-cms-field={`section:${founderBlock?.id || "about-leadership"}.body`}
                    className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--onr-secondary-text)]"
                  >
                    {founder.bio}
                  </p>
                  {founder.quote && (
                    <blockquote
                      data-cms-field={`section:${founderBlock?.id || "about-leadership"}.ctaLabel`}
                      className="mt-4 border-l-2 border-[var(--onr-primary-blue)] pl-4 text-sm italic text-[var(--onr-dark-text)]"
                    >
                      &ldquo;{founder.quote}&rdquo;
                    </blockquote>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Track Record & Portfolio Snapshot */}
        <section
          data-cms-section="about-portfolio"
          className="border-y border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p
                  data-cms-field="section:about-portfolio.subtitle"
                  className="text-xs font-semibold text-[var(--onr-deep-blue)]"
                >
                  {portfolio.eyebrow}
                </p>
                <h2
                  data-cms-field="section:about-portfolio.title"
                  className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]"
                >
                  {portfolio.title}
                </h2>
              </div>
              <Link href="/projects" className="text-sm font-semibold text-[var(--onr-deep-blue)] hover:underline">
                {portfolio.button}
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {portfolio.cards.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.link}
                  className="group overflow-hidden rounded-xl border border-[var(--onr-hairline)] bg-white transition-colors duration-200 hover:border-[var(--onr-deep-blue)]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      data-cms-field={`section:about-portfolio.card_${idx}_image`}
                      src={item.photo}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute bottom-3 left-4 rounded-md bg-white/95 px-3 py-1 text-xs font-medium text-[var(--onr-deep-blue)]">
                      {item.role}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        data-cms-field={`section:about-portfolio.card_${idx}_title`}
                        className="font-heading text-xl font-semibold text-[var(--onr-dark-text)] group-hover:text-[var(--onr-deep-blue)]"
                      >
                        {item.name}
                      </h3>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--onr-deep-blue)] transition-transform group-hover:translate-x-1" />
                    </div>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--onr-secondary-text)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--onr-primary-blue)]" />
                      {item.location}
                    </p>
                    <p className="mt-3 text-sm text-[var(--onr-secondary-text)]">{item.detail}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Landowner & Investor Partnerships */}
        <section data-cms-section="about-partnerships" className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--onr-nature-green)]">
                  <Trees className="h-4 w-4" />
                  {partnerships.landTag}
                </div>
                <h3
                  data-cms-field="section:about-partnerships.title"
                  className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]"
                >
                  {partnerships.landTitle}
                </h3>
                <p
                  data-cms-field="section:about-partnerships.body"
                  className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]"
                >
                  {partnerships.landText}
                </p>
                <Link
                  href="/landowners"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:underline"
                >
                  {partnerships.landButton} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--onr-deep-blue)]">
                  <ShieldCheck className="h-4 w-4" />
                  {partnerships.capitalTag}
                </div>
                <h3
                  data-cms-field="section:about-partnerships.subtitle"
                  className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]"
                >
                  {partnerships.capitalTitle}
                </h3>
                <p
                  data-cms-field="section:about-partnerships.ctaLabel"
                  className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]"
                >
                  {partnerships.capitalText}
                </p>
                <Link
                  href="/investors"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:underline"
                >
                  {partnerships.capitalButton} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Headquarters */}
        <section
          data-cms-section="about-hq"
          className="border-t border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-16"
        >
          <div className="mx-auto grid max-w-[1560px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <p
                data-cms-field="section:about-hq.subtitle"
                className="text-xs font-semibold text-[var(--onr-deep-blue)]"
              >
                {headquarters.eyebrow}
              </p>
              <h2
                data-cms-field="section:about-hq.title"
                className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)]"
              >
                {headquarters.title}
              </h2>
              <div className="mt-5 space-y-3 text-sm text-[var(--onr-secondary-text)]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                  <span>{headquarters.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                  <span>{headquarters.phones}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Compass className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                  <span>{headquarters.emails}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1B3B2B]" />
                  <span>{headquarters.hours}</span>
                </p>
              </div>
              <a
                href={`https://maps.google.com/?q=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line mt-6 inline-flex"
              >
                {headquarters.button}
              </a>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-white shadow-sm">
                <iframe
                  title="One Nine Rezo Kondapur Headquarters Map"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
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
        <section data-cms-section="about-cta" className="bg-[var(--onr-deep-blue)] py-16 text-white">
          <div className="mx-auto flex max-w-[1560px] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2
                data-cms-field="section:about-cta.title"
                className="font-heading text-2xl font-semibold sm:text-3xl"
              >
                {closing.title}
              </h2>
              <p
                data-cms-field="section:about-cta.subtitle"
                className="mt-2 text-sm text-white/80"
              >
                {closing.text}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[var(--onr-deep-blue)] transition-opacity hover:opacity-90"
              >
                {closing.button}
              </Link>
              <Link
                href="/nandana"
                className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {closing.secondButton}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </div>
  );
}
