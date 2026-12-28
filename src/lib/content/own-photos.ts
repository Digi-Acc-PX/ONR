import type { Project } from "@/types/cms";

const borrowed = (url?: string) => Boolean(url?.includes("/projects/mycasa/"));

/**
 * MyCasa's photographs once stood in on other projects. A visitor would take them for
 * that project, so they only ever show on MyCasa.
 */
export function withOwnPhotos<T extends Project | null>(project: T): T {
  if (!project || project.slug.includes("mycasa")) return project;
  const hero = project.hero_config;
  return {
    ...project,
    hero_config: hero && {
      ...hero,
      image: borrowed(hero.image) ? "" : hero.image,
      mobile_image: borrowed(hero.mobile_image) ? "" : hero.mobile_image,
    },
    gallery: project.gallery?.filter((photo) => !borrowed(photo.url)),
  };
}
