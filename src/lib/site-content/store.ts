import "server-only";
import { cache } from "react";
import { createCmsSupabase, createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { getGlobalSettings, getProjectBySlug } from "@/lib/data/cms-queries";
import { contentChanges, mergeContent } from "./merge";
import { nandanaBase } from "./nandana-base";
import { HOME_OWN, type HomeOwn } from "./areas/home";
import { SITE_OWN, type SiteOwn } from "./areas/site";
import { readHomeRecords, writeHomeRecords, type HomeRecords } from "./records/home";
import { siteRecords, writeSiteRecords, type SiteRecords } from "./records/site";
import { readSettings } from "./records/shared";
import type { NandanaContent } from "./areas/nandana";
import type { PageData, Permission } from "@/types/cms";

/*
 * Wording comes from two places. What shipped with the code keeps only the team's
 * changes, in one row of the `pages` table per area (the row never appears as a
 * page of its own). What already had a place in the CMS (home sections, brand
 * settings) is read from there and saved back there, so both screens agree.
 */

export interface ContentAreas {
  nandana: NandanaContent;
  home: HomeOwn & HomeRecords;
  site: SiteOwn & SiteRecords;
}
export type ContentAreaId = keyof ContentAreas;

type Bag = Record<string, unknown>;

interface Area {
  title: string;
  permission: Permission;
  /** Wording that ships with the code. */
  own: () => Promise<object>;
  /** Wording kept elsewhere in the CMS. */
  records?: {
    read: () => Promise<object>;
    write: (changed: never, userId?: string) => Promise<void>;
    /** The parts of the page, in the order visitors meet them. */
    order: string[];
  };
}

const AREAS: Record<ContentAreaId, Area> = {
  nandana: {
    title: "Website text: Nandana",
    permission: "content.edit",
    own: async () => nandanaBase(await getProjectBySlug("nandana", true)),
  },
  home: {
    title: "Website text: Home page",
    permission: "content.edit",
    own: async () => HOME_OWN,
    records: {
      read: readHomeRecords,
      write: writeHomeRecords,
      order: ["hero", "developments", "nandana", "photoStrip", "intro", "approach", "partnerships", "investors", "landowners", "reasons", "founder", "closing", "faq"],
    },
  },
  site: {
    title: "Website text: Header and footer",
    // These are the brand settings, so the same permission guards them.
    permission: "settings.manage",
    own: async () => SITE_OWN,
    records: {
      read: async () => siteRecords(await readSettings()),
      write: writeSiteRecords,
      order: ["header", "footer"],
    },
  },
};

export const isContentArea = (id: string): id is ContentAreaId => Object.hasOwn(AREAS, id);
export const areaPermission = (area: ContentAreaId) => AREAS[area].permission;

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

/** Wording that shipped with the code, with the team's changes on top. */
async function ownContent(area: ContentAreaId, forEditing: boolean) {
  const base = (await AREAS[area].own()) as Bag;
  try {
    return { base, content: mergeContent(base, await readChanges(area, forEditing)) };
  } catch (error) {
    if (forEditing) throw error;
    return { base, content: base };
  }
}

/** Both sources as one object, parts in page order. */
function combine(area: ContentAreaId, own: Bag, records: Bag): Bag {
  const order = AREAS[area].records?.order ?? Object.keys(own);
  return Object.fromEntries(
    order.map((part) => [part, { ...(records[part] as Bag | undefined), ...(own[part] as Bag | undefined) }])
  );
}

/** What visitors see. */
export async function getNandanaContent(): Promise<NandanaContent> {
  return (await ownContent("nandana", false)).content as unknown as NandanaContent;
}

export async function getHomeOwn(): Promise<HomeOwn> {
  return (await ownContent("home", false)).content as unknown as HomeOwn;
}

export const getSiteChrome = cache(async (): Promise<SiteOwn & SiteRecords> => {
  const [own, settings] = await Promise.all([ownContent("site", false), getGlobalSettings()]);
  return combine("site", own.content, siteRecords(settings)) as unknown as SiteOwn & SiteRecords;
});

/** For the editor: what is live now, and what "use the original" returns to. */
export async function getEditableContent(area: ContentAreaId) {
  const records = ((await AREAS[area].records?.read()) ?? {}) as Bag;
  const { base, content } = await ownContent(area, true);
  if (!AREAS[area].records) return { original: base, content };
  return { original: combine(area, base, records), content: combine(area, content, records) };
}

export async function saveSiteContent(area: ContentAreaId, value: unknown, loaded: unknown, userId?: string) {
  const { records, title } = AREAS[area];
  const own = (await AREAS[area].own()) as Bag;

  if (records) {
    // Only what changed since the screen was opened, so another screen's edits survive.
    const now = (await records.read()) as Bag;
    const changed = contentChanges(mergeContent(now, loaded ?? now), mergeContent(now, value));
    if (changed) await records.write(changed as never, userId);
  }

  const changes = contentChanges(own, mergeContent(own, value)) ?? {};
  const row = {
    slug: slugFor(area),
    title,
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
  } else {
    const supabase = await createCmsSupabase();
    let { error } = await supabase.from("pages").upsert({ ...row, updated_by: userId }, { onConflict: "slug" });
    // A sign-in without a team profile row cannot be named as the editor.
    if (error?.message.toLowerCase().includes("foreign key")) {
      ({ error } = await supabase.from("pages").upsert(row, { onConflict: "slug" }));
    }
    if (error) throw new Error(error.message);
  }
  return (await getEditableContent(area)).content;
}
