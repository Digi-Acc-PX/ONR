import React from "react";
import type { Metadata } from "next";
import { getLegalContent } from "@/lib/site-content/store";
import type { LegalOwn } from "@/lib/site-content/areas/legal";
import { LegalPageLayout } from "./LegalPageLayout";
import { LegalText } from "./LegalText";

export async function legalMetadata(which: keyof LegalOwn): Promise<Metadata> {
  const page = (await getLegalContent())[which];
  return { title: page.title, description: page.summary };
}

export async function LegalDocument({ which }: { which: keyof LegalOwn }) {
  const page = (await getLegalContent())[which];
  return (
    <LegalPageLayout title={page.title} updated={page.updated}>
      <LegalText text={page.intro} />
      {page.sections.map((section, i) => (
        <React.Fragment key={i}>
          {section.heading && <h2>{section.heading}</h2>}
          <LegalText text={section.text} />
        </React.Fragment>
      ))}
    </LegalPageLayout>
  );
}
