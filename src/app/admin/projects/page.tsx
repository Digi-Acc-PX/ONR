"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Compass, Copy, Eye, MapPin, Plus, Save, Sparkles, Trash2, Wind,
  CheckCircle2,
} from "lucide-react";
import { COMPLETED_STATUS, isCompletedProject } from "@/lib/content/completed";
import { BlockBuilderEditor } from "@/components/admin/BlockBuilderEditor";
import { InteractiveProjectCanvas } from "@/components/admin/InteractiveProjectCanvas";
import { LivePreviewStudio } from "@/components/admin/LivePreviewStudio";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import { PROJECT_TEMPLATES } from "@/lib/templates/cms-templates";
import { getEmbedVideoUrl } from "@/lib/media/video-utils";
import {
  DEFAULT_SECTION_NAV,
  generateDefaultLandmarksForLocation,
  parseProjectDisplayConfig,
  resolveProjectCoords,
  type LandmarkCategory,
  type ProjectLandmark,
  type ProjectSectionNavConfig,
} from "@/lib/projects/location-defaults";
import type { Project, ProjectRelationshipType } from "@/types/cms";

type EditorTab = "overview" | "details" | "location_nav" | "media" | "builder" | "microsite";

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
  const [detectingLoc, setDetectingLoc] = useState(false);
  const [aqiPreview, setAqiPreview] = useState<{
    aqi: number | null;
    category: string;
    pm25: number | null;
    locationLabel: string;
  } | null>(null);
  const [previewKey, setPreviewKey] = useState(0);
  const [studioMode, setStudioMode] = useState<"split" | "preview" | "edit">("split");

  async function loadProjects(syncDefaults = false) {
    try {
      if (syncDefaults) {
        await fetch("/api/cms/sync", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ forceAll: false }),
        });
      }
      const r = await fetch("/api/cms/projects");
      const d = await r.json();
      if (!r.ok) {
        setMessage({ type: "err", text: d.error || "Failed to load projects." });
        return;
      }
      if (d.projects) {
        setProjects(d.projects);
        if (d.projects[0] && !selected) setSelected(d.projects[0]);
        if (syncDefaults) {
          setPreviewKey((k) => k + 1);
          setMessage({ type: "ok", text: "Added any missing default content. Your edits were kept." });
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

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!e.data || typeof e.data !== "object") return;
      if (e.data.type === "CMS_FIELD_UPDATE" && typeof e.data.field === "string") {
        const val = String(e.data.value || "");
        setSelected((prev) => {
          if (!prev) return prev;
          if (e.data.field === "hero.headline") {
            return { ...prev, hero_config: { ...prev.hero_config, headline: val } };
          }
          if (e.data.field === "hero.subheadline") {
            return { ...prev, hero_config: { ...prev.hero_config, subheadline: val } };
          }
          if (e.data.field === "short_description") {
            return { ...prev, short_description: val };
          }
          if (e.data.field === "full_description") {
            return { ...prev, full_description: val };
          }
          return prev;
        });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  function startNew() {
    setCreating(true);
    setTab("overview");
    setAqiPreview(null);
    const defaultLandmarks = generateDefaultLandmarksForLocation("Hyderabad");
    setSelected({
      id: "new",
      ...EMPTY_PROJECT,
      name: "New Development",
      slug: `project-${Date.now().toString().slice(-4)}`,
      location: "Hyderabad, Telangana",
      developer_details: {
        show_aqi: true,
        aqi_mode: "auto",
        show_corridor_map: true,
        show_nearby_landmarks: true,
        section_nav: DEFAULT_SECTION_NAV,
        nearby_landmarks: defaultLandmarks,
      },
    });
    setMessage(null);
  }

  async function autoDetectLocationAndAqi() {
    if (!selected) return;
    const loc = (selected.location || "Hyderabad").trim();
    setDetectingLoc(true);
    try {
      const res = await fetch(`/api/aqi?location=${encodeURIComponent(loc)}`);
      const data = await res.json();
      const dev = (selected.developer_details || {}) as Record<string, unknown>;
      const resolvedLat =
        typeof data.latitude === "number"
          ? data.latitude
          : typeof dev.latitude === "number"
            ? dev.latitude
            : resolveProjectCoords(loc).lat;
      const resolvedLng =
        typeof data.longitude === "number"
          ? data.longitude
          : typeof dev.longitude === "number"
            ? dev.longitude
            : resolveProjectCoords(loc).lng;

      const generatedLandmarks = generateDefaultLandmarksForLocation(loc, resolvedLat, resolvedLng);
      setAqiPreview({
        aqi: typeof data.aqi === "number" ? data.aqi : null,
        category: data.category || "Unavailable",
        pm25: typeof data.pm25 === "number" ? data.pm25 : null,
        locationLabel: data.locationLabel || loc,
      });
      setSelected({
        ...selected,
        developer_details: {
          ...dev,
          latitude: resolvedLat,
          longitude: resolvedLng,
          show_aqi: dev.show_aqi !== false,
          show_corridor_map: dev.show_corridor_map !== false,
          show_nearby_landmarks: dev.show_nearby_landmarks !== false,
          nearby_landmarks: generatedLandmarks,
        },
      });
      setMessage({
        type: "ok",
        text: `Auto-detected coordinates, AQI${typeof data.aqi === "number" ? ` (${data.aqi} · ${data.category})` : ""}, and ${generatedLandmarks.length} nearby landmarks for ${loc}.`,
      });
    } catch {
      setMessage({ type: "err", text: "Could not auto-detect location/AQI right now." });
    } finally {
      setDetectingLoc(false);
    }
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

  async function handleSave(publishOverride?: boolean, changes?: Partial<Project>) {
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

    const dev = (selected.developer_details || {}) as Record<string, unknown>;
    const ensuredLandmarks =
      Array.isArray(dev.nearby_landmarks) && dev.nearby_landmarks.length > 0
        ? dev.nearby_landmarks
        : generateDefaultLandmarksForLocation(
            selected.location,
            typeof dev.latitude === "number" ? dev.latitude : null,
            typeof dev.longitude === "number" ? dev.longitude : null
          );

    const payload = {
      ...selected,
      ...changes,
      developer_details: {
        ...dev,
        ...(changes?.developer_details as Record<string, unknown> | undefined),
        nearby_landmarks: ensuredLandmarks,
      },
      is_published: isPublished,
    };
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
      text: changes?.status_label
        ? isCompletedProject(data.project)
          ? `${data.project.name} is now under Completed projects.`
          : `${data.project.name} is back with the ongoing projects.`
        : isPublished
          ? `Published! Live page updated at ${liveUrl}`
          : "Project draft saved.",
    });
  }

  /** Moves a project between the ongoing and completed lists on the website, and saves it. */
  function toggleCompleted() {
    if (!selected) return;
    const done = isCompletedProject(selected);
    const before = (selected.developer_details || {}) as Record<string, unknown>;
    const question = done
      ? `Move "${selected.name}" back to ongoing projects?`
      : `Mark "${selected.name}" as completed? It moves to Completed projects on the website. Any other edits you made are saved too.`;
    if (!confirm(question)) return;
    handleSave(undefined, {
      status_label: done
        ? String(before.status_before_completed || "Open for Enquiries")
        : COMPLETED_STATUS,
      developer_details: done ? {} : { status_before_completed: selected.status_label },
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
    } else {
      const data = await res.json().catch(() => ({}));
      setMessage({ type: "err", text: data.error || "Could not delete this project." });
    }
  }

  return (
    <div className="space-y-5">
      {/* Visual Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white px-5 py-4 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)]">
              Projects
            </h1>
            <span className="rounded-full bg-[#EEF4EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#3F5736]">
              Preview updates as you type
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[var(--onr-secondary-text)]">
            Choose a project, edit its details and check the preview before you save.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            {(
              [
                ["split", "Side by side"],
                ["edit", "Form only"],
                ["preview", "Preview only"],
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
            <Sparkles className="h-3.5 w-3.5 text-[var(--onr-deep-blue)]" /> Add missing content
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
              {isCompletedProject(p) && (
                <span
                  className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-700"
                  }`}
                >
                  Completed
                </span>
              )}
              {p.slug === "nandana" && (
                <span
                  className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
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
                        Own page
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    Live URL: <code className="font-mono text-[var(--onr-deep-blue)]">{getProjectLiveUrl(selected.slug)}</code>
                  </p>
                  {selected.slug === "nandana" && (
                    <p className="mt-1 text-xs text-slate-600">
                      To change the words and photos on this page, use{" "}
                      <Link href="/admin/content" className="font-semibold text-[var(--onr-deep-blue)] underline">
                        Website text & photos
                      </Link>
                      .
                    </p>
                  )}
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
                  {!creating && (
                    <button
                      type="button"
                      onClick={toggleCompleted}
                      disabled={saving}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {isCompletedProject(selected) ? (
                        "Move back to ongoing"
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Mark as completed
                        </>
                      )}
                    </button>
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
                    ["location_nav", "Map, AQI & Nav"],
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
                        placeholder="Open for Enquiries / Ongoing / Completed"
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
                      <div className="mb-1 flex items-center justify-between">
                        <label className="block text-xs font-medium text-slate-600">
                          Location (Used for Live AQI &amp; Map) *
                        </label>
                        <button
                          type="button"
                          onClick={autoDetectLocationAndAqi}
                          disabled={detectingLoc}
                          className="inline-flex items-center gap-1 rounded bg-[var(--onr-light-blue)] px-2 py-0.5 text-[11px] font-semibold text-[var(--onr-deep-blue)] hover:bg-blue-100 disabled:opacity-60"
                        >
                          <Compass className="h-3 w-3" />
                          {detectingLoc ? "Detecting..." : "Auto-Detect AQI & Landmarks"}
                        </button>
                      </div>
                      <input
                        type="text"
                        value={selected.location}
                        onChange={(e) => setSelected({ ...selected, location: e.target.value })}
                        placeholder="e.g., Shankarpally, Hyderabad"
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                      {aqiPreview && aqiPreview.aqi !== null && (
                        <div className="mt-1.5 inline-flex items-center gap-1.5 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                          <Wind className="h-3 w-3" />
                          Live AQI: {aqiPreview.aqi} ({aqiPreview.category})
                          {aqiPreview.pm25 !== null ? ` · PM2.5: ${aqiPreview.pm25} µg/m³` : ""}
                        </div>
                      )}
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
                      <MediaDropzone
                        label="Project / Brand Logo (Header & Footer)"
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
                        hint="Drop PNG/SVG logo or paste URL"
                      />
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

              {/* TAB 2B: Map, AQI & Section Navigation Customization */}
              {tab === "location_nav" &&
                (() => {
                  const dev = (selected.developer_details || {}) as Record<string, unknown>;
                  const cfg = parseProjectDisplayConfig(dev, selected.location, selected.slug);

                  const updateDev = (patch: Record<string, unknown>) =>
                    setSelected({
                      ...selected,
                      developer_details: { ...dev, ...patch },
                    });

                  const updateNav = (nextNav: ProjectSectionNavConfig) =>
                    updateDev({ section_nav: nextNav });

                  const updateLandmarks = (next: ProjectLandmark[]) =>
                    updateDev({ nearby_landmarks: next });

                  return (
                    <div className="space-y-6">
                      {/* 1. Sticky Section Navigation Bar Controls */}
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-slate-800">
                              Sticky Section Navigation Bar
                            </h3>
                            <p className="text-[11px] text-slate-500">
                              Customize, rename, or remove the top section bar (Overview, Highlights, Amenities, etc.)
                            </p>
                          </div>
                          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <input
                              type="checkbox"
                              checked={cfg.sectionNav.enabled}
                              onChange={(e) =>
                                updateNav({ ...cfg.sectionNav, enabled: e.target.checked })
                              }
                            />
                            Show Section Nav Bar
                          </label>
                        </div>

                        {cfg.sectionNav.enabled && (
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {(
                              [
                                ["overview", "Overview"],
                                ["highlights", "Highlights"],
                                ["amenities", "Amenities"],
                                ["gallery", "Gallery & Footage"],
                                ["specifications", "Specifications & Location"],
                                ["location_map", "Map & Connectivity"],
                                ["downloads", "Brochures & Plans"],
                                ["enquiry", "Enquire →"],
                              ] as Array<[keyof ProjectSectionNavConfig["items"], string]>
                            ).map(([key, fallbackLabel]) => (
                              <div
                                key={key}
                                className="flex items-center gap-2 rounded border border-slate-200 bg-white px-2.5 py-1.5"
                              >
                                <input
                                  type="checkbox"
                                  checked={cfg.sectionNav.items[key]}
                                  onChange={(e) =>
                                    updateNav({
                                      ...cfg.sectionNav,
                                      items: { ...cfg.sectionNav.items, [key]: e.target.checked },
                                    })
                                  }
                                />
                                <input
                                  type="text"
                                  value={cfg.sectionNav.labels?.[key] ?? fallbackLabel}
                                  onChange={(e) =>
                                    updateNav({
                                      ...cfg.sectionNav,
                                      labels: {
                                        ...(cfg.sectionNav.labels || {}),
                                        [key]: e.target.value,
                                      },
                                    })
                                  }
                                  className="w-full text-xs text-slate-700 focus:outline-none"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* 2. Air Quality Index (AQI) Controls */}
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-slate-800">
                              Air Quality Index (AQI) Badge
                            </h3>
                            <p className="text-[11px] text-slate-500">
                              Automatically fetches live AQI from project location, or set custom values.
                            </p>
                          </div>
                          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <input
                              type="checkbox"
                              checked={dev.show_aqi !== false}
                              onChange={(e) => updateDev({ show_aqi: e.target.checked })}
                            />
                            Show AQI Badge
                          </label>
                        </div>

                        {dev.show_aqi !== false && (
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-3 text-xs">
                              <label className="inline-flex items-center gap-1.5 font-medium">
                                <input
                                  type="radio"
                                  name="aqiMode"
                                  checked={cfg.aqiMode === "auto"}
                                  onChange={() => updateDev({ aqi_mode: "auto" })}
                                />
                                Auto (Live by Location: {selected.location || "Hyderabad"})
                              </label>
                              <label className="inline-flex items-center gap-1.5 font-medium">
                                <input
                                  type="radio"
                                  name="aqiMode"
                                  checked={cfg.aqiMode === "custom"}
                                  onChange={() => updateDev({ aqi_mode: "custom" })}
                                />
                                Custom AQI Override
                              </label>
                            </div>

                            {cfg.aqiMode === "custom" && (
                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                    Custom AQI Value
                                  </label>
                                  <input
                                    type="number"
                                    value={cfg.customAqi ?? ""}
                                    onChange={(e) =>
                                      updateDev({
                                        custom_aqi: e.target.value ? Number(e.target.value) : null,
                                      })
                                    }
                                    placeholder="e.g., 42"
                                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                    PM2.5 (µg/m³)
                                  </label>
                                  <input
                                    type="number"
                                    step="0.1"
                                    value={cfg.customPm25 ?? ""}
                                    onChange={(e) =>
                                      updateDev({
                                        custom_pm25: e.target.value ? Number(e.target.value) : null,
                                      })
                                    }
                                    placeholder="e.g., 12.4"
                                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                    Category Label
                                  </label>
                                  <input
                                    type="text"
                                    value={cfg.customAqiCategory}
                                    onChange={(e) =>
                                      updateDev({ custom_aqi_category: e.target.value })
                                    }
                                    placeholder="Good / Moderate / Sensitive"
                                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* 3. Visual Corridor Map & Nearby Landmarks */}
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-slate-800">
                              Interactive Visual Map &amp; Nearby Landmarks
                            </h3>
                            <p className="text-[11px] text-slate-500">
                              Financial District, Gachibowli, nearest ORR exits, schools, parks &amp; hospitals.
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                            <label className="inline-flex items-center gap-1.5">
                              <input
                                type="checkbox"
                                checked={cfg.showCorridorMap}
                                onChange={(e) =>
                                  updateDev({ show_corridor_map: e.target.checked })
                                }
                              />
                              Show Visual Map
                            </label>
                            <label className="inline-flex items-center gap-1.5">
                              <input
                                type="checkbox"
                                checked={cfg.showNearbyLandmarks}
                                onChange={(e) =>
                                  updateDev({ show_nearby_landmarks: e.target.checked })
                                }
                              />
                              Show Landmarks Panel
                            </label>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const generated = generateDefaultLandmarksForLocation(
                                selected.location,
                                cfg.latitude,
                                cfg.longitude
                              );
                              updateLandmarks(generated);
                              setMessage({
                                type: "ok",
                                text: `Generated ${generated.length} default landmarks for ${selected.location || "Hyderabad"}.`,
                              });
                            }}
                            className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[var(--onr-deep-blue)] hover:bg-slate-50"
                          >
                            <Compass className="h-3.5 w-3.5" />
                            Auto-Generate Defaults from Location
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateLandmarks([
                                ...cfg.nearbyLandmarks,
                                {
                                  id: `landmark-${Date.now()}`,
                                  name: "New Landmark",
                                  shortLabel: "Landmark",
                                  category: "Commute & ORR",
                                  distance: "~5 km",
                                  travelTime: "~10 min",
                                  lat: cfg.latitude ?? 17.385,
                                  lng: cfg.longitude ?? 78.4867,
                                  highlight: "Nearby connectivity highlight.",
                                  enabled: true,
                                },
                              ])
                            }
                            className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <Plus className="h-3.5 w-3.5" /> Add Landmark
                          </button>
                        </div>

                        <div className="space-y-2.5">
                          {cfg.nearbyLandmarks.map((lm, idx) => (
                            <div
                              key={lm.id}
                              className="rounded-md border border-slate-200 bg-white p-3 space-y-2"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                                  <input
                                    type="checkbox"
                                    checked={lm.enabled !== false}
                                    onChange={(e) => {
                                      const next = [...cfg.nearbyLandmarks];
                                      next[idx] = { ...lm, enabled: e.target.checked };
                                      updateLandmarks(next);
                                    }}
                                  />
                                  <MapPin className="h-3.5 w-3.5 text-[var(--onr-deep-blue)]" />
                                  {lm.name || "Landmark"}
                                </label>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateLandmarks(
                                      cfg.nearbyLandmarks.filter((_, i) => i !== idx)
                                    )
                                  }
                                  className="text-xs text-red-600 hover:underline"
                                >
                                  Remove
                                </button>
                              </div>

                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                <input
                                  type="text"
                                  value={lm.name}
                                  onChange={(e) => {
                                    const next = [...cfg.nearbyLandmarks];
                                    next[idx] = { ...lm, name: e.target.value };
                                    updateLandmarks(next);
                                  }}
                                  placeholder="Full Name"
                                  className="rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                                <input
                                  type="text"
                                  value={lm.shortLabel}
                                  onChange={(e) => {
                                    const next = [...cfg.nearbyLandmarks];
                                    next[idx] = { ...lm, shortLabel: e.target.value };
                                    updateLandmarks(next);
                                  }}
                                  placeholder="Pin Short Label"
                                  className="rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                                <select
                                  value={lm.category}
                                  onChange={(e) => {
                                    const next = [...cfg.nearbyLandmarks];
                                    next[idx] = {
                                      ...lm,
                                      category: e.target.value as LandmarkCategory,
                                    };
                                    updateLandmarks(next);
                                  }}
                                  className="rounded border border-slate-300 px-2 py-1 text-xs"
                                >
                                  <option value="IT & Financial District">IT &amp; Financial District</option>
                                  <option value="Commute & ORR">Commute &amp; ORR</option>
                                  <option value="Schools & Colleges">Schools &amp; Colleges</option>
                                  <option value="Hospitals">Hospitals</option>
                                  <option value="Parks & Lifestyle">Parks &amp; Lifestyle</option>
                                </select>
                              </div>

                              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                <input
                                  type="text"
                                  value={lm.distance}
                                  onChange={(e) => {
                                    const next = [...cfg.nearbyLandmarks];
                                    next[idx] = { ...lm, distance: e.target.value };
                                    updateLandmarks(next);
                                  }}
                                  placeholder="Distance (e.g. ~12 km)"
                                  className="rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                                <input
                                  type="text"
                                  value={lm.travelTime}
                                  onChange={(e) => {
                                    const next = [...cfg.nearbyLandmarks];
                                    next[idx] = { ...lm, travelTime: e.target.value };
                                    updateLandmarks(next);
                                  }}
                                  placeholder="Drive Time (e.g. ~20 min)"
                                  className="rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                                <input
                                  type="number"
                                  step="any"
                                  value={lm.lat}
                                  onChange={(e) => {
                                    const next = [...cfg.nearbyLandmarks];
                                    next[idx] = { ...lm, lat: Number(e.target.value) };
                                    updateLandmarks(next);
                                  }}
                                  placeholder="Lat"
                                  className="rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                                <input
                                  type="number"
                                  step="any"
                                  value={lm.lng}
                                  onChange={(e) => {
                                    const next = [...cfg.nearbyLandmarks];
                                    next[idx] = { ...lm, lng: Number(e.target.value) };
                                    updateLandmarks(next);
                                  }}
                                  placeholder="Lng"
                                  className="rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                              </div>

                              <input
                                type="text"
                                value={lm.highlight}
                                onChange={(e) => {
                                  const next = [...cfg.nearbyLandmarks];
                                  next[idx] = { ...lm, highlight: e.target.value };
                                  updateLandmarks(next);
                                }}
                                placeholder="Short route highlight"
                                className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}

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
                        hint={
                          selected.slug === "nandana"
                            ? "Visitors leave their name and number, then get the last PDF in the list below"
                            : "Drop or click to upload a PDF brochure"
                        }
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
                      Project Landing Templates ({PROJECT_TEMPLATES.length})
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
              badgeText={selected.slug === "nandana" ? "Flagship" : undefined}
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
