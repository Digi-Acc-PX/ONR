import React from "react";

export const LIB = "/media/nandana/lib";
export const CLIPS = "/media/nandana/clips";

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
      <source media="(orientation: landscape)" srcSet={`${LIB}/${k}-w.jpg`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${LIB}/${k}-t.jpg`}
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
