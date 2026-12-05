export function siteRoot(): string {
  const origin = (import.meta.env.SITE || "").replace(/\/$/, "");
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${origin}${normalizedBase}`;
}
