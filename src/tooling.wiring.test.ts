/**
 * Tests for the commit tooling wiring (spec 0002, AC-3).
 *
 * The pre commit hook runs lint-staged on every commit. Code files in the
 * TypeScript and JavaScript family get an ESLint pass as well as Prettier,
 * so a lint fault in a staged file blocks the commit instead of slipping
 * through. Astro files keep both passes, and every other file gets Prettier.
 * Dropping the ESLint step for code files fails these tests.
 */
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const lintStaged = JSON.parse(
  readFileSync(join(process.cwd(), '.lintstagedrc.json'), 'utf8')
) as Record<string, string[]>

describe('pre commit hook covers lint faults', () => {
  it('runs ESLint on TypeScript and JavaScript code files', () => {
    expect(lintStaged['*.{ts,tsx,mjs,cjs,js}']).toBeDefined()
    expect(lintStaged['*.{ts,tsx,mjs,cjs,js}']).toContain('eslint --fix')
  })

  it('runs Prettier across the full file family', () => {
    expect(lintStaged['*.{ts,tsx,mjs,cjs,js,json,md,mdx}']).toContain('prettier --write')
  })

  it('keeps both passes for Astro files', () => {
    expect(lintStaged['*.astro']).toEqual(['prettier --write', 'eslint --fix'])
  })
})
