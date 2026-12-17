import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExplainerFilmModal } from "./ExplainerFilmModal";

export function NandanaSpotlightSection() {
  return (
    <section className="border-y border-[var(--onr-hairline)] bg-[#F6F1EC] py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E6D9D0] bg-[#20272B]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/nandana/hero-entrance.jpg"
              alt="Nandana 60-acre extended weekend villa community entrance by One Nine Rezo"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <p className="text-sm font-medium text-[#1B7A58]">
            Flagship Community · Eadulapally, Shadnagar Corridor
          </p>
          <h2 className="font-[family-name:var(--font-exo2)] text-3xl font-semibold leading-tight text-[#20272B] sm:text-4xl">
            Nandana: 60-Acre Extended Weekend Villas
          </h2>
          <p className="text-base leading-relaxed text-[#4B5866]">
            Standard 1,000 sq. yd. plots where 80% stays living soil, avenue trees, and orchards
            while 20% holds your private 3BHK weekend villa — just ~40–45 minutes signal-free from
            Financial District &amp; Wipro Circle.
          </p>

          <div className="grid grid-cols-2 gap-4 border-y border-[#E6D9D0] py-4 sm:grid-cols-4">
            <div>
              <div className="font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#20272B]">
                60 Acres
              </div>
              <div className="text-xs text-[#4B5866]">Master Estate</div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#20272B]">
                1,000 sq. yd.
              </div>
              <div className="text-xs text-[#4B5866]">Standard Plots</div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#20272B]">
                ₹12,499
              </div>
              <div className="text-xs text-[#4B5866]">Launch Rate / sq. yd.</div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-exo2)] text-lg font-semibold tabular-nums text-[#20272B]">
                36,000 sft
              </div>
              <div className="text-xs text-[#4B5866]">Amenities Block</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/nandana"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B71A2] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#12709D]"
            >
              <span>Explore Nandana</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ExplainerFilmModal
              buttonLabel="Watch Film"
              buttonClassName="inline-flex items-center gap-2 rounded-lg border border-[#0B71A2] bg-white px-5 py-3 text-sm font-medium text-[#0B71A2] transition-colors hover:bg-[#EEF4F9]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
