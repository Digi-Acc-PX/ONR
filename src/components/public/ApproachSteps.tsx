import React from "react";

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

/** The development stages in order, all visible at once. */
export function ApproachSteps({ stages }: { stages: Stage[] }) {
  if (!stages?.length) return null;

  return (
    <ol className="mt-10 grid gap-y-8 md:grid-cols-2 md:gap-x-8 lg:grid-cols-4">
      {stages.map((st, idx) => (
        <li key={idx} className="border-t-2 border-[var(--onr-deep-blue)] pt-4">
          <span className="font-heading text-sm font-semibold tabular-nums text-[var(--onr-deep-blue)]">
            {st.step}
          </span>
          <h3 className="font-heading mt-1 text-xl font-semibold text-[var(--onr-dark-text)]">{st.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--onr-dark-text)]">{st.description}</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
            {STAGE_FOCUS[idx % STAGE_FOCUS.length]}
          </p>
        </li>
      ))}
    </ol>
  );
}
