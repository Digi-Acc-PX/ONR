import { describe, expect, it } from "vitest";
import { hasPermission } from "@/lib/auth/permissions";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";
import {
  DEFAULT_GLOBAL_SETTINGS,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_PAGES,
  DEFAULT_PROJECTS,
  RELATIONSHIP_META,
} from "@/lib/default-data";
import { getProjectByDomain } from "@/lib/data/cms-queries";

describe("RBAC Permissions", () => {
  it("grants full access to super_admin", () => {
    expect(hasPermission("super_admin", "users.manage")).toBe(true);
    expect(hasPermission("super_admin", "projects.delete")).toBe(true);
    expect(hasPermission("super_admin", "enquiries.export")).toBe(true);
  });

  it("restricts content_editor from managing users or deleting projects", () => {
    expect(hasPermission("content_editor", "content.edit")).toBe(true);
    expect(hasPermission("content_editor", "users.manage")).toBe(false);
    expect(hasPermission("content_editor", "projects.delete")).toBe(false);
  });

  it("restricts lead_manager to enquiry operations", () => {
    expect(hasPermission("lead_manager", "enquiries.view")).toBe(true);
    expect(hasPermission("lead_manager", "enquiries.manage")).toBe(true);
    expect(hasPermission("lead_manager", "enquiries.export")).toBe(true);
    expect(hasPermission("lead_manager", "content.edit")).toBe(false);
  });
});

describe("Security & Rate Limiting", () => {
  it("hashes IP addresses deterministically", () => {
    expect(hashIp("127.0.0.1")).toBe(hashIp("127.0.0.1"));
    expect(hashIp("127.0.0.1")).not.toBe(hashIp("10.0.0.1"));
  });

  it("enforces sliding window limit", () => {
    const ip = `test-ip-${Date.now()}`;
    for (let i = 0; i < 3; i++) {
      expect(checkRateLimit(ip, 3, 60_000).allowed).toBe(true);
    }
    expect(checkRateLimit(ip, 3, 60_000).allowed).toBe(false);
  });
});

describe("Brand & CMS Seed Data", () => {
  it("contains official brand motto and primary palette", () => {
    expect(DEFAULT_GLOBAL_SETTINGS.brand_motto).toBe("Building Confidence. Delivering Homes.");
    expect(DEFAULT_GLOBAL_SETTINGS.brand_colors.primary_blue).toBe("#12709D");
    expect(DEFAULT_GLOBAL_SETTINGS.brand_colors.deep_blue).toBe("#0B71A2");
  });

  it("includes all core homepage sections and system pages", () => {
    expect(DEFAULT_HOMEPAGE_SECTIONS.length).toBe(11);
    const slugs = DEFAULT_PAGES.map((p) => p.slug);
    expect(slugs).toContain("about");
    expect(slugs).toContain("approach");
    expect(slugs).toContain("weekend-homes");
    expect(slugs).toContain("investors");
    expect(slugs).toContain("landowners");
    expect(slugs).toContain("privacy-policy");
    expect(slugs).toContain("terms-and-conditions");
    expect(slugs).toContain("disclaimer");
  });

  it("defines all three project relationship types", () => {
    expect(Object.keys(RELATIONSHIP_META)).toEqual([
      "onr_developed",
      "onr_promoted",
      "third_party_marketed",
    ]);
    expect(DEFAULT_PROJECTS.every((p) => p.relationship_type !== null)).toBe(true);
  });
});

describe("Multi-Domain & Subdomain Resolution", () => {
  it("resolves mapped third-party subdomain microsite", async () => {
    const project = await getProjectByDomain("mycasa.oneninerezo.com");
    expect(project).not.toBeNull();
    expect(project?.slug).toBe("bollinenis-mycasa");
    expect(project?.relationship_type).toBe("third_party_marketed");
  });

  it("resolves local subdomain preview host", async () => {
    const project = await getProjectByDomain("bollinenis-mycasa.localhost:3000");
    expect(project).not.toBeNull();
    expect(project?.slug).toBe("bollinenis-mycasa");
  });

  it("returns null for unmapped hosts", async () => {
    const project = await getProjectByDomain("unknown.oneninerezo.com");
    expect(project).toBeNull();
  });
});

