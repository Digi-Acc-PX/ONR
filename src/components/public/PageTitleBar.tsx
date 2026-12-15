import React from "react";
import type { GlobalSettings } from "@/types/cms";

interface PageTitleBarProps {
  settings: GlobalSettings;
  eyebrow?: string;
  headline: string;
  description?: string;
}

export function PageTitleBar({
  settings,
  eyebrow,
  headline,
  description,
}: PageTitleBarProps) {
  const typo = (settings.typography || {}) as Record<string, string>;
  const style = typo.title_bar_style || "editorial-split";

  if (style === "centered-monument") {
    return (
      <section className="border-b border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-20 text-center sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {eyebrow && (
            <p
              data-cms-field="hero.eyebrow"
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--onr-deep-blue)]"
            >
              {eyebrow}
            </p>
          )}
          <h1
            data-cms-field="hero.headline"
            className="font-heading mt-4 text-4xl font-semibold text-[var(--onr-dark-text)] sm:text-5xl"
          >
            {headline}
          </h1>
          <div className="mx-auto mt-6 h-0.5 w-16 bg-[var(--onr-primary-blue)]" />
          {description && (
            <p
              data-cms-field="hero.description"
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)] sm:text-lg"
            >
              {description}
            </p>
          )}
        </div>
      </section>
    );
  }

  if (style === "dark-band") {
    return (
      <section className="border-b border-white/10 bg-[#0B111E] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--onr-primary-blue)]">
              {eyebrow}
            </p>
          )}
          <h1 className="font-heading mt-3 max-w-3xl text-4xl font-semibold text-white sm:text-5xl">
            {headline}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </section>
    );
  }

  if (style === "minimal-hairline") {
    return (
      <section className="border-b border-[var(--onr-hairline)] bg-[var(--onr-white)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--onr-secondary-text)]">
              {eyebrow}
            </p>
          )}
          <h1 className="font-heading mt-2.5 max-w-3xl text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-5xl">
            {headline}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)]">
              {description}
            </p>
          )}
        </div>
      </section>
    );
  }

  if (style === "accent-stripe") {
    return (
      <section className="border-b border-[var(--onr-hairline)] bg-[var(--onr-light-blue)]/45 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-l-4 border-[var(--onr-deep-blue)] pl-6 sm:pl-8">
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--onr-deep-blue)]">
                {eyebrow}
              </p>
            )}
            <h1 className="font-heading mt-3 max-w-3xl text-4xl font-semibold text-[var(--onr-dark-text)] sm:text-5xl">
              {headline}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)] sm:text-lg">
                {description}
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (style === "architectural-grid") {
    return (
      <section className="border-b-2 border-[var(--onr-dark-text)] bg-[var(--onr-white)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 border-2 border-[var(--onr-dark-text)] lg:grid-cols-12 lg:divide-x-2 lg:divide-[var(--onr-dark-text)]">
            <div className="p-6 sm:p-10 lg:col-span-7">
              {eyebrow && (
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--onr-deep-blue)]">
                  {eyebrow}
                </p>
              )}
              <h1 className="font-heading mt-3 text-4xl font-semibold text-[var(--onr-dark-text)] sm:text-5xl">
                {headline}
              </h1>
            </div>
            <div className="flex items-end bg-[var(--onr-soft-bg)] p-6 sm:p-10 lg:col-span-5">
              {description && (
                <p className="text-sm leading-relaxed text-[var(--onr-secondary-text)] sm:text-base">
                  {description}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default: "editorial-split"
  return (
    <section className="border-b border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          {eyebrow && (
            <p
              data-cms-field="hero.eyebrow"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]"
            >
              {eyebrow}
            </p>
          )}
          <h1
            data-cms-field="hero.headline"
            className="font-heading mt-3 text-4xl font-semibold text-[var(--onr-dark-text)] sm:text-5xl"
          >
            {headline}
          </h1>
        </div>
        {description && (
          <div className="lg:col-span-5">
            <p
              data-cms-field="hero.description"
              className="text-base leading-relaxed text-[var(--onr-secondary-text)] sm:text-lg"
            >
              {description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
