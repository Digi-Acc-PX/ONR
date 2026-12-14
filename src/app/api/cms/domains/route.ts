import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";

export async function GET() {
  const auth = await requirePermission("domains.manage");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ domains: getDemoStore().domains });
  }
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("domains")
    .select("*, project:projects(id, name, slug, is_microsite_enabled)")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ domains: data });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("domains.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  if (!body.domain || !body.project_id) {
    return NextResponse.json({ error: "Domain and project_id are required." }, { status: 400 });
  }

  const cleanDomain = String(body.domain).toLowerCase().trim().replace(/^https?:\/\//, "").split("/")[0];
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "oneninerezo.com";
  const domainType = cleanDomain.endsWith(`.${rootDomain}`) ? "subdomain" : "custom";

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const proj = store.projects.find((p) => p.id === body.project_id);
    const created = {
      id: `dom-${Date.now()}`,
      domain: cleanDomain,
      domain_type: domainType as "subdomain" | "custom",
      project_id: body.project_id,
      project: proj
        ? { id: proj.id, name: proj.name, slug: proj.slug, is_microsite_enabled: proj.is_microsite_enabled }
        : undefined,
      verification_status: (domainType === "subdomain" ? "verified" : "pending") as "verified" | "pending",
      verification_token: `demo-token-${Date.now()}`,
      ssl_status: (domainType === "subdomain" ? "active" : "pending") as "active" | "pending",
      is_primary: true,
    };
    store.domains.unshift(created);
    return NextResponse.json({ domain: created }, { status: 201 });
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("domains")
    .insert({
      domain: cleanDomain,
      domain_type: domainType,
      project_id: body.project_id,
      verification_status: domainType === "subdomain" ? "verified" : "pending",
      ssl_status: domainType === "subdomain" ? "active" : "pending",
      is_primary: body.is_primary !== false,
    })
    .select("*, project:projects(id, name, slug, is_microsite_enabled)")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "domain.mapped",
    entityType: "domain",
    entityId: data.id,
    details: { domain: cleanDomain, project_id: body.project_id },
  });

  return NextResponse.json({ domain: data }, { status: 201 });
}
