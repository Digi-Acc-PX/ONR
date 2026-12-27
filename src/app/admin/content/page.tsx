import React from "react";
import { redirect } from "next/navigation";
import { ContentEditor } from "@/components/admin/content/ContentEditor";
import { AREA_INFO } from "@/components/admin/content/labels";
import { requirePermission } from "@/lib/auth/permissions";

export default async function WebsiteTextPage() {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized) redirect("/admin");
  return <ContentEditor area={AREA_INFO[0]} />;
}
