"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ChevronRight, ExternalLink, Plus, Search, Trash2 } from "lucide-react";
import { CHOICES, MAX_LENGTH } from "@/lib/site-content/fields";
import { sameContent } from "@/lib/site-content/merge";
import { photoSrc } from "@/lib/site-content/photo";
import { btnPrimary, btnSecondary, card, field, PageHeader } from "@/components/admin/ui";
import { PhotoField } from "./PhotoField";
import { itemName, labelFor, type AreaInfo } from "./labels";

type Path = Array<string | number>;
type Bag = Record<string, unknown>;

const isBag = (v: unknown): v is Bag => typeof v === "object" && v !== null && !Array.isArray(v);
/** Blocks are filed under an internal id, so they are called by their heading. */
const blockName = (path: Path, value: unknown) =>
  path.length === 2 && path[0] === "blocks" && isBag(value) ? String(value.title || "Block without a heading") : null;

const isPhotoKey = (key: string) => /^(photo|cover|logo)$|Photo$|^shareImage$/.test(key);

function read(source: unknown, path: Path): unknown {
  return path.reduce<unknown>((at, key) => (at as Bag | undefined)?.[key as string], source);
}

function write<T>(source: T, path: Path, value: unknown): T {
  if (!path.length) return value as T;
  const [key, ...rest] = path;
  const copy = (Array.isArray(source) ? [...source] : { ...(source as Bag) }) as Record<string | number, unknown>;
  copy[key] = write(copy[key], rest, value);
  return copy as T;
}

/** "id" keeps a slide recognisable between saves; nobody needs to see or type it. */
const fieldsOf = (bag: Bag) => Object.entries(bag).filter(([key]) => key !== "id");

/** Every single field, with the words that lead to it. Used by "find on page". */
function leaves(value: unknown, path: Path, trail: string[]): Array<{ path: Path; trail: string[]; value: unknown }> {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => leaves(item, [...path, i], [...trail, itemName(item, i)]));
  }
  if (isBag(value)) {
    return fieldsOf(value).flatMap(([key, v]) =>
      leaves(v, [...path, key], isBag(v) || Array.isArray(v) ? [...trail, blockName([...path, key], v) ?? labelFor(key)] : trail)
    );
  }
  return [{ path, trail, value }];
}

