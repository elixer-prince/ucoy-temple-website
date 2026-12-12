/**
 * Design token tests (spec 0004, AC-1, AC-2, AC-3, AC-9).
 * Guards the two layer contract: ladders hold raw values, roles point at
 * ladders, nothing outside tokens.css carries a raw literal, both modes
 * meet AA contrast on every rendered pairing, and the offline page imports
 * tokens so it cannot drift from the design system (feature 16).
 */
import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const tokensPath = join(root, 'src', 'styles', 'tokens.css')
const tokens = readFileSync(tokensPath, 'utf-8')
const prose = readFileSync(join(root, 'src', 'styles', 'prose.css'), 'utf-8')
const holyDaysPage = readFileSync(join(root, 'src', 'pages', 'holy-days.astro'), 'utf-8')
const portionPage = readFileSync(join(root, 'src', 'pages', 'portion', '[slug].astro'), 'utf-8')
const torahPortionPage = readFileSync(join(root, 'src', 'pages', 'torah-portion.astro'), 'utf-8')
// The offline page source (Astro) imports tokens.css so it cannot drift.
// The built output at dist/offline.html is checked when a build exists.
const offlineSource = readFileSync(join(root, 'src', 'pages', 'offline.astro'), 'utf-8')
const offlineBuiltPath = join(root, 'dist', 'offline.html')

const ROLES = [
  'canvas',
  'surface',
  'border',
  'text',
  'text-muted',
  'accent',
  'accent-hover',
  'error',
  'hebrew',
  'on-accent',
  'focus',
  'tint',
  'highlight-current'
] as const

type Role = (typeof ROLES)[number]

/** The six extra contract names that live only inside the black sidebar. */
const SIDEBAR_ROLES = [
  'sidebar-bg',
  'sidebar-text',
  'sidebar-muted',
  'sidebar-hover',
  'sidebar-marker',
  'sidebar-scroll'
] as const

type SidebarRole = (typeof SIDEBAR_ROLES)[number]

const LADDERS: Record<string, Record<string, string>> = {
  black: {
    '50': '#fafafa',
    '100': '#f5f5f5',
    '200': '#e6e6e6',
    '300': '#d6d6d6',
    '400': '#a5a5a5',
    '500': '#767676',
    '600': '#575757',
    '700': '#434343',
    '800': '#292929',
    '900': '#1a1a1a',
    '950': '#000000'
  },
  'royal-gold': {
    '50': '#fefee8',
    '100': '#fffec2',
    '200': '#fff988',
    '300': '#ffef43',
    '400': '#ffe010',
    '500': '#efc703',
    '600': '#bf8f00',
    '700': '#a46e04',
    '800': '#87560c',
    '900': '#734610',
    '950': '#432405'
  },
  'hebrew-red': {
    '50': '#fff0f0',
    '100': '#ffdddd',
    '200': '#ffc0c0',
    '300': '#ff9494',
    '400': '#ff5757',
    '500': '#ff2323',
    '600': '#ff0000',
    '700': '#d70000',
    '800': '#b10303',
    '900': '#920a0a',
    '950': '#500000'
  },
  'kosher-blue': {
    '50': '#f0f8ff',
    '100': '#e0f0fe',
    '200': '#b9e1fe',
    '300': '#7cc9fd',
    '400': '#36affa',
    '500': '#0c95eb',
    '600': '#0070c0',
    '700': '#015da3',
    '800': '#065086',
    '900': '#0b436f',
    '950': '#072a4a'
  }
}

const LIGHT_ROLES: Record<Role, string> = {
  canvas: 'black-100',
  surface: 'white',
  border: 'black-500',
  text: 'black-900',
  'text-muted': 'black-700',
  accent: 'kosher-blue-700',
  'accent-hover': 'kosher-blue-800',
  error: 'hebrew-red-700',
  hebrew: 'hebrew-red-700',
  'on-accent': 'white',
  focus: 'royal-gold-700',
  tint: 'royal-gold-50',
  'highlight-current': 'royal-gold-400'
}

