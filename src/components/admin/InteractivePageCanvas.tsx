"use client";

import React, { useState } from "react";
import { CheckCircle2, Image as ImageIcon, Plus, X } from "lucide-react";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import type { PageBlock, PageData } from "@/types/cms";

interface InteractivePageCanvasProps {
  page: PageData;
  onChange: (updated: PageData) => void;
}

export function InteractivePageCanvas({ page, onChange }: InteractivePageCanvasProps) {
  const [imageSectionIdx, setImageSectionIdx] = useState<number | null>(null);

  function updateSection(idx: number, patch: Partial<PageBlock>) {
    const next = [...(page.sections || [])];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...page, sections: next });
  }

  return (
    <div className="bg-white text-[var(--onr-dark-text)]">
      {/* Page Title Bar (Matches Public PageTitleBar) */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] px-8 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--onr-deep-blue)]">
            /{page.slug} · Click any text to edit live
          </div>
          <textarea
            rows={2}
            value={page.hero_config?.headline || page.title}
            onChange={(e) =>
              onChange({
                ...page,
                hero_config: { ...page.hero_config, headline: e.target.value },
              })
            }
            placeholder="Page Headline..."
            className="mt-3 w-full resize-none rounded-lg border border-transparent bg-transparent px-2 py-1 font-heading text-3xl font-semibold text-[var(--onr-dark-text)] outline-none transition hover:border-slate-300 focus:border-[var(--onr-deep-blue)] focus:bg-white"
          />
          <textarea
            rows={2}
            value={page.hero_config?.description || ""}
            onChange={(e) =>
              onChange({
                ...page,
                hero_config: { ...page.hero_config, description: e.target.value },
              })
            }
            placeholder="Click to add page description..."
            className="mt-2 w-full resize-none rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm leading-relaxed text-slate-600 outline-none transition hover:border-slate-300 focus:border-[var(--onr-deep-blue)] focus:bg-white"
          />
        </div>
      </section>

      {/* Live Interactive Sections */}
      <div className="mx-auto max-w-4xl space-y-8 px-8 py-10">
        {(page.sections || []).map((block, idx) => (
          <div
            key={block.id || idx}
            className="group relative rounded-xl border border-slate-200/80 bg-white p-6 transition hover:border-[var(--onr-deep-blue)]/40 hover:shadow-sm"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {block.type}
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...page,
                    sections: page.sections.filter((_, i) => i !== idx),
                  })
                }
                className="text-xs text-slate-400 opacity-0 hover:text-red-600 group-hover:opacity-100"
              >
                Remove Section
              </button>
            </div>

            <input
              type="text"
              value={block.title || ""}
              onChange={(e) => updateSection(idx, { title: e.target.value })}
              placeholder="Section Title..."
              className="w-full rounded-md border border-transparent bg-transparent px-1.5 py-1 font-heading text-xl font-semibold text-[var(--onr-dark-text)] outline-none hover:border-slate-300 focus:border-[var(--onr-deep-blue)] focus:bg-slate-50"
            />

            {(block.subtitle !== undefined || block.type === "hero") && (
              <input
                type="text"
                value={block.subtitle || ""}
                onChange={(e) => updateSection(idx, { subtitle: e.target.value })}
                placeholder="Section subtitle..."
                className="mt-1 w-full rounded-md border border-transparent bg-transparent px-1.5 py-1 text-sm text-slate-500 outline-none hover:border-slate-300 focus:border-[var(--onr-deep-blue)] focus:bg-slate-50"
              />
            )}

            {(block.body !== undefined || block.type === "text_image") && (
              <textarea
                rows={3}
                value={block.body || ""}
                onChange={(e) => updateSection(idx, { body: e.target.value })}
                placeholder="Click to write body copy..."
                className="mt-2 w-full resize-none rounded-md border border-transparent bg-transparent px-1.5 py-1 text-sm leading-relaxed text-slate-700 outline-none hover:border-slate-300 focus:border-[var(--onr-deep-blue)] focus:bg-slate-50"
              />
            )}

            {block.image && (
              <div className="relative mt-4 overflow-hidden rounded-lg border border-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={block.image} alt={block.title || ""} className="max-h-56 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImageSectionIdx(idx)}
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur hover:bg-black"
                >
                  <ImageIcon className="h-3.5 w-3.5" /> Change Image
                </button>
              </div>
            )}

            {Array.isArray(block.items) && (
              <div className="mt-4 space-y-2">
                {block.items.map((item, iIdx) => (
                  <div key={iIdx} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const nextItems = [...(block.items || [])];
                        nextItems[iIdx] = e.target.value;
                        updateSection(idx, { items: nextItems });
                      }}
                      className="flex-1 rounded border border-transparent px-1.5 py-0.5 text-sm outline-none hover:border-slate-300 focus:border-[var(--onr-deep-blue)]"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateSection(idx, { items: [...(block.items || []), "New item"] })
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                >
                  <Plus className="h-3 w-3" /> Add Bullet Item
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {imageSectionIdx !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="font-heading text-base font-semibold text-slate-900">
                Replace Section Image
              </h4>
              <button
                type="button"
                onClick={() => setImageSectionIdx(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <MediaDropzone
              label="Upload Image or Paste URL"
              value={page.sections[imageSectionIdx]?.image || ""}
              onChange={(url) => {
                updateSection(imageSectionIdx, { image: url });
                setImageSectionIdx(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
