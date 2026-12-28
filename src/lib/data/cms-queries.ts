import { withOwnPhotos } from "@/lib/content/own-photos";
import { cookies } from "next/headers";
import { createAdminSupabase, createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  DEFAULT_GLOBAL_SETTINGS,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_PAGES,
  DEFAULT_PROJECTS,
} from "@/lib/default-data";
import { getDemoStore } from "@/lib/data/demo-store";
import { SITE_THEMES } from "@/lib/templates/site-themes";
import type {
  GlobalSettings,
  HomepageSection,
  PageData,
  Project,
  SeoMetadata,
} from "@/types/cms";

/**
 * True when a row exists, published or not. Visitors cannot read drafts, so without this check an
 * unpublished item looks "missing" and the built-in default would be shown in its place.
 */
async function existsInDatabase(table: "pages" | "projects", slug: string): Promise<boolean> {
  try {
    const { data } = await createAdminSupabase().from(table).select("id").eq("slug", slug).maybeSingle();
    return Boolean(data);
  } catch {
    return false;
  }
}

export async function getGlobalSettings(): Promise<GlobalSettings> {
  let settings: GlobalSettings = DEFAULT_GLOBAL_SETTINGS;

  if (!isSupabaseConfigured()) {
    settings = getDemoStore().settings;
  } else {
    try {
      const supabase = await createServerSupabase();
      const { data, error } = await supabase
        .from("global_settings")
        .select("*")
        .eq("site_key", "default")
        .single();
      if (!error && data) {
        settings = data as GlobalSettings;
      }
    } catch {
      settings = DEFAULT_GLOBAL_SETTINGS;
    }
  }

  try {
    const cookieStore = await cookies();
    const previewThemeId = cookieStore.get("onr_preview_theme")?.value;
    if (previewThemeId) {
      const seoExtra = (settings.seo_defaults || {}) as Record<string, unknown>;
      const customThemes = Array.isArray(seoExtra.saved_themes)
        ? (seoExtra.saved_themes as typeof SITE_THEMES)
        : [];
      const theme = [...SITE_THEMES, ...customThemes].find((t) => t.id === previewThemeId);
      if (theme) {
        return {
          ...settings,
          brand_colors: theme.colors,
          header_ctas: {
            ...settings.header_ctas,
            style: theme.headerStyle,
          } as GlobalSettings["header_ctas"],
          typography: {
            ...settings.typography,
            button_radius: theme.buttonRadius,
            hero_variant: theme.heroVariant,
            card_style: theme.cardStyle,
            font_pairing: theme.fontPairing,
            title_bar_style: theme.titleBarStyle,
            section_style: theme.sectionStyle,
            footer_style: theme.footerStyle,
            is_dark: theme.isDark ? "true" : "false",
            hairline_color: theme.hairlineColor || "#DCE6EE",
          } as GlobalSettings["typography"],
        };
      }
    }
  } catch {
    // Outside request context (e.g., build/unit tests)
  }

  return settings;
}

export async function getHomepageSections(includeAll = false): Promise<HomepageSection[]> {
  if (!isSupabaseConfigured()) {
    const sections = getDemoStore().homepageSections;
    return includeAll ? sections : sections.filter((s) => s.is_visible && s.is_published);
  }
  try {
    const supabase = await createServerSupabase();
    let query = supabase
      .from("homepage_sections")
      .select("*")
      .order("sort_order", { ascending: true });
    if (!includeAll) {
      query = query.eq("is_visible", true).eq("is_published", true);
    }
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return includeAll
        ? DEFAULT_HOMEPAGE_SECTIONS
        : DEFAULT_HOMEPAGE_SECTIONS.filter((s) => s.is_visible && s.is_published);
    }
    return data as HomepageSection[];
  } catch {
    return DEFAULT_HOMEPAGE_SECTIONS;
  }
}

export async function getPageBySlug(slug: string): Promise<PageData | null> {
  if (!isSupabaseConfigured()) {
    return getDemoStore().pages.find((p) => p.slug === slug && p.is_published) ?? null;
  }
  try {
    const supabase = await createServerSupabase();
    const { data, error } = await supabase
      .from("pages")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .single();
    if (error || !data) {
      if (await existsInDatabase("pages", slug)) return null;
      return DEFAULT_PAGES.find((p) => p.slug === slug && p.is_published) ?? null;
    }
    return data as PageData;
  } catch {
    return DEFAULT_PAGES.find((p) => p.slug === slug && p.is_published) ?? null;
  }
}

