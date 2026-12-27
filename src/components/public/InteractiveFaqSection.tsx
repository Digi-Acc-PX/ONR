import React from "react";
import { Plus } from "lucide-react";
import { h2, lead, sectionPad, wrap } from "./home-ui";
import { HOME_OWN, type HomeOwn } from "@/lib/site-content/areas/home";

export function InteractiveFaqSection({ content = HOME_OWN.faq }: { content?: HomeOwn["faq"] }) {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:col-span-4">
          <h2 className={h2}>{content.title}</h2>
          <p className={`mt-3 ${lead}`}>{content.intro}</p>
        </div>

        <div className="border-b border-[var(--onr-hairline)] lg:col-span-8">
          {content.questions.map((item, idx) => (
            <details key={idx} open={idx === 0} className="group border-t border-[var(--onr-hairline)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">{item.question}</span>
                <Plus className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)] transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
