/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_BLOG_URL?: string;
  readonly CMS_API_URL?: string;
  readonly CMS_API_TOKEN?: string;
  readonly CMS_USE_MOCKS?: string;
  readonly CMS_SITE_SLUG?: string;
  readonly METRICS_API_URL?: string;
  readonly METRICS_SITE_KEY?: string;
  readonly METRICS_DEBUG?: string;
  readonly VERCEL?: string;
  readonly VERCEL_PROJECT_PRODUCTION_URL?: string;
  readonly VERCEL_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
