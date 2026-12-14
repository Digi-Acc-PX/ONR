import React from "react";
import type { BrandColors, GlobalSettings } from "@/types/cms";

interface PageThemeScopeProps {
  settings: GlobalSettings;
  pageKey: string;
  children: React.ReactNode;
}

export function PageThemeScope({ settings, pageKey, children }: PageThemeScopeProps) {
  const seoExtra = (settings.seo_defaults || {}) as Record<string, unknown>;
  const pageThemes = (seoExtra.page_themes || {}) as Record<string, Partial<BrandColors>>;
  const override = pageThemes[pageKey];

  if (!override) {
    return <>{children}</>;
  }

  const merged: BrandColors = { ...settings.brand_colors, ...override };
  const cssVars = {
    "--onr-primary-blue": merged.primary_blue,
    "--onr-deep-blue": merged.deep_blue,
    "--onr-light-blue": merged.light_blue,
    "--onr-white": merged.pure_white,
    "--onr-soft-bg": merged.soft_bg,
    "--onr-nature-green": merged.nature_green,
    "--onr-light-green": merged.light_green,
    "--onr-dark-text": merged.dark_text,
    "--onr-secondary-text": merged.secondary_text,
  } as React.CSSProperties;

  return (
    <div style={cssVars} className="bg-[var(--onr-white)] text-[var(--onr-dark-text)]">
      {children}
    </div>
  );
}
