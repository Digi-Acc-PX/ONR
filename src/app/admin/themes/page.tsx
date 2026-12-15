"use client";

import React, { useEffect, useState } from "react";
import { Check, Edit3, Eye, Heart, Monitor, Palette, Save, Search, Smartphone, Trash2, Undo2, X } from "lucide-react";
import { DEFAULT_GLOBAL_SETTINGS } from "@/lib/default-data";
import type { GlobalSettings } from "@/types/cms";
import {
  SITE_THEMES,
  type CardStyle,
  type FontPairing,
  type FooterStyle,
  type HeaderStyle,
  type HeroVariant,
  type SectionStyle,
  type SiteTheme,
  type TitleBarStyle,
} from "@/lib/templates/site-themes";

const PREVIEW_ROUTES = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Developments", path: "/projects" },
  { label: "Weekend Homes", path: "/weekend-homes" },
  { label: "Investors", path: "/investors" },
  { label: "Contact", path: "/contact" },
];

export default function AdminThemesGalleryPage() {
  const [themes, setThemes] = useState<SiteTheme[]>(SITE_THEMES);
  const [currentSettings, setCurrentSettings] = useState<GlobalSettings>(DEFAULT_GLOBAL_SETTINGS);
  const [activeThemeId, setActiveThemeId] = useState<string>("daylight-monograph");
  const [editingTheme, setEditingTheme] = useState<SiteTheme | null>(null);
  const [previewTheme, setPreviewTheme] = useState<SiteTheme | null>(null);
  const [previewPath, setPreviewPath] = useState<string>("/");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [iframeKey, setIframeKey] = useState(0);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "favorites" | "light" | "dark" | "custom">("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [undoSettings, setUndoSettings] = useState<GlobalSettings | null>(null);

  useEffect(() => {
    fetch("/api/cms/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.settings) return;
        const s = data.settings as GlobalSettings;
        setCurrentSettings(s);
        const seoExtra = (s.seo_defaults || {}) as Record<string, unknown>;
        const customThemes = Array.isArray(seoExtra.saved_themes)
          ? (seoExtra.saved_themes as SiteTheme[])
          : [];
        const allThemes = [...customThemes, ...SITE_THEMES];
        setThemes(allThemes);
        const matched = allThemes.find(
          (t) =>
            t.colors.deep_blue === s.brand_colors?.deep_blue &&
            t.colors.pure_white === s.brand_colors?.pure_white &&
            t.heroVariant === ((s.typography as Record<string, string>)?.hero_variant || "split-right")
        );
        if (matched) setActiveThemeId(matched.id);
        if (Array.isArray(seoExtra.favorite_themes)) {
          setFavorites(seoExtra.favorite_themes as string[]);
        }
      })
      .catch(() => {});
  }, []);

  async function persistSavedThemes(nextThemes: SiteTheme[], activeTheme?: SiteTheme) {
    const customOnly = nextThemes.filter((t) => t.isCustom);
    const target = activeTheme || nextThemes.find((t) => t.id === activeThemeId) || SITE_THEMES[0];
    const payload: GlobalSettings = {
      ...currentSettings,
      brand_colors: target.colors,
      header_ctas: {
        ...currentSettings.header_ctas,
        style: target.headerStyle,
      } as GlobalSettings["header_ctas"],
      typography: {
        ...currentSettings.typography,
        button_radius: target.buttonRadius,
        hero_variant: target.heroVariant,
        card_style: target.cardStyle,
        font_pairing: target.fontPairing,
        title_bar_style: target.titleBarStyle,
        section_style: target.sectionStyle,
        footer_style: target.footerStyle,
        is_dark: target.isDark ? "true" : "false",
        hairline_color: target.hairlineColor || "#DCE6EE",
      } as GlobalSettings["typography"],
      seo_defaults: {
        ...currentSettings.seo_defaults,
        saved_themes: customOnly,
      } as GlobalSettings["seo_defaults"],
    };
    const res = await fetch("/api/cms/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setCurrentSettings(payload);
    }
    return res;
  }

  async function openPreview(theme: SiteTheme) {
    if (theme.isCustom) {
      await persistSavedThemes(themes);
    }
    await fetch("/api/cms/theme-preview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ themeId: theme.id }),
    });
    setPreviewTheme(theme);
    setPreviewPath("/");
    setIframeKey((k) => k + 1);
  }

  async function closePreview() {
    await fetch("/api/cms/theme-preview", { method: "DELETE" });
    setPreviewTheme(null);
  }

  async function applyTheme(theme: SiteTheme) {
    setUndoSettings(currentSettings);
    setApplying(true);
    setMessage("");
    const res = await persistSavedThemes(themes, theme);
    await fetch("/api/cms/theme-preview", { method: "DELETE" });
    setApplying(false);

    if (res.ok) {
      setActiveThemeId(theme.id);
      setPreviewTheme(null);
      setMessage(`Applied "${theme.name}" across the entire website!`);
    } else {
      setMessage("Failed to apply theme.");
    }
  }

  async function undoThemeChange() {
    if (!undoSettings) return;
    setApplying(true);
    const res = await fetch("/api/cms/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(undoSettings),
    });
    setApplying(false);
    if (res.ok) {
      setCurrentSettings(undoSettings);
      setUndoSettings(null);
      setMessage("Reverted to previous website theme.");
    }
  }

  async function toggleFavoriteTheme(id: string) {
    const nextFavs = favorites.includes(id)
      ? favorites.filter((x) => x !== id)
      : [...favorites, id];
    setFavorites(nextFavs);
    const updatedSettings: GlobalSettings = {
      ...currentSettings,
      seo_defaults: {
        ...(currentSettings.seo_defaults || {}),
        favorite_themes: nextFavs,
      } as unknown as GlobalSettings["seo_defaults"],
    };
    setCurrentSettings(updatedSettings);
    fetch("/api/cms/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedSettings),
    }).catch(() => {});
  }

  async function saveCustomizedTheme() {
    if (!editingTheme) return;
    const isExistingCustom = editingTheme.isCustom && themes.some((t) => t.id === editingTheme.id);
    const saved: SiteTheme = {
      ...editingTheme,
      id: isExistingCustom ? editingTheme.id : `custom-${Date.now()}`,
      name: isExistingCustom ? editingTheme.name : `${editingTheme.name} (Custom)`,
      isCustom: true,
    };

    const nextThemes = isExistingCustom
      ? themes.map((t) => (t.id === saved.id ? saved : t))
      : [saved, ...themes];

    setThemes(nextThemes);
    await persistSavedThemes(nextThemes);
    setEditingTheme(null);
    setMessage(`Saved "${saved.name}" to your theme library. You can preview or apply it anytime.`);
  }

  async function deleteCustomTheme(id: string) {
    const next = themes.filter((t) => t.id !== id);
    setThemes(next);
    await persistSavedThemes(next);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
            Website Themes Library ({themes.length})
          </h1>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            26+ curated website themes with distinct color worlds, hero structures, and card styles. Preview live, customize, or apply in one click while keeping all your content.
          </p>
        </div>
        {undoSettings && (
          <button
            type="button"
            onClick={undoThemeChange}
            disabled={applying}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Undo2 className="h-3.5 w-3.5" /> Undo Theme Change
          </button>
        )}
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["all", `All (${themes.length})`],
              ["favorites", `Favorites (${favorites.length})`],
              ["light", "Light"],
              ["dark", "Dark"],
              ["custom", "My Themes"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                filter === key
                  ? "bg-[var(--onr-deep-blue)] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="relative min-w-[240px] max-w-xs flex-1">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search themes (e.g., Luxury, SaaS, Minimal)..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-[var(--onr-deep-blue)]"
          />
        </div>
      </div>

      {message && (
        <div className="rounded-md border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-3 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      {/* Theme Customizer Panel (when editing a theme) */}
      {editingTheme && (
        <div className="space-y-4 rounded-lg border-2 border-[var(--onr-deep-blue)] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                Theme Customizer
              </span>
              <h2 className="font-heading text-lg font-semibold text-slate-900">
                Editing: {editingTheme.name}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingTheme(null)}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveCustomizedTheme}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--onr-deep-blue)] px-4 py-1.5 text-xs font-medium text-white"
              >
                <Save className="h-3.5 w-3.5" /> Save to Library
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Theme Name</label>
              <input
                type="text"
                value={editingTheme.name}
                onChange={(e) => setEditingTheme({ ...editingTheme, name: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Hero Layout</label>
              <select
                value={editingTheme.heroVariant}
                onChange={(e) =>
                  setEditingTheme({ ...editingTheme, heroVariant: e.target.value as HeroVariant })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="split-right">01. Split (Media Right)</option>
                <option value="split-left">02. Split (Media Left)</option>
                <option value="full-bleed">03. Full-Bleed Overlay</option>
                <option value="editorial-stacked">04. Editorial Stacked</option>
                <option value="asymmetric">05. Asymmetric Grid</option>
                <option value="duotone-frame">06. Duotone Offset Frame</option>
                <option value="cinematic-overlay">07. Cinematic Card Overlay</option>
                <option value="minimal-typographic">08. Minimal Typographic</option>
                <option value="bento-showcase">09. Bento Showcase</option>
                <option value="architectural-grid">10. Architectural Blueprint</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Header Style</label>
              <select
                value={editingTheme.headerStyle}
                onChange={(e) =>
                  setEditingTheme({
                    ...editingTheme,
                    headerStyle: e.target.value as HeaderStyle,
                  })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="classic">01. Classic</option>
                <option value="centered">02. Centered Stack</option>
                <option value="elevated">03. Elevated Tinted</option>
                <option value="minimal-floating">04. Minimal Floating</option>
                <option value="topbar-split">05. Topbar Split</option>
                <option value="dark-contrast">06. Dark Contrast</option>
                <option value="glass-pill">07. Frosted Glass Pill</option>
                <option value="editorial-underline">08. Editorial Underline</option>
                <option value="split-utility">09. Split Utility</option>
                <option value="brutalist-bar">10. Brutalist Bar</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Card Style</label>
              <select
                value={editingTheme.cardStyle}
                onChange={(e) =>
                  setEditingTheme({ ...editingTheme, cardStyle: e.target.value as CardStyle })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="hairline">Hairline Border</option>
                <option value="elevated">Elevated Shadow</option>
                <option value="tinted">Tinted Fill</option>
                <option value="brutalist">Sharp Brutalist</option>
                <option value="glass">Frosted Glass</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Button Shape</label>
              <select
                value={editingTheme.buttonRadius}
                onChange={(e) =>
                  setEditingTheme({
                    ...editingTheme,
                    buttonRadius: e.target.value as SiteTheme["buttonRadius"],
                  })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="0px">Sharp (0px)</option>
                <option value="0.375rem">Architectural (6px)</option>
                <option value="0.75rem">Rounded (12px)</option>
                <option value="9999px">Pill</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Typography Pairing</label>
              <select
                value={editingTheme.fontPairing}
                onChange={(e) =>
                  setEditingTheme({ ...editingTheme, fontPairing: e.target.value as FontPairing })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="modern-sans">Modern Sans (Jakarta + Inter)</option>
                <option value="luxury-serif">Luxury Serif (Cormorant + Inter)</option>
                <option value="editorial-serif">Editorial Serif (Playfair + DM)</option>
                <option value="swiss-grotesk">Swiss Grotesk (Space + DM)</option>
                <option value="humanist-display">Humanist (Outfit + Inter)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Page Title Bar</label>
              <select
                value={editingTheme.titleBarStyle}
                onChange={(e) =>
                  setEditingTheme({ ...editingTheme, titleBarStyle: e.target.value as TitleBarStyle })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="editorial-split">Editorial Split</option>
                <option value="centered-monument">Centered Monument</option>
                <option value="dark-band">Dark Contrast Band</option>
                <option value="minimal-hairline">Minimal Hairline</option>
                <option value="accent-stripe">Accent Left Stripe</option>
                <option value="architectural-grid">Architectural Grid</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Section Layout</label>
              <select
                value={editingTheme.sectionStyle}
                onChange={(e) =>
                  setEditingTheme({ ...editingTheme, sectionStyle: e.target.value as SectionStyle })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="editorial-alternating">01. Editorial Alternating</option>
                <option value="card-framed">02. Card Framed</option>
                <option value="brutalist-grid">03. Brutalist Grid</option>
                <option value="asymmetric-magazine">04. Asymmetric Magazine</option>
                <option value="minimal-lined">05. Minimal Lined</option>
                <option value="tinted-bands">06. Tinted Bands</option>
                <option value="bento-modular">07. Bento Modular</option>
                <option value="split-sticky">08. Split Editorial</option>
                <option value="monolith-contrast">09. Monolith Contrast</option>
                <option value="gallery-canvas">10. Gallery Canvas</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Footer Style</label>
              <select
                value={editingTheme.footerStyle}
                onChange={(e) =>
                  setEditingTheme({ ...editingTheme, footerStyle: e.target.value as FooterStyle })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="multi-column">Multi-Column</option>
                <option value="dark-monolith">Dark Monolith</option>
                <option value="minimal-editorial">Minimal Editorial</option>
                <option value="centered-brand">Centered Brand</option>
                <option value="bordered-grid">Bordered Grid</option>
              </select>
            </div>
            <div className="flex items-end pb-1">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={Boolean(editingTheme.isDark)}
                  onChange={(e) =>
                    setEditingTheme({ ...editingTheme, isDark: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-300"
                />
                Dark Canvas Mode
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-3 lg:grid-cols-5">
            {Object.entries(editingTheme.colors).map(([key, val]) => (
              <div key={key}>
                <label className="mb-1 block text-[11px] font-medium capitalize text-slate-600">
                  {key.replace("_", " ")}
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={val}
                    onChange={(e) =>
                      setEditingTheme({
                        ...editingTheme,
                        colors: { ...editingTheme.colors, [key]: e.target.value },
                      })
                    }
                    className="h-8 w-10 rounded border border-slate-300"
                  />
                  <input
                    type="text"
                    value={val}
                    onChange={(e) =>
                      setEditingTheme({
                        ...editingTheme,
                        colors: { ...editingTheme.colors, [key]: e.target.value },
                      })
                    }
                    className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Themes Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {themes
          .filter((t) => {
            if (filter === "favorites" && !favorites.includes(t.id)) return false;
            if (filter === "light" && t.isDark) return false;
            if (filter === "dark" && !t.isDark) return false;
            if (filter === "custom" && !t.isCustom) return false;
            if (search.trim()) {
              const q = search.trim().toLowerCase();
              return (
                t.name.toLowerCase().includes(q) ||
                t.tagline.toLowerCase().includes(q) ||
                t.heroVariant.toLowerCase().includes(q)
              );
            }
            return true;
          })
          .map((theme) => {
          const isActive = activeThemeId === theme.id;
          const isFav = favorites.includes(theme.id);
          return (
            <div
              key={theme.id}
              className={`flex flex-col overflow-hidden rounded-lg border bg-white transition-all ${
                isActive
                  ? "border-[var(--onr-deep-blue)] ring-1 ring-[var(--onr-deep-blue)]"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              {/* Distinct Mini UI/UX Wireframe Preview */}
              <div
                className="border-b border-slate-100 p-4"
                style={{ backgroundColor: theme.colors.pure_white }}
              >
                <div
                  className={`mb-3 flex h-10 items-center justify-between px-2.5 ${
                    theme.headerStyle === "centered" ? "flex-col justify-center gap-1" : ""
                  }`}
                  style={{
                    backgroundColor:
                      theme.headerStyle === "elevated" ? theme.colors.light_blue : theme.colors.pure_white,
                    borderBottom: `1px solid ${theme.colors.light_blue}`,
                  }}
                >
                  <span
                    className="h-2 w-12"
                    style={{ backgroundColor: theme.colors.deep_blue }}
                  />
                  <div className="flex gap-1.5">
                    <span className="h-1.5 w-5 opacity-40" style={{ backgroundColor: theme.colors.dark_text }} />
                    <span className="h-1.5 w-5 opacity-40" style={{ backgroundColor: theme.colors.dark_text }} />
                    <span className="h-1.5 w-5 opacity-40" style={{ backgroundColor: theme.colors.dark_text }} />
                  </div>
                  <span
                    className="h-3 w-8"
                    style={{
                      backgroundColor: theme.colors.deep_blue,
                      borderRadius: theme.buttonRadius,
                    }}
                  />
                </div>

                {/* Distinct Mini Hero by heroVariant */}
                {theme.heroVariant === "full-bleed" ? (
                  <div
                    className="flex h-24 flex-col justify-end rounded p-3"
                    style={{
                      background: `linear-gradient(135deg, ${theme.colors.soft_bg}, ${theme.colors.light_blue})`,
                      border: `1px solid ${theme.colors.primary_blue}`,
                    }}
                  >
                    <div className="h-2.5 w-2/3" style={{ backgroundColor: theme.colors.dark_text }} />
                    <div className="mt-2 flex gap-1.5">
                      <span
                        className="h-3.5 w-12"
                        style={{ backgroundColor: theme.colors.deep_blue, borderRadius: theme.buttonRadius }}
                      />
                    </div>
                  </div>
                ) : theme.heroVariant === "editorial-stacked" ? (
                  <div
                    className="flex h-24 flex-col items-center justify-between rounded p-2.5 text-center"
                    style={{ backgroundColor: theme.colors.soft_bg }}
                  >
                    <div className="h-2.5 w-3/5" style={{ backgroundColor: theme.colors.dark_text }} />
                    <div
                      className="h-11 w-full rounded-sm"
                      style={{ backgroundColor: theme.colors.light_green }}
                    />
                  </div>
                ) : (
                  <div
                    className="grid h-24 grid-cols-12 items-center gap-2 rounded p-3"
                    style={{ backgroundColor: theme.colors.soft_bg }}
                  >
                    <div
                      className={`space-y-1.5 ${
                        theme.heroVariant === "split-left"
                          ? "col-span-6 order-2"
                          : theme.heroVariant === "asymmetric"
                          ? "col-span-5"
                          : "col-span-7"
                      }`}
                    >
                      <div className="h-2.5 w-4/5" style={{ backgroundColor: theme.colors.dark_text }} />
                      <div className="h-1.5 w-3/4 opacity-40" style={{ backgroundColor: theme.colors.dark_text }} />
                      <div className="flex gap-1.5 pt-1">
                        <span
                          className="h-3.5 w-10"
                          style={{ backgroundColor: theme.colors.deep_blue, borderRadius: theme.buttonRadius }}
                        />
                        <span
                          className="h-3.5 w-8"
                          style={{ backgroundColor: theme.colors.nature_green, borderRadius: theme.buttonRadius }}
                        />
                      </div>
                    </div>
                    <div
                      className={`h-16 rounded-sm ${
                        theme.heroVariant === "split-left"
                          ? "col-span-6 order-1"
                          : theme.heroVariant === "asymmetric"
                          ? "col-span-7"
                          : "col-span-5"
                      }`}
                      style={{ backgroundColor: theme.colors.light_green }}
                    />
                  </div>
                )}
              </div>

              {/* Theme Info & Actions */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
                      {theme.name}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">{theme.tagline}</p>
                  </div>
                  {isActive && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4EA] px-2.5 py-0.5 text-[10px] font-semibold text-[#2f4527]">
                      <Check className="h-3 w-3" /> Active
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleFavoriteTheme(theme.id)}
                    title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                    className={`rounded-full p-1.5 transition ${
                      isFav ? "text-rose-500" : "text-slate-400 hover:bg-slate-100 hover:text-rose-500"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isFav ? "fill-rose-500" : ""}`} />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-500">
                  <span className="rounded bg-slate-100 px-2 py-0.5">{theme.heroVariant}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">{theme.cardStyle}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">{theme.headerStyle}</span>
                </div>

                <div className="mt-3 flex items-center gap-1.5">
                  {[
                    theme.colors.pure_white,
                    theme.colors.deep_blue,
                    theme.colors.primary_blue,
                    theme.colors.nature_green,
                    theme.colors.dark_text,
                  ].map((hex, i) => (
                    <span
                      key={i}
                      title={hex}
                      className="h-4 w-4 rounded-full border border-slate-300"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => openPreview(theme)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-[var(--onr-dark-text)] hover:bg-slate-50"
                  >
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTheme(structuredClone(theme))}
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    title="Customize & Save"
                  >
                    <Edit3 className="h-3.5 w-3.5" /> Edit
                  </button>
                  {theme.isCustom && (
                    <button
                      type="button"
                      onClick={() => deleteCustomTheme(theme.id)}
                      className="rounded-md border border-red-200 p-2 text-red-500 hover:bg-red-50"
                      title="Delete Custom Theme"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => applyTheme(theme)}
                    disabled={applying || isActive}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium ${
                      isActive
                        ? "cursor-default bg-[#EEF4EA] text-[#2f4527]"
                        : "bg-[var(--onr-deep-blue)] text-white hover:bg-[#1c4362]"
                    }`}
                  >
                    {isActive ? <Check className="h-3.5 w-3.5" /> : <Palette className="h-3.5 w-3.5" />}
                    {isActive ? "Applied" : "Apply"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full-Screen Live Multi-Page Preview Modal */}
      {previewTheme && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 bg-slate-950 px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={closePreview}
                className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1.5 text-xs hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" /> Close Preview
              </button>
              <span className="text-xs font-semibold text-sky-300">
                Previewing: {previewTheme.name}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {PREVIEW_ROUTES.map((r) => (
                <button
                  key={r.path}
                  type="button"
                  onClick={() => {
                    setPreviewPath(r.path);
                    setIframeKey((k) => k + 1);
                  }}
                  className={`rounded px-2.5 py-1 text-xs ${
                    previewPath === r.path
                      ? "bg-white font-semibold text-slate-900"
                      : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-md border border-slate-700 bg-slate-900 p-0.5">
                <button
                  type="button"
                  onClick={() => setViewport("desktop")}
                  className={`rounded p-1.5 ${
                    viewport === "desktop" ? "bg-slate-700 text-white" : "text-slate-400"
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport("mobile")}
                  className={`rounded p-1.5 ${
                    viewport === "mobile" ? "bg-slate-700 text-white" : "text-slate-400"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => applyTheme(previewTheme)}
                disabled={applying}
                className="rounded-md bg-[#78B5E8] px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-[#8ec3ee]"
              >
                {applying ? "Applying..." : "Apply This Theme to Entire Site"}
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-slate-800 p-4">
            <iframe
              key={`${previewTheme.id}-${previewPath}-${iframeKey}`}
              src={previewPath}
              title={`Preview of ${previewTheme.name}`}
              className={`mx-auto h-full rounded-md border border-slate-700 bg-white shadow-2xl transition-all ${
                viewport === "mobile" ? "w-[390px]" : "w-full"
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
