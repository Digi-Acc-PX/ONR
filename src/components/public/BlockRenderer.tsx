import React from "react";
import Link from "next/link";
import { CheckCircle2, FileText } from "lucide-react";
import { getEmbedVideoUrl, isVideoUrl } from "@/lib/media/video-utils";
import type { PageBlock, Project } from "@/types/cms";
import { EnquiryForm } from "./EnquiryForm";
import { PortfolioGrid } from "./PortfolioGrid";
import { SmartMedia } from "./SmartMedia";

interface BlockRendererProps {
  blocks: PageBlock[];
  projects?: Project[];
  projectId?: string;
  projectName?: string;
  sourcePage?: string;
  accentColor?: string;
}

function getHeightClass(h?: PageBlock["sectionHeight"]) {
  switch (h) {
    case "compact":
      return "py-10";
    case "tall":
      return "py-24";
    case "fullscreen":
      return "min-h-[85vh] flex items-center py-20";
    default:
      return "py-16";
  }
}

function getWidthClass(w?: PageBlock["containerWidth"]) {
  switch (w) {
    case "narrow":
      return "max-w-3xl";
    case "standard":
      return "max-w-5xl";
    case "full":
      return "max-w-full px-6 sm:px-10";
    default:
      return "max-w-7xl";
  }
}

function getHeadingClass(size?: PageBlock["headingSize"]) {
  switch (size) {
    case "sm":
      return "font-heading text-xl font-semibold sm:text-2xl";
    case "md":
      return "font-heading text-2xl font-semibold sm:text-3xl";
    case "xl":
      return "display-xl";
    case "lg":
    default:
      return "display-md";
  }
}

function getAlignClass(align?: PageBlock["textAlignment"]) {
  if (align === "center") return "text-center mx-auto";
  if (align === "right") return "text-right ml-auto";
  return "text-left";
}

