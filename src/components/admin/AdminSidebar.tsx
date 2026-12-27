"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  ChevronDown,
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
  PenLine,
  Search,
  Settings,
  Shapes,
  Type,
  Users,
  X,
} from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { hasPermission } from "@/lib/auth/rbac";
import { roleLabel } from "@/lib/admin/format";
import type { Permission, UserProfile } from "@/types/cms";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  permission?: Permission;
}

const MAIN: NavItem[] = [
  { label: "Home", href: "/admin", icon: LayoutDashboard },
  { label: "Enquiries", href: "/admin/enquiries", icon: Inbox, permission: "enquiries.view" },
];

const WEBSITE: NavItem[] = [
  { label: "Website text & photos", href: "/admin/content", icon: PenLine, permission: "content.edit" },
  { label: "Home page layout", href: "/admin/homepage", icon: LayoutTemplate, permission: "content.edit" },
  { label: "Projects", href: "/admin/projects", icon: Building2, permission: "projects.edit" },
  { label: "Pages", href: "/admin/pages", icon: FileText, permission: "content.edit" },
  { label: "Photos & files", href: "/admin/media", icon: ImageIcon, permission: "media.upload" },
];

const SETTINGS: NavItem[] = [
  { label: "Brand & contacts", href: "/admin/settings", icon: Settings, permission: "settings.manage" },
  { label: "Google search", href: "/admin/seo", icon: Search, permission: "seo.manage" },
  { label: "Team", href: "/admin/users", icon: Users, permission: "users.manage" },
];

/** Tools that change the look of the whole site. Kept out of the way of daily work. */
const ADVANCED: NavItem[] = [
  { label: "Themes", href: "/admin/themes", icon: Palette, permission: "settings.manage" },
  { label: "Fonts", href: "/admin/typography", icon: Type, permission: "settings.manage" },
  { label: "Design blocks", href: "/admin/assets", icon: Shapes, permission: "content.edit" },
  { label: "Domains", href: "/admin/domains", icon: Globe, permission: "domains.manage" },
];

const isActive = (pathname: string, href: string) =>
  href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

export function AdminSidebar({ profile, newEnquiries = 0 }: { profile: UserProfile; newEnquiries?: number }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const inAdvanced = ADVANCED.some((item) => isActive(pathname, item.href));
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const allowed = (items: NavItem[]) =>
    items.filter((item) => !item.permission || hasPermission(profile.role, item.permission));
  const current = [...MAIN, ...WEBSITE, ...SETTINGS, ...ADVANCED].find((item) => isActive(pathname, item.href));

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

  function renderItems(items: NavItem[]) {
    return allowed(items).map((item) => {
      const active = isActive(pathname, item.href);
      const Icon = item.icon;
      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setMobileOpen(false)}
          aria-current={active ? "page" : undefined}
          className={`flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            active
              ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
              : "text-[var(--onr-secondary-text)] hover:bg-slate-50 hover:text-[var(--onr-dark-text)]"
          }`}
        >
          <Icon className="h-4 w-4 shrink-0" />
          <span className="flex-1">{item.label}</span>
          {item.href === "/admin/enquiries" && newEnquiries > 0 && (
            <span className="rounded-full bg-[var(--onr-deep-blue)] px-2 py-0.5 text-xs font-semibold text-white">
              {newEnquiries}
              <span className="sr-only"> new</span>
            </span>
          )}
        </Link>
      );
    });
  }

  const groupTitle = "px-3 pb-1 pt-5 text-xs font-semibold text-slate-500";

  return (
    <>
      {/* Phone header */}
      <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white px-3 py-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[var(--onr-dark-text)] hover:bg-slate-50"
        >
          <Menu className="h-5 w-5" />
          {newEnquiries > 0 && (
            <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--onr-deep-blue)]" />
          )}
        </button>
        <span className="flex-1 text-base font-semibold text-[var(--onr-dark-text)]">{current?.label || "CMS"}</span>
        <Link href="/admin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-onr-light.svg" alt="One Nine Rezo" className="h-7 w-auto" />
        </Link>
      </div>

      {mobileOpen && <div className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:visible lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-60 lg:translate-x-0 ${
          mobileOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <Link href="/admin" onClick={() => setMobileOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-onr-light.svg" alt="One Nine Rezo" className="h-8 w-auto" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          <div className="space-y-0.5">{renderItems(MAIN)}</div>
          {allowed(WEBSITE).length > 0 && <div className={groupTitle}>Website</div>}
          <div className="space-y-0.5">{renderItems(WEBSITE)}</div>
          {allowed(SETTINGS).length > 0 && <div className={groupTitle}>Settings</div>}
          <div className="space-y-0.5">{renderItems(SETTINGS)}</div>
          {allowed(ADVANCED).length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setAdvancedOpen((open) => !open)}
                aria-expanded={advancedOpen || inAdvanced}
                className="mt-4 flex min-h-10 w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-50"
              >
                Design and advanced
                <ChevronDown className={`h-4 w-4 transition-transform ${advancedOpen || inAdvanced ? "rotate-180" : ""}`} />
              </button>
              {(advancedOpen || inAdvanced) && <div className="space-y-0.5">{renderItems(ADVANCED)}</div>}
            </>
          )}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <div className="px-3 pb-2">
            <div className="truncate text-sm font-semibold text-[var(--onr-dark-text)]">
              {profile.full_name || profile.email}
            </div>
            <div className="text-xs text-slate-500">{roleLabel(profile.role)}</div>
          </div>
          <Link
            href="/"
            target="_blank"
            className="flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--onr-secondary-text)] hover:bg-slate-50"
          >
            <ExternalLink className="h-4 w-4" />
            View website
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-[var(--onr-secondary-text)] hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
