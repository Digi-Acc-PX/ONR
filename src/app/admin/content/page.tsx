import React from "react";
import { redirect } from "next/navigation";
import { ContentEditor } from "@/components/admin/content/ContentEditor";
import { AREA_INFO } from "@/components/admin/content/labels";
import { requirePermission } from "@/lib/auth/permissions";
import { hasPermission } from "@/lib/auth/rbac";
import { areaPermission, isContentArea } from "@/lib/site-content/store";

export default async function WebsiteTextPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) redirect("/admin");
  const role = auth.profile.role;
  const allowed = AREA_INFO.filter((a) => isContentArea(a.id) && hasPermission(role, areaPermission(a.id)));
  const { page } = await searchParams;
  const area = allowed.find((a) => a.id === page) ?? allowed[0];

  // Plain links, so the browser warns before unsaved changes are left behind.
  const tabs = (
    <nav aria-label="Which part of the website" className="flex gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white p-1">
      {allowed.map((a) => (
        <a
          key={a.id}
          href={`/admin/content?page=${a.id}`}
          aria-current={a.id === area.id ? "page" : undefined}
          className={`flex min-h-10 flex-1 items-center justify-center whitespace-nowrap rounded-md px-3 text-sm font-medium ${
            a.id === area.id ? "bg-[var(--onr-deep-blue)] text-white" : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          {a.name}
        </a>
      ))}
    </nav>
  );

  return <ContentEditor key={area.id} area={area} tabs={tabs} />;
}
