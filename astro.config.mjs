// Astro configuration for the United Congregation of Yisra'Yah website.
// The stack this file configures is recorded in docs/specs/0001-adopt-static-site-stack.md.
import { defineConfig, fontProviders, envField } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import { precacheManifest } from './integrations/precache-manifest.mjs'
import pagefind from 'astro-pagefind'

// Font families are declared with weights and subsets. The npm provider
// reads the files from the installed @fontsource packages, with no remote
// fetch, and names each file's subset, so the Font preload filters can
// select one file per subset (spec 0016).
export default defineConfig({
  // Static output: every page is prebuilt as HTML and served from Cloudflare
  // Pages. There is no server, no database and no sign in.
  output: 'static',

  // Absolute URLs are needed for canonical links and the sitemap.
  // Set SITE_URL in the Cloudflare Pages build settings once the domain is
  // known, and update the fallback here at the same time (spec 0001 Follow-up).
  site: process.env.SITE_URL ?? 'https://ucoy-temple-website.pages.dev',

  // Type-safe environment variables (spec 0001, AC-2, AC-3, AC-4).
  // The temple supplies the real values in the Cloudflare Pages dashboard.
  // See .env.example for the template.
  env: {
    schema: {
      // Temple email for display on the contact page and in the privacy notice.
      CONTACT_EMAIL: envField.string({
        context: 'client',
        access: 'public',
        optional: true
      }),
      // Formspree form action URL — the contact form posts here.
      FORM_ENDPOINT: envField.string({
        context: 'client',
        access: 'public',
        optional: true
      }),
      // Proton Calendar share link (ICS feed) for the upcoming-events list.
      // Read once at build time; see docs/specs/0007-upcoming-events-proton-calendar.md.
      CALENDAR_URL: envField.string({
        context: 'client',
        access: 'public',
        optional: true
      }),
      // Temple local timezone for the event list rendering.
      CALENDAR_TIMEZONE: envField.string({
        context: 'client',
        access: 'public',
        default: 'America/New_York'
      }),
      // PostHog project API key (public, read-only, spec 0010 AC-7, AC-8).
      POSTHOG_API_KEY: envField.string({
        context: 'client',
        access: 'public',
        optional: true
      }),
      // PostHog instance URL (spec 0010).
      POSTHOG_HOST: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://us.i.posthog.com'
      })
    }
  },

  // Fonts come from the installed @fontsource packages and are served from
  // this site, never from a third party at runtime, so they keep working
  // offline once the service worker has cached them (spec 0001, AC-7). The
  // npm provider reads the font files from disk with no remote fetch, so
  // the build itself needs no network access for fonts. A failed font
  // download on the build host used to stop the whole build at the
  // jsdelivr fetch. Roboto carries body text and Oswald carries the display
  // face. Latin subsets only: the Hebrew subset claim could not be
  // confirmed, so Hebrew falls back to the device Hebrew face rather than
  // risking a failed build (spec 0004 Follow-up).
  fonts: [
    {
      name: 'Roboto',
      cssVariable: '--font-sans',
      provider: fontProviders.npm({ remote: false }),
      fallbacks: ['system-ui', 'sans-serif'],
      optimizedFallbacks: true,
      weights: [400, 500, 700],
      subsets: ['latin', 'latin-ext']
    },
    {
      // Display face.
      name: 'Oswald',
      cssVariable: '--font-display',
      provider: fontProviders.npm({ remote: false }),
      fallbacks: ['Arial Narrow', 'sans-serif'],
      optimizedFallbacks: true,
      weights: [400, 500, 600, 700],
      subsets: ['latin', 'latin-ext']
    }
  ],

  // Writes dist/sw-manifest.json after each build so the hand written service
  // worker knows which files this build produced and can pre-cache them.
  //
  // MDX carries service bodies, so a <Video> call can sit inline in the order
  // of service (spec 0003, AC-4). Service files are the only MDX authored by
  // hand; page and announcement content stays plain markdown.
  integrations: [
    mdx(),
    pagefind(),
    precacheManifest(),
    sitemap({
      filter(page) {
        // Exclude the style guide: it carries noindex and is unlinked from the
        // menu, so it should not appear in the sitemap either (feature 15).
        // Exclude the offline page: it is a service worker fallback, not real content.
        return !page.includes('style-guide') && !page.includes('offline')
      }
    })
  ]
})
