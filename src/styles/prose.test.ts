import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const prose = readFileSync(join(root, 'src', 'styles', 'prose.css'), 'utf8')
const styleGuide = readFileSync(join(root, 'src', 'pages', 'style-guide.astro'), 'utf8')
const weeklyPage = readFileSync(join(root, 'src', 'pages', 'torah-portion.astro'), 'utf8')
const commentaryPage = readFileSync(join(root, 'src', 'pages', 'portion', '[slug].astro'), 'utf8')

describe('Hebrew prose color', () => {
  it('uses language tags for direction without automatically coloring every phrase', () => {
    expect(prose).not.toMatch(/\.prose span\[dir='auto'\]\s*\{[^}]*color\s*:/s)
    expect(prose).not.toMatch(/\.prose \[lang='he'\]\[dir='rtl'\]\s*\{[^}]*color\s*:/s)
    expect(prose).not.toMatch(/\.prose \[lang='he-Latn'\]\s*\{[^}]*color\s*:/s)
    expect(prose).not.toMatch(/\.prose \[lang='he'\]\[dir='rtl'\] :where\(\*\)\s*\{[^}]*color\s*:/s)
    expect(prose).not.toMatch(/\.prose \[lang='he-Latn'\] :where\(\*\)\s*\{[^}]*color\s*:/s)
    expect(prose).toMatch(
      /\.prose \.hebrew-accent,\s*\.prose \.hebrew-accent :where\(\*\)\s*\{\s*color:\s*var\(--color-hebrew\)/s
    )
  })

  it('marks the paired portion names for Hebrew color on both portion pages', () => {
    for (const page of [weeklyPage, commentaryPage]) {
      expect(page).toMatch(/class="portion-name-he hebrew-accent" lang="he" dir="rtl"/)
      expect(page).toMatch(/class="portion-name-en hebrew-accent" lang="he-Latn" dir="auto"/)
    }
  })

  it('documents explicit color choice in the style guide sample', () => {
    expect(styleGuide).toContain('class="hebrew-accent"')
    expect(styleGuide).toContain('Language tags set direction, not color.')
  })
})
