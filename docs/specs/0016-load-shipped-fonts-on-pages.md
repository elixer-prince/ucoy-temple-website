# 0016. Load the shipped Roboto and Oswald fonts on every page

**Date**: 2026-12-12
**Status**: In Progress

## Summary

Your site ships Roboto and Oswald files and precaches them, yet no page loads them, so visitors read in device fonts instead. This decision makes every page, including the offline page, render the faces already picked in spec 0004. Astro will own the font variables, the offline promise stays intact, and Hebrew keeps its current device fallback.

## Context

Spec 0004 picked Roboto for body text and Oswald for display text, and recorded that the `--font-sans` and `--font-serif` variables are set by the Astro font integration in `astro.config.mjs`. The config now reads the font files from the installed `@fontsource` packages, the build copies 14 files into `dist/_astro/fonts`, and the precache manifest lists them. Despite that, the built pages contain no `@font-face` rules (the CSS rules that tell a browser which file belongs to a family), because no page renders the Astro Font component that writes those rules.

Styles ask for the intended faces by name through `--font-sans` and `--font-display` in `src/styles/tokens.css`, so the design intent is present while the rendering is not. The Oswald variable in the config is still called `--font-serif`, and no style uses that name, so Oswald has no working variable path at all. A silent gap of this kind can return at any time, because the build passes and the precache list looks correct while visitors never see the fonts.

The offline page does not use the shared layout, so it needs its own path to the same faces. Hebrew text has no shipped face in either family and uses the device Hebrew face today. Page loads are also shaped by the client side router (the code that swaps pages without a full reload), the two colour modes, and narrow phone screens, and the whole site must keep working offline with no font request to another host at runtime.

> Premise note: The UI rework in spec 0015 was applied and reviewed while device fonts were rendering, so loading the real faces changes text metrics such as line breaks and heading widths. The right framing is to load the faces as a small separate change and then check the rework surfaces again with the real faces, rather than assuming the reviewed look carries over unchanged.

## Requirements

**User stories**:

- As a member reading on a phone, I want pages set in Roboto and Oswald, so that the temple pages look as designed and stay easy to read.
- As a member with no connection, I want the offline page set in the same faces, so that the fallback page matches the rest of the site.
- As the person maintaining the site, I want the build to fail loudly if a font file goes missing, so that this silent gap cannot return.

**Acceptance criteria** (the contract, each criterion is IDed and independently checkable):

- **AC-1**: Every page built through `src/layouts/Layout.astro` and the standalone offline page contain `@font-face` rules for the Roboto and Oswald families, with font file addresses served from this site under `/_astro/fonts/`, and no font request to a third party host at runtime.
- **AC-2**: Astro owns the font variables. The config registers Roboto as `--font-sans` and Oswald as `--font-display`, the fallback lists in the config stay exactly as they are today, `src/styles/tokens.css` no longer defines either stack, `--font-serif` appears nowhere, and built pages define both variables through the Font component output that styles consume.
- **AC-3**: Each Layout page and the offline page carries exactly two font preload links (preload means an early download request in the page head): the Roboto latin weight 400 file and the Oswald latin weight 700 file, both from this site, with no preload links for other weights or subsets.
- **AC-4**: The shipped set is unchanged. Roboto weights 400, 500, and 700 and Oswald weights 400, 500, 600, and 700 ship in the `latin` and `latin-ext` subsets as today, the build still copies 14 font files, and the precache manifest still lists them. No weight is added or trimmed.
- **AC-5**: A missing font file fails the build loudly. Astro reads every variant file during the build, first for fallback metrics and then for copying files into `dist`, so removing `node_modules/@fontsource/roboto/files/roboto-latin-400-normal.woff2` in a scratch copy makes `npm run build` stop with an error naming the missing file, instead of passing with device fonts. The wiring test in `src/fonts.wiring.test.ts` stays as a second guard in the test suite.
- **AC-6**: Hebrew glyph source is unchanged. Hebrew text and transliterations keep using the device Hebrew face, no Hebrew font file is added, and the direction rules in `src/styles/prose.css` stay untouched.
- **AC-7**: Routes, page order, content order, navigation, and theme behaviour stay unchanged. After a client side navigation, and in both colour modes, the intended faces still apply with no missing variable or face.
- **AC-8**: `npm run check` and `npm run build` pass, the new font wiring tests pass, the style literal scan stays clean, and there are no failures beyond those already present at base commit `42bb986`.
- **AC-9**: At a phone width of 320 pixels, the home page and the Shabbat morning service page show no horizontal overflow and no broken layout caused by the real font metrics, in either colour mode.