export function BlockRenderer({
  blocks,
  projects = [],
  projectId,
  projectName,
  sourcePage = "/",
  accentColor = "#24547A",
}: BlockRendererProps) {
  return (
    <div className="divide-y divide-slate-100">
      {blocks
        .filter((b) => !b.isHidden)
        .map((block) => {
          const sectionStyle: React.CSSProperties = {};
          if (block.backgroundColor) sectionStyle.backgroundColor = block.backgroundColor;
          if (block.textColor) sectionStyle.color = block.textColor;

          const heightCls = getHeightClass(block.sectionHeight);
          const widthCls = getWidthClass(block.containerWidth);
          const headingCls = getHeadingClass(block.headingSize);
          const alignCls = getAlignClass(block.textAlignment);
          const embedUrl = getEmbedVideoUrl(block.videoUrl);

          switch (block.type) {
            case "hero":
              return (
                <section
                  key={block.id}
                  style={sectionStyle}
                  className={`relative overflow-hidden bg-[var(--onr-soft-bg)] ${heightCls}`}
                >
                  {block.imagePosition === "background" && block.image && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={block.image}
                        alt={block.title || "Hero background"}
                        className="absolute inset-0 h-full w-full object-cover opacity-20"
                      />
                    </>
                  )}
                  <div
                    className={`relative z-10 mx-auto grid grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 ${widthCls}`}
                  >
                    <div
                      className={`${
                        block.image && block.imagePosition !== "background" && block.imagePosition !== "top"
                          ? block.imagePosition === "left"
                            ? "lg:col-span-6 lg:order-2"
                            : "lg:col-span-6"
                          : "lg:col-span-12"
                      } ${alignCls}`}
                    >
                      {block.title && (
                        <h2 data-cms-field={`section:${block.id}.title`} className={headingCls}>
                          {block.title}
                        </h2>
                      )}
                      {block.subtitle && (
                        <p
                          data-cms-field={`section:${block.id}.subtitle`}
                          className="mt-4 text-base leading-relaxed opacity-80"
                        >
                          {block.subtitle}
                        </p>
                      )}
                      {block.ctaLabel && block.ctaHref && (
                        <Link
                          href={block.ctaHref}
                          style={{ backgroundColor: block.accentColor || accentColor }}
                          className="mt-6 inline-block rounded-sm px-6 py-3 text-sm font-medium text-white"
                        >
                          {block.ctaLabel}
                        </Link>
                      )}
                    </div>
                    {block.image && block.imagePosition !== "background" && (
                      <div
                        className={
                          block.imagePosition === "top"
                            ? "lg:col-span-12 lg:order-first"
                            : block.imagePosition === "left"
                            ? "lg:col-span-6 lg:order-1"
                            : "lg:col-span-6"
                        }
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          data-cms-field={`section:${block.id}.image`}
                          src={block.image}
                          alt={block.title || "Architectural view"}
                          className="w-full rounded-sm border border-slate-200 object-cover"
                        />
                      </div>
                    )}
                  </div>
                </section>
              );

            case "text_image": {
              const isBgFill = block.imagePosition === "background" && Boolean(block.image);
              const overlayMode = block.imageOverlay || "dark";
              const bgSectionStyle: React.CSSProperties = {
                ...sectionStyle,
                ...(isBgFill && overlayMode === "dark" ? { color: "#FFFFFF" } : {}),
                ...(isBgFill && (overlayMode === "light" || overlayMode === "glass")
                  ? { color: "#0F172A" }
                  : {}),
              };
              return (
                <section
                  key={block.id}
                  data-cms-section={block.id}
                  style={bgSectionStyle}
                  className={`relative overflow-hidden ${heightCls}`}
                >
                  {isBgFill && block.image && (
                    <div className="pointer-events-none absolute inset-0 z-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={block.image}
                        alt={block.title || "Section background"}
                        style={{
                          opacity:
                            block.imageOpacity !== undefined
                              ? block.imageOpacity / 100
                              : undefined,
                          filter: block.imageBlur ? `blur(${block.imageBlur}px)` : undefined,
                          objectPosition: block.imageFocal || undefined,
                        }}
                        className="h-full w-full object-cover"
                      />
                      {overlayMode === "dark" && (
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(120deg, rgba(8,15,26,0.84) 0%, rgba(15,23,42,0.62) 55%, rgba(15,23,42,0.42) 100%)",
                          }}
                        />
                      )}
                      {overlayMode === "light" && (
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(120deg, rgba(255,255,255,0.92) 0%, rgba(248,250,252,0.82) 60%, rgba(255,255,255,0.68) 100%)",
                          }}
                        />
                      )}
                      {overlayMode === "glass" && (
                        <div className="absolute inset-0 bg-slate-900/20" />
                      )}
                    </div>
                  )}
                  <div
                    className={`relative z-10 mx-auto grid grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 ${widthCls}`}
                  >
                    <div
                      className={`${
                        (block.image || block.videoUrl) && !isBgFill
                          ? block.imagePosition === "left"
                            ? "lg:col-span-6 lg:order-2"
                            : block.imagePosition === "top"
                            ? "lg:col-span-12 lg:order-2"
                            : "lg:col-span-6"
                          : "lg:col-span-12"
                      } ${
                        isBgFill && overlayMode === "glass"
                          ? "rounded-2xl bg-white/88 p-8 backdrop-blur-md shadow-lg"
                          : ""
                      } ${alignCls}`}
                    >
                      {block.title && (
                        <h2 data-cms-field={`section:${block.id}.title`} className={headingCls}>
                          {block.title}
                        </h2>
                      )}
                      {block.body && (
                        <p
                          data-cms-field={`section:${block.id}.body`}
                          className="mt-4 whitespace-pre-line text-base leading-relaxed opacity-85"
                        >
                          {block.body}
                        </p>
                      )}
                    </div>
                    {(block.image || block.videoUrl) && !isBgFill && (
                      <div
                        className={
                          block.imagePosition === "top"
                            ? "lg:col-span-12 lg:order-1"
                            : block.imagePosition === "left"
                            ? "lg:col-span-6 lg:order-1"
                            : "lg:col-span-6"
                        }
                      >
                        {block.videoUrl || isVideoUrl(block.image) ? (
                          <div className="aspect-video overflow-hidden rounded-sm border border-slate-200 bg-black">
                            <SmartMedia
                              src={block.image}
                              videoUrl={block.videoUrl}
                              alt={block.title || "Section media"}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            data-cms-field={`section:${block.id}.image`}
                            src={block.image}
                            alt={block.title || "Section illustration"}
                            loading="lazy"
                            style={{
                              width: block.imageScale ? `${block.imageScale}%` : undefined,
                              height: block.imageHeight ? `${block.imageHeight}px` : undefined,
                              opacity:
                                block.imageOpacity !== undefined
                                  ? block.imageOpacity / 100
                                  : undefined,
                              filter: block.imageBlur ? `blur(${block.imageBlur}px)` : undefined,
                              objectPosition: block.imageFocal || undefined,
                            }}
                            className="mx-auto w-full rounded-sm border border-slate-200 object-cover"
                          />
                        )}
                      </div>
                    )}
                  </div>
                </section>
              );
            }

            case "full_width_image":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {(block.image || block.videoUrl) && (
                      block.videoUrl || isVideoUrl(block.image) ? (
                        <div className="aspect-video max-h-[560px] w-full overflow-hidden rounded-sm border border-slate-200 bg-black">
                          <SmartMedia
                            src={block.image}
                            videoUrl={block.videoUrl}
                            alt={block.title || "Section media"}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={block.image}
                          alt={block.title || "Architectural landscape"}
                          loading="lazy"
                          className="max-h-[560px] w-full rounded-sm border border-slate-200 object-cover"
                        />
                      )
                    )}
                    {block.title && (
                      <p className={`mt-3 text-sm opacity-75 ${alignCls}`}>{block.title}</p>
                    )}
                  </div>
                </section>
              );

            case "image_gallery":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-8 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {(block.images || []).map((img, idx) => (
                        <figure key={idx} className="overflow-hidden rounded-sm border border-slate-200 bg-white">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.url}
                            alt={img.alt || `Gallery image ${idx + 1}`}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover"
                          />
                          {img.caption && (
                            <figcaption className="p-3 text-xs text-[var(--onr-secondary-text)]">
                              {img.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "video":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-3 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    {block.subtitle && (
                      <p className={`mb-6 text-sm opacity-75 ${alignCls}`}>{block.subtitle}</p>
                    )}
                    {block.videoUrl && (
                      <div className="aspect-video overflow-hidden rounded-sm border border-slate-200 bg-slate-100">
                        {embedUrl ? (
                          <iframe
                            src={embedUrl}
                            title={block.title || "Video"}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <video src={block.videoUrl} controls className="h-full w-full object-cover" />
                        )}
                      </div>
                    )}
                  </div>
                </section>
              );

            case "project_grid":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-6 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    <PortfolioGrid projects={projects} />
                  </div>
                </section>
              );

            case "features":
            case "amenities":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-6 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {(block.items || []).map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-4 text-[var(--onr-dark-text)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--onr-nature-green)]" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "specifications":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-6 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    <div className="divide-y divide-slate-200 rounded-sm border border-slate-200 bg-white text-[var(--onr-dark-text)]">
                      {(block.specs || []).map((spec, idx) => (
                        <div key={idx} className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-3">
                          <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--onr-secondary-text)]">
                            {spec.label}
                          </dt>
                          <dd className="text-sm sm:col-span-2">{spec.value}</dd>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "location_map":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-6 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    {block.mapEmbedUrl ? (
                      <iframe
                        src={block.mapEmbedUrl}
                        title={block.title || "Location Map"}
                        className="h-96 w-full rounded-sm border border-slate-200"
                        loading="lazy"
                      />
                    ) : (
                      <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8 text-sm text-[var(--onr-secondary-text)]">
                        {block.body || "Location map embed URL can be configured in the CMS Page Builder."}
                      </div>
                    )}
                  </div>
                </section>
              );

            case "statistics":
              return (
                <section key={block.id} style={sectionStyle} className={`bg-[var(--onr-soft-bg)] ${heightCls}`}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-8 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                      {(block.stats || []).map((st, idx) => (
                        <div key={idx} className="rounded-sm border border-slate-200 bg-white p-6">
                          <div className="font-heading text-3xl font-semibold text-[var(--onr-deep-blue)]">
                            {st.value}
                          </div>
                          <div className="mt-1 text-xs uppercase tracking-wider text-[var(--onr-secondary-text)]">
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "testimonials":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-8 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {(block.testimonials || []).map((t, idx) => (
                        <blockquote
                          key={idx}
                          className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-6 text-[var(--onr-dark-text)]"
                        >
                          <p className="text-sm italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                          <footer className="mt-4 text-xs font-medium text-[var(--onr-deep-blue)]">
                            {t.author} {t.role ? `— ${t.role}` : ""}
                          </footer>
                        </blockquote>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "downloads":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && (
                      <h2 className={`mb-6 ${headingCls} ${alignCls}`}>{block.title}</h2>
                    )}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {(block.downloads || []).map((doc, idx) => (
                        <a
                          key={idx}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-sm border border-slate-200 bg-white p-4 transition-colors hover:border-[var(--onr-primary-blue)]"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-[var(--onr-deep-blue)]" />
                            <span className="text-sm font-medium text-[var(--onr-dark-text)]">
                              {doc.title}
                            </span>
                          </div>
                          <span className="text-xs uppercase text-[var(--onr-secondary-text)]">
                            {doc.fileType || "PDF"}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "cta":
              return (
                <section key={block.id} style={sectionStyle} className={`bg-[var(--onr-light-blue)] ${heightCls}`}>
                  <div className={`mx-auto px-4 text-center sm:px-6 lg:px-8 ${widthCls}`}>
                    {block.title && <h2 className={headingCls}>{block.title}</h2>}
                    {block.subtitle && (
                      <p className="mt-3 text-base opacity-80">{block.subtitle}</p>
                    )}
                    {block.ctaLabel && block.ctaHref && (
                      <Link
                        href={block.ctaHref}
                        style={{ backgroundColor: block.accentColor || accentColor }}
                        className="mt-6 inline-block rounded-sm px-6 py-3 text-sm font-medium text-white"
                      >
                        {block.ctaLabel}
                      </Link>
                    )}
                  </div>
                </section>
              );

            case "enquiry_form":
              return (
                <section key={block.id} id="enquire" style={sectionStyle} className={`bg-[var(--onr-soft-bg)] ${heightCls}`}>
                  <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-sm border border-slate-200 bg-white p-8">
                      {block.title && (
                        <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                          {block.title}
                        </h2>
                      )}
                      {block.subtitle && (
                        <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
                          {block.subtitle}
                        </p>
                      )}
                      <EnquiryForm
                        category={(block.enquiryCategory as "project") || "project"}
                        projectId={projectId}
                        projectName={projectName}
                        sourcePage={sourcePage}
                        accentColor={block.accentColor || accentColor}
                      />
                    </div>
                  </div>
                </section>
              );

            case "founder_message":
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto grid grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 ${widthCls}`}>
                    {block.image && (
                      <div className="lg:col-span-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={block.image}
                          alt={block.subtitle || "Founder"}
                          className="w-full rounded-sm border border-slate-200 object-cover"
                        />
                      </div>
                    )}
                    <div className={block.image ? "lg:col-span-8" : "lg:col-span-12"}>
                      {block.title && <h2 className={headingCls}>{block.title}</h2>}
                      {block.subtitle && (
                        <p className="mt-1 text-sm font-medium text-[var(--onr-deep-blue)]">
                          {block.subtitle}
                        </p>
                      )}
                      {block.body && (
                        <p className="mt-4 whitespace-pre-line text-base leading-relaxed opacity-80">
                          {block.body}
                        </p>
                      )}
                    </div>
                  </div>
                </section>
              );

            case "custom_content":
            default:
              return (
                <section key={block.id} style={sectionStyle} className={heightCls}>
                  <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthCls} ${alignCls}`}>
                    {block.title && <h2 className={headingCls}>{block.title}</h2>}
                    {block.body && (
                      <div className="mt-4 whitespace-pre-line text-base leading-relaxed opacity-80">
                        {block.body}
                      </div>
                    )}
                  </div>
                </section>
              );
          }
        })}
    </div>
  );
}