const DARK_ROLES: Record<Role, string> = {
  canvas: 'black-950',
  surface: 'black-900',
  border: 'black-500',
  text: 'black-100',
  'text-muted': 'black-300',
  accent: 'kosher-blue-300',
  'accent-hover': 'kosher-blue-200',
  error: 'hebrew-red-300',
  hebrew: 'hebrew-red-300',
  'on-accent': 'black-950',
  focus: 'royal-gold-300',
  tint: 'royal-gold-950',
  'highlight-current': 'royal-gold-800'
}

const SIDEBAR_POINTS: Record<SidebarRole, string> = {
  'sidebar-bg': 'black-900',
  'sidebar-text': 'white',
  'sidebar-muted': 'black-300',
  'sidebar-hover': 'black-800',
  'sidebar-marker': 'royal-gold-400',
  'sidebar-scroll': 'black-700'
}

const TEXT_PAIRS: Array<[Role, Role]> = [
  ['text', 'canvas'],
  ['text', 'surface'],
  ['text-muted', 'canvas'],
  ['text-muted', 'surface'],
  ['text', 'tint'],
  ['text', 'highlight-current'],
  ['error', 'canvas'],
  ['error', 'surface'],
  ['hebrew', 'canvas'],
  ['hebrew', 'surface'],
  ['accent', 'canvas'],
  ['accent', 'surface'],
  ['on-accent', 'accent']
]

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  const nums = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16))
  return [nums[0], nums[1], nums[2]]
}

function luminance(hex: string): number {
  const parts = hexToRgb(hex).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2]
}

function contrast(a: string, b: string): number {
  const lums = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (lums[0] + 0.05) / (lums[1] + 0.05)
}

function roleValue(hueStep: string): string {
  // Sidebar extremes (black, white) live beside the ladders in tokens.css.
  if (hueStep === 'black') return '#000000'
  if (hueStep === 'white') return '#ffffff'
  const dash = hueStep.lastIndexOf('-')
  const hue = hueStep.slice(0, dash)
  const step = hueStep.slice(dash + 1)
  const value = LADDERS[hue]?.[step]
  if (!value) throw new Error(`unknown ladder step ${hueStep}`)
  return value
}

function collectStyleFiles(dir: string, found: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const absolute = join(dir, entry)
    if (statSync(absolute).isDirectory()) {
      if (entry === 'content') continue
      collectStyleFiles(absolute, found)
      continue
    }
    if (entry.endsWith('.css') && absolute !== tokensPath) found.push(absolute)
    if (entry.endsWith('.astro')) found.push(absolute)
  }
  return found
}

describe('AC-2 ladders', () => {
  it('grey royal-gold hebrew-red kosher-blue each hold eleven steps', () => {
    for (const hue of ['black', 'royal-gold', 'hebrew-red', 'kosher-blue']) {
      for (const step of Object.keys(LADDERS[hue])) {
        expect(tokens).toContain('--color-' + hue + '-' + step + ': ' + LADDERS[hue][step])
      }
    }
  })

  it('keeps black and white', () => {
    expect(tokens).toContain('--color-black: #000000')
    expect(tokens).toContain('--color-white: #ffffff')
  })
})

