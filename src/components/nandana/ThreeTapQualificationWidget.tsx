"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { NANDANA_TIERS, type PlotTier } from "@/lib/nandana/config";

type WidgetStep =
  | "STEP_1_PURPOSE"
  | "DISQUALIFIED_ROI"
  | "STEP_2_TIER"
  | "STEP_3_SLOT_CONTACT"
  | "CONFIRMED_WHATSAPP";

type PreferredSlot = "saturday_morning" | "sunday_morning" | "advisor_call";

function fireAnalytics(event: string, params?: Record<string, unknown>) {
  try {
    window.gtag?.("event", event, params);
    window.fbq?.("trackCustom", event, params);
  } catch {
    // Non-blocking
  }
}

export function ThreeTapQualificationWidget() {
  const [step, setStep] = useState<WidgetStep>("STEP_1_PURPOSE");
  const [selectedTier, setSelectedTier] = useState<PlotTier["id"]>("entry_400");
  const [preferredSlot, setPreferredSlot] = useState<PreferredSlot>("saturday_morning");
  const [leadName, setLeadName] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  function handlePurpose(qualified: boolean) {
    if (qualified) {
      fireAnalytics("tap1_qualified_family");
      setStep("STEP_2_TIER");
    } else {
      fireAnalytics("tap1_disqualified_roi");
      setStep("DISQUALIFIED_ROI");
    }
  }

  function handleTierSelect(tierId: PlotTier["id"]) {
    setSelectedTier(tierId);
    fireAnalytics("select_pricing_tier", { tier_id: tierId, source: "3tap" });
    setStep("STEP_3_SLOT_CONTACT");
  }

  async function handleFinalSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const digits = whatsappPhone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6–9.");
      return;
    }

    setSubmitting(true);

    const searchParams =
      typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;

    const payload = {
      project: "NANDANA" as const,
      source_host: typeof window !== "undefined" ? window.location.host : "oneninerezo.com",
      lead_name: leadName.trim(),
      whatsapp_phone: `+91${digits}`,
      qualification_status: "QUALIFIED_FAMILY" as const,
      selected_tier: selectedTier,
      preferred_slot: preferredSlot,
      sla_escalation_minutes: 15,
      utm: {
        utm_source: searchParams?.get("utm_source") || "",
        utm_medium: searchParams?.get("utm_medium") || "",
        utm_campaign: searchParams?.get("utm_campaign") || "",
        utm_content: searchParams?.get("utm_content") || "",
        gclid: searchParams?.get("gclid") || "",
        fbclid: searchParams?.get("fbclid") || "",
      },
      submitted_at_iso: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/leads/nandana", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to confirm your preview slot. Please check your details.");
        setSubmitting(false);
        return;
      }

      fireAnalytics("preview_booked", { tier_id: selectedTier, slot: preferredSlot });
      fireAnalytics("whatsapp_handoff", { tier_id: selectedTier });
      setWhatsappUrl(data.whatsappUrl || "");
      setStep("CONFIRMED_WHATSAPP");
      if (data.whatsappUrl && typeof window !== "undefined") {
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      setError("Network error while confirming your preview. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-xl border border-[#D6D0C4] bg-white p-6 shadow-sm sm:p-10">
      {/* Progress Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#D6D0C4] pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C00]">
            Private Preview Qualification
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#1E2622]">
            Book Your Garden Kitchen Preview
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5EF] px-3 py-1 text-xs font-medium text-[#1B3B2B]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#A67C00]" />
          3-Tap Experience
        </span>
      </div>

      {/* STEP 1 */}
      {step === "STEP_1_PURPOSE" && (
        <div className="space-y-4">
          <p className="text-base font-medium text-[#1E2622]">
            1. What brings you to NANDANA?
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handlePurpose(true)}
              className="group flex flex-col items-start rounded-lg border-2 border-[#1B3B2B] bg-[#F7F5EF] p-5 text-left text-[#1E2622] transition-all hover:bg-[#1B3B2B] hover:text-white"
            >
              <span className="text-base font-semibold text-[#1E2622] transition-colors group-hover:text-white">
                Personal Family Weekend Home
              </span>
              <span className="mt-1.5 text-xs text-[#4E5A54] transition-colors group-hover:text-[#F7F5EF]">
                Extended weekend living, barefoot earth, organic kitchen garden &amp; family privacy.
              </span>
            </button>
            <button
              type="button"
              onClick={() => handlePurpose(false)}
              className="flex flex-col items-start rounded-lg border border-[#D6D0C4] bg-white p-5 text-left text-[#1E2622] transition-all hover:border-[#8B5E3C]"
            >
              <span className="text-base font-semibold">Short-Term Commercial Stay / Sublet</span>
              <span className="mt-1.5 text-xs text-[#4E5A54]">
                Evaluating purely for commercial hospitality or third-party short-stay operations.
              </span>
            </button>
          </div>
        </div>
      )}

      {/* DISQUALIFIED */}
      {step === "DISQUALIFIED_ROI" && (
        <div className="space-y-4 rounded-lg border border-[#D6D0C4] bg-[#F7F5EF] p-6">
          <p className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#1E2622]">
            Thank you for your transparency.
          </p>
          <p className="text-sm leading-relaxed text-[#4E5A54]">
            NANDANA is curated strictly for 90% end-user family cottages to preserve privacy and
            peace. We do not encourage commercial short-term stays.
          </p>
          <button
            type="button"
            onClick={() => setStep("STEP_1_PURPOSE")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Go back
          </button>
        </div>
      )}

      {/* STEP 2 */}
      {step === "STEP_2_TIER" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-base font-medium text-[#1E2622]">
              2. Select your preferred plot &amp; cottage tier
            </p>
            <button
              type="button"
              onClick={() => setStep("STEP_1_PURPOSE")}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#4E5A54] hover:text-[#1B3B2B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {NANDANA_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => handleTierSelect(tier.id)}
                className="flex flex-col justify-between rounded-lg border border-[#D6D0C4] bg-[#F7F5EF] p-5 text-left transition-all hover:border-[#1B3B2B] hover:bg-white hover:shadow-sm"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#A67C00]">
                    {tier.shortLabel}
                  </span>
                  <div className="mt-1 font-[family-name:var(--font-playfair)] text-xl font-semibold tabular-nums text-[#1B3B2B]">
                    {tier.allInCottageDisplay}
                  </div>
                  <p className="mt-2 text-xs text-[#4E5A54]">{tier.buyerFit}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B2B]">
                  Select Tier <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === "STEP_3_SLOT_CONTACT" && (
        <form onSubmit={handleFinalSubmit} data-re-ignore="true" className="space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-base font-medium text-[#1E2622]">
              3. Choose your experience slot
            </p>
            <button
              type="button"
              onClick={() => setStep("STEP_2_TIER")}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#4E5A54] hover:text-[#1B3B2B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Change Tier
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {[
              {
                id: "saturday_morning" as const,
                title: "This Saturday Morning",
                sub: "Garden Kitchen Preview",
              },
              {
                id: "sunday_morning" as const,
                title: "This Sunday Morning",
                sub: "Garden Kitchen Preview",
              },
              {
                id: "advisor_call" as const,
                title: "Schedule 10-Min Advisor Call",
                sub: "Walkthrough & Layout Brief",
              },
            ].map((slot) => {
              const active = preferredSlot === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setPreferredSlot(slot.id)}
                  className={`rounded-lg border p-4 text-left transition-all ${
                    active
                      ? "border-[#1B3B2B] bg-[#1B3B2B] text-white"
                      : "border-[#D6D0C4] bg-[#F7F5EF] text-[#1E2622] hover:border-[#1B3B2B]"
                  }`}
                >
                  <div className="text-sm font-semibold">{slot.title}</div>
                  <div className={`mt-1 text-xs ${active ? "text-white/80" : "text-[#4E5A54]"}`}>
                    {slot.sub}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4E5A54]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-md border border-[#D6D0C4] bg-white px-3.5 py-2.5 text-sm text-[#1E2622] focus:border-[#1B3B2B] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4E5A54]">
                WhatsApp Number (10-digit Indian Mobile) *
              </label>
              <div className="flex overflow-hidden rounded-md border border-[#D6D0C4] bg-white focus-within:border-[#1B3B2B]">
                <span className="flex items-center border-r border-[#D6D0C4] bg-[#F7F5EF] px-3 text-sm font-medium text-[#4E5A54]">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  value={whatsappPhone}
                  onChange={(e) => {
                    setWhatsappPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                    if (error) setError("");
                  }}
                  placeholder="9848000000"
                  title="Enter a valid 10-digit Indian mobile number starting with 6-9"
                  className="w-full bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#1E2622] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1B3B2B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#254F3A] disabled:opacity-60"
          >
            <MessageCircle className="h-4 w-4" />
            {submitting
              ? "Confirming..."
              : "Confirm Weekend Preview & Get Directions on WhatsApp"}
          </button>

          <p className="text-center text-[11px] leading-relaxed text-[#4E5A54]">
            By submitting, you agree to our{" "}
            <Link href="/privacy-policy" className="font-medium text-[#1B3B2B] underline">
              Privacy Policy
            </Link>
            ,{" "}
            <Link href="/terms-and-conditions" className="font-medium text-[#1B3B2B] underline">
              Terms &amp; Conditions
            </Link>
            , and{" "}
            <Link href="/disclaimer" className="font-medium text-[#1B3B2B] underline">
              Disclaimer
            </Link>
            , and consent to WhatsApp/call updates regarding your Nandana preview.
          </p>
        </form>
      )}

      {/* CONFIRMED */}
      {step === "CONFIRMED_WHATSAPP" && (
        <div className="space-y-4 rounded-lg border border-[#1B3B2B]/25 bg-[#F7F5EF] p-6">
          <div className="flex items-center gap-2 text-[#1B3B2B]">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-[family-name:var(--font-playfair)] text-lg font-semibold">
              Preview Request Confirmed
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#4E5A54]">
            Your request has been logged for <strong>{leadName}</strong>. Our advisor team will
            share the interactive 3D master layout and Garden Kitchen preview coordinates shortly.
          </p>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#1B3B2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#254F3A]"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp Handoff
            </a>
          )}
        </div>
      )}
    </div>
  );
}
