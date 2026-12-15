"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import type { GlobalSettings } from "@/types/cms";

interface NavbarProps {
  settings: GlobalSettings;
}

const DEVELOPMENTS_DROPDOWN = [
  { label: "Nandhana", href: "/nandana", badge: "Flagship", subtitle: "Shadnagar · 60 Acres" },
  { label: "Bollineni's MyCasa", href: "/projects/bollinenis-mycasa", subtitle: "Isnapur, NH-65" },
  { label: "Vajra Residences & Villas", href: "/projects/vajra-residences-and-villas", subtitle: "Mallampet ORR Exit" },
  { label: "Vasavi Enclave", href: "/projects/vasavi-enclave", subtitle: "Pragathi Nagar" },
  { label: "All Developments", href: "/projects", subtitle: "View full portfolio" },
];

export function Navbar({ settings }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [devOpen, setDevOpen] = useState(false);
  const headerStyle =
    ((settings.header_ctas as Record<string, unknown>)?.style as string) || "classic";
  const typo = (settings.typography || {}) as Record<string, string>;
  const isDarkTheme = typo.is_dark === "true";

  const isDarkContrast = headerStyle === "dark-contrast";
  const isFloating = headerStyle === "minimal-floating";
  const isTopbarSplit = headerStyle === "topbar-split";
  const isCentered = headerStyle === "centered";
  const isGlassPill = headerStyle === "glass-pill";
  const isEditorialUnderline = headerStyle === "editorial-underline";
  const isSplitUtility = headerStyle === "split-utility";
  const isBrutalistBar = headerStyle === "brutalist-bar";

  const headerSurface = isDarkContrast
    ? "bg-[#0F172A]/95 border-white/15 text-white"
    : isBrutalistBar
    ? "bg-[var(--onr-white)] border-b-2 border-[var(--onr-dark-text)] text-[var(--onr-dark-text)]"
    : headerStyle === "elevated"
    ? "bg-[var(--onr-light-blue)]/95 border-[var(--onr-primary-blue)]/35 text-[var(--onr-dark-text)] shadow-sm"
    : isGlassPill
    ? "bg-[var(--onr-white)]/70 border-[var(--onr-hairline)]/60 text-[var(--onr-dark-text)] backdrop-blur-xl"
    : "bg-[var(--onr-white)]/75 border-black/[0.06] text-[var(--onr-dark-text)] backdrop-blur-2xl saturate-150";

  const navLinkClass = isDarkContrast
    ? "whitespace-nowrap text-sm font-medium text-white/85 transition-colors hover:text-white"
    : isEditorialUnderline
    ? "whitespace-nowrap border-b border-transparent pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--onr-dark-text)] transition-all hover:border-[var(--onr-deep-blue)] hover:text-[var(--onr-deep-blue)]"
    : isBrutalistBar
    ? "whitespace-nowrap text-xs font-bold uppercase tracking-[0.12em] text-[var(--onr-dark-text)] transition-colors hover:text-[var(--onr-deep-blue)]"
    : "whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium text-[var(--onr-dark-text)] transition-colors hover:bg-black/[0.05] hover:text-[var(--onr-deep-blue)]";

  const secondaryCtaClass = isDarkContrast
    ? "whitespace-nowrap border border-white/30 px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white/10 xl:px-4 xl:text-sm"
    : "whitespace-nowrap border border-[var(--onr-deep-blue)]/30 px-3.5 py-2 text-[13px] font-medium text-[var(--onr-deep-blue)] transition-colors hover:bg-[var(--onr-light-blue)] xl:px-4 xl:text-sm";

  const primaryCtaClass = isDarkContrast
    ? "whitespace-nowrap bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0F172A] transition-colors hover:bg-white/90 xl:px-4 xl:text-sm"
    : isDarkTheme
    ? "whitespace-nowrap bg-[var(--onr-deep-blue)] px-3.5 py-2 text-[13px] font-semibold text-[#0B111E] transition-opacity hover:opacity-90 xl:px-4 xl:text-sm"
    : "whitespace-nowrap bg-[var(--onr-deep-blue)] px-3.5 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90 xl:px-4 xl:text-sm";

  return (
    <header
      className={
        isFloating
          ? "sticky top-0 z-50 px-3 pt-3 sm:px-6"
          : `sticky top-0 z-50 border-b backdrop-blur-md ${headerSurface}`
      }
    >
      {isTopbarSplit && (
        <div className="border-b border-[var(--onr-hairline)]/70 bg-[var(--onr-soft-bg)] text-[11px] text-[var(--onr-secondary-text)]">
          <div className="mx-auto flex max-w-[1560px] items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
            <span className="font-medium uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
              {settings.brand_motto}
            </span>
            <span className="hidden sm:inline">
              {settings.contact_details?.phone} &middot; {settings.contact_details?.email}
            </span>
          </div>
        </div>
      )}

      <div
        className={`mx-auto flex max-w-[1560px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8 ${
          isCentered ? "lg:flex-col lg:gap-3 lg:py-4" : ""
        } ${
          isFloating
            ? `border shadow-lg backdrop-blur-xl ${headerSurface}`
            : ""
        }`}
        style={isFloating ? { borderRadius: "var(--onr-radius, 0.75rem)" } : undefined}
      >
        <div className="flex items-center gap-8">
          <Link href="/" className="flex shrink-0 items-center gap-3 focus:outline-none">
            <BrandLogo
              src={settings.logo_light_url || "/brand/ONR_Logo.png"}
              alt={settings.company_name}
              tone={isDarkContrast || isDarkTheme ? "paper" : "ink"}
            />
          </Link>

          {isSplitUtility && (
            <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
              {settings.navigation.map((item) => (
                <Link key={item.href + item.label} href={item.href} className={navLinkClass}>
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        {/* Desktop Nav */}
        {!isSplitUtility && (
          <nav
            className={`hidden items-center lg:flex ${
              isGlassPill
                ? "gap-5 rounded-full border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)]/90 px-6 py-2 shadow-sm"
                : "gap-6"
            }`}
            aria-label="Primary Navigation"
          >
            {settings.navigation.map((item) =>
              item.href === "/projects" ? (
                <div
                  key={item.href + item.label}
                  className="relative"
                  onMouseEnter={() => setDevOpen(true)}
                  onMouseLeave={() => setDevOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 ${navLinkClass}`}
                    aria-expanded={devOpen}
                  >
                    {item.label}
                    <span className="text-[10px] opacity-60">▾</span>
                  </Link>
                  {devOpen && (
                    <div className="absolute left-0 top-full z-50 w-72 pt-2">
                      <div className="rounded-xl border border-[var(--onr-hairline)] bg-[var(--onr-white)] p-2 shadow-xl">
                        {DEVELOPMENTS_DROPDOWN.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setDevOpen(false)}
                            className="flex items-center justify-between rounded-lg px-3 py-2 text-left transition-colors hover:bg-[var(--onr-soft-bg)]"
                          >
                            <div>
                              <p className="text-xs font-semibold text-[var(--onr-dark-text)]">
                                {sub.label}
                              </p>
                              <p className="text-[11px] text-[var(--onr-secondary-text)]">
                                {sub.subtitle}
                              </p>
                            </div>
                            {sub.badge && (
                              <span className="rounded-full bg-[#1B3B2B] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                                {sub.badge}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.href + item.label} href={item.href} className={navLinkClass}>
                  {item.label}
                </Link>
              )
            )}
          </nav>
        )}

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          {isSplitUtility && settings.contact_details?.phone && (
            <span className="mr-2 hidden text-xs font-medium text-[var(--onr-secondary-text)] xl:inline">
              {settings.contact_details.phone}
            </span>
          )}
          {settings.header_ctas?.secondary?.label && (
            <Link
              href={settings.header_ctas.secondary.href || "/projects"}
              className={secondaryCtaClass}
              style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
            >
              {settings.header_ctas.secondary.label}
            </Link>
          )}
          {settings.header_ctas?.primary?.label && (
            <Link
              href={settings.header_ctas.primary.href || "/landowners"}
              className={primaryCtaClass}
              style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
            >
              {settings.header_ctas.primary.label}
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center p-2 lg:hidden ${
            isDarkContrast ? "text-white hover:bg-white/10" : "text-[var(--onr-dark-text)] hover:bg-[var(--onr-soft-bg)]"
          }`}
          style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[var(--onr-hairline)] bg-[var(--onr-white)] px-4 py-5 text-[var(--onr-dark-text)] lg:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {settings.navigation.map((item) => (
              <div key={item.href + item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 text-base font-medium text-[var(--onr-dark-text)] hover:text-[var(--onr-deep-blue)]"
                >
                  {item.label}
                </Link>
                {item.href === "/projects" && (
                  <div className="ml-3 mt-1 space-y-1 border-l border-[var(--onr-hairline)] pl-3">
                    {DEVELOPMENTS_DROPDOWN.slice(0, 4).map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1 text-sm text-[var(--onr-secondary-text)] hover:text-[var(--onr-deep-blue)]"
                      >
                        <span>{sub.label}</span>
                        {sub.badge && (
                          <span className="rounded-full bg-[#1B3B2B] px-2 py-0.5 text-[9px] font-semibold uppercase text-white">
                            {sub.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5 border-t border-[var(--onr-hairline)] pt-4">
            {settings.header_ctas?.secondary?.label && (
              <Link
                href={settings.header_ctas.secondary.href || "/projects"}
                onClick={() => setMobileOpen(false)}
                className="w-full border border-[var(--onr-deep-blue)]/30 px-4 py-2.5 text-center text-sm font-medium text-[var(--onr-deep-blue)]"
                style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
              >
                {settings.header_ctas.secondary.label}
              </Link>
            )}
            {settings.header_ctas?.primary?.label && (
              <Link
                href={settings.header_ctas.primary.href || "/landowners"}
                onClick={() => setMobileOpen(false)}
                className={`w-full px-4 py-2.5 text-center text-sm font-medium ${
                  isDarkTheme ? "bg-[var(--onr-deep-blue)] text-[#0B111E]" : "bg-[var(--onr-deep-blue)] text-white"
                }`}
                style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
              >
                {settings.header_ctas.primary.label}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
