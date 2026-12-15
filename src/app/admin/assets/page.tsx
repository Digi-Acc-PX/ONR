"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Eye,
  EyeOff,
  FolderPlus,
  Grid,
  Heart,
  Image as ImageIcon,
  Layers,
  List,
  Lock,
  Monitor,
  Plus,
  Redo2,
  Save,
  Search,
  Sliders,
  Smartphone,
  Sparkles,
  Tablet,
  Trash2,
  Undo2,
  Unlock,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { DESIGN_ASSETS_CATALOG } from "@/lib/assets/asset-catalog";
import {
  ASSET_CATEGORY_META,
  type AssetCategory,
  type AssetProps,
  type AssetVariation,
  type CanvasElement,
  type DesignAssetDefinition,
  type SavedCustomAsset,
  type UserAssetCollection,
} from "@/lib/assets/asset-types";
import { AssetRenderer } from "@/components/studio/AssetRenderer";
import { MediaDropzone } from "@/components/admin/MediaDropzone";
import { DEFAULT_GLOBAL_SETTINGS } from "@/lib/default-data";
import type { GlobalSettings } from "@/types/cms";

type LibraryScope = "all" | "recent" | "favorites" | "my_assets" | "collections" | "uploaded";
type DeviceMode = "desktop" | "tablet" | "mobile";

const SITE_STARTERS: Array<{ id: string; label: string; assetIds: string[] }> = [
  { id: "store", label: "Online Store", assetIds: ["sec-navbar", "sec-split-hero", "eco-showcase", "eco-trust", "sec-footer"] },
  { id: "business", label: "Business Website", assetIds: ["sec-navbar", "sec-hero", "sec-services", "sec-stats", "sec-contact", "sec-footer"] },
  { id: "portfolio", label: "Portfolio", assetIds: ["sec-navbar", "txt-hero-title", "crd-portfolio", "sec-about", "sec-footer"] },
  { id: "restaurant", label: "Restaurant", assetIds: ["sec-navbar", "sec-image-hero", "crd-horizontal", "sec-contact", "sec-footer"] },
  { id: "agency", label: "Agency Website", assetIds: ["sec-navbar", "sec-hero", "sec-features", "crd-testimonial", "sec-cta"] },
  { id: "landing", label: "Landing Page", assetIds: ["sec-hero", "sec-features", "crd-pricing", "frm-newsletter", "sec-cta"] },
];

