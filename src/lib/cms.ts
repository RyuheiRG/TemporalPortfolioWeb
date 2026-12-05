import {
  fallbackLanding,
  fallbackProjects,
  fallbackSite,
} from "@/data/fallback";

export interface Media {
  id?: string;
  url: string;
  width: number;
  height: number;
  mime_type?: string;
  alt: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface HeroSection {
  eyebrow: string;
  title: string;
  alias: string;
  statement: string;
  primary_cta: Cta;
  secondary_cta: Cta;
  portrait: Media | null;
}

export interface Fact {
  label: string;
  value: string;
}

export interface TimelineEntry {
  year: number;
  title: string;
  description?: string | null;
}

export interface AboutSection {
  title: string;
  body_md: string;
  photo: Media | null;
  highlights: string[];
  facts: Fact[];
  timeline: TimelineEntry[];
}

export interface StackItem {
  name: string;
  icon: string | null;
}

export interface StackCategory {
  category: string;
  items: StackItem[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  url: string | null;
}

export interface ContactLink {
  label: string;
  url: string;
  icon: string;
}

export interface ContactSection {
  title: string;
  body: string;
  email: string;
  links: ContactLink[];
}

export interface Landing {
  hero: HeroSection;
  about: AboutSection;
  stack: StackCategory[];
  certifications: Certification[];
  contact: ContactSection;
}

export interface Author {
  name: string;
  alias: string;
  avatar: Media | null;
  bio?: string;
  github_url?: string | null;
  linkedin_url?: string | null;
}

export interface Social {
  label: string;
  url: string;
  icon: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface FooterSettings {
  note: string;
  links: Link[];
}

export interface SeoDefaults {
  title: string;
  description: string;
  og_image: string;
  canonical_url: string | null;
  noindex: boolean;
}

export interface SiteSettings {
  site_name: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  author: Author;
  socials: Social[];
  nav: Link[];
  footer: FooterSettings;
  seo_defaults: SeoDefaults;
  features: { ads_enabled: boolean };
}

export interface ProjectSummary {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  cover: Media | null;
  stack: string[];
  year: number;
  featured: boolean;
  repo_url: string | null;
  demo_url: string | null;
  sort_order: number;
  publish_status: string;
}

type FetchOptions = {
  path: string;
  query?: Record<string, string | number | boolean | undefined>;
};

const TIMEOUT_MS = 10_000;
const RETRIES = 2;
const SITE_SLUG = import.meta.env.CMS_SITE_SLUG || "landing";

export class CmsError extends Error {
  status: number;
  detail?: unknown;

  constructor(message: string, status: number, detail?: unknown) {
    super(message);
    this.name = "CmsError";
    this.status = status;
    this.detail = detail;
  }
}

function isMockMode(): boolean {
  const flag = (import.meta.env.CMS_USE_MOCKS ?? "").toLowerCase();
  if (["1", "true", "yes", "on"].includes(flag)) {
    return true;
  }
  if (!import.meta.env.CMS_API_URL) {
    console.warn(
      "[landing] CMS_API_URL no está definida; se usa el contenido de respaldo.",
    );
    return true;
  }
  return false;
}

async function cmsFetch<T>({ path, query }: FetchOptions): Promise<T> {
  const base = import.meta.env.CMS_API_URL;
  if (!base) {
    throw new CmsError("CMS_API_URL no está definida.", 500);
  }

  const url = new URL(path, base);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }

  const token = import.meta.env.CMS_API_TOKEN;
  let lastError: unknown;

  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });

      if (!response.ok) {
        const detail = await response.json().catch(() => null);
        if (response.status >= 500 && attempt < RETRIES) {
          lastError = new CmsError(
            `CMS respondió ${response.status}`,
            response.status,
            detail,
          );
          await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
          continue;
        }
        throw new CmsError(
          `CMS respondió ${response.status} en ${path}`,
          response.status,
          detail,
        );
      }

      return (await response.json()) as T;
    } catch (error) {
      if (error instanceof CmsError) {
        throw error;
      }
      lastError = error;
      if (attempt === RETRIES) {
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
    }
  }

  throw new CmsError(`No se pudo conectar con el CMS en ${path}`, 503, lastError);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (isMockMode()) {
    return fallbackSite;
  }
  const response = await cmsFetch<{ data: SiteSettings }>({
    path: `/v1/public/sites/${SITE_SLUG}/site`,
  });
  return response.data;
}

export async function getLanding(): Promise<Landing> {
  if (isMockMode()) {
    return fallbackLanding;
  }
  const response = await cmsFetch<{ data: Landing }>({
    path: `/v1/public/sites/${SITE_SLUG}/landing`,
  });
  return response.data;
}

export async function getProjects(
  params: { limit?: number; featured?: boolean } = {},
): Promise<ProjectSummary[]> {
  const { limit = 50, featured } = params;
  if (isMockMode()) {
    return fallbackProjects.filter(
      (project) => featured === undefined || project.featured === featured,
    );
  }
  const response = await cmsFetch<{ data: ProjectSummary[] }>({
    path: `/v1/public/sites/${SITE_SLUG}/projects`,
    query: { limit, featured, sort: "sort_order" },
  });
  return response.data;
}
