"use client";

import React, { useEffect, useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { COMPANY_PICTURES, ESTATE_LIBRARY, OTHER_PICTURES } from "@/lib/site-content/library";
import { photoSrc } from "@/lib/site-content/photo";
import { btnPrimary, btnSecondary } from "@/components/admin/ui";

/** Camera files are far bigger than a web page needs, so they are reduced before upload. */
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 900_000) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.85));
  return blob && blob.size < file.size
    ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" })
    : file;
}

export function PhotoField({
  value,
  original,
  label,
  onChange,
  contain,
}: {
  value: string;
  /** Show the whole picture, as for a logo. */
  contain?: boolean;
  original?: string;
  label: string;
  onChange: (next: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <p className="mb-1 text-sm font-medium text-[var(--onr-dark-text)]">{label}</p>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-20 w-32 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoSrc(value, "w")} alt="" className={`h-full w-full ${contain ? "object-contain p-1" : "object-cover"}`} />
          ) : (
            <span className="text-xs text-slate-500">No picture</span>
          )}
        </div>
        <button type="button" className={btnSecondary} onClick={() => setOpen(true)} aria-label={`Change ${label}`}>
          Change photo
        </button>
        {original !== undefined && value !== original && (
          <button type="button" className="text-sm text-[var(--onr-deep-blue)] underline" onClick={() => onChange(original)}>
            Use the original
          </button>
        )}
      </div>
      {open && (
        <PhotoPicker
          current={value}
          onClose={() => setOpen(false)}
          onPick={(next) => {
            onChange(next);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

function PhotoPicker({
  current,
  onPick,
  onClose,
}: {
  current: string;
  onPick: (value: string) => void;
  onClose: () => void;
}) {
  const [uploads, setUploads] = useState<Array<{ id: string; public_url: string; file_name: string }>>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialog.current?.focus();
    fetch("/api/cms/media?type=image")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setUploads((data.media || []).filter((m: { public_url?: string }) => m.public_url)))
      .catch(() => setError("Could not load your uploaded pictures."));
  }, []);

  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", await shrink(file));
      body.append("file_type", "image");
      body.append("alt_text", file.name);
      const res = await fetch("/api/cms/media", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.media?.public_url) throw new Error(data.error || "The upload did not work.");
      onPick(data.media.public_url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The upload did not work.");
    } finally {
      setBusy(false);
    }
  }

  const tile = (value: string, src: string, name: string) => (
    <button
      key={value}
      type="button"
      onClick={() => onPick(value)}
      title={name}
      aria-label={name}
      className={`aspect-[4/3] overflow-hidden rounded-lg border-2 ${value === current ? "border-[var(--onr-deep-blue)]" : "border-transparent hover:border-slate-400"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
    </button>
  );
  const grid = "grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Choose a photo"
        tabIndex={-1}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-xl bg-white shadow-xl outline-none"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 p-4">
          <h2 className="font-heading text-lg font-semibold">Choose a photo</h2>
          <div className="flex items-center gap-2">
            <button type="button" className={btnPrimary} disabled={busy} onClick={() => input.current?.click()}>
              <Upload className="h-4 w-4" />
              {busy ? "Uploading..." : "Upload from this device"}
            </button>
            <button type="button" aria-label="Close" onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100">
              <X className="h-5 w-5" />
            </button>
          </div>
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
        </div>
        <div className="overflow-y-auto p-4">
          {error && <p role="alert" className="mb-3 text-sm font-medium text-red-700">{error}</p>}
          {uploads.length > 0 && (
            <>
              <h3 className="mb-2 text-sm font-semibold">Your uploads</h3>
              <div className={`${grid} mb-6`}>{uploads.map((m) => tile(m.public_url, m.public_url, m.file_name))}</div>
            </>
          )}
          <h3 className="mb-2 text-sm font-semibold">Estate pictures</h3>
          <div className={grid}>{ESTATE_LIBRARY.map((name) => tile(name, photoSrc(name, "t"), name.replace(/-/g, " ")))}</div>
          <h3 className="mb-2 mt-6 text-sm font-semibold">Plans, plot views and logo</h3>
          <div className={grid}>{OTHER_PICTURES.map((path) => tile(path, path, path.split("/").pop()!))}</div>
          <h3 className="mb-2 mt-6 text-sm font-semibold">Company, MyCasa and delivered projects</h3>
          <div className={grid}>{COMPANY_PICTURES.map((path) => tile(path, path, path.split("/").pop()!))}</div>
        </div>
      </div>
    </div>
  );
}
