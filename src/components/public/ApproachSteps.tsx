import React from "react";

interface Stage {
  step: string;
  title: string;
  description: string;
}

/** The development stages in order, all visible at once. */
export function ApproachSteps({ stages, notes }: { stages: Stage[]; notes: string[] }) {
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
          {notes[idx] && (
            <p className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{notes[idx]}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
