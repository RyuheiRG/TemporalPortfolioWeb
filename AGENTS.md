## Development

- **Package manager**: pnpm is mandatory and enforced by `packageManager` and `.npmrc`. Use pnpm for every install, script, build, typecheck, preview and dependency operation.
- **Forbid other package managers**: do not use npm, yarn, or bun for this project under any circumstance.
- **Dev server**: `pnpm dev` → http://localhost:4321. Background: `astro dev --background` with `astro dev stop|status|logs`.
- **Build**: `pnpm build` → outputs to `dist/` (static).
- **Preview**: `pnpm preview` → serves `dist/`.
- **Typecheck**: `pnpm check` runs `astro check && tsc --noEmit` (also `pnpm typecheck`).

## Stack

- Astro for routing, layouts and page composition.
- React + TypeScript for interactive components.
- Tailwind CSS for styling.
- Follow the versions and conventions already present in the repository.

## Architecture

- **Stack**: Astro 7 + React 19 + Tailwind CSS 3, static output.
- **Deploy target**: Vercel — `base: '/'` and `site` from `PUBLIC_SITE_URL` (or the Vercel production host) in `astro.config.mjs`. Locally without Vercel, `base` stays `/TemporalPortfolioWeb/` for GitHub Pages. Deployments run through the Vercel GitHub integration.
- Keep Astro pages and layouts responsible for static composition.
- Use React islands only where client-side interaction is required.
- Use the smallest appropriate hydration directive.
- Keep animation logic isolated in reusable components.
- Avoid unnecessary abstractions and duplicated configuration.
- **Images**: Use `astro:assets` with files in `src/assets/` (provide `width/height`, prefer `loading="lazy"` and `decoding="async"`). `sharp` is installed.
- **Islands and interaction**: `Navbar` (React) uses `client:load`. The static Astro skills carousel uses a small native script for category filters and horizontal controls; avoid adding an island or dependency for that interaction.
- **Styling**: Tailwind-first with design tokens and component utilities in `src/styles/global.css`. Visual direction is charcoal/black with a red accent, editorial panels, subtle grid texture, and restrained motion. Respect `prefers-reduced-motion`.
- **Paths**: `@/*` alias maps to `src/*` (tsconfig.json).
- **SEO**: `BaseLayout.astro` centralizes meta, OpenGraph, Twitter, canonical, and Google Fonts. `robots.txt` and sitemaps are generated via `src/pages/*.ts`.
- **Sections**: The landing page is composed in `src/pages/index.astro`. Content comes from the CMS (`src/lib/cms.ts`) with fallback content in `src/data/fallback.ts`. Keep navigation anchors synchronized with section IDs.
- **Tech stack**: `src/components/sections/Skills.astro` renders five category filters. Keep the horizontal carousel, keyboard controls, progress/count on wider screens; at widths up to 640px show all cards in a two-column grid and keep the horizontal category filters and scroll hint visible.
- **Contact links**: Contact links come from the CMS (`contact.links`) with fallbacks in `src/data/fallback.ts`; avoid hardcoding them in components.
- **Motion**: Prefer CSS animations/transitions over adding client-side JavaScript. Keep the existing reduced-motion override in global styles.
## Dependencies

- Inspect `package.json` and the lockfile before installing packages.
- Reuse installed libraries whenever possible.
- Do not introduce overlapping animation libraries without a concrete reason.
- Use the existing package manager exclusively.

## UI and motion

- Preserve the existing landing page design and visual identity.
- Support responsive layouts and reduced-motion preferences.
- Avoid hydration errors, layout shifts and scroll-related performance regressions.
- Prefer CSS animations and transitions when they meet the interaction requirements.

## Engineering standards

- Use TypeScript with explicit types where useful.
- Follow existing naming conventions and directory structure.
- Clean up event listeners, observers, animation timelines and triggers.
- Do not use `any` to bypass typing without justification.
- Avoid unrelated refactors.

## Key Files

- `astro.config.mjs` — build/output, base/site, integrations
- `src/layouts/BaseLayout.astro` — document head/SEO and metrics bootstrap
- `src/components/react/Navbar.tsx` — interactive navigation island
- `src/components/sections/` — landing-page sections, including the interactive Astro skills carousel and Contact
- `src/scripts/skills-carousel.ts` — native JavaScript controls for the Astro skills carousel
- `src/scripts/analytics.ts` — client metrics (page views and outbound clicks)
- `src/styles/global.css` — design tokens
- `src/lib/cms.ts` — typed CMS client for the landing site
- `src/data/fallback.ts` — fallback content used when the CMS is mocked/unreachable
- `src/config/site.ts` — legacy metadata (the CMS is the source of truth)
- `.env.example` — local CMS/metrics configuration
- `dist/` — build output (do not edit)

## Verification

- Inspect existing scripts before choosing validation commands.
- Run the relevant checks and production build.
- Report failures honestly and distinguish existing failures from regressions.
- Summarize modified files, dependencies and remaining risks.
- Run `pnpm check` before committing changes.

## Gotchas

- Canonical/OG URLs follow `PUBLIC_SITE_URL` / Astro `site`; keep `astro.config.mjs` and `BaseLayout.astro` aligned when changing the deploy host.
- The CMS is read at build time. Set `CMS_USE_MOCKS=true` when the CMS is not reachable (for example Vercel builds); use `CMS_API_URL` and `CMS_API_TOKEN` for real content.
- Metrics use `METRICS_API_URL`, `METRICS_SITE_KEY`, and `METRICS_DEBUG`; the landing site key is `dev-site-key-landing`.
- The Events section was intentionally removed. Do not reintroduce it or migrate event assets.
- Keep JS sent to client minimal; prefer `.astro` for static content.
- On GitHub Actions/Linux, asset filename casing must match imports exactly (for example, `NGINX.png`).
- Avoid scroll trapping and ensure users can continue navigating the page.
- Provide a meaningful fallback if animation is unavailable or reduced motion is requested.
