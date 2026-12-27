import React from "react";
import { getSiteChrome } from "@/lib/site-content/store";
import { ContactDockView } from "./ContactDockView";

export async function ContactDock() {
  const { footer } = await getSiteChrome();
  return <ContactDockView label={footer.floatingButton} />;
}
