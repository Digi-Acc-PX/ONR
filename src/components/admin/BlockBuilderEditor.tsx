"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Copy, Eye, EyeOff, Monitor, Plus, Smartphone, Sparkles, Trash2 } from "lucide-react";
import { SECTION_TEMPLATES, SECTION_THEME_PRESETS } from "@/lib/templates/cms-templates";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import type { BlockType, PageBlock } from "@/types/cms";

const BLOCK_TYPES: Array<{ type: BlockType; label: string }> = [
  { type: "hero", label: "Hero" },
  { type: "text_image", label: "Text & Image" },
  { type: "full_width_image", label: "Full-Width Image" },
  { type: "image_gallery", label: "Image Gallery" },
  { type: "video", label: "YouTube / Video" },
  { type: "project_grid", label: "Project Grid" },
  { type: "features", label: "Features" },
  { type: "amenities", label: "Amenities" },
  { type: "specifications", label: "Specifications" },
  { type: "location_map", label: "Location Map" },
  { type: "testimonials", label: "Testimonials" },
  { type: "statistics", label: "Statistics" },
  { type: "cta", label: "Call to Action" },
  { type: "enquiry_form", label: "Enquiry Form" },
  { type: "downloads", label: "Downloads / Brochures" },
  { type: "founder_message", label: "Founder Message" },
  { type: "custom_content", label: "Custom Content" },
];

interface BlockBuilderEditorProps {
  blocks: PageBlock[];
  onChange: (blocks: PageBlock[]) => void;
}

