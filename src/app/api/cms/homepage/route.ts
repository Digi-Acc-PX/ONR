import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { syncCodeToCms } from "@/lib/cms/sync-engine";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";

export async function GET() {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ sections: getDemoStore().homepageSections });
  }
  await syncCodeToCms(false);
  const supabase = await createCmsSupabase();
  const { data, error } = await supabase
    .from("homepage_sections")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ sections: data });
}

export async function PUT(request: NextRequest) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  const sections = body.sections;
  if (!Array.isArray(sections)) {
    return NextResponse.json({ error: "sections array is required." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    store.homepageSections = sections.map((s, i) => ({
      ...s,
      sort_order: i + 1,
      updated_at: new Date().toISOString(),
    }));
    await recordAuditLog({
      userId: auth.profile.id,
      userEmail: auth.profile.email,
      action: "homepage.updated",
      entityType: "homepage",
      details: { sectionCount: sections.length },
    });
    return NextResponse.json({ sections: store.homepageSections });
  }

  await syncCodeToCms(false);
  const supabase = await createCmsSupabase();
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    const payload = {
      section_key: s.section_key || `custom_${Date.now()}_${i}`,
      section_type: s.section_type || "custom_content",
      title: s.title || "",
      subtitle: s.subtitle || "",
      content: s.content || {},
      media_url: s.media_url || "",
      mobile_media_url: s.mobile_media_url || "",
      video_url: s.video_url || "",
      overlay_opacity: typeof s.overlay_opacity === "number" ? s.overlay_opacity : 0.35,
      cta_primary_label: s.cta_primary_label || "",
      cta_primary_href: s.cta_primary_href || "",
      cta_secondary_label: s.cta_secondary_label || "",
      cta_secondary_href: s.cta_secondary_href || "",
      sort_order: i + 1,
      is_visible: Boolean(s.is_visible),
      is_published: s.is_published !== false,
      updated_at: new Date().toISOString(),
      updated_by: auth.profile.id,
    };

    if (s.id && !String(s.id).startsWith("sec-") && !String(s.id).startsWith("new-")) {
      const { error: updErr } = await supabase.from("homepage_sections").update(payload).eq("id", s.id);
      if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 });
    } else {
      const { error: upsErr } = await supabase
        .from("homepage_sections")
        .upsert(payload, { onConflict: "section_key" });
      if (upsErr) return NextResponse.json({ error: upsErr.message }, { status: 500 });
    }
  }

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "homepage.updated",
    entityType: "homepage",
    details: { sectionCount: sections.length },
  });

  const { data: updated } = await supabase
    .from("homepage_sections")
    .select("*")
    .order("sort_order", { ascending: true });

  revalidatePath("/");
  return NextResponse.json({ sections: updated });
}

export async function DELETE(request: NextRequest) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Section id is required." }, { status: 400 });

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    store.homepageSections = store.homepageSections.filter((s) => s.id !== id);
    return NextResponse.json({ success: true });
  }

  await syncCodeToCms(false);
  const supabase = await createCmsSupabase();
  const { error } = await supabase.from("homepage_sections").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "homepage.section_deleted",
    entityType: "homepage_section",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}
