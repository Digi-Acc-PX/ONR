import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Eye, Layers, ShieldCheck } from "lucide-react";
import { getGlobalSettings, getHomepageSections, getProjects } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { PortfolioGrid } from "@/components/public/PortfolioGrid";
import { Reveal } from "@/components/public/Reveal";
import { Signature } from "@/components/public/Signature";
import { PageThemeScope } from "@/components/public/PageThemeScope";
import { MotionScrollProgress } from "@/components/public/MotionScrollProgress";
import { ArchitecturalReelFrame } from "@/components/public/ArchitecturalReelFrame";
import { InteractiveApproachTimeline } from "@/components/public/InteractiveApproachTimeline";
import { BlendedPartnershipsSection } from "@/components/public/BlendedPartnershipsSection";
import { ArchitecturalMarquee, type MarqueeTile } from "@/components/public/ArchitecturalMarquee";
import { CinematicHeroShowcase, type HeroScene } from "@/components/public/CinematicHeroShowcase";
import { NandanaSpotlightSection } from "@/components/public/NandanaSpotlightSection";
import { InteractiveFaqSection } from "@/components/public/InteractiveFaqSection";
import { InteractiveSectionShell } from "@/components/public/InteractiveSectionShell";
import { Magnet } from "@/components/public/Magnet";
import { ScrollEditorialText } from "@/components/public/ScrollEditorialText";
import { ContactDock } from "@/components/public/ContactDock";
import { getEmbedVideoUrl } from "@/lib/media/video-utils";
import type { HomepageSection } from "@/types/cms";

export const dynamic = "force-dynamic";

function resolveFootage(url: string | undefined, fallback: string): string {
  if (!url) return fallback;
  if (
    url.includes("placeholder") ||
    url.endsWith("hero-architecture.svg") ||
    url.endsWith("intro-courtyard.svg") ||
    url.endsWith("vision-landscape.svg") ||
    url.endsWith("weekend-homes.svg") ||
    url.endsWith("cta-greenery.svg")
  ) {
    return fallback;
  }
  return url;
}

