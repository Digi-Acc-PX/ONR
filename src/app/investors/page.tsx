import React from "react";
import { ShieldCheck, Compass, Building2 } from "lucide-react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { getInvestorsContent } from "@/lib/site-content/store";

export async function generateMetadata() {
  const { search } = await getInvestorsContent();
  return { title: search.pageTitle, description: search.summary };
}

const ICONS = [Compass, Building2, ShieldCheck];

export default async function InvestorsPage() {
  const { focus, form } = await getInvestorsContent();

  return (
    <CorporatePageShell slug="investors">
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1560px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
              {focus.eyebrow}
            </p>
            <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
              {focus.heading}
            </h2>
            {focus.cards.map((item, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[var(--onr-deep-blue)]" />
                    <h3 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--onr-secondary-text)]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8 sm:p-10">
              <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                {form.heading}
              </h2>
              <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
                {form.text}
              </p>
              <EnquiryForm
                category="investor"
                sourcePage="/investors"
                submitLabel={form.button}
                disclaimerText={form.smallPrint}
              />
            </div>
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
