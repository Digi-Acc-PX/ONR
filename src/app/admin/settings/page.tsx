"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Check, Plus, Save, Trash2 } from "lucide-react";
import { DEFAULT_GLOBAL_SETTINGS } from "@/lib/default-data";
import { BRAND_THEME_PRESETS, HEADER_TEMPLATES } from "@/lib/templates/cms-templates";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import type { BrandColors, GlobalSettings } from "@/types/cms";

const THEMEABLE_PAGES = [
  { key: "home", label: "Home (/)" },
  { key: "about", label: "About (/about)" },
  { key: "vision", label: "Our Vision (/vision)" },
  { key: "approach", label: "Our Approach (/approach)" },
  { key: "projects", label: "Developments (/projects)" },
  { key: "weekend-homes", label: "Weekend Homes (/weekend-homes)" },
  { key: "investors", label: "Investors (/investors)" },
  { key: "landowners", label: "Landowners (/landowners)" },
  { key: "contact", label: "Contact (/contact)" },
];

export default function AdminGlobalSettingsPage() {
  const [settings, setSettings] = useState<GlobalSettings>(DEFAULT_GLOBAL_SETTINGS);
  const [selectedThemeId, setSelectedThemeId] = useState<string>(BRAND_THEME_PRESETS[0].id);
  const [checkedPages, setCheckedPages] = useState<string[]>(["home"]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const currentHeaderStyle =
    ((settings.header_ctas as Record<string, unknown>)?.style as string) || "classic";

  function moveNav(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= settings.navigation.length) return;
    const next = [...settings.navigation];
    [next[idx], next[target]] = [next[target], next[idx]];
    setSettings({ ...settings, navigation: next });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/cms/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok && data.settings) {
      setSettings(data.settings);
      setMessage("Brand settings, header template, and logos saved.");
    } else {
      setMessage(data.error || "Failed to update settings.");
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
            Brand Studio, Logos, Header &amp; Theme
          </h1>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            Drag and drop logos or favicon, pick a header layout template, and switch colour themes with one click.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-md bg-[var(--onr-deep-blue)] px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#1c4362]"
        >
          <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save & Apply"}
        </button>
      </div>

      {message && (
        <div className="rounded-md border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-3 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      {/* Visual Drag & Drop Logos & Favicon */}
      <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
          Logos &amp; Favicon (Drag &amp; Drop Upload)
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <MediaDropzone
            label="Primary Logo (Light Background)"
            value={settings.logo_light_url}
            onChange={(url) => setSettings({ ...settings, logo_light_url: url })}
            hint="Drop PNG or SVG logo here"
          />
          <MediaDropzone
            label="Dark Background Logo"
            value={settings.logo_dark_url}
            onChange={(url) => setSettings({ ...settings, logo_dark_url: url })}
            hint="Drop white/light-ink logo here"
          />
          <MediaDropzone
            label="Secondary Logo (Optional)"
            value={settings.secondary_logo_url || ""}
            onChange={(url) => setSettings({ ...settings, secondary_logo_url: url })}
            hint="Drop secondary emblem"
          />
          <MediaDropzone
            label="Website Favicon (.svg / .png / .ico)"
            value={settings.favicon_url || ""}
            onChange={(url) => setSettings({ ...settings, favicon_url: url })}
            accept="image/*,.ico"
            hint="Drop square icon (32x32 or SVG)"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Company Name</label>
            <input
              type="text"
              value={settings.company_name}
              onChange={(e) => setSettings({ ...settings, company_name: e.target.value })}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Brand Motto</label>
            <input
              type="text"
              value={settings.brand_motto}
              onChange={(e) => setSettings({ ...settings, brand_motto: e.target.value })}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Visual Header Templates */}
      <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
          Header Layout Templates
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HEADER_TEMPLATES.map((tpl) => {
            const active = currentHeaderStyle === tpl.id;
            return (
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
                className={`rounded-lg border p-4 text-left transition-all ${
                  active
                    ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)]/50 ring-1 ring-[var(--onr-deep-blue)]"
                    : "border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--onr-dark-text)]">
                    {tpl.name}
                  </span>
                  {active && <Check className="h-4 w-4 text-[var(--onr-deep-blue)]" />}
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                  {tpl.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Navigation Links */}
        <div className="border-t border-slate-100 pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Menu Links
            </span>
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  navigation: [...settings.navigation, { label: "New Link", href: "/" }],
                })
              }
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-[var(--onr-deep-blue)] hover:bg-slate-50"
            >
              <Plus className="h-3.5 w-3.5" /> Add Menu Link
            </button>
          </div>
          <div className="space-y-2">
            {settings.navigation.map((item, idx) => (
              <div key={idx} className="grid grid-cols-12 items-center gap-2">
                <input
                  type="text"
                  placeholder="Label"
                  value={item.label}
                  onChange={(e) => {
                    const next = [...settings.navigation];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setSettings({ ...settings, navigation: next });
                  }}
                  className="col-span-4 rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="/path"
                  value={item.href}
                  onChange={(e) => {
                    const next = [...settings.navigation];
                    next[idx] = { ...next[idx], href: e.target.value };
                    setSettings({ ...settings, navigation: next });
                  }}
                  className="col-span-5 rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <div className="col-span-3 flex items-center justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => moveNav(idx, -1)}
                    className="rounded-md border border-slate-200 p-1 text-slate-600"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveNav(idx, 1)}
                    className="rounded-md border border-slate-200 p-1 text-slate-600"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        navigation: settings.navigation.filter((_, i) => i !== idx),
                      })
                    }
                    className="rounded-md border border-red-200 p-1 text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-4">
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
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Primary Button Link
              </label>
              <input
                type="text"
                value={settings.header_ctas.primary?.href || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    header_ctas: {
                      ...settings.header_ctas,
                      primary: { ...settings.header_ctas.primary, href: e.target.value },
                    },
                  })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Secondary Button Label
              </label>
              <input
                type="text"
                value={settings.header_ctas.secondary?.label || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    header_ctas: {
                      ...settings.header_ctas,
                      secondary: { ...settings.header_ctas.secondary, label: e.target.value },
                    },
                  })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Secondary Button Link
              </label>
              <input
                type="text"
                value={settings.header_ctas.secondary?.href || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    header_ctas: {
                      ...settings.header_ctas,
                      secondary: { ...settings.header_ctas.secondary, href: e.target.value },
                    },
                  })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5 Editable Blue, Green & White Colour Themes + Per-Page Selector */}
      <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-6">
        <div>
          <h2 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
            5 Blue, Green &amp; White Colour Themes (Editable &amp; Per-Page)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Select a palette to load and edit its colours, then apply it globally or assign it to specific pages.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {BRAND_THEME_PRESETS.map((preset) => {
            const active = selectedThemeId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedThemeId(preset.id);
                  setSettings({ ...settings, brand_colors: { ...preset.colors } });
                }}
                className={`rounded-lg border p-3.5 text-left transition-all ${
                  active
                    ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)]/40 ring-1 ring-[var(--onr-deep-blue)]"
                    : "border-slate-200 bg-slate-50/70 hover:border-[var(--onr-deep-blue)] hover:bg-white"
                }`}
              >
                <div className="mb-2 flex items-center gap-1.5">
                  <span
                    className="h-4 w-4 rounded-full border border-slate-200"
                    style={{ backgroundColor: preset.colors.deep_blue }}
                  />
                  <span
                    className="h-4 w-4 rounded-full border border-slate-200"
                    style={{ backgroundColor: preset.colors.primary_blue }}
                  />
                  <span
                    className="h-4 w-4 rounded-full border border-slate-200"
                    style={{ backgroundColor: preset.colors.nature_green }}
                  />
                  <span
                    className="h-4 w-4 rounded-full border border-slate-200"
                    style={{ backgroundColor: preset.colors.pure_white }}
                  />
                </div>
                <div className="text-xs font-semibold text-[var(--onr-dark-text)]">
                  {preset.name}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-3 lg:grid-cols-5">
          {Object.entries(settings.brand_colors).map(([key, val]) => (
            <div key={key}>
              <label className="mb-1 block text-xs font-medium capitalize text-slate-600">
                {key.replace("_", " ")}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={val}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      brand_colors: { ...settings.brand_colors, [key]: e.target.value },
                    })
                  }
                  className="h-9 w-12 rounded-md border border-slate-300"
                />
                <input
                  type="text"
                  value={val}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      brand_colors: { ...settings.brand_colors, [key]: e.target.value },
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-xs"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Apply Edited Theme to Specific Pages */}
        <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                Apply Current Palette to Specific Pages
              </div>
              <p className="text-[11px] text-slate-500">
                Check the pages you want to customize with the current colours above, or leave pages on the global default.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const seoExtra = (settings.seo_defaults || {}) as Record<string, unknown>;
                const existing = {
                  ...((seoExtra.page_themes || {}) as Record<string, Partial<BrandColors>>),
                };
                for (const key of checkedPages) {
                  existing[key] = { ...settings.brand_colors };
                }
                setSettings({
                  ...settings,
                  seo_defaults: {
                    ...settings.seo_defaults,
                    page_themes: existing,
                  } as GlobalSettings["seo_defaults"],
                });
                setMessage(
                  `Assigned current palette to ${checkedPages.length} page(s). Click Save & Apply to publish.`
                );
              }}
              className="rounded-md bg-[var(--onr-deep-blue)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1c4362]"
            >
              Assign Palette to Checked Pages ({checkedPages.length})
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {THEMEABLE_PAGES.map((pg) => {
              const checked = checkedPages.includes(pg.key);
              const seoExtra = (settings.seo_defaults || {}) as Record<string, unknown>;
              const pageThemes = (seoExtra.page_themes || {}) as Record<
                string,
                Partial<BrandColors>
              >;
              const assigned = pageThemes[pg.key];
              return (
                <div
                  key={pg.key}
                  className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-xs"
                >
                  <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        setCheckedPages(
                          e.target.checked
                            ? [...checkedPages, pg.key]
                            : checkedPages.filter((k) => k !== pg.key)
                        );
                      }}
                    />
                    {pg.label}
                  </label>
                  {assigned ? (
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-3 w-3 rounded-full border border-slate-300"
                        style={{ backgroundColor: assigned.deep_blue }}
                        title="Custom page theme active"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = { ...pageThemes };
                          delete next[pg.key];
                          setSettings({
                            ...settings,
                            seo_defaults: {
                              ...settings.seo_defaults,
                              page_themes: next,
                            } as GlobalSettings["seo_defaults"],
                          });
                        }}
                        className="text-[10px] text-red-500 hover:underline"
                      >
                        Reset
                      </button>
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-400">Default</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contact, Social & Footer */}
      <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
          Contact Details, YouTube &amp; Footer
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Office Address</label>
            <input
              type="text"
              value={settings.contact_details.office_address}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact_details: { ...settings.contact_details, office_address: e.target.value },
                })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Phone</label>
            <input
              type="text"
              value={settings.contact_details.phone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact_details: { ...settings.contact_details, phone: e.target.value },
                })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Primary Email</label>
            <input
              type="text"
              value={settings.contact_details.email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact_details: { ...settings.contact_details, email: e.target.value },
                })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Copyright Notice</label>
            <input
              type="text"
              value={settings.footer_config.copyright}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  footer_config: { ...settings.footer_config, copyright: e.target.value },
                })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">YouTube Channel URL</label>
            <input
              type="text"
              value={settings.social_links.youtube || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  social_links: { ...settings.social_links, youtube: e.target.value },
                })
              }
              placeholder="https://youtube.com/@..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">LinkedIn URL</label>
            <input
              type="text"
              value={settings.social_links.linkedin || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  social_links: { ...settings.social_links, linkedin: e.target.value },
                })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
