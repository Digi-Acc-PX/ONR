import "server-only";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { DEFAULT_PAGES } from "@/lib/default-data";
import type { PageBlock, PageData } from "@/types/cms";
import type { Bag } from "./shared";

/*
 * What a page already keeps in its row under "Pages". Both screens read and write
 * the same row, so a change made on one shows on the other.
 */

const stock = (slug: string) => DEFAULT_PAGES.find((p) => p.slug === slug)!;

/** The row as saved, published or not. A failed read is an error, never "use the defaults". */
export async function readPageRow(slug: string): Promise<PageData> {
  if (!isSupabaseConfigured()) return getDemoStore().pages.find((p) => p.slug === slug) ?? stock(slug);
  const supabase = await createCmsSupabase();
  const { data, error } = await supabase.from("pages").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as PageData | null) ?? stock(slug);
}

type PagePatch = Partial<Pick<PageData, "hero_config" | "sections">>;

export async function patchPageRow(slug: string, patch: (now: PageData) => PagePatch, userId?: string) {
  const now = await readPageRow(slug);
  const changes = { ...patch(now), updated_at: new Date().toISOString() };

  if (!isSupabaseConfigured()) {
    const pages = getDemoStore().pages;
    const at = pages.findIndex((p) => p.slug === slug);
    if (at === -1) pages.push({ ...now, ...changes });
    else pages[at] = { ...now, ...changes };
    return;
  }
  const supabase = await createCmsSupabase();
  const write = async (who: Bag) => {
    const updated = await supabase.from("pages").update({ ...changes, ...who }).eq("slug", slug).select("slug");
    if (updated.error || updated.data?.length) return updated.error;
    // The built-in ids are labels; the database gives each row its own.
    return (await supabase.from("pages").insert({ ...now, id: undefined, ...changes, ...who })).error;
  };
  let error = await write({ updated_by: userId });
  // A sign-in without a team profile row cannot be named as the editor.
  if (error?.message.toLowerCase().includes("foreign key")) error = await write({});
  if (error) throw new Error(error.message);
}

export type HeroRecords = { eyebrow: string; headline: string; intro: string };

export const heroRecords = (page: PageData): HeroRecords => ({
  eyebrow: page.hero_config?.eyebrow || "",
  headline: page.hero_config?.headline || page.title,
  intro: page.hero_config?.description || "",
});

export const applyHero = (page: PageData, change: Partial<HeroRecords> & { photo?: string }) => ({
  ...page.hero_config,
  ...(change.eyebrow !== undefined && { eyebrow: change.eyebrow }),
  ...(change.headline !== undefined && { headline: change.headline }),
  ...(change.intro !== undefined && { description: change.intro }),
  ...(change.photo !== undefined && { image: change.photo }),
});

/** A block added under "Pages". Only what it actually holds is offered for editing. */
export type BlockRecords = {
  show: boolean;
  title?: string;
  subtitle?: string;
  text?: string;
  points?: string[];
  button?: string;
  photo?: string;
};

const BLOCK_FIELDS = [
  ["title", "title"],
  ["subtitle", "subtitle"],
  ["text", "body"],
  ["button", "ctaLabel"],
  ["photo", "image"],
] as const;

type Field = (typeof BLOCK_FIELDS)[number][0] | "points";

/** What each kind of block actually prints; editing anything else would change nothing. */
const SHOWN: Partial<Record<PageBlock["type"], Field[]>> = {
  hero: ["title", "subtitle", "button", "photo"],
  text_image: ["title", "text", "photo"],
  full_width_image: ["title", "photo"],
  image_gallery: ["title"],
  video: ["title", "subtitle"],
  project_grid: ["title"],
  features: ["title", "points"],
  amenities: ["title", "points"],
  specifications: ["title"],
  location_map: ["title", "text"],
  statistics: ["title"],
  testimonials: ["title"],
  downloads: ["title"],
  cta: ["title", "subtitle", "button"],
  enquiry_form: ["title", "subtitle"],
  founder_message: ["title", "subtitle", "text", "photo"],
};

export function blockRecords(blocks: PageBlock[]): Record<string, BlockRecords> {
  return Object.fromEntries(
    blocks.map((block) => {
      const fields: BlockRecords = { show: !block.isHidden };
      const shown = SHOWN[block.type] ?? ["title", "text"];
      for (const [name, stored] of BLOCK_FIELDS) if (shown.includes(name) && block[stored]) fields[name] = block[stored];
      const points = block.items?.filter((item) => typeof item === "string");
      if (shown.includes("points") && points?.length) fields.points = points;
      return [block.id, fields];
    })
  );
}

export function applyBlocks(sections: PageBlock[], changes: Record<string, Partial<BlockRecords>> = {}): PageBlock[] {
  return sections.map((block) => {
    const change = changes[block.id];
    if (!change) return block;
    const next: PageBlock = { ...block };
    for (const [name, stored] of BLOCK_FIELDS) if (change[name] !== undefined) next[stored] = change[name];
    if (change.points) next.items = change.points;
    if (change.show !== undefined) next.isHidden = !change.show;
    return next;
  });
}

/** Investors, landowners, contact and approach: the heading area and any blocks. */
export const simplePageRecords = (page: PageData) => ({
  hero: heroRecords(page),
  blocks: blockRecords(page.sections || []),
});

export type SimplePageRecords = ReturnType<typeof simplePageRecords>;

export const writeSimplePage =
  (slug: string) => async (changed: Partial<SimplePageRecords>, userId?: string) =>
    patchPageRow(
      slug,
      (page) => ({
        hero_config: applyHero(page, changed.hero ?? {}),
        sections: applyBlocks(page.sections || [], changed.blocks),
      }),
      userId
    );
