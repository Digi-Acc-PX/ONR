import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("projects.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const body = await request.json();

  if (body.is_published && !body.relationship_type) {
    return NextResponse.json(
      {
        error:
          "A project relationship (ONR Developed, ONR Promoted, or Third-Party Marketed) must be assigned before publishing.",
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const idx = store.projects.findIndex((p) => p.id === id);
    if (idx === -1) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    store.projects[idx] = {
      ...store.projects[idx],
      ...body,
      id,
      updated_at: new Date().toISOString(),
    };
    await recordAuditLog({
      userId: auth.profile.id,
      userEmail: auth.profile.email,
      action: "project.updated",
      entityType: "project",
      entityId: id,
      details: { name: store.projects[idx].name, is_published: store.projects[idx].is_published },
    });
    return NextResponse.json({ project: store.projects[idx] });
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("projects")
    .update({
      ...body,
      id: undefined,
      created_at: undefined,
      updated_at: new Date().toISOString(),
      updated_by: auth.profile.id,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "project.updated",
    entityType: "project",
    entityId: id,
    details: { name: data.name, is_published: data.is_published },
  });

  return NextResponse.json({ project: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("projects.delete");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    store.projects = store.projects.filter((p) => p.id !== id);
    return NextResponse.json({ success: true });
  }
  const supabase = await createServerSupabase();

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "project.deleted",
    entityType: "project",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}