export default function DesignAssetsStudioPage() {
  const [settings, setSettings] = useState<GlobalSettings>(DEFAULT_GLOBAL_SETTINGS);
  const [scope, setScope] = useState<LibraryScope>("all");
  const [category, setCategory] = useState<AssetCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [viewLayout, setViewLayout] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"popular" | "recommended" | "az">("popular");
  const [visibleCount, setVisibleCount] = useState(24);

  // Canvas & History
  const [canvas, setCanvas] = useState<CanvasElement[]>([]);
  const [history, setHistory] = useState<CanvasElement[][]>([]);
  const [redoStack, setRedoStack] = useState<CanvasElement[][]>([]);
  const [selectedInstanceId, setSelectedInstanceId] = useState<string | null>(null);
  const [clipboard, setClipboard] = useState<CanvasElement | null>(null);

  // User library state
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [myAssets, setMyAssets] = useState<SavedCustomAsset[]>([]);
  const [collections, setCollections] = useState<UserAssetCollection[]>([
    {
      id: "col-1",
      name: "Brand Essentials",
      assetIds: ["txt-heading-preset", "btn-primary", "crd-portfolio"],
      createdAt: "2026-12-15T00:00:00Z",
    },
  ]);
  const [uploadedAssets, setUploadedAssets] = useState<DesignAssetDefinition[]>([]);
  const [activeCollectionId, setActiveCollectionId] = useState<string>("col-1");
  const [newCollectionName, setNewCollectionName] = useState("");

  // Studio UI controls
  const [device, setDevice] = useState<DeviceMode>("desktop");
  const [advancedMode, setAdvancedMode] = useState(false);
  const [previewModalAsset, setPreviewModalAsset] = useState<DesignAssetDefinition | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadUrl, setUploadUrl] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [showStarterMenu, setShowStarterMenu] = useState(false);

  // AI Design Assistant
  const [showAi, setShowAi] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiPreviewPlan, setAiPreviewPlan] = useState<{
    summary: string;
    apply: () => void;
  } | null>(null);

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(24);
  }, [search, category, scope]);

  // Keyboard shortcuts: Ctrl+Z (Undo) and Ctrl+Shift+Z / Ctrl+Y (Redo)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) {
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Auto-backup to localStorage so edits are never lost
  useEffect(() => {
    if (canvas.length === 0 && favorites.length === 0 && myAssets.length === 0) return;
    try {
      localStorage.setItem(
        "onr_design_studio_v1",
        JSON.stringify({ canvas, favorites, recentIds, myAssets, collections, uploadedAssets })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [canvas, favorites, recentIds, myAssets, collections, uploadedAssets]);

  // Load persisted studio state from global_settings + localStorage fallback
  useEffect(() => {
    fetch("/api/cms/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.settings) {
          const s = data.settings as GlobalSettings;
          setSettings(s);
          const studio = ((s.seo_defaults || {}) as Record<string, unknown>).design_studio as
            | {
                canvas?: CanvasElement[];
                favorites?: string[];
                recentIds?: string[];
                myAssets?: SavedCustomAsset[];
                collections?: UserAssetCollection[];
                uploadedAssets?: DesignAssetDefinition[];
              }
            | undefined;
          if (studio) {
            if (Array.isArray(studio.canvas)) setCanvas(studio.canvas);
            if (Array.isArray(studio.favorites)) setFavorites(studio.favorites);
            if (Array.isArray(studio.recentIds)) setRecentIds(studio.recentIds);
            if (Array.isArray(studio.myAssets)) setMyAssets(studio.myAssets);
            if (Array.isArray(studio.collections) && studio.collections.length > 0) {
              setCollections(studio.collections);
            }
            if (Array.isArray(studio.uploadedAssets)) setUploadedAssets(studio.uploadedAssets);
            return;
          }
        }
        // Fallback to default starter elements if brand new
        const starter = DESIGN_ASSETS_CATALOG.filter((a) =>
          ["sec-hero", "crd-portfolio", "btn-primary"].includes(a.id)
        ).map((a, idx) => ({
          instanceId: `inst-init-${idx}`,
          assetId: a.id,
          name: a.name,
          category: a.category,
          assetType: a.assetType,
          props: { ...a.defaultProps },
        }));
        setCanvas(starter);
      })
      .catch(() => {});
  }, []);

  function commitCanvas(next: CanvasElement[]) {
    setHistory((h) => [...h.slice(-24), canvas]);
    setRedoStack([]);
    setCanvas(next);
  }

  function handleUndo() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setRedoStack((r) => [...r, canvas]);
    setHistory((h) => h.slice(0, -1));
    setCanvas(prev);
    setNotice("Undid last canvas change.");
  }

  function handleRedo() {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setHistory((h) => [...h, canvas]);
    setRedoStack((r) => r.slice(0, -1));
    setCanvas(next);
    setNotice("Redid canvas change.");
  }

  function insertAsset(asset: DesignAssetDefinition, customProps?: AssetProps) {
    const newEl: CanvasElement = {
      instanceId: `inst-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      assetId: asset.id,
      name: asset.name,
      category: asset.category,
      assetType: asset.assetType,
      props: { ...(customProps || asset.defaultProps) },
    };
    commitCanvas([...canvas, newEl]);
    setSelectedInstanceId(newEl.instanceId);
    setRecentIds((r) => [asset.id, ...r.filter((x) => x !== asset.id)].slice(0, 15));
    setNotice(`Added "${asset.name}" to your canvas.`);
  }

  function updateSelectedElement(patch: Partial<CanvasElement> | { propsPatch: Partial<AssetProps> }) {
    if (!selectedInstanceId) return;
    const next = canvas.map((el) => {
      if (el.instanceId !== selectedInstanceId) return el;
      if ("propsPatch" in patch) {
        if (device === "tablet") {
          return { ...el, tabletProps: { ...(el.tabletProps || {}), ...patch.propsPatch } };
        }
        if (device === "mobile") {
          return { ...el, mobileProps: { ...(el.mobileProps || {}), ...patch.propsPatch } };
        }
        return { ...el, props: { ...el.props, ...patch.propsPatch } };
      }
      return { ...el, ...patch };
    });
    commitCanvas(next);
  }

  function moveElement(instanceId: string, dir: -1 | 1) {
    const idx = canvas.findIndex((c) => c.instanceId === instanceId);
    if (idx < 0) return;
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= canvas.length) return;
    const next = [...canvas];
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    commitCanvas(next);
  }

  function duplicateElement(el: CanvasElement) {
    const copy: CanvasElement = {
      ...el,
      instanceId: `inst-${Date.now()}-copy`,
      name: `${el.name} (Copy)`,
      props: { ...el.props },
    };
    const idx = canvas.findIndex((c) => c.instanceId === el.instanceId);
    const next = [...canvas];
    next.splice(idx + 1, 0, copy);
    commitCanvas(next);
    setSelectedInstanceId(copy.instanceId);
  }

  function deleteElement(instanceId: string) {
    commitCanvas(canvas.filter((c) => c.instanceId !== instanceId));
    if (selectedInstanceId === instanceId) setSelectedInstanceId(null);
  }

  function saveSelectedToMyAssets() {
    if (!selectedEl) return;
    const saved: SavedCustomAsset = {
      id: `my-${Date.now()}`,
      name: `${selectedEl.name} (Custom)`,
      baseAssetId: selectedEl.assetId,
      category: selectedEl.category,
      assetType: selectedEl.assetType,
      props: { ...selectedEl.props },
      createdAt: new Date().toISOString(),
    };
    setMyAssets([saved, ...myAssets]);
    setNotice(`Saved "${saved.name}" to My Assets for reuse.`);
  }

  async function persistStudio() {
    setSaving(true);
    setNotice("");
    const payload: GlobalSettings = {
      ...settings,
      seo_defaults: {
        ...(settings.seo_defaults || {}),
        design_studio: {
          canvas,
          favorites,
          recentIds,
          myAssets,
          collections,
          uploadedAssets,
        },
      } as unknown as GlobalSettings["seo_defaults"],
    };
    const res = await fetch("/api/cms/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (res.ok) {
      const d = await res.json();
      setSettings(d.settings || payload);
      setNotice("Saved Design Studio, collections & canvas to database.");
    } else {
      setNotice("Saved locally in browser session.");
    }
  }

  function runAiAssistantPlan() {
    const q = aiPrompt.trim().toLowerCase();
    if (!q) return;

    if (q.includes("bigger") || q.includes("larger")) {
      setAiPreviewPlan({
        summary: selectedEl
          ? `Increase text size & padding on "${selectedEl.name}".`
          : "Increase heading size across hero elements.",
        apply: () => {
          const targetId = selectedEl?.instanceId || canvas[0]?.instanceId;
          if (!targetId) return;
          commitCanvas(
            canvas.map((el) =>
              el.instanceId === targetId
                ? { ...el, props: { ...el.props, fontSize: (el.props.fontSize || 24) + 10, padding: (el.props.padding || 16) + 8 } }
                : el
            )
          );
        },
      });
      return;
    }

    if (q.includes("blue") && q.includes("white")) {
      setAiPreviewPlan({
        summary: "Apply a crisp Blue & White palette (#1E3A8A / #FFFFFF) across your canvas.",
        apply: () => {
          commitCanvas(
            canvas.map((el) => ({
              ...el,
              props: {
                ...el.props,
                bgColor: el.category === "buttons" ? "#1E3A8A" : "#FFFFFF",
                textColor: el.category === "buttons" ? "#FFFFFF" : "#0F172A",
              },
            }))
          );
        },
      });
      return;
    }

    if (q.includes("product") || q.includes("ecommerce")) {
      const prod = DESIGN_ASSETS_CATALOG.find((a) => a.id === "eco-showcase");
      if (prod) {
        setAiPreviewPlan({
          summary: "Add an editable Ecommerce Product Showcase block below your current layout.",
          apply: () => insertAsset(prod),
        });
        return;
      }
    }

    // Default: make look more premium / modern
    setAiPreviewPlan({
      summary: "Upgrade typography to Playfair Display, soften corners (14px), and apply soft luxury shadows.",
      apply: () => {
        commitCanvas(
          canvas.map((el) => ({
            ...el,
            props: {
              ...el.props,
              fontFamily: el.category === "text" || el.category === "sections" ? "Playfair Display" : el.props.fontFamily,
              borderRadius: 14,
              shadow: "soft",
            },
          }))
        );
      },
    });
  }

  const allAvailableAssets = useMemo(
    () => [...uploadedAssets, ...DESIGN_ASSETS_CATALOG],
    [uploadedAssets]
  );

  const filteredAssets = useMemo(() => {
    let list = allAvailableAssets;
    if (scope === "favorites") list = list.filter((a) => favorites.includes(a.id));
    if (scope === "recent") {
      list = recentIds
        .map((id) => list.find((a) => a.id === id))
        .filter((x): x is DesignAssetDefinition => Boolean(x));
    }
    if (scope === "uploaded") list = uploadedAssets;
    if (scope === "collections") {
      const col = collections.find((c) => c.id === activeCollectionId);
      list = col ? list.filter((a) => col.assetIds.includes(a.id)) : [];
    }
    if (category !== "all") list = list.filter((a) => a.category === category);

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortBy === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "recommended") {
      return [...list].sort((a, b) => Number(Boolean(b.recommended)) - Number(Boolean(a.recommended)));
    }
    return [...list].sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
  }, [allAvailableAssets, scope, category, search, sortBy, favorites, recentIds, uploadedAssets, collections, activeCollectionId]);

  const selectedEl = canvas.find((c) => c.instanceId === selectedInstanceId) || null;
  const selectedDef = selectedEl
    ? allAvailableAssets.find((a) => a.id === selectedEl.assetId)
    : null;
  const activeProps: AssetProps = selectedEl
    ? {
        ...selectedEl.props,
        ...(device === "tablet" ? selectedEl.tabletProps : {}),
        ...(device === "mobile" ? selectedEl.mobileProps : {}),
      }
    : {};

  return (
    <div className="space-y-4">
      {/* Global Studio Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-lg font-semibold text-slate-900">
                Design Asset Library &amp; Visual Studio
              </h1>
              <span className="rounded-full bg-[#EEF4EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#3F5736]">
                {DESIGN_ASSETS_CATALOG.length} Assets
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Drag &amp; drop any element onto the canvas, edit visually, and save reusable collections.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Starter Suggestions */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowStarterMenu((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--onr-deep-blue)]" /> Start With...
            </button>
            {showStarterMenu && (
              <div className="absolute right-0 z-30 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                <div className="px-2 py-1 text-[10px] font-semibold uppercase text-slate-400">
                  What would you like to create?
                </div>
                {SITE_STARTERS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      const next = st.assetIds
                        .map((id) => DESIGN_ASSETS_CATALOG.find((a) => a.id === id))
                        .filter((x): x is DesignAssetDefinition => Boolean(x))
                        .map((a, idx) => ({
                          instanceId: `inst-${Date.now()}-${idx}`,
                          assetId: a.id,
                          name: a.name,
                          category: a.category,
                          assetType: a.assetType,
                          props: { ...a.defaultProps },
                        }));
                      commitCanvas(next);
                      setShowStarterMenu(false);
                      setNotice(`Loaded "${st.label}" layout onto canvas.`);
                    }}
                    className="block w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Undo / Redo */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0}
              title="Undo"
              className="rounded-md p-1.5 text-slate-600 hover:bg-white disabled:opacity-35"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              title="Redo"
              className="rounded-md p-1.5 text-slate-600 hover:bg-white disabled:opacity-35"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Device Mode */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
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
                title={label}
                onClick={() => setDevice(mode)}
                className={`rounded-md p-1.5 ${
                  device === mode ? "bg-white text-[var(--onr-deep-blue)] shadow-xs" : "text-slate-500"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          {/* Simple vs Advanced */}
          <button
            type="button"
            onClick={() => setAdvancedMode((a) => !a)}
            className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium ${
              advancedMode
                ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            <Sliders className="h-3.5 w-3.5" />
            {advancedMode ? "Advanced Mode" : "Simple Mode"}
          </button>

          {/* AI Design Assistant */}
          <button
            type="button"
            onClick={() => setShowAi((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
          >
            <Wand2 className="h-3.5 w-3.5" /> AI Assistant
          </button>

          <button
            type="button"
            onClick={persistStudio}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1c4362]"
          >
            <Save className="h-3.5 w-3.5" /> {saving ? "Saving..." : "Save Studio"}
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2 text-xs font-medium text-[#2f4527]">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice("")} className="text-slate-500 hover:text-slate-800">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Optional AI Design Assistant Bar */}
      {showAi && (
        <div className="space-y-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Wand2 className="h-4 w-4 text-indigo-600" />
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder='Try: "Make my website look more premium", "Use a blue and white color combination", "Make heading bigger", "Add product showcase"...'
              className="flex-1 rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500"
            />
            <button
              type="button"
              onClick={runAiAssistantPlan}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Preview AI Change
            </button>
          </div>
          {aiPreviewPlan && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs">
              <span>
                <strong>AI Preview:</strong> {aiPreviewPlan.summary}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAiPreviewPlan(null)}
                  className="rounded border border-slate-200 px-2.5 py-1 text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    aiPreviewPlan.apply();
                    setAiPreviewPlan(null);
                    setNotice("Applied AI design update. You can click Undo anytime.");
                  }}
                  className="inline-flex items-center gap-1 rounded bg-indigo-600 px-3 py-1 font-semibold text-white"
                >
                  <Check className="h-3 w-3" /> Confirm &amp; Apply
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3-PANE STUDIO: LEFT LIBRARY | CENTER LIVE CANVAS | RIGHT CONTEXTUAL STUDIO */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* LEFT PANE: 155+ DESIGN ASSET LIBRARY */}
        <div className="flex h-[760px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-span-4">
          {/* Library Scope Pills */}
          <div className="border-b border-slate-100 p-3 space-y-2.5">
            <div className="flex flex-wrap gap-1 text-[11px]">
              {(
                [
                  ["all", `All (${allAvailableAssets.length})`],
                  ["recent", "Recent"],
                  ["favorites", `Favorites (${favorites.length})`],
                  ["my_assets", `My Assets (${myAssets.length})`],
                  ["collections", "Collections"],
                  ["uploaded", "Uploaded"],
                ] as Array<[LibraryScope, string]>
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setScope(key)}
                  className={`rounded-full px-2.5 py-1 font-medium ${
                    scope === key
                      ? "bg-[var(--onr-deep-blue)] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Search + Grid/List + Upload */}
            <div className="flex items-center gap-1.5">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search 155+ assets..."
                  className="w-full rounded-lg border border-slate-200 py-1.5 pl-8 pr-2 text-xs outline-none focus:border-[var(--onr-deep-blue)]"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px]"
              >
                <option value="popular">Popular</option>
                <option value="recommended">Recommended</option>
                <option value="az">A–Z</option>
              </select>
              <button
                type="button"
                onClick={() => setViewLayout((v) => (v === "grid" ? "list" : "grid"))}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                title="Switch Grid/List"
              >
                {viewLayout === "grid" ? <List className="h-3.5 w-3.5" /> : <Grid className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="rounded-lg border border-slate-200 p-1.5 text-[var(--onr-deep-blue)] hover:bg-slate-50"
                title="Upload Custom Image / SVG"
              >
                <Upload className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Category Navigation */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-medium ${
                  category === "all" ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                All
              </button>
              {ASSET_CATEGORY_META.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-medium ${
                    category === cat.id
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>

            {/* Collections Bar */}
            {scope === "collections" && (
              <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-50 p-2">
                {collections.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => setActiveCollectionId(col.id)}
                    className={`rounded-md px-2 py-1 text-[11px] font-medium ${
                      activeCollectionId === col.id
                        ? "bg-[var(--onr-deep-blue)] text-white"
                        : "bg-white text-slate-700"
                    }`}
                  >
                    {col.name} ({col.assetIds.length})
                  </button>
                ))}
                <div className="flex flex-1 items-center gap-1">
                  <input
                    type="text"
                    value={newCollectionName}
                    onChange={(e) => setNewCollectionName(e.target.value)}
                    placeholder="New collection..."
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newCollectionName.trim()) return;
                      const col: UserAssetCollection = {
                        id: `col-${Date.now()}`,
                        name: newCollectionName.trim(),
                        assetIds: [],
                        createdAt: new Date().toISOString(),
                      };
                      setCollections([...collections, col]);
                      setActiveCollectionId(col.id);
                      setNewCollectionName("");
                    }}
                    className="rounded bg-slate-900 p-1 text-white"
                  >
                    <FolderPlus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Asset Grid / My Assets */}
          <div className="flex-1 overflow-y-auto p-3">
            {scope === "my_assets" ? (
              <div className="space-y-2">
                {myAssets.length === 0 ? (
                  <p className="py-10 text-center text-xs text-slate-400">
                    Select any element on your canvas and click &quot;Save to My Assets&quot; to reuse it here.
                  </p>
                ) : (
                  myAssets.map((ma) => {
                    const base = allAvailableAssets.find((a) => a.id === ma.baseAssetId);
                    if (!base) return null;
                    return (
                      <div key={ma.id} className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                        <div>
                          <div className="text-xs font-semibold text-slate-800">{ma.name}</div>
                          <div className="text-[10px] text-slate-400">{ma.category}</div>
                        </div>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => insertAsset(base, ma.props)}
                            className="rounded-lg bg-[var(--onr-deep-blue)] px-2.5 py-1 text-[11px] font-semibold text-white"
                          >
                            Insert
                          </button>
                          <button
                            type="button"
                            onClick={() => setMyAssets(myAssets.filter((x) => x.id !== ma.id))}
                            className="rounded-lg border border-slate-200 p-1 text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <>
              <div className={viewLayout === "grid" ? "grid grid-cols-2 gap-2.5" : "space-y-2"}>
                {filteredAssets.slice(0, visibleCount).map((asset) => {
                  const isFav = favorites.includes(asset.id);
                  return (
                    <div
                      key={asset.id}
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData("text/asset-id", asset.id)}
                      className="group relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-2.5 transition hover:border-[var(--onr-deep-blue)] hover:shadow-sm"
                    >
                      <div className="mb-2 overflow-hidden rounded-lg bg-slate-50/70 p-2">
                        <AssetRenderer asset={asset} compact />
                      </div>
                      <div className="flex items-center justify-between gap-1">
                        <button
                          type="button"
                          onClick={() => setPreviewModalAsset(asset)}
                          className="truncate text-left text-[11px] font-semibold text-slate-800 hover:text-[var(--onr-deep-blue)]"
                        >
                          {asset.name}
                        </button>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setFavorites((f) =>
                                f.includes(asset.id) ? f.filter((x) => x !== asset.id) : [...f, asset.id]
                              )
                            }
                            className="p-0.5 text-slate-400 hover:text-rose-500"
                            title="Favorite"
                          >
                            <Heart className={`h-3 w-3 ${isFav ? "fill-rose-500 text-rose-500" : ""}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => insertAsset(asset)}
                            className="rounded bg-[var(--onr-deep-blue)] px-1.5 py-0.5 text-[10px] font-semibold text-white"
                            title="Add to Canvas"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {filteredAssets.length > visibleCount && (
                <div className="mt-3 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 24)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Load More ({filteredAssets.length - visibleCount} remaining)
                  </button>
                </div>
              )}
              </>
            )}
          </div>
        </div>

        {/* CENTER PANE: DRAG-AND-DROP LIVE DESIGN CANVAS */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const assetId = e.dataTransfer.getData("text/asset-id");
            const found = allAvailableAssets.find((a) => a.id === assetId);
            if (found) insertAsset(found);
          }}
          className="flex h-[760px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] xl:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-2 text-xs text-slate-500">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <Layers className="h-3.5 w-3.5 text-[var(--onr-deep-blue)]" />
              Live Canvas ({canvas.length} elements) · Drag assets here
            </span>
            {clipboard && (
              <button
                type="button"
                onClick={() => {
                  const pasted: CanvasElement = {
                    ...clipboard,
                    instanceId: `inst-${Date.now()}-paste`,
                    props: { ...clipboard.props },
                  };
                  commitCanvas([...canvas, pasted]);
                  setSelectedInstanceId(pasted.instanceId);
                }}
                className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-200"
              >
                Paste Element
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <div
              className={`mx-auto min-h-[620px] space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all ${
                device === "mobile"
                  ? "w-[360px] max-w-full"
                  : device === "tablet"
                  ? "w-[640px] max-w-full"
                  : "w-full"
              }`}
            >
              {canvas.length === 0 ? (
                <div className="flex h-80 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 text-center text-xs text-slate-400">
                  <Sparkles className="mb-2 h-6 w-6 text-slate-300" />
                  Drag any asset from the left library here, or click <strong>+ Add</strong>.
                </div>
              ) : (
                canvas.map((el, idx) => {
                  const isSelected = el.instanceId === selectedInstanceId;
                  const visibleForDevice =
                    device === "mobile"
                      ? el.props.showMobile !== false
                      : device === "tablet"
                      ? el.props.showTablet !== false
                      : el.props.showDesktop !== false;

                  return (
                    <div
                      key={el.instanceId}
                      onClick={() => setSelectedInstanceId(el.instanceId)}
                      className={`group relative rounded-xl border-2 p-2 transition ${
                        isSelected
                          ? "border-[var(--onr-deep-blue)] bg-blue-50/15"
                          : "border-transparent hover:border-slate-300"
                      } ${el.hidden || !visibleForDevice ? "opacity-40" : ""}`}
                    >
                      {/* Floating Contextual Element Bar */}
                      {isSelected && (
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] text-white">
                          <span className="font-semibold">{el.name}</span>
                          <div className="flex items-center gap-1">
                            <button type="button" onClick={() => moveElement(el.instanceId, -1)} disabled={idx === 0} title="Move Up" className="rounded p-1 hover:bg-white/15 disabled:opacity-30">
                              <ArrowUp className="h-3 w-3" />
                            </button>
                            <button type="button" onClick={() => moveElement(el.instanceId, 1)} disabled={idx === canvas.length - 1} title="Move Down" className="rounded p-1 hover:bg-white/15 disabled:opacity-30">
                              <ArrowDown className="h-3 w-3" />
                            </button>
                            <button type="button" onClick={() => duplicateElement(el)} title="Duplicate" className="rounded p-1 hover:bg-white/15">
                              <Copy className="h-3 w-3" />
                            </button>
                            <button type="button" onClick={() => setClipboard(el)} title="Copy" className="rounded px-1.5 py-0.5 text-[10px] hover:bg-white/15">
                              Copy
                            </button>
                            <button type="button" onClick={() => updateSelectedElement({ locked: !el.locked })} title={el.locked ? "Unlock" : "Lock"} className="rounded p-1 hover:bg-white/15">
                              {el.locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                            </button>
                            <button type="button" onClick={() => updateSelectedElement({ hidden: !el.hidden })} title="Hide/Show" className="rounded p-1 hover:bg-white/15">
                              {el.hidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                            </button>
                            <button type="button" onClick={() => deleteElement(el.instanceId)} title="Delete" className="rounded p-1 text-rose-300 hover:bg-rose-500/20">
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      )}

                      <AssetRenderer
                        asset={{
                          ...el,
                          props: {
                            ...el.props,
                            ...(device === "tablet" ? el.tabletProps : {}),
                            ...(device === "mobile" ? el.mobileProps : {}),
                          },
                        }}
                        editable={!el.locked}
                        onUpdateProps={(propsPatch) => updateSelectedElement({ propsPatch })}
                      />
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* RIGHT PANE: CONTEXTUAL CUSTOMIZATION STUDIO */}
        <div className="flex h-[760px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-span-3">
          <div className="border-b border-slate-100 px-4 py-3">
            <div className="text-xs font-semibold text-slate-900">
              {selectedEl ? `Customize: ${selectedEl.name}` : "Element Settings"}
            </div>
            <div className="text-[11px] text-slate-400">
              {selectedEl
                ? `Editing for ${device} screen · ${advancedMode ? "Advanced" : "Simple"} controls`
                : "Click any element on the canvas to customize it."}
            </div>
          </div>

          {!selectedEl ? (
            <div className="flex flex-1 items-center justify-center p-6 text-center text-xs text-slate-400">
              Select an element on the canvas to edit its text, colors, corners, spacing, or variations.
            </div>
          ) : (
            <div className="flex-1 space-y-5 overflow-y-auto p-4 text-xs">
              {/* Save to My Assets */}
              <button
                type="button"
                onClick={saveSelectedToMyAssets}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2 font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--onr-deep-blue)]" /> Save to My Assets
              </button>

              {/* Style Variations */}
              {selectedDef && selectedDef.variations.length > 0 && (
                <div>
                  <label className="mb-1.5 block font-semibold text-slate-700">Style Preset</label>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDef.variations.map((v: AssetVariation) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => updateSelectedElement({ propsPatch: { variation: v } })}
                        className={`rounded-md px-2.5 py-1 capitalize ${
                          activeProps.variation === v
                            ? "bg-[var(--onr-deep-blue)] font-semibold text-white"
                            : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Contextual Text / Button / Ecommerce Controls */}
              {selectedDef?.editableGroups.includes("text") && (
                <div className="space-y-2.5 border-t border-slate-100 pt-3">
                  <div className="font-semibold text-slate-700">Text &amp; Content</div>
                  {activeProps.text !== undefined && (
                    <input
                      type="text"
                      value={activeProps.text}
                      onChange={(e) => updateSelectedElement({ propsPatch: { text: e.target.value } })}
                      placeholder="Heading / Label"
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5"
                    />
                  )}
                  {activeProps.subtitle !== undefined && (
                    <input
                      type="text"
                      value={activeProps.subtitle}
                      onChange={(e) => updateSelectedElement({ propsPatch: { subtitle: e.target.value } })}
                      placeholder="Subtitle / Description"
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5"
                    />
                  )}
                  {activeProps.buttonText !== undefined && (
                    <input
                      type="text"
                      value={activeProps.buttonText}
                      onChange={(e) => updateSelectedElement({ propsPatch: { buttonText: e.target.value } })}
                      placeholder="Button Text"
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5"
                    />
                  )}
                </div>
              )}

              {/* Ecommerce Fields */}
              {selectedDef?.editableGroups.includes("ecommerce") && (
                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <div className="font-semibold text-slate-700">Product Pricing &amp; Badge</div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={activeProps.price || ""}
                      onChange={(e) => updateSelectedElement({ propsPatch: { price: e.target.value } })}
                      placeholder="Price (₹...)"
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      value={activeProps.discount || ""}
                      onChange={(e) => updateSelectedElement({ propsPatch: { discount: e.target.value } })}
                      placeholder="Badge (20% OFF)"
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5"
                    />
                  </div>
                </div>
              )}

              {/* Image Replacement */}
              {selectedDef?.editableGroups.includes("image") && (
                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                    <ImageIcon className="h-3.5 w-3.5" /> Replace Image
                  </div>
                  <MediaDropzone
                    label=""
                    value={activeProps.imageUrl || ""}
                    onChange={(url) => updateSelectedElement({ propsPatch: { imageUrl: url } })}
                  />
                </div>
              )}

              {/* Colors */}
              {selectedDef?.editableGroups.includes("colors") && (
                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <div className="font-semibold text-slate-700">Colors</div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center justify-between rounded-lg border border-slate-200 px-2.5 py-1.5">
                      <span>Background</span>
                      <input
                        type="color"
                        value={activeProps.bgColor?.startsWith("#") ? activeProps.bgColor : "#FFFFFF"}
                        onChange={(e) => updateSelectedElement({ propsPatch: { bgColor: e.target.value } })}
                        className="h-5 w-6 cursor-pointer"
                      />
                    </label>
                    <label className="flex items-center justify-between rounded-lg border border-slate-200 px-2.5 py-1.5">
                      <span>Text</span>
                      <input
                        type="color"
                        value={activeProps.textColor?.startsWith("#") ? activeProps.textColor : "#0F172A"}
                        onChange={(e) => updateSelectedElement({ propsPatch: { textColor: e.target.value } })}
                        className="h-5 w-6 cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Simple Typography & Corners */}
              <div className="space-y-2.5 border-t border-slate-100 pt-3">
                <div className="font-semibold text-slate-700">Size, Corners &amp; Shadow</div>
                {selectedDef?.editableGroups.includes("typography") && (
                  <div>
                    <div className="mb-1 flex justify-between text-[11px] text-slate-500">
                      <span>Make it bigger / smaller</span>
                      <span>{activeProps.fontSize || 16}px</span>
                    </div>
                    <input
                      type="range"
                      min={11}
                      max={64}
                      value={activeProps.fontSize || 16}
                      onChange={(e) => updateSelectedElement({ propsPatch: { fontSize: Number(e.target.value) } })}
                      className="w-full"
                    />
                  </div>
                )}
                <div>
                  <div className="mb-1 flex justify-between text-[11px] text-slate-500">
                    <span>Make corners round</span>
                    <span>{activeProps.borderRadius ?? 8}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={activeProps.borderRadius ?? 8}
                    onChange={(e) => updateSelectedElement({ propsPatch: { borderRadius: Number(e.target.value) } })}
                    className="w-full"
                  />
                </div>
                <div className="flex gap-1">
                  {(["none", "soft", "medium", "strong"] as const).map((sh) => (
                    <button
                      key={sh}
                      type="button"
                      onClick={() => updateSelectedElement({ propsPatch: { shadow: sh } })}
                      className={`flex-1 rounded-md py-1 capitalize ${
                        (activeProps.shadow || "none") === sh
                          ? "bg-slate-900 font-semibold text-white"
                          : "border border-slate-200 text-slate-600"
                      }`}
                    >
                      {sh}
                    </button>
                  ))}
                </div>
              </div>

              {/* Link Destination */}
              {selectedDef?.editableGroups.includes("link") && (
                <div className="space-y-1.5 border-t border-slate-100 pt-3">
                  <label className="block font-semibold text-slate-700">Link Destination</label>
                  <input
                    type="text"
                    value={activeProps.linkUrl || ""}
                    onChange={(e) => updateSelectedElement({ propsPatch: { linkUrl: e.target.value } })}
                    placeholder="/contact or https://..."
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5"
                  />
                </div>
              )}

              {/* Simple Screen Visibility */}
              <div className="space-y-1.5 border-t border-slate-100 pt-3">
                <div className="font-semibold text-slate-700">Show on Screens</div>
                <div className="flex gap-2">
                  <label className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={activeProps.showDesktop !== false}
                      onChange={(e) => updateSelectedElement({ propsPatch: { showDesktop: e.target.checked } })}
                    />
                    Desktop
                  </label>
                  <label className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={activeProps.showTablet !== false}
                      onChange={(e) => updateSelectedElement({ propsPatch: { showTablet: e.target.checked } })}
                    />
                    Tablet
                  </label>
                  <label className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={activeProps.showMobile !== false}
                      onChange={(e) => updateSelectedElement({ propsPatch: { showMobile: e.target.checked } })}
                    />
                    Mobile
                  </label>
                </div>
              </div>

              {/* Advanced Mode Controls */}
              {advancedMode && (
                <div className="space-y-3 border-t border-slate-200 pt-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Advanced Design Controls
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block text-[11px] text-slate-500">Opacity (%)</label>
                      <input
                        type="number"
                        min={10}
                        max={100}
                        value={activeProps.opacity ?? 100}
                        onChange={(e) => updateSelectedElement({ propsPatch: { opacity: Number(e.target.value) } })}
                        className="w-full rounded border border-slate-200 px-2 py-1"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] text-slate-500">Rotation (deg)</label>
                      <input
                        type="number"
                        min={-180}
                        max={180}
                        value={activeProps.rotation ?? 0}
                        onChange={(e) => updateSelectedElement({ propsPatch: { rotation: Number(e.target.value) } })}
                        className="w-full rounded border border-slate-200 px-2 py-1"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] text-slate-500">Padding (px)</label>
                      <input
                        type="number"
                        min={0}
                        max={80}
                        value={activeProps.padding ?? 16}
                        onChange={(e) => updateSelectedElement({ propsPatch: { padding: Number(e.target.value) } })}
                        className="w-full rounded border border-slate-200 px-2 py-1"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] text-slate-500">Animation</label>
                      <select
                        value={activeProps.animation || "none"}
                        onChange={(e) =>
                          updateSelectedElement({
                            propsPatch: { animation: e.target.value as AssetProps["animation"] },
                          })
                        }
                        className="w-full rounded border border-slate-200 px-2 py-1"
                      >
                        <option value="none">None</option>
                        <option value="fade">Fade</option>
                        <option value="slide">Slide</option>
                        <option value="zoom">Zoom</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Asset Preview Modal */}
      {previewModalAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-heading text-lg font-semibold text-slate-900">
                  {previewModalAsset.name}
                </h3>
                <p className="text-xs text-slate-500">{previewModalAsset.description}</p>
              </div>
              <button type="button" onClick={() => setPreviewModalAsset(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <AssetRenderer asset={previewModalAsset} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setCollections(
                    collections.map((c) =>
                      c.id === activeCollectionId && !c.assetIds.includes(previewModalAsset.id)
                        ? { ...c, assetIds: [...c.assetIds, previewModalAsset.id] }
                        : c
                    )
                  );
                  setNotice(`Added "${previewModalAsset.name}" to collection.`);
                }}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                + Save to Collection
              </button>
              <button
                type="button"
                onClick={() => {
                  insertAsset(previewModalAsset);
                  setPreviewModalAsset(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-3.5 w-3.5" /> Insert into Canvas
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Custom Image / SVG Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-semibold text-slate-900">
                Upload Custom Image or SVG
              </h3>
              <button type="button" onClick={() => setShowUploadModal(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              value={uploadName}
              onChange={(e) => setUploadName(e.target.value)}
              placeholder="Asset Name (e.g., Brand Hero Photo)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <MediaDropzone label="Upload File or Paste URL" value={uploadUrl} onChange={setUploadUrl} />
            <button
              type="button"
              onClick={() => {
                if (!uploadUrl) return;
                const customDef: DesignAssetDefinition = {
                  id: `upl-${Date.now()}`,
                  name: uploadName.trim() || "Uploaded Asset",
                  category: "images",
                  subcategory: "Uploaded",
                  assetType: "image_placeholder",
                  description: "User uploaded custom asset.",
                  tags: ["uploaded", "custom"],
                  variations: ["minimal", "rounded"],
                  editableGroups: ["image", "appearance", "dimensions", "advanced"],
                  defaultProps: { imageUrl: uploadUrl, borderRadius: 12, text: uploadName || "Uploaded" },
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                };
                setUploadedAssets([customDef, ...uploadedAssets]);
                setUploadName("");
                setUploadUrl("");
                setShowUploadModal(false);
                setScope("uploaded");
                setNotice(`Added "${customDef.name}" to Uploaded Assets.`);
              }}
              className="w-full rounded-lg bg-[var(--onr-deep-blue)] py-2 text-xs font-semibold text-white"
            >
              Add to Uploaded Assets
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
