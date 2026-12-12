import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const guide = readFileSync(join(root, 'src', 'pages', 'style-guide.astro'), 'utf8')
const navigation = readFileSync(join(root, 'src', 'config', 'nav.ts'), 'utf8')
const astroConfig = readFileSync(join(root, 'astro.config.mjs'), 'utf8')
const precacheIntegration = readFileSync(
  join(root, 'integrations', 'precache-manifest.mjs'),
  'utf8'
)

describe('style guide route', () => {
  it('stays out of navigation, Pagefind, and the sitemap', () => {
    expect(guide).toContain('robots="noindex, nofollow"')
    expect(guide).toContain('searchable={false}')
    expect(navigation).not.toContain('style-guide')
    expect(astroConfig).toContain("!page.includes('style-guide')")
  })

  it('uses the token source and shows both theme role previews', () => {
    expect(guide).toContain("import tokenSource from '@styles/tokens.css?raw'")
    expect(guide).toContain('data-theme-preview="light"')
    expect(guide).toContain('data-theme-preview="dark"')
    expect(guide).toContain("tokenRoleValue(role, 'dark')")
    expect(guide).toContain('tokenValue(`color-${ladder.hue}-${step}`)')
  })

  it('covers the shared components and existing local examples', () => {
    for (const component of [
      'Banner',
      'Callout',
      'Figure',
      'Icon',
      'PdfLink',
      'Panel',
      'SearchBox',
      'Tag',
      'VideoPlayer',
      'Header',
      'Sidebar',
      'SkipLink',
      'Footer'
    ]) {
      expect(guide).toContain(component)
    }

    expect(guide).toContain('/videos/shabbat-shalom.mp4')
    expect(existsSync(join(root, 'public', 'videos', 'shabbat-shalom.mp4'))).toBe(true)
    expect(guide).toContain('/resources/shabbat-service-booklet')
    expect(
      existsSync(join(root, 'src', 'content', 'resources', 'shabbat-service-booklet.md'))
    ).toBe(true)
  })

  it('can enter the static html offline precache', () => {
    expect(precacheIntegration).toContain("'.html'")
  })
})
