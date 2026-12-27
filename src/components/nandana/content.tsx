"use client";

import React, { createContext, useContext } from "react";
import { NANDANA_CONTENT, type NandanaContent } from "@/lib/site-content/areas/nandana";

/** The words and pictures of the page, as the team last saved them in the CMS. */
const Content = createContext<NandanaContent>(NANDANA_CONTENT);

export function NandanaContentProvider({
  content,
  children,
}: {
  content: NandanaContent;
  children: React.ReactNode;
}) {
  return <Content.Provider value={content}>{children}</Content.Provider>;
}

export const useNandanaContent = () => useContext(Content);
