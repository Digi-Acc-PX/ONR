"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  LayoutTemplate,
  Monitor,
  Plus,
  Redo2,
  Save,
  Smartphone,
  Sparkles,
  Trash2,
  Undo2,
} from "lucide-react";
import { DEFAULT_GLOBAL_SETTINGS } from "@/lib/default-data";
import {
  HEADER_TEMPLATES,
  HOMEPAGE_SECTION_BLUEPRINTS,
  HOMEPAGE_TEMPLATES,
  SECTION_THEME_PRESETS,
  type HomepageSectionBlueprint,
} from "@/lib/templates/cms-templates";
import { getEmbedVideoUrl } from "@/lib/media/video-utils";
import { DEFAULT_HERO_SCENES, type HeroScene } from "@/components/public/CinematicHeroShowcase";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import { BrandLogo } from "@/components/public/BrandLogo";
import { DEFAULT_MARQUEE_TILES, type MarqueeTile } from "@/components/public/ArchitecturalMarquee";
import type { GlobalSettings, HomepageSection } from "@/types/cms";

type SelectionTarget =
  | { kind: "header" }
  | { kind: "marquee" }
  | { kind: "footer" }
  | { kind: "section"; id: string };

const SECTION_FALLBACK_MEDIA: Record<string, string> = {
  hero: "/projects/nandana/footage/hero-morning-sky.jpg",
  intro: "/projects/mycasa/gardens.jpg",
  vision: "/projects/nandana/footage/veranda-morning.jpg",
  weekend_homes: "/projects/nandana/footage/private-plunge-pool.jpg",
  final_cta: "/projects/nandana/footage/open-dining-twilight.jpg",
};

const MEDIA_SECTION_KEYS = new Set(["hero", "intro", "vision", "weekend_homes", "founder"]);

function sectionSupportsMedia(sec: HomepageSection): boolean {
  return MEDIA_SECTION_KEYS.has(sec.section_key) || sec.section_key.startsWith("custom_");
}

function sanitizeSectionMedia(sec: HomepageSection): HomepageSection {
  const url = sec.media_url || "";
  if (
    !url ||
    url.includes("placeholder") ||
    url.endsWith("hero-architecture.svg") ||
    url.endsWith("intro-courtyard.svg") ||
    url.endsWith("vision-landscape.svg") ||
    url.endsWith("weekend-homes.svg") ||
    url.endsWith("cta-greenery.svg")
  ) {
    return {
      ...sec,
      media_url:
        SECTION_FALLBACK_MEDIA[sec.section_key] || "/projects/nandana/footage/hero-morning-sky.jpg",
    };
  }
  return sec;
}

