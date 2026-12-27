import React, { Suspense } from "react";
import { getGlobalSettings, getProjects } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { PortfolioGrid } from "@/components/public/PortfolioGrid";
import { PageThemeScope } from "@/components/public/PageThemeScope";
import { PageTitleBar } from "@/components/public/PageTitleBar";

export const metadata = {
  title: "Developments & Projects",
  description:
    "Explore residential developments, weekend-home concepts, farmland communities, and partner projects associated with One Nine Rezo.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsListingPage() {
  const [settings, projects] = await Promise.all([getGlobalSettings(), getProjects(true)]);

  return (
    <PageThemeScope settings={settings} pageKey="projects">
      <div className="flex min-h-screen flex-col">
        <Navbar settings={settings} />
        <main className="flex-1">
          <PageTitleBar
            settings={settings}
            eyebrow="Portfolio"
            headline="Spaces. Communities. Possibilities."
            description="One Nine Rezo concentrates its planning and execution capabilities on a select portfolio of residential and nature-connected developments—stating our exact role plainly on every project."
          />

          <section className="py-16">
            <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-8">
              <Suspense fallback={null}>
                <PortfolioGrid projects={projects} initialLimit={0} />
              </Suspense>
            </div>
          </section>
        </main>
        <Footer settings={settings} />
      </div>
    </PageThemeScope>
  );
}
