import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = {
  title: "Back to Roots — Extended Weekend Living",
  description:
    "Explore Nandhana, One Nine Rezo's flagship 60-acre gated weekend cottage estate at Eadulapally, 7 km from Shadnagar.",
};

export default function WeekendHomesPage() {
  return (
    <CorporatePageShell slug="weekend-homes" heroBgClass="bg-[var(--onr-light-green)]">
      <section className="border-t border-slate-100 bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#D6D0C4] bg-[#F7F5EF] p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#1B3B2B] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                Flagship Community · Open for Previews
              </span>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-[#1B3B2B] sm:text-3xl">
                Back to Roots — Nandhana Extended Weekend Living
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4E5A54]">
                A 60-acre compound-walled weekend cottage community at Eadulapally, 7 km from
                Shadnagar (30–40 minutes signal-free from Wipro Circle). Designed around an 80/20
                living soil-to-cottage ratio with a live Garden Kitchen and private plunge pool
                options.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/nandana"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B3B2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#254F3A]"
                >
                  Explore Nandhana
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="tel:+919581919198"
                  className="inline-flex items-center rounded-lg border border-[#1B3B2B] px-5 py-3 text-sm font-semibold text-[#1B3B2B] hover:bg-white"
                >
                  Call +91 95819 19198
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/nandana/footage/private-plunge-pool.jpg"
                alt="Nandhana 80/20 Weekend Cottage Community"
                className="aspect-[4/3] w-full rounded-xl object-cover shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="register-interest" className="border-t border-slate-100 bg-[var(--onr-soft-bg)] py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-slate-200 bg-white p-8 sm:p-10">
            <span className="inline-block rounded-sm bg-[var(--onr-light-green)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--onr-nature-green)]">
              Private Garden Kitchen Preview
            </span>
            <h2 className="font-heading mt-3 text-2xl font-semibold text-[var(--onr-dark-text)] sm:text-3xl">
              Request Weekend Estate Details
            </h2>
            <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
              Share your details to schedule a private family visit to Nandhana or connect with our
              team at nandana@oneninerezo.com.
            </p>
            <EnquiryForm
              category="weekend_homes"
              projectName="Nandhana"
              sourcePage="/weekend-homes"
              accentColor="#1B3B2B"
              submitLabel="Request Preview Details"
              disclaimerText="Promoter: One Nine Rezo Private Limited · Eadulapally, 7 km from Shadnagar · All pricing and configurations subject to final agreement and statutory approvals."
            />
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
