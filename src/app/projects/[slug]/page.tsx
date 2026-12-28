import React from "react";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { Download, FileText, MapPin } from "lucide-react";
import { getGlobalSettings, getProjectBySlug, getSeoMetadata } from "@/lib/data/cms-queries";
import { getEmbedVideoUrl } from "@/lib/media/video-utils";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";
import { BlockRenderer } from "@/components/public/BlockRenderer";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { ProjectAqiBadge } from "@/components/public/ProjectAqiBadge";
import { ProjectCorridorMap } from "@/components/public/ProjectCorridorMap";
import { getProjectPagesContent } from "@/lib/site-content/store";
import { InteractiveGalleryLightbox } from "@/components/public/InteractiveGalleryLightbox";
import { ContactDock } from "@/components/public/ContactDock";
import { btnPrimary, btnSecondary, h2, lead, sectionPad, wrap } from "@/components/public/home-ui";
import { parseProjectDisplayConfig } from "@/lib/projects/location-defaults";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug, true);
  if (!project) return { title: "Project Not Found" };
  const seo = await getSeoMetadata("project", project.id);

  return {
    title: seo?.seo_title || project.name,
    description: seo?.meta_description || project.short_description,
    openGraph: {
      title: seo?.og_title || project.name,
      description: seo?.og_description || project.short_description,
      images: seo?.og_image_url
        ? [seo.og_image_url]
        : project.hero_config?.image
        ? [project.hero_config.image]
        : [],
    },
  };
}

