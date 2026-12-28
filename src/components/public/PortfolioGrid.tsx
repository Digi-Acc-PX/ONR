"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronDown, ChevronUp, Images, MapPin } from "lucide-react";
import type { Project } from "@/types/cms";
import { isCompletedProject } from "@/lib/content/completed";
import type { DevelopmentsOwn } from "@/lib/site-content/areas/developments";
import { RelationshipBadge } from "./RelationshipBadge";
import { SoldProjectsGallery } from "./SoldProjectsGallery";

interface PortfolioGridProps {
  projects: Project[];
  words: DevelopmentsOwn["list"];
  delivered: DevelopmentsOwn["delivered"];
  categories?: string[];
  showFilters?: boolean;
  initialLimit?: number;
  layoutVariant?: "grid" | "rows" | "bento" | "minimal";
}

const DEFAULT_CATEGORIES = [
  "All",
  "Residential Developments",
  "Weekend Homes",
];

export function PortfolioGrid({
  projects,
  words,
  delivered,
  categories = DEFAULT_CATEGORIES,
  showFilters = true,
  initialLimit = 2,
  layoutVariant = "grid",
}: PortfolioGridProps) {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState(
    urlCategory && categories.includes(urlCategory) ? urlCategory : "All"
  );
  const [expanded, setExpanded] = useState(false);
  const [soldGalleryOpen, setSoldGalleryOpen] = useState(false);

  useEffect(() => {
    if (urlCategory && categories.includes(urlCategory)) {
      setSelectedCategory(urlCategory);
    }
  }, [urlCategory, categories]);

  const activeProjects = projects.filter(
    (p) =>
      p.slug !== "onr-urban-residences-concept" &&
      p.slug !== "green-meadows-partnership"
  );

  const inCategory =
    selectedCategory === "All"
      ? activeProjects
      : activeProjects.filter((p) => p.category === selectedCategory);
  const filtered = inCategory.filter((p) => !isCompletedProject(p));
  const completed = inCategory.filter(isCompletedProject);

  const hasMore = Boolean(
    (initialLimit > 0 && filtered.length > initialLimit) || delivered.projects.length > 0
  );
  const visibleProjects =
    initialLimit > 0 && !expanded ? filtered.slice(0, initialLimit) : filtered;

  const gridClass =
    layoutVariant === "rows"
      ? "space-y-8"
      : layoutVariant === "bento"
        ? "grid grid-cols-1 gap-6 lg:grid-cols-2"
        : "grid grid-cols-1 gap-8 md:grid-cols-2";

  function renderCard(project: Project) {
    // Only this project's own photo. Until there is one, the company mark stands in.
    const heroImage = project.hero_config?.image || project.gallery?.[0]?.url || "";

    const isRow = layoutVariant === "rows";

    return (
      <article
        key={project.id}
        className={`onr-card group overflow-hidden rounded-xl transition-colors duration-200 hover:border-[var(--onr-deep-blue)] ${
          isRow ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
        }`}
      >
        <div
          className={`relative overflow-hidden bg-[var(--onr-soft-bg)] ${
            isRow ? "aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[260px]" : "aspect-[16/10] w-full"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImage || "/brand/ONR_Logo.png"}
            alt={heroImage ? project.name : ""}
            loading="lazy"
            className={heroImage ? "h-full w-full object-cover" : "absolute inset-0 m-auto h-24 w-1/2 object-contain opacity-30"}
          />
          <span
            className="absolute top-3 left-3 bg-[var(--onr-white)]/95 px-2.5 py-1 text-xs font-medium text-[var(--onr-deep-blue)]"
            style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
          >
            {project.status_label}
          </span>
        </div>

        <div className={`flex flex-1 flex-col p-6 ${isRow ? "lg:col-span-7 lg:p-8" : ""}`}>
          <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[var(--onr-secondary-text)]">
            <span className="font-medium text-[var(--onr-nature-green)]">
              {project.category}
            </span>
          </div>

          <h3 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)]">
            {project.name}
          </h3>

          {project.location && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--onr-secondary-text)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--onr-primary-blue)]" />
              {project.location}
            </p>
          )}

          <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
            {project.short_description}
          </p>

          <div className="mt-4">
            <RelationshipBadge
              relationshipType={project.relationship_type}
              developerName={project.developer_name}
            />
          </div>

          <div className="mt-5 border-t border-[var(--onr-hairline)] pt-4">
            <Link
              href={project.slug === "nandana" ? "/nandana" : `/projects/${project.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--onr-deep-blue)] transition-colors hover:text-[var(--onr-primary-blue)]"
            >
              {words.cardButton}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setExpanded(false);
                }}
                className={`border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                  active
                    ? "border-[var(--onr-deep-blue)] bg-[var(--onr-deep-blue)] text-white"
                    : "border-[var(--onr-hairline)] bg-[var(--onr-white)] text-[var(--onr-secondary-text)] hover:border-[var(--onr-primary-blue)] hover:text-[var(--onr-deep-blue)]"
                }`}
                style={{ borderRadius: "var(--onr-radius, 0.375rem)" }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {visibleProjects.length === 0 && completed.length > 0 ? null : visibleProjects.length === 0 ? (
        <div className="onr-card bg-[var(--onr-soft-bg)] p-10 text-center">
          <p className="text-sm text-[var(--onr-secondary-text)]">
            {words.emptyMessage.replace("{filter}", selectedCategory)}
          </p>
        </div>
      ) : (
        <div className={gridClass}>{visibleProjects.map(renderCard)}</div>
      )}

      {completed.length > 0 && (
        <section aria-labelledby="completed-projects" className="mt-14">
          <h2 id="completed-projects" className="font-heading mb-6 text-2xl font-semibold text-[var(--onr-dark-text)]">
            {words.completedHeading}
          </h2>
          <div className={gridClass}>{completed.map(renderCard)}</div>
        </section>
      )}

      {hasMore && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {delivered.projects.length > 0 && (
            <button
              type="button"
              onClick={() => setSoldGalleryOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--onr-deep-blue)] bg-[var(--onr-deep-blue)] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:opacity-90"
            >
              <Images className="h-4 w-4" />
              {delivered.openButton.replace("{total}", String(delivered.projects.length))}
            </button>
          )}
          {initialLimit > 0 && filtered.length > initialLimit && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--onr-hairline)] bg-[var(--onr-white)] px-5 py-2.5 text-xs font-medium text-[var(--onr-deep-blue)] transition-colors hover:bg-[var(--onr-light-blue)]"
            >
              {expanded ? (
                <>
                  Show Fewer <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Show More Active ({filtered.length - initialLimit}) <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          )}
        </div>
      )}

      {soldGalleryOpen && (
        <SoldProjectsGallery
          words={delivered}
          onClose={() => setSoldGalleryOpen(false)}
        />
      )}
    </div>
  );
}
