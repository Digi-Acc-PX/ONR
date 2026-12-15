import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getGlobalSettings, getPageBySlug } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { PageTitleBar } from "@/components/public/PageTitleBar";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = {
  title: "Back to Roots — Nandana Extended Weekend Living",
  description:
    "Explore Nandana, One Nine Rezo's flagship 60-acre gated weekend cottage estate at Eadulapally, 7 km from Shadnagar.",
};

export default async function WeekendHomesPage() {
  const [settings, cmsPage] = await Promise.all([
    getGlobalSettings(),
    getPageBySlug("weekend-homes"),
  ]);

  const rawEyebrow = cmsPage?.hero_config?.eyebrow || "";
  const eyebrow =
    rawEyebrow && !rawEyebrow.includes("Upcoming Concept")
      ? rawEyebrow
      : "Back to Roots · Flagship Weekend Estate";

  const rawHeadline = cmsPage?.hero_config?.headline || "";
  const headline =
    rawHeadline && !rawHeadline.includes("A Different Way")
      ? rawHeadline
      : "Nandana Extended Weekend Living";

  const rawDesc = cmsPage?.hero_config?.description || "";
  const description =
    rawDesc && !rawDesc.includes("evolving vision")
      ? rawDesc
      : "A 60-acre compound-walled estate at Eadulapally, 7 km from Shadnagar — designed around an 80/20 living soil-to-cottage ratio, orchard trails, and a live Garden Kitchen.";

  return (
    <div className="flex min-h-screen flex-col bg-white text-[var(--onr-dark-text)]">
      <Navbar settings={settings} />

      <main className="flex-1">
        <PageTitleBar
          settings={settings}
          eyebrow={eyebrow}
          headline={headline}
          description={description}
        />

        <section className="bg-white py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#D6D0C4] bg-[#F7F5EF] p-8 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#1B3B2B] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Open for Previews · Eadulapally, Shadnagar
                </span>
                <h2 className="font-heading mt-3 text-2xl font-semibold text-[#1B3B2B] sm:text-3xl">
                  Back to Roots — Nandana Extended Weekend Living
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5A54]">
                  30–40 minutes signal-free from Wipro Circle, Nandana pairs 400, 666.66, and
                  1,000 sq. yd. orchard plots with private biophilic cottage options, a live Garden
                  Kitchen, and a dedicated private plunge pool experience.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/nandana"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1B3B2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#254F3A]"
                  >
                    Explore Nandana
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="tel:+919581919198"
                    className="inline-flex items-center rounded-lg border border-[#1B3B2B] px-5 py-3 text-sm font-semibold text-[#1B3B2B] hover:bg-white"
                  >
                    Call +91 95819 19198
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/nandana/footage/private-plunge-pool.jpg"
                  alt="Nandana 80/20 Weekend Cottage Estate"
                  className="aspect-[4/3] w-full rounded-xl object-cover shadow-md"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="register-interest"
          className="border-t border-slate-100 bg-[var(--onr-soft-bg)] py-16"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-sm border border-slate-200 bg-white p-8 sm:p-10">
              <span className="inline-block rounded-sm bg-[var(--onr-light-green)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--onr-nature-green)]">
                Private Garden Kitchen Preview
              </span>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-[var(--onr-dark-text)] sm:text-3xl">
                Request Weekend Estate Details
              </h2>
              <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
                Share your details to schedule a private family visit to Nandana or connect with our
                team at nandana@oneninerezo.com.
              </p>
              <EnquiryForm
                category="weekend_homes"
                projectName="Nandana"
                sourcePage="/weekend-homes"
                accentColor="#1B3B2B"
                submitLabel="Request Preview Details"
                disclaimerText="Promoter: One Nine Rezo Private Limited · Eadulapally, 7 km from Shadnagar · All pricing and configurations subject to final agreement and statutory approvals."
              />
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </div>
  );
}
