import { NANDANA_CONTENT, type NandanaContent } from "./areas/nandana";
import type { Project } from "@/types/cms";

/** Pictures the site ships with do not count as something the team chose. */
const uploaded = (url?: string) => (url && !url.startsWith("/media/nandana/") ? url : "");

const OLD_HEADLINE = "When was the last time your family walked barefoot on real earth?";
const OLD_SUBHEADLINES = [
  "Clean morning air, barefoot soil, family picnics",
  "Meet Nandana — a 60-acre compound-walled estate",
];

/**
 * The defaults, plus anything already set on the Nandana project (headline, opening
 * picture, logo, planting pictures), so the editor shows exactly what visitors see.
 */
export function nandanaBase(project?: Project | null): NandanaContent {
  const base = structuredClone(NANDANA_CONTENT);
  if (!project) return base;

  const headline = project.hero_config?.headline?.trim();
  const oneLine = base.opening.headline.replace("\n", " ");
  if (headline && headline !== OLD_HEADLINE && headline !== oneLine) base.opening.headline = headline;

  const subheadline = project.hero_config?.subheadline?.trim();
  if (subheadline && !OLD_SUBHEADLINES.some((old) => subheadline.startsWith(old))) {
    base.opening.subheadline = subheadline;
  }

  base.opening.singlePhoto = uploaded(project.hero_config?.image);
  base.header.logo = project.microsite_branding?.logo_url || base.header.logo;

  [3, 4, 6].forEach((from, card) => {
    const url = uploaded(project.gallery?.[from]?.url);
    if (url) base.planting.cards[card].photo = url;
  });
  return base;
}
