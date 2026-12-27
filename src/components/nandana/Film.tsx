"use client";

import React, { useEffect, useRef } from "react";
import { CLIPS } from "./Photo";

export type ClipName = "clouds" | "arrive" | "morning" | "garden" | "pool" | "swing";

/** Where the subject sits, so a narrow screen crops around it. */
const FOCUS: Record<ClipName, string> = {
  clouds: "50% 50%",
  arrive: "62% 50%",
  morning: "50% 50%",
  garden: "52% 50%",
  pool: "32% 50%",
  swing: "28% 50%",
};

/** A short silent film. It starts from the top each time it comes on screen. */
export function Film({
  name,
  active,
  paused = false,
  className = "",
}: {
  name: ClipName;
  active: boolean;
  paused?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (video && !active) video.pause();
    if (video && active) video.currentTime = 0;
  }, [active]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !active) return;
    video.muted = true;
    if (paused) video.pause();
    else if (!video.ended) void video.play().catch(() => {}); // Low-power mode keeps the still.
  }, [active, paused]);

  return (
    <video
      ref={ref}
      src={`${CLIPS}/${name}.mp4`}
      poster={`${CLIPS}/${name}-poster.jpg`}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      style={{ objectPosition: FOCUS[name] }}
    />
  );
}

/** True when the visitor has asked for less motion or less data. */
export function prefersStill() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(connection?.saveData) || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
