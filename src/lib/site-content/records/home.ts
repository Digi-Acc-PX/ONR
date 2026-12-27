import "server-only";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { DEFAULT_HOMEPAGE_SECTIONS } from "@/lib/default-data";
import { DEFAULT_HERO_SCENES, DEFAULT_MARQUEE_TILES } from "../areas/home";
import { photoSrc } from "../photo";
import { patchSettings, readSettings, type Bag } from "./shared";
import type { GlobalSettings, HomepageSection } from "@/types/cms";

type Scene = { id?: string; label?: string; image?: string; videoUrl?: string; location?: string; href?: string };
type Pair = { title?: string; description?: string; step?: string };
type Tile = { src: string; label: string; href: string };

/** Same rule as the home page: the old placeholder drawings give way to real pictures. */
const PLACEHOLDERS = ["hero-architecture.svg", "intro-courtyard.svg", "vision-landscape.svg", "weekend-homes.svg", "cta-greenery.svg"];
const picture = (url: string | undefined, fallback: string) =>
  !url || url.includes("placeholder") || PLACEHOLDERS.some((name) => url.endsWith(name)) ? fallback : url;

const FOUNDER_MESSAGE =
  "At One Nine Rezo, we build developments that stay relevant for decades — rooted in clean title, honest architecture, and thoughtful human spaces.";
const FOUNDER_BIO = "Leading land acquisition, architectural direction, and community delivery across Hyderabad.";
const written = (text: unknown, fallback: string) => {
  const value = String(text || "");
  return !value || value.includes("Editable in CMS") ? fallback : value;
};

const stock = (key: string) => DEFAULT_HOMEPAGE_SECTIONS.find((s) => s.section_key === key)!;

async function readSections(): Promise<HomepageSection[]> {
  if (!isSupabaseConfigured()) return getDemoStore().homepageSections;
  const supabase = await createCmsSupabase();
  const { data, error } = await supabase.from("homepage_sections").select("*").order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return data?.length ? (data as HomepageSection[]) : DEFAULT_HOMEPAGE_SECTIONS;
}

/*
 * The page shows the built-in sections only while the table is empty, so the first
 * save creates all of them: one saved alone would be the only one the page shows.
 */
async function createMissingSections(edited: string[]) {
  const supabase = await createCmsSupabase();
  const { data, error } = await supabase.from("homepage_sections").select("section_key");
  if (error) throw new Error(error.message);
  const there = new Set((data ?? []).map((row) => row.section_key));
  const missing = DEFAULT_HOMEPAGE_SECTIONS.filter(
    (s) => !there.has(s.section_key) && (!there.size || edited.includes(s.section_key))
  );
  if (!missing.length) return;
  // The built-in ids are labels; the database gives each row its own.
  const rows = missing.map((section) => ({ ...section, id: undefined, updated_at: new Date().toISOString() }));
  const added = await supabase.from("homepage_sections").insert(rows);
  if (added.error) throw new Error(added.error.message);
}

