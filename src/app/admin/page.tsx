import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Building2, ChevronRight, FileText, Image as ImageIcon, LayoutTemplate, MessageCircle, Phone } from "lucide-react";
import { getCurrentUserProfile } from "@/lib/auth/permissions";
import { hasPermission } from "@/lib/auth/rbac";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { CmsSyncPanel } from "@/components/admin/CmsSyncPanel";
import { PageHeader, btnSecondary, card } from "@/components/admin/ui";
import { activityLabel, categoryLabel, formatDateTime, telHref, whatsAppHref } from "@/lib/admin/format";
import type { Permission } from "@/types/cms";

export const dynamic = "force-dynamic";

interface Lead {
  id: string;
  name: string;
  phone: string;
  status: string;
  enquiry_category: string;
  project_name?: string | null;
  created_at: string;
}

export default async function AdminDashboardPage() {
  const profile = await getCurrentUserProfile();
  if (!profile) {
    redirect("/admin/login");
  }
  const can = (permission: Permission) => hasPermission(profile.role, permission);

  let projects: Array<{ id: string; is_published: boolean }> = [];
  let newLeads: Lead[] = [];
  let newCount = 0;
  let logs: Array<{ id: string; action: string; user_email: string; created_at: string }> = [];

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    projects = store.projects;
    const fresh = store.enquiries.filter((e) => e.status === "New");
    newLeads = fresh.slice(0, 5);
    newCount = fresh.length;
    logs = store.auditLogs.slice(0, 8);
  } else {
    const supabase = await createCmsSupabase();
    const [projectRes, leadRes, logRes] = await Promise.all([
      supabase.from("projects").select("id, is_published"),
      supabase
        .from("enquiries")
        .select("id, name, phone, status, enquiry_category, project_name, created_at", { count: "exact" })
        .eq("status", "New")
        .order("created_at", { ascending: false })
        .limit(5),
      supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(8),
    ]);
    projects = projectRes.data || [];
    newLeads = (leadRes.data || []) as Lead[];
    newCount = leadRes.count || 0;
    logs = logRes.data || [];
  }

  const live = projects.filter((p) => p.is_published).length;
  const drafts = projects.length - live;

  const editors = [
    {
      href: "/admin/content?page=home",
      icon: LayoutTemplate,
      title: "Home page",
      text: "Every word and photo",
      permission: "content.edit" as Permission,
    },
    {
      href: "/admin/projects",
      icon: Building2,
      title: "Projects",
      text: `${live} live${drafts ? `, ${drafts} draft` : ""}. Details, photos and plans`,
      permission: "projects.edit" as Permission,
    },
    {
      href: "/admin/pages",
      icon: FileText,
      title: "Pages",
      text: "About, Contact, Investors and legal pages",
      permission: "content.edit" as Permission,
    },
    {
      href: "/admin/media",
      icon: ImageIcon,
      title: "Photos & files",
      text: "Upload photos, videos and brochures",
      permission: "media.upload" as Permission,
    },
  ].filter((editor) => can(editor.permission));

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <PageHeader title="Home">
        <Link href="/" target="_blank" className={btnSecondary}>
          View website
        </Link>
      </PageHeader>

      {can("enquiries.view") && (
        <section aria-labelledby="new-enquiries">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="new-enquiries" className="font-heading text-lg font-semibold text-[var(--onr-dark-text)]">
              New enquiries{newCount > 0 ? ` (${newCount})` : ""}
            </h2>
            <Link href="/admin/enquiries" className="text-sm font-semibold text-[var(--onr-deep-blue)] hover:underline">
              All enquiries
            </Link>
          </div>
          {newLeads.length === 0 ? (
            <p className={`mt-3 p-5 text-sm text-[var(--onr-secondary-text)] ${card}`}>
              No new enquiries. New ones appear here as soon as someone fills in a form.
            </p>
          ) : (
            <ul className={`mt-3 divide-y divide-slate-100 ${card}`}>
              {newLeads.map((lead) => {
                const whatsApp = whatsAppHref(lead.phone || "");
                return (
                  <li key={lead.id} className="flex flex-wrap items-center gap-3 p-4">
                    <Link href={`/admin/enquiries?id=${lead.id}`} className="min-w-0 flex-1 basis-48">
                      <span className="block truncate text-base font-semibold text-[var(--onr-dark-text)]">
                        {lead.name}
                      </span>
                      <span className="block text-sm text-[var(--onr-secondary-text)]">
                        {lead.project_name || categoryLabel(lead.enquiry_category)} · {formatDateTime(lead.created_at)}
                      </span>
                    </Link>
                    {lead.phone && (
                      <a href={telHref(lead.phone)} className={btnSecondary}>
                        <Phone className="h-4 w-4" /> Call
                      </a>
                    )}
                    {whatsApp && (
                      <a href={whatsApp} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}

      {editors.length > 0 && (
        <section aria-labelledby="update-site">
          <h2 id="update-site" className="font-heading text-lg font-semibold text-[var(--onr-dark-text)]">
            Update your website
          </h2>
          <ul className={`mt-3 grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0 ${card}`}>
            {editors.map((editor) => {
              const Icon = editor.icon;
              return (
                <li key={editor.href}>
                  <Link href={editor.href} className="flex items-center gap-4 rounded-xl p-4 hover:bg-slate-50">
                    <Icon className="h-5 w-5 shrink-0 text-[var(--onr-deep-blue)]" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold text-[var(--onr-dark-text)]">{editor.title}</span>
                      <span className="block text-sm text-[var(--onr-secondary-text)]">{editor.text}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {logs.length > 0 && (
        <details className={card}>
          <summary className="cursor-pointer p-4 text-sm font-semibold text-[var(--onr-dark-text)]">
            Recent changes
          </summary>
          <ul className="divide-y divide-slate-100 border-t border-slate-100 px-4">
            {logs.map((log) => (
              <li key={log.id} className="flex flex-wrap justify-between gap-x-4 py-2.5 text-sm">
                <span className="text-[var(--onr-dark-text)]">{activityLabel(log.action)}</span>
                <span className="text-slate-500">
                  {log.user_email} · {formatDateTime(log.created_at)}
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}

      {can("settings.manage") && (
        <details className={card}>
          <summary className="cursor-pointer p-4 text-sm font-semibold text-[var(--onr-dark-text)]">
            Advanced: restore original content
          </summary>
          <div className="border-t border-slate-100 p-4">
            <CmsSyncPanel />
          </div>
        </details>
      )}
    </div>
  );
}
