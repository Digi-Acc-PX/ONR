"use client";

import React from "react";
import { useNandanaContent } from "./content";
import { Photo } from "./Photo";
import { h3, wrap } from "./ui";

/** The road to the estate, one picture per leg. */
export function DriveDown() {
  const { drive } = useNandanaContent();

  return (
    <div data-cms-section="drive" className="bg-[#F8F8F4] py-10 sm:py-14">
      <div className={wrap}>
        <h3 className={h3}>{drive.title}</h3>
        <ol className="-mx-5 mt-6 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden">
          {drive.stages.map((leg, i) => (
            <li key={i} className="w-[68%] shrink-0 snap-start sm:w-[38%] lg:w-[31%]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl landscape:aspect-[16/10]">
                <Photo k={leg.photo} alt={leg.photoDescription} />
              </div>
              <p className="mt-2 text-[15px] font-semibold text-[#14231B]">{leg.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
