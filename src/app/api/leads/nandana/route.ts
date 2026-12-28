import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";
import { createAdminSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { NANDANA_CONFIG } from "@/lib/nandana/config";
import { forwardToReCrm } from "@/lib/crm/re-capture";

const nandanaLeadSchema = z
  .object({
    project: z.literal("NANDANA").default("NANDANA"),
    project_code: z.string().trim().max(40).optional().default("ONR-NWV"),
    source_host: z.string().trim().max(200).optional().default("oneninerezo.com"),
    lead_name: z.string().trim().max(120).optional(),
    name: z.string().trim().max(120).optional(),
    whatsapp_phone: z.string().trim().max(20).optional(),
    phone: z.string().trim().max(20).optional(),
    email: z.string().trim().max(160).optional().default(""),
    buyer_type: z.string().trim().max(80).optional().default(""),
    // Generous limit: pages already open in a browser still send slot and preferences in this field.
    interest: z.string().trim().max(500).optional().default(""),
    slot_label: z.string().trim().max(120).optional().default(""),
    preferences: z.string().trim().max(400).optional().default(""),
    visit_date: z.string().trim().max(40).optional().default(""),
    qualification_status: z.enum(["QUALIFIED_FAMILY", "DISQUALIFIED_ROI"]).optional().default("QUALIFIED_FAMILY"),
    selected_tier: z.enum(["entry_400", "mid_666", "signature_1000"]).optional().default("signature_1000"),
    preferred_slot: z.enum(["saturday_morning", "saturday_afternoon", "sunday_morning", "advisor_call"]).optional().default("saturday_morning"),
    sla_escalation_minutes: z.number().int().min(1).max(120).default(30),
    utm_source: z.string().optional().default(""),
    utm_medium: z.string().optional().default(""),
    utm_campaign: z.string().optional().default(""),
    utm: z
      .object({
        utm_source: z.string().optional().default(""),
        utm_medium: z.string().optional().default(""),
        utm_campaign: z.string().optional().default(""),
        utm_content: z.string().optional().default(""),
        gclid: z.string().optional().default(""),
        fbclid: z.string().optional().default(""),
      })
      .optional()
      .default({}),
    submitted_at_iso: z.string().optional(),
  })
  .refine((d) => (d.lead_name || d.name || "").trim().length >= 2, {
    message: "Please enter your full name.",
  })
  .refine((d) => (d.whatsapp_phone || d.phone || "").trim().length >= 10, {
    message: "Please enter a valid 10-digit WhatsApp / mobile number.",
  });

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = nandanaLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid submission." },
      { status: 400 }
    );
  }

  const raw = parsed.data;
  const lead = {
    ...raw,
    lead_name: (raw.lead_name || raw.name || "").trim(),
    whatsapp_phone: (raw.whatsapp_phone || raw.phone || "").trim(),
    email: raw.email?.trim() || "",
    utm: {
      utm_source: raw.utm?.utm_source || raw.utm_source || "",
      utm_medium: raw.utm?.utm_medium || raw.utm_medium || "",
      utm_campaign: raw.utm?.utm_campaign || raw.utm_campaign || "",
      utm_content: raw.utm?.utm_content || "",
      gclid: raw.utm?.gclid || "",
      fbclid: raw.utm?.fbclid || "",
    },
  };
  const leadId = crypto.randomUUID();
  const messageSummary = [
    `Project Code: ${lead.project_code}`,
    lead.buyer_type ? `Buyer: ${lead.buyer_type}` : "",
    lead.interest ? `Interest: ${lead.interest}` : "",
    lead.preferences ? `Preferences: ${lead.preferences}` : "",
    `Tier: ${lead.selected_tier}`,
    `Slot: ${lead.slot_label || lead.preferred_slot}`,
    lead.visit_date ? `Date: ${lead.visit_date}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    store.enquiries.unshift({
      id: leadId,
      name: lead.lead_name,
      phone: lead.whatsapp_phone,
      email: lead.email,
      organisation: lead.buyer_type || "",
      enquiry_category: "weekend_homes",
      project_id: null,
      project_name: "NANDANA",
      source_page: "/nandana",
      domain: lead.source_host,
      message: messageSummary,
      metadata: lead,
      status: "New",
      notes: [],
      created_at: new Date().toISOString(),
    });
  } else {
    const admin = createAdminSupabase();
    const { error } = await admin.from("enquiries").insert({
      id: leadId,
      name: lead.lead_name,
      phone: lead.whatsapp_phone,
      email: lead.email,
      organisation: lead.buyer_type || "",
      enquiry_category: "weekend_homes",
      project_id: null,
      project_name: "NANDANA",
      source_page: "/nandana",
      domain: lead.source_host,
      message: messageSummary,
      metadata: lead,
      status: "New",
      ip_hash: hashIp(ip),
    });

    if (error) {
      console.error("[POST /api/leads/nandana] Supabase insert failed:", error);
      return NextResponse.json({ error: `Unable to save preview request (${error.code || "DB_ERROR"}).` }, { status: 500 });
    }
  }

  await forwardToReCrm({
    token: leadId,
    name: lead.lead_name,
    phone: lead.whatsapp_phone,
    email: lead.email,
    notes: [
      // The first four entries and the UTM entries keep the format the CRM already receives.
      "Project: NANDANA",
      `Qualification: ${lead.qualification_status}`,
      `Tier: ${lead.selected_tier}`,
      `Preferred Slot: ${lead.preferred_slot}`,
      lead.utm.utm_source ? `UTM Source: ${lead.utm.utm_source}` : "",
      lead.utm.utm_campaign ? `UTM Campaign: ${lead.utm.utm_campaign}` : "",
      lead.slot_label ? `Slot Time: ${lead.slot_label}` : "",
      `Buyer: ${lead.buyer_type}`,
      lead.interest ? `Interest: ${lead.interest}` : "",
      lead.preferences ? `Preferences: ${lead.preferences}` : "",
      lead.visit_date ? `Visit Date: ${lead.visit_date}` : "",
    ]
      .filter(Boolean)
      .join(" | "),
    budget: lead.selected_tier,
    unit: lead.selected_tier,
    formId: "nandana-3tap-widget",
    pageTitle: "NANDANA — Weekend Cottages Near Shadnagar & ORR South",
    host: lead.source_host,
    path: "/nandana",
  });

  const phoneDigits = NANDANA_CONFIG.contactPhone.replace(/[^0-9]/g, "");
  const tierLabels: Record<string, string> = {
    entry_400: "400 sq. yd. (₹75–78.8L)",
    mid_666: "666.66 sq. yd. (₹1.21 Cr)",
    signature_1000: "1,000 sq. yd. (₹1.72 Cr)",
  };
  const slotLabels: Record<string, string> = {
    saturday_morning: "This Saturday Morning (Garden Kitchen Preview)",
    saturday_afternoon: "This Saturday Afternoon (Garden Kitchen Preview)",
    sunday_morning: "This Sunday Morning (Garden Kitchen Preview)",
    advisor_call: "10-Min Advisor Call",
  };
  const waText = encodeURIComponent(
    `Hi NANDANA team, I'm ${lead.lead_name}. I'd like to explore the 3D Layout for ${tierLabels[lead.selected_tier] || lead.selected_tier} and book: ${slotLabels[lead.preferred_slot] || lead.preferred_slot}.`
  );
  const whatsappUrl = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${waText}`
    : `https://wa.me/?text=${waText}`;

  return NextResponse.json({ ok: true, id: leadId, whatsappUrl }, { status: 201 });
}
