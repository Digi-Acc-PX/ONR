"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Copy, Eye, Plus, Save, Sparkles, Trash2 } from "lucide-react";
import { BlockBuilderEditor } from "@/components/admin/BlockBuilderEditor";
import { InteractiveProjectCanvas } from "@/components/admin/InteractiveProjectCanvas";
import { LivePreviewStudio } from "@/components/admin/LivePreviewStudio";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import { PROJECT_TEMPLATES } from "@/lib/templates/cms-templates";
import { getEmbedVideoUrl } from "@/lib/media/video-utils";
import type { Project, ProjectRelationshipType } from "@/types/cms";

type EditorTab = "overview" | "details" | "media" | "builder" | "microsite";

const EMPTY_PROJECT: Omit<Project, "id"> = {
  slug: "",
  name: "",
  category: "Residential Developments",
  status_label: "Upcoming",
  relationship_type: null,
  relationship_disclosure: "",
  developer_name: "",
  location: "",
  short_description: "",
  full_description: "",
  hero_config: { headline: "", subheadline: "", image: "/projects/nandana/hero.jpg", video_url: "" },
  sections: [],
  highlights: [],
  amenities: [],
  specifications: [],
  location_advantages: [],
  floor_plans: [],
  brochures: [],
  gallery: [],
  videos: [],
  is_featured: false,
  is_published: false,
  is_microsite_enabled: false,
  microsite_branding: {
    logo_url: "",
    primary_color: "#24547A",
    accent_color: "#78966B",
    background_color: "#FFFFFF",
    text_color: "#263746",
    show_onr_attribution: true,
    attribution_text: "Marketing enquiries managed by One Nine Rezo",
  },
};

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getProjectLiveUrl(slug: string) {
  return slug === "nandana" ? "/nandana" : `/projects/${slug}`;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Project | null>(null);
  const [creating, setCreating] = useState(false);
  const [tab, setTab] = useState<EditorTab>("overview");
  const [selectedProjTemplate, setSelectedProjTemplate] = useState(PROJECT_TEMPLATES[0].id);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [studioMode, setStudioMode] = useState<"split" | "preview" | "edit">("split");

  async function loadProjects(syncDefaults = false) {
    try {
      const url = syncDefaults ? "/api/cms/projects?sync=defaults" : "/api/cms/projects";
      const r = await fetch(url);
      const d = await r.json();
      if (!r.ok) {
        setMessage({ type: "err", text: d.error || "Failed to load projects." });
        return;
      }
      if (d.projects) {
        setProjects(d.projects);
        if (d.projects[0] && !selected) setSelected(d.projects[0]);
        if (syncDefaults) {
          setMessage({ type: "ok", text: "Synced default projects (including NANDANA) into CMS." });
        }
      }
    } catch {
      setMessage({ type: "err", text: "Unable to load projects from CMS API." });
    }
  }

  useEffect(() => {
    loadProjects(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function startNew() {
    setCreating(true);
    setTab("overview");
    setSelected({
      id: "new",
      ...EMPTY_PROJECT,
      name: "New Development",
      slug: `project-${Date.now().toString().slice(-4)}`,
    });
    setMessage(null);
  }

  function loadStarterTemplate() {
    if (!selected) return;
    setSelected({
      ...selected,
      highlights:
        selected.highlights.length > 0
          ? selected.highlights
          : ["Thoughtful low-density planning", "Natural light & ventilation", "Clear title & transparent documentation"],
      amenities:
        selected.amenities.length > 0
          ? selected.amenities
          : ["Landscaped Courtyard", "Walking Pathways", "24/7 Security Provision"],
      specifications:
        selected.specifications.length > 0
          ? selected.specifications
          : [
              { label: "Development Type", value: selected.category },
              { label: "Status", value: selected.status_label },
            ],
      location_advantages:
        selected.location_advantages.length > 0
          ? selected.location_advantages
          : ["Connected to primary Hyderabad growth corridor"],
    });
    setMessage({ type: "ok", text: "Starter highlights, amenities & specs loaded. Customize and save." });
  }

  async function handleSave(publishOverride?: boolean) {
    if (!selected) return;
    const isPublished = publishOverride !== undefined ? publishOverride : selected.is_published;

    if (isPublished && !selected.relationship_type) {
      setTab("overview");
      setMessage({
        type: "err",
        text: "Relationship Type is required before publishing (ONR Developed, ONR Promoted, or Third-Party Marketed).",
      });
      return;
    }

    setSaving(true);
    setMessage(null);

    const payload = { ...selected, is_published: isPublished };
    const isNew = creating || selected.id === "new";
    const res = await fetch(isNew ? "/api/cms/projects" : `/api/cms/projects/${selected.id}`, {
      method: isNew ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setSaving(false);

    if (!res.ok) {
      setMessage({ type: "err", text: data.error || "Failed to save project." });
      return;
    }

    if (isNew) {
      setProjects([data.project, ...projects]);
      setCreating(false);
    } else {
      setProjects(projects.map((p) => (p.id === data.project.id ? data.project : p)));
    }
    setSelected(data.project);
    setPreviewKey((k) => k + 1);
    const liveUrl = getProjectLiveUrl(data.project.slug);
    setMessage({
      type: "ok",
      text: isPublished
        ? `Published! Live page updated at ${liveUrl}`
        : "Project draft saved.",
    });
  }

  async function handleDuplicate(proj: Project) {
    const copy = {
      ...proj,
      id: undefined,
      name: `${proj.name} (Copy)`,
      slug: `${proj.slug}-copy-${Date.now().toString().slice(-4)}`,
      is_published: false,
    };
    const res = await fetch("/api/cms/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(copy),
    });
    const data = await res.json();
    if (res.ok && data.project) {
      setProjects([data.project, ...projects]);
      setSelected(data.project);
      setMessage({ type: "ok", text: "Project duplicated as draft." });
    }
  }

  async function handleDelete(proj: Project) {
    if (!confirm(`Delete "${proj.name}" permanently? This cannot be undone.`)) return;
    const res = await fetch(`/api/cms/projects/${proj.id}`, { method: "DELETE" });
    if (res.ok) {
      const remaining = projects.filter((p) => p.id !== proj.id);
      setProjects(remaining);
      setSelected(remaining[0] || null);
      setMessage({ type: "ok", text: "Project deleted." });
    }
  }

  return (
    <div className="space-y-5">
      {/* Visual Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white px-5 py-4 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)]">
              Project Visual Studio
            </h1>
            <span className="rounded-full bg-[#EEF4EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#3F5736]">
              Live Frontend Preview
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[var(--onr-secondary-text)]">
            Edit project content on the left and inspect the live frontend experience on the right.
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
            onClick={() => loadProjects(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--onr-deep-blue)]" /> Sync NANDANA &amp; Defaults
          </button>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1c4362]"
          >
            <Plus className="h-3.5 w-3.5" /> New Project
          </button>
        </div>
      </div>

      {/* Horizontal Project Switcher Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {projects.map((p) => {
          const isActive = selected?.id === p.id;
          const liveUrl = getProjectLiveUrl(p.slug);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setCreating(false);
                setSelected(p);
                setMessage(null);
              }}
              className={`group flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2 text-left transition-all ${
                isActive
                  ? "border-[var(--onr-deep-blue)] bg-[var(--onr-deep-blue)] text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  p.is_published ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              <div>
                <div className="text-xs font-semibold">{p.name}</div>
                <div
                  className={`text-[10px] ${
                    isActive ? "text-slate-200" : "text-slate-400"
                  }`}
                >
                  {liveUrl}
                </div>
              </div>
              {p.slug === "nandana" && (
                <span
                  className={`rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#EEF4EA] text-[#3F5736]"
                  }`}
                >
                  Flagship
                </span>
              )}
            </button>
          );
        })}
      </div>

      {message && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            message.type === "ok"
              ? "border-[#78966B]/40 bg-[#EEF4EA] text-[#2f4527]"
              : "border-red-300 bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Visual Editor Pane */}
        {studioMode !== "preview" && (
        <div className={studioMode === "split" ? "xl:col-span-5" : "xl:col-span-12"}>
          {selected && (
            <div className="space-y-5 rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs">
              {/* Header Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading text-lg font-semibold text-[var(--onr-dark-text)]">
                      {creating ? "Create New Project" : selected.name}
                    </h2>
                    {selected.slug === "nandana" && (
                      <span className="rounded-full bg-[#EEF4EA] px-2 py-0.5 text-[10px] font-semibold text-[#3F5736]">
                        Dedicated Route
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    Live URL: <code className="font-mono text-[var(--onr-deep-blue)]">{getProjectLiveUrl(selected.slug)}</code>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {!creating && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(selected)}
                        title="Duplicate project"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(selected)}
                        title="Delete project"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                  {!creating && selected.is_published && (
                    <Link
                      href={getProjectLiveUrl(selected.slug)}
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-[var(--onr-deep-blue)] hover:bg-slate-50"
                    >
                      <Eye className="h-3.5 w-3.5" /> Live
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => handleSave(false)}
                    disabled={saving}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSave(true)}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1c4362]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {saving ? "Saving..." : "Save & Update Live"}
                  </button>
                </div>
              </div>

              {/* Editor Tabs */}
              <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-2">
                {(
                  [
                    ["overview", "Overview & Role"],
                    ["details", "Highlights & Specs"],
                    ["media", "Gallery & Downloads"],
                    ["builder", "Page Builder"],
                    ["microsite", "Microsite"],
                  ] as Array<[EditorTab, string]>
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                      tab === key
                        ? "bg-[var(--onr-deep-blue)] text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* TAB 1: Overview & Role */}
              {tab === "overview" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Project Name *
                      </label>
                      <input
                        type="text"
                        value={selected.name}
                        onChange={(e) => {
                          const name = e.target.value;
                          setSelected({
                            ...selected,
                            name,
                            slug: creating ? slugify(name) : selected.slug,
                          });
                        }}
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        URL Slug *
                      </label>
                      <input
                        type="text"
                        value={selected.slug}
                        onChange={(e) => setSelected({ ...selected, slug: slugify(e.target.value) })}
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">Category</label>
                      <select
                        value={selected.category}
                        onChange={(e) => setSelected({ ...selected, category: e.target.value })}
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="Residential Developments">Residential Developments</option>
                        <option value="Weekend Homes">Weekend Homes</option>
                        <option value="Farmland Communities">Farmland Communities</option>
                        <option value="Other Projects">Other Projects</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Status Label
                      </label>
                      <input
                        type="text"
                        value={selected.status_label}
                        onChange={(e) => setSelected({ ...selected, status_label: e.target.value })}
                        placeholder="Open for Enquiries / Concept / Ongoing / Sold Out"
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Mandatory Relationship Governance */}
                  <div className="space-y-3 rounded-sm border border-[var(--onr-primary-blue)]/40 bg-[var(--onr-light-blue)]/40 p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                      Relationship with One Nine Rezo (Required Before Publishing)
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Relationship Role *
                        </label>
                        <select
                          value={selected.relationship_type || ""}
                          onChange={(e) =>
                            setSelected({
                              ...selected,
                              relationship_type: (e.target.value || null) as ProjectRelationshipType | null,
                            })
                          }
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm"
                        >
                          <option value="">-- Select Relationship --</option>
                          <option value="onr_developed">ONR Developed</option>
                          <option value="onr_promoted">ONR Promoted / Development Partner</option>
                          <option value="third_party_marketed">
                            Signature Presentation · Presented by ONR
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Developer Name
                        </label>
                        <input
                          type="text"
                          value={selected.developer_name}
                          onChange={(e) =>
                            setSelected({ ...selected, developer_name: e.target.value })
                          }
                          placeholder="One Nine Rezo or Third-Party Developer"
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">
                        Public Relationship Disclosure
                      </label>
                      <textarea
                        rows={2}
                        value={selected.relationship_disclosure}
                        onChange={(e) =>
                          setSelected({ ...selected, relationship_disclosure: e.target.value })
                        }
                        className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Location (Used for Live AQI)
                      </label>
                      <input
                        type="text"
                        value={selected.location}
                        onChange={(e) => setSelected({ ...selected, location: e.target.value })}
                        placeholder="e.g., Shankarpally, Hyderabad"
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-600">
                          Latitude (Optional)
                        </label>
                        <input
                          type="number"
                          step="any"
                          value={
                            typeof (selected.developer_details as Record<string, unknown>)?.latitude === "number"
                              ? String((selected.developer_details as Record<string, unknown>).latitude)
                              : ""
                          }
                          onChange={(e) =>
                            setSelected({
                              ...selected,
                              developer_details: {
                                ...(selected.developer_details || {}),
                                latitude: e.target.value ? Number(e.target.value) : null,
                              },
                            })
                          }
                          placeholder="17.3850"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-600">
                          Longitude (Optional)
                        </label>
                        <input
                          type="number"
                          step="any"
                          value={
                            typeof (selected.developer_details as Record<string, unknown>)?.longitude === "number"
                              ? String((selected.developer_details as Record<string, unknown>).longitude)
                              : ""
                          }
                          onChange={(e) =>
                            setSelected({
                              ...selected,
                              developer_details: {
                                ...(selected.developer_details || {}),
                                longitude: e.target.value ? Number(e.target.value) : null,
                              },
                            })
                          }
                          placeholder="78.4867"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Hero Headline (Landing Page H1)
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
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Hero Placement
                      </label>
                      <select
                        value={selected.hero_config?.image_position || "right"}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            hero_config: {
                              ...selected.hero_config,
                              image_position: e.target.value as "left" | "right" | "background",
                            },
                          })
                        }
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="right">Media Right</option>
                        <option value="left">Media Left</option>
                        <option value="background">Full Background</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <MediaDropzone
                        label="Hero Image (Drag & Drop Upload)"
                        value={selected.hero_config?.image || ""}
                        onChange={(url) =>
                          setSelected({
                            ...selected,
                            hero_config: { ...selected.hero_config, image: url },
                          })
                        }
                        hint="Drop hero photo here"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Hero YouTube / Footage URL (Optional)
                      </label>
                      <input
                        type="text"
                        value={selected.hero_config?.video_url || ""}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            hero_config: { ...selected.hero_config, video_url: e.target.value },
                          })
                        }
                        placeholder="https://www.youtube.com/watch?v=... or .mp4"
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Hero Primary Button Label
                      </label>
                      <input
                        type="text"
                        value={selected.hero_config?.primary_cta_label || ""}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            hero_config: { ...selected.hero_config, primary_cta_label: e.target.value },
                          })
                        }
                        placeholder="Enquire About This Project"
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Hero Primary Button Link
                      </label>
                      <input
                        type="text"
                        value={selected.hero_config?.primary_cta_href || ""}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            hero_config: { ...selected.hero_config, primary_cta_href: e.target.value },
                          })
                        }
                        placeholder="#project-enquiry"
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Hero Secondary Button Label
                      </label>
                      <input
                        type="text"
                        value={selected.hero_config?.secondary_cta_label || ""}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            hero_config: { ...selected.hero_config, secondary_cta_label: e.target.value },
                          })
                        }
                        placeholder="Download Brochure"
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Hero Secondary Button Link
                      </label>
                      <input
                        type="text"
                        value={selected.hero_config?.secondary_cta_href || ""}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            hero_config: { ...selected.hero_config, secondary_cta_href: e.target.value },
                          })
                        }
                        placeholder="#downloads"
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={(selected.developer_details as Record<string, unknown>)?.show_aqi !== false}
                      onChange={(e) =>
                        setSelected({
                          ...selected,
                          developer_details: {
                            ...(selected.developer_details || {}),
                            show_aqi: e.target.checked,
                          },
                        })
                      }
                    />
                    Show Live Air Quality Index (AQI) by Project Location (Default On)
                  </label>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Short Description (Portfolio Card)
                    </label>
                    <textarea
                      rows={2}
                      value={selected.short_description}
                      onChange={(e) =>
                        setSelected({ ...selected, short_description: e.target.value })
                      }
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Full Overview (Landing Page)
                    </label>
                    <textarea
                      rows={4}
                      value={selected.full_description}
                      onChange={(e) =>
                        setSelected({ ...selected, full_description: e.target.value })
                      }
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={selected.is_featured}
                      onChange={(e) => setSelected({ ...selected, is_featured: e.target.checked })}
                    />
                    Feature on Homepage Portfolio
                  </label>
                </div>
              )}

              {/* TAB 2: Highlights, Amenities, Specifications, Location */}
              {tab === "details" && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500">
                      These structured lists automatically render on the project&apos;s dedicated landing page.
                    </p>
                    <button
                      type="button"
                      onClick={loadStarterTemplate}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 px-3 py-1.5 text-xs font-medium text-[var(--onr-deep-blue)] hover:bg-slate-50"
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Load Starter Content
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Highlights (one per line)
                      </label>
                      <textarea
                        rows={5}
                        value={(selected.highlights || []).join("\n")}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            highlights: e.target.value.split("\n").filter((x) => x.trim()),
                          })
                        }
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">
                        Amenities (one per line)
                      </label>
                      <textarea
                        rows={5}
                        value={(selected.amenities || []).join("\n")}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            amenities: e.target.value.split("\n").filter((x) => x.trim()),
                          })
                        }
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Location Advantages (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={(selected.location_advantages || []).join("\n")}
                      onChange={(e) =>
                        setSelected({
                          ...selected,
                          location_advantages: e.target.value.split("\n").filter((x) => x.trim()),
                        })
                      }
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-xs font-medium text-slate-600">Specifications</label>
                      <button
                        type="button"
                        onClick={() =>
                          setSelected({
                            ...selected,
                            specifications: [
                              ...(selected.specifications || []),
                              { label: "", value: "" },
                            ],
                          })
                        }
                        className="text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                      >
                        + Add Spec Row
                      </button>
                    </div>
                    <div className="space-y-2">
                      {(selected.specifications || []).map((spec, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2">
                          <input
                            type="text"
                            placeholder="Label"
                            value={spec.label}
                            onChange={(e) => {
                              const next = [...selected.specifications];
                              next[idx] = { ...next[idx], label: e.target.value };
                              setSelected({ ...selected, specifications: next });
                            }}
                            className="col-span-5 rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Value"
                            value={spec.value}
                            onChange={(e) => {
                              const next = [...selected.specifications];
                              next[idx] = { ...next[idx], value: e.target.value };
                              setSelected({ ...selected, specifications: next });
                            }}
                            className="col-span-6 rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setSelected({
                                ...selected,
                                specifications: selected.specifications.filter((_, i) => i !== idx),
                              })
                            }
                            className="col-span-1 text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Gallery, Floor Plans, Brochures */}
              {tab === "media" && (
                <div className="space-y-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-xs font-medium text-slate-600">Gallery Images</label>
                      <button
                        type="button"
                        onClick={() =>
                          setSelected({
                            ...selected,
                            gallery: [...(selected.gallery || []), { url: "", alt: "" }],
                          })
                        }
                        className="text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                      >
                        + Add Image URL
                      </button>
                    </div>
                    <div className="mb-3">
                      <MediaDropzone
                        label="Upload Photo Directly to Gallery"
                        value=""
                        fileType="image"
                        accept="image/*"
                        hint="Drop or click to upload a photo — it adds straight into this project's gallery"
                        onChange={(url) => {
                          if (!url) return;
                          setSelected({
                            ...selected,
                            gallery: [
                              ...(selected.gallery || []),
                              { url, alt: `${selected.name || "Project"} gallery photo` },
                            ],
                          });
                        }}
                      />
                    </div>
                    <div className="space-y-2.5">
                      {(selected.gallery || []).map((g, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-2"
                        >
                          <div className="h-12 w-16 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white">
                            {g.url ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={g.url}
                                alt={g.alt || "Gallery preview"}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[10px] text-slate-400">
                                No img
                              </div>
                            )}
                          </div>
                          <div className="grid flex-1 grid-cols-1 gap-1.5 sm:grid-cols-2">
                            <input
                              type="text"
                              placeholder="Image URL (/projects/...)"
                              value={g.url}
                              onChange={(e) => {
                                const next = [...selected.gallery];
                                next[idx] = { ...next[idx], url: e.target.value };
                                setSelected({ ...selected, gallery: next });
                              }}
                              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                            />
                            <input
                              type="text"
                              placeholder="Caption / Alt description"
                              value={g.alt}
                              onChange={(e) => {
                                const next = [...selected.gallery];
                                next[idx] = { ...next[idx], alt: e.target.value };
                                setSelected({ ...selected, gallery: next });
                              }}
                              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setSelected({
                                ...selected,
                                gallery: selected.gallery.filter((_, i) => i !== idx),
                              })
                            }
                            className="col-span-1 text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-xs font-medium text-slate-600">
                        Brochures &amp; PDFs
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setSelected({
                            ...selected,
                            brochures: [...(selected.brochures || []), { title: "", url: "" }],
                          })
                        }
                        className="text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                      >
                        + Add Brochure URL
                      </button>
                    </div>
                    <div className="mb-3">
                      <MediaDropzone
                        label="Upload Brochure PDF"
                        value=""
                        fileType="brochure"
                        accept=".pdf,application/pdf"
                        hint="Drop or click to upload a PDF brochure"
                        onChange={(url) => {
                          if (!url) return;
                          setSelected({
                            ...selected,
                            brochures: [
                              ...(selected.brochures || []),
                              { title: `${selected.name || "Project"} Brochure`, url },
                            ],
                          });
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      {(selected.brochures || []).map((b, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2">
                          <input
                            type="text"
                            placeholder="Title (e.g., Project Brochure)"
                            value={b.title}
                            onChange={(e) => {
                              const next = [...selected.brochures];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setSelected({ ...selected, brochures: next });
                            }}
                            className="col-span-5 rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="PDF URL"
                            value={b.url}
                            onChange={(e) => {
                              const next = [...selected.brochures];
                              next[idx] = { ...next[idx], url: e.target.value };
                              setSelected({ ...selected, brochures: next });
                            }}
                            className="col-span-6 rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setSelected({
                                ...selected,
                                brochures: selected.brochures.filter((_, i) => i !== idx),
                              })
                            }
                            className="col-span-1 text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footage / YouTube Videos */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-xs font-medium text-slate-600">
                        Project Footage &amp; YouTube Videos
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setSelected({
                            ...selected,
                            videos: [...(selected.videos || []), { title: "", url: "" }],
                          })
                        }
                        className="text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                      >
                        + Add YouTube / Video Link
                      </button>
                    </div>
                    <div className="mb-3">
                      <MediaDropzone
                        label="Upload Video Directly (.mp4 / .webm)"
                        value=""
                        fileType="video"
                        accept="video/mp4,video/webm,video/quicktime"
                        hint="Upload a video file or paste any YouTube / Vimeo link below — reflects live in the project gallery"
                        onChange={(url) => {
                          if (!url) return;
                          setSelected({
                            ...selected,
                            videos: [
                              ...(selected.videos || []),
                              { title: `${selected.name || "Project"} Walkthrough`, url },
                            ],
                          });
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      {(selected.videos || []).map((v, idx) => {
                        const isYoutubeOrVimeo = Boolean(getEmbedVideoUrl(v.url));
                        return (
                          <div key={idx} className="space-y-1 rounded-lg border border-slate-200 bg-slate-50/60 p-2">
                            <div className="grid grid-cols-12 gap-2">
                              <input
                                type="text"
                                placeholder="Title (e.g., Site Walkthrough)"
                                value={v.title}
                                onChange={(e) => {
                                  const next = [...(selected.videos || [])];
                                  next[idx] = { ...next[idx], title: e.target.value };
                                  setSelected({ ...selected, videos: next });
                                }}
                                className="col-span-5 rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                              />
                              <input
                                type="text"
                                placeholder="YouTube URL (youtube.com/watch?v=... or youtu.be/...) or .mp4 link"
                                value={v.url}
                                onChange={(e) => {
                                  const next = [...(selected.videos || [])];
                                  next[idx] = { ...next[idx], url: e.target.value };
                                  setSelected({ ...selected, videos: next });
                                }}
                                className="col-span-6 rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setSelected({
                                    ...selected,
                                    videos: (selected.videos || []).filter((_, i) => i !== idx),
                                  })
                                }
                                className="col-span-1 text-red-500"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            {v.url && (
                              <p className="text-[10px] font-medium text-emerald-700">
                                {isYoutubeOrVimeo
                                  ? "✓ YouTube / Vimeo embed detected — renders in interactive project gallery"
                                  : "✓ Direct video URL — renders in interactive project gallery"}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Floor Plans */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-xs font-medium text-slate-600">
                        Floor Plans &amp; Master Plans
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setSelected({
                            ...selected,
                            floor_plans: [...(selected.floor_plans || []), { title: "", url: "" }],
                          })
                        }
                        className="text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                      >
                        + Add Floor Plan
                      </button>
                    </div>
                    <div className="space-y-2">
                      {(selected.floor_plans || []).map((fp, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2">
                          <input
                            type="text"
                            placeholder="Plan Title"
                            value={fp.title}
                            onChange={(e) => {
                              const next = [...(selected.floor_plans || [])];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setSelected({ ...selected, floor_plans: next });
                            }}
                            className="col-span-5 rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Plan PDF / Image URL"
                            value={fp.url}
                            onChange={(e) => {
                              const next = [...(selected.floor_plans || [])];
                              next[idx] = { ...next[idx], url: e.target.value };
                              setSelected({ ...selected, floor_plans: next });
                            }}
                            className="col-span-6 rounded-sm border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setSelected({
                                ...selected,
                                floor_plans: (selected.floor_plans || []).filter((_, i) => i !== idx),
                              })
                            }
                            className="col-span-1 text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: Visual Page Builder */}
              {tab === "builder" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                      Project Landing Templates (5)
                    </span>
                    <div className="flex items-center gap-2">
                      <select
                        value={selectedProjTemplate}
                        onChange={(e) => setSelectedProjTemplate(e.target.value)}
                        className="rounded-sm border border-slate-300 bg-white px-2.5 py-1 text-xs"
                      >
                        {PROJECT_TEMPLATES.map((tpl) => (
                          <option key={tpl.id} value={tpl.id}>
                            {tpl.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          const tpl = PROJECT_TEMPLATES.find((t) => t.id === selectedProjTemplate);
                          if (tpl) {
                            setSelected({ ...selected, sections: tpl.blocks() });
                            setMessage({ type: "ok", text: `Applied "${tpl.name}" project template.` });
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-sm border border-[var(--onr-deep-blue)] bg-white px-3 py-1 text-xs font-medium text-[var(--onr-deep-blue)] hover:bg-[var(--onr-light-blue)]"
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
              )}

              {/* TAB 5: Own-World Theme & Microsite Branding */}
              {tab === "microsite" && (
                <div className="space-y-4 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-4">
                  <label className="flex items-center gap-2 text-sm font-medium text-[var(--onr-dark-text)]">
                    <input
                      type="checkbox"
                      checked={Boolean((selected.developer_details as Record<string, unknown>)?.apply_custom_theme)}
                      onChange={(e) =>
                        setSelected({
                          ...selected,
                          developer_details: {
                            ...(selected.developer_details || {}),
                            apply_custom_theme: e.target.checked,
                          },
                        })
                      }
                    />
                    Give This Project Its Own Custom Theme &amp; Logo on /projects/{selected.slug}
                  </label>

                  <label className="flex items-center gap-2 text-sm font-medium text-[var(--onr-dark-text)]">
                    <input
                      type="checkbox"
                      checked={selected.is_microsite_enabled}
                      onChange={(e) =>
                        setSelected({ ...selected, is_microsite_enabled: e.target.checked })
                      }
                    />
                    Enable Independent Branded Microsite (Subdomain / Custom Domain)
                  </label>

                  {(selected.is_microsite_enabled ||
                    Boolean((selected.developer_details as Record<string, unknown>)?.apply_custom_theme)) && (
                    <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-5">
                      <div className="sm:col-span-2">
                        <MediaDropzone
                          label="Project / Microsite Logo (Drag & Drop)"
                          value={selected.microsite_branding?.logo_url || ""}
                          onChange={(url) =>
                            setSelected({
                              ...selected,
                              microsite_branding: {
                                ...selected.microsite_branding,
                                logo_url: url,
                              },
                            })
                          }
                          hint="Drop project logo (PNG/SVG)"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-600">
                          Primary Color
                        </label>
                        <input
                          type="color"
                          value={selected.microsite_branding?.primary_color || "#24547A"}
                          onChange={(e) =>
                            setSelected({
                              ...selected,
                              microsite_branding: {
                                ...selected.microsite_branding,
                                primary_color: e.target.value,
                              },
                            })
                          }
                          className="h-9 w-full rounded-sm border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-600">
                          Accent Color
                        </label>
                        <input
                          type="color"
                          value={selected.microsite_branding?.accent_color || "#78966B"}
                          onChange={(e) =>
                            setSelected({
                              ...selected,
                              microsite_branding: {
                                ...selected.microsite_branding,
                                accent_color: e.target.value,
                              },
                            })
                          }
                          className="h-9 w-full rounded-sm border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-600">
                          Background Color
                        </label>
                        <input
                          type="color"
                          value={selected.microsite_branding?.background_color || "#FFFFFF"}
                          onChange={(e) =>
                            setSelected({
                              ...selected,
                              microsite_branding: {
                                ...selected.microsite_branding,
                                background_color: e.target.value,
                              },
                            })
                          }
                          className="h-9 w-full rounded-sm border border-slate-300"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
        )}

        {/* Live Frontend Preview Studio Pane */}
        {studioMode !== "edit" && selected && !creating && (
          <div className={studioMode === "split" ? "xl:col-span-7" : "xl:col-span-12"}>
            <LivePreviewStudio
              url={getProjectLiveUrl(selected.slug)}
              title={selected.name}
              refreshKey={previewKey}
              isPublished={selected.is_published}
              badgeText={selected.slug === "nandana" ? "Flagship Route" : undefined}
              expanded={studioMode === "preview"}
              onToggleExpand={() =>
                setStudioMode(studioMode === "preview" ? "split" : "preview")
              }
              onSave={() => handleSave(selected.is_published)}
              saving={saving}
              designBar={
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-slate-500">Hero Layout:</span>
                    {(
                      [
                        ["background", "Full Background"],
                        ["right", "Media Right"],
                        ["left", "Media Left"],
                      ] as const
                    ).map(([pos, label]) => (
                      <button
                        key={pos}
                        type="button"
                        onClick={() =>
                          setSelected({
                            ...selected,
                            hero_config: { ...selected.hero_config, image_position: pos },
                          })
                        }
                        className={`rounded-md px-2 py-1 font-medium transition-colors ${
                          (selected.hero_config?.image_position || "background") === pos
                            ? "bg-[var(--onr-deep-blue)] text-white"
                            : "bg-white text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-500">Theme:</span>
                    <label className="inline-flex items-center gap-1 text-[11px] text-slate-600">
                      Primary
                      <input
                        type="color"
                        value={
                          selected.microsite_branding?.primary_color ||
                          (selected.slug === "nandana" ? "#1B3B2B" : "#24547A")
                        }
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            microsite_branding: {
                              ...selected.microsite_branding,
                              primary_color: e.target.value,
                            },
                          })
                        }
                        className="h-5 w-6 cursor-pointer rounded border border-slate-300"
                      />
                    </label>
                    <label className="inline-flex items-center gap-1 text-[11px] text-slate-600">
                      Accent
                      <input
                        type="color"
                        value={
                          selected.microsite_branding?.accent_color ||
                          (selected.slug === "nandana" ? "#A67C00" : "#78966B")
                        }
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            microsite_branding: {
                              ...selected.microsite_branding,
                              accent_color: e.target.value,
                            },
                          })
                        }
                        className="h-5 w-6 cursor-pointer rounded border border-slate-300"
                      />
                    </label>
                    <label className="inline-flex items-center gap-1 text-[11px] text-slate-600">
                      Canvas
                      <input
                        type="color"
                        value={
                          selected.microsite_branding?.background_color ||
                          (selected.slug === "nandana" ? "#F7F5EF" : "#FFFFFF")
                        }
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            microsite_branding: {
                              ...selected.microsite_branding,
                              background_color: e.target.value,
                            },
                          })
                        }
                        className="h-5 w-6 cursor-pointer rounded border border-slate-300"
                      />
                    </label>
                  </div>
                </div>
              }
              interactiveCanvas={
                <InteractiveProjectCanvas project={selected} onChange={setSelected} />
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
