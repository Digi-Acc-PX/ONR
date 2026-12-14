import React from "react";

interface BrandLogoProps {
  src?: string;
  alt?: string;
  tone?: "ink" | "paper";
  className?: string;
}

export function BrandLogo({
  src,
  alt = "One Nine Rezo Private Limited",
  tone = "ink",
  className = "",
}: BrandLogoProps) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={`onr-logo-img h-9 w-auto object-contain sm:h-10 ${
          tone === "paper" ? "brightness-0 invert" : ""
        } ${className}`}
      />
    );
  }

  const color = tone === "ink" ? "var(--onr-deep-blue)" : "var(--onr-white)";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} style={{ color }} aria-label={alt}>
      <span
        aria-hidden
        className="flex h-9 w-9 items-center justify-center border text-[15px] font-semibold leading-none"
        style={{ borderColor: color }}
      >
        19
      </span>
      <span aria-hidden className="flex flex-col leading-none">
        <span className="font-heading text-[18px] font-semibold tracking-[0.08em]">
          ONE NINE REZO
        </span>
        <span className="mt-1 text-[8.5px] font-medium uppercase tracking-[0.3em] opacity-70">
          Private Limited
        </span>
      </span>
    </span>
  );
}
