import React from "react";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Download, FileText, MapPin } from "lucide-react";
import { getGlobalSettings, getProjectBySlug, getSeoMetadata } from "@/lib/data/cms-queries";
import { getEmbedVideoUrl } from "@/lib/media/video-utils";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";
import { BlockRenderer } from "@/components/public/BlockRenderer";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { ProjectAqiBadge } from "@/components/public/ProjectAqiBadge";
import { ProjectCorridorMap } from "@/components/public/ProjectCorridorMap";
import { MotionScrollProgress } from "@/components/public/MotionScrollProgress";
import { InteractiveGalleryLightbox } from "@/components/public/InteractiveGalleryLightbox";
import { ContactDock } from "@/components/public/ContactDock";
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
  const [settings, project] = await Promise.all([
    getGlobalSettings(),
    getProjectBySlug(slug, true),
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

  const primaryCtaLabel = project.hero_config?.primary_cta_label || "Enquire About This Project";
  const primaryCtaHref = project.hero_config?.primary_cta_href || "#project-enquiry";
  const secondaryCtaLabel =
    project.hero_config?.secondary_cta_label ||
    (project.brochures && project.brochures.length > 0 ? "Download Brochure" : "");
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
  const hasCustomSections = project.sections && project.sections.length > 0;

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <MotionScrollProgress />
      <Navbar settings={settings} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[var(--onr-hairline)] bg-gradient-to-b from-[var(--onr-light-blue)]/60 via-[var(--onr-soft-bg)] to-transparent py-16 lg:py-20">
          {heroPosition === "background" && project.hero_config?.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.hero_config.image}
              alt={project.name}
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
          )}
          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div
              className={
                heroPosition === "background"
                  ? "lg:col-span-12 max-w-3xl"
                  : heroPosition === "left"
                  ? "lg:col-span-6 lg:order-2"
                  : "lg:col-span-6"
              }
            >
              {brand?.logo_url && (
                <div className="mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.logo_url}
                    alt={project.name}
                    className="h-10 w-auto object-contain"
                  />
                </div>
              )}

              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span
                  className="border border-[var(--onr-hairline)] bg-[var(--onr-white)] px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: primaryColor, borderRadius: "var(--onr-radius, 0.375rem)" }}
                >
                  {project.category}
                </span>
                <span
                  className="rounded-sm px-3 py-1 text-xs font-medium text-white"
                  style={{ backgroundColor: accentColor }}
                >
                  {project.status_label}
                </span>
              </div>

              <h1 className="display-lg">{project.hero_config?.headline || project.name}</h1>
              {project.hero_config?.headline && project.hero_config.headline !== project.name && (
                <p
                  className="mt-2 text-sm font-semibold uppercase tracking-wider"
                  style={{ color: primaryColor }}
                >
                  {project.name}
                </p>
              )}

              {project.location && (
                <div className="mt-4 space-y-2.5">
                  <p className="flex items-center gap-2 text-sm opacity-80">
                    <MapPin className="h-4 w-4" style={{ color: primaryColor }} />
                    {project.location}
                  </p>
                  {showAqi && (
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
              )}

              <p className="mt-5 text-base leading-relaxed opacity-80">
                {project.hero_config?.subheadline ||
                  project.full_description ||
                  project.short_description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={primaryCtaHref}
                  style={{ backgroundColor: primaryColor, borderColor: primaryColor }}
                  className="btn text-white hover:opacity-90"
                >
                  {primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" />
                </a>
                {secondaryCtaLabel && (
                  <a
                    href={secondaryCtaHref}
                    target={secondaryCtaHref.startsWith("http") || secondaryCtaHref.endsWith(".pdf") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    style={{ borderColor: primaryColor, color: primaryColor }}
                    className="btn bg-white hover:bg-slate-50"
                  >
                    <Download className="h-4 w-4" />
                    {secondaryCtaLabel}
                  </a>
                )}
              </div>

              {/* Mandatory Relationship Disclosure */}
              <div className="mt-7 rounded-sm border border-[var(--onr-hairline)] bg-white p-4 text-[var(--onr-dark-text)]">
                <RelationshipBadge
                  relationshipType={project.relationship_type}
                  developerName={project.developer_name}
                />
                {project.relationship_disclosure && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--onr-secondary-text)]">
                    {project.relationship_disclosure
                      .replace("One Nine Rezo is not the promoter, developer or builder of this project.", "")
                      .trim()}
                  </p>
                )}
              </div>

            </div>

            {heroPosition !== "background" && (
              <div className={heroPosition === "left" ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"}>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white bg-[var(--onr-light-blue)] shadow-[0_24px_60px_-24px_rgba(36,84,122,0.35)]">
                  {heroEmbed ? (
                    <iframe
                      src={heroEmbed}
                      title={project.name}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : project.hero_config?.video_url ? (
                    <video
                      src={project.hero_config.video_url}
                      controls
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.hero_config?.image || "/projects/nandana/hero.jpg"}
                        alt={project.name}
                        className="hidden h-full w-full object-cover md:block"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          project.hero_config?.mobile_image ||
                          project.hero_config?.image ||
                          "/projects/nandana/hero.jpg"
                        }
                        alt={project.name}
                        className="h-full w-full object-cover md:hidden"
                      />
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Quick In-Page Section Nav */}
        {sectionNav.enabled && (
          <nav
            aria-label="Project sections"
            className="sticky top-[65px] z-30 border-b border-[var(--onr-hairline)] bg-white/95 backdrop-blur"
          >
            <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3 text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)] sm:px-6 lg:px-8">
              {sectionNav.items.overview && (
                <a href="#overview" className="whitespace-nowrap hover:text-[var(--onr-deep-blue)]">
                  {navLabels.overview || "Overview"}
                </a>
              )}
              {sectionNav.items.highlights && hasHighlights && (
                <a href="#highlights" className="whitespace-nowrap hover:text-[var(--onr-deep-blue)]">
                  {navLabels.highlights || "Highlights"}
                </a>
              )}
              {sectionNav.items.amenities && hasAmenities && (
                <a href="#amenities" className="whitespace-nowrap hover:text-[var(--onr-deep-blue)]">
                  {navLabels.amenities || "Amenities"}
                </a>
              )}
              {sectionNav.items.gallery && (hasGallery || hasVideos) && (
                <a href="#gallery" className="whitespace-nowrap hover:text-[var(--onr-deep-blue)]">
                  {navLabels.gallery || "Gallery & Footage"}
                </a>
              )}
              {sectionNav.items.specifications && (hasSpecs || hasLocation) && (
                <a href="#specifications" className="whitespace-nowrap hover:text-[var(--onr-deep-blue)]">
                  {navLabels.specifications || "Specifications & Location"}
                </a>
              )}
              {sectionNav.items.location_map && hasCorridorMap && (
                <a href="#location-map" className="whitespace-nowrap hover:text-[var(--onr-deep-blue)]">
                  {navLabels.location_map || "Map & Connectivity"}
                </a>
              )}
              {sectionNav.items.downloads && (hasFloorPlans || hasBrochures) && (
                <a href="#downloads" className="whitespace-nowrap hover:text-[var(--onr-deep-blue)]">
                  {navLabels.downloads || "Brochures & Plans"}
                </a>
              )}
              {sectionNav.items.enquiry && (
                <a
                  href="#project-enquiry"
                  style={{ color: primaryColor }}
                  className="ml-auto whitespace-nowrap font-semibold"
                >
                  {navLabels.enquiry || "Enquire →"}
                </a>
              )}
            </div>
          </nav>
        )}

        {/* Overview */}
        <section id="overview" className="py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="eyebrow" style={{ color: accentColor }}>
              {project.name}
            </p>
            <h2 className="display-md mt-2">Project Overview</h2>
            <p className="mt-4 whitespace-pre-line text-base leading-relaxed opacity-80">
              {project.full_description || project.short_description}
            </p>
          </div>
        </section>

        {/* Highlights & Amenities */}
        {(hasHighlights || hasAmenities) && (
          <section id="highlights" className="border-y border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-16 text-[var(--onr-dark-text)]">
            <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
              {hasHighlights && (
                <div>
                  <p className="eyebrow">Key Highlights</p>
                  <h2 className="font-heading mt-2 text-2xl font-semibold">
                    What Defines This Development
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {project.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-sm border border-[var(--onr-hairline)] bg-white p-4"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: primaryColor }} />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {hasAmenities && (
                <div id="amenities">
                  <p className="eyebrow" style={{ color: accentColor }}>
                    Amenities &amp; Spaces
                  </p>
                  <h2 className="font-heading mt-2 text-2xl font-semibold">
                    Planned Amenities
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {project.amenities.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-sm border border-[#78966B]/25 bg-[var(--onr-light-green)]/50 p-4"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentColor }} />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Gallery & Footage */}
        {(hasGallery || hasVideos) && (
          <section id="gallery" className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="eyebrow">Visuals &amp; Footage</p>
              <h2 className="font-heading mt-2 mb-8 text-2xl font-semibold">
                Project Gallery
              </h2>
              {(hasGallery || hasVideos) && (
                <InteractiveGalleryLightbox
                  images={project.gallery}
                  videos={project.videos}
                  projectName={project.name}
                />
              )}
            </div>
          </section>
        )}

        {/* Specifications & Location Advantages */}
        {(hasSpecs || hasLocation) && (
          <section id="specifications" className="border-t border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-16 text-[var(--onr-dark-text)]">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              {hasSpecs && (
                <div className={hasLocation ? "lg:col-span-6" : "lg:col-span-12"}>
                  <p className="eyebrow">Details</p>
                  <h2 className="font-heading mt-2 mb-5 text-2xl font-semibold">
                    Project Specifications
                  </h2>
                  <div className="divide-y divide-[var(--onr-hairline)] rounded-sm border border-[var(--onr-hairline)] bg-white">
                    {project.specifications.map((spec, idx) => (
                      <div key={idx} className="grid grid-cols-3 gap-3 px-5 py-3.5 text-sm">
                        <dt className="font-medium text-[var(--onr-secondary-text)]">{spec.label}</dt>
                        <dd className="col-span-2">{spec.value}</dd>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {hasLocation && (
                <div className={hasSpecs ? "lg:col-span-6" : "lg:col-span-12"}>
                  <p className="eyebrow">Connectivity</p>
                  <h2 className="font-heading mt-2 mb-5 text-2xl font-semibold">
                    Location Advantages
                  </h2>
                  <ul className="space-y-3">
                    {project.location_advantages.map((loc, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 rounded-sm border border-[var(--onr-hairline)] bg-white p-4 text-sm"
                      >
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: primaryColor }} />
                        <span>{loc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Interactive Corridor & Drive Map */}
        {hasCorridorMap && (
          <section id="location-map" className="border-t border-[var(--onr-hairline)] py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <ProjectCorridorMap
                projectName={project.name}
                location={project.location}
                latitude={lat}
                longitude={lon}
                landmarks={displayConfig.nearbyLandmarks}
                showLandmarksList={displayConfig.showNearbyLandmarks}
                primaryColor={primaryColor}
                accentColor={accentColor}
              />
            </div>
          </section>
        )}

        {/* Floor Plans & Brochures */}
        {(hasFloorPlans || hasBrochures) && (
          <section id="downloads" className="border-t border-[var(--onr-hairline)] py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="eyebrow">Documents &amp; Plans</p>
              <h2 className="font-heading mt-2 mb-6 text-2xl font-semibold">
                Brochures &amp; Floor Plans
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[...(project.brochures || []), ...(project.floor_plans || [])].map((doc, idx) => (
                  <a
                    key={idx}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-sm border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-4 text-[var(--onr-dark-text)] transition-colors hover:border-[var(--onr-primary-blue)] hover:bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5" style={{ color: primaryColor }} />
                      <span className="text-sm font-medium">{doc.title}</span>
                    </div>
                    <Download className="h-4 w-4 text-[var(--onr-secondary-text)]" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Custom Page Builder Sections */}
        {hasCustomSections && (
          <BlockRenderer
            blocks={project.sections.filter((s) => s.type !== "enquiry_form")}
            projectId={project.id}
            projectName={project.name}
            sourcePage={`/projects/${project.slug}`}
            accentColor={primaryColor}
          />
        )}

        {/* Dedicated Project Enquiry Section */}
        <section id="project-enquiry" className="border-t border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-20 text-[var(--onr-dark-text)]">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-sm border border-[var(--onr-hairline)] bg-white p-8 sm:p-10">
              <p className="eyebrow">Project Enquiry</p>
              <h2 className="font-heading mt-2 text-2xl font-semibold">
                Enquire About {project.name}
              </h2>
              <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
                Submit your details to connect with our team regarding this development.
              </p>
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
