"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { DELIVERED_PROJECTS } from "@/lib/content/archive";

export function MoreDevelopments() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-14 border-t border-[var(--onr-hairline)] pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Portfolio Archive</p>
          <h3 className="font-heading mt-1.5 text-xl font-semibold text-[var(--onr-dark-text)]">
            Delivered Developments Reference
          </h3>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            Completed residential developments listed for reference (sold out / archive).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-sm border border-[var(--onr-hairline)] bg-white px-4 py-2 text-xs font-medium uppercase tracking-wider text-[var(--onr-deep-blue)] hover:bg-[var(--onr-light-blue)]"
        >
          {open ? (
            <>
              Hide Archive <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              View Archive ({DELIVERED_PROJECTS.length}) <ChevronDown className="h-4 w-4" />
            </>
          )}
        </button>
      </div>

      {open && (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DELIVERED_PROJECTS.map((item) => (
            <div
              key={item.slug}
              className="overflow-hidden rounded-sm border border-[var(--onr-hairline)] bg-white"
            >
              {item.image && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--onr-soft-bg)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <div className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
                  {item.name}
                </div>
                <div className="mt-1 text-xs text-[var(--onr-secondary-text)]">
                  {item.area}, Hyderabad • {item.type}
                </div>
                <div className="mt-2 text-xs font-medium text-[var(--onr-deep-blue)]">
                  {item.size}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
