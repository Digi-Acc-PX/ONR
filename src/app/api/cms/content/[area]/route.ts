import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { areaPermission, getEditableContent, isContentArea, saveSiteContent } from "@/lib/site-content/store";

/** Hosting limit for one request. Photos are stored separately, so text stays far below it. */
const MAX_BYTES = 4_000_000;

/** Areas whose pages are not simply "/" plus their name. */
const PATHS: Record<string, string[]> = {
  home: ["/"],
  developments: ["/projects"],
  projectPages: ["/projects/bollinenis-mycasa", "/projects/vasavi-enclave", "/projects/vajra-residences-and-villas"],
  legal: ["/privacy-policy", "/terms-and-conditions", "/disclaimer"],
};

type Context = { params: Promise<{ area: string }> };

async function allow(context: Context) {
  const { area } = await context.params;
  const known = isContentArea(area) ? area : null;
  const auth = await requirePermission(known ? areaPermission(known) : "content.edit");
  return { area: known, auth };
}

export async function GET(_request: NextRequest, context: Context) {
  const { area, auth } = await allow(context);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  if (!area) return NextResponse.json({ error: "Unknown page." }, { status: 404 });
  try {
    return NextResponse.json(await getEditableContent(area));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load the text.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, context: Context) {
  const { area, auth } = await allow(context);
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  if (!area) return NextResponse.json({ error: "Unknown page." }, { status: 404 });

  const raw = await request.text();
  if (raw.length > MAX_BYTES) {
    return NextResponse.json({ error: "Too much to save at once. Upload large photos first." }, { status: 413 });
  }
  let body: { content?: unknown; loaded?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Could not read what was sent." }, { status: 400 });
  }
  if (!body?.content || typeof body.content !== "object") {
    return NextResponse.json({ error: "Nothing to save." }, { status: 400 });
  }

  try {
    const content = await saveSiteContent(area, body.content, body.loaded, auth.profile.id);
    await recordAuditLog({
      userId: auth.profile.id,
      userEmail: auth.profile.email,
      action: "content.updated",
      entityType: "page",
      entityId: area,
      details: { area },
    });
    if (area === "site") revalidatePath("/", "layout");
    else for (const path of PATHS[area] ?? [`/${area}`]) revalidatePath(path);
    return NextResponse.json({ content });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
