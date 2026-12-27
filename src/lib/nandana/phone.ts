/** Indian 10-digit mobile (with or without +91), or an international number written with "+". */
export function normaliseBookingPhone(input: string): string | null {
  const trimmed = input.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+") && !digits.startsWith("91")) {
    return digits.length >= 9 && digits.length <= 15 ? `+${digits}` : null;
  }
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(local) ? local : null;
}
