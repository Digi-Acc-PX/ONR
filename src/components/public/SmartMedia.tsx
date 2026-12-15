import React from "react";
import { getEmbedVideoUrl, isDirectVideoUrl, isVideoUrl } from "@/lib/media/video-utils";

interface SmartMediaProps {
  src?: string;
  videoUrl?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  autoPlayVideo?: boolean;
  controls?: boolean;
}

export function SmartMedia({
  src,
  videoUrl,
  alt,
  className = "h-full w-full object-cover",
  style,
  autoPlayVideo = false,
  controls = true,
}: SmartMediaProps) {
  const effectiveVideo = (videoUrl && videoUrl.trim()) || (isVideoUrl(src) ? src?.trim() : "");
  const embedUrl = effectiveVideo ? getEmbedVideoUrl(effectiveVideo) : null;

  if (embedUrl) {
    const separator = embedUrl.includes("?") ? "&" : "?";
    const finalSrc = autoPlayVideo
      ? `${embedUrl}${separator}autoplay=1&mute=1&playsinline=1`
      : embedUrl;
    return (
      <iframe
        src={finalSrc}
        title={alt}
        className={className}
        style={style}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  if (effectiveVideo && isDirectVideoUrl(effectiveVideo)) {
    return (
      <video
        src={effectiveVideo}
        controls={controls}
        autoPlay={autoPlayVideo}
        muted={autoPlayVideo}
        loop={autoPlayVideo}
        playsInline
        className={className}
        style={style}
      />
    );
  }

  if (!src) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} style={style} />
  );
}
