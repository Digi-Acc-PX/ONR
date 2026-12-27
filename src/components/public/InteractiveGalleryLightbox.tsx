"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import { getEmbedVideoUrl } from "@/lib/media/video-utils";

interface GalleryImage {
  url: string;
  alt: string;
}

interface GalleryVideo {
  title: string;
  url: string;
}

type MediaCard =
  | { kind: "image"; url: string; title: string }
  | { kind: "video"; url: string; embedUrl: string | null; thumbUrl: string | null; title: string };

function getYoutubeThumb(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    let id: string | null = null;
    if (host.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/shorts/")) {
        id = parsed.pathname.split("/shorts/")[1]?.split("/")[0] || null;
      } else if (parsed.pathname.startsWith("/embed/")) {
        id = parsed.pathname.split("/embed/")[1]?.split("/")[0] || null;
      } else {
        id = parsed.searchParams.get("v");
      }
    } else if (host === "youtu.be") {
      id = parsed.pathname.replace("/", "").split("/")[0] || null;
    }
    return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
  } catch {
    return null;
  }
}

export function InteractiveGalleryLightbox({
  images = [],
  videos = [],
  projectName,
  wideLead = false,
}: {
  images?: GalleryImage[];
  videos?: GalleryVideo[];
  projectName: string;
  /** Show the first picture across the full width, the rest three to a row. */
  wideLead?: boolean;
}) {
  const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const items: MediaCard[] = useMemo(() => {
    const imgs: MediaCard[] = images
      .filter((i) => i.url)
      .map((i, idx) => ({
        kind: "image",
        url: i.url,
        title: i.alt || `${projectName} view ${idx + 1}`,
      }));
    const vids: MediaCard[] = videos
      .filter((v) => v.url)
      .map((v, idx) => ({
        kind: "video",
        url: v.url,
        embedUrl: getEmbedVideoUrl(v.url),
        thumbUrl: getYoutubeThumb(v.url),
        title: v.title || `${projectName} walkthrough ${idx + 1}`,
      }));
    if (filter === "photos") return imgs;
    if (filter === "videos") return vids;
    return [...imgs, ...vids];
  }, [images, videos, filter, projectName]);

  const hasPhotos = images.some((i) => i.url);
  const hasVideos = videos.some((v) => v.url);

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setOpenIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIdx, items.length]);

  if (items.length === 0 && !hasPhotos && !hasVideos) return null;

  const activeItem = openIdx !== null ? items[openIdx] : null;

  // Choose columns by item count so the last row is not left with a lone photo.
  const count = items.length;
  const bento = !wideLead && count === 5;
  const columns = wideLead
    ? "sm:grid-cols-2 lg:grid-cols-3"
    : count === 1
      ? "sm:grid-cols-1"
      : count === 2 || count === 4
      ? "sm:grid-cols-2"
      : bento
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : count % 4 === 0
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      {hasPhotos && hasVideos && (
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { id: "all" as const, label: `All Media (${images.length + videos.length})` },
            { id: "photos" as const, label: `Photos (${images.length})` },
            { id: "videos" as const, label: `Videos & YouTube (${videos.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setOpenIdx(null);
              }}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab.id
                  ? "border-[var(--onr-deep-blue)] bg-[var(--onr-deep-blue)] text-white"
                  : "border-[var(--onr-hairline)] bg-white text-[var(--onr-secondary-text)] hover:border-[var(--onr-deep-blue)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Swipe row on phones, grid from tablet up */}
      <div className={`flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:gap-5 sm:overflow-visible sm:pb-0 ${columns}`}>
        {items.map((item, idx) => (
          <button
            key={`${item.kind}-${item.url}-${idx}`}
            type="button"
            onClick={() => setOpenIdx(idx)}
            className={`group relative w-[82vw] shrink-0 snap-center overflow-hidden rounded-xl border border-[var(--onr-hairline)] bg-slate-950 text-left transition-colors duration-200 hover:border-[var(--onr-deep-blue)] sm:w-auto ${
              bento && idx === 0 ? "sm:col-span-2 lg:row-span-2" : ""
            } ${wideLead && idx === 0 ? "sm:col-span-2 lg:col-span-3" : ""}`}
          >
            <div
              className={`relative w-full overflow-hidden ${
                wideLead && idx === 0
                  ? "aspect-[4/3] sm:aspect-video"
                  : bento && idx === 0 ? "aspect-[4/3] lg:h-full" : count === 1
                  ? "aspect-[4/3] lg:aspect-[21/9]"
                  : count === 2 || count === 4
                  ? "aspect-[4/3] lg:aspect-[16/10]"
                  : "aspect-[4/3]"
              }`}
            >
              {item.kind === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : item.thumbUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.thumbUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  src={item.url}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-95" />

              {item.kind === "video" ? (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[var(--onr-deep-blue)]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </span>
              ) : (
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-[var(--onr-deep-blue)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              )}

              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="line-clamp-1 text-sm font-medium text-white">{item.title}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeItem && openIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#080B10]/95 p-4"
        >
          <button
            type="button"
            aria-label="Close backdrop"
            onClick={() => setOpenIdx(null)}
            className="absolute inset-0 cursor-default"
          />
          <button
            type="button"
            onClick={() => setOpenIdx(null)}
            aria-label="Close gallery"
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenIdx((openIdx - 1 + items.length) % items.length);
              }}
              aria-label="Previous media"
              className="absolute left-3 z-10 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 sm:left-5"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          <div className="relative z-10 w-full max-w-5xl">
            {activeItem.kind === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activeItem.url}
                alt={activeItem.title}
                className="mx-auto max-h-[80vh] w-auto rounded-lg object-contain shadow-2xl"
              />
            ) : activeItem.embedUrl ? (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl">
                <iframe
                  src={`${activeItem.embedUrl}${activeItem.embedUrl.includes("?") ? "&" : "?"}autoplay=1`}
                  title={activeItem.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl">
                <video src={activeItem.url} controls autoPlay className="h-full w-full" />
              </div>
            )}

            <div className="mt-3 text-center text-xs text-white/80">
              {activeItem.title} ({openIdx + 1} / {items.length})
            </div>
          </div>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenIdx((openIdx + 1) % items.length);
              }}
              aria-label="Next media"
              className="absolute right-3 z-10 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 sm:right-5"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
