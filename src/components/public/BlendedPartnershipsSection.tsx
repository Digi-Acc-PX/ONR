"use client";

import React, { useState } from "react";
import { EnquiryForm } from "./EnquiryForm";
import { h2, lead, sectionPad, wrap } from "./home-ui";
import { HOME_OWN, type HomeOwn } from "@/lib/site-content/areas/home";

interface BlendedPartnershipsSectionProps {
  investorTitle?: string;
  investorSubtitle?: string;
  investorPoints?: Array<{ title: string; description: string }>;
  investorDisclaimer?: string;
  landownerTitle?: string;
  landownerSubtitle?: string;
  landownerDisclaimer?: string;
  isBrutalist?: boolean;
  wording?: HomeOwn["partnerships"];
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
  wording = HOME_OWN.partnerships,
}: BlendedPartnershipsSectionProps) {
  const [activeTab, setActiveTab] = useState<"investor" | "landowner">("investor");

  const tabs = [
    { id: "investor" as const, label: wording.investorTab },
    { id: "landowner" as const, label: wording.landownerTab },
  ];

  return (
    <section
      id="partnerships"
      className={`scroll-mt-16 ${
        isBrutalist ? "border-b-2 border-[var(--onr-dark-text)]" : ""
      } bg-[var(--onr-soft-bg)] ${sectionPad}`}
    >
      <div className={`${wrap} grid items-start gap-10 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[var(--onr-deep-blue)]">{wording.label}</p>

          <div className="mt-3 flex gap-6 border-b border-[var(--onr-hairline)]">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={activeTab === t.id}
                onClick={() => setActiveTab(t.id)}
                className={`-mb-px whitespace-nowrap border-b-2 py-3 text-sm font-medium transition-colors ${
                  activeTab === t.id
                    ? "border-[var(--onr-deep-blue)] text-[var(--onr-dark-text)]"
                    : "border-transparent text-[var(--onr-secondary-text)] hover:text-[var(--onr-dark-text)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <h2 className={`mt-6 ${h2}`}>{activeTab === "investor" ? investorTitle : landownerTitle}</h2>
          <p className={`mt-4 ${lead}`}>{activeTab === "investor" ? investorSubtitle : landownerSubtitle}</p>

          {activeTab === "investor" ? (
            <dl className="mt-6">
              {investorPoints.map((pt, idx) => (
                <div key={idx} className="border-t border-[var(--onr-hairline)] py-3.5">
                  <dt className="text-sm font-semibold text-[var(--onr-dark-text)]">{pt.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{pt.description}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-6 border-t border-[var(--onr-hairline)] pt-4 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
              {wording.landownerNote}
            </p>
          )}

          <p className="mt-6 text-xs text-[var(--onr-secondary-text)]">
            {wording.deskLabel}{" "}
            <a
              href={`mailto:${wording.deskEmail}`}
              className="font-semibold text-[var(--onr-deep-blue)] hover:underline"
            >
              {wording.deskEmail}
            </a>
          </p>
        </div>

        {/* Right: Contextual Enquiry Card */}
        <div className="lg:col-span-7">
          <div className="onr-card bg-[var(--onr-white)] p-6 sm:p-8">
            <h3 className="font-heading mb-4 text-xl font-semibold text-[var(--onr-dark-text)]">
              {activeTab === "investor" ? wording.investorFormTitle : wording.landownerFormTitle}
            </h3>
            {activeTab === "investor" ? (
              <EnquiryForm
                key="blended-investor"
                category="investor"
                sourcePage="/"
                submitLabel={wording.investorButton}
                disclaimerText={investorDisclaimer}
              />
            ) : (
              <EnquiryForm
                key="blended-landowner"
                category="landowner"
                sourcePage="/"
                showDocumentUpload
                submitLabel={wording.landownerButton}
                disclaimerText={landownerDisclaimer}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
