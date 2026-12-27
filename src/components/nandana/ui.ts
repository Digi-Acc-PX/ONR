/** Shared look for the Nandana page: one heading style, one button set, one tab style. */

export const wrap = "mx-auto w-full max-w-[1560px] px-5 sm:px-8";

export const sectionPad = "scroll-mt-16 py-12 sm:py-20";

const heading = "font-semibold [text-wrap:balance]";

export const h2 = `${heading} text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06] tracking-[-0.01em] text-[#14231B]`;

export const h3 = `${heading} text-[clamp(1.55rem,2.2vw,2rem)] leading-[1.15] text-[#14231B]`;

export const bodyText = "text-[15px] leading-relaxed text-[#3C4C43]";

export const btnPrimary =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0B71A2] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#07547A] disabled:opacity-60";

export const btnSecondary =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#14231B]/25 px-6 text-sm font-semibold text-[#14231B] transition-colors hover:border-[#14231B]";

export const textLink =
  "inline-flex min-h-[36px] items-center text-left text-sm font-semibold text-[#07547A] underline decoration-[#07547A]/35 underline-offset-4 hover:decoration-[#07547A]";

export const tabRow =
  "flex gap-3 sm:gap-6 overflow-x-auto border-b border-[#14231B]/15 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

export function tab(active: boolean) {
  return `-mb-px min-h-[44px] shrink-0 whitespace-nowrap border-b-2 text-[13px] sm:text-sm font-semibold transition-colors ${
    active
      ? "border-[#12432E] text-[#14231B]"
      : "border-transparent text-[#5A6A61] hover:text-[#14231B]"
  }`;
}
