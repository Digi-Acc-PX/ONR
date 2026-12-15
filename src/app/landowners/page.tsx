import React from "react";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = {
  title: "Landowners & Development Partnerships | One Nine Rezo",
  description:
    "Partner with One Nine Rezo Private Limited for structured Joint Development (JD), Joint Venture (JV), or development management across Hyderabad growth corridors.",
};

const CRITERIA = [
  "Contiguous land parcels in Shadnagar, Kollur, Tellapur, Kokapet, Isnapur, or Outer Ring Road growth corridors",
  "Clear, marketable title history with verifiable survey records and road access",
  "Minimum parcel size suited for gated residential, villa, or weekend-estate masterplanning",
];

const STEPS = [
  { step: "01", title: "Initial Parcel Review", desc: "Share location, extent, and basic survey context." },
  { step: "02", title: "Legal & Technical Diligence", desc: "Independent title, zoning, and access verification." },
  { step: "03", title: "Commercial Structuring", desc: "Transparent JD / JV terms aligned on long-term value." },
  { step: "04", title: "Execution & Delivery", desc: "End-to-end approvals, masterplanning, and sales." },
];

export default function LandownersPage() {
  return (
    <CorporatePageShell slug="landowners" heroBgClass="bg-[var(--onr-light-blue)]/60">
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                What We Look For
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]">
                Land Partnership Criteria
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[var(--onr-secondary-text)]">
                {CRITERIA.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--onr-nature-green)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                4-Step JD / JV Process
              </p>
              <div className="mt-4 space-y-3">
                {STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-4"
                  >
                    <span className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                      {s.step} · {s.title}
                    </span>
                    <p className="mt-1 text-xs text-[var(--onr-secondary-text)]">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--onr-hairline)] bg-white p-5 text-xs text-[var(--onr-secondary-text)]">
              <p className="font-semibold text-[var(--onr-dark-text)]">Kondapur Headquarters</p>
              <p className="mt-1.5 flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--onr-deep-blue)]" />
                Unit 109, Block-B, First Floor, Asian Sun City, Kondapur, Hyderabad 500084
              </p>
              <p className="mt-1.5 flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--onr-deep-blue)]" />
                +91 95819 19198 · info@oneninerezo.com
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-slate-200 bg-white p-8 sm:p-10">
              <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                Discuss a Development Partnership
              </h2>
              <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
                Share basic details about your land parcel or partnership proposal. You may
                optionally attach a supporting document.
              </p>
              <EnquiryForm
                category="landowner"
                sourcePage="/landowners"
                showDocumentUpload
                submitLabel="Submit Partnership Enquiry"
                disclaimerText="Submitting an enquiry does not constitute a binding agreement, offer, or development commitment."
              />
            </div>
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
