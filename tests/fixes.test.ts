import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

/** Minimal in-memory stand-in for the Supabase query builder. */
type Row = Record<string, unknown>;
const db: Record<string, Row[]> = {};
const state = { configured: false, user: null as Row | null, cookie: undefined as string | undefined };

function query(table: string, visible: (r: Row) => boolean) {
  const filters: Array<(r: Row) => boolean> = [];
  let op: { kind: "select" | "update" | "insert" | "delete" | "upsert"; value?: Row; head?: boolean } = { kind: "select" };
  const run = (one: boolean) => {
    const rows = (db[table] ||= []);
    const match = () => rows.filter((r) => visible(r) && filters.every((f) => f(r)));
    if (op.kind === "insert" || op.kind === "upsert") {
      const added = { ...op.value, id: op.value?.id ?? `row-${rows.length}-${Math.random()}` };
      rows.push(added);
      return { data: one ? added : [added], error: null };
    }
    if (op.kind === "update") match().forEach((r) => Object.assign(r, op.value));
    if (op.kind === "delete") db[table] = rows.filter((r) => !match().includes(r));
    const found = match();
    if (op.head) return { count: found.length, error: null };
    return { data: one ? (found[0] ?? null) : found, error: null };
  };
  const b: any = {
    select: (_c?: string, o?: { head?: boolean }) => { if (o?.head) op.head = true; return b; },
    insert: (value: Row) => { op = { kind: "insert", value }; return b; },
    upsert: (value: Row) => { op = { kind: "upsert", value }; return b; },
    update: (value: Row) => { op = { kind: "update", value }; return b; },
    delete: () => { op = { kind: "delete" }; return b; },
    eq: (k: string, v: unknown) => { filters.push((r) => r[k] === v); return b; },
    neq: (k: string, v: unknown) => { filters.push((r) => r[k] !== v); return b; },
    order: () => b,
    single: async () => run(true),
    maybeSingle: async () => run(true),
    then: (ok: (v: unknown) => unknown) => Promise.resolve(run(false)).then(ok),
  };
  return b;
}
const client = (visible: (r: Row) => boolean) => ({
  from: (t: string) => query(t, visible),
  auth: { getUser: async () => ({ data: { user: state.user } }) },
});
const everything = () => true;
const publicOnly = (r: Row) => r.is_published !== false;

vi.mock("@/lib/supabase/server", () => ({
  isSupabaseConfigured: () => state.configured,
  createAdminSupabase: () => client(everything),
  createCmsSupabase: async () => client(everything),
  createServerSupabase: async () => client(publicOnly),
}));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => (state.cookie ? { value: state.cookie } : undefined) }),
}));

import { POST as bookNandana } from "@/app/api/leads/nandana/route";
import { POST as sendEnquiry } from "@/app/api/enquiries/route";
import { getCurrentUserProfile } from "@/lib/auth/permissions";
import { demoSessionToken } from "@/lib/auth/demo-session";
import { syncCodeToCms } from "@/lib/cms/sync-engine";
import { getPageBySlug, getProjectBySlug } from "@/lib/data/cms-queries";
import { normaliseBookingPhone } from "@/lib/nandana/phone";
import { DEFAULT_PROJECTS } from "@/lib/default-data";

const crm = vi.fn(async (_url: string, _init: RequestInit) => new Response("{}"));
vi.stubGlobal("fetch", crm);

beforeEach(() => {
  for (const k of Object.keys(db)) delete db[k];
  Object.assign(state, { configured: false, user: null, cookie: undefined });
  delete process.env.DEMO_ADMIN_PASSWORD;
  crm.mockClear();
});

const book = (extra: Row) =>
  bookNandana(
    new NextRequest("http://localhost/api/leads/nandana", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": `t-${Math.random()}` },
      body: JSON.stringify({ name: "Test Person", phone: "9000000000", buyer_type: "NRI / Overseas Family", ...extra }),
    })
  );

