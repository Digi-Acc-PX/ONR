"use client";

import React, { useEffect, useState } from "react";
import { Calendar, CheckCircle2, MessageCircle } from "lucide-react";
import {
  useNandanaExperience,
  WEEKEND_SLOTS,
} from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";
import { normaliseBookingPhone } from "@/lib/nandana/phone";

const AGENDA_STEPS = [
  {
    title: "01 · Estate Drive (25 min)",
    desc: "Kadamba entry boulevard, 60-acre tree canopy & preserved Heritage Banyan focal node.",
  },
  {
    title: "02 · Walk a Real Plot (35 min)",
    desc: "Stand on an actual 1,000 or 666.66 sq. yd. parcel to feel the space, breeze, and open sky.",
  },
  {
    title: "03 · Garden Kitchen & Cost Sheet (30 min)",
    desc: "Refreshments + itemized 7-day validity plot & optional cottage cost sheet—zero pressure.",
  },
];

const SLOT_CODES: Record<(typeof WEEKEND_SLOTS)[number], string> = {
  [WEEKEND_SLOTS[0]]: "saturday_morning",
  [WEEKEND_SLOTS[1]]: "saturday_afternoon",
  [WEEKEND_SLOTS[2]]: "sunday_morning",
  [WEEKEND_SLOTS[3]]: "advisor_call",
};

const INTEREST_OPTIONS = [
  "1,000 sq. yd. Plot + Optional Cottage",
  "1,000 sq. yd. Plot Only (Build Later)",
  "666.66 sq. yd. Plot (~₹83.33 L)",
  "Weekend Hosting & WFH Sanctuary",
];

