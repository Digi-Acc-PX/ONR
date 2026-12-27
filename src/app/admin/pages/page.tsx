"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  Layers,
  Monitor,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  Trash2,
  X,
} from "lucide-react";
import { BlockBuilderEditor } from "@/components/admin/BlockBuilderEditor";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import { DESIGN_ASSETS_CATALOG } from "@/lib/assets/asset-catalog";
import type { DesignAssetDefinition } from "@/lib/assets/asset-types";
import { LANDING_PAGE_TEMPLATES } from "@/lib/templates/cms-templates";
import type { PageBlock, PageData } from "@/types/cms";

type ViewportMode = "desktop" | "tablet" | "mobile";

/** Pages whose wording has its own simple screen. */
const WORDS_SCREEN: Record<string, string> = {
  about: "about",
  investors: "investors",
  landowners: "landowners",
  contact: "contact",
  approach: "approach",
  "privacy-policy": "legal",
  "terms-and-conditions": "legal",
  disclaimer: "legal",
};

export default function AdminPagesManager() {
  const [pages, setPages] = useState<PageData[]>([]);
  const [selected, setSelected] = useState<PageData | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState(LANDING_PAGE_TEMPLATES[0].id);
  const [message, setMessage] = useState("");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [showInspector, setShowInspector] = useState(false);
  const [showAssets, setShowAssets] = useState(false);
  const [assetSearch, setAssetSearch] = useState("");
  const [assetCategory, setAssetCategory] = useState<string>("all");
  const [showNewForm, setShowNewForm] = useState(false);
  const [editingImage, setEditingImage] = useState<{ field: string; currentSrc: string } | null>(
    null
  );
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const selectedRef = useRef<PageData | null>(null);
  selectedRef.current = selected;

  async function loadPages() {
    try {
      const r = await fetch("/api/cms/pages");
      const d = await r.json();
      if (!r.ok) {
        setMessage(d.error || "Failed to load pages.");
        return;
      }
      if (d.pages) {
        const visiblePages = (d.pages as PageData[]).filter((p) => p.slug !== "vision");
        setPages(visiblePages);
        if (visiblePages[0] && !selected) setSelected(visiblePages[0]);
      }
    } catch {
      setMessage("Unable to load pages from CMS API.");
    }
  }

  useEffect(() => {
    loadPages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function applyFieldToPage(prev: PageData, field: string, value: string): PageData {
    if (field.startsWith("hero.")) {
      const key = field.replace("hero.", "") as "eyebrow" | "headline" | "description" | "image";
      return {
        ...prev,
        hero_config: { ...(prev.hero_config || {}), [key]: value },
      };
    }

    if (field.startsWith("section:")) {
      const rest = field.slice("section:".length);
      const dotIdx = rest.lastIndexOf(".");
      if (dotIdx > 0) {
        const secId = rest.slice(0, dotIdx);
        const prop = rest.slice(dotIdx + 1);
        const sections = [...(prev.sections || [])];
        let idx = sections.findIndex((s) => s.id === secId);
        if (idx < 0) {
          sections.push({
            id: secId,
            type:
              secId === "about-leadership"
                ? "founder_message"
                : secId === "about-philosophy"
                ? "features"
                : "text_image",
          });
          idx = sections.length - 1;
        }

        // Handle pillar_<i>_title / pillar_<i>_desc
        const pillarMatch = prop.match(/^pillar_(\d+)_(title|desc)$/);
        if (pillarMatch) {
          const pIdx = Number(pillarMatch[1]);
          const part = pillarMatch[2];
          const items = [...(sections[idx].items || ["", "", "", "", "", ""])];
          const cur = items[pIdx] || "";
          const [curT, ...curRest] = cur.includes(" — ") ? cur.split(" — ") : [cur, ""];
          const curD = curRest.join(" — ");
          items[pIdx] = part === "title" ? `${value} — ${curD}` : `${curT} — ${value}`;
          sections[idx] = { ...sections[idx], items };
          return { ...prev, sections };
        }

        // Handle card_<i>_image / card_<i>_title
        const cardMatch = prop.match(/^card_(\d+)_(image|title)$/);
        if (cardMatch) {
          const cIdx = Number(cardMatch[1]);
          const part = cardMatch[2];
          const gallery = [...(sections[idx].gallery || [{ url: "", alt: "" }, { url: "", alt: "" }, { url: "", alt: "" }, { url: "", alt: "" }])];
          while (gallery.length <= cIdx) gallery.push({ url: "", alt: "" });
          gallery[cIdx] = {
            ...gallery[cIdx],
            [part === "image" ? "url" : "alt"]: value,
          };
          sections[idx] = { ...sections[idx], gallery };
          return { ...prev, sections };
        }

        sections[idx] = { ...sections[idx], [prop as keyof PageBlock]: value };
        return { ...prev, sections };
      }
    }

    return prev;
  }

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.data?.type === "CMS_FIELD_UPDATE" && e.data.field) {
        setSelected((prev) => (prev ? applyFieldToPage(prev, e.data.field, e.data.value) : prev));
        setDirty(true);
      }
      if (e.data?.type === "CMS_IMAGE_CLICK" && e.data.field) {
        setEditingImage({
          field: e.data.field,
          currentSrc: e.data.currentSrc || "",
        });
      }
      if (e.data?.type === "CMS_IMAGE_STYLE" && e.data.field) {
        const field = String(e.data.field);
        setSelected((prev) => {
          if (!prev) return prev;
          const stylePatch: Record<string, unknown> = {};
          if (e.data.imagePosition !== undefined) stylePatch.imagePosition = e.data.imagePosition;
          if (e.data.imageScale !== undefined) stylePatch.imageScale = e.data.imageScale;
          if (e.data.imageHeight !== undefined) stylePatch.imageHeight = e.data.imageHeight;
          if (e.data.imageFocal !== undefined) stylePatch.imageFocal = e.data.imageFocal;
          if (e.data.imageOpacity !== undefined) stylePatch.imageOpacity = e.data.imageOpacity;
          if (e.data.imageBlur !== undefined) stylePatch.imageBlur = e.data.imageBlur;
          if (e.data.imageOverlay !== undefined) stylePatch.imageOverlay = e.data.imageOverlay;

          if (field.startsWith("hero.")) {
            return {
              ...prev,
              hero_config: { ...(prev.hero_config || {}), ...stylePatch },
            };
          }
          if (field.startsWith("section:")) {
            const rest = field.slice("section:".length);
            const dotIdx = rest.lastIndexOf(".");
            const secId = dotIdx > 0 ? rest.slice(0, dotIdx) : rest;
            const sections = [...(prev.sections || [])];
            const idx = sections.findIndex((s) => s.id === secId);
            if (idx >= 0) {
              sections[idx] = { ...sections[idx], ...stylePatch };
            } else {
              sections.push({
                id: secId,
                type: secId === "about-leadership" ? "founder_message" : "text_image",
                ...stylePatch,
              });
            }
            return { ...prev, sections };
          }
          return prev;
        });
        setDirty(true);
      }
      if (e.data?.type === "CMS_SECTION_STYLE" && e.data.sectionId) {
        setSelected((prev) => {
          if (!prev) return prev;
          const sections = [...(prev.sections || [])];
          const idx = sections.findIndex((s) => s.id === e.data.sectionId);
          if (idx >= 0) {
            sections[idx] = { ...sections[idx], sectionHeight: e.data.sectionHeight };
          }
          return { ...prev, sections };
        });
        setDirty(true);
      }
      if (e.data?.type === "CMS_SECTION_MOVE" && e.data.sectionId) {
        setSelected((prev) => {
          if (!prev) return prev;
          const sections = [...(prev.sections || [])];
          const idx = sections.findIndex((s) => s.id === e.data.sectionId);
          const target = idx + (Number(e.data.direction) || 0);
          if (idx >= 0 && target >= 0 && target < sections.length) {
            [sections[idx], sections[target]] = [sections[target], sections[idx]];
          }
          return { ...prev, sections };
        });
        setDirty(true);
        setPreviewKey((k) => k + 1);
      }
      if (e.data?.type === "CMS_DROP_ASSET" && e.data.asset) {
        void insertAssetIntoPage(e.data.asset as DesignAssetDefinition, e.data.afterSectionId);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  async function insertAssetIntoPage(asset: DesignAssetDefinition, afterSectionId?: string) {
    const current = selectedRef.current;
    if (!current) return;

    const idLower = asset.id.toLowerCase();
    let blockType: PageBlock["type"] = "text_image";
    if (asset.category === "forms") blockType = "enquiry_form";
    else if (idLower.includes("hero")) blockType = "hero";
    else if (idLower.includes("cta") || asset.category === "buttons") blockType = "cta";
    else if (idLower.includes("faq")) blockType = "custom_content";
    else if (idLower.includes("stat") || asset.category === "data") blockType = "statistics";
    else if (idLower.includes("feature") || asset.category === "cards" || asset.category === "ecommerce") {
      blockType = "features";
    }

    const newBlock: PageBlock = {
      id: `asset-${asset.id}-${Date.now()}`,
      type: blockType,
      title: asset.defaultProps.text || asset.name,
      subtitle: asset.defaultProps.subtitle || asset.defaultProps.badge || asset.category.toUpperCase(),
      body: asset.defaultProps.body || asset.description,
      image: asset.defaultProps.imageUrl || "",
      ctaLabel: asset.defaultProps.buttonText || "",
      ctaHref: asset.defaultProps.linkUrl || "/contact",
      imagePosition: asset.category === "backgrounds" ? "background" : "right",
      items: asset.defaultProps.items,
      backgroundColor: asset.defaultProps.bgColor,
      textColor: asset.defaultProps.textColor,
    };

    const existingSections = [...(current.sections || [])];
    const afterIdx = afterSectionId ? existingSections.findIndex((s) => s.id === afterSectionId) : -1;
    if (afterIdx >= 0) {
      existingSections.splice(afterIdx + 1, 0, newBlock);
    } else {
      existingSections.push(newBlock);
    }

    const updatedPage: PageData = { ...current, sections: existingSections };
    setSelected(updatedPage);
    setDirty(true);
    setSaving(true);
    setMessage(`Adding "${asset.name}" to page...`);

    try {
      const res = await fetch(`/api/cms/pages/${updatedPage.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPage),
      });
      const data = await res.json();
      if (res.ok && data.page) {
        setPages((prev) => prev.map((p) => (p.id === data.page.id ? data.page : p)));
        setSelected(data.page);
        setDirty(false);
        setPreviewKey((k) => k + 1);
        setMessage(`Added "${asset.name}" & synced live.`);
      } else {
        setMessage(data.error || "Added locally — click Save & Publish to sync.");
      }
    } catch {
      setMessage("Added locally — click Save & Publish to sync.");
    } finally {
      setSaving(false);
    }
  }

  async function createPage(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/cms/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, slug: newSlug, is_published: true }),
    });
    const data = await res.json();
    if (res.ok && data.page) {
      setPages([...pages, data.page]);
      setSelected(data.page);
      setNewTitle("");
      setNewSlug("");
      setDirty(false);
      setMessage("Landing page created.");
    } else {
      setMessage(data.error || "Failed to create page.");
    }
  }

  async function saveSelected() {
    if (!selected) return;
    setSaving(true);
    setMessage("");
    const res = await fetch(`/api/cms/pages/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok && data.page) {
      setPages(pages.map((p) => (p.id === data.page.id ? data.page : p)));
      setSelected(data.page);
      setDirty(false);
      setPreviewKey((k) => k + 1);
      setMessage("Saved & published to live website.");
    } else {
      setMessage(data.error || "Failed to save page.");
    }
  }

  async function deleteSelected() {
    if (!selected || selected.is_system_page) return;
    if (!confirm(`Delete page "${selected.title}"?`)) return;
    const res = await fetch(`/api/cms/pages/${selected.id}`, { method: "DELETE" });
    if (res.ok) {
      const remaining = pages.filter((p) => p.id !== selected.id);
      setPages(remaining);
      setSelected(remaining[0] || null);
      setDirty(false);
    }
  }

  function handleApplyImage(url: string) {
    if (!editingImage || !url) return;
    setSelected((prev) => (prev ? applyFieldToPage(prev, editingImage.field, url) : prev));
    setDirty(true);
    iframeRef.current?.contentWindow?.postMessage(
      { type: "CMS_APPLY_IMAGE", field: editingImage.field, url },
      "*"
    );
    setEditingImage(null);
  }

  const frameWidthClass =
    viewport === "mobile"
      ? "w-[390px] max-w-full"
      : viewport === "tablet"
      ? "w-[768px] max-w-full"
      : "w-full";

  return (
    <div className="space-y-4">
      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-lg font-semibold text-[var(--onr-dark-text)]">
              Pages
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#3F5736]">
              <Pencil className="h-3 w-3" /> Click any text or photo on the page to edit
            </span>
            {dirty && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                Unsaved edits
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Viewport Switcher */}
          <div className="hidden items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 sm:flex">
            {(
              [
                ["desktop", Monitor, "Desktop"],
                ["tablet", Tablet, "Tablet"],
                ["mobile", Smartphone, "Mobile"],
              ] as const
            ).map(([mode, Icon, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewport(mode)}
                title={label}
                className={`rounded-md p-1.5 transition-colors ${
                  viewport === mode
                    ? "bg-white text-[var(--onr-deep-blue)] shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAssets((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              showAssets
                ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {showAssets ? "Hide blocks" : "Add blocks"}
          </button>

          <button
            type="button"
            onClick={() => setShowInspector((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              showInspector
                ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {showInspector ? "Hide Sections" : "Page Settings & Sections"}
          </button>

          <button
            type="button"
            onClick={() => setShowNewForm((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Plus className="h-3.5 w-3.5" /> New Page
          </button>

          {selected && (
            <button
              type="button"
              onClick={saveSelected}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#15803D] disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Publishing..." : "Save & Publish"}
            </button>
          )}
        </div>
      </div>

      {/* Optional Create New Page Bar */}
      {showNewForm && (
        <form
          onSubmit={(e) => {
            createPage(e);
            setShowNewForm(false);
          }}
          className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
        >
          <input
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Page Title (e.g., Monsoon Retreat)"
            className="min-w-[200px] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            value={newSlug}
            onChange={(e) => setNewSlug(e.target.value)}
            placeholder="url-slug"
            className="min-w-[160px] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Create Page
          </button>
        </form>
      )}

      {/* Horizontal Page Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {pages.map((p) => {
          const isActive = selected?.id === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelected(p);
                setDirty(false);
                setPreviewKey((k) => k + 1);
              }}
              className={`shrink-0 rounded-lg border px-3.5 py-2 text-left transition-all ${
                isActive
                  ? "border-[var(--onr-deep-blue)] bg-[var(--onr-deep-blue)] text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div className="text-xs font-semibold">{p.title}</div>
              <div className={`text-[10px] ${isActive ? "text-slate-200" : "text-slate-400"}`}>
                /{p.slug}
              </div>
            </button>
          );
        })}
      </div>

      {message && (
        <div className="rounded-lg border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2.5 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      {/* Main Wix-Style Workspace */}
      {selected && WORDS_SCREEN[selected.slug] && (
          <p className="rounded-lg border border-[var(--onr-hairline)] bg-[var(--onr-light-blue)] px-4 py-3 text-sm">
            {WORDS_SCREEN[selected.slug] === "legal"
              ? "The wording of this page is edited under Website text & photos. Blocks here are not shown on it."
              : "All the words and photos on this page can also be edited as simple fields."}{" "}
            <a href={`/admin/content?page=${WORDS_SCREEN[selected.slug]}`} className="font-semibold text-[var(--onr-deep-blue)] underline">
              Open them
            </a>
          </p>
      )}

      {selected && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          {/* Draggable Asset Library Drawer */}
          {showAssets && (
            <div className="flex h-[calc(100vh-220px)] min-h-[560px] flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-xs xl:col-span-3">
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div>
                  <h2 className="font-heading text-sm font-semibold text-[var(--onr-dark-text)]">
                    Design Asset Library
                  </h2>
                  <p className="text-[11px] text-slate-500">Drag onto the page or click to insert</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAssets(false)}
                  className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  title="Close Assets"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mb-2.5">
                <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={assetSearch}
                  onChange={(e) => setAssetSearch(e.target.value)}
                  placeholder="Search 150+ assets..."
                  className="w-full rounded-lg border border-slate-200 py-1.5 pr-3 pl-8 text-xs focus:border-[var(--onr-deep-blue)] focus:outline-none"
                />
              </div>

              <div className="mb-3 flex flex-wrap gap-1">
                {["all", "sections", "text", "cards", "images", "buttons", "forms", "backgrounds", "data"].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setAssetCategory(cat)}
                      className={`rounded-md px-2 py-1 text-[10px] font-medium capitalize transition-colors ${
                        assetCategory === cat
                          ? "bg-[var(--onr-deep-blue)] text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto pr-1">
                {DESIGN_ASSETS_CATALOG.filter((asset) => {
                  const matchesCat = assetCategory === "all" || asset.category === assetCategory;
                  const q = assetSearch.trim().toLowerCase();
                  const matchesQuery =
                    !q ||
                    asset.name.toLowerCase().includes(q) ||
                    asset.description.toLowerCase().includes(q) ||
                    asset.category.toLowerCase().includes(q);
                  return matchesCat && matchesQuery;
                })
                  .slice(0, 60)
                  .map((asset) => (
                    <div
                      key={asset.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("application/x-onr-asset", JSON.stringify(asset));
                        e.dataTransfer.effectAllowed = "copy";
                      }}
                      onClick={() => void insertAssetIntoPage(asset)}
                      className="group cursor-grab rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 transition-all hover:border-[var(--onr-deep-blue)] hover:bg-white hover:shadow-xs active:cursor-grabbing"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-slate-800 group-hover:text-[var(--onr-deep-blue)]">
                            {asset.name}
                          </div>
                          <div className="line-clamp-2 text-[11px] text-slate-500">
                            {asset.description}
                          </div>
                        </div>
                        <span className="shrink-0 rounded bg-slate-200/80 px-1.5 py-0.5 text-xs font-medium text-slate-600">
                          {asset.category}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Live Interactive Frontend Page */}
          <div
            className={
              showAssets && showInspector
                ? "xl:col-span-5"
                : showAssets
                  ? "xl:col-span-9"
                  : showInspector
                    ? "xl:col-span-8"
                    : "xl:col-span-12"
            }
          >
            <div className="flex h-[78vh] min-h-[680px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
              {/* Browser Frame Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="font-mono text-[11px] text-slate-700">/{selected.slug}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPreviewKey((k) => k + 1)}
                    title="Reload preview"
                    className="rounded-md border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={`/${selected.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Open Live <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Exact Live Page Iframe with Wix-Style Click-to-Edit */}
              <div className="flex flex-1 justify-center overflow-auto p-3 sm:p-5">
                <div
                  className={`h-full overflow-hidden rounded-lg border border-slate-300 bg-white shadow-lg transition-all duration-200 ${frameWidthClass}`}
                >
                  <iframe
                    ref={iframeRef}
                    key={`${selected.id}-${previewKey}`}
                    src={`/${selected.slug}?cms_edit=1&k=${previewKey}`}
                    title={selected.title}
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Optional Collapsible Page Settings & Sections Drawer */}
          {showInspector && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-heading text-sm font-semibold text-[var(--onr-dark-text)]">
                    {selected.title} — Settings &amp; Sections
                  </h2>
                  <p className="text-[11px] text-slate-500">Add blocks, reorder, or edit metadata</p>
                </div>
                {!selected.is_system_page && (
                  <button
                    type="button"
                    onClick={deleteSelected}
                    className="rounded border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                    title="Delete Page"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Page Title</label>
                  <input
                    type="text"
                    value={selected.title}
                    onChange={(e) => {
                      setSelected({ ...selected, title: e.target.value });
                      setDirty(true);
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={selected.hero_config?.headline || ""}
                    onChange={(e) => {
                      setSelected({
                        ...selected,
                        hero_config: { ...selected.hero_config, headline: e.target.value },
                      });
                      setDirty(true);
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Hero Description
                  </label>
                  <textarea
                    rows={2}
                    value={selected.hero_config?.description || ""}
                    onChange={(e) => {
                      setSelected({
                        ...selected,
                        hero_config: { ...selected.hero_config, description: e.target.value },
                      });
                      setDirty(true);
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700">Page Sections</span>
                  <div className="flex items-center gap-1.5">
                    <select
                      value={selectedTemplate}
                      onChange={(e) => setSelectedTemplate(e.target.value)}
                      className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px]"
                    >
                      {LANDING_PAGE_TEMPLATES.map((tpl) => (
                        <option key={tpl.id} value={tpl.id}>
                          {tpl.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const tpl = LANDING_PAGE_TEMPLATES.find((t) => t.id === selectedTemplate);
                        if (tpl) {
                          setSelected({ ...selected, sections: tpl.blocks() });
                          setDirty(true);
                          setMessage(`Applied "${tpl.name}" template.`);
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded border border-[var(--onr-deep-blue)] px-2 py-1 text-[11px] font-medium text-[var(--onr-deep-blue)]"
                    >
                      <Sparkles className="h-3 w-3" /> Apply
                    </button>
                  </div>
                </div>
                <BlockBuilderEditor
                  blocks={selected.sections || []}
                  onChange={(sections) => {
                    setSelected({ ...selected, sections });
                    setDirty(true);
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Change Photo Modal when user clicks an image on the live page */}
      {editingImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setEditingImage(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base font-semibold text-slate-900">
                  Replace Photo
                </h3>
                <p className="text-xs text-slate-500">
                  Upload a new image or paste a URL — updates live immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingImage(null)}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <MediaDropzone
              label="Select or Drop New Photo"
              value={editingImage.currentSrc}
              onChange={handleApplyImage}
              hint="Click or drag & drop photo"
            />
          </div>
        </div>
      )}
    </div>
  );
}