export default async function HomePage() {
  const [settings, sections, projects] = await Promise.all([
    getGlobalSettings(),
    getHomepageSections(false),
    getProjects(true),
  ]);

  const typo = (settings.typography || {}) as Record<string, string>;
  const footerMeta = (settings.footer_config || {}) as Record<string, unknown>;
  const marqueeTiles = Array.isArray(footerMeta.marquee_tiles)
    ? (footerMeta.marquee_tiles as MarqueeTile[])
    : undefined;
  const heroVariant = typo.hero_variant || "split-right";
  const sectionStyle = typo.section_style || "editorial-alternating";
  const isBrutalist = sectionStyle === "brutalist-grid";
  const isMinimalLined = sectionStyle === "minimal-lined";
  const isCardFramed = sectionStyle === "card-framed" || sectionStyle === "bento-modular";
  const isAsymmetricMag = sectionStyle === "asymmetric-magazine" || sectionStyle === "split-sticky";
  const isTintedBands = sectionStyle === "tinted-bands";
  const isMonolith = sectionStyle === "monolith-contrast";
  const isGalleryCanvas = sectionStyle === "gallery-canvas";

  const altSurface = isMinimalLined
    ? "border-b border-[var(--onr-hairline)] bg-[var(--onr-white)]"
    : isBrutalist
    ? "border-b-2 border-[var(--onr-dark-text)] bg-[var(--onr-soft-bg)]"
    : isTintedBands
    ? "border-y border-[var(--onr-hairline)] bg-[var(--onr-light-blue)]/45"
    : isMonolith
    ? "border-y border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)]"
    : isGalleryCanvas
    ? "bg-[var(--onr-white)] py-4"
    : "border-y border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)]";

  const baseSurface = isBrutalist
    ? "border-b-2 border-[var(--onr-dark-text)] bg-[var(--onr-white)]"
    : isMinimalLined
    ? "border-b border-[var(--onr-hairline)] bg-[var(--onr-white)]"
    : isTintedBands
    ? "bg-[var(--onr-light-green)]/35"
    : "bg-[var(--onr-white)]";

  function renderSection(section: HomepageSection) {
    const content = (section.content || {}) as Record<string, unknown>;

    switch (section.section_key) {
      case "hero": {
        const heroEmbed = getEmbedVideoUrl(section.video_url);
        const imgLeft = content.imagePosition === "left" || heroVariant === "split-left";
        const isFullBleed = heroVariant === "full-bleed";
        const isStacked = heroVariant === "editorial-stacked";
        const isAsymmetric = heroVariant === "asymmetric";
        const isDuotoneFrame = heroVariant === "duotone-frame";
        const isCinematicOverlay = heroVariant === "cinematic-overlay";
        const isMinimalTypographic = heroVariant === "minimal-typographic";
        const isBentoShowcase = heroVariant === "bento-showcase";
        const isArchGrid = heroVariant === "architectural-grid";
        const heroPad =
          content.sectionHeight === "compact"
            ? "pb-12 pt-10 lg:pb-16 lg:pt-14"
            : content.sectionHeight === "tall"
            ? "pb-28 pt-20 lg:pb-36 lg:pt-28"
            : "pb-20 pt-14 lg:pb-28 lg:pt-20";

        if ((isCinematicOverlay || heroVariant === "split-right") && !heroEmbed && !section.video_url) {
          return (
            <React.Fragment key={section.id}>
              <CinematicHeroShowcase
                eyebrow={String(content.eyebrow || "ONE NINE REZO PRIVATE LIMITED • HYDERABAD")}
                title={section.title}
                subtitle={section.subtitle}
                primaryCtaLabel={section.cta_primary_label}
                primaryCtaHref={section.cta_primary_href}
                secondaryCtaLabel={section.cta_secondary_label}
                secondaryCtaHref={section.cta_secondary_href}
                primaryImage={resolveFootage(
                  section.media_url,
                  "/projects/nandana/footage/hero-morning-sky.jpg"
                )}
                scenes={
                  Array.isArray(content.heroSlides)
                    ? (content.heroSlides as HeroScene[])
                    : undefined
                }
              />
              <ArchitecturalMarquee tiles={marqueeTiles} />
              <NandanaSpotlightSection />
            </React.Fragment>
          );
        }

        if (isCinematicOverlay) {
          return (
            <section key={section.id} className="bg-[var(--onr-white)] px-4 py-8 sm:px-6 lg:px-8">
              <div className="relative mx-auto max-w-[1480px] overflow-hidden rounded-2xl bg-slate-950 text-white shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.media_url || "/projects/nandana/hero.jpg"}
                  alt={section.title}
                  className="h-[68vh] min-h-[460px] w-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-transparent" />
                <div className="absolute inset-0 flex items-end p-8 sm:p-12 lg:p-16">
                  <div className="max-w-2xl rounded-xl border border-white/15 bg-slate-950/60 p-7 backdrop-blur-md">
                    {Boolean(content.eyebrow) && (
                      <p className="text-xs font-medium text-[var(--onr-primary-blue)]">
                        {String(content.eyebrow)}
                      </p>
                    )}
                    <h1 className="display-lg mt-3 text-white">{section.title}</h1>
                    <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                      {section.subtitle}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      {section.cta_primary_label && (
                        <Link href={section.cta_primary_href || "/projects"} className="btn btn-solid">
                          {section.cta_primary_label}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                      {section.cta_secondary_label && (
                        <Link
                          href={section.cta_secondary_href || "/landowners"}
                          className="btn border-white/40 bg-white/10 text-white hover:bg-white/20"
                        >
                          {section.cta_secondary_label}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (isMinimalTypographic) {
          return (
            <section key={section.id} className="border-b border-[var(--onr-hairline)] bg-[var(--onr-white)] py-20 lg:py-28">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {Boolean(content.eyebrow) && <p className="eyebrow">{String(content.eyebrow)}</p>}
                <h1 className="display-xl mt-5 max-w-4xl text-[var(--onr-dark-text)]">
                  {section.title}
                </h1>
                <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--onr-hairline)] pt-8 lg:grid-cols-12 lg:items-center">
                  <p className="text-base leading-relaxed text-[var(--onr-secondary-text)] lg:col-span-6">
                    {section.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
                    {section.cta_primary_label && (
                      <Link href={section.cta_primary_href || "/projects"} className="btn btn-solid">
                        {section.cta_primary_label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    {section.cta_secondary_label && (
                      <Link href={section.cta_secondary_href || "/landowners"} className="btn btn-line">
                        {section.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    section.media_url || "/projects/nandana/hero.jpg",
                    "/projects/mycasa/gardens.jpg",
                    "/projects/nandana/canopy-house.jpg",
                  ].map((imgUrl, idx) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={idx}
                      src={imgUrl}
                      alt={section.title}
                      className="onr-card aspect-[16/10] w-full object-cover"
                    />
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (isBentoShowcase) {
          return (
            <section key={section.id} className="bg-[var(--onr-soft-bg)] py-14 lg:py-20">
              <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="onr-card flex flex-col justify-between p-8 sm:p-10 lg:col-span-6">
                  <div>
                    {Boolean(content.eyebrow) && <p className="eyebrow">{String(content.eyebrow)}</p>}
                    <h1 className="display-lg mt-4 text-[var(--onr-dark-text)]">{section.title}</h1>
                    <p className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                      {section.subtitle}
                    </p>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {section.cta_primary_label && (
                      <Link href={section.cta_primary_href || "/projects"} className="btn btn-solid">
                        {section.cta_primary_label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    {section.cta_secondary_label && (
                      <Link href={section.cta_secondary_href || "/landowners"} className="btn btn-line">
                        {section.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-5 lg:col-span-6">
                  <div className="onr-card col-span-2 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={section.media_url || "/projects/nandana/hero.jpg"}
                      alt={section.title}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <div className="onr-card bg-[var(--onr-light-blue)]/60 p-5">
                    <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                      Transparent Roles
                    </p>
                    <p className="mt-1.5 text-xs text-[var(--onr-secondary-text)]">
                      Clear developer &amp; marketing attribution on every project.
                    </p>
                  </div>
                  <div className="onr-card bg-[var(--onr-light-green)]/70 p-5">
                    <p className="text-xs font-semibold text-[var(--onr-nature-green)]">
                      Biophilic Planning
                    </p>
                    <p className="mt-1.5 text-xs text-[var(--onr-secondary-text)]">
                      Homes shaped around daylight, ventilation, and native greenery.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (isArchGrid) {
          return (
            <section key={section.id} className="border-b-2 border-[var(--onr-dark-text)] bg-[var(--onr-white)]">
              <div className="mx-auto grid max-w-[1480px] grid-cols-1 lg:grid-cols-12 lg:divide-x-2 lg:divide-[var(--onr-dark-text)]">
                <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
                  <div>
                    <p className="font-mono text-xs font-bold text-[var(--onr-deep-blue)]">
                      [ ONR / ARCHITECTURAL MONOGRAPH ]
                    </p>
                    <h1 className="display-xl mt-6 text-[var(--onr-dark-text)]">{section.title}</h1>
                    <p className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                      {section.subtitle}
                    </p>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {section.cta_primary_label && (
                      <Link href={section.cta_primary_href || "/projects"} className="btn btn-solid">
                        {section.cta_primary_label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    {section.cta_secondary_label && (
                      <Link href={section.cta_secondary_href || "/landowners"} className="btn btn-line">
                        {section.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                </div>
                <div className="p-6 sm:p-8 lg:col-span-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={section.media_url || "/projects/nandana/hero.jpg"}
                    alt={section.title}
                    className="aspect-[4/3] w-full border-2 border-[var(--onr-dark-text)] object-cover"
                  />
                </div>
              </div>
            </section>
          );
        }

        if (isDuotoneFrame) {
          return (
            <section key={section.id} className="bg-[var(--onr-soft-bg)] py-16 lg:py-16 sm:py-20">
              <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="lg:col-span-6">
                  {Boolean(content.eyebrow) && <p className="eyebrow">{String(content.eyebrow)}</p>}
                  <h1 className="display-xl mt-4 text-[var(--onr-dark-text)]">{section.title}</h1>
                  <p className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                    {section.subtitle}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3.5">
                    {section.cta_primary_label && (
                      <Link href={section.cta_primary_href || "/projects"} className="btn btn-solid">
                        {section.cta_primary_label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    {section.cta_secondary_label && (
                      <Link href={section.cta_secondary_href || "/landowners"} className="btn btn-line">
                        {section.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                </div>
                <div className="relative lg:col-span-6">
                  <div className="absolute -inset-3 translate-x-2 translate-y-2 rounded-lg border-2 border-[var(--onr-primary-blue)]/40" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={section.media_url || "/projects/nandana/hero.jpg"}
                    alt={section.title}
                    className="onr-card relative aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </section>
          );
        }

        if (isFullBleed) {
          return (
            <section
              key={section.id}
              className="relative flex min-h-[78vh] items-center overflow-hidden bg-slate-900 text-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={section.media_url || "/projects/nandana/hero.jpg"}
                alt={section.title}
                className="absolute inset-0 h-full w-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-slate-950/30" />
              <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  {Boolean(content.eyebrow) && (
                    <p className="mb-4 text-xs font-semibold text-[var(--onr-primary-blue)]">
                      {String(content.eyebrow)}
                    </p>
                  )}
                  <h1 className="display-xl text-white">{section.title}</h1>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                    {section.subtitle}
                  </p>
                  <div className="mt-9 flex flex-wrap gap-3.5">
                    {section.cta_primary_label && (
                      <Link
                        href={section.cta_primary_href || "/projects"}
                        className="btn btn-solid"
                      >
                        {section.cta_primary_label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    {section.cta_secondary_label && (
                      <Link
                        href={section.cta_secondary_href || "/landowners"}
                        className="btn border-white/50 bg-white/10 text-white hover:bg-white/20"
                      >
                        {section.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (isStacked) {
          return (
            <section
              key={section.id}
              className="bg-[var(--onr-white)] px-4 pb-16 pt-16 text-center sm:px-6 lg:px-8"
            >
              <div className="mx-auto max-w-4xl">
                {Boolean(content.eyebrow) && (
                  <p className="eyebrow">{String(content.eyebrow)}</p>
                )}
                <h1 className="display-xl mt-4 text-[var(--onr-dark-text)]">{section.title}</h1>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)]">
                  {section.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                  {section.cta_primary_label && (
                    <Link href={section.cta_primary_href || "/projects"} className="btn btn-solid">
                      {section.cta_primary_label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                  {section.cta_secondary_label && (
                    <Link href={section.cta_secondary_href || "/landowners"} className="btn btn-line">
                      {section.cta_secondary_label}
                    </Link>
                  )}
                </div>
              </div>
              <div className="mx-auto mt-12 max-w-6xl">
                <ArchitecturalReelFrame
                  primaryImage={section.media_url || "/projects/nandana/hero.jpg"}
                  mobileImage={section.mobile_media_url}
                  title={section.title}
                />
              </div>
            </section>
          );
        }

        return (
          <section
            key={section.id}
            style={
              content.backgroundColor
                ? { background: String(content.backgroundColor), color: content.textColor ? String(content.textColor) : undefined }
                : undefined
            }
            className="relative overflow-hidden bg-gradient-to-b from-[var(--onr-light-blue)] via-[var(--onr-soft-bg)] to-[var(--onr-white)]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-[var(--onr-primary-blue)]/15 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 rounded-full bg-[var(--onr-nature-green)]/15 blur-3xl"
            />

            <div className={`relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 ${heroPad}`}>
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div
                  className={
                    isAsymmetric
                      ? "lg:col-span-5"
                      : imgLeft
                      ? "lg:col-span-6 lg:order-2"
                      : "lg:col-span-6"
                  }
                >
                  {Boolean(content.eyebrow) && (
                    <p
                      className="inline-flex items-center border border-[var(--onr-hairline)] bg-[var(--onr-white)] px-3.5 py-1.5 text-xs font-medium text-[var(--onr-deep-blue)]"
                      style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
                    >
                      {String(content.eyebrow)}
                    </p>
                  )}
                  <h1 className="display-xl mt-6 text-[var(--onr-dark-text)]">
                    {section.title}
                  </h1>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--onr-secondary-text)] sm:text-[17px]">
                    {section.subtitle}
                  </p>
                  <div className="mt-9 flex flex-wrap items-center gap-3.5">
                    {section.cta_primary_label && (
                      <Link
                        href={section.cta_primary_href || "/projects"}
                        className="btn btn-solid"
                      >
                        {section.cta_primary_label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    {section.cta_secondary_label && (
                      <Link
                        href={section.cta_secondary_href || "/landowners"}
                        className="btn btn-line bg-[var(--onr-white)]/80"
                      >
                        {section.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                  <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] text-[var(--onr-secondary-text)]">
                    {["Thoughtful planning", "Plain role disclosure", "Nature-connected living"].map((t) => (
                      <li key={t} className="inline-flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[var(--onr-nature-green)]" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={
                    isAsymmetric
                      ? "lg:col-span-7"
                      : imgLeft
                      ? "lg:col-span-6 lg:order-1"
                      : "lg:col-span-6"
                  }
                >
                  {heroEmbed ? (
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)]">
                      <iframe
                        src={heroEmbed}
                        title={section.title}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : section.video_url ? (
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)]">
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                        src={section.video_url}
                      />
                    </div>
                  ) : (
                    <ArchitecturalReelFrame
                      primaryImage={resolveFootage(
                        section.media_url,
                        "/projects/nandana/footage/hero-morning-sky.jpg"
                      )}
                      mobileImage={resolveFootage(
                        section.mobile_media_url,
                        "/projects/nandana/footage/hero-morning-sky.jpg"
                      )}
                      title={section.title}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      }

      case "intro": {
        const principles = (content.principles as Array<{ title: string; description: string }>) || [];

        if (isAsymmetricMag) {
          return (
            <section key={section.id} className={`${baseSurface} py-16 sm:py-20`}>
              <Reveal className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 border-b border-[var(--onr-hairline)] pb-12 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold text-[var(--onr-primary-blue)]">
                      01 &middot; One Nine Rezo
                    </p>
                    <h2 className="font-heading mt-3 text-4xl font-semibold leading-tight text-[var(--onr-dark-text)] sm:text-5xl">
                      {section.title}
                    </h2>
                  </div>
                  <div className="flex flex-col justify-end lg:col-span-5">
                    <p className="text-base leading-relaxed text-[var(--onr-secondary-text)]">
                      {section.subtitle}
                    </p>
                    {Boolean(content.body_secondary) && (
                      <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                        {String(content.body_secondary)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {principles.map((p, idx) => (
                    <div key={idx} className="onr-card p-6">
                      <span className="font-heading text-2xl font-semibold text-[var(--onr-primary-blue)]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-heading mt-3 text-base font-semibold text-[var(--onr-dark-text)]">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={section.media_url || "/projects/mycasa/gardens.jpg"}
                    alt={section.title}
                    loading="lazy"
                    className="onr-card aspect-[21/9] w-full object-cover"
                  />
                </div>
              </Reveal>
            </section>
          );
        }

        if (isBrutalist) {
          return (
            <section key={section.id} className={`${baseSurface} py-20`}>
              <Reveal className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 border-2 border-[var(--onr-dark-text)] lg:grid-cols-12 lg:divide-x-2 lg:divide-[var(--onr-dark-text)]">
                  <div className="flex flex-col justify-between p-8 lg:col-span-5">
                    <div>
                      <p className="text-xs font-bold text-[var(--onr-deep-blue)]">
                        [ 01 / STUDIO ETHOS ]
                      </p>
                      <h2 className="font-heading mt-4 text-3xl font-bold text-[var(--onr-dark-text)] sm:text-4xl">
                        {section.title}
                      </h2>
                      <p className="mt-5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                        {section.subtitle}
                      </p>
                    </div>
                    {section.cta_primary_label && (
                      <Link
                        href={section.cta_primary_href || "/about"}
                        className="btn btn-solid mt-8 self-start"
                      >
                        {section.cta_primary_label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                  <div className="divide-y-2 divide-[var(--onr-dark-text)] lg:col-span-7">
                    <div className="p-6">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={section.media_url || "/projects/mycasa/gardens.jpg"}
                        alt={section.title}
                        loading="lazy"
                        className="aspect-[16/8] w-full border-2 border-[var(--onr-dark-text)] object-cover"
                      />
                    </div>
                    {principles.map((p, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-4 p-5">
                        <span className="col-span-2 font-mono text-xs font-bold text-[var(--onr-deep-blue)]">
                          0{idx + 1}.
                        </span>
                        <div className="col-span-10">
                          <h3 className="font-heading text-sm font-bold uppercase text-[var(--onr-dark-text)]">
                            {p.title}
                          </h3>
                          <p className="mt-1 text-xs text-[var(--onr-secondary-text)]">{p.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </section>
          );
        }

        if (isMinimalLined) {
          return (
            <section key={section.id} className={`${baseSurface} py-16 sm:py-20`}>
              <Reveal className="mx-auto grid max-w-[1480px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="lg:col-span-3">
                  <p className="text-xs font-medium text-[var(--onr-secondary-text)]">
                    01 &mdash; One Nine Rezo
                  </p>
                </div>
                <div className="lg:col-span-9">
                  <h2 className="font-heading max-w-3xl text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                    {section.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)]">
                    {section.subtitle}
                  </p>
                  <div className="mt-10 divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)]">
                    {principles.map((p, idx) => (
                      <div key={idx} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                        <h3 className="font-heading text-sm font-semibold text-[var(--onr-dark-text)] sm:col-span-4">
                          {p.title}
                        </h3>
                        <p className="text-sm text-[var(--onr-secondary-text)] sm:col-span-8">
                          {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={section.media_url || "/projects/mycasa/gardens.jpg"}
                      alt={section.title}
                      loading="lazy"
                      className="aspect-[16/8] w-full border border-[var(--onr-hairline)] object-cover"
                      style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
                    />
                  </div>
                </div>
              </Reveal>
            </section>
          );
        }

        // Default: editorial-alternating / card-framed
        return (
          <section key={section.id} className={`${baseSurface} py-16 sm:py-20`}>
            <Reveal
              className={`mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 ${
                isCardFramed ? "onr-card p-8 sm:p-12" : ""
              }`}
            >
              <div className={isCardFramed ? "lg:col-span-6 lg:order-2" : "lg:col-span-6"}>
                <p className="text-xs font-semibold text-[var(--onr-primary-blue)]">
                  One Nine Rezo
                </p>
                <h2 className="font-heading mt-3 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <ScrollEditorialText
                  text={section.subtitle}
                  className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]"
                />
                {Boolean(content.body_secondary) && (
                  <p className="mt-4 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                    {String(content.body_secondary)}
                  </p>
                )}

                <div className="mt-8 space-y-4">
                  {principles.map((p, idx) => (
                    <div key={idx} className="flex items-start gap-3.5 border-l-2 border-[var(--onr-primary-blue)] pl-4">
                      <div>
                        <h3 className="font-heading text-sm font-semibold text-[var(--onr-dark-text)]">
                          {p.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-[var(--onr-secondary-text)]">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {section.cta_primary_label && (
                  <Link
                    href={section.cta_primary_href || "/about"}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:text-[var(--onr-primary-blue)]"
                  >
                    {section.cta_primary_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>

              <div className={isCardFramed ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.media_url || "/projects/mycasa/gardens.jpg"}
                  alt={section.title}
                  loading="lazy"
                  className="onr-card w-full object-cover"
                />
              </div>
            </Reveal>
          </section>
        );
      }

      case "portfolio":
        return (
          <section key={section.id} className={`${altSurface} py-16 sm:py-20`}>
            <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
              <div
                className={`mb-12 flex flex-col justify-between gap-6 ${
                  isAsymmetricMag ? "items-center text-center" : "md:flex-row md:items-end"
                }`}
              >
                <div className={isAsymmetricMag ? "max-w-2xl" : "max-w-2xl"}>
                  <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                    Development Portfolio
                  </p>
                  <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-base text-[var(--onr-secondary-text)]">
                    {section.subtitle}
                  </p>
                </div>
                {section.cta_primary_label && (
                  <Link
                    href={section.cta_primary_href || "/projects"}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:text-[var(--onr-primary-blue)]"
                  >
                    {section.cta_primary_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>

              <Suspense fallback={null}>
                <PortfolioGrid
                  projects={projects}
                  categories={(content.categories as string[]) || undefined}
                  initialLimit={2}
                  showFilters={false}
                  layoutVariant={isAsymmetricMag ? "rows" : isCardFramed ? "bento" : "grid"}
                />
              </Suspense>
            </div>
          </section>
        );

      case "vision":
        if (isAsymmetricMag) {
          return (
            <section key={section.id} className="relative overflow-hidden py-28 text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveFootage(section.media_url, "/projects/nandana/footage/morning-mist-spine.jpg")}
                alt={section.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0B111E]/75" />
              <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                <p className="text-xs font-semibold text-[var(--onr-primary-blue)]">
                  Our Vision
                </p>
                <h2 className="font-heading mt-4 text-4xl font-semibold text-white sm:text-5xl">
                  {section.title}
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
                  {section.subtitle}
                </p>
                {section.cta_primary_label && (
                  <Link
                    href={
                      !section.cta_primary_href || section.cta_primary_href === "/vision"
                        ? "/about#vision"
                        : section.cta_primary_href
                    }
                    className="btn btn-green mt-9"
                  >
                    {section.cta_primary_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </section>
          );
        }

        if (isMinimalLined) {
          return (
            <section key={section.id} className={`${baseSurface} py-16 sm:py-20`}>
              <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="lg:col-span-3">
                  <p className="text-xs font-medium text-[var(--onr-nature-green)]">
                    03 &mdash; Our Vision
                  </p>
                </div>
                <div className="lg:col-span-9">
                  <h2 className="font-heading max-w-2xl text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                    {section.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)]">
                    {section.subtitle}
                  </p>
                  <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-7">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resolveFootage(section.media_url, "/projects/nandana/footage/morning-mist-spine.jpg")}
                        alt={section.title}
                        loading="lazy"
                        className="w-full border border-[var(--onr-hairline)] object-cover"
                        style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
                      />
                    </div>
                    <div className="md:col-span-5">
                      {Boolean(content.body_secondary) && (
                        <p className="text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                          {String(content.body_secondary)}
                        </p>
                      )}
                      {section.cta_primary_label && (
                        <Link
                          href={
                            !section.cta_primary_href || section.cta_primary_href === "/vision"
                              ? "/about#vision"
                              : section.cta_primary_href
                          }
                          className="btn btn-green mt-6"
                        >
                          {section.cta_primary_label}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key={section.id}
            className={`${isBrutalist ? "border-b-2 border-[var(--onr-dark-text)] bg-[var(--onr-dark-text)] text-[var(--onr-white)]" : "bg-[var(--onr-light-green)]"} py-16 sm:py-20`}
          >
            <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveFootage(section.media_url, "/projects/nandana/footage/morning-mist-spine.jpg")}
                  alt={section.title}
                  loading="lazy"
                  className="onr-card w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <p
                  className={`text-xs font-semibold ${
                    isBrutalist ? "text-[var(--onr-primary-blue)]" : "text-[var(--onr-nature-green)]"
                  }`}
                >
                  Our Vision
                </p>
                <h2
                  className={`font-heading mt-3 text-3xl font-semibold sm:text-4xl ${
                    isBrutalist ? "text-[var(--onr-white)]" : "text-[var(--onr-dark-text)]"
                  }`}
                >
                  {section.title}
                </h2>
                <p
                  className={`mt-5 text-base leading-relaxed ${
                    isBrutalist ? "text-white/80" : "text-[var(--onr-dark-text)]/80"
                  }`}
                >
                  {section.subtitle}
                </p>
                {Boolean(content.body_secondary) && (
                  <p
                    className={`mt-4 text-base leading-relaxed ${
                      isBrutalist ? "text-white/65" : "text-[var(--onr-secondary-text)]"
                    }`}
                  >
                    {String(content.body_secondary)}
                  </p>
                )}
                {section.cta_primary_label && (
                  <Link
                    href={
                      !section.cta_primary_href || section.cta_primary_href === "/vision"
                        ? "/about#vision"
                        : section.cta_primary_href
                    }
                    className="btn btn-green mt-8"
                  >
                    {section.cta_primary_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        );

      case "weekend_homes":
        return (
          <section key={section.id} className={`${baseSurface} py-16 sm:py-20`}>
            <div
              className={`mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 ${
                isCardFramed ? "onr-card p-8 sm:p-12" : ""
              }`}
            >
              <div className="lg:col-span-6">
                {Boolean(content.badge) && (
                  <span
                    className="inline-block bg-[var(--onr-light-green)] px-3 py-1 text-xs font-semibold text-[var(--onr-nature-green)]"
                    style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
                  >
                    {String(content.badge)}
                  </span>
                )}
                <h2 className="font-heading mt-4 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <ScrollEditorialText
                  text={section.subtitle}
                  className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]"
                />
                {Boolean(content.note) && (
                  <p className="onr-card mt-4 bg-[var(--onr-soft-bg)] p-3.5 text-xs text-[var(--onr-secondary-text)]">
                    {String(content.note)}
                  </p>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  {section.cta_primary_label && (
                    <Link
                      href={section.cta_primary_href || "/weekend-homes"}
                      className="btn btn-solid"
                    >
                      {section.cta_primary_label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                  {section.cta_secondary_label && (
                    <Link
                      href={section.cta_secondary_href || "/weekend-homes#register-interest"}
                      className="btn btn-line border-[var(--onr-nature-green)] text-[var(--onr-nature-green)] hover:bg-[var(--onr-light-green)]"
                    >
                      {section.cta_secondary_label}
                    </Link>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveFootage(section.media_url, "/projects/nandana/footage/private-plunge-pool.jpg")}
                  alt={section.title}
                  loading="lazy"
                  className="onr-card w-full object-cover"
                />
              </div>
            </div>
          </section>
        );

      case "approach": {
        const stages =
          (content.stages as Array<{ step: string; title: string; description: string }>) || [];
        return (
          <section key={section.id} className={`${altSurface} py-16 sm:py-20`}>
            <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                  Our Approach
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-3 text-base text-[var(--onr-secondary-text)]">{section.subtitle}</p>
              </div>

              <InteractiveApproachTimeline stages={stages} />
            </div>
          </section>
        );
      }

      case "investors": {
        const points = (content.points as Array<{ title: string; description: string }>) || [];
        const landownerSec = sections.find((s) => s.section_type === "landowners");
        const landownerContent = (landownerSec?.content || {}) as Record<string, unknown>;
        return (
          <BlendedPartnershipsSection
            key={section.id}
            investorTitle={section.title}
            investorSubtitle={section.subtitle}
            investorPoints={points}
            investorDisclaimer={String(content.disclaimer || "")}
            landownerTitle={landownerSec?.title}
            landownerSubtitle={landownerSec?.subtitle}
            landownerDisclaimer={String(landownerContent.disclaimer || "")}
            isBrutalist={isBrutalist}
          />
        );
      }

      case "landowners":
        return null;

      case "why_onr": {
        const pillars = (content.pillars as Array<{ title: string; description: string }>) || [];
        const icons = [Compass, Eye, Layers, ShieldCheck];
        return (
          <section key={section.id} className={`${baseSurface} py-16 sm:py-20`}>
            <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
              <div className={isAsymmetricMag ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
                <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                  Credibility &amp; Governance
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-3 text-base text-[var(--onr-secondary-text)]">{section.subtitle}</p>
              </div>
              {isMinimalLined ? (
                <div className="mt-12 divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)]">
                  {pillars.map((pillar, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-center">
                      <span className="text-xs font-semibold tracking-widest text-[var(--onr-secondary-text)] md:col-span-2">
                        0{idx + 1}
                      </span>
                      <h3 className="font-heading text-lg font-semibold text-[var(--onr-dark-text)] md:col-span-4">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--onr-secondary-text)] md:col-span-6">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : isAsymmetricMag ? (
                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
                  {pillars.map((pillar, idx) => (
                    <div key={idx} className="onr-card flex gap-6 p-8">
                      <span className="font-heading text-4xl font-semibold leading-none text-[var(--onr-primary-blue)]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className={
                    isBrutalist
                      ? "mt-12 grid grid-cols-1 border-2 border-[var(--onr-dark-text)] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x-2 lg:divide-[var(--onr-dark-text)]"
                      : "mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                  }
                >
                  {pillars.map((pillar, idx) => {
                    const Icon = icons[idx % icons.length];
                    return (
                      <div
                        key={idx}
                        className={
                          isBrutalist
                            ? "bg-[var(--onr-soft-bg)] p-6"
                            : "onr-card bg-[var(--onr-soft-bg)] p-6"
                        }
                      >
                        <Icon className="h-6 w-6 text-[var(--onr-deep-blue)]" />
                        <h3 className="font-heading mt-4 text-lg font-semibold text-[var(--onr-dark-text)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                          {pillar.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        );
      }

      case "founder": {
        const rawMsg = String(content.message || "");
        const founderMsg =
          !rawMsg || rawMsg.includes("Editable in CMS")
            ? "At One Nine Rezo, we build developments that stay relevant for decades — rooted in clean title, honest architecture, and thoughtful human spaces."
            : rawMsg;
        const founderName = "Kranthi Kurapati";
        const founderRole = "Founder & Director, One Nine Rezo Private Limited";
        const rawBio = String(content.bio || "");
        const founderBio =
          !rawBio || rawBio.includes("Editable in CMS")
            ? "Leading land acquisition, architectural direction, and community delivery across Hyderabad."
            : rawBio;

        if (isAsymmetricMag) {
          return (
            <section key={section.id} className={`${altSurface} py-16 sm:py-20`}>
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveFootage(section.media_url, "/projects/nandana/footage/veranda-morning.jpg")}
                  alt={founderName}
                  loading="lazy"
                  className="mx-auto h-32 w-32 rounded-full border-2 border-[var(--onr-primary-blue)] object-cover"
                />
                <p className="mt-6 text-xs font-semibold text-[var(--onr-primary-blue)]">
                  Founder&apos;s Message
                </p>
                <blockquote className="font-heading mt-4 text-2xl italic leading-relaxed text-[var(--onr-dark-text)] sm:text-3xl">
                  &ldquo;{section.subtitle}&rdquo;
                </blockquote>
                <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                  {founderMsg}
                </p>
                <div className="mt-6 flex justify-center">
                  <Signature name={founderName} role={founderRole} />
                </div>
              </div>
            </section>
          );
        }

        return (
          <section key={section.id} className={`${altSurface} py-16 sm:py-20`}>
            <div
              className={`mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 ${
                isCardFramed ? "onr-card p-8 sm:p-12" : ""
              }`}
            >
              <div className="lg:col-span-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveFootage(section.media_url, "/projects/nandana/footage/veranda-morning.jpg")}
                  alt={founderName}
                  loading="lazy"
                  className="onr-card aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                  Founder&apos;s Message
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <blockquote className="mt-5 border-l-2 border-[var(--onr-primary-blue)] pl-5 text-lg italic leading-relaxed text-[var(--onr-dark-text)]">
                  &ldquo;{section.subtitle}&rdquo;
                </blockquote>
                <p className="mt-5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                  {founderMsg}
                </p>
                <p className="mt-3 text-xs text-[var(--onr-secondary-text)]">{founderBio}</p>
                <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-[var(--onr-hairline)] pt-5">
                  <Signature name={founderName} role={founderRole} />
                  {section.cta_primary_label && (
                    <Link
                      href={section.cta_primary_href || "/about"}
                      className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:text-[var(--onr-primary-blue)]"
                    >
                      {section.cta_primary_label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      }

      case "final_cta":
        if (isMinimalLined) {
          return (
            <section key={section.id} className="border-t border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-16 sm:py-20">
              <div className="mx-auto flex max-w-[1480px] flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
                <div className="max-w-2xl">
                  <h2 className="font-heading text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-base text-[var(--onr-secondary-text)]">{section.subtitle}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {section.cta_primary_label && (
                    <Link href={section.cta_primary_href || "/landowners"} className="btn btn-solid">
                      {section.cta_primary_label}
                    </Link>
                  )}
                  {section.cta_secondary_label && (
                    <Link href={section.cta_secondary_href || "/contact"} className="btn btn-line">
                      {section.cta_secondary_label}
                    </Link>
                  )}
                </div>
              </div>
            </section>
          );
        }

        if (isCardFramed) {
          return (
            <section key={section.id} className={`${baseSurface} py-20`}>
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="onr-card relative overflow-hidden bg-[#0F172A] p-10 text-center text-white sm:p-16">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveFootage(section.media_url, "/projects/nandana/footage/open-dining-twilight.jpg")}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-25"
                  />
                  <div className="relative z-10 mx-auto max-w-3xl">
                    <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{section.title}</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                      {section.subtitle}
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                      {section.cta_primary_label && (
                        <Link
                          href={section.cta_primary_href || "/landowners"}
                          className="bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-white/90"
                          style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
                        >
                          {section.cta_primary_label}
                        </Link>
                      )}
                      {section.cta_secondary_label && (
                        <Link
                          href={section.cta_secondary_href || "/contact"}
                          className="border border-white/40 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                          style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
                        >
                          {section.cta_secondary_label}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        return (
          <section key={section.id} className="relative overflow-hidden bg-[var(--onr-deep-blue)] py-16 sm:py-20 text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveFootage(section.media_url, "/projects/nandana/footage/open-dining-twilight.jpg")}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
              <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{section.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
                {section.subtitle}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                {section.cta_primary_label && (
                  <Magnet strength={6}>
                    <Link
                      href={section.cta_primary_href || "/landowners"}
                      className="inline-block bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-white/90"
                      style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
                    >
                      {section.cta_primary_label}
                    </Link>
                  </Magnet>
                )}
                {section.cta_secondary_label && (
                  <Link
                    href={section.cta_secondary_href || "/contact"}
                    className="border border-white/50 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                    style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
                  >
                    {section.cta_secondary_label}
                  </Link>
                )}
              </div>
            </div>
          </section>
        );

      default:
        return (
          <section key={section.id} className="py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                {section.title}
              </h2>
              <p className="mt-3 text-base text-[var(--onr-secondary-text)]">{section.subtitle}</p>
            </div>
          </section>
        );
    }
  }

  return (
    <PageThemeScope settings={settings} pageKey="home">
      <div className="flex min-h-screen flex-col">
        <MotionScrollProgress />
        <Navbar settings={settings} />
        <main className="flex-1">
          {sections.map((sec) => {
            const rendered = renderSection(sec);
            if (!rendered) return null;
            if (sec.section_key === "hero") return rendered;
            return (
              <InteractiveSectionShell key={sec.id}>
                {rendered}
              </InteractiveSectionShell>
            );
          })}
          <InteractiveSectionShell>
            <InteractiveFaqSection />
          </InteractiveSectionShell>
        </main>
        <Footer settings={settings} />
        <ContactDock />
      </div>
    </PageThemeScope>
  );
}