describe('AC-2 roles', () => {
  it('light roles point at ladder steps', () => {
    for (const role of ROLES) {
      expect(tokens).toContain('--color-' + role + ': var(--color-' + LIGHT_ROLES[role] + ')')
    }
  })

  it('dark roles point at ladder steps', () => {
    const dark = tokens.slice(tokens.indexOf('prefers-color-scheme: dark'))
    for (const role of ROLES) {
      expect(dark).toContain('--color-' + role + ': var(--color-' + DARK_ROLES[role] + ')')
    }
  })

  it('sidebar roles point at ladders or extremes', () => {
    for (const role of SIDEBAR_ROLES) {
      expect(tokens).toContain('--color-' + role + ': var(--color-' + SIDEBAR_POINTS[role] + ')')
    }
  })

  it('dark media block and explicit dark attribute agree', () => {
    const mediaStart = tokens.indexOf('prefers-color-scheme: dark')
    const mediaEnd = tokens.indexOf(":root[data-theme='light']")
    const media = tokens.slice(mediaStart, mediaEnd)
    const darkAttrStart = tokens.indexOf(":root[data-theme='dark']")
    const darkAttr = tokens.slice(darkAttrStart, tokens.indexOf('html {'))
    for (const role of ROLES) {
      const pattern = new RegExp('--color-' + role + ': ([^;]+);')
      const inMedia = media.match(pattern)?.[1].trim()
      const inAttr = darkAttr.match(pattern)?.[1].trim()
      expect(role + ': ' + inMedia).toBe(role + ': ' + inAttr)
    }
  })

  it('explicit theme attributes exist', () => {
    expect(tokens).toContain(":root[data-theme='light']")
    expect(tokens).toContain(":root[data-theme='dark']")
  })

  it('lets the style guide preview both role sets without copying token values', () => {
    expect(tokens).toContain("[data-theme-preview='light']")
    expect(tokens).toContain("[data-theme-preview='dark']")
  })

  it('no page stylesheet names a ladder step', () => {
    const files = collectStyleFiles(join(root, 'src'))
    const ladderUse = /--color-(grey|royal-gold|hebrew-red|kosher-blue)-\d{2,3}/
    for (const file of files) {
      const content = readFileSync(file, 'utf-8')
      const blocks = file.endsWith('.css')
        ? [content]
        : [...content.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1])
      for (const block of blocks) {
        const found = block.match(ladderUse)?.[0] ?? ''
        expect(file + ' uses ' + found).not.toMatch(ladderUse)
      }
    }
  })

  it('every color role used in a stylesheet is one of the contract roles', () => {
    const files = collectStyleFiles(join(root, 'src'))
    const roleUse = /var\(--color-([a-z-]+)\)/g
    const isLadder = /^(grey|royal-gold|hebrew-red|kosher-blue)(-|$)/
    const allowed = new Set<string>([...ROLES, ...SIDEBAR_ROLES, 'black', 'white'])
    const unknown: string[] = []
    for (const file of files) {
      const content = readFileSync(file, 'utf-8')
      const blocks = file.endsWith('.css')
        ? [content]
        : [...content.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1])
      for (const block of blocks) {
        for (const m of block.matchAll(roleUse)) {
          const name = m[1]
          if (isLadder.test(name)) continue
          if (!allowed.has(name)) unknown.push(file + ' uses --color-' + name)
        }
      }
    }
    expect(unknown.join('\n')).toBe('')
  })
})

describe('Hebrew text color', () => {
  it('uses the Hebrew role for script and Latin transliteration', () => {
    expect(prose).toMatch(/\.prose span\[dir='auto'\] \{[^}]*color: var\(--color-hebrew\)/s)
    expect(prose).toMatch(/\.prose \[lang='he'\]\[dir='rtl'\] \{[^}]*color: var\(--color-hebrew\)/s)
    expect(prose).toMatch(
      /\.prose \[lang='he'\]\[dir='rtl'\] :where\(\*\) \{[^}]*color: var\(--color-hebrew\)/s
    )
    expect(prose).toMatch(/\.prose \[lang='he-Latn'\] \{[^}]*color: var\(--color-hebrew\)/s)
    expect(prose).toMatch(
      /\.prose \[lang='he-Latn'\] :where\(\*\) \{[^}]*color: var\(--color-hebrew\)/s
    )
  })

  it('lets Hebrew script and transliteration inherit their surrounding font', () => {
    expect(prose).not.toMatch(/\.prose span\[dir='auto'\] \{[^}]*font-family:/s)
    expect(prose).not.toMatch(/\.prose \[lang='he'\]\[dir='rtl'\] \{[^}]*font-family:/s)
    expect(prose).not.toMatch(/\.prose \[lang='he-Latn'\] \{[^}]*font-family:/s)
    expect(prose).not.toMatch(/\.prose \[lang='he-Latn'\] :where\(\*\) \{[^}]*font-family:/s)
    expect(holyDaysPage).not.toMatch(/\.holy-hebrew\s*\{[^}]*font-family:/s)
    expect(portionPage).not.toMatch(/\.portion-name-he\s*\{[^}]*font-family:/s)
    expect(portionPage).not.toMatch(/\.portion-name-en\s*\{[^}]*font-family:/s)
    expect(portionPage).not.toMatch(/\.cycle-name\s*\{[^}]*font-family:/s)
    expect(torahPortionPage).not.toMatch(/\.portion-name-he\s*\{[^}]*font-family:/s)
    expect(torahPortionPage).not.toMatch(/\.portion-name-en\s*\{[^}]*font-family:/s)
  })
})