export function ContentEditor({ area, tabs }: { area: AreaInfo; tabs?: React.ReactNode }) {
  const [content, setContent] = useState<Bag | null>(null);
  const [saved, setSaved] = useState<Bag | null>(null);
  const [original, setOriginal] = useState<Bag | null>(null);
  const [status, setStatus] = useState<{ kind: "idle" | "saving" | "saved" | "error"; message?: string }>({ kind: "idle" });
  const [query, setQuery] = useState("");
  const [loadError, setLoadError] = useState("");
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  // Number boxes keep what is typed; this redraws them after the values are replaced.
  const [generation, setGeneration] = useState(0);

  const load = useCallback(async () => {
    setLoadError("");
    try {
      const res = await fetch(`/api/cms/content/${area.id}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load the text.");
      setContent(data.content);
      setSaved(data.content);
      setOriginal(data.original);
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : "Could not load the text.");
    }
  }, [area.id]);

  useEffect(() => {
    load();
  }, [load]);

  const dirty = Boolean(content && saved && !sameContent(content, saved));

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (path: Path, value: unknown) => {
    setContent((now) => (now ? write(now, path, value) : now));
    setStatus({ kind: "idle" });
  };

  async function save() {
    setStatus({ kind: "saving" });
    try {
      const res = await fetch(`/api/cms/content/${area.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        // What was loaded tells the server which fields were really changed.
        body: JSON.stringify({ content, loaded: saved }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not save.");
      setContent(data.content);
      setSaved(data.content);
      setStatus({ kind: "saved", message: "Saved. The page shows it now." });
    } catch (e) {
      setStatus({ kind: "error", message: e instanceof Error ? e.message : "Could not save." });
    }
  }

  const matches = useMemo(() => {
    const wanted = query.trim().toLowerCase();
    if (!wanted || !content) return null;
    return Object.entries(content)
      .flatMap(([key, value]) => leaves(value, [key], [area.sections[key]?.title ?? labelFor(key)]))
      .filter((leaf) =>
        `${leaf.value} ${labelFor(String(leaf.path[leaf.path.length - 1]))}`.toLowerCase().includes(wanted)
      )
      .slice(0, 40);
    // Keyed on the search only, so a field does not vanish while it is being rewritten.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, content === null]);

  const renderField = (path: Path, key: string, label: string) => {
    const value = read(content, path);
    const start = read(original, path);
    const id = `f-${path.join("-")}`;

    if (typeof value === "boolean") {
      return (
        <label key={id} className="flex min-h-10 items-center gap-2 text-sm">
          <input type="checkbox" checked={value} onChange={(e) => change(path, e.target.checked)} className="h-4 w-4" />
          {label}
        </label>
      );
    }
    if (typeof value === "number") {
      return (
        <label key={`${id}-${generation}`} htmlFor={id} className="block text-sm font-medium">
          {label}
          <input
            id={id}
            type="number"
            step="any"
            defaultValue={value}
            onChange={(e) => e.target.value !== "" && change(path, Number(e.target.value))}
            className={`${field} mt-1 w-full max-w-48`}
          />
        </label>
      );
    }
    if (typeof value !== "string") return null;
    if (isPhotoKey(key)) {
      return (
        <PhotoField
          key={id}
          value={value}
          label={label}
          contain={key === "logo"}
          original={typeof start === "string" ? start : undefined}
          onChange={(next) => change(path, next)}
        />
      );
    }
    if (CHOICES[key]) {
      return (
        <label key={id} htmlFor={id} className="block text-sm font-medium">
          {label}
          <select id={id} value={value} onChange={(e) => change(path, e.target.value)} className={`${field} mt-1 w-full max-w-72`}>
            {CHOICES[key].map((choice) => (
              <option key={choice.value} value={choice.value}>
                {choice.label}
              </option>
            ))}
          </select>
        </label>
      );
    }
    const long = value.length > 60 || value.includes("\n") || /^(text|intro|answer|note|disclosure|headline|message|bio|quote|smallPrint)$|Text$/.test(key);
    const props = {
      id,
      value,
      maxLength: MAX_LENGTH[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(path, e.target.value),
      className: `${field} mt-1 w-full`,
    };
    return (
      <div key={id}>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={id} className="text-sm font-medium">
            {label}
          </label>
          {typeof start === "string" && start !== value && (
            <button type="button" className="text-xs text-[var(--onr-deep-blue)] underline" onClick={() => change(path, start)}>
              Use the original
            </button>
          )}
        </div>
        {long ? <textarea {...props} rows={Math.min(6, Math.max(2, Math.ceil(value.length / 80)))} /> : <input type="text" {...props} />}
      </div>
    );
  };

  const renderValue = (path: Path, key: string, label: string): React.ReactNode => {
    const value = read(content, path);
    if (Array.isArray(value)) return renderList(path, label, key);
    if (isBag(value)) {
      return (
        <fieldset key={path.join(".")} className="space-y-4 rounded-lg border border-slate-200 p-4">
          <legend className="px-1 text-sm font-semibold">{blockName(path, value) ?? label}</legend>
          {fieldsOf(value).map(([k]) => renderValue([...path, k], k, labelFor(k)))}
        </fieldset>
      );
    }
    return renderField(path, key, label);
  };

  // These are called as functions, not mounted as components, so typing never loses focus.
  const renderList = (path: Path, label: string, itemKey: string) => {
    const items = read(content, path) as unknown[];
    const move = (from: number, to: number) => {
      const next = [...items];
      next.splice(to, 0, ...next.splice(from, 1));
      change(path, next);
      setGeneration((n) => n + 1);
      const at = (i: number) => [...path, i].join(".");
      setOpened((now) => ({ ...now, [at(from)]: Boolean(now[at(to)]), [at(to)]: Boolean(now[at(from)]) }));
    };
    const tools = (i: number) => (
      <div className="flex gap-1">
        {[
          { name: "Move up", Icon: ArrowUp, off: i === 0, run: () => move(i, i - 1) },
          { name: "Move down", Icon: ArrowDown, off: i === items.length - 1, run: () => move(i, i + 1) },
          { name: "Remove", Icon: Trash2, off: items.length === 1, run: () => change(path, items.filter((_, n) => n !== i)) },
        ].map(({ name, Icon, off, run }) => (
          <button
            key={name}
            type="button"
            disabled={off}
            onClick={run}
            aria-label={`${name}: ${itemName(items[i], i)}`}
            title={name}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-30"
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>
    );
    return (
      <div key={path.join(".")}>
        <p className="mb-2 text-sm font-semibold">{label}</p>
        <div className="space-y-2">
          {items.map((item, i) =>
            isBag(item) ? (
              renderFold(
                [...path, i].join("."),
                itemName(item, i),
                <div className="space-y-4">
                  <div className="flex justify-end">{tools(i)}</div>
                  {fieldsOf(item).map(([k]) => renderValue([...path, i, k], k, labelFor(k)))}
                </div>,
                item
              )
            ) : (
              <div key={i} className="flex items-end gap-2">
                <div className="flex-1">{renderField([...path, i], itemKey, `${label} ${i + 1}`)}</div>
                {tools(i)}
              </div>
            )
          )}
        </div>
        <button
          type="button"
          className={`${btnSecondary} mt-2`}
          onClick={() => change(path, [...items, structuredClone(items[items.length - 1])])}
        >
          <Plus className="h-4 w-4" />
          Add another (copy of the last)
        </button>
      </div>
    );
  };

  const renderFold = (id: string, title: string, children: React.ReactNode, photo?: Bag) => {
    const thumb = photo && (photo.photo || photo.cover || photo.herePhoto);
    const isOpen = Boolean(opened[id]);
    return (
      <div key={id} className="rounded-lg border border-slate-200 bg-white">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setOpened((now) => ({ ...now, [id]: !isOpen }))}
          className="flex min-h-12 w-full items-center gap-3 px-3 py-2 text-left text-sm font-medium"
        >
          <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`} />
          {typeof thumb === "string" && thumb && <Thumb photo={thumb} />}
          <span className="min-w-0 truncate">{title}</span>
        </button>
        {isOpen && <div className="border-t border-slate-200 p-3 sm:p-4">{children}</div>}
      </div>
    );
  };

  if (loadError) {
    return (
      <div className={`${card} p-6`}>
        <p role="alert" className="text-sm font-medium text-red-700">{loadError}</p>
        <button type="button" className={`${btnSecondary} mt-3`} onClick={load}>Try again</button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4 pb-28">
      <PageHeader title="Website text & photos" description={area.description}>
        <a href={area.path} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
          <ExternalLink className="h-4 w-4" />
          Open the page
        </a>
      </PageHeader>

      {tabs}

      {!content ? (
        <p className="text-sm text-slate-500">Loading the page text...</p>
      ) : (
        <>
          <div className="relative">
            <Search aria-hidden="true" className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find words you see on the page, for example: Book a visit"
              aria-label="Find words on the page"
              className={`${field} w-full !pl-9`}
            />
          </div>

          {matches ? (
            <div className={`${card} space-y-5 p-4 sm:p-5`}>
              {!matches.length && <p className="text-sm text-slate-500">Nothing on this page matches.</p>}
              {matches.map((leaf) => {
                const key = String(leaf.path[leaf.path.length - 1]);
                const inList = typeof leaf.path[leaf.path.length - 1] === "number";
                const fieldKey = inList ? String(leaf.path[leaf.path.length - 2]) : key;
                return (
                  <div key={leaf.path.join(".")}>
                    <p className="mb-1 text-xs text-slate-500">{leaf.trail.join(" › ")}</p>
                    {renderField(leaf.path, fieldKey, labelFor(fieldKey))}
                  </div>
                );
              })}
            </div>
          ) : (
            Object.entries(content).map(([key, value]) =>
              renderFold(
                key,
                area.sections[key]?.title ?? labelFor(key),
                <div className="space-y-4">
                  {area.sections[key]?.help && <p className="text-sm text-slate-500">{area.sections[key].help}</p>}
                  {fieldsOf(value as Bag).map(([k]) => renderValue([key, k], k, labelFor(k)))}
                </div>
              )
            )
          )}

          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:left-60">
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
              <p role="status" className={`text-sm ${status.kind === "error" ? "font-medium text-red-700" : "text-slate-600"}`}>
                {status.message ?? (dirty ? "You have changes that are not saved." : "Everything is saved.")}
              </p>
              <div className="flex gap-2">
                <button type="button" className={btnSecondary} disabled={!dirty} onClick={() => {
                  setContent(saved);
                  setGeneration((n) => n + 1);
                  setStatus({ kind: "idle" });
                }}>
                  Discard
                </button>
                <button type="button" className={btnPrimary} disabled={!dirty || status.kind === "saving"} onClick={save}>
                  {status.kind === "saving" ? "Saving..." : "Save changes"}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Thumb({ photo }: { photo: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={photoSrc(photo, "t")} alt="" loading="lazy" className="h-9 w-12 shrink-0 rounded object-cover" />;
}
