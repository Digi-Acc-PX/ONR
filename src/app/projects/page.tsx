import React, { Suspense } from "react";
import { getGlobalSettings, getProjects } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { DevelopmentsGrid } from "@/components/public/DevelopmentsGrid";
import { PageThemeScope } from "@/components/public/PageThemeScope";
import { PageTitleBar } from "@/components/public/PageTitleBar";
import { getDevelopmentsContent } from "@/lib/site-content/store";

export async function generateMetadata() {
  const { search } = await getDevelopmentsContent();
  return { title: search.pageTitle, description: search.summary };
}

export const dynamic = "force-dynamic";

export default async function ProjectsListingPage() {
  const [settings, projects, { hero }] = await Promise.all([
    getGlobalSettings(),
    getProjects(true),
    getDevelopmentsContent(),
  ]);

  return (
    <PageThemeScope settings={settings} pageKey="projects">
      <div className="flex min-h-screen flex-col">
        <Navbar settings={settings} />
        <main className="flex-1">
          <PageTitleBar
            settings={settings}
            eyebrow={hero.eyebrow}
            headline={hero.headline}
            description={hero.text}
          />

          <section className="py-16">
            <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-8">
              <Suspense fallback={null}>
                <DevelopmentsGrid projects={projects} initialLimit={0} />
              </Suspense>
            </div>
          </section>
        </main>
        <Footer settings={settings} />
      </div>
    </PageThemeScope>
  );
}
