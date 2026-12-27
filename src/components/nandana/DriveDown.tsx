import React from "react";
import { Photo } from "./Photo";
import { h3, wrap } from "./ui";

const LEGS = [
  { k: "drive-district", title: "Leave the towers", alt: "The city's office district at sunset" },
  { k: "drive-orr", title: "Out on the Ring Road", alt: "A car on the expressway" },
  { k: "drive-nh44", title: "South on NH-44", alt: "A car on the highway at golden hour" },
  { k: "drive-orchard", title: "Turn off. Four km to go.", alt: "A quiet road under trees" },
  { k: "gate", title: "You are here", alt: "The Nandana entry gateway" },
];

/** The road to the estate, one picture per leg. */
export function DriveDown() {
  return (
    <div data-cms-section="drive" className="bg-[#F8F8F4] py-10 sm:py-14">
      <div className={wrap}>
        <h3 className={h3}>The drive down</h3>
        <ol className="-mx-5 mt-6 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden">
          {LEGS.map((leg) => (
            <li key={leg.k} className="w-[68%] shrink-0 snap-start sm:w-[38%] lg:w-[31%]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl landscape:aspect-[16/10]">
                <Photo k={leg.k} alt={leg.alt} />
              </div>
              <p className="mt-2 text-[15px] font-semibold text-[#14231B]">{leg.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