async function readProjects(publishedOnly: boolean): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    const list = getDemoStore().projects;
    return publishedOnly ? list.filter((p) => p.is_published) : list;
  }
  try {
    const supabase = await createServerSupabase();
    let query = supabase.from("projects").select("*").order("created_at", { ascending: false });
    if (publishedOnly) {
      query = query.eq("is_published", true);
    }
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return publishedOnly ? DEFAULT_PROJECTS.filter((p) => p.is_published) : DEFAULT_PROJECTS;
    }
    return data as Project[];
  } catch {
    return DEFAULT_PROJECTS;
  }
}

async function readProjectBySlug(
  slug: string,
  publishedOnly: boolean
): Promise<Project | null> {
  if (!isSupabaseConfigured()) {
    return (
      getDemoStore().projects.find(
        (p) => p.slug === slug && (!publishedOnly || p.is_published)
      ) ?? null
    );
  }
  try {
    const supabase = await createServerSupabase();
    let query = supabase.from("projects").select("*").eq("slug", slug);
    if (publishedOnly) {
      query = query.eq("is_published", true);
    }
    const { data, error } = await query.single();
    if (error || !data) {
      if (publishedOnly && (await existsInDatabase("projects", slug))) return null;
      return (
        DEFAULT_PROJECTS.find(
          (p) => p.slug === slug && (!publishedOnly || p.is_published)
        ) ?? null
      );
    }
    return data as Project;
  } catch {
    return null;
  }
}

async function readProjectByDomain(hostOrDomain: string): Promise<Project | null> {
  const cleanHost = hostOrDomain.toLowerCase().split(":")[0];
  const rootDomain = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || "oneninerezo.com").toLowerCase();

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const mapped = store.domains.find((d) => d.domain.toLowerCase() === cleanHost);
    if (mapped) {
      return store.projects.find((p) => p.id === mapped.project_id && p.is_published) ?? null;
    }
    const sub = cleanHost.endsWith(`.${rootDomain}`)
      ? cleanHost.replace(`.${rootDomain}`, "")
      : cleanHost.endsWith(".localhost")
      ? cleanHost.replace(".localhost", "")
      : null;
    if (sub && sub !== "www") {
      return (
        store.projects.find(
          (p) => p.slug === sub && p.is_published && p.is_microsite_enabled
        ) ?? null
      );
    }
    return null;
  }

  try {
    const supabase = await createServerSupabase();
    const { data: domainRow } = await supabase
      .from("domains")
      .select("project_id")
      .eq("domain", cleanHost)
      .single();

    if (domainRow?.project_id) {
      const { data: project } = await supabase
        .from("projects")
        .select("*")
        .eq("id", domainRow.project_id)
        .eq("is_published", true)
        .single();
      if (project) return project as Project;
    }

    const sub = cleanHost.endsWith(`.${rootDomain}`)
      ? cleanHost.replace(`.${rootDomain}`, "")
      : cleanHost.endsWith(".localhost")
      ? cleanHost.replace(".localhost", "")
      : null;

    if (sub && sub !== "www") {
      const { data: project } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", sub)
        .eq("is_published", true)
        .eq("is_microsite_enabled", true)
        .single();
      if (project) return project as Project;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getProjects(publishedOnly = true): Promise<Project[]> {
  const projects = await readProjects(publishedOnly);
  return publishedOnly ? projects.map((project) => withOwnPhotos(project)) : projects;
}

export async function getProjectBySlug(slug: string, publishedOnly = true): Promise<Project | null> {
  const project = await readProjectBySlug(slug, publishedOnly);
  return publishedOnly ? withOwnPhotos(project) : project;
}

export async function getProjectByDomain(hostOrDomain: string): Promise<Project | null> {
  return withOwnPhotos(await readProjectByDomain(hostOrDomain));
}

export async function getSeoMetadata(
  entityType: SeoMetadata["entity_type"],
  entityId: string
): Promise<SeoMetadata | null> {
  if (!isSupabaseConfigured()) {
    return (
      getDemoStore().seo.find(
        (s) => s.entity_type === entityType && s.entity_id === entityId
      ) ?? null
    );
  }
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("seo_metadata")
      .select("*")
      .eq("entity_type", entityType)
      .eq("entity_id", entityId)
      .single();
    return (data as SeoMetadata | null) ?? null;
  } catch {
    return null;
  }
}
