"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Download, FileText, X } from "lucide-react";
import { useNandanaContent } from "./content";
import { btnPrimary } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

/** A button that asks for a name and number, then hands over the brochure. */
export function NandanaBrochure({ className }: { className: string }) {
  const { brochure } = useNandanaContent();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [trap, setTrap] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    // One of these buttons sits in the booking form, and React passes a submit up to it.
    e.stopPropagation();
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/brochure/nandana", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone, website_hp: trap }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || "Could not send the brochure.");
      setUrl(data.url);
      nandanaTrack("Lead", { lead_type: "brochure_download" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the brochure.");
    } finally {
      setSending(false);
    }
  }

  const input = "mt-1.5 min-h-[44px] w-full rounded-lg border border-[#12432E]/25 bg-white px-3 text-base text-[#101C16]";

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        <FileText className="h-4 w-4" />
        {brochure.button}
      </button>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={brochure.title}
            className="fixed inset-0 z-[210] flex items-end justify-center bg-[#08140D]/80 sm:items-center sm:p-4"
          >
            <div className="relative max-h-full w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-6 text-[#14231B] sm:rounded-2xl sm:p-8">
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#EEF0EA]"
              >
                <X className="h-5 w-5" />
              </button>
              <h2 className="pr-8 text-xl font-semibold">{brochure.title}</h2>

              {url ? (
                <>
                  <p className="mt-3 text-sm leading-relaxed text-[#3C4C43]">{brochure.ready}</p>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={`mt-5 w-full ${btnPrimary}`}>
                    <Download className="h-4 w-4" />
                    {brochure.download}
                  </a>
                </>
              ) : (
                <form onSubmit={submit}>
                  <p className="mt-3 text-sm leading-relaxed text-[#3C4C43]">{brochure.text}</p>
                  <label className="mt-4 block text-xs font-bold">
                    {brochure.nameLabel}
                    <input className={input} required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                  </label>
                  <label className="mt-3 block text-xs font-bold">
                    {brochure.phoneLabel}
                    <input className={input} required type="tel" autoComplete="tel" maxLength={20} value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </label>
                  {/* Hidden from people; bots fill it in. */}
                  <input tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" name="website_hp" value={trap} onChange={(e) => setTrap(e.target.value)} />
                  {error && (
                    <p role="alert" className="mt-3 text-xs font-semibold text-red-700">
                      {error}
                    </p>
                  )}
                  <button type="submit" disabled={sending} className={`mt-5 w-full ${btnPrimary}`}>
                    {sending ? brochure.sending : brochure.submit}
                  </button>
                </form>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
