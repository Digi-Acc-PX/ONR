import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { hasPermission, recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { DEFAULT_PROJECTS } from "@/lib/default-data";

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

  if (body.is_published === true && !hasPermission(auth.profile.role, "projects.publish")) {
    return NextResponse.json(
      { error: "Insufficient permissions: requires projects.publish" },
      { status: 403 }
    );
  }

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const idx = store.projects.findIndex((p) => p.id === id);
    if (idx === -1) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    const merged = { ...store.projects[idx], ...body };
    if (merged.is_published && !merged.relationship_type) {
      return NextResponse.json(
        {
          error:
            "A project relationship (ONR Developed, ONR Promoted, or Third-Party Marketed) must be assigned before publishing.",
        },
        { status: 400 }
      );
    }
    store.projects[idx] = {
      ...merged,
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

  const supabase = await createCmsSupabase();
  const { data: existing, error: fetchErr } = await supabase
    .from("projects")
    .select("is_published, relationship_type")
    .eq("id", id)
    .single();
  if (fetchErr || !existing) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  const nextPublished = body.is_published !== undefined ? Boolean(body.is_published) : existing.is_published;
  const nextRelationship =
    body.relationship_type !== undefined ? body.relationship_type : existing.relationship_type;

  if (nextPublished && !nextRelationship) {
    return NextResponse.json(
      {
        error:
          "A project relationship (ONR Developed, ONR Promoted, or Third-Party Marketed) must be assigned before publishing.",
      },
      { status: 400 }
    );
  }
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

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/nandana");
  revalidatePath("/nandana/map");
  if (data.slug) {
    revalidatePath(`/projects/${data.slug}`);
  }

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
  const supabase = await createCmsSupabase();

  // A deleted built-in project would be re-added by the next code update.
  const { data: target } = await supabase.from("projects").select("slug").eq("id", id).maybeSingle();
  if (target && DEFAULT_PROJECTS.some((p) => p.slug === target.slug)) {
    return NextResponse.json(
      { error: "Built-in projects cannot be deleted. Save it as a draft to hide it." },
      { status: 400 }
    );
  }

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
