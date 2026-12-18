"use client";

export interface TelemetryLogEntry {
  event: string;
  params: Record<string, unknown>;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    NANDANA_TELEMETRY_LOG?: TelemetryLogEntry[];
    NandanaTrack?: (eventName: string, params?: Record<string, unknown>) => void;
  }
}

const STANDARD_FB_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "Lead",
  "Schedule",
  "Contact",
]);

export function nandanaTrack(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;

  const payload: Record<string, unknown> = {
    brand: "NANDANA",
    page_path: "/nandana",
    ts: new Date().toISOString(),
    ...(params || {}),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...payload });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  if (typeof window.fbq === "function") {
    window.fbq(
      STANDARD_FB_EVENTS.has(eventName) ? "track" : "trackCustom",
      eventName,
      payload
    );
  }

  window.NANDANA_TELEMETRY_LOG = window.NANDANA_TELEMETRY_LOG || [];
  window.NANDANA_TELEMETRY_LOG.unshift({ event: eventName, params: payload });
  if (window.NANDANA_TELEMETRY_LOG.length > 24) {
    window.NANDANA_TELEMETRY_LOG.pop();
  }

  window.dispatchEvent(new CustomEvent("nandana:telemetry"));
}

export function initGlobalNandanaTracker(): void {
  if (typeof window === "undefined") return;
  window.NandanaTrack = nandanaTrack;
}
