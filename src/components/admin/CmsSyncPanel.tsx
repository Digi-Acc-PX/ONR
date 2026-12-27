"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, RefreshCw, RotateCcw } from "lucide-react";

interface SyncStatus {
  mode: "supabase" | "demo";
  codeVersion: string;
  storedVersion: string;
  inSync: boolean;
  lastSyncedAt: string | null;
}

export function CmsSyncPanel() {
  const [status, setStatus] = useState<SyncStatus | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function loadStatus() {
    try {
      const res = await fetch("/api/cms/sync");
      if (res.ok) {
        const data = (await res.json()) as SyncStatus;
        setStatus(data);
      }
    } catch {
      // Ignore transient network errors
    }
  }

  useEffect(() => {
    void loadStatus();
  }, []);

  async function runSync(forceAll: boolean) {
    if (
      forceAll &&
      !window.confirm(
        "Reset all projects, pages and homepage sections to the built-in defaults?\n\nThis replaces the text and photos you set in the CMS. It cannot be undone."
      )
    ) {
      return;
    }
    setSyncing(true);
    setFeedback("");
    try {
      const res = await fetch("/api/cms/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ forceAll }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Sync failed.");
        return;
      }
      setFeedback(
        forceAll
          ? `Full reset complete: synced ${data.syncedProjects} projects, ${data.syncedPages} pages, and ${data.syncedHomepageSections} homepage sections.`
          : `Added any new content from the code (${data.codeVersion}). Your edits were kept.`
      );
      await loadStatus();
    } catch {
      setFeedback("Network error while syncing CMS.");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
              Code ↔ CMS Sync Engine
            </span>
            {status && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  status.inSync
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                <CheckCircle2 className="h-3 w-3" />
                {status.inSync ? "Synced with Code" : "Code Update Ready"}
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-slate-600">
            {status ? (
              <>
                Backend: <strong className="uppercase">{status.mode}</strong> · Code Schema:{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px]">
                  {status.codeVersion}
                </code>
                {status.lastSyncedAt && (
                  <> · Last synced {new Date(status.lastSyncedAt).toLocaleString("en-IN")}</>
                )}
              </>
            ) : (
              "Checking sync state between codebase and CMS database..."
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={syncing}
            onClick={() => runSync(false)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#095d85] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Syncing..." : "Sync Code → CMS"}
          </button>

          <button
            type="button"
            disabled={syncing}
            onClick={() => runSync(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All to Code Defaults
          </button>
        </div>
      </div>

      {feedback && (
        <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
          {feedback}
        </p>
      )}
    </div>
  );
}
