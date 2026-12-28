import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { brochureLink } from "@/lib/nandana/brochure";
import type { Project } from "@/types/cms";

// The CRM and the database are stood in for: nothing here leaves the machine.
const crm = vi.hoisted(() => vi.fn());
const project = vi.hoisted(() => ({ brochures: [] as Array<{ title: string; url: string }> }));
vi.mock("@/lib/crm/re-capture", () => ({ forwardToReCrm: crm }));
vi.mock("@/lib/data/cms-queries", () => ({ getProjectBySlug: async () => project }));
vi.mock("@/lib/supabase/server", () => ({ isSupabaseConfigured: () => false, createAdminSupabase: vi.fn() }));

import { POST } from "@/app/api/brochure/nandana/route";

let caller = 0;
const ask = (body: object) =>
  POST(
    new NextRequest("http://localhost/api/brochure/nandana", {
      method: "POST",
      headers: { "x-forwarded-for": `10.0.0.${++caller}` },
      body: JSON.stringify(body),
    })
  );

const file = "https://files.example/storage/v1/object/public/public-media/brochure/n.pdf";

beforeEach(() => {
  crm.mockClear();
  project.brochures = [{ title: "Brochure", url: file }];
});

describe("Nandana brochure download", () => {
  it("gives the file only after a name and number, and files the lead under Nandana", async () => {
    const res = await ask({ name: "Test Person", phone: "98765 43210" });
    expect(res.status).toBe(201);
    expect((await res.json()).url).toContain(`${file}?download=`);
    expect(crm).toHaveBeenCalledOnce();
    expect(crm.mock.calls[0][0]).toMatchObject({
      formId: "nandana-3tap-widget",
      path: "/nandana",
      notes: "Project: NANDANA | Request: Brochure download",
    });
  });

  it("refuses a bad number, a bot, or a missing file without creating a lead", async () => {
    expect((await ask({ name: "Test Person", phone: "123" })).status).toBe(400);
    expect((await ask({ name: "Test Person", phone: "98765 43210", website_hp: "x" })).status).toBe(400);
    project.brochures = [];
    expect((await ask({ name: "Test Person", phone: "98765 43210" })).status).toBe(404);
    expect(crm).not.toHaveBeenCalled();
  });

  it("uses the newest file and ignores anything that is not an address", () => {
    const of = (...urls: string[]) => ({ brochures: urls.map((url) => ({ title: "", url })) }) as unknown as Project;
    expect(brochureLink(of("/old.pdf", "/new.pdf"))).toBe("/new.pdf");
    expect(brochureLink(of("/kept.pdf", "javascript:alert(1)", ""))).toBe("/kept.pdf");
    expect(brochureLink(of())).toBe("");
  });
});
