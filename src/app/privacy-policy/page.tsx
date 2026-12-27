import React from "react";
import { LegalDocument, legalMetadata } from "@/components/public/LegalDocument";

export const generateMetadata = () => legalMetadata("privacy");

export default function PrivacyPolicyPage() {
  return <LegalDocument which="privacy" />;
}