## Options considered

### Option 1: Astro Font component in the layout and the offline page

Render the Font component from `astro:assets` in `Layout.astro` and again in the head of `offline.astro`, with Oswald renamed to `--font-display`, subset names carried on the local variants, and the duplicate stacks removed from `tokens.css`.

**Pros**:

- Uses the config you already maintain as the single source for families, files, and fallbacks.
- Astro writes the face rules, the matched fallback faces (stand in faces shaped to match the real font), and the preload links from that one source.
- Matches what spec 0004 already records about who sets these variables.

**Cons**:

- Variable ownership moves out of `tokens.css`, so readers of that file lose the stack text and must look at the config instead.
- Only pages that render the component get faces, so a future standalone page could miss them until a test or review catches it.

### Option 2: Import Fontsource CSS in the layout and the offline page

Import the CSS file for each weight from the installed packages, and let Vite bundle the font files locally.

**Pros**:

- Faces arrive through ordinary CSS files, so they load wherever the imports run.
- No variable ownership change is needed, because styles keep asking for family names that the imported CSS defines.

**Cons**:

- The weight list then lives in two places, the imports and `astro.config.mjs`, and the two can drift apart.
- Astro fallback matching and preload filtering stay unused, so first paint relies on browser requests alone.

### Option 3: Hand written face rules in tokens.css

Write `@font-face` rules by hand in `tokens.css`, one per weight and subset, pointing at the package files.

**Pros**:

- `tokens.css` stays the one file a reader opens for type values.
- No component placement is needed on any page.

**Cons**:

- Fourteen rules to maintain by hand, with file addresses that must survive Vite bundling and hashing.
- Astro fallback matching and preload filtering stay unused, and the config font list becomes a second truth.

### Option 4: Font component with private variable names

Render the Font component for its face rules, but keep the stacks in `tokens.css` and give the component variable names that no style consumes.

**Pros**:

- `tokens.css` and everything that reads it stay exactly as they are.
- The faces load by family name either way.

**Cons**:

- Two definitions of the same stacks can drift, which is how the unused Oswald variable happened.
- The dead `--font-serif` name lingers in the config and confuses the next reader.

## Decision

**Chosen option**: Option 1: Astro Font component in the layout and the offline page

Every Layout page and the offline page renders the Astro Font component for Roboto as `--font-sans` and Oswald as `--font-display`, with preloads limited to Roboto latin 400 and Oswald latin 700.

**Implementation skills**: `astro-framework` (`delineas/astro-framework-agents`, `.agents/skills/astro-framework/`)

Two settled calls sit under this choice. Optimized fallbacks stay on, set explicitly as `optimizedFallbacks: true` on both family entries, because their metrics now come from local files at no network cost and matched fallbacks reduce text movement when faces swap in; turning them off was the runner up. The offline page gets its own two Font tags rather than a shared head component, because there are only two placements today; a shared component was the runner up.

## Rationale

The config is already the single source for the families, the fallback lists, and the 14 files after the local provider fix, so the component that turns that config into face rules removes the duplication that caused the silent gap. Spec 0004 already assigned these variables to the Astro integration, so moving ownership there completes the recorded design instead of inventing a new one. Keeping the shipped weights avoids reopening typography choices that spec 0015 owns, and limiting early downloads to one body file and one heading file protects slow phone connections while steadying first paint. The offline page cannot inherit from the layout, so giving it the same tags keeps the offline promise visually intact.

## Feature design

**Data model sketch**:

Not applicable. This is a static presentation change. No content, storage, or settings change, and there is no migration.

**State transitions**:

None. Faces are fixed per page, and theme and router state stay as they are.

**API surface**:

None. Routes and page behaviour stay unchanged.

**Value sourcing**:

| Value produced or displayed              | Source                                                                                                                                                                                                                                                         |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Roboto face files                        | Installed `@fontsource/roboto` package files named by the variants in `astro.config.mjs`, pinned in `package-lock.json`                                                                                                                                        |
| Oswald face files                        | Installed `@fontsource/oswald` package files named by the variants in `astro.config.mjs`, pinned in `package-lock.json`                                                                                                                                        |
| `--font-sans` value                      | Font component output for the Roboto `cssVariable` in `astro.config.mjs`, using its fallback list                                                                                                                                                              |
| `--font-display` value                   | Font component output for the Oswald `cssVariable` in `astro.config.mjs`, renamed from `--font-serif`, using its fallback list                                                                                                                                 |
| Preload file selection                   | Font preload filters in `Layout.astro` and `offline.astro` (Roboto weight 400, Oswald weight 700, style normal, subset latin), honoured because each local variant carries `meta: { subset: 'latin' }` or `meta: { subset: 'latin-ext' }` with its subset name |
| Heading weight behind the Oswald preload | `src/styles/base.css`, where headings use `--font-display` at weight 700                                                                                                                                                                                       |
| Hebrew glyphs                            | The device Hebrew fallback already used today                                                                                                                                                                                                                  |
| Pages that receive faces                 | `src/layouts/Layout.astro` for every Layout page, and the head of `src/pages/offline.astro` for the standalone page                                                                                                                                            |

**Key invariants**:

- No font request goes to a third party host at runtime. Every face file address is served from this site.
- Styles keep consuming the `--font-sans` and `--font-display` variables. No component hardcodes a family name to bypass them.
- The shipped weights and subsets do not change in this work, including the nearest weight behaviour where a style asks for Roboto 600.
- A missing package font file fails the build, because the build reads every variant file. Silent degradation to device fonts is not acceptable for this layer, and the wiring test remains a second guard.
- Hebrew text, transliteration, and direction handling stay untouched.
- The style guide keeps its `noindex` metadata and stays out of navigation, search, and the sitemap, since it inherits faces through the layout like every other page.

**Security model**:

No change. All pages stay public, with no accounts, personal data, storage, or permissions involved. Font files are public static assets served from this site.

**Configuration required**:

None. No new environment variables, secrets, or services are needed. The only config edits are the Oswald variable rename, subset names on the local variants, and the explicit `optimizedFallbacks: true` setting in `astro.config.mjs`.

**Critical test scenarios**:

- Happy path: build the site, then confirm a Layout page and `dist/offline.html` contain both families, both variables, and exactly two preload links from this site, verifying **AC-1**, **AC-2**, and **AC-3**.
- Offline path: confirm the precache manifest still lists all 14 font files and the copied offline page, verifying **AC-4**.
- Failure case: remove `node_modules/@fontsource/roboto/files/roboto-latin-400-normal.woff2` from a scratch copy of the installed package and confirm the build fails with an error naming the missing file, verifying **AC-5**.
- Navigation and theme path: move between pages with the client side router in both colour modes and confirm the faces still apply, verifying **AC-7**.
- Hebrew path: open a portion page with Hebrew passages and confirm the current device fallback rendering with no new font files, verifying **AC-6**.
- Narrow screen path: check the home page and the Shabbat morning service page at 320 pixels in both colour modes for overflow or broken layout, verifying **AC-9**.

## Build plan

Ordered as a tracer bullet (one thin thread through the whole build first, then widening): prove faces on Layout pages from the built output, then clean up variable ownership, then cover the offline page, then guard and verify.

