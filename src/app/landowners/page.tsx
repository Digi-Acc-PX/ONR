import React from "react";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { getLandownersContent } from "@/lib/site-content/store";

export async function generateMetadata() {
  const { search } = await getLandownersContent();
  return { title: search.pageTitle, description: search.summary };
}

export default async function LandownersPage() {
  const { criteria, process, office, form } = await getLandownersContent();

  return (
    <CorporatePageShell slug="landowners" heroBgClass="bg-[var(--onr-light-blue)]/60">
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1560px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                {criteria.eyebrow}
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]">
                {criteria.heading}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[var(--onr-secondary-text)]">
                {criteria.points.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--onr-nature-green)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                {process.heading}
              </p>
              <div className="mt-4 space-y-3">
                {process.steps.map((s, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-4"
                  >
                    <span className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                      {String(i + 1).padStart(2, "0")} · {s.title}
                    </span>
                    <p className="mt-1 text-xs text-[var(--onr-secondary-text)]">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--onr-hairline)] bg-white p-5 text-xs text-[var(--onr-secondary-text)]">
              <p className="font-semibold text-[var(--onr-dark-text)]">{office.heading}</p>
              <p className="mt-1.5 flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--onr-deep-blue)]" />
                {office.address}
              </p>
              <p className="mt-1.5 flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--onr-deep-blue)]" />
                {office.phone}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-slate-200 bg-white p-8 sm:p-10">
              <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                {form.heading}
              </h2>
              <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
                {form.text}
              </p>
              <EnquiryForm
                category="landowner"
                sourcePage="/landowners"
                showDocumentUpload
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
