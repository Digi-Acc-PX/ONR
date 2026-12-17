"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MessageCircle, Play, X } from "lucide-react";
import { getEmbedVideoUrl } from "@/lib/media/video-utils";

interface ExplainerFilmModalProps {
  buttonLabel?: string;
  buttonClassName?: string;
  videoUrl?: string;
  posterImage?: string;
  title?: string;
}

export function ExplainerFilmModal({
  buttonLabel = "Watch Film",
  buttonClassName = "inline-flex items-center gap-2 rounded-lg border border-[var(--onr-deep-blue)] bg-white px-5 py-3 text-sm font-medium text-[var(--onr-deep-blue)] transition-colors hover:bg-[var(--onr-light-blue)]",
  videoUrl = process.env.NEXT_PUBLIC_NANDANA_FILM_URL || "",
  posterImage = "/media/nandana/hero-entrance.jpg",
  title = "Nandana — 60-Acre Extended Weekend Villas Film",
}: ExplainerFilmModalProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const embedUrl = getEmbedVideoUrl(videoUrl);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={buttonClassName}>
        <Play className="h-4 w-4 fill-current" />
        <span>{buttonLabel}</span>
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-[#0D1318]/90 p-4"
          >
            <button
              type="button"
              aria-label="Close video modal"
              onClick={() => setOpen(false)}
              className="absolute inset-0 cursor-default"
            />
            <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#141C24] text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <p className="text-sm font-medium text-white">{title}</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close video"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-video w-full bg-black">
                {embedUrl ? (
                  <iframe
                    src={`${embedUrl}${embedUrl.includes("?") ? "&" : "?"}autoplay=1&rel=0`}
                    title={title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={posterImage}
                      alt={title}
                      className="absolute inset-0 h-full w-full object-cover opacity-35"
                    />
                    <div className="relative z-10 max-w-md space-y-4">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                      <h3 className="font-heading text-xl font-semibold text-white">
                        Nandana Site Walkthrough Film
                      </h3>
                      <p className="text-sm text-white/80">
                        Our latest drone &amp; Garden Kitchen walkthrough video is being finalized.
                        Request the private preview clip directly on WhatsApp.
                      </p>
                      <a
                        href="https://wa.me/919581919198?text=Hi%20One%20Nine%20Rezo%20team%2C%20please%20share%20the%20Nandana%20walkthrough%20film%20and%20brochure."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#1B7A58] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Request Walkthrough on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