1. Rename the Oswald `cssVariable` from `--font-serif` to `--font-display` in `astro.config.mjs`, set `optimizedFallbacks: true` on both family entries, and carry a subset name on each local variant through `meta: { subset: 'latin' }` or `meta: { subset: 'latin-ext' }` so preload subset filters can select files. Build and confirm all 14 files still resolve, satisfies **AC-2**, **AC-4**.
2. Import `Font` from `astro:assets` in `src/layouts/Layout.astro` and render both Font tags in the head: Roboto with a preload filter for weight 400, style normal, subset latin, and Oswald with a preload filter for weight 700, style normal, subset latin. Use the tags `<Font cssVariable="--font-sans" preload={[{ weight: 400, style: 'normal', subset: 'latin' }]} />` and `<Font cssVariable="--font-display" preload={[{ weight: 700, style: 'normal', subset: 'latin' }]} />`. Build and inspect one built Layout page for face rules, both variables, and exactly two preload links. If the built preload count differs, stop and bring the count back for a decision instead of accepting extra preloads, satisfies **AC-1**, **AC-2**, **AC-3**.
3. Remove the `--font-sans` and `--font-display` stack lines from `src/styles/tokens.css`, now that the Font tags define both variables. Build and run the token and literal tests, updating any token test expectation that asserted the removed stacks if one is found (none was found when this spec was scouted), satisfies **AC-2**, **AC-8**.
4. Render the same two Font tags with the same preload filters in the head of `src/pages/offline.astro`. Build and inspect `dist/offline.html` and the precache manifest. Compare the built font file names and the manifest list with the set from today: the precache version derives from file names, so a rename bumps the worker cache on its own and identical names need no invalidation step, and any renamed file is flagged rather than accepted silently, satisfies **AC-1**, **AC-3**, **AC-4**.
5. Extend `src/fonts.wiring.test.ts` with source assertions: both pages render Font tags with the agreed filters, the config registers `--font-sans` and `--font-display` and no `--font-serif`, and `tokens.css` defines neither stack any more, satisfies **AC-1**, **AC-2**, **AC-3**, **AC-8**.
6. Verify the failure and invariance paths: a scratch build with `node_modules/@fontsource/roboto/files/roboto-latin-400-normal.woff2` missing fails naming that file, Hebrew pages keep the device face with no new files, and faces and preload counts persist after at least two client side navigations in both colour modes with no duplicated head entries, satisfies **AC-5**, **AC-6**, **AC-7**.
7. Check the built site served from `dist/` on the home page and the Shabbat morning service page at widths 320 and 1280 pixels in both colour modes, and confirm the style guide typography samples render in the intended faces. Fix any overflow or metric breakage found here before finishing, satisfies **AC-7**, **AC-9**.

## Migration plan

**Strategy**: no migration needed

**Phases**: one build change in a single commit, with no data movement and no coordination window.

**Rollback**: revert that commit.

**Risks**: text metrics change on every page, which task 7 in the build plan checks before the work is called done.

## Consequences

**Positive**:

- Visitors see the Roboto and Oswald faces that spec 0004 picked, on every page and on the offline page.
- One source in the config now produces the files, the face rules, the variables, the fallbacks, and the preloads.
- Guard tests make a silent return to device fonts a failing test instead of a quiet visual drift.

**Negative / tradeoffs**:

- Text metrics change site wide, so line breaks, heading fits, and sidebar rows can shift and must be checked again.
- First visits now download the faces they use, although the service worker precache already stores all 14 files for later visits.
- Readers of `tokens.css` no longer find the font stacks there and must follow the variables to `astro.config.mjs`.

**Neutral**:

- The unused `--font-serif` name disappears with no style impact, because nothing consumed it.
- Hebrew rendering, weights shipped, and the precache contents stay as they are.
- Offline faces apply once the precache has installed, which is how the service worker serves the offline page at all. A first visit with no connection and no installed precache cannot load any page face, and that limit already applies to the page itself.
- Spec 0015 keeps owning typography refinement, including the Roboto 600 question.

## Follow-up

- [ ] In the spec 0015 typography pass, settle the Roboto 600 requests in styles (nearest shipped weight today) by either shipping that weight or changing those styles.
- [ ] Keep the Hebrew face decision inside feature 25 and feature 23, as recorded there.
