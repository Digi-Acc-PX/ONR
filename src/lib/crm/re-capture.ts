const CAPTURE_URL = "https://re.productionx.in/api/capture";

// Site capture key. It is public by design: capture.js also sends it from the visitor's browser.
export const RE_CRM_SITE_KEY = "fc1d581e-ece3-4e72-a19e-4a6779361a59";

export interface ReCrmLead {
  token: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  formId: string;
  pageTitle: string;
  host: string;
  path: string;
  budget?: string;
  unit?: string;
  fillMs?: number;
}

/** Forwards a saved lead to the CRM. A CRM failure never fails the visitor's submission. */
export async function forwardToReCrm(lead: ReCrmLead): Promise<void> {
  const key = process.env.RE_CRM_KEY || RE_CRM_SITE_KEY;
  const host = (lead.host || "www.oneninerezo.com").replace(/^https?:\/\//, "").split("/")[0];
  const origin = `https://${host}`;
  const pageUrl = `${origin}${lead.path.startsWith("/") ? lead.path : `/${lead.path}`}`;

  try {
    const res = await fetch(CAPTURE_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain", Origin: origin, Referer: pageUrl },
      body: JSON.stringify({
        key,
        token: lead.token,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        notes: lead.notes.slice(0, 1000),
        budget: lead.budget || "",
        unit: lead.unit || "",
        hp: "",
        formId: lead.formId,
        projectId: null,
        pageUrl,
        pageTitle: lead.pageTitle,
        first: null,
        last: null,
        pages: 1,
        fillMs: lead.fillMs ?? 4000,
      }),
      // No time limit: cutting a slow CRM off would lose the lead there.
    });
    if (!res.ok) console.error(`[CRM] forward rejected with status ${res.status} for lead ${lead.token}`);
  } catch (err) {
    console.error(`[CRM] forward failed for lead ${lead.token}:`, err);
  }
}