describe("Nandana booking", () => {
  const choices = {
    interest: "1,000 sq. yd. Plot + Optional Cottage",
    slot_label: "This Saturday · 4:00 PM (Golden Hour)",
    preferences: "Parents’ Slow Mornings, Organic Kitchen Garden",
    preferred_slot: "saturday_afternoon",
  };

  it("accepts the default choices and sends the CRM the real slot and profile", async () => {
    state.configured = true;
    expect((await book(choices)).status).toBe(201);
    expect(db.enquiries[0].email).toBe("");
    const sent = JSON.parse(String(crm.mock.calls[0][1].body));
    for (const text of ["4:00 PM", "NRI / Overseas Family", "Optional Cottage", "Slow Mornings"]) {
      expect(sent.notes).toContain(text);
    }
  });

  it("keeps the request the CRM already receives", async () => {
    state.configured = true;
    await book(choices);
    const [url, init] = crm.mock.calls[0];
    expect(url).toBe("https://re.productionx.in/api/capture");
    expect(init.headers).toMatchObject({ Origin: "https://oneninerezo.com" });
    expect(init.signal).toBeUndefined();
    const sent = JSON.parse(String(init.body));
    expect(sent).toMatchObject({ formId: "nandana-3tap-widget", budget: "signature_1000", unit: "signature_1000", fillMs: 4000 });
    expect(sent.notes).toMatch(
      /^Project: NANDANA \| Qualification: \S+ \| Tier: signature_1000 \| Preferred Slot: saturday_afternoon/
    );
  });

  it("forwards website enquiry forms to the CRM", async () => {
    state.configured = true;
    const res = await sendEnquiry(
      new NextRequest("http://localhost/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "enquiry-test" },
        body: JSON.stringify({
          name: "Test Person", phone: "9000000000", email: "t@example.com",
          enquiry_category: "landowner", source_page: "/landowners", metadata: { land_extent: "5 acres" },
        }),
      })
    );
    expect(res.ok).toBe(true);
    const [url, init] = crm.mock.calls[0];
    expect(url).toBe("https://re.productionx.in/api/capture");
    const sent = JSON.parse(String(init.body));
    expect(sent).toMatchObject({ formId: "onr-enquiry-form", email: "t@example.com", fillMs: 3000 });
    expect(sent.notes).toBe("Category: landowner | Source: /landowners | Land Extent: 5 acres");
  });

  it("gives each project page its own CRM form name", async () => {
    state.configured = true;
    await sendEnquiry(
      new NextRequest("http://localhost/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "mycasa-test" },
        body: JSON.stringify({
          name: "Test Person", phone: "9000000000", email: "t@example.com", enquiry_category: "project",
          project_name: "Bollineni's MyCasa", source_page: "/projects/bollinenis-mycasa",
        }),
      })
    );
    const sent = JSON.parse(String(crm.mock.calls[0][1].body));
    expect(sent.formId).toBe("onr-project-bollinenis-mycasa");
    expect(sent.notes).toContain("Project: Bollineni's MyCasa");
  });

  it("still accepts the long combined text sent by pages that are already open", async () => {
    const { interest, slot_label, preferences } = choices;
    expect((await book({ interest: `${interest} | ${slot_label} | ${preferences}` })).status).toBe(201);
  });

  it("takes Indian and international numbers", () => {
    expect(normaliseBookingPhone("+91 90000 00000")).toBe("9000000000");
    expect(normaliseBookingPhone("+1 415 555 0100")).toBe("+14155550100");
    expect(normaliseBookingPhone("12345")).toBeNull();
  });
});

describe("CMS content", () => {
  it("keeps edited projects on a code update and replaces them only on a reset", async () => {
    state.configured = true;
    db.global_settings = [{ id: "s", site_key: "default", seo_defaults: { cms_code_version: "older" } }];
    db.projects = [{ id: "1", slug: "nandana", name: "Edited in CMS" }];
    await syncCodeToCms(false);
    expect(db.projects.find((p) => p.slug === "nandana")?.name).toBe("Edited in CMS");
    expect(db.projects).toHaveLength(DEFAULT_PROJECTS.length);
    db.projects = db.projects.filter((p) => p.slug !== "vasavi-enclave");
    await syncCodeToCms(false, true);
    expect(db.projects).toHaveLength(DEFAULT_PROJECTS.length);
    await syncCodeToCms(true);
    expect(db.projects.find((p) => p.slug === "nandana")?.name).not.toBe("Edited in CMS");
  });

  it("does not show a default in place of an unpublished page or project", async () => {
    state.configured = true;
    db.pages = [{ slug: "approach", is_published: false }];
    db.projects = [{ slug: "vasavi-enclave", is_published: false }];
    expect(await getPageBySlug("approach")).toBeNull();
    expect(await getProjectBySlug("vasavi-enclave")).toBeNull();
    expect(await getPageBySlug("investors")).not.toBeNull();
  });
});

describe("CMS access", () => {
  it("rejects a forged preview cookie", async () => {
    process.env.DEMO_ADMIN_PASSWORD = "a-long-local-password";
    state.cookie = "super_admin";
    expect(await getCurrentUserProfile()).toBeNull();
    state.cookie = demoSessionToken()!;
    expect((await getCurrentUserProfile())?.role).toBe("super_admin");
  });

  const signedIn = (email: string) => ({ id: "u1", email, email_confirmed_at: "2026-01-01", user_metadata: {} });

  it("makes only the bootstrap address Super Admin, and only when there is none", async () => {
    state.configured = true;
    state.user = signedIn("stranger@example.com");
    expect(await getCurrentUserProfile()).toBeNull();
    state.user = signedIn("admin@oneninerezo.com");
    db.user_profiles = [{ id: "other", email: "boss@example.com", role: "super_admin", is_active: true }];
    expect(await getCurrentUserProfile()).toBeNull();
    db.user_profiles = [];
    expect((await getCurrentUserProfile())?.role).toBe("super_admin");
  });

  it("keeps an existing admin signed in", async () => {
    state.configured = true;
    state.user = signedIn("anyone@example.com");
    db.user_profiles = [{ id: "u1", email: "anyone@example.com", role: "super_admin", is_active: true }];
    expect((await getCurrentUserProfile())?.role).toBe("super_admin");
  });
});
