import React from "react";
import { ShieldCheck, Compass, Building2 } from "lucide-react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = {
  title: "Investors & Capital Partners | One Nine Rezo",
  description:
    "Structured real estate capital partnerships across Hyderabad growth corridors including Kollur, West Hyderabad 30–40 acre estates, and Shadnagar.",
};

const FOCUS_AREAS = [
  {
    icon: Compass,
    title: "Kollur & West Hyderabad Corridors",
    desc: "Active evaluation of 30–40 acre gated community land banks and residential development opportunities along the ORR West growth spine.",
  },
  {
    icon: Building2,
    title: "Nandhana & South ORR Expansion",
    desc: "Flagship weekend-living and plotted estate execution backed by clean title and transparent project-level governance.",
  },
  {
    icon: ShieldCheck,
    title: "Governance & Role Clarity",
    desc: "Documented legal structures, clear capital deployment milestones, and zero speculative or guaranteed-return claims.",
  },
];

export default function InvestorsPage() {
  return (
    <CorporatePageShell slug="investors">
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
              Capital Participation
            </p>
            <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
              Disciplined Corridors &amp; Governance
            </h2>
            {FOCUS_AREAS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[var(--onr-deep-blue)]" />
                    <h3 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--onr-secondary-text)]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8 sm:p-10">
              <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                Discuss Investment Opportunities
              </h2>
              <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
                Connect with our leadership team for structured, transparent discussions regarding
                upcoming development opportunities.
              </p>
              <EnquiryForm
                category="investor"
                sourcePage="/investors"
                submitLabel="Submit Investor Enquiry"
                disclaimerText="All discussions are exploratory and subject to formal documentation. One Nine Rezo does not claim guaranteed returns or assured appreciation."
              />
            </div>
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
