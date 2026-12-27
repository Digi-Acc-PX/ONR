"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Download, Mail, MessageCircle, Phone, Search } from "lucide-react";
import { PageHeader, btnPrimary, btnSecondary, card, field } from "@/components/admin/ui";
import { categoryLabel, formatDateTime, sentenceCase, telHref, whatsAppHref } from "@/lib/admin/format";
import type { Enquiry, EnquiryStatus } from "@/types/cms";

const STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "In Discussion",
  "Converted",
  "Closed",
  "Not Relevant",
];

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [noteText, setNoteText] = useState("");
  /** Phones show either the list or one enquiry, not both. */
  const [openOnPhone, setOpenOnPhone] = useState(false);
  const router = useRouter();

  async function loadEnquiries() {
    const params = new URLSearchParams();
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (categoryFilter !== "All") params.set("category", categoryFilter);
    if (search) params.set("q", search);

    const res = await fetch(`/api/enquiries?${params.toString()}`);
    const data = await res.json();
    if (data.enquiries) {
      setEnquiries(data.enquiries);
      const wantedId = new URLSearchParams(window.location.search).get("id");
      const wanted = data.enquiries.find((e: Enquiry) => e.id === wantedId);
      if (!selected && data.enquiries[0]) {
        setSelected(wanted || data.enquiries[0]);
        if (wanted) setOpenOnPhone(true);
      }
    }
  }

  useEffect(() => {
    loadEnquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, categoryFilter]);

  async function updateStatus(id: string, status: EnquiryStatus) {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (res.ok && data.enquiry) {
      setEnquiries(enquiries.map((e) => (e.id === id ? data.enquiry : e)));
      if (selected?.id === id) setSelected(data.enquiry);
      router.refresh(); // keeps the "new" count in the menu right
    }
  }

  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !noteText.trim()) return;
    const res = await fetch(`/api/enquiries/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note: noteText }),
    });
    const data = await res.json();
    if (res.ok && data.enquiry) {
      setEnquiries(enquiries.map((item) => (item.id === selected.id ? data.enquiry : item)));
      setSelected(data.enquiry);
      setNoteText("");
    }
  }

  function openEnquiry(item: Enquiry) {
    setSelected(item);
    setOpenOnPhone(true);
    window.scrollTo({ top: 0 });
  }

  const whatsApp = selected ? whatsAppHref(selected.phone || "") : null;
  const extra = selected
    ? Object.entries(selected.metadata || {}).filter(([k, v]) => {
        if (v === null || v === undefined || v === "") return false;
        if (k === "submitted_at_iso" || k === "document_path") return false;
        if (k === "utm" && typeof v === "object") {
          return Object.values(v as Record<string, unknown>).some(Boolean);
        }
        return true;
      })
    : [];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className={openOnPhone ? "hidden space-y-5 lg:block" : "space-y-5"}>
        <PageHeader title="Enquiries" description="Everyone who filled in a form on your website.">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/api/enquiries/export" download className={btnSecondary}>
            <Download className="h-4 w-4" /> Download spreadsheet
          </a>
        </PageHeader>

        <div className="flex flex-wrap gap-2">
          <div className="relative min-w-[220px] flex-1">
            <Search className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && loadEnquiries()}
              placeholder="Search name, phone or project, then press Enter"
              aria-label="Search enquiries"
              className={`w-full !pl-9 ${field}`}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className={`flex-1 sm:flex-none ${field}`}
          >
            <option value="All">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by type"
            className={`flex-1 sm:flex-none ${field}`}
          >
            <option value="All">All types</option>
            {["general", "project", "weekend_homes", "investor", "landowner"].map((c) => (
              <option key={c} value={c}>
                {categoryLabel(c)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {enquiries.length === 0 ? (
        <p className={`p-6 text-sm text-[var(--onr-secondary-text)] ${card}`}>
          No enquiries to show. Try clearing the search or filters.
        </p>
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* List */}
          <ul className={`divide-y divide-slate-100 overflow-hidden lg:col-span-5 ${card} ${openOnPhone ? "hidden lg:block" : ""}`}>
            {enquiries.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => openEnquiry(item)}
                  aria-current={selected?.id === item.id}
                  className={`flex w-full items-start justify-between gap-3 p-4 text-left ${
                    selected?.id === item.id ? "lg:bg-[var(--onr-light-blue)]" : "hover:bg-slate-50"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block truncate text-base font-semibold text-[var(--onr-dark-text)]">
                      {item.name}
                    </span>
                    <span className="block text-sm text-[var(--onr-secondary-text)]">
                      {item.project_name || categoryLabel(item.enquiry_category)}
                    </span>
                    <span className="block text-xs text-slate-500">{formatDateTime(item.created_at)}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                      item.status === "New" ? "bg-[var(--onr-deep-blue)] text-white" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* Detail */}
          {selected && (
            <div className={`space-y-5 p-5 sm:p-6 lg:col-span-7 lg:block ${card} ${openOnPhone ? "" : "hidden"}`}>
              <button
                type="button"
                onClick={() => setOpenOnPhone(false)}
                className="-mt-1 flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] lg:hidden"
              >
                <ArrowLeft className="h-4 w-4" /> All enquiries
              </button>

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)]">{selected.name}</h2>
                  <p className="mt-1 break-words text-sm text-[var(--onr-secondary-text)]">
                    {selected.phone}
                    {selected.email && <span className="block">{selected.email}</span>}
                  </p>
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-500">
                  Status
                  <select
                    value={selected.status}
                    onChange={(e) => updateStatus(selected.id, e.target.value as EnquiryStatus)}
                    className={`font-medium ${field}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap gap-2">
                {selected.phone && (
                  <a href={telHref(selected.phone)} className={btnPrimary}>
                    <Phone className="h-4 w-4" /> Call
                  </a>
                )}
                {whatsApp && (
                  <a href={whatsApp} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                )}
                {selected.email && (
                  <a href={`mailto:${selected.email}`} className={btnSecondary}>
                    <Mail className="h-4 w-4" /> Email
                  </a>
                )}
              </div>

              {selected.message && (
                <p className="rounded-lg bg-[var(--onr-soft-bg)] p-4 text-sm text-[var(--onr-dark-text)]">
                  {selected.message}
                </p>
              )}

              <dl className="divide-y divide-slate-100 border-y border-slate-100 text-sm">
                {(
                  [
                    ["Project", selected.project_name],
                    ["Type", categoryLabel(selected.enquiry_category)],
                    ["Organisation", selected.organisation],
                    ["Received", formatDateTime(selected.created_at)],
                    ["Sent from", `${selected.domain}${selected.source_page || ""}`],
                    ...extra.map(([key, val]) => [
                      sentenceCase(key),
                      typeof val === "object" && val !== null
                        ? Object.entries(val as Record<string, unknown>)
                            .filter(([, x]) => Boolean(x))
                            .map(([uk, uv]) => `${uk}: ${String(uv)}`)
                            .join(", ")
                        : String(val),
                    ]),
                  ] as Array<[string, string | undefined]>
                )
                  .filter(([, value]) => Boolean(value))
                  .map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-3 py-2">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="break-words text-[var(--onr-dark-text)]">{value}</dd>
                    </div>
                  ))}
              </dl>

              {/* Notes */}
              <div>
                <h3 className="font-heading mb-3 text-sm font-semibold text-[var(--onr-dark-text)]">Notes</h3>
                <div className="mb-3 space-y-2">
                  {(selected.notes || []).map((n, i) => (
                    <div key={i} className="rounded-lg bg-slate-50 p-3 text-sm">
                      <p className="text-[var(--onr-dark-text)]">{n.text}</p>
                      <div className="mt-1 text-xs text-slate-500">
                        {n.author} · {formatDateTime(n.created_at)}
                      </div>
                    </div>
                  ))}
                </div>
                <form onSubmit={addNote} className="flex gap-2">
                  <input
                    type="text"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="What was discussed?"
                    aria-label="New note"
                    className={`min-w-0 flex-1 ${field}`}
                  />
                  <button type="submit" className={btnSecondary}>
                    Save note
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
