"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

const HOME_FAQS = [
  {
    q: "What active developments are currently open for enquiries?",
    a: "We feature Nandana (a 60-acre weekend cottage estate near Shadnagar, ORR Exit 15), Bollineni's MyCasa (391 G+2 triplex villas at Isnapur, NH-65, presented by One Nine Rezo), Vajra Residences & Villas, and Vasavi Enclave.",
  },
  {
    q: "How does One Nine Rezo clarify its role on each project?",
    a: "Every project page and portfolio card explicitly states our exact role—whether One Nine Rezo is the Developer & Promoter or presenting an independent partner community—along with statutory details.",
  },
  {
    q: "How can I schedule a site visit or weekend preview at Nandana?",
    a: "Visit the Nandana page and submit the 3-tap Garden Kitchen Preview form, or reach our desk directly at nandana@oneninerezo.com or +91 95819 19198.",
  },
  {
    q: "Can landowners or capital partners collaborate with One Nine Rezo?",
    a: "Yes. Use the Capital & Land Partnerships section above to switch between Investor and Landowner Joint Development enquiries, or write to info@oneninerezo.com.",
  },
  {
    q: "Where can I see your previously delivered and sold projects?",
    a: "Click 'View Sold & Delivered Gallery (10)' inside the Developments section to browse all 10 completed residential communities across Shankarpally, Bachupally, and Mallampet.",
  },
  {
    q: "How do I schedule a weekend site visit to Nandana?",
    a: "Use the quick booking form or WhatsApp button on /nandana (or message +91 95819 19198). A dedicated Nandana specialist will confirm your Saturday or Sunday morning slot within 30 minutes and share live Google Maps directions.",
  },
];

export function InteractiveFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[var(--onr-white)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
            Clarity &amp; Answers
          </p>
          <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-[var(--onr-secondary-text)] sm:text-base">
            Quick answers on active developments, partnerships, and site visits.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[var(--onr-deep-blue)]/40 bg-[var(--onr-soft-bg)] shadow-xs"
                    : "border-[var(--onr-hairline)] bg-[var(--onr-white)] hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-heading text-sm font-semibold text-[var(--onr-dark-text)] sm:text-base">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
                      isOpen
                        ? "bg-[var(--onr-deep-blue)] text-white"
                        : "bg-[var(--onr-soft-bg)] text-[var(--onr-dark-text)]"
                    }`}
                  >
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs leading-relaxed text-[var(--onr-secondary-text)] sm:text-sm">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