/** The home page's own CMS sections, flattened into the order visitors meet them. */
export async function readHomeRecords() {
  const [sections, settings] = await Promise.all([readSections(), readSettings()]);
  const section = (key: string) => sections.find((s) => s.section_key === key) ?? stock(key);
  const content = (key: string) => (section(key).content ?? {}) as Bag;
  const list = <T,>(key: string, name: string): T[] => {
    const items = content(key)[name] as T[] | undefined;
    return items?.length ? items : ((stock(key).content as Bag)[name] as T[]);
  };
  const pairs = (key: string, name: string) =>
    list<Pair>(key, name).map((item) => ({ title: item.title ?? "", text: item.description ?? "" }));

  const hero = section("hero");
  const primary = picture(hero.media_url, "/projects/nandana/footage/hero-morning-sky.jpg");
  const stored = content("hero").heroSlides as Scene[] | undefined;
  const kept = stored?.filter((s) => s?.image);
  const scenes: Scene[] = kept?.length
    ? kept
    : [
        { id: "cms-primary", label: "Featured", image: primary, location: "One Nine Rezo Flagship", href: "/projects" },
        ...DEFAULT_HERO_SCENES.filter((s) => s.image !== primary),
      ];

  const tiles = (settings.footer_config as { marquee_tiles?: Tile[] } | undefined)?.marquee_tiles;
  const strip = (tiles?.length ? tiles : DEFAULT_MARQUEE_TILES).filter(
    (tile, i, all) => all.findIndex((other) => other.src === tile.src) === i
  );

  const intro = section("intro");
  const approach = section("approach");
  const investors = section("investors");
  const landowners = section("landowners");
  const why = section("why_onr");
  const founder = section("founder");
  const closing = section("final_cta");

  return {
    hero: {
      eyebrow: String(content("hero").eyebrow || "ONE NINE REZO PRIVATE LIMITED • HYDERABAD"),
      title: hero.title ?? "",
      subtitle: hero.subtitle ?? "",
      primaryButton: hero.cta_primary_label ?? "",
      primaryLink: hero.cta_primary_href ?? "",
      secondaryButton: hero.cta_secondary_label ?? "",
      secondaryLink: hero.cta_secondary_href ?? "",
      slides: scenes.map((s) => ({
        photo: s.image ?? "",
        name: (s.label ?? "").replace(/^\s*\d+\s*[·.\-–]\s*/, ""),
        place: s.location ?? "",
        link: s.href ?? "",
        videoUrl: s.videoUrl ?? "",
        id: s.id ?? "",
      })),
    },
    photoStrip: { photos: strip.map((t) => ({ photo: t.src, name: t.label, link: t.href })) },
    intro: {
      title: intro.title ?? "",
      text: intro.subtitle ?? "",
      moreText: String(content("intro").body_secondary ?? ""),
      points: pairs("intro", "principles"),
      button: intro.cta_primary_label ?? "",
      buttonLink: intro.cta_primary_href || "/about",
      photo: intro.media_url || "/projects/mycasa/gardens.jpg",
    },
    approach: {
      title: approach.title ?? "",
      intro: approach.subtitle ?? "",
      steps: list<Pair>("approach", "stages").map((s) => ({
        number: s.step ?? "",
        title: s.title ?? "",
        text: s.description ?? "",
      })),
    },
    investors: {
      title: investors.title ?? "",
      intro: investors.subtitle ?? "",
      points: pairs("investors", "points"),
      smallPrint: String(content("investors").disclaimer ?? ""),
    },
    landowners: {
      title: landowners.title ?? "",
      intro: landowners.subtitle ?? "",
      smallPrint: String(content("landowners").disclaimer ?? ""),
    },
    reasons: { title: why.title ?? "", intro: why.subtitle ?? "", reasons: pairs("why_onr", "pillars") },
    founder: {
      title: founder.title ?? "",
      quote: founder.subtitle ?? "",
      message: written(content("founder").message, FOUNDER_MESSAGE),
      bio: written(content("founder").bio, FOUNDER_BIO),
      photo: picture(founder.media_url, "/projects/nandana/footage/veranda-morning.jpg"),
      button: founder.cta_primary_label ?? "",
      buttonLink: founder.cta_primary_href || "/about",
    },
    closing: {
      title: closing.title ?? "",
      text: closing.subtitle ?? "",
      photo: picture(closing.media_url, "/projects/nandana/footage/open-dining-twilight.jpg"),
      button: closing.cta_primary_label ?? "",
      buttonLink: closing.cta_primary_href || "/landowners",
      secondButton: closing.cta_secondary_label ?? "",
      secondButtonLink: closing.cta_secondary_href || "/contact",
    },
  };
}

export type HomeRecords = Awaited<ReturnType<typeof readHomeRecords>>;
type Changed = { [K in keyof HomeRecords]?: Partial<HomeRecords[K]> };

