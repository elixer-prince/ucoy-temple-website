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
