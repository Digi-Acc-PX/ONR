"use client";

import React, { useEffect, useState } from "react";
import { Calendar, CheckCircle2, MessageCircle } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { useNandanaContent } from "./content";
import { Photo } from "./Photo";
import { bodyText, btnPrimary, btnSecondary, h2, sectionPad, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";
import { normaliseBookingPhone } from "@/lib/nandana/phone";
import { visitDate } from "@/lib/nandana/visit-dates";
import { NandanaBrochure } from "./NandanaBrochure";

const INTEREST_OPTIONS = [
  "1,000 sq. yd. Plot + Optional Cottage",
  "1,000 sq. yd. Plot Only (Build Later)",
  "666.66 sq. yd. Plot (~₹83.33 L)",
  "Weekend Hosting & WFH Sanctuary",
];

export function UnifiedPreviewBooking({ hasBrochure }: { hasBrochure?: boolean }) {
  const {
    selectedSlot,
    setSelectedSlot,
    selectedPlotSummary,
    setSelectedPlotSummary,
    sanctuaryPrefs,
  } = useNandanaExperience();
  const { booking, contact } = useNandanaContent();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [buyerType, setBuyerType] = useState("Hyderabad Resident");
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [utm, setUtm] = useState({ utm_source: "", utm_medium: "", utm_campaign: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  // Set once the page is in the browser, so the server and the visitor cannot disagree on the day.
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => setToday(new Date()), []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUtm({
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
    });
  }, []);

  // Only what the visitor chose themselves. Nothing is filled in for them.
  const prefsLabel = sanctuaryPrefs.join(", ").slice(0, 400);

  const kindOf = (slot: string) => booking.times.find((t) => t.label === slot)?.kind ?? "saturday_morning";
  const dateOf = (slot: string) => (today ? visitDate(kindOf(slot), today) : "");
  const slotDate = dateOf(selectedSlot);
  const slotWithDate = slotDate ? `${selectedSlot}, ${slotDate}` : selectedSlot;

  const waUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `${booking.whatsappMessage}\n` +
      `• Slot: ${slotWithDate}\n` +
      `• Name: ${name.trim() || "Guest"} (${phone.trim() || "Not entered"})\n` +
      `• Profile: ${buyerType}\n` +
      `• Interest: ${interest}` +
      (prefsLabel ? `\n• Preferences: ${prefsLabel}` : "")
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
          preferred_slot: kindOf(selectedSlot),
          visit_date: slotDate,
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
    <section id="preview-booking" className={`bg-[#F8F8F4] ${sectionPad}`}>
      <div className={wrap}>
        <div className="relative mb-6 flex aspect-[4/3] items-end overflow-hidden rounded-2xl landscape:aspect-[21/8]">
          <Photo k={booking.photo} alt={booking.photoDescription} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          <h2 className={`relative max-w-[22ch] p-5 sm:p-8 ${h2} !text-white`}>
            {booking.title}
          </h2>
        </div>
        <p className={`max-w-[58ch] ${bodyText}`}>
          {booking.intro}
        </p>

        {/* Phones get the plan folded away, so the form comes sooner. */}
        <details className="mt-5 border-y border-[#14231B]/15 md:hidden">
          <summary className="flex min-h-[48px] cursor-pointer items-center text-sm font-semibold text-[#07547A]">
            {booking.planLabel}
          </summary>
          {booking.plan.map((item, i) => (
            <div key={i} className="pb-4">
              <p className="text-sm font-semibold text-[#14231B]">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#3C4C43]">{item.text}</p>
            </div>
          ))}
        </details>

        <div className="mt-8 hidden gap-6 md:grid md:grid-cols-3">
          {booking.plan.map((item, i) => (
            <div key={i} className="border-t border-[#14231B]/20 pt-4">
              <p className="text-sm font-semibold text-[#14231B]">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3C4C43]">{item.text}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-[#14231B]/12 bg-white p-5 shadow-[0_24px_60px_-32px_rgba(8,20,13,0.25)] sm:p-9"
        >
          <div className="text-sm font-bold text-[#101C16]">
            {booking.timeLabel}
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2" role="radiogroup">
            {booking.times.map(({ label: slot }) => {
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
                      ? "border-[#12432E] bg-[#12432E] text-white"
                      : "border-[#14231B]/20 bg-white text-[#14231B] hover:border-[#12432E]"
                  }`}
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>
                    {slot}
                    {dateOf(slot) && (
                      <span className={`mt-0.5 block text-xs font-medium ${active ? "text-white/80" : "text-[#4A5F54]"}`}>
                        {dateOf(slot)}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Personalized Summary Bar */}
          <div
            className={`mt-4 grid gap-3 border-y border-[#14231B]/12 py-4 ${prefsLabel ? "md:grid-cols-3" : "md:grid-cols-2"}`}
          >
            <div>
              <div className="mb-0.5 text-xs font-semibold text-[#4A5F54]">{booking.yourTime}</div>
              <div className="text-[13px] font-bold text-[#101C16]">{slotWithDate}</div>
            </div>
            <div>
              <div className="mb-0.5 text-xs font-semibold text-[#4A5F54]">{booking.plotSize}</div>
              <div className="text-[13px] font-bold text-[#07547A]">{selectedPlotSummary}</div>
            </div>
            {prefsLabel && (
              <div>
                <div className="mb-0.5 text-xs font-semibold text-[#4A5F54]">{booking.wishes}</div>
                <div className="text-[13px] font-bold text-[#12432E]">{prefsLabel}</div>
              </div>
            )}
          </div>

          {/* Inputs */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1.5fr]">
            <div>
              <label
                htmlFor="nandana-vname"
                className="mb-1.5 block text-xs font-bold text-[#101C16]"
              >
                {booking.nameLabel}
              </label>
              <input
                id="nandana-vname"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={booking.namePlaceholder}
                className="min-h-[44px] w-full rounded-lg border border-[#12432E]/25 bg-white px-3 py-2.5 text-sm text-[#101C16]"
              />
            </div>

            <div>
              <label
                htmlFor="nandana-vphone"
                className="mb-1.5 block text-xs font-bold text-[#101C16]"
              >
                {booking.phoneLabel}
              </label>
              <input
                id="nandana-vphone"
                type="tel"
                required
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={booking.phonePlaceholder}
                className="min-h-[44px] w-full rounded-lg border border-[#12432E]/25 bg-white px-3 py-2.5 text-sm text-[#101C16]"
              />
            </div>

            <div>
              <label
                htmlFor="nandana-vprofile"
                className="mb-1.5 block text-xs font-bold text-[#101C16]"
              >
                {booking.profileLabel}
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
                {booking.interestLabel}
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
              className={`w-full sm:w-auto ${btnPrimary}`}
            >
              <Calendar className="h-4 w-4" />
              {submitting ? booking.sending : booking.button}
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => nandanaTrack("Contact", { channel: "whatsapp_booking" })}
              className={`w-full sm:w-auto ${btnSecondary}`}
            >
              <MessageCircle className="h-4 w-4" />
              {booking.whatsappButton}
            </a>

            {hasBrochure && <NandanaBrochure className={`w-full sm:w-auto ${btnSecondary}`} />}
          </div>

          {booking.approvals && <p className="mt-3 text-xs leading-relaxed text-[#4A5F54]">{booking.approvals}</p>}

          {submitted && (
            <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-[#12432E]/30 bg-white p-3.5 text-sm font-semibold text-[#0B2C1D]">
              <CheckCircle2 className="h-4 w-4 text-[#12432E]" />
              <span>
                {booking.thankYou.replace("{time}", slotWithDate)}
              </span>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#07547A] underline"
              >
                {booking.routeLink} &rarr;
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