import { getEmbedVideoUrl } from "@/lib/media/video-utils";
import {
  HEADER_TEMPLATES,
  HOMEPAGE_TEMPLATES,
  LANDING_PAGE_TEMPLATES,
  PROJECT_TEMPLATES,
  SECTION_TEMPLATES,
} from "@/lib/templates/cms-templates";

describe("YouTube Embed & CMS Template Library", () => {
  it("converts YouTube watch, short, and youtu.be URLs into embed URLs", () => {
    expect(getEmbedVideoUrl("https://www.youtube.com/watch?v=abc123")).toBe(
      "https://www.youtube.com/embed/abc123"
    );
    expect(getEmbedVideoUrl("https://youtu.be/xyz789")).toBe(
      "https://www.youtube.com/embed/xyz789"
    );
    expect(getEmbedVideoUrl("https://www.youtube.com/shorts/short01")).toBe(
      "https://www.youtube.com/embed/short01"
    );
    expect(getEmbedVideoUrl("/videos/tour.mp4")).toBeNull();
  });

  it("provides 10 templates each for sections, homepages, landing pages, projects, and headers", () => {
    expect(SECTION_TEMPLATES).toHaveLength(10);
    expect(HOMEPAGE_TEMPLATES).toHaveLength(10);
    expect(LANDING_PAGE_TEMPLATES).toHaveLength(10);
    expect(PROJECT_TEMPLATES).toHaveLength(10);
    expect(HEADER_TEMPLATES).toHaveLength(10);
  });
});

import { SITE_THEMES } from "@/lib/templates/site-themes";
import { FONT_PAIRING_TEMPLATES, FONT_SCALE_PRESETS } from "@/lib/templates/typography-library";
import { DESIGN_ASSETS_CATALOG } from "@/lib/assets/asset-catalog";

describe("Site-Wide UI/UX Themes", () => {
  it("provides 25+ curated site-wide themes with complete design tokens", () => {
    expect(SITE_THEMES.length).toBeGreaterThanOrEqual(25);
    const headers = new Set(SITE_THEMES.map((t) => t.headerStyle));
    const heroes = new Set(SITE_THEMES.map((t) => t.heroVariant));
    const sections = new Set(SITE_THEMES.map((t) => t.sectionStyle));
    expect(headers.size).toBeGreaterThanOrEqual(10);
    expect(heroes.size).toBeGreaterThanOrEqual(10);
    expect(sections.size).toBeGreaterThanOrEqual(10);
    for (const theme of SITE_THEMES) {
      expect(theme.colors.primary_blue).toBeTruthy();
      expect(theme.colors.deep_blue).toBeTruthy();
      expect(theme.colors.nature_green).toBeTruthy();
      expect(theme.headerStyle).toBeTruthy();
      expect(theme.buttonRadius).toBeTruthy();
    }
  });
});

describe("Typography Studio & Design Asset Library", () => {
  it("provides at least 30 font pairing templates and 6 scale presets", () => {
    expect(FONT_PAIRING_TEMPLATES.length).toBeGreaterThanOrEqual(30);
    expect(FONT_SCALE_PRESETS.length).toBeGreaterThanOrEqual(6);
    for (const tpl of FONT_PAIRING_TEMPLATES) {
      expect(tpl.headingFont).toBeTruthy();
      expect(tpl.bodyFont).toBeTruthy();
    }
  });

  it("provides at least 150 unique design assets across all 12 categories", () => {
    expect(DESIGN_ASSETS_CATALOG.length).toBeGreaterThanOrEqual(150);
    const ids = new Set(DESIGN_ASSETS_CATALOG.map((a) => a.id));
    expect(ids.size).toBe(DESIGN_ASSETS_CATALOG.length);
    const categories = new Set(DESIGN_ASSETS_CATALOG.map((a) => a.category));
    expect(categories.size).toBe(12);
  });
});
