"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import type { GlobalSettings } from "@/types/cms";

interface NavbarProps {
  settings: GlobalSettings;
}

export function Navbar({ settings }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerStyle =
    ((settings.header_ctas as Record<string, unknown>)?.style as string) || "classic";
  const typo = (settings.typography || {}) as Record<string, string>;
  const isDarkTheme = typo.is_dark === "true";

  const isDarkContrast = headerStyle === "dark-contrast";
  const isFloating = headerStyle === "minimal-floating";
  const isTopbarSplit = headerStyle === "topbar-split";
  const isCentered = headerStyle === "centered";

  const headerSurface = isDarkContrast
    ? "bg-[#0F172A]/95 border-white/15 text-white"
    : headerStyle === "elevated"
    ? "bg-[var(--onr-light-blue)]/95 border-[var(--onr-primary-blue)]/35 text-[var(--onr-dark-text)]"
    : "bg-[var(--onr-white)]/92 border-[var(--onr-hairline)]/80 text-[var(--onr-dark-text)]";

  const navLinkClass = isDarkContrast
    ? "whitespace-nowrap text-sm font-medium text-white/85 transition-colors hover:text-white"
    : "whitespace-nowrap text-sm font-medium text-[var(--onr-dark-text)] transition-colors hover:text-[var(--onr-deep-blue)]";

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
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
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
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8 ${
          isCentered ? "lg:flex-col lg:gap-3 lg:py-4" : ""
        } ${
          isFloating
            ? `border shadow-lg backdrop-blur-xl ${headerSurface}`
            : ""
        }`}
        style={isFloating ? { borderRadius: "var(--onr-radius, 0.75rem)" } : undefined}
      >
        <Link href="/" className="flex shrink-0 items-center gap-3 focus:outline-none">
          <BrandLogo
            src={settings.logo_light_url || "/brand/ONR_Logo.png"}
            alt={settings.company_name}
            tone={isDarkContrast || isDarkTheme ? "paper" : "ink"}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {settings.navigation.map((item) => (
            <Link key={item.href + item.label} href={item.href} className={navLinkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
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
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-[var(--onr-dark-text)] hover:text-[var(--onr-deep-blue)]"
              >
                {item.label}
              </Link>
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
