import React from "react";
import { isPhotoAddress, photoSrc } from "@/lib/site-content/photo";

/** One picture in two shapes: wide for landscape screens, tall for phones held upright. */
export function Photo({
  k,
  alt,
  className = "",
  style,
  eager,
}: {
  k: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
}) {
  return (
    <picture>
      {!isPhotoAddress(k) && <source media="(orientation: landscape)" srcSet={photoSrc(k, "w")} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photoSrc(k, "t")}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        style={style}
      />
    </picture>
  );
}
