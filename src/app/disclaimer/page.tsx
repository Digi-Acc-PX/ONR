import React from "react";
import { LegalDocument, legalMetadata } from "@/components/public/LegalDocument";

export const generateMetadata = () => legalMetadata("disclaimer");

export default function DisclaimerPage() {
  return <LegalDocument which="disclaimer" />;
}
