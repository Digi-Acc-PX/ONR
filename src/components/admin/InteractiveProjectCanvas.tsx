"use client";

import React, { useState } from "react";
import { CheckCircle2, Image as ImageIcon, MapPin, Plus, Sparkles, X } from "lucide-react";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import type { Project } from "@/types/cms";

interface InteractiveProjectCanvasProps {
  project: Project;
  onChange: (updated: Project) => void;
}

const QUICK_IMAGES = [
  { label: "NANDANA Orchard", url: "/projects/nandana/footage/hero-morning-sky.jpg" },
  { label: "Garden Kitchen", url: "/projects/nandana/footage/garden-kitchen-pavilion.jpg" },
  { label: "80/20 Plunge Pool", url: "/projects/nandana/footage/private-plunge-pool.jpg" },
  { label: "Estate Canopy", url: "/projects/nandana/facade.jpg" },
  { label: "MyCasa Gardens", url: "/projects/mycasa/gardens.jpg" },
  { label: "MyCasa Street", url: "/projects/mycasa/street.jpg" },
];

export function InteractiveProjectCanvas({
  project,
  onChange,
}: InteractiveProjectCanvasProps) {
  const [imageTarget, setImageTarget] = useState<
    | { kind: "hero" }
    | { kind: "gallery"; index: number }
    | { kind: "section"; index: number }
    | null
  >(null);

  const isNandana = project.slug === "nandana";
  const primary = project.microsite_branding?.primary_color || (isNandana ? "#1B3B2B" : "#24547A");
  const accent = project.microsite_branding?.accent_color || (isNandana ? "#A67C00" : "#78966B");
  const bg = project.microsite_branding?.background_color || (isNandana ? "#F7F5EF" : "#FFFFFF");
  const textCol = project.microsite_branding?.text_color || "#1E2622";
  const placement = project.hero_config?.image_position || "background";
  const heroImg = project.hero_config?.image || "/projects/nandana/footage/hero-morning-sky.jpg";

  function applyImageUrl(url: string) {
    if (!imageTarget) return;
    if (imageTarget.kind === "hero") {
      onChange({
        ...project,
        hero_config: { ...project.hero_config, image: url },
      });
    } else if (imageTarget.kind === "gallery") {
      const next = [...(project.gallery || [])];
      if (next[imageTarget.index]) {
        next[imageTarget.index] = { ...next[imageTarget.index], url };
        onChange({ ...project, gallery: next });
      }
    } else if (imageTarget.kind === "section") {
      const next = [...(project.sections || [])];
      if (next[imageTarget.index]) {
        next[imageTarget.index] = { ...next[imageTarget.index], image: url };
        onChange({ ...project, sections: next });
      }
    }
    setImageTarget(null);
  }

  return (
    <div className="relative" style={{ backgroundColor: bg, color: textCol }}>
      {/* Simulated Sticky Frontend Navbar */}
      <div className="flex items-center justify-between border-b border-black/10 bg-white/95 px-6 py-3 backdrop-blur">
        <div className="flex items-center gap-3">
          <span
            className="font-heading text-base font-semibold tracking-wider"
            style={{ color: primary }}
          >
            {project.name || "Project Name"}
          </span>
          <span className="rounded-full border border-black/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
            {project.status_label || "Open"}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
          <span className="hidden sm:inline">Click any text or image below to edit live</span>
          <span
            className="rounded-md px-3 py-1.5 text-xs font-semibold text-white"
            style={{ backgroundColor: primary }}
          >
            Enquire Now
          </span>
        </div>
      </div>

      {/* HERO SECTION (Supports Full Background / Media Right / Media Left) */}
      {placement === "background" ? (
        <section
          className="group relative flex min-h-[430px] items-center overflow-hidden text-white"
          style={{ backgroundColor: primary }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImg}
            alt={project.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${primary}73, ${primary}ba)`,
            }}
          />

          <button
            type="button"
            onClick={() => setImageTarget({ kind: "hero" })}
            className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-medium text-white opacity-85 backdrop-blur transition hover:bg-black/85 group-hover:opacity-100"
          >
            <ImageIcon className="h-3.5 w-3.5" /> Change Hero Image
          </button>

          <div className="relative z-10 mx-auto w-full max-w-4xl px-6 py-14 sm:px-10">
            <div className="flex items-center gap-1.5 text-white/85">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <input
                type="text"
                value={project.location}
                onChange={(e) => onChange({ ...project, location: e.target.value })}
                placeholder="Project location..."
                className="w-full rounded border border-transparent bg-transparent px-1 py-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/95 outline-none transition hover:border-white/40 focus:border-white focus:bg-black/25"
              />
            </div>

            <textarea
              rows={2}
              value={project.hero_config?.headline || ""}
              onChange={(e) =>
                onChange({
                  ...project,
                  hero_config: { ...project.hero_config, headline: e.target.value },
                })
              }
              placeholder="Click to type your Hero Headline..."
              className="mt-3 w-full resize-none rounded-lg border border-transparent bg-transparent px-2 py-1 font-heading text-3xl font-semibold leading-tight text-white outline-none transition hover:border-white/40 focus:border-white focus:bg-black/25 sm:text-4xl"
            />

            <textarea
              rows={2}
              value={project.hero_config?.subheadline || ""}
              onChange={(e) =>
                onChange({
                  ...project,
                  hero_config: { ...project.hero_config, subheadline: e.target.value },
                })
              }
              placeholder="Click to type your Hero Subheadline..."
              className="mt-2 w-full resize-none rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm leading-relaxed text-white/90 outline-none transition hover:border-white/40 focus:border-white focus:bg-black/25 sm:text-base"
            />
          </div>
        </section>
      ) : (
        <section className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 px-6 py-12 md:grid-cols-2">
          <div className={placement === "left" ? "md:order-2" : ""}>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: accent }}>
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <input
                type="text"
                value={project.location}
                onChange={(e) => onChange({ ...project, location: e.target.value })}
                className="w-full rounded border border-transparent bg-transparent px-1 py-0.5 outline-none hover:border-slate-300 focus:border-slate-400 focus:bg-white"
              />
            </div>
            <textarea
              rows={3}
              value={project.hero_config?.headline || ""}
              onChange={(e) =>
                onChange({
                  ...project,
                  hero_config: { ...project.hero_config, headline: e.target.value },
                })
              }
              className="mt-2 w-full resize-none rounded-lg border border-transparent bg-transparent px-1.5 py-1 font-heading text-3xl font-semibold leading-tight outline-none hover:border-slate-300 focus:border-slate-400 focus:bg-white"
              style={{ color: primary }}
            />
            <textarea
              rows={3}
              value={project.hero_config?.subheadline || ""}
              onChange={(e) =>
                onChange({
                  ...project,
                  hero_config: { ...project.hero_config, subheadline: e.target.value },
                })
              }
              className="mt-2 w-full resize-none rounded-lg border border-transparent bg-transparent px-1.5 py-1 text-sm leading-relaxed opacity-85 outline-none hover:border-slate-300 focus:border-slate-400 focus:bg-white"
            />
          </div>
          <div className={`group relative overflow-hidden rounded-xl border border-black/10 ${placement === "left" ? "md:order-1" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroImg} alt={project.name} className="aspect-[16/10] w-full object-cover" />
            <button
              type="button"
              onClick={() => setImageTarget({ kind: "hero" })}
              className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur transition hover:bg-black"
            >
              <ImageIcon className="h-3.5 w-3.5" /> Change Image
            </button>
          </div>
        </section>
      )}

      {/* OVERVIEW & HIGHLIGHTS */}
      <section className="mx-auto max-w-5xl space-y-8 px-6 py-10">
        <div className="rounded-xl border border-black/10 bg-white/80 p-6">
          <div className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
            Development Overview
          </div>
          <textarea
            rows={3}
            value={project.full_description || ""}
            onChange={(e) => onChange({ ...project, full_description: e.target.value })}
            placeholder="Click to write full development overview..."
            className="mt-2 w-full resize-none rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm leading-relaxed outline-none transition hover:border-slate-300 focus:border-slate-400 focus:bg-white"
          />
        </div>

        {/* Highlights + Amenities Live Editor */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-black/10 bg-white/80 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-heading text-base font-semibold" style={{ color: primary }}>
                Key Highlights
              </h3>
              <button
                type="button"
                onClick={() =>
                  onChange({ ...project, highlights: [...(project.highlights || []), "New highlight"] })
                }
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium hover:bg-black/5"
                style={{ color: primary }}
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
            <div className="space-y-2">
              {(project.highlights || []).map((item, idx) => (
                <div key={idx} className="group flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: accent }} />
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => {
                      const next = [...project.highlights];
                      next[idx] = e.target.value;
                      onChange({ ...project, highlights: next });
                    }}
                    className="flex-1 rounded border border-transparent bg-transparent px-1.5 py-0.5 text-sm outline-none hover:border-slate-300 focus:border-slate-400 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...project,
                        highlights: project.highlights.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-slate-400 opacity-0 hover:text-red-600 group-hover:opacity-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-black/10 bg-white/80 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-heading text-base font-semibold" style={{ color: primary }}>
                Amenities &amp; Experiences
              </h3>
              <button
                type="button"
                onClick={() =>
                  onChange({ ...project, amenities: [...(project.amenities || []), "New amenity"] })
                }
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium hover:bg-black/5"
                style={{ color: primary }}
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
            <div className="space-y-2">
              {(project.amenities || []).map((item, idx) => (
                <div key={idx} className="group flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0" style={{ color: accent }} />
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => {
                      const next = [...project.amenities];
                      next[idx] = e.target.value;
                      onChange({ ...project, amenities: next });
                    }}
                    className="flex-1 rounded border border-transparent bg-transparent px-1.5 py-0.5 text-sm outline-none hover:border-slate-300 focus:border-slate-400 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...project,
                        amenities: project.amenities.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-slate-400 opacity-0 hover:text-red-600 group-hover:opacity-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* VISUAL GALLERY */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-heading text-lg font-semibold" style={{ color: primary }}>
              Visual Gallery
            </h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...project,
                  gallery: [
                    ...(project.gallery || []),
                    { url: "/projects/nandana/footage/garden-kitchen-pavilion.jpg", alt: "New gallery photo" },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
              style={{ color: primary }}
            >
              <Plus className="h-3.5 w-3.5" /> Add Photo
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {(project.gallery || []).map((g, idx) => (
              <div
                key={idx}
                className="group overflow-hidden rounded-xl border border-black/10 bg-white shadow-xs"
              >
                <div className="relative aspect-[16/10] bg-slate-100">
                  {g.url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={g.url} alt={g.alt} className="h-full w-full object-cover" />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/45 opacity-0 transition group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => setImageTarget({ kind: "gallery", index: idx })}
                      className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-900 shadow"
                    >
                      Change Photo
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...project,
                          gallery: project.gallery.filter((_, i) => i !== idx),
                        })
                      }
                      className="rounded-lg bg-red-600 px-2 py-1 text-xs font-semibold text-white shadow"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={g.alt}
                  onChange={(e) => {
                    const next = [...project.gallery];
                    next[idx] = { ...next[idx], alt: e.target.value };
                    onChange({ ...project, gallery: next });
                  }}
                  placeholder="Photo caption..."
                  className="w-full border-t border-black/5 bg-white px-3 py-2 text-xs text-slate-600 outline-none focus:bg-slate-50"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Image Picker & Upload Modal */}
      {imageTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="font-heading text-base font-semibold text-slate-900">
                Choose or Upload Image
              </h4>
              <button
                type="button"
                onClick={() => setImageTarget(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <MediaDropzone
              label="Upload New Image or Paste URL"
              value={
                imageTarget.kind === "hero"
                  ? heroImg
                  : imageTarget.kind === "gallery"
                  ? project.gallery[imageTarget.index]?.url || ""
                  : ""
              }
              onChange={(url) => applyImageUrl(url)}
            />

            <div>
              <div className="mb-2 text-xs font-medium text-slate-500">Quick Select Estate Photos</div>
              <div className="grid grid-cols-3 gap-2">
                {QUICK_IMAGES.map((q) => (
                  <button
                    key={q.url}
                    type="button"
                    onClick={() => applyImageUrl(q.url)}
                    className="group overflow-hidden rounded-lg border border-slate-200 text-left hover:border-[var(--onr-deep-blue)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={q.url} alt={q.label} className="aspect-[16/10] w-full object-cover" />
                    <div className="truncate px-2 py-1 text-[10px] font-medium text-slate-700">
                      {q.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
