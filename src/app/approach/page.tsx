import React from "react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { getApproachContent } from "@/lib/site-content/store";

export async function generateMetadata() {
  const { search } = await getApproachContent();
  return { title: search.pageTitle, ...(search.summary && { description: search.summary }) };
}

export default function ApproachPage() {
  return <CorporatePageShell slug="approach" />;
}
