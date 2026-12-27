/**
 * Converts standard YouTube or Vimeo URLs into embeddable iframe URLs.
 * Returns null if the URL is a direct video file (.mp4, .webm, etc.).
 */
export function getEmbedVideoUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const url = rawUrl.trim();
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();

    if (host.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) return url;
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/shorts/")[1]?.split("/")[0];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      const v = parsed.searchParams.get("v");
      return v ? `https://www.youtube.com/embed/${v}` : null;
    }

    if (host === "youtu.be") {
      const id = parsed.pathname.replace("/", "").split("/")[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (host.includes("vimeo.com")) {
      if (parsed.hostname === "player.vimeo.com") return url;
      const id = parsed.pathname.replace("/", "").split("/")[0];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Checks whether a URL points directly to a video file (.mp4, .webm, .mov, etc.).
 */
export function isDirectVideoUrl(rawUrl?: string): boolean {
  if (!rawUrl) return false;
  const url = rawUrl.trim().toLowerCase();
  if (!url) return false;
  if (url.startsWith("data:video/")) return true;
  const cleanPath = url.split("?")[0].split("#")[0];
  return (
    cleanPath.endsWith(".mp4") ||
    cleanPath.endsWith(".webm") ||
    cleanPath.endsWith(".mov") ||
    cleanPath.endsWith(".m4v") ||
    cleanPath.endsWith(".ogg")
  );
}

/**
 * Returns true if the URL is either an embeddable YouTube/Vimeo video or a direct video file.
 */
export function isVideoUrl(rawUrl?: string): boolean {
  return Boolean(getEmbedVideoUrl(rawUrl) || isDirectVideoUrl(rawUrl));
}

/** The video id of any YouTube link shape, or null. */
export function getYouTubeId(rawUrl?: string): string | null {
  return getEmbedVideoUrl(rawUrl)?.match(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})/)?.[1] ?? null;
}
