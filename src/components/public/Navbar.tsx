import React from "react";
import { getSiteChrome } from "@/lib/site-content/store";
import { NavbarView } from "./NavbarView";
import type { GlobalSettings } from "@/types/cms";

/** The header, with the wording the team keeps under "Website text & photos". */
export async function Navbar({ settings }: { settings: GlobalSettings }) {
  const { header } = await getSiteChrome();
  return <NavbarView settings={settings} header={header} />;
}
