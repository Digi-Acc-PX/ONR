/*
 * Investors, landowners, contact and approach: wording that ships with the code.
 * The enquiry form's own fields are deliberately not here: the CRM reads them.
 */

import type { GlobalSettings } from "@/types/cms";

export const INVESTORS_OWN = {
  search: {
    pageTitle: "Investors & Capital Partners | One Nine Rezo",
    summary:
      "Structured real estate capital partnerships across Hyderabad growth corridors including Kollur, West Hyderabad 30–40 acre estates, and Shadnagar.",
  },
  focus: {
    eyebrow: "Capital Participation",
    heading: "Disciplined Corridors & Governance",
    cards: [
      {
        title: "Kollur & West Hyderabad Corridors",
        text: "Active evaluation of 30–40 acre gated community land banks and residential development opportunities along the ORR West growth spine.",
      },
      {
        title: "Nandana & South ORR Expansion",
        text: "Flagship weekend-living and plotted estate execution backed by clean title and transparent project-level governance.",
      },
      {
        title: "Governance & Role Clarity",
        text: "Documented legal structures, clear capital deployment milestones, and zero speculative or guaranteed-return claims.",
      },
    ],
  },
  form: {
    heading: "Discuss Investment Opportunities",
    text: "Connect with our leadership team for structured, transparent discussions regarding upcoming development opportunities.",
    button: "Submit Investor Enquiry",
    smallPrint:
      "All discussions are exploratory and subject to formal documentation. One Nine Rezo does not claim guaranteed returns or assured appreciation.",
  },
};

export const LANDOWNERS_OWN = {
  search: {
    pageTitle: "Landowners & Development Partnerships | One Nine Rezo",
    summary:
      "Partner with One Nine Rezo Private Limited for structured Joint Development (JD), Joint Venture (JV), or development management across Hyderabad growth corridors.",
  },
  criteria: {
    eyebrow: "What We Look For",
    heading: "Land Partnership Criteria",
    points: [
      "Contiguous land parcels in Shadnagar, Kollur, Tellapur, Kokapet, Isnapur, or Outer Ring Road growth corridors",
      "Clear, marketable title history with verifiable survey records and road access",
      "Minimum parcel size suited for gated residential, villa, or weekend-estate masterplanning",
    ],
  },
  process: {
    heading: "4-Step JD / JV Process",
    steps: [
      { title: "Initial Parcel Review", text: "Share location, extent, and basic survey context." },
      { title: "Legal & Technical Diligence", text: "Independent title, zoning, and access verification." },
      { title: "Commercial Structuring", text: "Transparent JD / JV terms aligned on long-term value." },
      { title: "Execution & Delivery", text: "End-to-end approvals, masterplanning, and sales." },
    ],
  },
  office: {
    heading: "Kondapur Headquarters",
    address: "Unit 109, Block-B, First Floor, Asian Sun City, Kondapur, Hyderabad 500084",
    phone: "+91 95819 19198 · info@oneninerezo.com",
  },
  form: {
    heading: "Discuss a Development Partnership",
    text: "Share basic details about your land parcel or partnership proposal. You may optionally attach a supporting document.",
    button: "Submit Partnership Enquiry",
    smallPrint: "Submitting an enquiry does not constitute a binding agreement, offer, or development commitment.",
  },
};

/** Address, phone and email follow the company details until changed here. */
/** The settings field can already hold both numbers, so each is listed once. */
function uniquePhones(list: string): string {
  const seen = new Map(list.split(/[|·,/]/).map((n) => [n.replace(/\D/g, "").slice(-10), n.trim()]));
  seen.delete("");
  return [...seen.values()].join(" · ");
}

export function contactOwn(settings: GlobalSettings) {
  const details = settings.contact_details;
  const address = details?.office_address || "";
  const phone = details?.phone || "";
  return {
    search: {
      pageTitle: "Contact | One Nine Rezo Kondapur Headquarters",
      summary:
        "Visit One Nine Rezo Private Limited at Asian Sun City, Kondapur, Hyderabad or reach us on +91 95819 19198.",
    },
    office: {
      eyebrow: "Corporate Headquarters",
      heading: settings.company_name,
      addressName: "Office Address:",
      address:
        address && !address.includes("Nanakramguda")
          ? address
          : "Unit 109, Block-B, First Floor, Asian Sun City, Behind Sarath City Capital Mall (AMB Mall), Kothaguda X Road, Kondapur, Hyderabad, Telangana 500084",
      phoneName: "Phone & WhatsApp:",
      phones: uniquePhones(`${phone && !phone.includes("2300 1900") ? phone : "+91 95819 19198"} | +91 95819 51919`),
      emailName: "Email:",
      emails: `${details?.email || "info@oneninerezo.com"} · sales@oneninerezo.com`,
      hoursName: "Visiting Hours:",
      hours: "Monday – Sunday · 10:00 AM – 7:00 PM IST",
      mapPlace: "Asian Sun City Kondapur Hyderabad 500084",
    },
    form: { heading: "Send Us a Message" },
  };
}

export const APPROACH_OWN = {
  search: { pageTitle: "Our Approach", summary: "" },
};

export type InvestorsOwn = typeof INVESTORS_OWN;
export type LandownersOwn = typeof LANDOWNERS_OWN;
export type ContactOwn = ReturnType<typeof contactOwn>;
export type ApproachOwn = typeof APPROACH_OWN;
