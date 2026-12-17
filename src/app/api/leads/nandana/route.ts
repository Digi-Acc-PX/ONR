import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";
import { createAdminSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { NANDANA_CONFIG } from "@/lib/nandana/config";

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
    interest: z.string().trim().max(120).optional().default(""),
    qualification_status: z.enum(["QUALIFIED_FAMILY", "DISQUALIFIED_ROI"]).optional().default("QUALIFIED_FAMILY"),
    selected_tier: z.enum(["entry_400", "mid_666", "signature_1000"]).optional().default("signature_1000"),
    preferred_slot: z.enum(["saturday_morning", "sunday_morning", "advisor_call"]).optional().default("saturday_morning"),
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

async function forwardNandanaToCrm(payload: {
  id: string;
  lead_name: string;
  whatsapp_phone: string;
  qualification_status: string;
  selected_tier: string;
  preferred_slot: string;
  source_host: string;
  utm?: Record<string, string>;
}) {
  const reKey = process.env.RE_CRM_KEY || "fc1d581e-ece3-4e72-a19e-4a6779361a59";
  if (!reKey) return;

  const cleanHost = (payload.source_host || "www.oneninerezo.com").replace(/^https?:\/\//, "").split("/")[0];
  const origin = `https://${cleanHost}`;
  const pageUrl = `${origin}/nandana`;

  const notes = [
    "Project: NANDANA",
    `Qualification: ${payload.qualification_status}`,
    `Tier: ${payload.selected_tier}`,
    `Preferred Slot: ${payload.preferred_slot}`,
    payload.utm?.utm_source ? `UTM Source: ${payload.utm.utm_source}` : "",
    payload.utm?.utm_campaign ? `UTM Campaign: ${payload.utm.utm_campaign}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  try {
    await fetch("https://re.productionx.in/api/capture", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
        Origin: origin,
        Referer: pageUrl,
      },
      body: JSON.stringify({
        key: reKey,
        token: payload.id,
        name: payload.lead_name,
        phone: payload.whatsapp_phone,
        email: "",
        notes,
        budget: payload.selected_tier,
        unit: payload.selected_tier,
        hp: "",
        formId: "nandana-3tap-widget",
        projectId: null,
        pageUrl,
        pageTitle: "NANDANA — Weekend Cottages Near Shadnagar & ORR South",
        first: null,
        last: null,
        pages: 1,
        fillMs: 4000,
      }),
    });
  } catch (err) {
    console.error("[POST /api/leads/nandana] CRM forward failed:", err);
  }
}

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

  const body = await request.json();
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
    email: raw.email?.trim() || "nandana@oneninerezo.com",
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
    `Tier: ${lead.selected_tier}`,
    `Slot: ${lead.preferred_slot}`,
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

  await forwardNandanaToCrm({
    id: leadId,
    lead_name: lead.lead_name,
    whatsapp_phone: lead.whatsapp_phone,
    qualification_status: lead.qualification_status,
    selected_tier: lead.selected_tier,
    preferred_slot: lead.preferred_slot,
    source_host: lead.source_host,
    utm: lead.utm,
  });

  const phoneDigits = NANDANA_CONFIG.contactPhone.replace(/[^0-9]/g, "");
  const tierLabels: Record<string, string> = {
    entry_400: "400 sq. yd. (₹75–78.8L)",
    mid_666: "666.66 sq. yd. (₹1.21 Cr)",
    signature_1000: "1,000 sq. yd. (₹1.72 Cr)",
  };
  const slotLabels: Record<string, string> = {
    saturday_morning: "This Saturday Morning (Garden Kitchen Preview)",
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
