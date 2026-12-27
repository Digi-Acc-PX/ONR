import React from "react";
import { Plus } from "lucide-react";
import { h2, lead, sectionPad, wrap } from "./home-ui";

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
    a: "Visit the Nandana page and submit the Garden Kitchen Preview form, or reach our desk directly at sales@oneninerezo.com or +91 95819 19198.",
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
    q: "Is cottage construction mandatory when I buy a plot at Nandana?",
    a: "No—you can secure your plot at the First-30 launch rate of ₹12,499/sq. yd. and build your West-Facing 3BHK, East-Facing 3BHK, or Canopy House cottage on your own timeline, or choose our turnkey construction package.",
  },
];

export function InteractiveFaqSection() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:col-span-4">
          <h2 className={h2}>Frequently Asked Questions</h2>
          <p className={`mt-3 ${lead}`}>Quick answers on active developments, partnerships, and site visits.</p>
        </div>

        <div className="border-b border-[var(--onr-hairline)] lg:col-span-8">
          {HOME_FAQS.map((item, idx) => (
            <details key={item.q} open={idx === 0} className="group border-t border-[var(--onr-hairline)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">{item.q}</span>
                <Plus className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)] transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
