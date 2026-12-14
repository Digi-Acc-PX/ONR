"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save, Sparkles, Trash2 } from "lucide-react";
import { BlockBuilderEditor } from "@/components/admin/BlockBuilderEditor";
import { InteractivePageCanvas } from "@/components/admin/InteractivePageCanvas";
import { LivePreviewStudio } from "@/components/admin/LivePreviewStudio";
import { LANDING_PAGE_TEMPLATES } from "@/lib/templates/cms-templates";
import type { PageData } from "@/types/cms";

export default function AdminPagesManager() {
  const [pages, setPages] = useState<PageData[]>([]);
  const [selected, setSelected] = useState<PageData | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState(LANDING_PAGE_TEMPLATES[0].id);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [studioMode, setStudioMode] = useState<"split" | "preview" | "edit">("split");
  const [showNewForm, setShowNewForm] = useState(false);

  async function loadPages(syncDefaults = false) {
    try {
      const r = await fetch(syncDefaults ? "/api/cms/pages?sync=defaults" : "/api/cms/pages");
      const d = await r.json();
      if (!r.ok) {
        setMessage(d.error || "Failed to load pages.");
        return;
      }
      if (d.pages) {
        setPages(d.pages);
        if (d.pages[0] && !selected) setSelected(d.pages[0]);
        if (syncDefaults) setMessage("Default pages synced into CMS.");
      }
    } catch {
      setMessage("Unable to load pages from CMS API.");
    }
  }

  useEffect(() => {
    loadPages(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      setPreviewKey((k) => k + 1);
      setMessage("Page saved & live preview updated.");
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
    }
  }

  return (
    <div className="space-y-6">
      {/* Visual Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white px-5 py-4 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)]">
              Pages Visual Studio
            </h1>
            <span className="rounded-full bg-[#EEF4EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#3F5736]">
              Live Frontend Preview
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[var(--onr-secondary-text)]">
            Edit corporate pages, legal pages, or custom landing pages alongside their live view.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            {(
              [
                ["split", "Split Studio"],
                ["edit", "Editor Only"],
                ["preview", "Full Preview"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setStudioMode(mode)}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  studioMode === mode
                    ? "bg-white text-[var(--onr-deep-blue)] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => loadPages(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--onr-deep-blue)]" /> Sync Default Pages
          </button>
          <button
            type="button"
            onClick={() => setShowNewForm((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1c4362]"
          >
            <Plus className="h-3.5 w-3.5" /> New Page
          </button>
        </div>
      </div>

      {/* Optional Inline Create Page Bar */}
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
            <Plus className="h-3.5 w-3.5" /> Create Landing Page
          </button>
        </form>
      )}

      {/* Horizontal Page Switcher Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {pages.map((p) => {
          const isActive = selected?.id === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p)}
              className={`shrink-0 rounded-xl border px-3.5 py-2 text-left transition-all ${
                isActive
                  ? "border-[var(--onr-deep-blue)] bg-[var(--onr-deep-blue)] text-white shadow-sm"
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
        <div className="rounded-xl border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2.5 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {studioMode !== "preview" && (
        <div className={studioMode === "split" ? "xl:col-span-5" : "xl:col-span-12"}>
          {selected && (
            <div className="space-y-5 rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-heading text-lg font-semibold text-[var(--onr-dark-text)]">
                    {selected.title}
                  </h2>
                  <p className="text-xs text-slate-400">
                    Live URL: <code className="text-[var(--onr-deep-blue)]">/{selected.slug}</code>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {!selected.is_system_page && (
                    <button
                      type="button"
                      onClick={deleteSelected}
                      className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={saveSelected}
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-medium text-white hover:bg-[#1c4362]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {saving ? "Saving..." : "Save & Update Live"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Page Title</label>
                  <input
                    type="text"
                    value={selected.title}
                    onChange={(e) => setSelected({ ...selected, title: e.target.value })}
                    className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={selected.hero_config?.headline || ""}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        hero_config: { ...selected.hero_config, headline: e.target.value },
                      })
                    }
                    className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Hero Description
                </label>
                <textarea
                  rows={2}
                  value={selected.hero_config?.description || ""}
                  onChange={(e) =>
                    setSelected({
                      ...selected,
                      hero_config: { ...selected.hero_config, description: e.target.value },
                    })
                  }
                  className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-sm font-semibold text-[var(--onr-dark-text)]">
                    Page Sections Builder
                  </h3>
                  <div className="flex items-center gap-2">
                    <select
                      value={selectedTemplate}
                      onChange={(e) => setSelectedTemplate(e.target.value)}
                      className="rounded-sm border border-slate-300 bg-white px-2.5 py-1 text-xs"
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
                          setMessage(`Applied "${tpl.name}" template.`);
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-sm border border-[var(--onr-deep-blue)] px-2.5 py-1 text-xs font-medium text-[var(--onr-deep-blue)] hover:bg-[var(--onr-light-blue)]"
                    >
                      <Sparkles className="h-3 w-3" /> Apply Template
                    </button>
                  </div>
                </div>
                <BlockBuilderEditor
                  blocks={selected.sections || []}
                  onChange={(sections) => setSelected({ ...selected, sections })}
                />
              </div>
            </div>
          )}
        </div>
        )}

        {studioMode !== "edit" && selected && (
          <div className={studioMode === "split" ? "xl:col-span-7" : "xl:col-span-12"}>
            <LivePreviewStudio
              url={`/${selected.slug}`}
              title={selected.title}
              refreshKey={previewKey}
              isPublished={selected.is_published}
              expanded={studioMode === "preview"}
              onToggleExpand={() =>
                setStudioMode(studioMode === "preview" ? "split" : "preview")
              }
              onSave={saveSelected}
              saving={saving}
              interactiveCanvas={
                <InteractivePageCanvas page={selected} onChange={setSelected} />
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