export function UnifiedPreviewBooking() {
  const {
    selectedSlot,
    setSelectedSlot,
    selectedPlotSummary,
    setSelectedPlotSummary,
    sanctuaryPrefs,
  } = useNandanaExperience();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [buyerType, setBuyerType] = useState("Hyderabad Resident");
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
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

  const prefsLabel =
    sanctuaryPrefs.length > 0
      ? sanctuaryPrefs.join(", ")
      : "Parents’ Slow Mornings, Organic Kitchen Garden";

  const waUrl = `https://wa.me/919581919198?text=${encodeURIComponent(
    `Hi One Nine Rezo Team, I'd like to confirm my 90-Minute Garden Kitchen Preview at NANDANA.\n` +
      `• Slot: ${selectedSlot}\n` +
      `• Name: ${name.trim() || "Guest"} (${phone.trim() || "Not entered"})\n` +
      `• Profile: ${buyerType}\n` +
      `• Interest: ${interest}\n` +
      `• Preferences: ${prefsLabel}`
  )}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const number = normaliseBookingPhone(phone);
    if (!number) {
      setError("Enter a 10-digit Indian mobile number, or + and your country code if you are abroad.");
      return;
    }

    const mappedTier = interest.includes("666.66") ? "mid_666" : "signature_1000";

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads/nandana", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project: "NANDANA",
          project_code: "ONR-NWV",
          name: name.trim(),
          phone: number,
          buyer_type: buyerType,
          interest,
          slot_label: selectedSlot,
          preferences: prefsLabel,
          selected_tier: mappedTier,
          preferred_slot: SLOT_CODES[selectedSlot as keyof typeof SLOT_CODES] ?? "saturday_morning",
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

      nandanaTrack("Schedule", { slot: selectedSlot, currency: "INR", value: 12499 });
      nandanaTrack("Lead", {
        lead_type: "90_min_preview",
        slot: selectedSlot,
        currency: "INR",
        value: 12499,
      });
      setSubmitted(true);
    } catch {
      setError("Network error while submitting. Please confirm directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="preview-booking"
      className="border-t border-[#12432E]/25 bg-[#FAF8F4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
            Zero-Pressure Site Experience · 90 Minutes
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
            Your 90-Minute Zero-Pressure Garden Kitchen Preview
          </h2>
          <p className="mt-2.5 max-w-[56ch] text-[15px] leading-relaxed text-[#283B32]">
            Walk the actual 60-acre terrain, stand on a real plot, and review a transparent 7-day
            validity cost sheet over refreshments.
          </p>
        </div>

        {/* 3-Step Visit Timeline */}
        <div className="mt-6 grid gap-3.5 md:grid-cols-3">
          {AGENDA_STEPS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#12432E]/15 bg-[#F3EFE7] p-5"
            >
              <div className="mb-1.5 text-sm font-bold text-[#07547A]">{item.title}</div>
              <p className="m-0 text-[13px] leading-relaxed text-[#283B32]">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Unified Booking Panel */}
        <form
          onSubmit={handleSubmit}
          className="mt-5 rounded-2xl border border-[#12432E]/25 bg-[#F3EFE7] p-5 sm:p-8"
        >
          <div className="text-sm font-bold text-[#101C16]">
            1. Choose Your Preferred Preview Slot *
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2" role="radiogroup">
            {WEEKEND_SLOTS.map((slot) => {
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    nandanaTrack("InteractiveIntent", { action: "slot_select", slot });
                  }}
                  className={`flex min-h-[48px] items-center gap-2.5 rounded-lg border px-4 py-3 text-left text-xs font-semibold transition-colors sm:text-[13px] ${
                    active
                      ? "border-[#0B71A2] bg-[#0B71A2] text-white"
                      : "border-[#12432E]/25 bg-white text-[#101C16] hover:border-[#0B71A2]"
                  }`}
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>{slot}</span>
                </button>
              );
            })}
          </div>

          {/* Live Personalized Summary Bar */}
          <div className="mt-4 grid gap-4 rounded-xl border border-[#12432E]/15 bg-white p-4 md:grid-cols-3">
            <div>
              <div className="mb-0.5 text-[11px] font-semibold text-[#4A5F54]">Selected Slot</div>
              <div className="text-[13px] font-bold text-[#101C16]">{selectedSlot}</div>
            </div>
            <div>
              <div className="mb-0.5 text-[11px] font-semibold text-[#4A5F54]">Plot Size</div>
              <div className="text-[13px] font-bold text-[#07547A]">{selectedPlotSummary}</div>
            </div>
            <div>
              <div className="mb-0.5 text-[11px] font-semibold text-[#4A5F54]">
                Sanctuary Preferences
              </div>
              <div className="text-[13px] font-bold text-[#12432E]">{prefsLabel}</div>
            </div>
          </div>

          {/* Inputs */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="nandana-vname"
                className="mb-1.5 block text-xs font-bold text-[#101C16]"
              >
                Full Name *
              </label>
              <input
                id="nandana-vname"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="min-h-[44px] w-full rounded-lg border border-[#12432E]/25 bg-white px-3 py-2.5 text-sm text-[#101C16]"
              />
            </div>

            <div>
              <label
                htmlFor="nandana-vphone"
                className="mb-1.5 block text-xs font-bold text-[#101C16]"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="nandana-vphone"
                type="tel"
                required
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10 digits, or +country code"
                className="min-h-[44px] w-full rounded-lg border border-[#12432E]/25 bg-white px-3 py-2.5 text-sm text-[#101C16]"
              />
            </div>

            <div>
              <label
                htmlFor="nandana-vprofile"
                className="mb-1.5 block text-xs font-bold text-[#101C16]"
              >
                Buyer Profile
              </label>
              <select
                id="nandana-vprofile"
                value={buyerType}
                onChange={(e) => setBuyerType(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[#12432E]/25 bg-white px-3 py-2.5 text-sm text-[#101C16]"
              >
                <option value="Hyderabad Resident">Hyderabad Resident</option>
                <option value="NRI / Overseas Family">NRI / Overseas Family</option>
                <option value="Hybrid / Work-From-Nature">Hybrid / Work-From-Nature</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="nandana-vinterest"
                className="mb-1.5 block text-xs font-bold text-[#101C16]"
              >
                Interest
              </label>
              <select
                id="nandana-vinterest"
                value={interest}
                onChange={(e) => {
                  setInterest(e.target.value);
                  setSelectedPlotSummary(e.target.value);
                }}
                className="min-h-[44px] w-full rounded-lg border border-[#12432E]/25 bg-white px-3 py-2.5 text-sm text-[#101C16]"
              >
                {INTEREST_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p className="mt-3 text-xs font-semibold text-red-700" role="alert">
              {error}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#07547A] disabled:opacity-60 sm:text-sm"
            >
              <Calendar className="h-4 w-4" />
              {submitting ? "Confirming..." : "Confirm My Weekend Slot"}
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => nandanaTrack("Contact", { channel: "whatsapp_booking" })}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border-[1.5px] border-[#12432E] bg-white px-5 py-2.5 text-xs font-bold text-[#0B2C1D] transition-colors hover:bg-[#EFF5F0] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Confirm Directly on WhatsApp
            </a>
          </div>

          {submitted && (
            <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-[#12432E]/30 bg-white p-3.5 text-sm font-semibold text-[#0B2C1D]">
              <CheckCircle2 className="h-4 w-4 text-[#12432E]" />
              <span>
                Thank you — your 90-Minute Preview slot ({selectedSlot}) is reserved. A Nandana
                specialist will call you within 30 minutes.
              </span>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#07547A] underline"
              >
                Open WhatsApp for your route pin &rarr;
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
