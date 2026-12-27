import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentAuthUser, getCurrentUserProfile } from "@/lib/auth/permissions";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { hasPermission } from "@/lib/auth/rbac";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";

export const dynamic = "force-dynamic";

/** Count shown beside "Enquiries" in the menu. */
async function countNewEnquiries(): Promise<number> {
  if (!isSupabaseConfigured()) {
    return getDemoStore().enquiries.filter((e) => e.status === "New").length;
  }
  const supabase = await createCmsSupabase();
  const { count } = await supabase
    .from("enquiries")
    .select("id", { count: "exact", head: true })
    .eq("status", "New");
  return count || 0;
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const pathname = headersList.get("x-invoke-path") || headersList.get("x-pathname") || "";
  const isLoginRoute = pathname.includes("/admin/login");

  const profile = await getCurrentUserProfile();

  if (!profile) {
    if (isLoginRoute) {
      return <>{children}</>;
    }

    // Prevent redirect loop if Supabase Auth session exists but user_profiles row is missing/inactive
    const authUser = await getCurrentAuthUser();
    if (authUser) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#070B14] px-4 text-slate-100">
          <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-8 text-center">
            <h1 className="font-heading text-xl font-semibold text-white">
              Access Not Assigned Yet
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              You are signed in as <strong className="text-slate-200">{authUser.email}</strong>,
              but your team role has not been activated yet. Please contact{" "}
              <span className="text-[#78B5E8]">info@oneninerezo.com</span>.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href="/admin/login"
                className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
              >
                Back to Login
              </Link>
              <Link
                href="/"
                className="rounded-lg bg-[#24547A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2d6796]"
              >
                Return to Site
              </Link>
            </div>
          </div>
        </div>
      );
    }

    redirect("/admin/login");
  }

  const newEnquiries = hasPermission(profile.role, "enquiries.view") ? await countNewEnquiries() : 0;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--onr-soft-bg)] lg:flex-row">
      <AdminSidebar profile={profile} newEnquiries={newEnquiries} />
      <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
