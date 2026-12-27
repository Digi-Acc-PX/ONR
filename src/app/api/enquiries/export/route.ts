import { NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";

function csvEscape(val: unknown): string {
  let str = String(val ?? "");
  // Stop spreadsheet apps from running visitor input as a formula. Plain phone numbers are left alone.
  if (/^[=@\t\r]/.test(str) || (/^[+-]/.test(str) && !/^[+-][\d\s()-]*$/.test(str))) str = `'${str}`;
  return `"${str.replace(/"/g, '""')}"`;
}

export async function GET() {
  const auth = await requirePermission("enquiries.export");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  let data: Array<Record<string, unknown>> = [];
  if (!isSupabaseConfigured()) {
    data = getDemoStore().enquiries as unknown as Array<Record<string, unknown>>;
  } else {
    const supabase = await createCmsSupabase();
    const res = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (res.error) {
      return NextResponse.json({ error: res.error.message }, { status: 500 });
    }
    data = res.data || [];
  }

  const headers = [
    "ID",
    "Name",
    "Phone",
    "Email",
    "Organisation",
    "Category",
    "Project",
    "Source Page",
    "Domain",
    "Status",
    "Message",
    "Created At",
  ];

  const rows = (data || []).map((row) =>
    [
      csvEscape(row.id),
      csvEscape(row.name),
      csvEscape(row.phone),
      csvEscape(row.email),
      csvEscape(row.organisation),
      csvEscape(row.enquiry_category),
      csvEscape(row.project_name),
      csvEscape(row.source_page),
      csvEscape(row.domain),
      csvEscape(row.status),
      csvEscape(row.message),
      csvEscape(row.created_at),
    ].join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "enquiries.exported_csv",
    entityType: "enquiry",
    details: { count: (data || []).length },
  });

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="onr-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
