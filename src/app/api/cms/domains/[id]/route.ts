import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("domains.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const body = await request.json();

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const idx = store.domains.findIndex((d) => d.id === id);
    if (idx === -1) return NextResponse.json({ error: "Domain not found." }, { status: 404 });
    store.domains[idx] = { ...store.domains[idx], ...body };
    return NextResponse.json({ domain: store.domains[idx] });
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("domains")
    .update({
      verification_status: body.verification_status,
      ssl_status: body.ssl_status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "domain.updated",
    entityType: "domain",
    entityId: id,
    details: { verification_status: data.verification_status },
  });

  return NextResponse.json({ domain: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("domains.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    store.domains = store.domains.filter((d) => d.id !== id);
    return NextResponse.json({ success: true });
  }
  const supabase = await createServerSupabase();
  const { error } = await supabase.from("domains").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "domain.deleted",
    entityType: "domain",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}
