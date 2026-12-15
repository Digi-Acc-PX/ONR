"use client";

import React from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

const SUPPRESSED_PREFIXES = [
  "/admin",
  "/nandana",
  "/contact",
  "/landowners",
  "/investors",
  "/projects/bollinenis-mycasa",
];

export function ReEnquiryEmbed() {
  const pathname = usePathname();
  if (SUPPRESSED_PREFIXES.some((prefix) => pathname?.startsWith(prefix))) {
    return null;
  }

  return (
    <>
      <Script
        src="https://re.productionx.in/capture.js"
        data-re-key="fc1d581e-ece3-4e72-a19e-4a6779361a59"
        strategy="afterInteractive"
      />
      {/* RE Enquiry Form Embed */}
      <div
        id="productionx-enquiry-form"
        data-connection-id="fc1d581e-ece3-4e72-a19e-4a6779361a59"
        data-project-id="5ec3a5c8-2279-4627-bccb-4aa3c09b88cc"
        data-title="Enquire Now"
        data-button="Schedule Site Visit"
      />
      <Script
        src="https://re.productionx.in/forms/embed.js"
        strategy="afterInteractive"
      />
    </>
  );
}
