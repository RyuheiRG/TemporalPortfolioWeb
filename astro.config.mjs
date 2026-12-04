// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

const runtime = /** @type {typeof globalThis & { process: { env: Record<string, string | undefined> } }} */ (globalThis);

// https://astro.build/config
export default defineConfig({
  output: 'static',
  base: runtime.process.env.VERCEL === '1' ? '/' : '/TemporalPortfolioWeb/',
  integrations: [react(), tailwind()],
  vite: {
    optimizeDeps: {
      include: ['react', 'react-dom/client'],
    },
  },
  site: 'https://RyuheiRG.github.io',
});
