"use client";

import React, { useEffect, useState } from "react";
import { RefreshCw, RotateCcw } from "lucide-react";
import { btnSecondary } from "@/components/admin/ui";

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
        setFeedback(data.error || "That did not work. Please try again.");
        return;
      }
      setFeedback(
        forceAll
          ? `Restored ${data.syncedProjects} projects, ${data.syncedPages} pages and ${data.syncedHomepageSections} home page sections.`
          : "Added any missing content. Your edits were kept."
      );
      await loadStatus();
    } catch {
      setFeedback("Network error. Please try again.");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div>
      <p className="max-w-2xl text-sm text-[var(--onr-secondary-text)]">
        &ldquo;Add new content&rdquo; only fills in what is missing and keeps your edits. &ldquo;Restore
        originals&rdquo; replaces the text and photos you set on projects, pages and the home page.
      </p>
      {status?.lastSyncedAt && (
        <p className="mt-1 text-xs text-slate-500">
          Last updated {new Date(status.lastSyncedAt).toLocaleString("en-IN")}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" disabled={syncing} onClick={() => runSync(false)} className={btnSecondary}>
          <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
          {syncing ? "Working..." : "Add new content"}
        </button>
        <button
          type="button"
          disabled={syncing}
          onClick={() => runSync(true)}
          className={`${btnSecondary} !border-red-200 !text-red-700 hover:!bg-red-50`}
        >
          <RotateCcw className="h-4 w-4" />
          Restore originals
        </button>
      </div>

      {feedback && (
        <p role="status" className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          {feedback}
        </p>
      )}
    </div>
  );
}
