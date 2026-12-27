import "server-only";
import { createCmsSupabase, createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { getProjectBySlug } from "@/lib/data/cms-queries";
import { contentChanges, mergeContent } from "./merge";
import { nandanaBase } from "./nandana-base";
import type { NandanaContent } from "./areas/nandana";
import type { PageData } from "@/types/cms";

/*
 * Each area of the site keeps one row in the `pages` table, holding only what the
 * team changed. The row never appears as a page of its own.
 */

export interface ContentAreas {
  nandana: NandanaContent;
}
export type ContentAreaId = keyof ContentAreas;

const AREAS: { [K in ContentAreaId]: { title: string; base: () => Promise<ContentAreas[K]> } } = {
  nandana: {
    title: "Website text: Nandana",
    base: async () => nandanaBase(await getProjectBySlug("nandana", true)),
  },
};

export const isContentArea = (id: string): id is ContentAreaId => Object.hasOwn(AREAS, id);

export const CONTENT_SLUG_PREFIX = "_content-";
const slugFor = (area: ContentAreaId) => `${CONTENT_SLUG_PREFIX}${area}`;

async function readChanges(area: ContentAreaId, forEditing: boolean): Promise<unknown> {
  if (!isSupabaseConfigured()) {
    const row = getDemoStore().pages.find((p) => p.slug === slugFor(area));
    return (row?.hero_config as { content?: unknown } | undefined)?.content;
  }
  const supabase = forEditing ? await createCmsSupabase() : await createServerSupabase();
  const { data, error } = await supabase
    .from("pages")
    .select("hero_config")
    .eq("slug", slugFor(area))
    .maybeSingle();
  // The editor must not mistake "could not read" for "nothing changed yet".
  if (error && forEditing) throw new Error(error.message);
  return (data?.hero_config as { content?: unknown } | undefined)?.content;
}

/** What visitors see: the defaults with the team's changes on top. */
export async function getSiteContent<K extends ContentAreaId>(area: K): Promise<ContentAreas[K]> {
  const base = await AREAS[area].base();
  try {
    return mergeContent(base, await readChanges(area, false));
  } catch {
    return base;
  }
}

/** For the editor: what is live now, and what "use the original" returns to. */
export async function getEditableContent<K extends ContentAreaId>(area: K) {
  const base = await AREAS[area].base();
  return { original: base, content: mergeContent(base, await readChanges(area, true)) };
}

export async function saveSiteContent<K extends ContentAreaId>(area: K, value: unknown, userId?: string) {
  const base = await AREAS[area].base();
  const content = mergeContent(base, value);
  const changes = contentChanges(base, content) ?? {};
  const row = {
    slug: slugFor(area),
    title: AREAS[area].title,
    page_type: "site_content",
    hero_config: { content: changes },
    sections: [],
    is_published: true,
    is_system_page: true,
    updated_at: new Date().toISOString(),
  };

  if (!isSupabaseConfigured()) {
    const pages = getDemoStore().pages;
    const at = pages.findIndex((p) => p.slug === row.slug);
    const page = { ...row, id: `content-${area}` } as unknown as PageData;
    if (at === -1) pages.push(page);
    else pages[at] = page;
    return content;
  }

  const supabase = await createCmsSupabase();
  let { error } = await supabase.from("pages").upsert({ ...row, updated_by: userId }, { onConflict: "slug" });
  // A sign-in without a team profile row cannot be named as the editor.
  if (error?.message.toLowerCase().includes("foreign key")) {
    ({ error } = await supabase.from("pages").upsert(row, { onConflict: "slug" }));
  }
  if (error) throw new Error(error.message);
  return content;
}
