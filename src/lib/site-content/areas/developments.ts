/*
 * The Developments page: wording that ships with the code. The projects in the
 * main list are edited under "Projects"; the delivered ones are kept here.
 */

import { DELIVERED_PROJECTS } from "@/lib/content/archive";

export const DEVELOPMENTS_OWN = {
  search: {
    pageTitle: "Developments & Projects",
    summary:
      "Explore residential developments, weekend-home concepts, farmland communities, and partner projects associated with One Nine Rezo.",
  },
  hero: {
    eyebrow: "Portfolio",
    headline: "Spaces. Communities. Possibilities.",
    text: "One Nine Rezo concentrates its planning and execution capabilities on a select portfolio of residential and nature-connected developments—stating our exact role plainly on every project.",
  },
  list: {
    cardButton: "View Development",
    completedHeading: "Completed projects",
    emptyMessage: "No developments are currently listed under “{filter}”.",
  },
  delivered: {
    openButton: "View Completed & Delivered Projects ({total})",
    heading: "Delivered Track Record",
    countLine: "{shown} of {total} completed & sold out developments across Hyderabad",
    soldBadge: "Sold Out",
    cardLine: "Delivered — View Gallery",
    largeBadge: "Delivered & Sold Out",
    backButton: "Back to Grid",
    closeButton: "Close",
    enquireButton: "Enquire Upcoming Launches",
    projects: DELIVERED_PROJECTS.map(({ name, area, type, size, image }) => ({
      name,
      area,
      type,
      size,
      photo: image ?? "",
    })),
  },
};

export type DevelopmentsOwn = typeof DEVELOPMENTS_OWN;
