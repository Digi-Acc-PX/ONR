import { revalidatePath } from "next/cache";
import { createAdminSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import {
  DEFAULT_GLOBAL_SETTINGS,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_PAGES,
  DEFAULT_PROJECTS,
} from "@/lib/default-data";

export const CMS_CODE_VERSION = "2026-12-20-nandana-logo";

let lastCheckedVersionInMemory: string | null = null;

export interface CmsSyncResult {
  ok: boolean;
  codeVersion: string;
  mode: "supabase" | "demo";
  syncedProjects: number;
  syncedPages: number;
  syncedHomepageSections: number;
  syncedAt: string;
}

export function revalidateAllPublicRoutes(extraSlugs: string[] = []): void {
  const routes = [
    "/",
    "/nandana",
    "/nandana/map",
    "/projects",
    "/about",
    "/approach",
    "/investors",
    "/landowners",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
    ...extraSlugs,
  ];
  for (const route of routes) {
    try {
      revalidatePath(route);
    } catch {
      // Safe no-op outside Next.js request context
    }
  }
}

/**
 * forceAll replaces CMS content with the code defaults. checkMissing only adds what is absent,
 * even when this code version has already been synced.
 */
export async function syncCodeToCms(forceAll = false, checkMissing = false): Promise<CmsSyncResult> {
  const now = new Date().toISOString();

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    if (forceAll || checkMissing || lastCheckedVersionInMemory !== CMS_CODE_VERSION) {
      for (const proj of DEFAULT_PROJECTS) {
        const idx = store.projects.findIndex((p) => p.slug === proj.slug);
        if (idx === -1) {
          store.projects.push({ ...proj, updated_at: now });
        } else if (forceAll) {
          store.projects[idx] = { ...store.projects[idx], ...proj, id: store.projects[idx].id, updated_at: now };
        }
      }
      for (const page of DEFAULT_PAGES) {
        const idx = store.pages.findIndex((p) => p.slug === page.slug);
        if (idx === -1) {
          store.pages.push({ ...page, updated_at: now });
        } else if (forceAll) {
          store.pages[idx] = { ...store.pages[idx], ...page, id: store.pages[idx].id, updated_at: now };
        }
      }
      if (forceAll || store.homepageSections.length === 0) {
        store.homepageSections = DEFAULT_HOMEPAGE_SECTIONS.map((s) => ({ ...s, updated_at: now }));
      }
      lastCheckedVersionInMemory = CMS_CODE_VERSION;
    }

    revalidateAllPublicRoutes();
    return {
      ok: true,
      codeVersion: CMS_CODE_VERSION,
      mode: "demo",
      syncedProjects: DEFAULT_PROJECTS.length,
      syncedPages: DEFAULT_PAGES.length,
      syncedHomepageSections: DEFAULT_HOMEPAGE_SECTIONS.length,
      syncedAt: now,
    };
  }

  const supabase = createAdminSupabase();

  if (!forceAll && !checkMissing && lastCheckedVersionInMemory === CMS_CODE_VERSION) {
    return {
      ok: true,
      codeVersion: CMS_CODE_VERSION,
      mode: "supabase",
      syncedProjects: 0,
      syncedPages: 0,
      syncedHomepageSections: 0,
      syncedAt: now,
    };
  }

  // Check stored code version in global_settings.seo_defaults
  const { data: settingsRow } = await supabase
    .from("global_settings")
    .select("id, seo_defaults")
    .eq("site_key", "default")
    .maybeSingle();

  const currentSeo = (settingsRow?.seo_defaults || {}) as Record<string, unknown>;
  const storedVersion = String(currentSeo.cms_code_version || "");

  if (!forceAll && !checkMissing && storedVersion === CMS_CODE_VERSION) {
    lastCheckedVersionInMemory = CMS_CODE_VERSION;
    return {
      ok: true,
      codeVersion: CMS_CODE_VERSION,
      mode: "supabase",
      syncedProjects: 0,
      syncedPages: 0,
      syncedHomepageSections: 0,
      syncedAt: String(currentSeo.cms_last_synced_at || now),
    };
  }

  // 1. Sync Projects. A code update only adds what is missing; edits made in the CMS are kept.
  //    Existing rows are replaced only by an explicit, confirmed reset (forceAll).
  for (const proj of DEFAULT_PROJECTS) {
    const { data: existing } = await supabase
      .from("projects")
      .select("id")
      .eq("slug", proj.slug)
      .maybeSingle();

    if (existing?.id) {
      if (forceAll) {
        await supabase
          .from("projects")
          .update({
            name: proj.name,
            category: proj.category,
            status_label: proj.status_label,
            relationship_type: proj.relationship_type,
            relationship_disclosure: proj.relationship_disclosure,
            developer_name: proj.developer_name,
            location: proj.location,
            short_description: proj.short_description,
            full_description: proj.full_description,
            hero_config: proj.hero_config,
            highlights: proj.highlights,
            amenities: proj.amenities,
            specifications: proj.specifications,
            location_advantages: proj.location_advantages,
            gallery: proj.gallery,
            microsite_branding: proj.microsite_branding,
            is_featured: proj.is_featured,
            is_published: proj.is_published,
            updated_at: now,
          })
          .eq("id", existing.id);
      }
    } else {
      await supabase.from("projects").insert({
        ...proj,
        id: undefined,
        updated_at: now,
      });
    }
  }

  // 2. Sync Pages (insert missing pages, or update all on forceAll)
  for (const page of DEFAULT_PAGES) {
    const { data: existing } = await supabase
      .from("pages")
      .select("id")
      .eq("slug", page.slug)
      .maybeSingle();

    if (existing?.id) {
      if (forceAll) {
        await supabase
          .from("pages")
          .update({
            title: page.title,
            hero_config: page.hero_config,
            sections: page.sections,
            is_published: page.is_published,
            updated_at: now,
          })
          .eq("id", existing.id);
      }
    } else {
      await supabase.from("pages").insert({
        ...page,
        id: undefined,
        updated_at: now,
      });
    }
  }

  // 3. Sync Homepage Sections (insert missing section_keys, or update all on forceAll)
  for (const sec of DEFAULT_HOMEPAGE_SECTIONS) {
    const { data: existing } = await supabase
      .from("homepage_sections")
      .select("id")
      .eq("section_key", sec.section_key)
      .maybeSingle();

    if (existing?.id) {
      if (forceAll) {
        await supabase
          .from("homepage_sections")
          .update({
            section_type: sec.section_type,
            title: sec.title,
            subtitle: sec.subtitle,
            content: sec.content,
            media_url: sec.media_url,
            mobile_media_url: sec.mobile_media_url,
            video_url: sec.video_url,
            cta_primary_label: sec.cta_primary_label,
            cta_primary_href: sec.cta_primary_href,
            cta_secondary_label: sec.cta_secondary_label,
            cta_secondary_href: sec.cta_secondary_href,
            sort_order: sec.sort_order,
            is_visible: sec.is_visible,
            is_published: sec.is_published,
            updated_at: now,
          })
          .eq("id", existing.id);
      }
    } else {
      await supabase.from("homepage_sections").insert({
        ...sec,
        id: undefined,
        updated_at: now,
      });
    }
  }

  // 4. Stamp CMS code version in global_settings
  const nextSeo = {
    ...currentSeo,
    cms_code_version: CMS_CODE_VERSION,
    cms_last_synced_at: now,
  };

  if (settingsRow?.id) {
    await supabase
      .from("global_settings")
      .update({ seo_defaults: nextSeo, updated_at: now })
      .eq("id", settingsRow.id);
  } else {
    await supabase.from("global_settings").insert({
      ...DEFAULT_GLOBAL_SETTINGS,
      id: undefined,
      seo_defaults: nextSeo,
      updated_at: now,
    });
  }

  lastCheckedVersionInMemory = CMS_CODE_VERSION;
  revalidateAllPublicRoutes(DEFAULT_PROJECTS.map((p) => `/projects/${p.slug}`));

  return {
    ok: true,
    codeVersion: CMS_CODE_VERSION,
    mode: "supabase",
    syncedProjects: DEFAULT_PROJECTS.length,
    syncedPages: DEFAULT_PAGES.length,
    syncedHomepageSections: DEFAULT_HOMEPAGE_SECTIONS.length,
    syncedAt: now,
  };
}
