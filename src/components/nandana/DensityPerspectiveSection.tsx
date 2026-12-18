import React from "react";

export function DensityPerspectiveSection() {
  return (
    <section className="border-b border-[#E6D9D0] bg-[#F6F1EC] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] space-y-10 px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#1B7A58]">
            A Grounded Perspective on Value
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
            Why Families Rethink a ₹5 Cr City Villa Once They Walk 1,000 Sq. Yd. of Earth
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5866]">
            In West Hyderabad&apos;s high-density corridors, ₹4–5+ Cr often buys a narrow concrete
            footprint surrounded by 10 to 14 homes per acre. At Nandana&apos;s launch rate of{" "}
            <strong className="tabular-nums text-[#20272B]">₹12,499/sq. yd.</strong> (first 30
            plots), you start with genuine land scale and total freedom.
          </p>
        </div>

        {/* Visual Density Comparison */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E6E8EB] bg-white p-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#4B5866]">Typical City Gated Villa</span>
              <span className="font-[family-name:var(--font-exo2)] text-sm font-semibold tabular-nums text-[#20272B]">
                10–14+ Homes / Acre
              </span>
            </div>
            <div
              className="my-5 grid grid-cols-6 gap-2 rounded-lg border border-[#E6E8EB] bg-[#F6F7F9] p-4"
              aria-hidden="true"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-5 border border-[#8E9A94] bg-[#B8C2BD]" />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-[#4B5866]">
              Often ₹4–5+ Cr for ~250–320 sq. yd. of land, close neighbours, traffic queues, and
              minimal open soil for kids or gardens.
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1B7A58] bg-white p-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#1B7A58]">Nandana Weekend Sanctuary</span>
              <span className="font-[family-name:var(--font-exo2)] text-sm font-semibold tabular-nums text-[#1B7A58]">
                ~4 Cottages / Acre
              </span>
            </div>
            <div
              className="my-5 grid grid-cols-4 place-items-center gap-3 rounded-lg border border-[#E6D9D0] bg-[#EEF4EA] p-4"
              aria-hidden="true"
            >
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#1B7A58] bg-[#1B7A58]/10"
                >
                  <div className="h-3 w-3 bg-[#1B7A58]" />
                </div>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-[#20272B]">
              ~₹1.25 Cr for a 1,000 sq. yd. plot (or ~₹83.33 L for 666.66 sq. yd.) with 80% open
              earth, optional cottage built on your terms, and 60 acres of low-density breathing
              room.
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-xl border border-[#E6D9D0] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6D9D0] bg-[#F6F7F9] text-xs font-semibold text-[#4B5866]">
                <th className="px-5 py-4">What Matters to a Family</th>
                <th className="px-5 py-4">Typical ₹4–5+ Cr City Gated Villa</th>
                <th className="bg-[#EEF4EA] px-5 py-4 text-[#1B7A58]">
                  Nandana (1,000 Sq. Yd. Plot Example)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E8EB]">
              <tr>
                <td className="px-5 py-4 font-semibold text-[#20272B]">Entry Land Commitment</td>
                <td className="px-5 py-4 text-[#4B5866]">₹4 Cr to ₹6+ Cr upfront</td>
                <td className="bg-[#EEF4EA]/50 px-5 py-4 font-medium text-[#20272B]">
                  ~₹1.25 Cr plot only (₹12,499/sq. yd. first 30 plots; cottage optional &amp;
                  separate)
                </td>
              </tr>
              <tr>
                <td className="px-5 py-4 font-semibold text-[#20272B]">Density per Acre</td>
                <td className="px-5 py-4 text-[#4B5866]">Typically 10–14+ villas per acre</td>
                <td className="bg-[#EEF4EA]/50 px-5 py-4 font-medium text-[#20272B]">
                  Approx. 4 cottages per acre across 60 acres (~218–222 plots)
                </td>
              </tr>
              <tr>
                <td className="px-5 py-4 font-semibold text-[#20272B]">Open Soil &amp; Garden</td>
                <td className="px-5 py-4 text-[#4B5866]">Narrow setbacks &amp; paved driveways</td>
                <td className="bg-[#EEF4EA]/50 px-5 py-4 font-medium text-[#20272B]">
                  ~800 sq. yd. open earth for kitchen gardens, orchards, and barefoot lawns
                </td>
              </tr>
              <tr>
                <td className="px-5 py-4 font-semibold text-[#20272B]">Daily Rhythm</td>
                <td className="px-5 py-4 text-[#4B5866]">
                  City traffic, honking &amp; high-rise shadows
                </td>
                <td className="bg-[#EEF4EA]/50 px-5 py-4 font-medium text-[#20272B]">
                  Zero-traffic quiet, open sky, WFH calm—~55–63 min from Financial District
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
