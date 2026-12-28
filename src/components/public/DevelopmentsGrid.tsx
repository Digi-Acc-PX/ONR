import React from "react";
import { getDevelopmentsContent } from "@/lib/site-content/store";
import { PortfolioGrid } from "./PortfolioGrid";

/** The project grid with the team's wording and delivered projects, wherever it appears. */
export async function DevelopmentsGrid(props: Omit<React.ComponentProps<typeof PortfolioGrid>, "words" | "delivered">) {
  const { list, delivered } = await getDevelopmentsContent();
  return <PortfolioGrid {...props} words={list} delivered={delivered} />;
}
