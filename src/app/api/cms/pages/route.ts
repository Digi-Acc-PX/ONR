import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { syncCodeToCms } from "@/lib/cms/sync-engine";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { DEFAULT_PAGES } from "@/lib/default-data";

/** The rows behind "Website text & photos" are not pages. */
const onlyPages = <T>(rows: T[] | null): T[] =>
  (rows || []).filter((row) => (row as { page_type?: string }).page_type !== "site_content");

export async function GET() {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ pages: onlyPages(getDemoStore().pages) });
  }
  const supabase = await createCmsSupabase();
  await syncCodeToCms(false);

  const { data, error } = await supabase
    .from("pages")
    .select("*")
    .order("is_system_page", { ascending: false })
    .order("title", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (!data || data.length === 0) {
    const existingSlugs = new Set((data || []).map((p: { slug: string }) => p.slug));
    const toInsert = DEFAULT_PAGES.filter((p) => !existingSlugs.has(p.slug)).map((p) => {
      const { id, ...rest } = p;
      void id;
      return rest;
    });
    if (toInsert.length > 0) {
      await supabase.from("pages").upsert(toInsert, { onConflict: "slug" });
      const { data: refreshed } = await supabase
        .from("pages")
        .select("*")
        .order("is_system_page", { ascending: false })
        .order("title", { ascending: true });
      return NextResponse.json({ pages: onlyPages(refreshed || data || []) });
    }
  }

  const rows = (data || []) as Array<{
    id: string;
    slug: string;
    sections?: Array<{ id?: string }>;
  }>;

  // Auto-upgrade legacy seeded "about" row (about-1 / about-2) to editable Vision & Founder blocks
  const legacyAbout = rows.find(
    (p) =>
      p.slug === "about" &&
      Array.isArray(p.sections) &&
      !p.sections.some((s) => s.id === "about-leadership") &&
      (p.sections.length === 0 || p.sections.some((s) => s.id === "about-1" || s.id === "about-2"))
  );
  if (legacyAbout) {
    const defaultAbout = DEFAULT_PAGES.find((p) => p.slug === "about");
    if (defaultAbout) {
      await supabase
        .from("pages")
        .update({
          hero_config: defaultAbout.hero_config,
          sections: defaultAbout.sections,
          updated_at: new Date().toISOString(),
        })
        .eq("id", legacyAbout.id);
      const { data: migrated } = await supabase
        .from("pages")
        .select("*")
        .order("is_system_page", { ascending: false })
        .order("title", { ascending: true });
      return NextResponse.json({ pages: onlyPages(migrated || data) });
    }
  }

  return NextResponse.json({ pages: onlyPages(data) });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  if (!body.title || !body.slug) {
    return NextResponse.json({ error: "Title and slug are required." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const newPage = {
      id: `page-${Date.now()}`,
      slug: String(body.slug).toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      title: body.title,
      page_type: body.page_type || "landing",
      hero_config: body.hero_config || {},
      sections: body.sections || [],
      is_published: Boolean(body.is_published),
      is_system_page: false,
      updated_at: new Date().toISOString(),
    };
    store.pages.push(newPage);
    return NextResponse.json({ page: newPage }, { status: 201 });
  }

  const supabase = await createCmsSupabase();
  const { data, error } = await supabase
    .from("pages")
    .insert({
      slug: String(body.slug).toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      title: body.title,
      page_type: body.page_type || "landing",
      hero_config: body.hero_config || {},
      sections: body.sections || [],
      is_published: Boolean(body.is_published),
      is_system_page: false,
      updated_by: auth.profile.id,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "page.created",
    entityType: "page",
    entityId: data.id,
    details: { slug: data.slug, title: data.title },
  });

  return NextResponse.json({ page: data }, { status: 201 });
}
