import { NextRequest, NextResponse } from "next/server";
import { requirePermission } from "@/lib/auth/permissions";
import { getGlobalSettings } from "@/lib/data/cms-queries";
import { SITE_THEMES, type SiteTheme } from "@/lib/templates/site-themes";

export async function POST(request: NextRequest) {
  const auth = await requirePermission("settings.manage");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  const body = await request.json();
  const settings = await getGlobalSettings();
  const seoExtra = (settings.seo_defaults || {}) as Record<string, unknown>;
  const customThemes = Array.isArray(seoExtra.saved_themes)
    ? (seoExtra.saved_themes as SiteTheme[])
    : [];
  const theme = [...SITE_THEMES, ...customThemes].find((t) => t.id === body.themeId);
  if (!theme) {
    return NextResponse.json({ error: "Theme not found." }, { status: 404 });
  }

  const res = NextResponse.json({ ok: true, themeId: theme.id });
  res.cookies.set("onr_preview_theme", theme.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 30,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete("onr_preview_theme");
  return res;
}
