import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const prose = readFileSync(join(root, 'src', 'styles', 'prose.css'), 'utf8')
const styleGuide = readFileSync(join(root, 'src', 'pages', 'style-guide.astro'), 'utf8')
const weeklyPage = readFileSync(join(root, 'src', 'pages', 'torah-portion.astro'), 'utf8')
const commentaryPage = readFileSync(join(root, 'src', 'pages', 'portion', '[slug].astro'), 'utf8')
const shabbatAfternoon = readFileSync(
  join(root, 'src', 'content', 'services', 'shabbat-afternoon.mdx'),
  'utf8'
)

describe('Hebrew prose color', () => {
  it('uses language tags as the color hook for Hebrew script and transliteration', () => {
    expect(prose).toMatch(/\[lang='he'\]/)
    expect(prose).toMatch(/\[lang='he-Latn'\]/)
    expect(prose).toContain('var(--color-hebrew)')
    expect(prose).not.toContain('.hebrew-accent')
  })

  it('keeps language tagged text white inside accent buttons', () => {
    expect(prose).toMatch(
      /\.prose \.button \[lang='he'\],[\s\S]*?\.prose \.button \[lang='he-Latn'\]\s*\{\s*color:\s*var\(--color-on-accent\)/
    )
    expect(weeklyPage).toMatch(
      /<a class="button"[^>]*>[\s\S]*?<span lang="he-Latn" dir="auto">\s*\{portion\.nameEn\}/
    )
  })

  it('uses language tags for the paired portion names on both portion pages', () => {
    for (const page of [weeklyPage, commentaryPage]) {
      expect(page).toMatch(/class="portion-name-he" lang="he" dir="rtl"/)
      expect(page).toMatch(/class="portion-name-en" lang="he-Latn" dir="auto"/)
    }
  })

  it('documents the shared language based color behavior in the style guide', () => {
    expect(styleGuide).toContain('Language tags set direction and the Hebrew color.')
    expect(styleGuide).toContain('<span lang="he-Latn" dir="auto">')
  })

  it('keeps the Haftarah after blessing language tagged without a local color class', () => {
    expect(shabbatAfternoon).toMatch(
      /## Haftarah Berakah \(After\)[\s\S]*?\*\*Leader:\*\* <span lang="he-Latn" dir="auto">/
    )
    expect(shabbatAfternoon).not.toContain('hebrew-accent')
  })
})
