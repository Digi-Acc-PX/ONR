import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { getContactContent } from "@/lib/site-content/store";

export async function generateMetadata() {
  const { search } = await getContactContent();
  return { title: search.pageTitle, description: search.summary };
}

export default async function ContactPage() {
  const { office, form } = await getContactContent();
  const mapQuery = encodeURIComponent(office.mapPlace).replace(/%20/g, "+");

  return (
    <CorporatePageShell slug="contact">
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1560px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[var(--onr-deep-blue)]">
                {office.eyebrow}
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold text-[var(--onr-dark-text)]">
                {office.heading}
              </h2>
            </div>

            <div className="space-y-3.5 text-sm text-[var(--onr-secondary-text)]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                <span>
                  <strong className="text-[var(--onr-dark-text)]">{office.addressName}</strong>{" "}
                  {office.address}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                <span>
                  <strong className="text-[var(--onr-dark-text)]">{office.phoneName}</strong>{" "}
                  {office.phones}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                <span>
                  <strong className="text-[var(--onr-dark-text)]">{office.emailName}</strong>{" "}
                  {office.emails}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[var(--onr-deep-blue)]" />
                <span>
                  <strong className="text-[var(--onr-dark-text)]">{office.hoursName}</strong>{" "}
                  {office.hours}
                </span>
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--onr-hairline)] bg-white shadow-sm">
              <iframe
                title="One Nine Rezo Kondapur Headquarters"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-[240px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8">
              <h3 className="font-heading mb-5 text-xl font-semibold text-[var(--onr-dark-text)]">
                {form.heading}
              </h3>
              <EnquiryForm category="general" sourcePage="/contact" />
            </div>
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
