/** The parts of the header and footer that ship with the code. */
export const SITE_OWN = {
  header: {
    developments: [
      { label: "Nandana", detail: "Shadnagar · 60 Acres", link: "/nandana", badge: "Flagship" },
      { label: "Bollineni's MyCasa", detail: "Isnapur, NH-65", link: "/projects/bollinenis-mycasa", badge: "" },
      { label: "Vajra Residences & Villas", detail: "Mallampet ORR Exit", link: "/projects/vajra-residences-and-villas", badge: "" },
      { label: "Vasavi Enclave", detail: "Pragathi Nagar", link: "/projects/vasavi-enclave", badge: "" },
      { label: "All Developments", detail: "View full portfolio", link: "/projects", badge: "" },
    ],
  },
  footer: {
    companyTitle: "Company",
    focusTitle: "Focus Areas",
    focusLinks: [
      { label: "Residential Developments", link: "/projects?category=Residential+Developments" },
      { label: "Weekend Living — Nandana", link: "/weekend-homes" },
      { label: "Investor Enquiries", link: "/investors" },
      { label: "Landowner Partnerships", link: "/landowners" },
    ],
    contactTitle: "Contact",
    phones: ["+91 95819 19198", "+91 95819 51919"],
    emails: ["info@oneninerezo.com", "sales@oneninerezo.com"],
    companyLine: "One Nine Rezo Private Limited · Hyderabad, Telangana",
    privacyLabel: "Privacy Policy",
    termsLabel: "Terms and Conditions",
    disclaimerLabel: "Disclaimer",
    floatingButton: "Enquire",
  },
};

export type SiteOwn = typeof SITE_OWN;
