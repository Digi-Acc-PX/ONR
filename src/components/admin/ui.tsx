import React from "react";

/** Shared styles so every CMS screen looks and behaves the same way. */
export const card = "rounded-xl border border-slate-200 bg-white";
export const btnPrimary =
  "inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-sm font-medium text-white transition hover:brightness-90 disabled:opacity-60";
export const btnSecondary =
  "inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[var(--onr-dark-text)] transition-colors hover:bg-slate-50 disabled:opacity-60";
export const field =
  "min-h-10 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[var(--onr-dark-text)]";

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)] sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-[var(--onr-secondary-text)]">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
