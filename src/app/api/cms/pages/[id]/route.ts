import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const body = await request.json();

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const idx = store.pages.findIndex((p) => p.id === id);
    if (idx === -1) return NextResponse.json({ error: "Page not found." }, { status: 404 });
    store.pages[idx] = { ...store.pages[idx], ...body, id, updated_at: new Date().toISOString() };
    return NextResponse.json({ page: store.pages[idx] });
  }

  const supabase = await createCmsSupabase();
  const { data, error } = await supabase
    .from("pages")
    .update({
      title: body.title,
      hero_config: body.hero_config,
      sections: body.sections,
      is_published: body.is_published,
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
    action: "page.updated",
    entityType: "page",
    entityId: id,
    details: { title: data.title },
  });

  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/weekend-homes");
  revalidatePath("/landowners");
  revalidatePath("/investors");
  revalidatePath("/contact");

  return NextResponse.json({ page: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("content.publish");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const target = store.pages.find((p) => p.id === id);
    if (target?.is_system_page) {
      return NextResponse.json({ error: "System pages cannot be deleted." }, { status: 400 });
    }
    store.pages = store.pages.filter((p) => p.id !== id);
    return NextResponse.json({ success: true });
  }
  const supabase = await createCmsSupabase();

  const { data: page } = await supabase.from("pages").select("is_system_page").eq("id", id).single();
  if (page?.is_system_page) {
    return NextResponse.json({ error: "System pages cannot be deleted." }, { status: 400 });
  }

  const { error } = await supabase.from("pages").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "page.deleted",
    entityType: "page",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}
