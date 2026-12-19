"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { MorningAudioButton } from "./NandanaAmbientAudio";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { nandanaTrack } from "@/lib/nandana/telemetry";

const NAV_LINKS = [
  { href: "#city-loop", label: "City vs. Earth" },
  { href: "#sun-weekend", label: "48 Hours" },
  { href: "#six-ways", label: "6 Experiences" },
  { href: "#earth", label: "80:20 Earth" },
  { href: "#value", label: "The Deal" },
  { href: "#connected", label: "Location" },
];

const DRAWER_LINKS = [
  { href: "#city-loop", label: "01 · City Weekend Loop vs. Nandana" },
  { href: "#sun-weekend", label: "02 · Drag the Sun (48 Hours)" },
  { href: "#six-ways", label: "03 · Six Ways Life Feels Different" },
  { href: "#mirror", label: "04 · Weekend Mirror & Breath" },
  { href: "#planted", label: "05 · Planted at Estate Scale" },
  { href: "#earth", label: "06 · 80:20 Living Earth" },
  { href: "#value", label: "07 · ₹5 Cr City Villa vs. Nandana" },
  { href: "#connected", label: "08 · Connected Countryside Map" },
  { href: "#preview-booking", label: "09 · 90-Min Garden Kitchen Preview" },
];

export function NandanaHeader({ logoUrl }: { logoUrl?: string }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const resolvedLogo = logoUrl || "/media/nandana/nandana-logo.png";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#12432E]/15 bg-[#FAF8F4]/95 backdrop-blur-md">
        <ScrollProgressBar />
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <a href="#top" className="inline-flex items-center" aria-label="NANDANA Home">
              {resolvedLogo ? (
                <Image
                  src={resolvedLogo}
                  alt="NANDANA by One Nine Rezo"
                  width={156}
                  height={44}
                  unoptimized
                  data-cms-field="brand.logo"
                  className="h-10 w-auto object-contain sm:h-11"
                />
              ) : (
                <span className="text-[15px] font-bold tracking-[0.24em] text-[#0B2C1D] whitespace-nowrap">
                  NANDANA
                </span>
              )}
            </a>
            <Link
              href="/"
              className="hidden border-l border-[#12432E]/15 pl-3 text-xs font-medium text-[#4A5F54] hover:text-[#0B71A2] md:inline"
            >
              One Nine Rezo
            </Link>
          </div>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#283B32] transition-colors hover:text-[#12432E] whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <MorningAudioButton />
            <a
              href="#preview-booking"
              onClick={() =>
                nandanaTrack("InteractiveIntent", { action: "cta_click", source: "header_reserve" })
              }
              className="hidden min-h-[40px] items-center justify-center rounded-lg bg-[#0B71A2] px-4 py-2 text-xs font-bold tracking-[0.03em] text-white transition-colors hover:bg-[#07547A] sm:inline-flex whitespace-nowrap"
            >
              Reserve Slot
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#12432E]/25 bg-white text-[#101C16] lg:hidden"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-x-0 top-16 z-30 flex flex-col gap-1 border-b border-[#12432E]/25 bg-[#FAF8F4]/98 px-5 py-4 shadow-lg backdrop-blur-md lg:hidden"
          aria-label="Mobile navigation"
        >
          {DRAWER_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              className="border-b border-[#12432E]/10 py-2.5 text-sm font-semibold text-[#101C16] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
