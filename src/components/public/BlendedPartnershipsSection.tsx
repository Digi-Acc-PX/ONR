"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2, Landmark } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";

interface BlendedPartnershipsSectionProps {
  investorTitle?: string;
  investorSubtitle?: string;
  investorPoints?: Array<{ title: string; description: string }>;
  investorDisclaimer?: string;
  landownerTitle?: string;
  landownerSubtitle?: string;
  landownerDisclaimer?: string;
  isBrutalist?: boolean;
}

export function BlendedPartnershipsSection({
  investorTitle = "Building Partnerships Around Opportunity.",
  investorSubtitle = "We welcome conversations with investors and strategic capital partners interested in exploring carefully evaluated real estate development opportunities across Hyderabad and its growth corridors.",
  investorPoints = [
    {
      title: "Opportunity Assessment",
      description: "Structured evaluation of land fundamentals, corridor growth, and project viability.",
    },
    {
      title: "Transparent Discussions",
      description: "Open sharing of project structure, roles, and execution frameworks.",
    },
    {
      title: "Long-Term Partnerships",
      description: "Aligned capital relationships built on clarity rather than short-term speculation.",
    },
  ],
  investorDisclaimer = "All discussions are exploratory and subject to formal documentation. One Nine Rezo does not make claims of guaranteed returns or assured appreciation.",
  landownerTitle = "Have Land With Development Potential?",
  landownerSubtitle = "We are open to engaging with landowners and strategic partners to explore residential development opportunities through structured and transparent discussions.",
  landownerDisclaimer = "Submitting an enquiry does not constitute a binding agreement, offer, or development commitment.",
  isBrutalist = false,
}: BlendedPartnershipsSectionProps) {
  const [activeTab, setActiveTab] = useState<"investor" | "landowner">("investor");

  return (
    <section
      id="partnerships"
      className={`${
        isBrutalist
          ? "border-b-2 border-[var(--onr-dark-text)]"
          : "border-y border-[var(--onr-hairline)]"
      } bg-[var(--onr-soft-bg)] py-16 sm:py-20`}
    >
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left: Blended Header + Interactive Switcher */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-deep-blue)]">
            Capital &amp; Land Partnerships
          </p>

          {/* Interactive Tab Switcher */}
          <div className="mt-4 inline-flex w-full flex-wrap gap-2 rounded-lg border border-[var(--onr-hairline)] bg-[var(--onr-white)] p-1.5 sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab("investor")}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition sm:flex-initial ${
                activeTab === "investor"
                  ? "bg-[var(--onr-deep-blue)] text-white shadow-xs"
                  : "text-[var(--onr-secondary-text)] hover:text-[var(--onr-dark-text)]"
              }`}
            >
              <Landmark className="h-3.5 w-3.5" /> Investors &amp; Capital
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("landowner")}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition sm:flex-initial ${
                activeTab === "landowner"
                  ? "bg-[var(--onr-deep-blue)] text-white shadow-xs"
                  : "text-[var(--onr-secondary-text)] hover:text-[var(--onr-dark-text)]"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" /> Landowners &amp; JD
            </button>
          </div>

          {activeTab === "investor" ? (
            <div className="mt-6">
              <h2 className="font-heading text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                {investorTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)] sm:text-base">
                {investorSubtitle}
              </p>
              <div className="mt-6 space-y-3.5">
                {investorPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--onr-dark-text)]">
                        {pt.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--onr-secondary-text)] sm:text-sm">
                        {pt.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <h2 className="font-heading text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                {landownerTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)] sm:text-base">
                {landownerSubtitle}
              </p>
              <div className="onr-card mt-6 bg-[var(--onr-white)] p-5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                We evaluate urban residential plots, joint-development parcels, and weekend-home or
                farmland opportunities across Hyderabad and surrounding growth corridors.
              </div>
            </div>
          )}

          <p className="mt-6 text-xs text-[var(--onr-secondary-text)]">
            Direct desk:{" "}
            <a
              href="mailto:info@oneninerezo.com"
              className="font-semibold text-[var(--onr-deep-blue)] hover:underline"
            >
              info@oneninerezo.com
            </a>
          </p>
        </div>

        {/* Right: Contextual Enquiry Card */}
        <div className="lg:col-span-7">
          <div className="onr-card bg-[var(--onr-white)] p-6 sm:p-8">
            <h3 className="font-heading mb-4 text-xl font-semibold text-[var(--onr-dark-text)]">
              {activeTab === "investor"
                ? "Discuss Investment Opportunities"
                : "Discuss a Development Partnership"}
            </h3>
            {activeTab === "investor" ? (
              <EnquiryForm
                key="blended-investor"
                category="investor"
                sourcePage="/"
                submitLabel="Discuss Investment Opportunities"
                disclaimerText={investorDisclaimer}
              />
            ) : (
              <EnquiryForm
                key="blended-landowner"
                category="landowner"
                sourcePage="/"
                showDocumentUpload
                submitLabel="Discuss a Development Partnership"
                disclaimerText={landownerDisclaimer}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
