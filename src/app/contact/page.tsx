import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getGlobalSettings } from "@/lib/data/cms-queries";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = {
  title: "Contact | One Nine Rezo Kondapur Headquarters",
  description:
    "Visit One Nine Rezo Private Limited at Asian Sun City, Kondapur, Hyderabad or reach us on +91 95819 19198.",
};

export default async function ContactPage() {
  const settings = await getGlobalSettings();

  const rawAddress = settings.contact_details?.office_address || "";
  const officeAddress =
    rawAddress && !rawAddress.includes("Nanakramguda")
      ? rawAddress
      : "Unit 109, Block-B, First Floor, Asian Sun City, Behind Sarath City Capital Mall (AMB Mall), Kothaguda X Road, Kondapur, Hyderabad, Telangana 500084";

  const rawPhone = settings.contact_details?.phone || "";
  const primaryPhone =
    rawPhone && !rawPhone.includes("2300 1900") ? rawPhone : "+91 95819 19198";

  return (
    <CorporatePageShell slug="contact">
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                Corporate Headquarters
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]">
                {settings.company_name}
              </h2>
            </div>

            <div className="space-y-3.5 text-sm text-[var(--onr-secondary-text)]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                <span>
                  <strong className="text-[var(--onr-dark-text)]">Office Address:</strong>{" "}
                  {officeAddress}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                <span>
                  <strong className="text-[var(--onr-dark-text)]">Phone &amp; WhatsApp:</strong>{" "}
                  {primaryPhone} · +91 95819 51919
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                <span>
                  <strong className="text-[var(--onr-dark-text)]">Email:</strong>{" "}
                  {settings.contact_details?.email || "info@oneninerezo.com"} · sales@oneninerezo.com
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                <span>
                  <strong className="text-[var(--onr-dark-text)]">Visiting Hours:</strong> Monday –
                  Sunday · 10:00 AM – 7:00 PM IST
                </span>
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--onr-hairline)] bg-white shadow-sm">
              <iframe
                title="One Nine Rezo Kondapur Headquarters"
                src="https://www.google.com/maps?q=Asian+Sun+City+Kondapur+Hyderabad+500084&output=embed"
                className="h-[240px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8">
              <h3 className="font-heading mb-5 text-xl font-semibold text-[var(--onr-dark-text)]">
                Send Us a Message
              </h3>
              <EnquiryForm category="general" sourcePage="/contact" />
            </div>
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
