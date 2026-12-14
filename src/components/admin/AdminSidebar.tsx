"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  Palette,
  Search,
  Settings,
  Shapes,
  Type,
  Users,
  X,
} from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { hasPermission } from "@/lib/auth/rbac";
import type { Permission, UserProfile } from "@/types/cms";

interface AdminSidebarProps {
  profile: UserProfile;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  permission?: Permission;
  keywords?: string;
}

const NAV_GROUPS: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/admin", icon: LayoutDashboard, keywords: "home overview stats" },
    ],
  },
  {
    title: "Website Editor",
    items: [
      { label: "Homepage Studio", href: "/admin/homepage", icon: LayoutTemplate, permission: "content.edit", keywords: "edit homepage sections hero" },
      { label: "Pages Visual Studio", href: "/admin/pages", icon: FileText, permission: "content.edit", keywords: "pages landing legal about contact" },
      { label: "Projects & Nandana", href: "/admin/projects", icon: Building2, permission: "projects.edit", keywords: "projects nandana developments microsite" },
    ],
  },
  {
    title: "Design Studio",
    items: [
      { label: "Website Themes (26)", href: "/admin/themes", icon: Palette, permission: "settings.manage", keywords: "apply luxury theme colors style" },
      { label: "Fonts & Text (30+)", href: "/admin/typography", icon: Type, permission: "settings.manage", keywords: "change website font typography pairing" },
      { label: "Design Assets (155+)", href: "/admin/assets", icon: Shapes, permission: "content.edit", keywords: "assets canvas drag drop product card button" },
    ],
  },
  {
    title: "Media & Leads",
    items: [
      { label: "Media Library", href: "/admin/media", icon: ImageIcon, permission: "media.upload", keywords: "upload image photo video" },
      { label: "Enquiries & Leads", href: "/admin/enquiries", icon: Inbox, permission: "enquiries.view", keywords: "leads enquiries crm export" },
    ],
  },
  {
    title: "Settings",
    items: [
      { label: "Website Styles & Brand", href: "/admin/settings", icon: Settings, permission: "settings.manage", keywords: "brand navigation footer settings" },
      { label: "Domains & Microsites", href: "/admin/domains", icon: Globe, permission: "domains.manage", keywords: "domain subdomain custom" },
      { label: "SEO Content", href: "/admin/seo", icon: Search, permission: "seo.manage", keywords: "seo meta google" },
      { label: "Users & Team", href: "/admin/users", icon: Users, permission: "users.manage", keywords: "users permissions team" },
    ],
  },
];

export function AdminSidebar({ profile }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState("");

  async function handleSignOut() {
    if (!isSupabaseConfigured()) {
      await fetch("/api/auth/demo-login", { method: "DELETE" });
    } else {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <>
      {/* Mobile Header */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <Link href="/admin" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-onr-light.svg" alt="One Nine Rezo" className="h-7 w-auto" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--onr-secondary-text)]">
            CMS
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close CMS menu" : "Open CMS menu"}
          className="rounded-sm border border-slate-200 p-2 text-[var(--onr-dark-text)] hover:bg-slate-50"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <Link href="/admin" onClick={() => setMobileOpen(false)} className="block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo-onr-light.svg" alt="One Nine Rezo" className="h-8 w-auto" />
            </Link>
            <div className="mt-2 text-[11px] font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
              CMS Control Panel
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close CMS menu"
            className="rounded-sm p-1 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Smart Universal Search */}
        <div className="border-b border-slate-100 px-3 py-2.5">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder="Search tools, themes, fonts..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2 text-xs outline-none focus:border-[var(--onr-deep-blue)] focus:bg-white"
            />
          </div>
        </div>

        <nav className="flex-1 space-y-4 overflow-y-auto p-3">
          {NAV_GROUPS.map((group) => {
            const q = quickSearch.trim().toLowerCase();
            const visibleItems = group.items.filter((item) => {
              if (item.permission && !hasPermission(profile.role, item.permission)) return false;
              if (!q) return true;
              return (
                item.label.toLowerCase().includes(q) ||
                (item.keywords && item.keywords.includes(q))
              );
            });
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.title}>
                <div className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {group.title}
                </div>
                <div className="space-y-0.5">
                  {visibleItems.map((item) => {
                    const active =
                      item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                          active
                            ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
                            : "text-[var(--onr-secondary-text)] hover:bg-slate-50 hover:text-[var(--onr-dark-text)]"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4 text-xs">
          <div className="mb-3">
            <div className="truncate font-semibold text-[var(--onr-dark-text)]">
              {profile.full_name || profile.email}
            </div>
            <div className="mt-0.5 uppercase tracking-wider text-[10px] text-[var(--onr-deep-blue)]">
              {profile.role.replace("_", " ")}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 rounded-sm border border-slate-200 px-3 py-1.5 text-[var(--onr-dark-text)] hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Live Website
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-2 rounded-sm border border-slate-200 px-3 py-1.5 text-left text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
