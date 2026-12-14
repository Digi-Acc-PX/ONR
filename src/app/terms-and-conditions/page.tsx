import React from "react";
import type { Metadata } from "next";
import { LEGAL_CONFIG } from "@/config/legal";
import { LegalPageLayout } from "@/components/public/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions — One Nine Rezo Private Limited & NANDANA",
  description:
    "Terms and Conditions governing the use of oneninerezo.com and the NANDANA weekend cottage estate page.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms & Conditions — One Nine Rezo Private Limited & NANDANA">
      <p>
        By accessing or using <code>{LEGAL_CONFIG.websiteUrl}</code> or any project page hosted on
        this domain, including <strong>{LEGAL_CONFIG.projectName}</strong> (
        <code>oneninerezo.com/nandana</code>), you agree to be bound by these Terms &amp;
        Conditions. If you do not agree, please discontinue use of the website.
      </p>

      <h2>1. Informational Purpose Only — Not a Legal Offer</h2>
      <p>
        All content on <code>oneninerezo.com</code> and <code>oneninerezo.com/nandana</code>
        —including descriptions, specifications, <code>80% Earth · 20% Cottage</code> concepts,
        inaugural pricing (<code>₹12,499/sq. yd.</code>), rate-ladder schedules, instant quote
        calculators, and delivery timelines—is provided solely for general informational purposes and
        constitutes an <strong>invitation to enquire</strong>, not a binding offer, allotment, or
        contract of sale.
      </p>
      <p>
        No plot reservation, price lock, or legal right is created by browsing this website, booking
        a Garden Kitchen Preview, or messaging us on WhatsApp. All purchases are governed exclusively
        by the formal <strong>Application Form</strong>, <strong>Allotment Letter</strong>, and
        registered <strong>Agreement for Sale (AFS)</strong> executed between the buyer and the
        authorized developer/landowning entity.
      </p>

      <h2>2. Pricing, Taxes &amp; Calculator Estimates</h2>
      <ul>
        <li>
          Displayed rates (including the inaugural <code>₹12,499/sq. yd.</code> base rate and
          plot-plus-cottage ranges for <code>400</code>, <code>666.66</code>, and{" "}
          <code>1,000 sq. yd.</code> tiers) are indicative and subject to availability, tranche
          transitions, and plot-specific factors (such as corner/facing or customization).
        </li>
        <li>
          Telangana Stamp Duty &amp; Registration (<code>7.60%</code> Gram Panchayat SRO estimate),
          GST (<code>0%</code> open plots / <code>5%</code> bundled residential / <code>18%</code>{" "}
          standalone works contract), and illustrative home/composite loan EMI figures are
          approximations based on prevailing rates and are subject to change by government
          notification or lender policy.
        </li>
      </ul>

      <h2>3. Community Curated Use (NANDANA)</h2>
      <p>
        <strong>{LEGAL_CONFIG.projectName}</strong> is envisioned as a low-density, end-user family
        weekend cottage community. Any community bylaws, maintenance rules (including optional
        weekday garden or livestock care), and usage guidelines (including restrictions on commercial
        short-term subletting) are governed by the formal Maintenance &amp; Community Agreement
        signed at the time of purchase.
      </p>

      <h2>4. Intellectual Property</h2>
      <p>
        All trademarks, wordmarks (<strong>One Nine Rezo</strong>,{" "}
        <strong>{LEGAL_CONFIG.projectName}</strong>), copy, architectural concepts, layouts,
        graphics, photography, and code on this website are the intellectual property of{" "}
        <strong>{LEGAL_CONFIG.companyName}</strong> or its licensors. You may not copy, scrape,
        redistribute, or use any material for commercial brokerage or unauthorized advertising without
        prior written consent.
      </p>

      <h2>5. Third-Party Services &amp; External Links</h2>
      <p>
        Our website may link to external platforms including <strong>WhatsApp</strong>,{" "}
        <strong>Google Maps</strong>, and <strong>OpenStreetMap</strong>. We do not control and
        are not responsible for the availability, accuracy, or privacy practices of third-party
        websites or map routing services.
      </p>

      <h2>6. Limitation of Liability</h2>
      <p>
        While we make reasonable efforts to keep website content accurate and current,{" "}
        <code>oneninerezo.com</code> is provided on an <em>&ldquo;as is&rdquo;</em> basis. To the
        fullest extent permitted by law, <strong>{LEGAL_CONFIG.companyName}</strong> shall not be
        liable for any direct, indirect, incidental, or consequential damages arising from reliance
        on indicative website content, temporary site downtime, or third-party service
        interruptions.
      </p>

      <h2>7. Governing Law &amp; Jurisdiction</h2>
      <p>
        These Terms &amp; Conditions are governed by the laws of <strong>India</strong>. Any
        disputes arising out of or relating to this website shall be subject to the exclusive
        jurisdiction of the competent courts at <strong>Hyderabad, Telangana, India</strong>.
      </p>
    </LegalPageLayout>
  );
}
