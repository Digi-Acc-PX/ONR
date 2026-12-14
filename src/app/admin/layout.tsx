import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getCurrentUserProfile } from "@/lib/auth/permissions";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const pathname = headersList.get("x-invoke-path") || headersList.get("x-pathname") || "";
  const isLoginRoute = pathname.includes("/admin/login");

  const profile = await getCurrentUserProfile();

  if (!profile) {
    if (isLoginRoute) {
      // Allow /admin/login to render without redirect loop
      return <>{children}</>;
    }
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--onr-soft-bg)] lg:flex-row">
      <AdminSidebar profile={profile} />
      <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
