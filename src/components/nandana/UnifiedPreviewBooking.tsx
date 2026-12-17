"use client";

import React, { useEffect, useState } from "react";
import { Calendar, CheckCircle2, MessageCircle } from "lucide-react";
import {
  type NandanaPlotTierId,
  useNandanaExperience,
  WEEKEND_SLOTS,
} from "./NandanaExperienceContext";

const TIER_DISPLAY: Record<NandanaPlotTierId, string> = {
  signature_1000: "1,000 sq. yd. (Signature · ~₹1.25 Cr Land / From ~₹1.85 Cr Turnkey)",
  mid_666: "666.66 sq. yd. (Mid-Size / Corner · ~₹83.33 L Land)",
  entry_400: "400 sq. yd. (Entry Sweet Spot · ~₹50.00 L Land)",
};

const AGENDA_STEPS = [
  {
    step: "01 · Estate Drive (25 min)",
    detail: "Kadamba entry boulevard, 60-acre tree canopy & Heritage Banyan node.",
  },
  {
    step: "02 · Walk a Real Plot (35 min)",
    detail: "Stand on an actual East or West-facing plot to feel the scale and light.",
  },
  {
    step: "03 · Garden Kitchen & Cost Sheet (30 min)",
    detail: "Refreshments + itemized 7-day validity plot & turnkey cost sheet—zero pressure.",
  },
];

export function UnifiedPreviewBooking() {
  const { selectedTier, lifestyleChips, selectedSlot, setSelectedSlot } = useNandanaExperience();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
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

  const tierLabel = TIER_DISPLAY[selectedTier] || TIER_DISPLAY.signature_1000;
  const chipsLabel =
    lifestyleChips.length > 0 ? lifestyleChips.join(", ") : "Standard 80/20 Open Earth";

  const waUrl = `https://wa.me/919581919198?text=${encodeURIComponent(
    `Hi One Nine Rezo team, I'd like to confirm a 90-Min Nandana Garden Kitchen Preview.\n` +
      `Slot: ${selectedSlot}\n` +
      `Plot Size: ${tierLabel}\n` +
      `Preferences: ${chipsLabel}\n` +
      `Buyer Profile: ${buyerType} | Interest: ${interest}` +
      (name ? `\nName: ${name}` : "")
  )}`;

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
          buyer_type: buyerType,
          interest: `${interest} | ${selectedSlot} | ${chipsLabel}`,
          selected_tier: selectedTier,
          preferred_slot: selectedSlot.toLowerCase().includes("sunday")
            ? "sunday_morning"
            : selectedSlot.toLowerCase().includes("video")
              ? "advisor_call"
              : "saturday_morning",
          utm_source: utm.utm_source,
          utm_medium: utm.utm_medium,
          utm_campaign: utm.utm_campaign,
          utm,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not confirm your slot right now. Please try WhatsApp.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error while submitting. Please confirm directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-[#1B7A58]">
          Zero-Pressure Site Experience · 90 Minutes
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-exo2)] text-3xl font-semibold text-[#20272B] sm:text-4xl">
          Your 90-Minute Zero-Pressure Garden Kitchen Preview
        </h2>
        <p className="mt-2 text-base text-[#4B5866]">
          Walk the actual 60-acre terrain, inspect a real plot, and review a transparent 7-day
          validity cost sheet over refreshments.
        </p>
      </div>

      {/* 3-Step Visit Agenda */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {AGENDA_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-xl border border-[#E6D9D0] bg-[#F6F1EC] p-5"
          >
            <div className="font-[family-name:var(--font-exo2)] text-sm font-semibold text-[#0B71A2]">
              {item.step}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5866]">{item.detail}</p>
          </div>
        ))}
      </div>

      {/* Unified Booking Module */}
      {submitted ? (
        <div className="rounded-xl border border-[#1B7A58]/40 bg-[#F6F1EC] p-8 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#1B7A58]" />
          <h3 className="mt-4 font-[family-name:var(--font-exo2)] text-2xl font-semibold text-[#20272B]">
            Thank you — a Nandana specialist will call you within 30 minutes
          </h3>
          <p className="mt-2 text-sm text-[#4B5866]">
            Reserved slot: <strong className="text-[#20272B]">{selectedSlot}</strong> ·{" "}
            {tierLabel.split("(")[0].trim()}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1B7A58] px-5 py-3 text-sm font-medium text-white hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              Open Directions &amp; 7-Day Cost Sheet on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-[#E6D9D0] bg-[#F6F1EC] p-6 sm:p-8"
        >
          <input type="hidden" name="project_code" value="ONR-NWV" />
          <input type="hidden" name="utm_source" value={utm.utm_source} />
          <input type="hidden" name="utm_medium" value={utm.utm_medium} />
          <input type="hidden" name="utm_campaign" value={utm.utm_campaign} />

          {/* 1-Tap Weekend Slot Picker */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-[#20272B]">
              1. Choose Your Preferred Preview Slot *
            </label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {WEEKEND_SLOTS.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-left text-xs font-medium transition-colors ${
                      active
                        ? "border-[#0B71A2] bg-[#0B71A2] text-white"
                        : "border-[#E6D9D0] bg-white text-[#20272B] hover:border-[#0B71A2]"
                    }`}
                  >
                    <Calendar className="h-4 w-4 shrink-0" />
                    <span>{slot}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pre-Filled Sanctuary & Plot Summary */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#E6D9D0] bg-white p-4 text-xs sm:grid-cols-3">
            <div>
              <span className="block text-[#4B5866]">Selected Slot</span>
              <span className="mt-0.5 block font-semibold text-[#20272B]">{selectedSlot}</span>
            </div>
            <div>
              <span className="block text-[#4B5866]">Plot Size</span>
              <span className="mt-0.5 block font-semibold text-[#0B71A2]">
                {tierLabel}
              </span>
            </div>
            <div>
              <span className="block text-[#4B5866]">Sanctuary Preferences</span>
              <span className="mt-0.5 block font-semibold text-[#1B7A58]">{chipsLabel}</span>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          {/* Clean Unified Form Inputs */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                className="w-full rounded-lg border border-[#E6D9D0] bg-white px-3.5 py-2.5 text-sm text-[#20272B] focus:border-[#0B71A2]"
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
                className="w-full rounded-lg border border-[#E6D9D0] bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#20272B] focus:border-[#0B71A2]"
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
                className="w-full rounded-lg border border-[#E6D9D0] bg-white px-3.5 py-2.5 text-sm text-[#20272B] focus:border-[#0B71A2]"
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
                className="w-full rounded-lg border border-[#E6D9D0] bg-white px-3.5 py-2.5 text-sm text-[#20272B] focus:border-[#0B71A2]"
              >
                <option value="Plot + 3BHK Villa">Plot + 3BHK Villa</option>
                <option value="Plot Only">Plot Only</option>
                <option value="Site Visit First">Site Visit First</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#12709D] disabled:opacity-60"
            >
              <Calendar className="h-4 w-4" />
              {submitting ? "Confirming..." : "Confirm My Weekend Slot"}
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1B7A58] bg-white px-5 py-3.5 text-sm font-medium text-[#1B7A58] transition-colors hover:bg-[#EEF4EA]"
            >
              <MessageCircle className="h-4 w-4" />
              Confirm Directly on WhatsApp
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
