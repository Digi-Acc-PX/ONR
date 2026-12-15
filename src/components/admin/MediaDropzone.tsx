"use client";

import React, { useRef, useState } from "react";
import { FileText, Film, Image as ImageIcon, Link2, Trash2, UploadCloud } from "lucide-react";
import { getEmbedVideoUrl, isDirectVideoUrl } from "@/lib/media/video-utils";

interface MediaDropzoneProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  fileType?: "image" | "video" | "pdf" | "brochure" | "floor_plan" | "document";
  accept?: string;
  hint?: string;
}

export function MediaDropzone({
  label,
  value,
  onChange,
  fileType = "image",
  accept,
  hint = "Drop or select photo / video",
}: MediaDropzoneProps) {
  const effectiveAccept =
    accept ||
    (fileType === "image"
      ? "image/*,video/*"
      : fileType === "video"
        ? "video/*"
        : "*/*");
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [error, setError] = useState("");

  async function compressImageIfNeeded(file: File): Promise<File> {
    if (!file.type.startsWith("image/") || file.type === "image/svg+xml" || file.size <= 1.5 * 1024 * 1024) {
      return file;
    }
    try {
      const bitmap = await createImageBitmap(file);
      const maxDim = 1920;
      const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return file;
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.85)
      );
      if (!blob) return file;
      return new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" });
    } catch {
      return file;
    }
  }

  async function uploadFile(rawFile: File) {
    setUploading(true);
    setError("");
    try {
      const isVideoUpload = rawFile.type.startsWith("video/");
      const file = isVideoUpload ? rawFile : await compressImageIfNeeded(rawFile);
      const fd = new FormData();
      fd.append("file", file);
      fd.append("file_type", isVideoUpload ? "video" : fileType);
      fd.append("alt_text", file.name);
      fd.append("is_private", "false");

      const res = await fetch("/api/cms/media", { method: "POST", body: fd });
      const text = await res.text();
      let data: { media?: { public_url?: string }; error?: string } = {};
      try {
        data = JSON.parse(text);
      } catch {
        // Non-JSON response (e.g. 413 Request Entity Too Large)
      }
      if (!res.ok || !data.media?.public_url) {
        setError(data.error || `Upload failed (${res.status}).`);
      } else {
        onChange(data.media.public_url);
      }
    } catch {
      setError("Upload failed. Please try a smaller image or paste a URL.");
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  }

  const isDirectVid = Boolean(value && isDirectVideoUrl(value));
  const isEmbedVid = Boolean(value && getEmbedVideoUrl(value));
  const isImage =
    fileType === "image" &&
    Boolean(value) &&
    !value.endsWith(".pdf") &&
    !isDirectVid &&
    !isEmbedVid;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-medium text-slate-600">{label}</label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowUrlInput((v) => !v)}
            className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-[var(--onr-deep-blue)]"
          >
            <Link2 className="h-3 w-3" /> {showUrlInput ? "Hide URL" : "Paste Photo / Video URL"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1 text-[11px] text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-3 w-3" /> Remove
            </button>
          )}
        </div>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`group relative flex cursor-pointer items-center gap-4 rounded-lg border-2 border-dashed p-3 transition-colors ${
          dragging
            ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)]/60"
            : "border-slate-300 bg-slate-50/70 hover:border-[var(--onr-primary-blue)] hover:bg-white"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={effectiveAccept}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) uploadFile(f);
          }}
        />

        {/* Preview Thumbnail */}
        <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-white">
          {isDirectVid ? (
            <video src={value} muted playsInline className="h-full w-full object-cover" />
          ) : isEmbedVid ? (
            <div className="flex flex-col items-center justify-center text-[var(--onr-deep-blue)]">
              <Film className="h-5 w-5" />
              <span className="mt-0.5 text-[9px] font-semibold">VIDEO</span>
            </div>
          ) : isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={label} className="h-full w-full object-contain p-1" />
          ) : value ? (
            <FileText className="h-6 w-6 text-[var(--onr-deep-blue)]" />
          ) : (
            <ImageIcon className="h-6 w-6 text-slate-300" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--onr-dark-text)]">
            <UploadCloud className="h-4 w-4 text-[var(--onr-deep-blue)]" />
            <span>{uploading ? "Uploading..." : hint}</span>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-slate-400">
            {value ? (value.startsWith("data:") ? "Uploaded file ready" : value) : "No file selected"}
          </p>
        </div>
      </div>

      {showUrlInput && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste image URL, YouTube/Vimeo link, or .mp4 URL..."
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
        />
      )}

      {error && <p className="text-[11px] text-red-600">{error}</p>}
    </div>
  );
}
