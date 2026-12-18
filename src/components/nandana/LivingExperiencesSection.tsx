"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";

interface LivingExperience {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  image: string;
}

const EXPERIENCES: LivingExperience[] = [
  {
    id: "children",
    tab: "1. Screen-Free Childhood",
    eyebrow: "Barefoot & Outdoors",
    title: "Children running on wet grass instead of scrolling on couches.",
    description:
      "Inside 60 compound-walled acres, kids cycle along 7 themed canopy lanes, play Box Cricket on a 90'×100' turf, and explore real mango and guava orchards.",
    detail: "Box Cricket (90'×100') · Pickleball (34'×56') · Kids Play Park & Skating Rink",
    image: "/media/nandana/sports-courts.jpg",
  },
  {
    id: "planting",
    tab: "2. Planting Your Own Earth",
    eyebrow: "800 Sq. Yd. Open Living Soil",
    title: "Plant saplings with your family—tended Monday to Friday by our team.",
    description:
      "With 80% of every 1,000 sq. yd. plot preserved as open living soil, you grow heirloom tomatoes, mango trees, and kitchen herbs without weekday maintenance stress.",
    detail: "1,585+ Avenue Trees · 2,487 Entry Shrubs · Dedicated Estate Care Team",
    image: "/media/nandana/single-plot-1000-concept.jpg",
  },
  {
    id: "parents",
    tab: "3. Parents' Slow Mornings",
    eyebrow: "6:30 AM Porch Light",
    title: "Filter coffee on a shaded veranda under 1,585+ mature trees.",
    description:
      "Wake up to birdsong instead of ORR traffic. Walk the Barefoot Trail, pause under the preserved Heritage Banyan node, and breathe unfiltered countryside air.",
    detail: "Barefoot Walk · Heritage Banyan Focal Node · Rainwater Harvesting Lanes",
    image: "/media/nandana/canopy-house.jpg",
  },
  {
    id: "water",
    tab: "4. Bio-Pool & Sunset Plunge",
    eyebrow: "Private & Clubhouse Water",
    title: "Afternoon swims in the clubhouse bio-pool or your private plunge pool.",
    description:
      "Pair the 10,000–11,860 sq. ft. Clubhouse swimming pool and kids bio-pool with an optional private biophilic plunge pool steps from your veranda.",
    detail: "36,000 Sq. Ft. Amenities Block · Lily Pond with Fountains · Private Plunge Pools",
    image: "/media/nandana/plunge-pool.jpg",
  },
  {
    id: "kitchen",
    tab: "5. Live Garden Kitchen",
    eyebrow: "Farm-to-Table Gatherings",
    title: "Harvest fresh greens and dine together at the Garden Kitchen Pavilion.",
    description:
      "Host Sunday lunches at the stone-and-teakwood Garden Kitchen or book the Open Dining & Banquet Hall for family milestones.",
    detail: "Live Garden Kitchen · Raised Organic Beds · Open Dining & Banquet Hall",
    image: "/media/nandana/garden-kitchen.jpg",
  },
  {
    id: "nri",
    tab: "6. NRI 2-Day Sanctuary",
    eyebrow: "Turnkey Hyderabad Anchor",
    title: "A ready family sanctuary every time you fly into RGIA Shamshabad.",
    description:
      "Just ~40–51 minutes from RGIA Airport—arrive to a maintained cottage, manicured orchard, and warm guest cottages when extended family visits.",
    detail: "~40–51 min from RGIA Airport · VIP Lounge & Guest Cottages · Zero-Headache Care",
    image: "/media/nandana/open-dining.jpg",
  },
];

export function LivingExperiencesSection() {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);
  const { scrollToBooking } = useNandanaExperience();
  const active = EXPERIENCES.find((e) => e.id === activeId) || EXPERIENCES[0];

  return (
    <section className="border-b border-[#E6D9D0] bg-[#F6F1EC] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] space-y-8 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B7A58]">
              Six Ways Life Feels Different Here
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
              We don&apos;t sell square yards. We give your family back its weekends.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4B5866]">
            Select any experience below to see what children, parents, gardeners, and visiting NRI
            families actually live at Nandana.
          </p>
        </div>

        {/* 6 Experience Tabs */}
        <div className="flex flex-wrap gap-2">
          {EXPERIENCES.map((exp) => {
            const isActive = exp.id === active.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setActiveId(exp.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? "border-[#1B7A58] bg-[#1B7A58] text-white"
                    : "border-[#E6D9D0] bg-white text-[#20272B] hover:border-[#1B7A58]"
                }`}
              >
                {exp.tab}
              </button>
            );
          })}
        </div>

        {/* Showcase Card */}
        <div className="grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-[#E6D9D0] bg-white lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.image}
              alt={active.title}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="space-y-4 p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold text-[#0B71A2]">{active.eyebrow}</p>
            <h3 className="font-[family-name:var(--font-exo2)] text-2xl font-semibold leading-snug text-[#20272B]">
              {active.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#4B5866]">{active.description}</p>
            <p className="rounded-lg border border-[#E6E8EB] bg-[#F6F7F9] px-3.5 py-2.5 text-xs font-medium text-[#20272B]">
              {active.detail}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={scrollToBooking}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B71A2] hover:underline"
              >
                <span>Walk This Experience This Weekend</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
