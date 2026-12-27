/**
 * Every editable page has a default content object in ./areas. The CMS stores only
 * what the team changed; these two functions lay the changes over the defaults and
 * work out what changed.
 */

import { CHOICES, MAX_LENGTH } from "./fields";

type Bag = Record<string, unknown>;

const isBag = (value: unknown): value is Bag => typeof value === "object" && value !== null && !Array.isArray(value);

/** Named one by one: "visitLink" and the like on other pages hold button wording, not addresses. */
const LINK_KEYS = ["link", "primaryLink", "secondaryLink", "buttonLink", "secondButtonLink", "videoUrl", "linkedin", "instagram", "youtube"];

/** Links open pages, mail or the phone. A page typed without its "/" gets one; scripts are refused. */
function safeLink(value: string, fallback: string): string {
  const link = value.trim();
  if (!link || /^(\/|#|https?:\/\/|mailto:|tel:)/i.test(link)) return link;
  // A web address typed the short way, like "linkedin.com/company/..." or "youtu.be/...".
  if (/^(www\.|[\w-]+\.(com|in|co|net|org|be)(\/|$))/i.test(link)) return `https://${link}`;
  return link.includes(":") ? fallback : `/${link}`;
}

/** Defaults decide the shape: anything unknown or of the wrong type is ignored. */
export function mergeContent<T>(base: T, change: unknown, key = ""): T {
  if (change === undefined || change === null) return base;
  if (Array.isArray(base)) {
    // Every list on the site needs at least one entry.
    if (!Array.isArray(change) || (change.length === 0 && base.length > 0)) return base;
    const template = base[0];
    return change
      .map((item, i) => {
        if (template === undefined) return typeof item === "string" ? item : undefined;
        if (typeof item !== typeof template) return undefined;
        return mergeContent(base[i] ?? template, item, key);
      })
      .filter((item) => item !== undefined) as T;
  }
  if (isBag(base)) {
    if (!isBag(change)) return base;
    return Object.fromEntries(
      Object.entries(base).map(([name, value]) => [name, mergeContent(value, change[name], name)])
    ) as T;
  }
  if (typeof change !== typeof base) return base;
  if (typeof change === "number" && !Number.isFinite(change)) return base;
  if (typeof change === "string") {
    if (CHOICES[key] && !CHOICES[key].some((choice) => choice.value === change)) return base;
    if (LINK_KEYS.includes(key)) return safeLink(change, base as string) as T;
    return change.slice(0, MAX_LENGTH[key] ?? change.length) as T;
  }
  return change as T;
}

export function sameContent(a: unknown, b: unknown): boolean {
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((v, i) => sameContent(v, b[i]));
  if (isBag(a)) {
    if (!isBag(b)) return false;
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    return [...keys].every((key) => sameContent(a[key], b[key]));
  }
  return a === b;
}

/** Only the parts that differ, so later improvements to untouched wording still show. */
export function contentChanges(base: unknown, value: unknown): unknown {
  if (sameContent(base, value)) return undefined;
  if (isBag(base) && isBag(value)) {
    const out: Bag = {};
    for (const key of Object.keys(base)) {
      const change = contentChanges(base[key], value[key]);
      if (change !== undefined) out[key] = change;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return value;
}
