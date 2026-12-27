import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { CMS_CODE_VERSION, syncCodeToCms } from "@/lib/cms/sync-engine";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      mode: "demo",
      codeVersion: CMS_CODE_VERSION,
      storedVersion: CMS_CODE_VERSION,
      inSync: true,
      lastSyncedAt: null,
    });
  }

  const supabase = await createCmsSupabase();
  const { data } = await supabase
    .from("global_settings")
    .select("seo_defaults")
    .eq("site_key", "default")
    .maybeSingle();

  const seo = (data?.seo_defaults || {}) as Record<string, unknown>;
  const storedVersion = String(seo.cms_code_version || "");
  const lastSyncedAt = seo.cms_last_synced_at ? String(seo.cms_last_synced_at) : null;

  return NextResponse.json({
    mode: "supabase",
    codeVersion: CMS_CODE_VERSION,
    storedVersion,
    inSync: storedVersion === CMS_CODE_VERSION,
    lastSyncedAt,
  });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  let forceAll = false;
  try {
    const body = await request.json();
    forceAll = Boolean(body?.forceAll);
  } catch {
    forceAll = false;
  }

  const result = await syncCodeToCms(forceAll, true);

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "cms.code_synced",
    entityType: "settings",
    details: { ...result, forceAll },
  });

  return NextResponse.json(result);
}
