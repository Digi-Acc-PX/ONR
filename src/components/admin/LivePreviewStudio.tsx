"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Eye,
  Maximize2,
  Minimize2,
  Monitor,
  Pencil,
  RefreshCw,
  Save,
  Smartphone,
  Tablet,
} from "lucide-react";

interface LivePreviewStudioProps {
  url: string;
  title: string;
  refreshKey?: number;
  badgeText?: string;
  isPublished?: boolean;
  expanded?: boolean;
  onToggleExpand?: () => void;
  interactiveCanvas?: React.ReactNode;
  designBar?: React.ReactNode;
  onSave?: () => void;
  saving?: boolean;
}

type ViewportMode = "desktop" | "tablet" | "mobile";

export function LivePreviewStudio({
  url,
  title,
  refreshKey = 0,
  badgeText,
  isPublished = true,
  expanded = false,
  onToggleExpand,
  interactiveCanvas,
  designBar,
  onSave,
  saving = false,
}: LivePreviewStudioProps) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [manualReload, setManualReload] = useState(0);
  const [viewMode, setViewMode] = useState<"interactive" | "live">(
    interactiveCanvas ? "interactive" : "live"
  );

  const iframeSrc = `${url}${url.includes("?") ? "&" : "?"}cms_edit=1&cms_preview=${refreshKey}_${manualReload}`;

  const frameWidthClass =
    viewport === "mobile"
      ? "w-[390px] max-w-full"
      : viewport === "tablet"
      ? "w-[768px] max-w-full"
      : "w-full";

  return (
    <div className="flex h-full min-h-[720px] flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100 shadow-sm">
      {/* Studio Browser Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex min-w-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            <span className="truncate font-mono text-[11px] text-slate-700">{url}</span>
            {badgeText && (
              <span className="hidden shrink-0 rounded bg-[#EEF4EA] px-1.5 py-0.5 text-[10px] font-semibold text-[#3F5736] xl:inline">
                {badgeText}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {interactiveCanvas && (
            <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode("interactive")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors ${
                  viewMode === "interactive"
                    ? "bg-[var(--onr-deep-blue)] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Pencil className="h-3 w-3" /> Live Edit
              </button>
              <button
                type="button"
                onClick={() => setViewMode("live")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors ${
                  viewMode === "live"
                    ? "bg-white text-[var(--onr-deep-blue)] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Eye className="h-3 w-3" /> Live Route
              </button>
            </div>
          )}

          {/* Viewport Switcher */}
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
                onClick={() => setViewport(mode)}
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

          {viewMode === "live" && (
            <button
              type="button"
              onClick={() => setManualReload((n) => n + 1)}
              title="Refresh live route"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          )}

          {onToggleExpand && (
            <button
              type="button"
              onClick={onToggleExpand}
              title={expanded ? "Split View" : "Expand Preview"}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              {expanded ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          )}

          {onSave && (
            <button
              type="button"
              onClick={onSave}
              disabled={saving}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Live"}
            </button>
          )}

          {isPublished && (
            <Link
              href={url}
              target="_blank"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Live Design Controls Bar */}
      {viewMode === "interactive" && designBar && (
        <div className="border-b border-slate-200 bg-slate-50/95 px-4 py-2">{designBar}</div>
      )}

      {/* Canvas Area */}
      <div className="flex flex-1 justify-center overflow-auto bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] p-3 sm:p-4">
        <div
          className={`${frameWidthClass} overflow-hidden rounded-lg border border-slate-300/80 bg-white shadow-lg transition-all duration-200`}
        >
          {viewMode === "interactive" && interactiveCanvas ? (
            <div className="min-h-[680px]">{interactiveCanvas}</div>
          ) : (
            <iframe
              key={iframeSrc}
              src={iframeSrc}
              title={`Live preview: ${title}`}
              className="h-[760px] w-full border-0 bg-white"
            />
          )}
        </div>
      </div>
    </div>
  );
}