/** Which column or content key each edited field is saved in. */
const COLUMNS: Record<string, keyof HomepageSection> = {
  title: "title",
  subtitle: "subtitle",
  intro: "subtitle",
  text: "subtitle",
  quote: "subtitle",
  photo: "media_url",
  primaryButton: "cta_primary_label",
  primaryLink: "cta_primary_href",
  secondaryButton: "cta_secondary_label",
  secondaryLink: "cta_secondary_href",
  button: "cta_primary_label",
  buttonLink: "cta_primary_href",
  secondButton: "cta_secondary_label",
  secondButtonLink: "cta_secondary_href",
};
const SECTIONS: Record<string, string> = {
  hero: "hero",
  intro: "intro",
  approach: "approach",
  investors: "investors",
  landowners: "landowners",
  reasons: "why_onr",
  founder: "founder",
  closing: "final_cta",
};

const toPairs = (items: Array<{ title: string; text: string }>) =>
  items.map((item) => ({ title: item.title, description: item.text }));

function sectionPatch(area: string, fields: Bag) {
  const columns: Bag = {};
  const content: Bag = {};
  for (const [name, value] of Object.entries(fields)) {
    if (name === "slides") {
      const used = new Set<string>();
      content.heroSlides = (value as HomeRecords["hero"]["slides"]).map((slide, i) => {
        // A copied slide arrives with the id of the one it was copied from.
        const id = slide.id && !used.has(slide.id) ? slide.id : `slide-${Date.now()}-${i}`;
        used.add(id);
        return {
          id,
          label: slide.name,
          image: photoSrc(slide.photo, "w"),
          location: slide.place,
          href: slide.link,
          ...(slide.videoUrl && { videoUrl: slide.videoUrl }),
        };
      });
    } else if (name === "points") {
      content[area === "intro" ? "principles" : "points"] = toPairs(value as never);
    } else if (name === "reasons") {
      content.pillars = toPairs(value as never);
    } else if (name === "steps") {
      content.stages = (value as HomeRecords["approach"]["steps"]).map((s) => ({
        step: s.number,
        title: s.title,
        description: s.text,
      }));
    } else if (name === "eyebrow" || name === "message" || name === "bio") {
      content[name] = value;
    } else if (name === "moreText") {
      content.body_secondary = value;
    } else if (name === "smallPrint") {
      content.disclaimer = value;
    } else if (name === "photo") {
      columns.media_url = photoSrc(String(value), "w");
    } else if (COLUMNS[name]) {
      columns[COLUMNS[name]] = value;
    }
  }
  return { columns, content };
}

/** `changed` holds only the fields the team altered, so nothing else is overwritten. */
export async function writeHomeRecords(changed: Changed, userId?: string) {
  const strip = changed.photoStrip?.photos;
  if (strip) {
    await patchSettings(
      (now: GlobalSettings) => ({
        footer_config: {
          ...now.footer_config,
          marquee_tiles: strip.map((t) => ({ src: photoSrc(t.photo, "w"), label: t.name, href: t.link })),
        },
      }),
      userId
    );
  }

  const edits = Object.entries(changed).filter(([area]) => SECTIONS[area]);
  if (!edits.length) return;

  if (isSupabaseConfigured()) await createMissingSections(edits.map(([area]) => SECTIONS[area]));

  for (const [area, fields] of edits) {
    const key = SECTIONS[area];
    const { columns, content } = sectionPatch(area, fields as Bag);
    const stamp = { updated_at: new Date().toISOString() };

    if (!isSupabaseConfigured()) {
      const store = getDemoStore();
      store.homepageSections = store.homepageSections.map((s) =>
        s.section_key === key ? { ...s, ...columns, content: { ...s.content, ...content }, ...stamp } : s
      );
      continue;
    }
    const supabase = await createCmsSupabase();
    const found = await supabase.from("homepage_sections").select("id, content").eq("section_key", key).maybeSingle();
    if (found.error) throw new Error(found.error.message);
    if (!found.data) throw new Error(`The "${key}" part of the home page is missing from the database.`);
    const patch = { ...columns, ...stamp, content: { ...(found.data.content as Bag), ...content } };
    const save = (who: Bag) => supabase.from("homepage_sections").update({ ...patch, ...who }).eq("id", found.data!.id);
    let { error } = await save({ updated_by: userId });
    if (error?.message.toLowerCase().includes("foreign key")) ({ error } = await save({}));
    if (error) throw new Error(error.message);
  }
}
