"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

interface Stage {
  step: string;
  title: string;
  description: string;
}

const STAGE_FOCUS = [
  "Land fundamentals, corridor connectivity, neighbourhood context, and initial development thesis.",
  "Technical feasibility, title diligence, statutory requirements, and architectural viability.",
  "Master planning, spatial proportions, sustainability integration, and execution roadmap.",
  "Disciplined delivery milestones, transparent updates, and lasting customer confidence.",
];

export function InteractiveApproachTimeline({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);

  if (!stages || stages.length === 0) return null;

  const progressPct = ((active + 1) / stages.length) * 100;

  return (
    <div className="mt-10 space-y-6">
      {/* Progress Line */}
      <div className="relative h-1 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--onr-primary-blue)] to-[var(--onr-deep-blue)] transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* 4 Interactive Stage Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {stages.map((st, idx) => {
          const isCurrent = idx === active;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActive(idx)}
              className={`group rounded-sm border p-6 text-left transition-all duration-300 ${
                isCurrent
                  ? "border-[var(--onr-deep-blue)] bg-white shadow-md -translate-y-0.5"
                  : "border-slate-200 bg-white/80 hover:border-[var(--onr-primary-blue)] hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-heading text-xs font-semibold tracking-widest ${
                    isCurrent ? "text-[var(--onr-deep-blue)]" : "text-[var(--onr-primary-blue)]"
                  }`}
                >
                  STAGE {st.step}
                </span>
                <ArrowRight
                  className={`h-3.5 w-3.5 transition-transform ${
                    isCurrent
                      ? "translate-x-0.5 text-[var(--onr-deep-blue)]"
                      : "text-slate-300 group-hover:text-[var(--onr-primary-blue)]"
                  }`}
                />
              </div>
              <h3 className="font-heading mt-3 text-xl font-semibold text-[var(--onr-dark-text)]">
                {st.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                {st.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[var(--onr-hairline)] bg-white px-6 py-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
            Stage {stages[active]?.step} Focus — {stages[active]?.title}
          </span>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            {STAGE_FOCUS[active % STAGE_FOCUS.length]}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {stages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Select stage ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === active ? "w-6 bg-[var(--onr-deep-blue)]" : "w-2 bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
