/*
 * The three legal pages, word for word. Text is written in a small markup:
 * a blank line starts a new paragraph, "- " a list item, **bold**, *italic*, `boxed`.
 */

import { LEGAL_CONFIG as c } from "@/config/legal";

const DETAILS: Record<string, string> = {
  company: c.companyName,
  website: c.websiteUrl,
  phone: c.contactPhone,
  email: c.legalEmail,
  officer: c.grievanceOfficerName,
  address: c.registeredAddress,
};

/** Puts the company's details into the shipped wording. */
const filled = <T,>(value: T): T => {
  if (typeof value === "string") {
    return value.replace(/\{(company|website|phone|email|officer|address)\}/g, (_, name) => DETAILS[name]) as T;
  }
  if (Array.isArray(value)) return value.map(filled) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, filled(v)])) as T;
  }
  return value;
};

const numbers = [c.lpNumber && `LP No.: ${c.lpNumber}`, c.reraNumber && `RERA No.: ${c.reraNumber}`].filter(Boolean).join(" · ");
const approvals = numbers
  ? `Applicable registration details (${numbers}) are published upon formal issuance.`
  : "Applicable HMDA / DTCP LP and TG RERA registration numbers will be displayed prominently upon formal issuance.";

export const LEGAL_OWN = filled({
  privacy: {
    title: "Privacy Policy — {company} & NANDANA",
    summary: "Privacy Policy for {company} (oneninerezo.com) and NANDANA, in accordance with the Digital Personal Data Protection Act, 2023.",
    updated: c.lastUpdated,
    intro: "{company} (**“One Nine Rezo”**, **“we”**, **“us”**, or **“our”**) operates `{website}`, including dedicated project pages such as **NANDANA** (`oneninerezo.com/nandana`). We are committed to protecting your personal data in accordance with the **Digital Personal Data Protection Act, 2023 (DPDP Act)** and applicable provisions of the **Information Technology Act, 2000** and its Rules.",
    sections: [
      { heading: "1. Information We Collect", text: "When you browse our website, use our interactive quote calculator, or submit an enquiry or weekend preview request (including via our 3-Tap Qualification flow or WhatsApp), we may collect:\n\n- **Contact Details:** Full name, phone/WhatsApp number, and email address (where provided).\n- **Enquiry Preferences:** Project of interest (such as **NANDANA**), buyer intent (personal family weekend home vs. other), preferred plot/cottage tier (`400`, `666.66`, or `1,000 sq. yd.`), and preferred preview or callback slot.\n- **Technical & Attribution Data:** IP address, browser/device type, pages visited, referral URLs, and campaign attribution parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `gclid`, `fbclid`)." },
      { heading: "2. How We Use Your Information", text: "We process your personal data strictly for legitimate business and advisory purposes:\n\n- To schedule and confirm on-site visits (such as Garden Kitchen Previews at **NANDANA**) and advisory callbacks.\n- To share requested project brochures, location pins, plot-tier estimates, and milestone updates via WhatsApp, phone, SMS, or email.\n- To measure advertising effectiveness, prevent spam or automated abuse, and improve website performance." },
      { heading: "3. Communication Consent (TRAI / NDNC Override)", text: "By submitting your phone or WhatsApp number on `oneninerezo.com` or `oneninerezo.com/nandana`, you explicitly consent to receive transactional and advisory communications from **{company}** and its authorized representatives via phone call, WhatsApp, SMS, RCS, or email regarding your enquiry—even if your number is registered on the National Do Not Call (NDNC / DND) registry. You may opt out at any time by replying `STOP` on WhatsApp" + (c.legalEmail ? " or writing to {email}" : "") + "." },
      { heading: "4. Cookies, Analytics & Advertising Pixels", text: "We use essential cookies and third-party analytics/advertising tools (including **Google Analytics 4** and **Meta Pixel / Conversions API**) to understand visitor engagement and deliver relevant campaigns. You can disable or clear cookies through your browser settings at any time, though some interactive features may be affected." },
      { heading: "5. Data Sharing & Security", text: "We **do not sell** your personal data to third-party data brokers. We share information only with:\n\n- Our internal sales, advisory, and CRM teams.\n- Verified, TG RERA-registered Channel Partners strictly where you were introduced through them or consented to partner coordination.\n- Trusted technology service providers (CRM, WhatsApp Business API, cloud hosting, and analytics) bound by confidentiality obligations, or statutory/regulatory authorities when required by law.\n\nWe maintain reasonable administrative, technical, and encryption safeguards to protect stored enquiry records." },
      { heading: "6. Data Retention & Your Rights", text: "We retain your enquiry data only as long as necessary to fulfill your request, maintain client/statutory records, or until you withdraw consent. Under applicable Indian law, you have the right to request access to, correction of, or erasure of your personal data, or to withdraw consent by contacting our Grievance Officer below." },
      { heading: "7. Grievance Officer & Contact", text: [
          "- **Entity:** {company}",
          c.grievanceOfficerName && "- **Grievance Officer:** {officer}",
          c.registeredAddress && "- **Address:** {address}",
          c.legalEmail && "- **Email:** {email}",
          "- **Phone:** {phone}",
        ]
          .filter(Boolean)
          .join("\n") },
    ],
  },
  terms: {
    title: "Terms & Conditions — {company} & NANDANA",
    summary: "Terms and Conditions governing the use of oneninerezo.com and the NANDANA weekend cottage estate page.",
    updated: c.lastUpdated,
    intro: "By accessing or using `{website}` or any project page hosted on this domain, including **NANDANA** (`oneninerezo.com/nandana`), you agree to be bound by these Terms & Conditions. If you do not agree, please discontinue use of the website.",
    sections: [
      { heading: "1. Informational Purpose Only — Not a Legal Offer", text: "All content on `oneninerezo.com` and `oneninerezo.com/nandana`—including descriptions, specifications, `80% Earth · 20% Cottage` concepts, inaugural pricing (`₹12,499/sq. yd.`), rate-ladder schedules, instant quote calculators, and delivery timelines—is provided solely for general informational purposes and constitutes an **invitation to enquire**, not a binding offer, allotment, or contract of sale.\n\nNo plot reservation, price lock, or legal right is created by browsing this website, booking a Garden Kitchen Preview, or messaging us on WhatsApp. All purchases are governed exclusively by the formal **Application Form**, **Allotment Letter**, and registered **Agreement for Sale (AFS)** executed between the buyer and the authorized developer/landowning entity." },
      { heading: "2. Pricing, Taxes & Calculator Estimates", text: "- Displayed plot rates (including the inaugural `₹12,499/sq. yd.` base rate for `400`, `666.66`, and `1,000 sq. yd.` open plots, excluding cottage construction) are indicative and subject to availability, tranche transitions, and plot-specific factors (such as corner/facing or customization).\n- Applicable statutory registration charges, taxes, and any custom cottage construction pricing are extra and confirmed in writing at the time of allotment and Agreement for Sale." },
      { heading: "3. Community Curated Use (Nandana)", text: "**NANDANA** is envisioned as a low-density, end-user family weekend cottage community. Any community bylaws, maintenance rules (including optional weekday garden or livestock care), and usage guidelines (including restrictions on commercial short-term subletting) are governed by the formal Maintenance & Community Agreement signed at the time of purchase." },
      { heading: "4. Intellectual Property", text: "All trademarks, wordmarks (**One Nine Rezo**, **NANDANA**), copy, architectural concepts, layouts, graphics, photography, and code on this website are the intellectual property of **{company}** or its licensors. You may not copy, scrape, redistribute, or use any material for commercial brokerage or unauthorized advertising without prior written consent." },
      { heading: "5. Third-Party Services & External Links", text: "Our website may link to external platforms including **WhatsApp**, **Google Maps**, and **OpenStreetMap**. We do not control and are not responsible for the availability, accuracy, or privacy practices of third-party websites or map routing services." },
      { heading: "6. Limitation of Liability", text: "While we make reasonable efforts to keep website content accurate and current, `oneninerezo.com` is provided on an *“as is”* basis. To the fullest extent permitted by law, **{company}** shall not be liable for any direct, indirect, incidental, or consequential damages arising from reliance on indicative website content, temporary site downtime, or third-party service interruptions." },
      { heading: "7. Governing Law & Jurisdiction", text: "These Terms & Conditions are governed by the laws of **India**. Any disputes arising out of or relating to this website shall be subject to the exclusive jurisdiction of the competent courts at **Hyderabad, Telangana, India**." },
    ],
  },
  disclaimer: {
    title: "Disclaimer & Statutory Disclosure — {company} & NANDANA",
    summary: "General corporate disclaimer, TG RERA compliance disclosure, and project-specific notices for {company} and NANDANA.",
    updated: c.lastUpdated,
    intro: "",
    sections: [
      { heading: "1. General Corporate Disclaimer ({company})", text: "This website (`{website}`) is the official digital platform of **{company}**. Information published across this domain regarding ongoing, upcoming, or advisory real estate developments is intended purely for conceptual and informational reference. Specifications, amenities, dimensions, and timelines remain subject to architectural refinement, site conditions, and applicable statutory approvals." },
      { heading: "2. Project-Specific Disclaimer — NANDANA (Eadulapally, Nandigama Mandal)", text: "- **Artistic & Sensory Visuals:** All photographs, architectural visualizations, cottage renders, private plunge-pool depictions, Clubhouse layouts (`200' × 180'`), sports courts, and Garden Kitchen imagery displayed on `oneninerezo.com/nandana` are **artistic impressions** created for illustrative purposes. Actual on-ground landscaping, finishes, tree maturity, and structures may vary. Furniture, decor, and soft furnishings are not part of standard handover unless explicitly specified in the written Agreement for Sale.\n- **Corridor Distances & Drive Times:** Quoted distances and travel times (including `~20–25 min` to ORR Exit 15, `~30 min` to RGIA Airport, `~40–45 min` signal-free to Wipro Circle / Financial District, `~4 km` to NH-44, `4.7 km` to Symbiosis University, and `~7 km` to Shadnagar / Pragnya Hospital) are indicative estimates based on typical off-peak driving routes and map projections. Actual commute times depend on live traffic, weather, and route conditions. Nearby third-party institutions, hospitals, schools, and infrastructure projects (including AdaniConneX, Microsoft Data Centre, P&G, Kanha Shanti Vanam, and Statue of Equality) are independent developments outside our control.\n- **No Investment or Rental-Yield Guarantee:** **NANDANA** is positioned strictly as an end-user family weekend cottage community. **{company}** does **not** promise, project, or guarantee any rental income, short-term stay revenue, or capital appreciation. Prospective buyers should conduct independent due diligence before making any real estate decision." },
      { heading: "3. Land Title, Zoning, NALA & Statutory Approvals", text: "- Buyers are expressly advised to inspect **plot-specific title deeds, link documents, NALA conversion certificates, zoning status, and applicable HMDA / DTCP / local statutory approvals** directly with our on-site legal advisory team and independent legal counsel prior to paying any booking amount or executing an Agreement for Sale.\n- **TG RERA Compliance:** " + approvals + " In compliance with **Telangana RERA** norms, no more than `10%` of the total consideration is collected prior to execution of a registered Agreement for Sale where applicable, and all authorized Channel Partners must hold valid **TG RERA Form-G / Form-H** registration.\n- **Home / Composite Loan Eligibility:** Any mention of bank or home loans is purely indicative. Loan sanction, LTV ratio, and interest rates are at the sole discretion of the lending bank/NBFC and depend strictly on individual borrower eligibility and approved residential layout title requirements for the specific plot." },
      { heading: "4. Official Channels Only", text: "Please verify that you are interacting only with authorized representatives of **{company}** via our official domain (`{website}`), official phone line (`{phone}`)" + (c.legalEmail ? ", or verified email ({email})" : "") + ". We are not responsible for unauthorized commitments, verbal promises, or third-party flyers not issued by us." },
    ],
  },
});

export type LegalOwn = typeof LEGAL_OWN;