export function LiveThemeStudio() {
  const [sections, setSections] = useState<HomepageSection[]>([]);
  const [settings, setSettings] = useState<GlobalSettings>(DEFAULT_GLOBAL_SETTINGS);
  const [history, setHistory] = useState<HomepageSection[][]>([]);
  const [future, setFuture] = useState<HomepageSection[][]>([]);
  const [selection, setSelection] = useState<SelectionTarget>({ kind: "section", id: "" });
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  /** Below the large breakpoint only one editor panel fits, so the others are hidden. */
  const [panel, setPanel] = useState<"sections" | "preview" | "edit">("preview");
  const [previewMode, setPreviewMode] = useState<"editor" | "live">("live");
  const [liveRefreshKey, setLiveRefreshKey] = useState(0);
  const [editingImage, setEditingImage] = useState<{ field: string; currentSrc: string } | null>(
    null
  );
  const [showTemplates, setShowTemplates] = useState(false);
  const [showSectionPicker, setShowSectionPicker] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/cms/homepage").then((r) => r.json()),
      fetch("/api/cms/settings").then((r) => r.json()).catch(() => ({})),
    ])
      .then(([hpData, setData]) => {
        if (hpData?.sections && hpData.sections.length > 0) {
          const cleaned = (hpData.sections as HomepageSection[]).map(sanitizeSectionMedia);
          setSections(cleaned);
          setSelection({ kind: "section", id: cleaned[0].id });
        }
        if (setData?.settings) {
          setSettings(setData.settings);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.data?.type === "CMS_FIELD_UPDATE" && e.data.field) {
        const field = String(e.data.field);
        if (field.startsWith("section:")) {
          const rest = field.slice("section:".length);
          const dotIdx = rest.lastIndexOf(".");
          if (dotIdx > 0) {
            const key = rest.slice(0, dotIdx);
            const prop = rest.slice(dotIdx + 1);
            setSections((prev) =>
              prev.map((s) =>
                s.section_key === key || s.id === key ? { ...s, [prop]: e.data.value } : s
              )
            );
            setToast("Edited live — click Publish to save.");
          }
        }
      }
      if (e.data?.type === "CMS_IMAGE_CLICK" && e.data.field) {
        setEditingImage({
          field: String(e.data.field),
          currentSrc: String(e.data.currentSrc || ""),
        });
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  function commitSections(next: HomepageSection[]) {
    setHistory((prev) => [...prev.slice(-19), sections]);
    setFuture([]);
    setSections(next);
  }

  function handleUndo() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setFuture((f) => [sections, ...f]);
    setHistory((h) => h.slice(0, -1));
    setSections(prev);
  }

  function handleRedo() {
    if (future.length === 0) return;
    const next = future[0];
    setHistory((h) => [...h, sections]);
    setFuture((f) => f.slice(1));
    setSections(next);
  }

  const activeIdx =
    selection.kind === "section"
      ? sections.findIndex((s) => s.id === selection.id)
      : -1;
  const activeSection = activeIdx >= 0 ? sections[activeIdx] : null;
  const activeContent = (activeSection?.content || {}) as Record<string, unknown>;

  function updateSection(idx: number, patch: Partial<HomepageSection>) {
    const next = [...sections];
    next[idx] = { ...next[idx], ...patch };
    commitSections(next);
  }

  function updateContent(idx: number, key: string, value: unknown) {
    const next = [...sections];
    next[idx] = {
      ...next[idx],
      content: { ...(next[idx].content || {}), [key]: value },
    };
    commitSections(next);
  }

  function moveSection(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    [next[idx], next[target]] = [next[target], next[idx]];
    commitSections(next);
  }

  function duplicateSection(idx: number) {
    const src = sections[idx];
    const copy: HomepageSection = {
      ...src,
      id: `new-${Date.now()}`,
      section_key: `${src.section_key}_copy_${Date.now().toString().slice(-4)}`,
      title: `${src.title} (Copy)`,
    };
    const next = [...sections];
    next.splice(idx + 1, 0, copy);
    commitSections(next);
    setSelection({ kind: "section", id: copy.id });
  }

  function addSectionFromBlueprint(bp?: HomepageSectionBlueprint) {
    const id = `new-${Date.now()}`;
    const created: HomepageSection = bp
      ? {
          ...bp.create(),
          id,
          sort_order: sections.length + 1,
        }
      : {
          id,
          section_key: `custom_${Date.now()}`,
          section_type: "custom_content",
          title: "New Architectural Section",
          subtitle: "Click here or use the right panel to edit this section live.",
          content: { layoutMode: "split-right", imagePosition: "right", sectionHeight: "standard", textAlignment: "left" },
          media_url: "/projects/mycasa/gardens.jpg",
          mobile_media_url: "",
          video_url: "",
          overlay_opacity: 0.25,
          cta_primary_label: "Learn More",
          cta_primary_href: "/projects",
          cta_secondary_label: "",
          cta_secondary_href: "",
          sort_order: sections.length + 1,
          is_visible: true,
          is_published: true,
        };
    commitSections([...sections, created]);
    setSelection({ kind: "section", id });
    setPanel("edit");
    setShowSectionPicker(false);
    if (bp) setToast(`Added "${bp.name}" section.`);
  }

  function deleteSection(idx: number) {
    const sec = sections[idx];
    const remaining = sections.filter((_, i) => i !== idx);
    commitSections(remaining);
    if (remaining[0]) {
      setSelection({ kind: "section", id: remaining[0].id });
    } else {
      setSelection({ kind: "header" });
    }
    if (!sec.id.startsWith("new-") && !sec.id.startsWith("sec-")) {
      fetch(`/api/cms/homepage?id=${encodeURIComponent(sec.id)}`, { method: "DELETE" });
    }
  }

  function applyTemplate(tplId: string) {
    const tpl = HOMEPAGE_TEMPLATES.find((t) => t.id === tplId);
    if (!tpl) return;
    const next = tpl.sections();
    commitSections(next);
    if (next[0]) setSelection({ kind: "section", id: next[0].id });
    setShowTemplates(false);
    setPanel("preview");
    setToast(`Applied "${tpl.name}" template.`);
  }

  async function handlePublish() {
    setSaving(true);
    setToast("");
    const [hpRes, setRes] = await Promise.all([
      fetch("/api/cms/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sections }),
      }),
      fetch("/api/cms/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      }),
    ]);
    setSaving(false);
    if (hpRes.ok && setRes.ok) {
      const hpData = await hpRes.json();
      if (hpData.sections) {
        setSections((hpData.sections as HomepageSection[]).map(sanitizeSectionMedia));
      }
      setLiveRefreshKey((k) => k + 1);
      setToast("Published! Live website & preview synced.");
    } else {
      setToast("Failed to publish changes.");
    }
  }

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center text-sm text-slate-500">
        Loading the home page editor...
      </div>
    );
  }

  function choose(target: SelectionTarget) {
    setSelection(target);
    setPanel("edit");
  }

  const headerStyle =
    ((settings.header_ctas as Record<string, unknown>)?.style as string) || "classic";

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F1F2F4]">
      {/* ==================== TOP STUDIO BAR ==================== */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-2 sm:px-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> <span className="sr-only sm:not-sr-only">Exit</span>
          </Link>
          <span className="hidden font-heading text-sm font-semibold text-slate-900 sm:block">Home page</span>
        </div>

        {/* Center Page & Template Switcher */}
        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => setShowTemplates((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100"
          >
            <LayoutTemplate className="h-3.5 w-3.5 text-[var(--onr-deep-blue)]" />
            Templates
          </button>
        </div>

        {/* Right Controls: Editor/Live Toggle, Viewport, Undo/Redo, Publish */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => {
                setPreviewMode("editor");
                setPanel("preview");
              }}
              className={`whitespace-nowrap rounded px-2.5 py-1 font-medium ${
                previewMode === "editor"
                  ? "bg-white text-[var(--onr-deep-blue)] shadow-xs"
                  : "text-slate-600"
              }`}
            >
              Draft
            </button>
            <button
              type="button"
              onClick={() => {
                setPreviewMode("live");
                setPanel("preview");
                setLiveRefreshKey((k) => k + 1);
              }}
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-2.5 py-1 font-medium ${
                previewMode === "live"
                  ? "bg-[var(--onr-deep-blue)] text-white shadow-xs"
                  : "text-slate-600"
              }`}
            >
              <Eye className="hidden h-3.5 w-3.5 sm:block" /> Live site
            </button>
          </div>

          <div className="hidden items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 md:flex">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`rounded px-2 py-1 ${
                viewport === "desktop" ? "bg-white text-[var(--onr-deep-blue)] shadow-xs" : "text-slate-500"
              }`}
              title="Desktop View"
            >
              <Monitor className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`rounded px-2 py-1 ${
                viewport === "mobile" ? "bg-white text-[var(--onr-deep-blue)] shadow-xs" : "text-slate-500"
              }`}
              title="Mobile View"
            >
              <Smartphone className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0}
              className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-35"
              title="Undo"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={future.length === 0}
              className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-35"
              title="Redo"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handlePublish}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#1F2937] px-4 py-1.5 text-xs font-medium text-white hover:bg-black disabled:opacity-50"
          >
            <Save className="hidden h-3.5 w-3.5 sm:block" />
            {saving ? "Publishing..." : "Publish"}
          </button>
        </div>
      </header>

      {/* Template Switcher Popover */}
      {showTemplates && (
        <div className="max-h-[50vh] overflow-y-auto border-b border-slate-200 bg-white px-4 py-4 shadow-sm">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
            <Sparkles className="h-3.5 w-3.5" /> Select a Homepage Template
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {HOMEPAGE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => applyTemplate(tpl.id)}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-[var(--onr-deep-blue)] hover:bg-[var(--onr-light-blue)]/40"
              >
                <div className="text-xs font-semibold text-slate-900">{tpl.name}</div>
                <p className="mt-1 text-[11px] text-slate-500">{tpl.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {toast && (
        <div className="border-b border-[#78966B]/30 bg-[#EEF4EA] px-4 py-2 text-center text-xs font-medium text-[#2f4527]">
          {toast}
        </div>
      )}

      {/* Panel switcher for phones and tablets */}
      <div className="grid grid-cols-3 gap-1 border-b border-slate-200 bg-white p-1.5 lg:hidden">
        {(
          [
            ["sections", "Sections"],
            ["preview", "Preview"],
            ["edit", "Edit"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setPanel(id)}
            aria-pressed={panel === id}
            className={`min-h-10 rounded-md text-sm font-medium ${
              panel === id ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]" : "text-slate-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ==================== 3-PANE WORKSPACE ==================== */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* LEFT PANE: Hierarchy Outline */}
        <aside
          className={`w-full overflow-y-auto bg-white p-3 lg:block lg:w-64 lg:shrink-0 lg:border-r lg:border-slate-200 ${
            panel === "sections" ? "" : "hidden"
          }`}
        >
          <button
            type="button"
            onClick={() => setShowTemplates((v) => !v)}
            className="mb-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-slate-200 text-sm font-medium text-slate-700 sm:hidden"
          >
            <LayoutTemplate className="h-4 w-4" /> Templates
          </button>
          <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Header
          </div>
          <button
            type="button"
            onClick={() => choose({ kind: "header" })}
            className={`mb-2 flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-medium ${
              selection.kind === "header"
                ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
                : "text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>Navigation Header</span>
          </button>

          <button
            type="button"
            onClick={() => choose({ kind: "marquee" })}
            className={`mb-4 flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-medium ${
              selection.kind === "marquee"
                ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
                : "text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>Brand Strip (Photos &amp; Labels)</span>
          </button>

          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Template Sections
            </span>
          </div>

          <div className="space-y-1">
            {sections.map((sec, idx) => {
              const selected = selection.kind === "section" && selection.id === sec.id;
              return (
                <div
                  key={sec.id}
                  onClick={() => choose({ kind: "section", id: sec.id })}
                  className={`group flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-xs ${
                    selected
                      ? "bg-[#EFF6FF] font-semibold text-[#1D4ED8]"
                      : "text-slate-700 hover:bg-slate-50"
                  } ${!sec.is_visible ? "opacity-50" : ""}`}
                >
                  <span className="truncate">{sec.title || sec.section_key}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateSection(idx, { is_visible: !sec.is_visible });
                    }}
                    className="ml-1 shrink-0 text-slate-400 hover:text-slate-700"
                    title={sec.is_visible ? "Hide" : "Show"}
                  >
                    {sec.is_visible ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowSectionPicker((v) => !v)}
            className="mt-2 flex w-full items-center justify-between rounded-md px-2.5 py-2 text-xs font-medium text-[#2563EB] hover:bg-blue-50"
          >
            <span className="inline-flex items-center gap-1.5">
              <Plus className="h-3.5 w-3.5" /> Add section
            </span>
            <span className="text-xs text-slate-400">{showSectionPicker ? "Close" : "5 layouts"}</span>
          </button>

          {showSectionPicker && (
            <div className="mt-1.5 space-y-1.5 rounded-md border border-slate-200 bg-slate-50 p-2">
              {HOMEPAGE_SECTION_BLUEPRINTS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => addSectionFromBlueprint(bp)}
                  className="w-full rounded border border-slate-200 bg-white p-2 text-left transition-colors hover:border-[#2563EB] hover:bg-blue-50/40"
                >
                  <div className="text-xs font-semibold text-slate-900">{bp.name}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{bp.description}</div>
                </button>
              ))}
            </div>
          )}

          <div className="mt-5 mb-2 border-t border-slate-100 px-2 pt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Footer
          </div>
          <button
            type="button"
            onClick={() => choose({ kind: "footer" })}
            className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-medium ${
              selection.kind === "footer"
                ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
                : "text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>Corporate Footer</span>
          </button>
        </aside>

        {/* CENTER PANE: Live Interactive Preview Canvas OR Real Live Route Iframe */}
        <div className={`min-w-0 flex-1 overflow-y-auto p-2 sm:p-6 lg:block ${panel === "preview" ? "" : "hidden"}`}>
          {previewMode === "live" ? (
            <div
              className={`mx-auto h-full min-h-[640px] overflow-hidden rounded-lg border border-slate-300 bg-white shadow-lg transition-all ${
                viewport === "mobile" ? "max-w-[390px]" : "w-full"
              }`}
            >
              <iframe
                key={liveRefreshKey}
                src={`/?cms_edit=1&cms_preview=${liveRefreshKey}`}
                title="Live One Nine Rezo Website Preview"
                className="h-full min-h-[720px] w-full border-0"
              />
            </div>
          ) : (
            <div
              className={`mx-auto overflow-hidden rounded-lg border border-slate-300 bg-white shadow-lg transition-all ${
                viewport === "mobile" ? "max-w-[390px]" : "w-full"
              }`}
            >
            {/* Live Header Preview */}
            <div
              onClick={() => choose({ kind: "header" })}
              className={`relative cursor-pointer border-b transition-all ${
                selection.kind === "header"
                  ? "ring-2 ring-[#2563EB] ring-inset"
                  : "hover:ring-1 hover:ring-[#2563EB]/50"
              } ${headerStyle === "elevated" ? "bg-[var(--onr-light-blue)]" : "bg-white"}`}
            >
              {selection.kind === "header" && (
                <span className="absolute top-0 left-0 z-20 bg-[#2563EB] px-2 py-0.5 text-[10px] font-semibold text-white">
                  Header
                </span>
              )}
              <div
                className={`flex items-center justify-between px-5 py-3 ${
                  headerStyle === "centered" ? "flex-col gap-2" : ""
                }`}
              >
                <BrandLogo src={settings.logo_light_url} alt={settings.company_name} />
                {viewport === "desktop" && (
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-700">
                    {settings.navigation.map((n) => (
                      <span key={n.label}>{n.label}</span>
                    ))}
                  </div>
                )}
                {settings.header_ctas.primary?.label && (
                  <span className="rounded-sm bg-[var(--onr-deep-blue)] px-3 py-1.5 text-[11px] font-medium text-white">
                    {settings.header_ctas.primary.label}
                  </span>
                )}
              </div>
            </div>

            {/* Live Sections Canvas */}
            {sections
              .filter((s) => s.is_visible)
              .map((sec) => {
                const idx = sections.findIndex((x) => x.id === sec.id);
                const isSelected = selection.kind === "section" && selection.id === sec.id;
                const c = (sec.content || {}) as Record<string, unknown>;
                const bg = (c.backgroundColor as string) || undefined;
                const fg = (c.textColor as string) || undefined;
                const layoutMode = (c.layoutMode as string) || (c.imagePosition === "left" ? "split-left" : "split-right");
                const imgLeft = layoutMode === "split-left" || c.imagePosition === "left";
                const align = (c.textAlignment as "left" | "center" | "right") || "left";
                const cardItems =
                  ((c.pillars || c.principles || c.stages) as Array<{ title: string; description: string }>) || [];
                const pad =
                  c.sectionHeight === "compact"
                    ? "py-8"
                    : c.sectionHeight === "tall"
                    ? "py-20"
                    : "py-14";
                const embed = getEmbedVideoUrl(sec.video_url);

                return (
                  <div
                    key={sec.id}
                    onClick={() => choose({ kind: "section", id: sec.id })}
                    style={{ backgroundColor: bg, color: fg }}
                    className={`group relative cursor-pointer border-b border-slate-100 px-6 transition-all ${pad} ${
                      isSelected
                        ? "ring-2 ring-[#2563EB] ring-inset"
                        : "hover:ring-1 hover:ring-[#2563EB]/40"
                    }`}
                  >
                    {isSelected && (
                      <>
                        <span className="absolute top-0 left-0 z-20 bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                          {sec.section_key}
                        </span>
                        {/* Floating Action Toolbar (like Shopify) */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-md bg-[#1F2937] px-2 py-1 text-white shadow-lg"
                        >
                          <button
                            type="button"
                            onClick={() => moveSection(idx, -1)}
                            className="rounded p-1 hover:bg-white/15"
                            title="Move Up"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveSection(idx, 1)}
                            className="rounded p-1 hover:bg-white/15"
                            title="Move Down"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => duplicateSection(idx)}
                            className="rounded p-1 hover:bg-white/15"
                            title="Duplicate"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateSection(idx, { is_visible: false })}
                            className="rounded p-1 hover:bg-white/15"
                            title="Hide"
                          >
                            <EyeOff className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteSection(idx)}
                            className="rounded p-1 text-red-400 hover:bg-red-500/20"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </>
                    )}

                    {layoutMode === "full-bleed-banner" ? (
                      <div
                        className={`relative overflow-hidden rounded-lg ${
                          c.overlayStyle === "light" || c.overlayStyle === "glass"
                            ? "text-slate-900"
                            : "text-white"
                        }`}
                      >
                        {sec.media_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={sec.media_url}
                            alt={sec.title}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        )}
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              c.overlayStyle === "light"
                                ? "linear-gradient(120deg, rgba(255,255,255,0.92), rgba(248,250,252,0.78))"
                                : c.overlayStyle === "glass"
                                  ? "rgba(15,23,42,0.22)"
                                  : c.overlayStyle === "none"
                                    ? "transparent"
                                    : "linear-gradient(120deg, rgba(8,15,26,0.82), rgba(15,23,42,0.58))",
                          }}
                        />
                        <div
                          className={`relative z-10 mx-auto max-w-2xl px-6 py-10 text-center ${
                            c.overlayStyle === "glass"
                              ? "my-4 rounded-2xl bg-white/88 backdrop-blur-md shadow-lg"
                              : ""
                          }`}
                        >
                          <h2 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">
                            {sec.title}
                          </h2>
                          {sec.subtitle && (
                            <p className="mt-3 text-sm leading-relaxed opacity-85">{sec.subtitle}</p>
                          )}
                          {(sec.cta_primary_label || sec.cta_secondary_label) && (
                            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                              {sec.cta_primary_label && (
                                <span className="rounded-sm bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-medium text-white">
                                  {sec.cta_primary_label}
                                </span>
                              )}
                              {sec.cta_secondary_label && (
                                <span className="rounded-sm border border-current/40 px-4 py-2 text-xs font-medium">
                                  {sec.cta_secondary_label}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ) : layoutMode === "panoramic-stack" ? (
                      <div className="space-y-6">
                        <div style={{ textAlign: align }}>
                          <h2 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">
                            {sec.title}
                          </h2>
                          {sec.subtitle && (
                            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed opacity-80">
                              {sec.subtitle}
                            </p>
                          )}
                        </div>
                        {sectionSupportsMedia(sec) && (sec.media_url || sec.video_url) && (
                          <div className="aspect-[21/9] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                            {embed ? (
                              <iframe src={embed} title={sec.title} className="h-full w-full" />
                            ) : sec.video_url ? (
                              <video src={sec.video_url} controls className="h-full w-full object-cover" />
                            ) : (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={sec.media_url} alt={sec.title} className="h-full w-full object-cover" />
                            )}
                          </div>
                        )}
                      </div>
                    ) : layoutMode === "centered-statement" ? (
                      <div className="mx-auto max-w-2xl py-4 text-center">
                        <h2 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">
                          {sec.title}
                        </h2>
                        {sec.subtitle && (
                          <p className="mt-3 text-sm leading-relaxed opacity-80">{sec.subtitle}</p>
                        )}
                        {(sec.cta_primary_label || sec.cta_secondary_label) && (
                          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                            {sec.cta_primary_label && (
                              <span className="rounded-sm bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-medium text-white">
                                {sec.cta_primary_label}
                              </span>
                            )}
                            {sec.cta_secondary_label && (
                              <span className="rounded-sm border border-current/30 px-4 py-2 text-xs font-medium">
                                {sec.cta_secondary_label}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    ) : layoutMode === "feature-cards" && cardItems.length > 0 ? (
                      <div>
                        <div style={{ textAlign: align }}>
                          <h2 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">
                            {sec.title}
                          </h2>
                          {sec.subtitle && (
                            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed opacity-80">
                              {sec.subtitle}
                            </p>
                          )}
                        </div>
                        <div
                          className={`mt-6 grid gap-4 ${
                            viewport === "mobile"
                              ? "grid-cols-1"
                              : cardItems.length >= 4
                              ? "grid-cols-4"
                              : "grid-cols-3"
                          }`}
                        >
                          {cardItems.slice(0, 4).map((item, cIdx) => (
                            <div
                              key={cIdx}
                              className="rounded-md border border-current/15 bg-current/[0.04] p-4"
                            >
                              <div className="text-[10px] font-semibold uppercase tracking-wider opacity-60">
                                0{cIdx + 1}
                              </div>
                              <div className="font-heading mt-1 text-sm font-semibold">
                                {item.title}
                              </div>
                              <div className="mt-1 text-xs leading-relaxed opacity-75">
                                {item.description}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`grid items-center gap-8 ${
                          viewport === "mobile" ||
                          !sectionSupportsMedia(sec) ||
                          (!sec.media_url && !sec.video_url)
                            ? "grid-cols-1"
                            : "grid-cols-12"
                        }`}
                      >
                        <div
                          style={{ textAlign: align }}
                          className={
                            viewport === "mobile" ||
                            !sectionSupportsMedia(sec) ||
                            (!sec.media_url && !sec.video_url)
                              ? ""
                              : imgLeft
                              ? "col-span-6 order-2"
                              : "col-span-6"
                          }
                        >
                          <h2 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">
                            {sec.title}
                          </h2>
                          {sec.subtitle && (
                            <p className="mt-3 text-sm leading-relaxed opacity-80">{sec.subtitle}</p>
                          )}
                          {(sec.cta_primary_label || sec.cta_secondary_label) && (
                            <div
                              className={`mt-5 flex flex-wrap gap-2.5 ${
                                align === "center"
                                  ? "justify-center"
                                  : align === "right"
                                  ? "justify-end"
                                  : ""
                              }`}
                            >
                              {sec.cta_primary_label && (
                                <span className="rounded-sm bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-medium text-white">
                                  {sec.cta_primary_label}
                                </span>
                              )}
                              {sec.cta_secondary_label && (
                                <span className="rounded-sm border border-current/30 px-4 py-2 text-xs font-medium">
                                  {sec.cta_secondary_label}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {sectionSupportsMedia(sec) && (sec.media_url || sec.video_url) && (
                          <div
                            className={
                              viewport === "mobile"
                                ? ""
                                : imgLeft
                                ? "col-span-6 order-1"
                                : "col-span-6"
                            }
                          >
                            <div className="aspect-[16/10] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                              {embed ? (
                                <iframe src={embed} title={sec.title} className="h-full w-full" />
                              ) : sec.video_url ? (
                                <video src={sec.video_url} controls className="h-full w-full object-cover" />
                              ) : (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={sec.media_url}
                                  alt={sec.title}
                                  className="h-full w-full object-cover"
                                />
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

            {/* Live Footer Preview */}
            <div
              onClick={() => choose({ kind: "footer" })}
              className={`relative cursor-pointer bg-[var(--onr-soft-bg)] px-6 py-8 text-xs text-slate-600 ${
                selection.kind === "footer"
                  ? "ring-2 ring-[#2563EB] ring-inset"
                  : "hover:ring-1 hover:ring-[#2563EB]/40"
              }`}
            >
              {selection.kind === "footer" && (
                <span className="absolute top-0 left-0 bg-[#2563EB] px-2 py-0.5 text-[10px] font-semibold text-white">
                  Footer
                </span>
              )}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <BrandLogo src={settings.logo_light_url} alt={settings.company_name} />
                <span>{settings.footer_config.copyright}</span>
              </div>
            </div>
            </div>
          )}
        </div>

        {/* RIGHT PANE: Contextual Visual Inspector */}
        <aside
          className={`w-full overflow-y-auto bg-white p-4 lg:block lg:w-80 lg:shrink-0 lg:border-l lg:border-slate-200 ${
            panel === "edit" ? "" : "hidden"
          }`}
        >
          {selection.kind === "marquee" && (() => {
            const footerMeta = (settings.footer_config || {}) as Record<string, unknown>;
            const tiles: MarqueeTile[] = Array.isArray(footerMeta.marquee_tiles) && footerMeta.marquee_tiles.length > 0
              ? (footerMeta.marquee_tiles as MarqueeTile[])
              : DEFAULT_MARQUEE_TILES;

            const updateTiles = (nextTiles: MarqueeTile[]) => {
              setSettings({
                ...settings,
                footer_config: {
                  ...settings.footer_config,
                  marquee_tiles: nextTiles,
                } as GlobalSettings["footer_config"],
              });
            };

            return (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-sm font-semibold text-slate-900">
                    Brand Strip (Marquee Cards)
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateTiles([
                        ...tiles,
                        {
                          src: "/projects/nandana/footage/hero-morning-sky.jpg",
                          label: "New Highlight",
                          href: "/projects",
                        },
                      ])
                    }
                    className="text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                  >
                    + Add Card
                  </button>
                </div>
                <p className="text-xs leading-relaxed text-slate-500">
                  Edit the scrolling photo cards and labels shown right below the Homepage Hero.
                  Click <strong>Publish</strong> to sync live.
                </p>
                <div className="space-y-3">
                  {tiles.map((tile, tIdx) => (
                    <div
                      key={tIdx}
                      className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                        <span>Card {tIdx + 1}</span>
                        {tiles.length > 2 && (
                          <button
                            type="button"
                            onClick={() => updateTiles(tiles.filter((_, i) => i !== tIdx))}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <MediaDropzone
                        label="Card Photo"
                        value={tile.src}
                        onChange={(url) => {
                          const next = [...tiles];
                          next[tIdx] = { ...next[tIdx], src: url };
                          updateTiles(next);
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Card label"
                        value={tile.label}
                        onChange={(e) => {
                          const next = [...tiles];
                          next[tIdx] = { ...next[tIdx], label: e.target.value };
                          updateTiles(next);
                        }}
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Link (/nandana, /projects, etc.)"
                        value={tile.href}
                        onChange={(e) => {
                          const next = [...tiles];
                          next[tIdx] = { ...next[tIdx], href: e.target.value };
                          updateTiles(next);
                        }}
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {selection.kind === "header" && (
            <div className="space-y-4">
              <h3 className="font-heading text-sm font-semibold text-slate-900">Header Settings</h3>
              <MediaDropzone
                label="Logo (Drag & Drop)"
                value={settings.logo_light_url}
                onChange={(url) => setSettings({ ...settings, logo_light_url: url })}
                hint="Drop PNG or SVG logo"
              />
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600">
                  Header Layout Template
                </label>
                <div className="space-y-1.5">
                  {HEADER_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          header_ctas: {
                            ...settings.header_ctas,
                            style: tpl.id,
                          } as GlobalSettings["header_ctas"],
                        })
                      }
                      className={`w-full rounded-md border px-3 py-2 text-left text-xs ${
                        headerStyle === tpl.id
                          ? "border-[#2563EB] bg-blue-50 font-semibold text-[#1D4ED8]"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {tpl.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Primary Button Label
                </label>
                <input
                  type="text"
                  value={settings.header_ctas.primary?.label || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      header_ctas: {
                        ...settings.header_ctas,
                        primary: { ...settings.header_ctas.primary, label: e.target.value },
                      },
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>
          )}

          {selection.kind === "footer" && (
            <div className="space-y-4">
              <h3 className="font-heading text-sm font-semibold text-slate-900">Footer Settings</h3>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Description</label>
                <textarea
                  rows={3}
                  value={settings.footer_config.description}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      footer_config: { ...settings.footer_config, description: e.target.value },
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Copyright Notice
                </label>
                <input
                  type="text"
                  value={settings.footer_config.copyright}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      footer_config: { ...settings.footer_config, copyright: e.target.value },
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>
          )}

          {selection.kind === "section" && activeSection && (
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  {activeSection.section_key}
                </div>
                <h3 className="font-heading text-sm font-semibold text-slate-900">
                  Section settings
                </h3>
              </div>

              {sectionSupportsMedia(activeSection) ? (
                <>
                  <MediaDropzone
                    label="Section Image"
                    value={activeSection.media_url}
                    onChange={(url) => {
                      if (activeSection.section_key === "hero") {
                        const existingSlides: HeroScene[] = Array.isArray(activeContent.heroSlides)
                          ? (activeContent.heroSlides as HeroScene[])
                          : DEFAULT_HERO_SCENES;
                        const nextSlides = existingSlides.map((s, i) =>
                          i === 0 ? { ...s, image: url } : s
                        );
                        updateSection(activeIdx, {
                          media_url: url,
                          content: { ...(activeSection.content || {}), heroSlides: nextSlides },
                        });
                      } else {
                        updateSection(activeIdx, { media_url: url });
                      }
                    }}
                    hint="Drop or select image"
                  />

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      YouTube or Video URL
                    </label>
                    <input
                      type="text"
                      value={activeSection.video_url}
                      onChange={(e) => updateSection(activeIdx, { video_url: e.target.value })}
                      placeholder="https://youtube.com/watch?v=..."
                      className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>

                  {activeSection.section_key === "hero" &&
                    (() => {
                      const slides: HeroScene[] = Array.isArray(activeContent.heroSlides)
                        ? (activeContent.heroSlides as HeroScene[])
                        : DEFAULT_HERO_SCENES;

                      const saveSlides = (nextSlides: HeroScene[], syncLive = false) => {
                        const updatedSection: HomepageSection = {
                          ...activeSection,
                          media_url: nextSlides[0]?.image || activeSection.media_url,
                          content: { ...(activeSection.content || {}), heroSlides: nextSlides },
                        };
                        const nextSections = sections.map((s, i) =>
                          i === activeIdx ? updatedSection : s
                        );
                        commitSections(nextSections);

                        if (syncLive) {
                          void fetch("/api/cms/homepage", {
                            method: "PUT",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ sections: nextSections }),
                          }).then((r) => {
                            if (r.ok) {
                              setLiveRefreshKey((k) => k + 1);
                              setToast("Hero slides synced & live preview updated.");
                            }
                          });
                        }
                      };

                      const syncFromProjects = async () => {
                        try {
                          const r = await fetch("/api/cms/projects");
                          const d = await r.json();
                          const list = Array.isArray(d.projects) ? d.projects : [];
                          const published = list
                            .filter((p: { is_published?: boolean }) => p.is_published)
                            .sort(
                              (
                                a: { slug: string; is_featured?: boolean },
                                b: { slug: string; is_featured?: boolean }
                              ) => {
                                if (a.slug === "nandana") return -1;
                                if (b.slug === "nandana") return 1;
                                return Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured));
                              }
                            );
                          if (published.length === 0) return;
                          const synced: HeroScene[] = published.slice(0, 5).map(
                            (
                              p: {
                                id: string;
                                name: string;
                                slug: string;
                                location?: string;
                                hero_config?: { image?: string };
                              },
                              idx: number
                            ) => ({
                              id: p.id || `proj-${idx}`,
                              label: `0${idx + 1} · ${p.name}`,
                              image: p.hero_config?.image || "/projects/nandana/footage/hero-morning-sky.jpg",
                              location: p.location || "Hyderabad",
                              href: p.slug === "nandana" ? "/nandana" : `/projects/${p.slug}`,
                            })
                          );
                          saveSlides(synced, true);
                        } catch {
                          // ignore fetch failure
                        }
                      };

                      return (
                        <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <div className="text-xs font-semibold text-slate-800">
                                Hero Showcase Slides ({slides.length})
                              </div>
                              <p className="text-xs text-slate-500">
                                Controls all 01–04+ top-right hero pills &amp; images
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => void syncFromProjects()}
                              className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-[var(--onr-deep-blue)] hover:bg-slate-50"
                            >
                              Sync from Projects
                            </button>
                          </div>

                          <div className="space-y-2.5">
                            {slides.map((slide, sIdx) => (
                              <div
                                key={slide.id || sIdx}
                                className="space-y-2 rounded-md border border-slate-200 bg-white p-2.5"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-semibold text-slate-700">
                                    Slide {sIdx + 1}
                                  </span>
                                  {slides.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        saveSlides(slides.filter((_, i) => i !== sIdx), true)
                                      }
                                      className="text-xs text-red-600 hover:underline"
                                    >
                                      Remove
                                    </button>
                                  )}
                                </div>

                                <MediaDropzone
                                  label={`Slide ${sIdx + 1} Photo / Video`}
                                  value={slide.image}
                                  onChange={(url) => {
                                    const next = [...slides];
                                    next[sIdx] = { ...slide, image: url };
                                    saveSlides(next, true);
                                  }}
                                />

                                <input
                                  type="text"
                                  value={slide.videoUrl || ""}
                                  onChange={(e) => {
                                    const next = [...slides];
                                    next[sIdx] = { ...slide, videoUrl: e.target.value };
                                    saveSlides(next);
                                  }}
                                  placeholder="Optional Video URL (YouTube, Vimeo, or .mp4)"
                                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                                />

                                <input
                                  type="text"
                                  value={slide.label}
                                  onChange={(e) => {
                                    const next = [...slides];
                                    next[sIdx] = { ...slide, label: e.target.value };
                                    saveSlides(next);
                                  }}
                                  placeholder="Pill Label (e.g. 01 · Nandana)"
                                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                                <input
                                  type="text"
                                  value={slide.location}
                                  onChange={(e) => {
                                    const next = [...slides];
                                    next[sIdx] = { ...slide, location: e.target.value };
                                    saveSlides(next);
                                  }}
                                  placeholder="Location / Caption"
                                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                                <input
                                  type="text"
                                  value={slide.href}
                                  onChange={(e) => {
                                    const next = [...slides];
                                    next[sIdx] = { ...slide, href: e.target.value };
                                    saveSlides(next);
                                  }}
                                  placeholder="Link (/nandana or /projects/...)"
                                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                              </div>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              saveSlides([
                                ...slides,
                                {
                                  id: `slide-${Date.now()}`,
                                  label: `0${slides.length + 1} · Feature`,
                                  image: "/projects/nandana/footage/hero-morning-sky.jpg",
                                  location: "Hyderabad",
                                  href: "/projects",
                                },
                              ], true)
                            }
                            className="inline-flex w-full items-center justify-center gap-1 rounded border border-dashed border-slate-300 bg-white py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <Plus className="h-3 w-3" /> Add Hero Slide
                          </button>
                        </div>
                      );
                    })()}
                </>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                  This section renders structured cards/timeline on the live website (no standalone
                  image slot). Edit its heading and description below.
                </div>
              )}

              {/* Layout Architecture */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600">
                  Section Layout
                </label>
                <select
                  value={(activeContent.layoutMode as string) || "split-right"}
                  onChange={(e) => updateContent(activeIdx, "layoutMode", e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                >
                  <option value="split-right">Split (Media Right)</option>
                  <option value="split-left">Split (Media Left)</option>
                  <option value="full-bleed-banner">Full-Bleed Overlay Banner</option>
                  <option value="panoramic-stack">Panoramic 21:9 Stack</option>
                  <option value="centered-statement">Centered Statement</option>
                  <option value="feature-cards">Feature / Pillar Cards</option>
                </select>
              </div>

              {activeContent.layoutMode === "full-bleed-banner" && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">
                    Fill Overlay &amp; Text Contrast
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ["dark", "Dark Scrim"],
                        ["light", "Light Frost"],
                        ["glass", "Glass Card"],
                        ["none", "Clear"],
                      ] as const
                    ).map(([mode, label]) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => updateContent(activeIdx, "overlayStyle", mode)}
                        className={`rounded-md border py-1.5 text-xs font-medium ${
                          (activeContent.overlayStyle || "dark") === mode
                            ? "border-[#2563EB] bg-blue-50 font-semibold text-[#1D4ED8]"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Height */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600">Height</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["compact", "standard", "tall"] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => updateContent(activeIdx, "sectionHeight", h)}
                      className={`rounded-md border py-1.5 text-xs capitalize ${
                        (activeContent.sectionHeight || "standard") === h
                          ? "border-[#2563EB] bg-blue-50 font-semibold text-[#1D4ED8]"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              {/* Alignment */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600">
                  Text Alignment
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["left", "center", "right"] as const).map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => updateContent(activeIdx, "textAlignment", a)}
                      className={`rounded-md border py-1.5 text-xs capitalize ${
                        (activeContent.textAlignment || "left") === a
                          ? "border-[#2563EB] bg-blue-50 font-semibold text-[#1D4ED8]"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              {/* Placement */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600">
                  Media Placement
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["left", "right"] as const).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => updateContent(activeIdx, "imagePosition", pos)}
                      className={`rounded-md border py-1.5 text-xs capitalize ${
                        (activeContent.imagePosition || "right") === pos
                          ? "border-[#2563EB] bg-blue-50 font-semibold text-[#1D4ED8]"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      Image {pos}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Scheme */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600">
                  Color Scheme
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {SECTION_THEME_PRESETS.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => {
                        updateContent(activeIdx, "backgroundColor", theme.bg);
                        updateContent(activeIdx, "textColor", theme.text);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium hover:border-[#2563EB]"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: theme.bg }}
                      />
                      {theme.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Heading & Copy */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Heading</label>
                <input
                  type="text"
                  value={activeSection.title}
                  onChange={(e) => updateSection(activeIdx, { title: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={activeSection.subtitle}
                  onChange={(e) => updateSection(activeIdx, { subtitle: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    Primary Button
                  </label>
                  <input
                    type="text"
                    value={activeSection.cta_primary_label}
                    onChange={(e) =>
                      updateSection(activeIdx, { cta_primary_label: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    Link
                  </label>
                  <input
                    type="text"
                    value={activeSection.cta_primary_href}
                    onChange={(e) =>
                      updateSection(activeIdx, { cta_primary_href: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => deleteSection(activeIdx)}
                className="flex w-full items-center justify-center gap-1.5 rounded-md border border-red-200 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove section
              </button>
            </div>
          )}
        </aside>
      </div>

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
                  Replace Homepage Photo
                </h3>
                <p className="text-xs text-slate-500">
                  Upload a new photo or paste a URL, then click Publish.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingImage(null)}
                className="rounded-full px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                Close
              </button>
            </div>
            <MediaDropzone
              label="Select or Drop Photo"
              value={editingImage.currentSrc}
              onChange={(url) => {
                if (!url) return;
                const field = editingImage.field;
                if (field.startsWith("section:")) {
                  const rest = field.slice("section:".length);
                  const dotIdx = rest.lastIndexOf(".");
                  const key = dotIdx > 0 ? rest.slice(0, dotIdx) : rest;
                  setSections((prev) =>
                    prev.map((s) =>
                      s.section_key === key || s.id === key ? { ...s, media_url: url } : s
                    )
                  );
                }
                setEditingImage(null);
                setToast("Photo updated — click Publish to save live.");
              }}
              hint="Click or drag & drop photo"
            />
          </div>
        </div>
      )}
    </div>
  );
}
