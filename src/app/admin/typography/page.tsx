"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  RotateCcw,
  Save,
  Search,
  Sliders,
  Sparkles,
  Type,
  Undo2,
} from "lucide-react";
import { DEFAULT_GLOBAL_SETTINGS } from "@/lib/default-data";
import type { GlobalSettings } from "@/types/cms";
import {
  FONT_CATEGORIES,
  FONT_LIBRARY,
  FONT_PAIRING_TEMPLATES,
  FONT_SCALE_PRESETS,
  buildGoogleFontsUrl,
  type FontCategory,
  type FontPairingTemplate,
  type FontScalePreset,
} from "@/lib/templates/typography-library";

type StudioTab = "pairings" | "library" | "global";

interface RoleStyle {
  fontFamily: string;
  size: string;
  weight: string;
  color: string;
  lineHeight: string;
  letterSpacing: string;
  transform: "none" | "uppercase" | "capitalize";
  align: "left" | "center" | "right";
}

const DEFAULT_ROLE_STYLES: Record<string, RoleStyle> = {
  h1: { fontFamily: "Playfair Display", size: "2.75rem", weight: "600", color: "#1A2530", lineHeight: "1.15", letterSpacing: "-0.02em", transform: "none", align: "left" },
  h2: { fontFamily: "Playfair Display", size: "2rem", weight: "600", color: "#1A2530", lineHeight: "1.2", letterSpacing: "-0.01em", transform: "none", align: "left" },
  h3: { fontFamily: "Plus Jakarta Sans", size: "1.375rem", weight: "600", color: "#263746", lineHeight: "1.3", letterSpacing: "0em", transform: "none", align: "left" },
  h4: { fontFamily: "Plus Jakarta Sans", size: "1.125rem", weight: "600", color: "#263746", lineHeight: "1.35", letterSpacing: "0em", transform: "none", align: "left" },
  body: { fontFamily: "Inter", size: "1rem", weight: "400", color: "#445463", lineHeight: "1.65", letterSpacing: "0em", transform: "none", align: "left" },
  small: { fontFamily: "Inter", size: "0.875rem", weight: "400", color: "#64748B", lineHeight: "1.5", letterSpacing: "0em", transform: "none", align: "left" },
  button: { fontFamily: "Inter", size: "0.9375rem", weight: "600", color: "#FFFFFF", lineHeight: "1.2", letterSpacing: "0.01em", transform: "none", align: "center" },
  nav: { fontFamily: "Inter", size: "0.9375rem", weight: "500", color: "#263746", lineHeight: "1.2", letterSpacing: "0em", transform: "none", align: "left" },
  caption: { fontFamily: "Inter", size: "0.8125rem", weight: "500", color: "#64748B", lineHeight: "1.4", letterSpacing: "0.02em", transform: "none", align: "left" },
  label: { fontFamily: "Inter", size: "0.75rem", weight: "600", color: "#24547A", lineHeight: "1.2", letterSpacing: "0.14em", transform: "uppercase", align: "left" },
};

const ROLE_LABELS: Array<{ key: keyof typeof DEFAULT_ROLE_STYLES; label: string }> = [
  { key: "h1", label: "Main Headings (H1)" },
  { key: "h2", label: "Section Headings (H2)" },
  { key: "h3", label: "Subheadings (H3)" },
  { key: "h4", label: "Smaller Headings (H4–H6)" },
  { key: "body", label: "Body Paragraphs" },
  { key: "small", label: "Small Text" },
  { key: "button", label: "Buttons" },
  { key: "nav", label: "Navigation" },
  { key: "caption", label: "Captions" },
  { key: "label", label: "Labels & Eyebrows" },
];