export function BlockBuilderEditor({ blocks, onChange }: BlockBuilderEditorProps) {
  const [newType, setNewType] = useState<BlockType>("text_image");
  const [selectedTemplate, setSelectedTemplate] = useState(SECTION_TEMPLATES[0].id);
  const [previewMode, setPreviewMode] = useState<"edit" | "desktop" | "mobile">("edit");

  function addBlock() {
    const id = `blk-${Date.now()}`;
    const created: PageBlock = {
      id,
      type: newType,
      title: `New ${newType.replace("_", " ")} section`,
      subtitle: "",
      body: "",
      items: newType === "features" || newType === "amenities" ? ["Item 1", "Item 2"] : undefined,
      specs: newType === "specifications" ? [{ label: "Spec", value: "Detail" }] : undefined,
    };
    onChange([...blocks, created]);
  }

  function addFromTemplate() {
    const tpl = SECTION_TEMPLATES.find((t) => t.id === selectedTemplate);
    if (!tpl) return;
    onChange([...blocks, { ...tpl.block, id: `blk-${Date.now()}` }]);
  }

  function updateBlock(index: number, patch: Partial<PageBlock>) {
    const next = [...blocks];
    next[index] = { ...next[index], ...patch };
    onChange(next);
  }

  function moveBlock(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  function duplicateBlock(index: number) {
    const copy = { ...blocks[index], id: `blk-${Date.now()}` };
    const next = [...blocks];
    next.splice(index + 1, 0, copy);
    onChange(next);
  }

  function removeBlock(index: number) {
    onChange(blocks.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as BlockType)}
            className="rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          >
            {BLOCK_TYPES.map((bt) => (
              <option key={bt.type} value={bt.type}>
                {bt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={addBlock}
            className="inline-flex items-center gap-1 rounded-sm bg-[var(--onr-deep-blue)] px-3 py-1.5 text-xs font-medium text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Add Blank
          </button>

          <span className="mx-1 text-slate-300">|</span>

          <select
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          >
            {SECTION_TEMPLATES.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                Template: {tpl.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={addFromTemplate}
            className="inline-flex items-center gap-1 rounded-sm border border-[var(--onr-deep-blue)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--onr-deep-blue)] hover:bg-[var(--onr-light-blue)]"
          >
            <Sparkles className="h-3.5 w-3.5" /> Insert Template
          </button>
        </div>

        <div className="flex items-center gap-1 rounded-sm border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setPreviewMode("edit")}
            className={`rounded-sm px-2.5 py-1 text-xs ${
              previewMode === "edit" ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)] font-medium" : "text-slate-600"
            }`}
          >
            Editor
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("desktop")}
            className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-xs ${
              previewMode === "desktop" ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)] font-medium" : "text-slate-600"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" /> Desktop
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("mobile")}
            className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-xs ${
              previewMode === "mobile" ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)] font-medium" : "text-slate-600"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" /> Mobile
          </button>
        </div>
      </div>

      {previewMode !== "edit" ? (
        <div
          className={`mx-auto rounded-sm border border-slate-300 bg-white p-6 ${
            previewMode === "mobile" ? "max-w-sm" : "w-full"
          }`}
        >
          <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {previewMode} Section Layout Preview
          </div>
          <div className="space-y-4">
            {blocks
              .filter((b) => !b.isHidden)
              .map((b) => (
                <div
                  key={b.id}
                  style={{
                    backgroundColor: b.backgroundColor || undefined,
                    color: b.textColor || undefined,
                    textAlign: b.textAlignment || "left",
                  }}
                  className="rounded-sm border border-slate-200 p-4"
                >
                  <div className="text-[10px] uppercase tracking-wider opacity-70">
                    {b.type} • {b.sectionHeight || "standard"} • img:{b.imagePosition || "right"}
                  </div>
                  <div className="font-heading mt-1 text-base font-semibold">{b.title}</div>
                  {b.subtitle && <p className="mt-1 text-xs opacity-75">{b.subtitle}</p>}
                  {b.body && <p className="mt-2 text-xs opacity-80">{b.body}</p>}
                </div>
              ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {blocks.length === 0 && (
            <p className="rounded-sm border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
              No sections yet. Add a blank block or insert one of the 5 section templates above.
            </p>
          )}

          {blocks.map((block, index) => (
            <div
              key={block.id}
              className={`rounded-sm border bg-white p-4 ${
                block.isHidden ? "border-slate-200 opacity-60" : "border-slate-200"
              }`}
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="rounded-sm bg-[var(--onr-light-blue)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                  {block.type.replace("_", " ")}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveBlock(index, -1)}
                    title="Move Up"
                    className="rounded-sm p-1 text-slate-500 hover:bg-slate-100"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveBlock(index, 1)}
                    title="Move Down"
                    className="rounded-sm p-1 text-slate-500 hover:bg-slate-100"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateBlock(index)}
                    title="Duplicate"
                    className="rounded-sm p-1 text-slate-500 hover:bg-slate-100"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateBlock(index, { isHidden: !block.isHidden })}
                    title={block.isHidden ? "Show" : "Hide"}
                    className="rounded-sm p-1 text-slate-500 hover:bg-slate-100"
                  >
                    {block.isHidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeBlock(index)}
                    title="Delete"
                    className="rounded-sm p-1 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">Title</label>
                  <input
                    type="text"
                    value={block.title || ""}
                    onChange={(e) => updateBlock(index, { title: e.target.value })}
                    className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">Subtitle</label>
                  <input
                    type="text"
                    value={block.subtitle || ""}
                    onChange={(e) => updateBlock(index, { subtitle: e.target.value })}
                    className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              {(block.type === "text_image" ||
                block.type === "custom_content" ||
                block.type === "founder_message" ||
                block.type === "location_map") && (
                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">Body Text</label>
                  <textarea
                    rows={3}
                    value={block.body || ""}
                    onChange={(e) => updateBlock(index, { body: e.target.value })}
                    className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {(block.type === "hero" ||
                block.type === "text_image" ||
                block.type === "full_width_image" ||
                block.type === "founder_message") && (
                <div className="mt-3">
                  <MediaDropzone
                    label="Section Image"
                    value={block.image || ""}
                    onChange={(url) => updateBlock(index, { image: url })}
                    hint="Drag & drop section photo"
                  />
                </div>
              )}

              {(block.type === "video" ||
                block.type === "hero" ||
                block.type === "text_image" ||
                block.type === "full_width_image") && (
                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">
                    YouTube Link or Direct Video URL
                  </label>
                  <input
                    type="text"
                    value={block.videoUrl || ""}
                    onChange={(e) => updateBlock(index, { videoUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=... or .mp4 URL"
                    className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {(block.type === "features" || block.type === "amenities") && (
                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">
                    Items (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={(block.items || []).join("\n")}
                    onChange={(e) =>
                      updateBlock(index, {
                        items: e.target.value.split("\n").filter((x) => x.trim().length > 0),
                      })
                    }
                    className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {(block.type === "hero" || block.type === "cta") && (
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      Primary Button Label
                    </label>
                    <input
                      type="text"
                      value={block.ctaLabel || ""}
                      onChange={(e) => updateBlock(index, { ctaLabel: e.target.value })}
                      className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      Primary Button Link
                    </label>
                    <input
                      type="text"
                      value={block.ctaHref || ""}
                      onChange={(e) => updateBlock(index, { ctaHref: e.target.value })}
                      className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      Secondary Button Label
                    </label>
                    <input
                      type="text"
                      value={block.secondaryCtaLabel || ""}
                      onChange={(e) => updateBlock(index, { secondaryCtaLabel: e.target.value })}
                      className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      Secondary Button Link
                    </label>
                    <input
                      type="text"
                      value={block.secondaryCtaHref || ""}
                      onChange={(e) => updateBlock(index, { secondaryCtaHref: e.target.value })}
                      className="w-full rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              )}

              {/* 1-Click Section Theme Swatches */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Section Theme:
                </span>
                {SECTION_THEME_PRESETS.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() =>
                      updateBlock(index, {
                        backgroundColor: theme.bg,
                        textColor: theme.text,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-700 hover:border-[var(--onr-deep-blue)]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-slate-300"
                      style={{ backgroundColor: theme.bg }}
                    />
                    {theme.name}
                  </button>
                ))}
              </div>

              {/* Design, Size & Placement Controls */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3 sm:grid-cols-6">
                <div>
                  <label className="mb-1 block text-[10px] font-medium text-slate-500">
                    Placement
                  </label>
                  <select
                    value={block.imagePosition || "right"}
                    onChange={(e) =>
                      updateBlock(index, {
                        imagePosition: e.target.value as PageBlock["imagePosition"],
                      })
                    }
                    className="w-full rounded-sm border border-slate-300 px-2 py-1 text-[11px]"
                  >
                    <option value="right">Image Right</option>
                    <option value="left">Image Left</option>
                    <option value="top">Image Top</option>
                    <option value="background">Background</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-medium text-slate-500">
                    Text Align
                  </label>
                  <select
                    value={block.textAlignment || "left"}
                    onChange={(e) =>
                      updateBlock(index, {
                        textAlignment: e.target.value as PageBlock["textAlignment"],
                      })
                    }
                    className="w-full rounded-sm border border-slate-300 px-2 py-1 text-[11px]"
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-medium text-slate-500">
                    Height
                  </label>
                  <select
                    value={block.sectionHeight || "standard"}
                    onChange={(e) =>
                      updateBlock(index, {
                        sectionHeight: e.target.value as PageBlock["sectionHeight"],
                      })
                    }
                    className="w-full rounded-sm border border-slate-300 px-2 py-1 text-[11px]"
                  >
                    <option value="compact">Compact</option>
                    <option value="standard">Standard</option>
                    <option value="tall">Tall</option>
                    <option value="fullscreen">Fullscreen</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-medium text-slate-500">
                    Width
                  </label>
                  <select
                    value={block.containerWidth || "wide"}
                    onChange={(e) =>
                      updateBlock(index, {
                        containerWidth: e.target.value as PageBlock["containerWidth"],
                      })
                    }
                    className="w-full rounded-sm border border-slate-300 px-2 py-1 text-[11px]"
                  >
                    <option value="narrow">Narrow</option>
                    <option value="standard">Standard</option>
                    <option value="wide">Wide</option>
                    <option value="full">Full Bleed</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-medium text-slate-500">
                    Heading Size
                  </label>
                  <select
                    value={block.headingSize || "lg"}
                    onChange={(e) =>
                      updateBlock(index, {
                        headingSize: e.target.value as PageBlock["headingSize"],
                      })
                    }
                    className="w-full rounded-sm border border-slate-300 px-2 py-1 text-[11px]"
                  >
                    <option value="sm">Small</option>
                    <option value="md">Medium</option>
                    <option value="lg">Large</option>
                    <option value="xl">Display XL</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-medium text-slate-500">
                    Bg / Text Color
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      type="color"
                      value={block.backgroundColor || "#ffffff"}
                      onChange={(e) => updateBlock(index, { backgroundColor: e.target.value })}
                      title="Background Color"
                      className="h-6 w-7 rounded-sm border border-slate-300"
                    />
                    <input
                      type="color"
                      value={block.textColor || "#263746"}
                      onChange={(e) => updateBlock(index, { textColor: e.target.value })}
                      title="Text Color"
                      className="h-6 w-7 rounded-sm border border-slate-300"
                    />
                    {(block.backgroundColor || block.textColor) && (
                      <button
                        type="button"
                        onClick={() => updateBlock(index, { backgroundColor: "", textColor: "" })}
                        className="text-[10px] text-slate-400 hover:text-red-500"
                        title="Reset Colors"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
