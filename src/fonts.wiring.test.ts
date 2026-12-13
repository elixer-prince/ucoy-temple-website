/**
 * Tests for the font setup (regression for the failed deploy build).
 *
 * The remote Fontsource provider made the build download every font file
 * from a CDN at build time. When that host could not be reached, the build
 * stopped with a CannotFetchFontFile error. The local provider reads the
 * same files from the installed packages instead, so the build needs no
 * network access for fonts. Putting the remote provider back, or dropping
 * the packages, fails these tests.
 */
import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const astroConfig = readFileSync(join(root, 'astro.config.mjs'), 'utf8')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
  dependencies?: Record<string, string>
}
const layout = readFileSync(join(root, 'src/layouts/Layout.astro'), 'utf8')
const offline = readFileSync(join(root, 'src/pages/offline.astro'), 'utf8')
const tokensCss = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8')

const families = [
  { slug: 'roboto', weights: [400, 500, 700] },
  { slug: 'oswald', weights: [400, 500, 600, 700] }
]
const subsets = ['latin', 'latin-ext']

describe('fonts come from installed packages', () => {
  it('uses the local font provider, not the remote Fontsource provider', () => {
    expect(astroConfig).toContain('fontProviders.local()')
    expect(astroConfig).not.toContain('fontProviders.fontsource()')
  })

  it('installs both font packages', () => {
    expect(pkg.dependencies?.['@fontsource/roboto']).toBeTypeOf('string')
    expect(pkg.dependencies?.['@fontsource/oswald']).toBeTypeOf('string')
  })

  it('ships every configured font file from the installed packages', () => {
    for (const { slug, weights } of families) {
      for (const subset of subsets) {
        for (const weight of weights) {
          const file = join(
            root,
            'node_modules',
            '@fontsource',
            slug,
            'files',
            `${slug}-${subset}-${weight}-normal.woff2`
          )
          expect(existsSync(file), file).toBe(true)
          expect(statSync(file).size).toBeGreaterThan(0)
        }
      }
    }
  })
})

describe('Font component tags load the faces on every page', () => {
  // Spec 0016 AC-1 and AC-3: each page renders exactly these two Font tags,
  // with preloads limited to Roboto latin 400 and Oswald latin 700.
  const robotoTag =
    "<Font cssVariable=\"--font-sans\" preload={[{ weight: 400, style: 'normal', subset: 'latin' }]} />"
  const oswaldTag =
    "<Font cssVariable=\"--font-display\" preload={[{ weight: 700, style: 'normal', subset: 'latin' }]} />"

  it('renders the agreed Font tags in the layout', () => {
    expect(layout).toContain(robotoTag)
    expect(layout).toContain(oswaldTag)
  })

  it('renders the agreed Font tags in the offline page', () => {
    expect(offline).toContain(robotoTag)
    expect(offline).toContain(oswaldTag)
  })

  it('imports the Font component from astro:assets', () => {
    expect(layout).toContain("import { Font } from 'astro:assets'")
    expect(offline).toContain("import { Font } from 'astro:assets'")
  })
})

describe('Astro owns the font variables', () => {
  it('registers --font-sans and --font-display in the config', () => {
    expect(astroConfig).toContain("cssVariable: '--font-sans'")
    expect(astroConfig).toContain("cssVariable: '--font-display'")
  })

  it('no longer registers --font-serif anywhere', () => {
    expect(astroConfig).not.toContain('--font-serif')
  })

  it('sets optimizedFallbacks on both family entries', () => {
    expect(astroConfig.match(/optimizedFallbacks: true/g)?.length).toBe(2)
  })

  it('carries a subset name on each local variant', () => {
    expect(astroConfig).toContain('meta: { subset }')
  })

  it('tokens.css defines neither font stack any more', () => {
    expect(tokensCss).not.toContain('--font-sans:')
    expect(tokensCss).not.toContain('--font-display:')
  })
})
