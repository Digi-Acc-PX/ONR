import type { Project } from "@/types/cms";

/**
 * The newest PDF under Projects, Nandana, Brochures. Empty until the team adds one.
 * Only web addresses count, so nothing typed there can run as a script.
 */
export function brochureLink(project?: Project | null): string {
  const url =
    [...(project?.brochures || [])]
      .reverse()
      .map((file) => file.url?.trim() || "")
      .find((link) => /^(https?:\/\/|\/(?!\/)|data:application\/pdf)/i.test(link)) || "";
  // Storage can be asked to hand the file over as a download with a proper name.
  return url.includes("/storage/v1/object/public/") && !url.includes("?")
    ? `${url}?download=Nandana-Brochure-One-Nine-Rezo.pdf`
    : url;
}
