const ALLOWED_HOSTS = [
  /(^|\.)rss\.app$/i,
  /(^|\.)cdninstagram\.com$/i,
  /(^|\.)fbcdn\.net$/i,
];

export function isAllowedMediaUrl(raw: string): boolean {
  try {
    const url = new URL(raw);
    return (
      url.protocol === "https:" &&
      ALLOWED_HOSTS.some((pattern) => pattern.test(url.hostname))
    );
  } catch {
    return false;
  }
}

/** Instagram CDN links are signed and carry an expiry (`oe`, hex unix time).
 *  Returns true when that time has passed (or is within the next 10 minutes). */
export function isExpiredMediaUrl(raw: string): boolean {
  try {
    const oe = new URL(raw).searchParams.get("oe");
    if (!oe || !/^[0-9a-f]+$/i.test(oe)) return false;
    return parseInt(oe, 16) * 1000 < Date.now() + 10 * 60 * 1000;
  } catch {
    return false;
  }
}

/** Routes Instagram/rss.app media through our own server so the browser
 *  doesn't hit hotlink or referrer blocks on the CDN. */
export function proxiedMediaUrl(raw: string | null): string | null {
  if (!raw) return null;
  return isAllowedMediaUrl(raw)
    ? `/api/instagram/media?url=${encodeURIComponent(raw)}`
    : raw;
}
