// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

const runtime = /** @type {typeof globalThis & { process: { env: Record<string, string | undefined>; loadEnvFile?: (path?: string) => void } }} */ (globalThis);

// Carga .env en local para que `site` (canonical/OG) use PUBLIC_SITE_URL.
// En Vercel no existe .env: las variables llegan por process.env.
try {
  runtime.process.loadEnvFile?.('.env');
} catch {
  // Sin .env local; se usan los valores por defecto.
}

const isVercel = runtime.process.env.VERCEL === '1';
const productionHost =
  runtime.process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  runtime.process.env.VERCEL_URL ||
  'temporal-portfolio-web.vercel.app';
const site =
  runtime.process.env.PUBLIC_SITE_URL ||
  (isVercel ? `https://${productionHost}` : 'https://RyuheiRG.github.io');

// https://astro.build/config
export default defineConfig({
  output: 'static',
  base: isVercel ? '/' : '/TemporalPortfolioWeb/',
  integrations: [react(), tailwind()],
  vite: {
    optimizeDeps: {
      include: ['react', 'react-dom/client'],
    },
  },
  site,
});
