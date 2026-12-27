"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import { wrap } from "./ui";
import { useNandanaContent } from "./content";
import { getYouTubeId } from "@/lib/media/video-utils";
import { nandanaTrack } from "@/lib/nandana/telemetry";

/**
 * Videos added in the CMS (Projects, "Project Footage & YouTube Videos").
 * Nothing shows until there is at least one YouTube link.
 */
export function EstateFilms({ videos = [] }: { videos?: Array<{ title?: string; url?: string }> }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const { estate } = useNandanaContent();
  const films = videos.flatMap((video, i) => {
    const id = getYouTubeId(video.url);
    return id ? [{ id, key: `${id}-${i}`, title: video.title?.trim() || "NANDANA on film" }] : [];
  });
  if (!films.length) return null;

  return (
    <div className="bg-[#0C1C13] pb-12 text-white">
      <div className={wrap}>
        <h3 className="text-xl font-semibold sm:text-2xl">{estate.videosTitle}</h3>
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {films.map((film) => (
            <li key={film.key}>
              <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
                {playing === film.key ? (
                  <iframe
                    className="h-full w-full border-0"
                    src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&playsinline=1`}
                    title={film.title}
                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    aria-label={`Play ${film.title}`}
                    onClick={() => {
                      setPlaying(film.key);
                      nandanaTrack("InteractiveIntent", { action: "estate_film", video: film.id });
                    }}
                    className="group absolute inset-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${film.id}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#14231B] transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </button>
                )}
              </div>
              <p className="mt-2 text-sm font-medium text-white/85">{film.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
