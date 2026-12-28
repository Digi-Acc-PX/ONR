import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";
import { createAdminSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { getProjectBySlug } from "@/lib/data/cms-queries";
import { brochureLink } from "@/lib/nandana/brochure";
import { forwardToReCrm } from "@/lib/crm/re-capture";
import { normaliseBookingPhone } from "@/lib/nandana/phone";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z.string().trim().max(20),
  website_hp: z.string().max(200).optional().default(""),
});

/** Saves who asked, sends them to the CRM with the other Nandana leads, then gives the link. */
export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (!checkRateLimit(ip).allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid details." }, { status: 400 });
  }
  const phone = normaliseBookingPhone(parsed.data.phone);
  if (!phone) {
    return NextResponse.json(
      { error: "Enter a 10-digit Indian mobile number, or + and your country code if you are abroad." },
      { status: 400 }
    );
  }

  const url = brochureLink(await getProjectBySlug("nandana", true));
  if (!url) return NextResponse.json({ error: "The brochure is not available right now." }, { status: 404 });
  // A filled hidden box means a bot: it gets no file and leaves no lead.
  if (parsed.data.website_hp) return NextResponse.json({ error: "Could not send the brochure." }, { status: 400 });

  const leadId = crypto.randomUUID();
  const name = parsed.data.name;
  const row = {
    id: leadId,
    name,
    phone,
    email: "",
    organisation: "",
    enquiry_category: "weekend_homes" as const,
    project_id: null,
    project_name: "NANDANA",
    source_page: "/nandana",
    domain: "oneninerezo.com",
    message: "Downloaded the Nandana brochure.",
    metadata: { lead_source: "brochure_download" },
    status: "New" as const,
  };

  if (!isSupabaseConfigured()) {
    getDemoStore().enquiries.unshift({ ...row, notes: [], created_at: new Date().toISOString() });
  } else {
    const { error } = await createAdminSupabase().from("enquiries").insert({ ...row, ip_hash: hashIp(ip) });
    if (error) {
      console.error("[POST /api/brochure/nandana] Supabase insert failed:", error);
      return NextResponse.json({ error: "Could not save your details. Please try again." }, { status: 500 });
    }
  }

  // The same form name as site visits, so the CRM files these under Nandana without a new mapping.
  await forwardToReCrm({
    token: leadId,
    name,
    phone,
    email: "",
    notes: "Project: NANDANA | Request: Brochure download",
    formId: "nandana-3tap-widget",
    pageTitle: "NANDANA — Weekend Cottages Near Shadnagar & ORR South",
    host: "oneninerezo.com",
    path: "/nandana",
  });

  return NextResponse.json({ url }, { status: 201 });
}
