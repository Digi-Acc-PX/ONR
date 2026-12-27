import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExplainerFilmModal } from "./ExplainerFilmModal";
import { btnPrimary, btnSecondary, h2, lead, sectionPad, wrap } from "./home-ui";

const FACTS = [
  { value: "60 Acres", label: "Master Estate" },
  { value: "1,000 sq. yd.", label: "Standard Plots" },
  { value: "₹12,499", label: "Launch Rate / sq. yd." },
  { value: "36,000 sft", label: "Amenities Block" },
];

export function NandanaSpotlightSection() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-12 lg:gap-12`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/nandana/hero-entrance.jpg"
          alt="Nandana 60-acre extended weekend villa community entrance by One Nine Rezo"
          loading="lazy"
          className="aspect-[16/10] w-full rounded-2xl object-cover lg:col-span-7"
        />

        <div className="lg:col-span-5">
          <h2 className={h2}>Nandana: 60-Acre Extended Weekend Villas</h2>
          <p className="mt-2 text-sm font-medium text-[var(--onr-deep-blue)]">Eadulapally, Shadnagar Corridor</p>
          <p className={`mt-4 ${lead}`}>
            Standard 1,000 sq. yd. plots where 80% stays living soil, avenue trees, and orchards while 20% holds your
            private 3BHK weekend villa — just ~55–63 minutes signal-free from Financial District &amp; Wipro Circle.
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 border-b border-[var(--onr-hairline)]">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col-reverse border-t border-[var(--onr-hairline)] py-3">
                <dt className="text-xs text-[var(--onr-secondary-text)]">{f.label}</dt>
                <dd className="font-heading text-xl font-semibold tabular-nums text-[var(--onr-dark-text)]">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/nandana" className={btnPrimary}>
              Explore Nandana
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ExplainerFilmModal buttonLabel="Watch Film" buttonClassName={btnSecondary} />
          </div>
        </div>
      </div>
    </section>
  );
}
