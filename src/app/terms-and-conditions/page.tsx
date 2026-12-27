import React from "react";
import { LegalDocument, legalMetadata } from "@/components/public/LegalDocument";

export const generateMetadata = () => legalMetadata("terms");

export default function TermsPage() {
  return <LegalDocument which="terms" />;
}