export default async function ProjectLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "nandana") {
    redirect("/nandana");
  }
  const [settings, project, words] = await Promise.all([
    getGlobalSettings(),
    getProjectBySlug(slug, true),
    getProjectPagesContent(),
  ]);

  if (!project) {
    notFound();
  }

  const devDetails = (project.developer_details || {}) as Record<string, unknown>;
  const displayConfig = parseProjectDisplayConfig(devDetails, project.location, project.slug);
  const showAqi = displayConfig.showAqi;
  const lat = displayConfig.latitude;
  const lon = displayConfig.longitude;
  const sectionNav = displayConfig.sectionNav;
  const navLabels = sectionNav.labels || {};
  const hasCorridorMap =
    displayConfig.showCorridorMap &&
    displayConfig.nearbyLandmarks.some((l) => l.enabled !== false);
  const useCustomTheme = Boolean(devDetails.apply_custom_theme || project.is_microsite_enabled);
  const brand = project.microsite_branding;

  const primaryColor = useCustomTheme && brand?.primary_color ? brand.primary_color : settings.brand_colors.deep_blue;
  const accentColor = useCustomTheme && brand?.accent_color ? brand.accent_color : settings.brand_colors.nature_green;
  const bgColor = useCustomTheme && brand?.background_color ? brand.background_color : settings.brand_colors.pure_white;
  const textColor = useCustomTheme && brand?.text_color ? brand.text_color : settings.brand_colors.dark_text;

  const heroEmbed = getEmbedVideoUrl(project.hero_config?.video_url);
  const heroPosition = project.hero_config?.image_position || "right";

  const primaryCtaLabel = project.hero_config?.primary_cta_label || words.top.mainButton;
  const primaryCtaHref = project.hero_config?.primary_cta_href || "#project-enquiry";
  const secondaryCtaLabel =
    project.hero_config?.secondary_cta_label ||
    (project.brochures && project.brochures.length > 0 ? words.top.brochureButton : "");
  const secondaryCtaHref =
    project.hero_config?.secondary_cta_href ||
    (project.brochures && project.brochures.length > 0 ? project.brochures[0].url : "#downloads");

  const hasHighlights = project.highlights && project.highlights.length > 0;
  const hasAmenities = project.amenities && project.amenities.length > 0;
  const hasSpecs = project.specifications && project.specifications.length > 0;
  const hasLocation = project.location_advantages && project.location_advantages.length > 0;
  const hasGallery = project.gallery && project.gallery.length > 0;
  const hasFloorPlans = project.floor_plans && project.floor_plans.length > 0;
  const hasBrochures = project.brochures && project.brochures.length > 0;
  const hasVideos = project.videos && project.videos.length > 0;

  // The first "statistics" block is shown as the key facts strip under the hero.
  const factsBlock = project.sections?.find(
    (b) => b.type === "statistics" && !b.isHidden && b.stats && b.stats.length > 0
  );
  const facts = factsBlock?.stats || [];
  const customSections = (project.sections || []).filter(
    (b) => b.type !== "enquiry_form" && b !== factsBlock
  );

  const heroImage = project.hero_config?.image;
  const heroVideo = project.hero_config?.video_url;
  const hasHeroMedia = heroPosition !== "background" && Boolean(heroEmbed || heroVideo || heroImage);
  const heroMediaBox = "mx-auto aspect-video w-full max-w-5xl overflow-hidden bg-black sm:rounded-2xl";
  // Show the description under the title only if it is not the overview text again.
  const heroIntro =
    project.hero_config?.subheadline ||
    (project.full_description && project.short_description !== project.full_description
      ? project.short_description
      : "");

  const listHeading = "font-heading text-2xl font-semibold text-[var(--onr-dark-text)]";
  const list = "mt-5 divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)]";
  const listItem = "py-4 text-base leading-relaxed text-[var(--onr-dark-text)]";
  const anchor = "scroll-mt-[116px]";

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <Navbar settings={settings} />

      <main className="flex-1">
        {/* Hero: photo first, then the project name and facts */}
        <section className="relative overflow-hidden border-b border-[var(--onr-hairline)]">
          {heroPosition === "background" && heroImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={heroImage}
              alt={project.name}
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
          )}

          {hasHeroMedia && (
            <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-[1560px] sm:px-6 sm:pt-4 lg:px-8">
              {heroEmbed ? (
                <div className={heroMediaBox}>
                  <iframe
                    src={heroEmbed}
                    title={project.name}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : heroVideo ? (
                <div className={heroMediaBox}>
                  <video src={heroVideo} controls className="h-full w-full object-cover" />
                </div>
              ) : (
                <picture>
                  {project.hero_config?.mobile_image && (
                    <source media="(max-width: 767px)" srcSet={project.hero_config.mobile_image} />
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroImage}
                    alt={project.name}
                    fetchPriority="high"
                    className="aspect-[16/10] w-full object-cover sm:aspect-auto sm:max-h-[min(640px,calc(100svh/var(--screen-scale)-250px))] sm:min-h-[320px] sm:rounded-2xl"
                  />
                </picture>
              )}
            </div>
          )}

          <div className={`${wrap} relative z-10 grid grid-cols-1 gap-8 py-7 lg:grid-cols-12 lg:gap-12`}>
            <div className={`lg:col-span-7 ${heroPosition === "left" ? "lg:order-2" : ""}`}>
              {brand?.logo_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brand.logo_url} alt={project.name} className="mb-4 h-10 w-auto object-contain" />
              )}
              <h1 className="display-lg text-[var(--onr-dark-text)]">
                {project.hero_config?.headline || project.name}
              </h1>
              {project.hero_config?.headline && project.hero_config.headline !== project.name && (
                <p className="mt-2 text-base font-semibold" style={{ color: primaryColor }}>
                  {project.name}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--onr-secondary-text)]">
                {project.location && (
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0" style={{ color: primaryColor }} />
                    {project.location}
                  </span>
                )}
                {project.status_label && (
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {project.status_label}
                  </span>
                )}
                <span>{project.category}</span>
              </div>

              {heroIntro && (
                <p className={`mt-4 max-w-2xl ${lead}`}>
                  {heroIntro}
                </p>
              )}
            </div>

            {/* Actions, then who presents and who builds the project */}
            <div
              className={`space-y-4 lg:col-span-5 lg:self-start lg:pt-2 ${
                heroPosition === "left" ? "lg:order-1" : ""
              }`}
            >
              <div className="flex flex-wrap gap-3">
                <a href={primaryCtaHref} style={{ backgroundColor: primaryColor }} className={btnPrimary}>
                  <span>{primaryCtaLabel}</span>
                </a>
                {secondaryCtaLabel && (
                  <a
                    href={secondaryCtaHref}
                    target={
                      secondaryCtaHref.startsWith("http") || secondaryCtaHref.endsWith(".pdf") ? "_blank" : undefined
                    }
                    rel="noopener noreferrer"
                    className={btnSecondary}
                    style={{ borderColor: primaryColor, color: primaryColor }}
                  >
                    <Download className="h-4 w-4" />
                    <span>{secondaryCtaLabel}</span>
                  </a>
                )}
              </div>
              <RelationshipBadge
                relationshipType={project.relationship_type}
                developerName={project.developer_name}
              />
              {project.relationship_disclosure && (
                <p
                  className="max-w-xl text-sm leading-relaxed text-[var(--onr-secondary-text)]"
                >
                  {project.relationship_disclosure
                    .replace("One Nine Rezo is not the promoter, developer or builder of this project.", "")
                    .trim()}
                </p>
              )}
              {showAqi && project.location && (
                <ProjectAqiBadge
                  location={project.location}
                  latitude={lat}
                  longitude={lon}
                  mode={displayConfig.aqiMode}
                  customAqi={displayConfig.customAqi}
                  customPm25={displayConfig.customPm25}
                  customCategory={displayConfig.customAqiCategory}
                />
              )}
            </div>
          </div>

          {facts.length > 0 && (
            <div className={`${wrap} relative z-10`}>
              <h2 className="sr-only">{factsBlock?.title || "Key facts"}</h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--onr-hairline)] py-7 lg:grid-cols-4">
                {facts.map((fact, i) => (
                  <div key={i} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-sm text-[var(--onr-secondary-text)]">{fact.label}</dt>
                    <dd className="font-heading text-2xl font-semibold sm:text-3xl" style={{ color: primaryColor }}>
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>

        {/* Section navigation */}
        {sectionNav.enabled && (
          <nav aria-label="Project sections" className="sticky top-[68px] z-30 border-b border-[var(--onr-hairline)] bg-white/95 backdrop-blur-sm">
            <div className={`${wrap} flex items-center gap-6 text-sm font-medium`}>
              <div className="flex min-w-0 flex-1 gap-6 overflow-x-auto py-3 whitespace-nowrap text-[var(--onr-secondary-text)] [scrollbar-width:none]">
                {sectionNav.items.overview && (
                  <a href="#overview" className="hover:text-[var(--onr-deep-blue)]">
                    {navLabels.overview || words.menu.overview}
                  </a>
                )}
                {sectionNav.items.highlights && hasHighlights && (
                  <a href="#highlights" className="hover:text-[var(--onr-deep-blue)]">
                    {navLabels.highlights || words.menu.highlights}
                  </a>
                )}
                {sectionNav.items.amenities && hasAmenities && (
                  <a href="#amenities" className="hover:text-[var(--onr-deep-blue)]">
                    {navLabels.amenities || words.menu.amenities}
                  </a>
                )}
                {sectionNav.items.gallery && (hasGallery || hasVideos) && (
                  <a href="#gallery" className="hover:text-[var(--onr-deep-blue)]">
                    {navLabels.gallery || words.menu.gallery}
                  </a>
                )}
                {sectionNav.items.specifications && (hasSpecs || hasLocation) && (
                  <a href="#specifications" className="hover:text-[var(--onr-deep-blue)]">
                    {navLabels.specifications || words.menu.specifications}
                  </a>
                )}
                {sectionNav.items.location_map && hasCorridorMap && (
                  <a href="#location-map" className="hover:text-[var(--onr-deep-blue)]">
                    {navLabels.location_map || words.menu.map}
                  </a>
                )}
                {sectionNav.items.downloads && (hasBrochures || hasFloorPlans) && (
                  <a href="#downloads" className="hover:text-[var(--onr-deep-blue)]">
                    {navLabels.downloads || words.menu.downloads}
                  </a>
                )}
              </div>
              {sectionNav.items.enquiry && (
                <a href="#project-enquiry" style={{ color: primaryColor }} className="shrink-0 py-3 font-semibold">
                  {navLabels.enquiry || words.menu.enquire}
                </a>
              )}
            </div>
          </nav>
        )}

        {/* Overview */}
        <section id="overview" className={`${sectionPad} ${anchor}`}>
          <div className={`${wrap} grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-12`}>
            <h2 className={`${h2} lg:col-span-4`}>{words.headings.overview}</h2>
            <p className="max-w-3xl whitespace-pre-line text-lg leading-relaxed text-[var(--onr-secondary-text)] lg:col-span-8">
              {project.full_description || project.short_description}
            </p>
          </div>
        </section>

        {/* Highlights & amenities */}
        {(hasHighlights || hasAmenities) && (
          <section className={`bg-[var(--onr-soft-bg)] ${sectionPad}`}>
            <div className={`${wrap} grid grid-cols-1 items-start gap-12 lg:grid-cols-2`}>
              {hasHighlights && (
                <div id="highlights" className={anchor}>
                  <h2 className={listHeading}>{words.headings.highlights}</h2>
                  <ul className={list}>
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className={listItem}>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {hasAmenities && (
                <div id="amenities" className={anchor}>
                  <h2 className={listHeading}>{words.headings.amenities}</h2>
                  <ul className={list}>
                    {project.amenities.map((amenity, i) => (
                      <li key={i} className={listItem}>
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Gallery */}
        {(hasGallery || hasVideos) && (
          <section id="gallery" className={`${sectionPad} ${anchor}`}>
            <div className={wrap}>
              <h2 className={`mb-8 ${h2}`}>{words.headings.gallery}</h2>
              <InteractiveGalleryLightbox
                images={project.gallery || []}
                videos={project.videos || []}
                projectName={project.name}
              />
            </div>
          </section>
        )}

        {/* Specifications & location advantages */}
        {(hasSpecs || hasLocation) && (
          <section id="specifications" className={`bg-[var(--onr-soft-bg)] ${sectionPad} ${anchor}`}>
            <div className={`${wrap} grid grid-cols-1 items-start gap-12 lg:grid-cols-2`}>
              {hasSpecs && (
                <div>
                  <h2 className={listHeading}>{words.headings.specifications}</h2>
                  <dl className={list}>
                    {project.specifications.map((spec, i) => (
                      <div key={i} className="grid grid-cols-5 gap-4 py-4 text-base">
                        <dt className="col-span-2 text-[var(--onr-secondary-text)]">{spec.label}</dt>
                        <dd className="col-span-3 font-medium text-[var(--onr-dark-text)]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {hasLocation && (
                <div>
                  <h2 className={listHeading}>{words.headings.location}</h2>
                  <ul className={list}>
                    {project.location_advantages.map((advantage, i) => (
                      <li key={i} className={listItem}>
                        {advantage}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Map */}
        {hasCorridorMap && (
          <section id="location-map" className={`${sectionPad} ${anchor}`}>
            <div className={wrap}>
              <ProjectCorridorMap
                projectName={project.name}
                location={project.location}
                latitude={lat}
                longitude={lon}
                landmarks={displayConfig.nearbyLandmarks}
                showLandmarksList={displayConfig.showNearbyLandmarks}
                primaryColor={primaryColor}
                accentColor={accentColor}
                heading={words.headings.mapHeading}
                hint={words.headings.mapHint}
              />
            </div>
          </section>
        )}

        {/* Downloads */}
        {(hasFloorPlans || hasBrochures) && (
          <section
            id="downloads"
            className={`border-t border-[var(--onr-hairline)] ${sectionPad} ${anchor}`}
          >
            <div className={`${wrap} grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12`}>
              <h2 className={`${h2} lg:col-span-4`}>{words.headings.downloads}</h2>
              <ul className="max-w-3xl divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)] lg:col-span-8">
                {[...(project.brochures || []), ...(project.floor_plans || [])].map((file, i) => (
                  <li key={i}>
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 py-4 text-base font-medium text-[var(--onr-dark-text)] hover:text-[var(--onr-deep-blue)]"
                    >
                      <span className="flex items-center gap-3">
                        <FileText className="h-5 w-5 shrink-0" style={{ color: primaryColor }} />
                        {file.title}
                      </span>
                      <Download className="h-4 w-4 shrink-0 text-slate-500" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Custom sections */}
        {customSections.length > 0 && (
          <BlockRenderer
            blocks={customSections}
            projectId={project.id}
            projectName={project.name}
            sourcePage={`/projects/${project.slug}`}
            accentColor={primaryColor}
          />
        )}

        {/* Enquiry */}
        <section
          id="project-enquiry"
          className={`border-t border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] ${sectionPad} ${anchor}`}
        >
          <div className={`${wrap} grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12`}>
            <div className="lg:col-span-5">
              <h2 className={h2}>{words.enquiry.heading.replace("{project}", project.name)}</h2>
              <p className={`mt-3 max-w-md ${lead}`}>
                {words.enquiry.text}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-5 sm:p-8 lg:col-span-7">
              <EnquiryForm
                category="project"
                projectId={project.id}
                projectName={project.name}
                sourcePage={`/projects/${project.slug}`}
                accentColor={primaryColor}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
      <ContactDock />
    </div>
  );
}
