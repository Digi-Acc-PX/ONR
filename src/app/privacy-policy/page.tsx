import React from "react";
import type { Metadata } from "next";
import { LEGAL_CONFIG } from "@/config/legal";
import { LegalPageLayout } from "@/components/public/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — One Nine Rezo Private Limited & NANDANA",
  description:
    "Privacy Policy for One Nine Rezo Private Limited (oneninerezo.com) and NANDANA, in accordance with the Digital Personal Data Protection Act, 2023.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy — One Nine Rezo Private Limited & NANDANA">
      <p>
        {LEGAL_CONFIG.companyName} (<strong>&ldquo;One Nine Rezo&rdquo;</strong>,{" "}
        <strong>&ldquo;we&rdquo;</strong>, <strong>&ldquo;us&rdquo;</strong>, or{" "}
        <strong>&ldquo;our&rdquo;</strong>) operates <code>{LEGAL_CONFIG.websiteUrl}</code>,
        including dedicated project pages such as <strong>{LEGAL_CONFIG.projectName}</strong> (
        <code>oneninerezo.com/nandana</code>). We are committed to protecting your personal data in
        accordance with the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>{" "}
        and applicable provisions of the <strong>Information Technology Act, 2000</strong> and its
        Rules.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        When you browse our website, use our interactive quote calculator, or submit an enquiry or
        weekend preview request (including via our 3-Tap Qualification flow or WhatsApp), we may
        collect:
      </p>
      <ul>
        <li>
          <strong>Contact Details:</strong> Full name, phone/WhatsApp number, and email address
          (where provided).
        </li>
        <li>
          <strong>Enquiry Preferences:</strong> Project of interest (such as{" "}
          <strong>{LEGAL_CONFIG.projectName}</strong>), buyer intent (personal family weekend home
          vs. other), preferred plot/cottage tier (<code>400</code>, <code>666.66</code>, or{" "}
          <code>1,000 sq. yd.</code>), and preferred preview or callback slot.
        </li>
        <li>
          <strong>Technical &amp; Attribution Data:</strong> IP address, browser/device type, pages
          visited, referral URLs, and campaign attribution parameters (<code>utm_source</code>,{" "}
          <code>utm_medium</code>, <code>utm_campaign</code>, <code>utm_content</code>,{" "}
          <code>gclid</code>, <code>fbclid</code>).
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We process your personal data strictly for legitimate business and advisory purposes:</p>
      <ul>
        <li>
          To schedule and confirm on-site visits (such as Garden Kitchen Previews at{" "}
          <strong>{LEGAL_CONFIG.projectName}</strong>) and advisory callbacks.
        </li>
        <li>
          To share requested project brochures, location pins, plot-tier estimates, and milestone
          updates via WhatsApp, phone, SMS, or email.
        </li>
        <li>
          To measure advertising effectiveness, prevent spam or automated abuse, and improve website
          performance.
        </li>
      </ul>

      <h2>3. Communication Consent (TRAI / NDNC Override)</h2>
      <p>
        By submitting your phone or WhatsApp number on <code>oneninerezo.com</code> or{" "}
        <code>oneninerezo.com/nandana</code>, you explicitly consent to receive transactional and
        advisory communications from <strong>{LEGAL_CONFIG.companyName}</strong> and its authorized
        representatives via phone call, WhatsApp, SMS, RCS, or email regarding your enquiry—even if
        your number is registered on the National Do Not Call (NDNC / DND) registry. You may opt
        out at any time by replying <code>STOP</code> on WhatsApp
        {LEGAL_CONFIG.legalEmail ? ` or writing to ${LEGAL_CONFIG.legalEmail}` : ""}.
      </p>

      <h2>4. Cookies, Analytics &amp; Advertising Pixels</h2>
      <p>
        We use essential cookies and third-party analytics/advertising tools (including{" "}
        <strong>Google Analytics 4</strong> and <strong>Meta Pixel / Conversions API</strong>) to
        understand visitor engagement and deliver relevant campaigns. You can disable or clear
        cookies through your browser settings at any time, though some interactive features may be
        affected.
      </p>

      <h2>5. Data Sharing &amp; Security</h2>
      <p>
        We <strong>do not sell</strong> your personal data to third-party data brokers. We share
        information only with:
      </p>
      <ul>
        <li>Our internal sales, advisory, and CRM teams.</li>
        <li>
          Verified, TG RERA-registered Channel Partners strictly where you were introduced through
          them or consented to partner coordination.
        </li>
        <li>
          Trusted technology service providers (CRM, WhatsApp Business API, cloud hosting, and
          analytics) bound by confidentiality obligations, or statutory/regulatory authorities when
          required by law.
        </li>
      </ul>
      <p>
        We maintain reasonable administrative, technical, and encryption safeguards to protect
        stored enquiry records.
      </p>

      <h2>6. Data Retention &amp; Your Rights</h2>
      <p>
        We retain your enquiry data only as long as necessary to fulfill your request, maintain
        client/statutory records, or until you withdraw consent. Under applicable Indian law, you
        have the right to request access to, correction of, or erasure of your personal data, or to
        withdraw consent by contacting our Grievance Officer below.
      </p>

      <h2>7. Grievance Officer &amp; Contact</h2>
      <ul>
        <li>
          <strong>Entity:</strong> {LEGAL_CONFIG.companyName}
        </li>
        {LEGAL_CONFIG.grievanceOfficerName && (
          <li>
            <strong>Grievance Officer:</strong> {LEGAL_CONFIG.grievanceOfficerName}
          </li>
        )}
        {LEGAL_CONFIG.registeredAddress && (
          <li>
            <strong>Address:</strong> {LEGAL_CONFIG.registeredAddress}
          </li>
        )}
        {LEGAL_CONFIG.legalEmail && (
          <li>
            <strong>Email:</strong> {LEGAL_CONFIG.legalEmail}
          </li>
        )}
        <li>
          <strong>Phone:</strong> {LEGAL_CONFIG.contactPhone}
        </li>
      </ul>
    </LegalPageLayout>
  );
}
