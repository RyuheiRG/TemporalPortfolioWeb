import type { APIRoute } from 'astro'
import { siteRoot } from '@/lib/site-url'

const baseUrl = siteRoot()

export const GET: APIRoute = () => {
  return new Response(
    `User-agent: *
Allow: /

Sitemap: ${baseUrl}sitemap-index.xml
`,
    {
      headers: {
        'Content-Type': 'text/plain',
      },
    }
  )
}
