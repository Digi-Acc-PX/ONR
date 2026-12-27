/** Plain-language labels and contact links for the CMS screens. */

const CATEGORY_LABELS: Record<string, string> = {
  general: "General",
  project: "Project",
  weekend_homes: "Weekend homes",
  investor: "Investor",
  landowner: "Landowner",
};

export function sentenceCase(value: string): string {
  const text = value.replace(/[._-]+/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function categoryLabel(value: string): string {
  return CATEGORY_LABELS[value] || sentenceCase(value || "General");
}

/** "project.updated" reads as "Project updated". */
export const activityLabel = sentenceCase;
export const roleLabel = sentenceCase;

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** WhatsApp needs the country code. A bare 10-digit number is treated as Indian. */
export function whatsAppHref(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `https://wa.me/91${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? `https://wa.me/${digits}` : null;
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}
