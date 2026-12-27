import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { InteractiveLayoutAndMap } from "@/components/nandana/InteractiveLayoutAndMap";

export const metadata: Metadata = {
  title: "Nandana Interactive Connectivity Map | One Nine Rezo",
  description:
    "Explore verified drive times and landmarks around Nandana at Eadulapally, Nandigama Mandal, Ranga Reddy — NH-44, Symbiosis University, Shadnagar, Kanha Shanti Vanam, RGIA Airport, and Financial District.",
};

export default function NandanaMapPage() {
  return (
    <div className="min-h-screen bg-[#F6F1EC] text-[#20272B]">
      <header className="border-b border-[#E6D9D0] bg-white px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-[1560px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link
              href="/nandana"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B71A2] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Nandana
            </Link>
            <Image
              src="/media/nandana/nandana-logo.png"
              alt="NANDANA by One Nine Rezo"
              width={144}
              height={40}
              unoptimized
              className="h-10 w-auto object-contain"
            />
          </div>

          <a
            href="https://wa.me/919581919198?text=Hi%20One%20Nine%20Rezo%20team%2C%20I%20viewed%20the%20Nandana%20map%20and%20would%20like%20to%20book%20a%20site%20visit."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B71A2] px-4 py-2 text-xs font-medium text-white hover:bg-[#12709D]"
          >
            Book Weekend Site Visit <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1560px] px-4 py-10 sm:px-6 lg:py-14">
        <InteractiveLayoutAndMap />
      </main>
    </div>
  );
}
