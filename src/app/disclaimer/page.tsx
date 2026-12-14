import React from "react";
import type { Metadata } from "next";
import { LEGAL_CONFIG } from "@/config/legal";
import { LegalPageLayout } from "@/components/public/LegalPageLayout";

export const metadata: Metadata = {
  title: "Disclaimer & Statutory Disclosure — One Nine Rezo Private Limited & NANDANA",
  description:
    "General corporate disclaimer, TG RERA compliance disclosure, and project-specific notices for One Nine Rezo Private Limited and NANDANA.",
};

export default function DisclaimerPage() {
  const hasApprovalNos = Boolean(LEGAL_CONFIG.lpNumber || LEGAL_CONFIG.reraNumber);

  return (
    <LegalPageLayout title="Disclaimer & Statutory Disclosure — One Nine Rezo Private Limited & NANDANA">
      <h2>1. General Corporate Disclaimer ({LEGAL_CONFIG.companyName})</h2>
      <p>
        This website (<code>{LEGAL_CONFIG.websiteUrl}</code>) is the official digital platform of{" "}
        <strong>{LEGAL_CONFIG.companyName}</strong>. Information published across this domain
        regarding ongoing, upcoming, or advisory real estate developments is intended purely for
        conceptual and informational reference. Specifications, amenities, dimensions, and timelines
        remain subject to architectural refinement, site conditions, and applicable statutory
        approvals.
      </p>

      <h2>2. Project-Specific Disclaimer — NANDANA (Eadulapally, Nandigama Mandal)</h2>
      <ul>
        <li>
          <strong>Artistic &amp; Sensory Visuals:</strong> All photographs, architectural
          visualizations, cottage renders, private plunge-pool depictions, Clubhouse layouts (
          <code>200&apos; × 180&apos;</code>), sports courts, and Garden Kitchen imagery displayed on{" "}
          <code>oneninerezo.com/nandana</code> are <strong>artistic impressions</strong> created for
          illustrative purposes. Actual on-ground landscaping, finishes, tree maturity, and
          structures may vary. Furniture, decor, and soft furnishings are not part of standard
          handover unless explicitly specified in the written Agreement for Sale.
        </li>
        <li>
          <strong>Corridor Distances &amp; Drive Times:</strong> Quoted distances and travel times
          (including <code>10 min</code> to ORR Exit 1, <code>20–25 min</code> to ORR,{" "}
          <code>30 min</code> to RGIA Airport, <code>30–40 min</code> signal-free to Wipro Circle
          / Financial District, <code>~4 km</code> to NH-44, <code>4.7 km</code> to Symbiosis
          University, and <code>~7 km</code> to Shadnagar / Pragnya Hospital) are indicative
          estimates based on typical off-peak driving routes and map projections. Actual commute
          times depend on live traffic, weather, and route conditions. Nearby third-party
          institutions, hospitals, schools, and infrastructure projects (including AdaniConneX,
          Microsoft Data Centre, P&amp;G, Kanha Shanti Vanam, and Statue of Equality) are
          independent developments outside our control.
        </li>
        <li>
          <strong>No Investment or Rental-Yield Guarantee:</strong>{" "}
          <strong>{LEGAL_CONFIG.projectName}</strong> is positioned strictly as an end-user family
          weekend cottage community. <strong>{LEGAL_CONFIG.companyName}</strong> does{" "}
          <strong>not</strong> promise, project, or guarantee any rental income, short-term stay
          revenue, or capital appreciation. Prospective buyers should conduct independent due
          diligence before making any real estate decision.
        </li>
      </ul>

      <h2>3. Land Title, Zoning, NALA &amp; Statutory Approvals</h2>
      <ul>
        <li>
          Buyers are expressly advised to inspect{" "}
          <strong>
            plot-specific title deeds, link documents, NALA conversion certificates, zoning status,
            and applicable HMDA / DTCP / local statutory approvals
          </strong>{" "}
          directly with our on-site legal advisory team and independent legal counsel prior to
          paying any booking amount or executing an Agreement for Sale.
        </li>
        <li>
          <strong>TG RERA Compliance:</strong>{" "}
          {hasApprovalNos ? (
            <>
              Applicable registration details (
              {LEGAL_CONFIG.lpNumber ? `LP No.: ${LEGAL_CONFIG.lpNumber}` : ""}
              {LEGAL_CONFIG.lpNumber && LEGAL_CONFIG.reraNumber ? " · " : ""}
              {LEGAL_CONFIG.reraNumber ? `RERA No.: ${LEGAL_CONFIG.reraNumber}` : ""}) are
              published upon formal issuance.{" "}
            </>
          ) : (
            <>
              Applicable HMDA / DTCP LP and TG RERA registration numbers will be displayed
              prominently upon formal issuance.{" "}
            </>
          )}
          In compliance with <strong>Telangana RERA</strong> norms, no more than <code>10%</code> of
          the total consideration is collected prior to execution of a registered Agreement for Sale
          where applicable, and all authorized Channel Partners must hold valid{" "}
          <strong>TG RERA Form-G / Form-H</strong> registration.
        </li>
        <li>
          <strong>Home / Composite Loan Eligibility:</strong> Any mention of bank or composite home
          loans (including illustrative 80% / 75% LTV thresholds) is purely indicative. Loan
          sanction, LTV ratio, and interest rates are at the sole discretion of the lending
          bank/NBFC and depend strictly on individual borrower eligibility and approved residential
          layout title requirements for the specific plot.
        </li>
      </ul>

      <h2>4. Official Channels Only</h2>
      <p>
        Please verify that you are interacting only with authorized representatives of{" "}
        <strong>{LEGAL_CONFIG.companyName}</strong> via our official domain (
        <code>{LEGAL_CONFIG.websiteUrl}</code>), official phone line (
        <code>{LEGAL_CONFIG.contactPhone}</code>)
        {LEGAL_CONFIG.legalEmail ? `, or verified email (${LEGAL_CONFIG.legalEmail})` : ""}. We are
        not responsible for unauthorized commitments, verbal promises, or third-party flyers not
        issued by us.
      </p>
    </LegalPageLayout>
  );
}