export default function AdminTypographyStudioPage() {
  const [tab, setTab] = useState<StudioTab>("pairings");
  const [settings, setSettings] = useState<GlobalSettings>(DEFAULT_GLOBAL_SETTINGS);
  const [undoSnapshot, setUndoSnapshot] = useState<GlobalSettings | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<FontCategory | "All">("All");
  const [activePairingId, setActivePairingId] = useState<string>("modern-business");
  const [activeScaleId, setActiveScaleId] = useState<FontScalePreset["id"]>("balanced");
  const [roleStyles, setRoleStyles] = useState<Record<string, RoleStyle>>(DEFAULT_ROLE_STYLES);
  const [selectedRole, setSelectedRole] = useState<string>("h1");
  const [advancedMode, setAdvancedMode] = useState(false);
  const [sampleText, setSampleText] = useState("Calm architectural spaces built for generations.");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Load Google Fonts dynamically for live previews
  useEffect(() => {
    const allFontNames = Array.from(
      new Set([
        ...FONT_LIBRARY.map((f) => f.name),
        ...FONT_PAIRING_TEMPLATES.flatMap((p) => [
          p.headingFont,
          p.subheadingFont,
          p.bodyFont,
          p.buttonFont,
          p.navigationFont,
        ]),
      ])
    );
    const href = buildGoogleFontsUrl(allFontNames);
    if (!href) return;
    const id = "onr-typography-studio-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    fetch("/api/cms/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.settings) return;
        const s = data.settings as GlobalSettings;
        setSettings(s);
        const typo = (s.typography || {}) as Record<string, unknown>;
        if (typeof typo.pairing_id === "string") setActivePairingId(typo.pairing_id);
        if (typeof typo.scale_id === "string") {
          setActiveScaleId(typo.scale_id as FontScalePreset["id"]);
        }
        if (typo.roles && typeof typo.roles === "object") {
          setRoleStyles({ ...DEFAULT_ROLE_STYLES, ...(typo.roles as Record<string, RoleStyle>) });
        }
      })
      .catch(() => {});
  }, []);

  const filteredPairings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FONT_PAIRING_TEMPLATES.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.headingFont.toLowerCase().includes(q) ||
        p.bodyFont.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  const filteredFonts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FONT_LIBRARY.filter((f) => {
      if (category !== "All" && f.category !== category) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.suggestedUsage.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  async function saveTypography(
    nextRoles: Record<string, RoleStyle>,
    pairingId: string,
    scaleId: FontScalePreset["id"],
    headingFont: string,
    bodyFont: string,
    noticeText: string
  ) {
    setUndoSnapshot(settings);
    setSaving(true);
    setMessage("");
    const payload: GlobalSettings = {
      ...settings,
      typography: {
        ...settings.typography,
        heading_font: headingFont,
        body_font: bodyFont,
        pairing_id: pairingId,
        scale_id: scaleId,
        roles: nextRoles,
      } as unknown as GlobalSettings["typography"],
    };

    const res = await fetch("/api/cms/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (res.ok) {
      const data = await res.json();
      setSettings(data.settings || payload);
      setMessage(noticeText);
    } else {
      setMessage("Unable to save typography settings.");
    }
  }

  function applyPairing(tpl: FontPairingTemplate, openCustomizer = false) {
    const nextRoles: Record<string, RoleStyle> = {
      ...roleStyles,
      h1: { ...roleStyles.h1, fontFamily: tpl.headingFont },
      h2: { ...roleStyles.h2, fontFamily: tpl.headingFont },
      h3: { ...roleStyles.h3, fontFamily: tpl.subheadingFont },
      h4: { ...roleStyles.h4, fontFamily: tpl.subheadingFont },
      body: { ...roleStyles.body, fontFamily: tpl.bodyFont },
      small: { ...roleStyles.small, fontFamily: tpl.bodyFont },
      button: { ...roleStyles.button, fontFamily: tpl.buttonFont },
      nav: { ...roleStyles.nav, fontFamily: tpl.navigationFont },
      caption: { ...roleStyles.caption, fontFamily: tpl.bodyFont },
      label: { ...roleStyles.label, fontFamily: tpl.accentFont || tpl.navigationFont },
    };
    setActivePairingId(tpl.id);
    setRoleStyles(nextRoles);
    if (openCustomizer) {
      setTab("global");
      setMessage(`Loaded "${tpl.name}" into Global Text & Scale. Customize below and click Save.`);
      return;
    }
    saveTypography(
      nextRoles,
      tpl.id,
      activeScaleId,
      tpl.headingFont,
      tpl.bodyFont,
      `Applied "${tpl.name}" typography across your website.`
    );
  }

  function applyScale(scale: FontScalePreset) {
    const nextRoles: Record<string, RoleStyle> = {
      ...roleStyles,
      h1: { ...roleStyles.h1, size: scale.h1 },
      h2: { ...roleStyles.h2, size: scale.h2 },
      h3: { ...roleStyles.h3, size: scale.h3 },
      h4: { ...roleStyles.h4, size: scale.h4 },
      body: { ...roleStyles.body, size: scale.body },
      small: { ...roleStyles.small, size: scale.small },
      button: { ...roleStyles.button, size: scale.button },
      nav: { ...roleStyles.nav, size: scale.nav },
      caption: { ...roleStyles.caption, size: scale.caption },
      label: { ...roleStyles.label, size: scale.label },
    };
    setActiveScaleId(scale.id);
    setRoleStyles(nextRoles);
    setMessage(`Applied "${scale.name}" size scale. Click Save Changes to publish.`);
  }

  async function handleUndo() {
    if (!undoSnapshot) return;
    setSaving(true);
    const res = await fetch("/api/cms/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(undoSnapshot),
    });
    setSaving(false);
    if (res.ok) {
      setSettings(undoSnapshot);
      const typo = (undoSnapshot.typography || {}) as Record<string, unknown>;
      if (typeof typo.pairing_id === "string") setActivePairingId(typo.pairing_id);
      if (typo.roles && typeof typo.roles === "object") {
        setRoleStyles({ ...DEFAULT_ROLE_STYLES, ...(typo.roles as Record<string, RoleStyle>) });
      }
      setUndoSnapshot(null);
      setMessage("Reverted to previous typography settings.");
    }
  }

  const currentRole = roleStyles[selectedRole] || DEFAULT_ROLE_STYLES.h1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-5 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Type className="h-5 w-5 text-[var(--onr-deep-blue)]" />
            <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
              Fonts &amp; Typography Studio
            </h1>
            <span className="rounded-full bg-[#EEF4EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#3F5736]">
              30+ Ready-Made Pairings
            </span>
          </div>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            Choose a curated font combination in one click or fine-tune headings, body text, and spacing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {undoSnapshot && (
            <button
              type="button"
              onClick={handleUndo}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Undo2 className="h-3.5 w-3.5" /> Undo
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setRoleStyles(DEFAULT_ROLE_STYLES);
              setActiveScaleId("balanced");
              setMessage("Reset typography controls to theme default.");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Default
          </button>
          <button
            type="button"
            onClick={() =>
              saveTypography(
                roleStyles,
                activePairingId,
                activeScaleId,
                roleStyles.h1.fontFamily,
                roleStyles.body.fontFamily,
                "Saved global typography across your website."
              )
            }
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1c4362]"
          >
            <Save className="h-3.5 w-3.5" /> {saving ? "Saving..." : "Save to Website"}
          </button>
        </div>
      </div>

      {message && (
        <div className="rounded-xl border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-3 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      {/* Navigation Tabs + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
          {(
            [
              ["pairings", "Font Pairings (30)"],
              ["library", "Font Library (16)"],
              ["global", "Global Text & Scale"],
            ] as Array<[StudioTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                tab === id
                  ? "bg-[var(--onr-deep-blue)] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab !== "global" && (
          <div className="relative min-w-[260px] flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search styles (e.g., Luxury, SaaS, Real Estate)..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-[var(--onr-deep-blue)]"
            />
          </div>
        )}
      </div>

      {/* Category Filter Pills */}
      {tab !== "global" && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setCategory("All")}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
              category === "All"
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            All Categories
          </button>
          {FONT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                category === cat
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* TAB 1: 30+ READY-MADE FONT PAIRINGS */}
      {tab === "pairings" && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredPairings.map((tpl) => {
            const isActive = activePairingId === tpl.id;
            return (
              <div
                key={tpl.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-5 transition-all hover:shadow-md ${
                  isActive
                    ? "border-[var(--onr-deep-blue)] ring-2 ring-[var(--onr-deep-blue)]/15"
                    : "border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                      {tpl.category}
                    </span>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4EA] px-2.5 py-0.5 text-[10px] font-semibold text-[#3F5736]">
                        <Check className="h-3 w-3" /> Active
                      </span>
                    )}
                  </div>

                  {/* Realistic Live Website Card Preview */}
                  <div className="mt-3 rounded-lg border border-slate-100 bg-[#FAFBFD] p-4">
                    <div
                      className="text-[10px] uppercase tracking-widest text-slate-400"
                      style={{ fontFamily: `"${tpl.navigationFont}", sans-serif` }}
                    >
                      {tpl.name} · Nav
                    </div>
                    <h3
                      className="mt-2 text-xl font-semibold leading-snug text-slate-900"
                      style={{ fontFamily: `"${tpl.headingFont}", serif, sans-serif` }}
                    >
                      {tpl.sampleHeadline}
                    </h3>
                    <p
                      className="mt-1.5 text-xs leading-relaxed text-slate-600"
                      style={{ fontFamily: `"${tpl.bodyFont}", sans-serif` }}
                    >
                      {tpl.sampleBody}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className="rounded-md bg-[var(--onr-deep-blue)] px-3 py-1 text-[11px] font-semibold text-white"
                        style={{ fontFamily: `"${tpl.buttonFont}", sans-serif` }}
                      >
                        Explore Now
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {tpl.headingFont} + {tpl.bodyFont}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-500">{tpl.description}</p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => applyPairing(tpl, false)}
                    disabled={saving}
                    className="flex-1 rounded-lg bg-[var(--onr-deep-blue)] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1c4362]"
                  >
                    Apply to Website
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPairing(tpl, true)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Customize
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: FONT LIBRARY */}
      {tab === "library" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              Live Sample Text (type anything to preview across all fonts)
            </label>
            <input
              type="text"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[var(--onr-deep-blue)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredFonts.map((font) => (
              <div
                key={font.name}
                className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{font.name}</h3>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {font.category} · Weights: {font.weights.join(", ")}
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setRoleStyles({
                          ...roleStyles,
                          h1: { ...roleStyles.h1, fontFamily: font.name },
                          h2: { ...roleStyles.h2, fontFamily: font.name },
                        });
                        setMessage(`Set "${font.name}" for Headings. Click Save to Website.`);
                      }}
                      className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Use as Heading
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRoleStyles({
                          ...roleStyles,
                          body: { ...roleStyles.body, fontFamily: font.name },
                        });
                        setMessage(`Set "${font.name}" for Body text. Click Save to Website.`);
                      }}
                      className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Use as Body
                    </button>
                  </div>
                </div>

                <div
                  className="mt-4 rounded-lg bg-slate-50 p-4 text-xl text-slate-900"
                  style={{ fontFamily: `"${font.name}", ${font.fallback}` }}
                >
                  {sampleText || font.sampleText}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>Best for: {font.suggestedUsage}</span>
                  <span>{font.compatibility}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: GLOBAL TEXT & SCALE */}
      {tab === "global" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Scale Presets + Role Picker */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--onr-deep-blue)]" />
                <h2 className="font-heading text-base font-semibold text-slate-900">
                  Font Size Scale Presets
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {FONT_SCALE_PRESETS.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => applyScale(sc)}
                    className={`rounded-lg border p-3 text-left transition ${
                      activeScaleId === sc.id
                        ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)]/40"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="text-xs font-semibold text-slate-900">{sc.name}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">{sc.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-heading mb-3 text-base font-semibold text-slate-900">
                Select Text Role
              </h2>
              <div className="space-y-1">
                {ROLE_LABELS.map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setSelectedRole(r.key)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium ${
                      selectedRole === r.key
                        ? "bg-[var(--onr-deep-blue)] text-white"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span>{r.label}</span>
                    <span className={selectedRole === r.key ? "text-slate-200" : "text-slate-400"}>
                      {roleStyles[r.key]?.fontFamily}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Role Editor + Live Preview */}
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="font-heading text-lg font-semibold text-slate-900">
                  {ROLE_LABELS.find((r) => r.key === selectedRole)?.label}
                </h2>
                <button
                  type="button"
                  onClick={() => setAdvancedMode((a) => !a)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Sliders className="h-3.5 w-3.5" />
                  {advancedMode ? "Simple Mode" : "Advanced Controls"}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Font Family</label>
                  <select
                    value={currentRole.fontFamily}
                    onChange={(e) =>
                      setRoleStyles({
                        ...roleStyles,
                        [selectedRole]: { ...currentRole, fontFamily: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {FONT_LIBRARY.map((f) => (
                      <option key={f.name} value={f.name}>
                        {f.name} ({f.category})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Text Size</label>
                  <input
                    type="text"
                    value={currentRole.size}
                    onChange={(e) =>
                      setRoleStyles({
                        ...roleStyles,
                        [selectedRole]: { ...currentRole, size: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Weight</label>
                  <select
                    value={currentRole.weight}
                    onChange={(e) =>
                      setRoleStyles({
                        ...roleStyles,
                        [selectedRole]: { ...currentRole, weight: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {["400", "500", "600", "700", "800"].map((w) => (
                      <option key={w} value={w}>
                        {w === "400" ? "Regular (400)" : w === "500" ? "Medium (500)" : w === "600" ? "SemiBold (600)" : w === "700" ? "Bold (700)" : "ExtraBold (800)"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Text Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={currentRole.color}
                      onChange={(e) =>
                        setRoleStyles({
                          ...roleStyles,
                          [selectedRole]: { ...currentRole, color: e.target.value },
                        })
                      }
                      className="h-9 w-12 cursor-pointer rounded border border-slate-300"
                    />
                    <input
                      type="text"
                      value={currentRole.color}
                      onChange={(e) =>
                        setRoleStyles({
                          ...roleStyles,
                          [selectedRole]: { ...currentRole, color: e.target.value },
                        })
                      }
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>

              {advancedMode && (
                <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">Line Height</label>
                    <input
                      type="text"
                      value={currentRole.lineHeight}
                      onChange={(e) =>
                        setRoleStyles({
                          ...roleStyles,
                          [selectedRole]: { ...currentRole, lineHeight: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">Letter Spacing</label>
                    <input
                      type="text"
                      value={currentRole.letterSpacing}
                      onChange={(e) =>
                        setRoleStyles({
                          ...roleStyles,
                          [selectedRole]: { ...currentRole, letterSpacing: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">Transform</label>
                    <select
                      value={currentRole.transform}
                      onChange={(e) =>
                        setRoleStyles({
                          ...roleStyles,
                          [selectedRole]: {
                            ...currentRole,
                            transform: e.target.value as RoleStyle["transform"],
                          },
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    >
                      <option value="none">Normal</option>
                      <option value="uppercase">UPPERCASE</option>
                      <option value="capitalize">Capitalize</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">Alignment</label>
                    <select
                      value={currentRole.align}
                      onChange={(e) =>
                        setRoleStyles({
                          ...roleStyles,
                          [selectedRole]: {
                            ...currentRole,
                            align: e.target.value as RoleStyle["align"],
                          },
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Live Typography Preview Box */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-[#FAFBFD] p-6">
                <div className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Live Website Hierarchy Preview
                </div>
                <div
                  style={{
                    fontFamily: `"${roleStyles.label.fontFamily}", sans-serif`,
                    fontSize: roleStyles.label.size,
                    fontWeight: roleStyles.label.weight,
                    color: roleStyles.label.color,
                    letterSpacing: roleStyles.label.letterSpacing,
                    textTransform: roleStyles.label.transform,
                  }}
                >
                  FEATURED RESIDENCES
                </div>
                <div
                  className="mt-2"
                  style={{
                    fontFamily: `"${roleStyles.h1.fontFamily}", serif, sans-serif`,
                    fontSize: roleStyles.h1.size,
                    fontWeight: roleStyles.h1.weight,
                    color: roleStyles.h1.color,
                    lineHeight: roleStyles.h1.lineHeight,
                    letterSpacing: roleStyles.h1.letterSpacing,
                    textAlign: roleStyles.h1.align,
                  }}
                >
                  Spaces Built for Calm Living
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: `"${roleStyles.body.fontFamily}", sans-serif`,
                    fontSize: roleStyles.body.size,
                    fontWeight: roleStyles.body.weight,
                    color: roleStyles.body.color,
                    lineHeight: roleStyles.body.lineHeight,
                  }}
                >
                  Every residence balances natural light, living greenery, and enduring materials across every season.
                </p>
                <div className="mt-4">
                  <span
                    className="inline-block rounded-lg bg-[var(--onr-deep-blue)] px-5 py-2.5"
                    style={{
                      fontFamily: `"${roleStyles.button.fontFamily}", sans-serif`,
                      fontSize: roleStyles.button.size,
                      fontWeight: roleStyles.button.weight,
                      color: roleStyles.button.color,
                    }}
                  >
                    Explore Developments
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