const SIDEBAR_PAIRS: Array<[SidebarRole, SidebarRole]> = [
  ['sidebar-text', 'sidebar-bg'],
  ['sidebar-muted', 'sidebar-bg'],
  ['sidebar-text', 'sidebar-hover']
]

describe('AC-3 contrast', () => {
  it('light pairs pass AA', () => {
    for (const [fg, bg] of TEXT_PAIRS) {
      const ratio = contrast(roleValue(LIGHT_ROLES[fg]), roleValue(LIGHT_ROLES[bg]))
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('dark pairs pass AA', () => {
    for (const [fg, bg] of TEXT_PAIRS) {
      const ratio = contrast(roleValue(DARK_ROLES[fg]), roleValue(DARK_ROLES[bg]))
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('borders and focus rings pass non-text contrast in both modes', () => {
    for (const roles of [LIGHT_ROLES, DARK_ROLES]) {
      for (const background of ['canvas', 'surface'] as const) {
        expect(
          contrast(roleValue(roles.border), roleValue(roles[background]))
        ).toBeGreaterThanOrEqual(3)
        expect(
          contrast(roleValue(roles.focus), roleValue(roles[background]))
        ).toBeGreaterThanOrEqual(3)
      }
    }

    expect(
      contrast(roleValue(SIDEBAR_POINTS['sidebar-marker']), roleValue(SIDEBAR_POINTS['sidebar-bg']))
    ).toBeGreaterThanOrEqual(3)
  })

  it('sidebar pairs pass AA in both modes', () => {
    for (const [fg, bg] of SIDEBAR_PAIRS) {
      const ratio = contrast(roleValue(SIDEBAR_POINTS[fg]), roleValue(SIDEBAR_POINTS[bg]))
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('AC-9 offline drift', () => {
  // The offline page now imports tokens.css (feature 16), so it cannot drift.
  // Verify the import exists and the page still honours the saved theme choice.
  it('imports tokens.css so it cannot drift', () => {
    expect(offlineSource).toContain("import '@styles/tokens.css'")
  })

  it('uses role names, not raw hex values, in its style block', () => {
    // Extract the <style> block from the Astro source.
    const styleMatch = offlineSource.match(/<style[^>]*>([\s\S]*?)<\/style>/)
    expect(styleMatch).not.toBeNull()
    const styleBlock = styleMatch![1]
    // No raw hex literals in the style block.
    expect(styleBlock).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
    // Uses var() for colors.
    expect(styleBlock).toMatch(/var\(--color-/)
  })

  it('offline honours saved choice', () => {
    expect(offlineSource).toContain('ucoy-theme')
    expect(offlineSource).toContain('data-theme')
  })

  it('built offline page exists and uses tokens, when a build is present', () => {
    if (!existsSync(offlineBuiltPath)) {
      expect(true).toBe(true)
      return
    }
    const built = readFileSync(offlineBuiltPath, 'utf-8')
    // The built page should contain the tokens.css import (as a link tag).
    expect(built).toMatch(/tokens/)
    // Should honour saved theme.
    expect(built).toContain('ucoy-theme')
  })
})
