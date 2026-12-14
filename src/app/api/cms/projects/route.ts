import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { DEFAULT_PROJECTS } from "@/lib/default-data";

export async function GET(request: NextRequest) {
  const auth = await requirePermission("projects.edit");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ projects: getDemoStore().projects });
  }
  const supabase = await createCmsSupabase();
  const syncDefaults = request.nextUrl.searchParams.get("sync") === "defaults";

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (!data || data.length === 0 || syncDefaults) {
    const existingSlugs = new Set((data || []).map((p: { slug: string }) => p.slug));
    const toInsert = DEFAULT_PROJECTS.filter((p) => !existingSlugs.has(p.slug));
    if (toInsert.length > 0) {
      await supabase.from("projects").upsert(toInsert, { onConflict: "slug" });
      const { data: refreshed } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });
      return NextResponse.json({ projects: refreshed || data || [] });
    }
  }

  return NextResponse.json({ projects: data });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("projects.create");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  if (!body.name || !body.slug) {
    return NextResponse.json({ error: "Project name and slug are required." }, { status: 400 });
  }

  // Mandatory relationship validation before publishing
  if (body.is_published && !body.relationship_type) {
    return NextResponse.json(
      {
        error:
          "You must select a project relationship (ONR Developed, ONR Promoted, or Third-Party Marketed) before publishing.",
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const cleanSlug = String(body.slug).toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const newProj = {
      ...body,
      id: `proj-${Date.now()}`,
      slug: cleanSlug,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store.projects.unshift(newProj);
    await recordAuditLog({
      userId: auth.profile.id,
      userEmail: auth.profile.email,
      action: "project.created",
      entityType: "project",
      entityId: newProj.id,
      details: { name: newProj.name, slug: newProj.slug },
    });
    return NextResponse.json({ project: newProj }, { status: 201 });
  }

  const supabase = await createCmsSupabase();
  const { data, error } = await supabase
    .from("projects")
    .insert({
      slug: String(body.slug).toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      name: body.name,
      category: body.category || "Residential Developments",
      status_label: body.status_label || "Upcoming",
      relationship_type: body.relationship_type || null,
      relationship_disclosure: body.relationship_disclosure || "",
      developer_name: body.developer_name || "",
      developer_details: body.developer_details || {},
      location: body.location || "",
      short_description: body.short_description || "",
      full_description: body.full_description || "",
      hero_config: body.hero_config || {},
      sections: body.sections || [],
      highlights: body.highlights || [],
      amenities: body.amenities || [],
      specifications: body.specifications || [],
      location_advantages: body.location_advantages || [],
      floor_plans: body.floor_plans || [],
      brochures: body.brochures || [],
      gallery: body.gallery || [],
      videos: body.videos || [],
      contact_details: body.contact_details || {},
      is_featured: Boolean(body.is_featured),
      is_published: Boolean(body.is_published),
      is_microsite_enabled: Boolean(body.is_microsite_enabled),
      microsite_branding: body.microsite_branding || {},
      updated_by: auth.profile.id,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "project.created",
    entityType: "project",
    entityId: data.id,
    details: { name: data.name, slug: data.slug, relationship: data.relationship_type },
  });

  return NextResponse.json({ project: data }, { status: 201 });
}
