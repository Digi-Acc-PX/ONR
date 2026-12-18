"use client";

import React, { useEffect, useState } from "react";
import type { TelemetryLogEntry } from "@/lib/nandana/telemetry";

export function NandanaTelemetryDrawer() {
  const [open, setOpen] = useState(false);
  const [logs, setLogs] = useState<TelemetryLogEntry[]>([]);

  useEffect(() => {
    const sync = () => {
      setLogs([...(window.NANDANA_TELEMETRY_LOG || [])]);
    };
    sync();
    window.addEventListener("nandana:telemetry", sync);
    return () => window.removeEventListener("nandana:telemetry", sync);
  }, []);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="mt-2.5 bg-transparent p-0 text-xs font-bold text-[#07547A] underline"
      >
        {open ? "Hide Meta Pixel / Google Ads Events" : "Inspect Meta Pixel / Google Ads Events"}
      </button>

      {open && (
        <div className="mt-4 max-h-[180px] overflow-y-auto rounded-lg border border-[#12432E]/25 bg-white p-3.5 font-mono text-xs text-[#101C16]">
          {logs.length === 0 ? (
            <div>No telemetry events recorded yet.</div>
          ) : (
            logs.map((entry, idx) => (
              <div key={idx} className="border-b border-[#12432E]/10 py-1 last:border-b-0">
                <strong>{entry.event}</strong> — {JSON.stringify(entry.params)}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
