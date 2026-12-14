import React from "react";
import { getGlobalSettings, getPageBySlug } from "@/lib/data/cms-queries";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BlockRenderer } from "./BlockRenderer";
import { PageThemeScope } from "./PageThemeScope";
import { PageTitleBar } from "./PageTitleBar";
import type { PageData } from "@/types/cms";

interface CorporatePageShellProps {
  slug: string;
  children?: React.ReactNode;
  heroBgClass?: string;
}

export async function CorporatePageShell({
  slug,
  children,
}: CorporatePageShellProps) {
  const [settings, page] = await Promise.all([getGlobalSettings(), getPageBySlug(slug)]);

  const pageData: PageData = page || {
    id: slug,
    slug,
    title: slug,
    page_type: "corporate",
    hero_config: { headline: slug },
    sections: [],
    is_published: true,
    is_system_page: true,
  };

  return (
    <PageThemeScope settings={settings} pageKey={slug}>
      <div className="flex min-h-screen flex-col">
        <Navbar settings={settings} />
        <main className="flex-1">
          <PageTitleBar
            settings={settings}
            eyebrow={pageData.hero_config?.eyebrow}
            headline={pageData.hero_config?.headline || pageData.title}
            description={pageData.hero_config?.description}
          />

          {pageData.sections && pageData.sections.length > 0 && (
            <BlockRenderer blocks={pageData.sections} sourcePage={`/${slug}`} />
          )}

          {children}
        </main>
        <Footer settings={settings} />
      </div>
    </PageThemeScope>
  );
}
