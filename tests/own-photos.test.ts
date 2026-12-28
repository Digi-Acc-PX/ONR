import { describe, expect, it } from "vitest";
import { withOwnPhotos } from "@/lib/content/own-photos";
import type { GlobalSettings, Project } from "@/types/cms";
import { contactOwn } from "@/lib/site-content/areas/enquiry-pages";

const project = (slug: string) =>
  ({
    slug,
    hero_config: { headline: "", subheadline: "", video_url: "", image: "/projects/mycasa/street.jpg" },
    gallery: [{ url: "/projects/mycasa/gardens.jpg", alt: "" }, { url: "https://files.example/own.jpg", alt: "" }],
  }) as unknown as Project;

describe("project photos", () => {
  it("does not show MyCasa's photos on another project", () => {
    const shown = withOwnPhotos(project("vasavi-enclave"));
    expect(shown.hero_config.image).toBe("");
    expect(shown.gallery.map((photo) => photo.url)).toEqual(["https://files.example/own.jpg"]);
  });

  it("leaves MyCasa as it is", () => {
    const own = project("bollinenis-mycasa");
    expect(withOwnPhotos(own)).toBe(own);
  });
});

describe("contact phone numbers", () => {
  it("lists each number once when the settings field already holds both", () => {
    const settings = {
      company_name: "One Nine Rezo",
      contact_details: { phone: "+91 95819 19198 | +91 95819 51919", email: "", office_address: "" },
    } as unknown as GlobalSettings;
    expect(contactOwn(settings).office.phones).toBe("+91 95819 19198 · +91 95819 51919");
  });
});
