"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";

export function NandanaLeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [buyerType, setBuyerType] = useState("Hyderabad Resident");
  const [interest, setInterest] = useState("Plot + 3BHK Villa");
  const [utm, setUtm] = useState({ utm_source: "", utm_medium: "", utm_campaign: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUtm({
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const digits = phone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError("Please enter a valid 10-digit Indian mobile / WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads/nandana", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project: "NANDANA",
          project_code: "ONR-NWV",
          name: name.trim(),
          phone: digits,
          email: email.trim(),
          buyer_type: buyerType,
          interest,
          utm_source: utm.utm_source,
          utm_medium: utm.utm_medium,
          utm_campaign: utm.utm_campaign,
          utm,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your request. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error while submitting. Please try WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  }

  const waUrl = `https://wa.me/919581919198?text=${encodeURIComponent(
    `Hi One Nine Rezo team, I'm ${name || "interested"} (${buyerType}). I'd like details on Nandana (${interest}).`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#1B7A58]/40 bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#1B7A58]" />
        <h3 className="mt-4 font-[family-name:var(--font-exo2)] text-2xl font-semibold text-[#20272B]">
          Thank you — a Nandana specialist will call you within 30 minutes
        </h3>
        <p className="mt-2 text-sm text-[#4B5866]">
          Reference: <span className="font-medium text-[#20272B]">ONR-NWV</span> · {interest} ({buyerType})
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B7A58] px-5 py-3 text-sm font-medium text-white hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            Get Brochure &amp; Cost Sheet on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-[#E6D9D0] bg-white p-6 sm:p-8"
    >
      <input type="hidden" name="project_code" value="ONR-NWV" />
      <input type="hidden" name="utm_source" value={utm.utm_source} />
      <input type="hidden" name="utm_medium" value={utm.utm_medium} />
      <input type="hidden" name="utm_campaign" value={utm.utm_campaign} />

      <div>
        <h3 className="font-[family-name:var(--font-exo2)] text-2xl font-semibold text-[#20272B]">
          Request Nandana Brochure, Cost Sheet &amp; Weekend Visit
        </h3>
        <p className="mt-1 text-sm text-[#4B5866]">
          Direct advisory from One Nine Rezo — zero third-party spam.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#4B5866]">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#20272B] focus:border-[#0B71A2] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#4B5866]">
            Phone / WhatsApp (10 digits) *
          </label>
          <input
            type="tel"
            name="phone"
            required
            maxLength={10}
            pattern="[6-9][0-9]{9}"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="10-digit WhatsApp number"
            className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm tabular-nums text-[#20272B] focus:border-[#0B71A2] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#4B5866]">
            Email (Optional)
          </label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#20272B] focus:border-[#0B71A2] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#4B5866]">
            Buyer Profile
          </label>
          <select
            name="buyer_type"
            value={buyerType}
            onChange={(e) => setBuyerType(e.target.value)}
            className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#20272B] focus:border-[#0B71A2] focus:bg-white"
          >
            <option value="Hyderabad Resident">Hyderabad Resident</option>
            <option value="NRI">NRI</option>
            <option value="Investor">Investor</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#4B5866]">
            Interest
          </label>
          <select
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#20272B] focus:border-[#0B71A2] focus:bg-white"
          >
            <option value="Plot + 3BHK Villa">Plot + 3BHK Villa</option>
            <option value="Plot Only">Plot Only</option>
            <option value="Site Visit">Site Visit</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#12709D] disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? "Submitting..." : "Request Cost Sheet & Site Visit"}
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#1B7A58] bg-white px-5 py-3 text-sm font-medium text-[#1B7A58] transition-colors hover:bg-[#EEF4EA]"
        >
          <MessageCircle className="h-4 w-4" />
          Chat on WhatsApp
        </a>
      </div>
    </form>
  );
}
