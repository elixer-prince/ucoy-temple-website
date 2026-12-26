# Scope: United Congregation of Yisra'Yah website

The public website for the United Congregation of Yisra'Yah, a temple replacing its Google Site with a custom build. It carries complete service and Holy Day materials that members can rely on from a phone, even with no internet, and leaves room for the private and administrative features planned for later phases.

**Build approach:** Tracer Bullet (prove the whole thread works with one real narrow path, then thicken it one segment at a time).
**Workflow:** GA (after `/develop`, `/check verify`, `/test`, then a fresh model `/check review` and `/document`).

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit: if you already know how to build a feature, use `/develop` and skip `/architect`. You decide when a feature is `done`._

## At a glance

| #   | Feature                                       | Phase      | Status      |
| --- | --------------------------------------------- | ---------- | ----------- |
| 1   | Stack & architecture                          | Foundation | done        |
| 2   | Coding standards & tooling                    | Foundation | done        |
| 3   | Content model                                 | Foundation | done        |
| 4   | Design system & UI foundation                 | Foundation | done        |
| 27  | Client side navigation                        | Foundation | done        |
| 5   | Site shell, home & first service page offline | Slice 1    | done        |
| 6   | Friday service page                           | Slice 2    | done        |
| 7   | Weekly Torah portion page                     | Slice 2    | done        |
| 8   | Closing of Shabbat page                       | Slice 2    | done        |
| 24  | Commentary for every Torah portion            | Slice 2    | done        |
| 9   | Content sweep of the current site             | Slice 3    | done        |
| 10  | High Holy Days section                        | Slice 3    | done        |
| 11  | Temple information & contact                  | Slice 3    | done        |
| 21  | Exact palette from the current site           | Slice 3    | done        |
| 12  | Holy Days calendar                            | Slice 4    | done        |
| 28  | Upcoming events from the temple calendar      | Slice 4    | in-progress |
| 13  | Site search                                   | Slice 4    | done        |
| 14  | Product analytics                             | Slice 4    | done        |
| 15  | SEO, metadata & performance                   | Slice 4    | done        |
| 16  | Site wide offline & install                   | Slice 4    | done        |
| 22  | Offline PDFs                                  | Slice 4    | done        |
| 26  | Commentary index                              | Slice 4    | done        |
| 25  | UI rework and style guide revamp              | Rework     | in-progress |
| 23  | Hebrew body face                              | Rework     | planned     |
| 17  | Private Temple Treasury                       | Deferred   | planned     |
| 18  | Attendance tracking                           | Deferred   | planned     |
| 19  | Admin dashboard & member accounts             | Deferred   | planned     |
| 20  | Private documents & member area               | Deferred   | planned     |

## Foundations

### 1. Stack & architecture · done

Decide the stack and scaffold a runnable project so every later slice builds on real structure. The decision settles the big cross cutting calls in one place: the offline strategy, content as plain files, local video hosting, Hebrew script handling, and the shape analytics will plug into.
**Done when:** the stack is recorded in a spec and the empty scaffold boots locally and passes build.

- [x] Decide the stack (spec): `/architect stack & architecture`
- [x] Build it: `/develop stack & architecture`
  - Init project: Astro 7, TypeScript, Cloudflare Pages deploy, strict lint (AC-1, AC-4, AC-5)
  - Content + Markdown + Hebrew fonts + hand-written CSS shell + home page (AC-1, AC-2, AC-5, AC-6, AC-7)
  - Service worker + offline shell (AC-5, AC-7)
  - CI: GitHub push → Cloudflare Pages build, Formspree, calendar, analytics (AC-2, AC-3, AC-4)
- [x] Verify it: `/check verify stack & architecture`
- [x] Test it: `/test stack & architecture`
      Spec [0001](../specs/0001-adopt-static-site-stack.md) · code in `./`

### 2. Coding standards & tooling · done

Capture conventions and install enforcement from the real scaffolded project, so all later code follows one standard.
**Done when:** root `AGENTS.md` reflects the real project, and lint, format, and pre commit checks run on every commit.

- [x] Capture conventions and tooling choices: `/audit`
- [x] Install the tooling: `/develop coding standards & tooling`
      Spec [0002](../specs/0002-coding-standards-and-tooling.md) · code in `./`

### 3. Content model · done

The data model of the site, stated as content: services, pages, Holy Days and their dates, media assets, and resources. Content lives as plain files a developer edits and republishes, so the schema must fit the mirror of the current Google Site and stay easy to extend. A wrong model here is the costliest thing to redo.
**Done when:** the schema is recorded in a spec, and a sample service page and a sample Holy Day page render from real content files.

- [x] Decide the content model (spec): `/architect content model`
- [x] Build it: `/develop content model`
  - [x] Collections and schemas in `src/content.config.ts`, leaving `pages` and `announcements` untouched (AC-1)
  - [x] MDX wired up with the inline `<Video>` component (AC-4)
  - [x] Service area: `/services/` landing page and `/services/[slug]`, headings and two videos in order (AC-2, AC-3, AC-4)
  - [x] Shabbaton at `/shabbatonim/[slug]` from the same collection, with its area landing page (AC-2, AC-5)
  - [x] PDF resources at `/resources/` and `/resources/[slug]`, linked from the service page (AC-6)
- [x] Verify it: `/check verify content model`
- [x] Test it: `/test content model`
      Spec [0003](../specs/0003-content-model.md) · code in `src/content.config.ts`, `src/components/Video.astro`, `src/content/{services,resources}/`, `src/pages/{services,shabbatonim,resources}/`

### 4. Design system & UI foundation · done

The base look and building blocks every page stands on: typography that renders Hebrew script correctly, color tokens, light and dark mode, the responsive shell and navigation, and accessible base components at WCAG 2.1 AA.
**Done when:** tokens, base components, shell, and navigation exist; light and dark modes both pass WCAG 2.1 AA; Hebrew script renders correctly in both.

- [x] Design it (spec): `/architect design system & UI foundation`
- [x] Build it: `/develop design system & UI foundation`
  - [x] Tokens, theme engine and switch over both modes (AC-1, AC-2, AC-3, AC-4)
  - [x] Building blocks and content styles (AC-2, AC-6, AC-7, AC-8, AC-11)
  - [x] Shell, navigation and style guide (AC-5, AC-7, AC-9, AC-11)
  - [x] Guards, accessibility and performance passes; one built stylesheet at 16.1 kB of the 30 kB budget, no new dependencies (AC-1, AC-3, AC-5, AC-7, AC-10, AC-11)
  - [x] Strict square corners: the four radius steps collapse to one `--radius` shape token set to `0`, so every control, block and image is squared, offline page included (AC-1, AC-7)
  - [x] Header brand shows the initials UCOY on phones 375 pixels and down, so the menu button keeps its room, with the full temple name kept in the link's accessible name (AC-5, AC-11)
  - [x] Sidebar slides in and out over 0.2s with the dim layer fading on the same beat, still with no JavaScript, snapping for readers who ask for less motion; one `--motion-duration` token now drives every transition on the site (AC-1, AC-5, AC-11)
  - [x] Banner photo paints as a fixed attachment CSS background on the band itself instead of an absolutely positioned `img`, so the picture holds still while the page scrolls past it like the temple's current site; the band scrolls the photo normally for reduced motion, drops it in print, and its height and title shadow moved to tokens so the literal scan passes (AC-1, AC-7, AC-11)
  - [x] The menu dim layer reads a `--scrim` token instead of a raw `rgba(0, 0, 0, 0.5)`, closing the AC-1 break `/check verify` found, and the literal scan now matches `rgba(` and `hsla(` with two cases pinning the pattern so the hole cannot reopen (AC-1)
- [x] Verify it: `/check verify design system & UI foundation` (nine of ten steps confirmed in a real Chrome on 2026-09-26; the tenth, reduced motion and Windows High Contrast, was accepted by the engineer on the strength of the shipped rules rather than run, because the tooling cannot force those two media features)
- [x] Test it: `/test design system & UI foundation`
      Spec [0004](../specs/0004-design-system-ui-foundation/index.md) · code in `src/styles/`, `src/components/`, `src/layouts/`, `src/config/nav.ts`, `src/pages/`

### 27. Client side navigation · done

Every link on the site currently causes a full page load, so a member on a phone sees a blank flash between sections while the browser rebuilds a sidebar, header and font set that have not changed. Turn on Astro's own ClientRouter so only the reading column is swapped, with no animation, and keep the theme choice and its switch alive across the swap. It sits with the foundations because it changes the shell every other feature builds on.
**Done when:** navigation no longer reloads the page, the saved theme and its switch survive every navigation, and the offline promise still holds in airplane mode.

- [x] Decide the navigation model (spec): `/architect client side navigation`
- [x] Build it: `/develop client side navigation`
  - Router on with no animation, and no `handleFallback` (AC-1, AC-4)
  - Theme attribute restored after each swap, and the theme button rebound on every page load (AC-2, AC-3)
  - `data-astro-reload` on the PDF links and the contact form (AC-6, AC-7)
  - Test driving the real theme reapply logic through a fake document (AC-10)
  - Airplane mode walk over a plain static server, plus the no JavaScript walk (AC-5, AC-9, AC-11, AC-12)
- [x] Verify it: `/check verify client side navigation` (9 of 12 UI steps proven live in real Chrome 2026-10-15; offline notice on uncached page, live form send, and JS-off walk accepted by construction plus existing tests)
- [x] Test it: `/test client side navigation`
      Spec [0008](../specs/0008-client-side-navigation/index.md) · code in `src/layouts/Layout.astro`, `src/styles/base.css`, `src/components/PdfLink.astro`, `src/pages/resources/[slug].astro`, `src/pages/contact.astro`, `src/navigation.test.ts`

## Slice 1: the first working thread

### 5. Site shell, home & first service page offline · done

The thinnest real path through the whole loop, content files to built page to phone, with no connection, working. The home page is real but simple (welcome, service times, navigation), and one regular service page is complete with real content and its videos playing from local hosting. The chosen page is the Sabbath morning service: its file `src/content/services/shabbat-morning-service.mdx` already carries two `Video` calls in a full body, so it is the shortest honest proof of the pattern every later page repeats.
**Done when:** on a phone in airplane mode, a member opens the site, reaches the Sabbath morning service page, reads every text including Hebrew, and plays its videos from local hosting.

- [x] Build it: `/develop site shell, home & first service page offline`
  - [x] Home service times read from the `services` collection instead of a hardcoded table, so a day or a time lives in one file
  - [x] Sabbath morning body carries real Hebrew: a full passage as a `lang="he" dir="rtl"` block and a phrase inside English as `dir="auto"` on a span
  - [x] Member walks the whole path on a phone in airplane mode: home, the service page, every text including Hebrew, both videos playing (confirmed 2026-10-03 in Chrome at 390 pixels wide, network cut, served from `dist` over a static server; the worker precached 33 shell files and both videos played from the media cache)
- [x] Verify it: `/check verify site shell, home & first service page offline` (seven behaviors met; the literal scan and the full suite pass, which the earlier session could not run)
- [x] Test it: `/test site shell, home & first service page offline` (20 new tests across `src/home.service-times.test.ts` and `src/content.files.test.ts`; 99 tests pass in all, build green)
      Code in `src/pages/index.astro`, `src/content/services/shabbat-morning-service.mdx`
      Tests in `src/home.service-times.test.ts`, `src/content.files.test.ts`

## Slice 2: the regular service pages

### 6. Friday service page · done

Mirror the old page completely, fill its gaps, and put it on the proven pattern. The current site's Friday entry is a Friday evening home ritual and no Friday morning service, so settle which service this page mirrors before writing it.
**Done when:** every part of the old page is present and complete, and the page works offline on a phone.

- [x] Build it: `/develop friday morning service page`
  - Settled the open question: the page mirrors the Friday evening home ritual, the temple's actual Friday entry, not a Friday morning service. The scope row and the `fridayMorning` slot in `src/config/site.ts` were the only places still claiming a Friday morning service
  - Body written as one `.mdx` service file in the order the ritual is kept, with the candle blessing as a `lang="he"` `dir="rtl"` block and `שבת קודש` as a `dir="auto"` span, so it follows the same Hebrew rules as the Shabbat morning body
  - No `<Video>` on this page yet: `public/videos/` holds no Friday evening asset, and pointing at a missing file would break the offline promise. The temple's recording drops in as one added line
  - `visiting.md` no longer advertises a Friday morning service at 9:00 AM, which contradicted the built page, and points at `/services` instead
  - Built at `/services/friday-evening-home-ritual/`; page listed in `sw-manifest.json` for offline (counts and gate results for this step are under `Verify it` and `Test it` below)
    Code in `src/content/services/friday-evening-home-ritual.mdx`, `src/content/pages/visiting.md`
- [x] Verify it: `/check verify friday service page` (eight behaviors met, evidence in the run: served from `dist` over a static server, read in Chrome at 320 and 390 pixels wide)
  - Page renders the full ritual: one `h1`, five `h2` sections, 12 paragraphs, zero console errors (`.tmp-friday.png`)
  - Hebrew handled both ways: the candle blessing computes `direction: rtl` as a `lang="he"` block, and `שבת קודש` stays inside its English sentence as a `dir="auto"` span
  - Offline promise proven for real, not by a flag: the worker reached `activated` and took control, the page sat in the `shell-v2` cache, the server process was then killed on port 5077 and confirmed dead, and the reload still rendered the whole page served by the service worker (`.tmp-offline-real.png`, `.tmp-offline-real.json`)
  - Phone widths clean: `scrollWidth` equals `innerWidth` at 320 and 390, so nothing scrolls sideways (`.tmp-320.png`)
  - Both colour modes render: dark on `rgb(20,21,27)` with `rgb(243,242,237)` text, light on `rgb(251,250,247)` with `rgb(25,26,32)`, and the Hebrew block stays `rtl` in dark mode (`.tmp-dark.png`)
  - Reachable everywhere it belongs: linked from the services index, the home page, the sidebar, and `visiting.md`, and it sorts first in the sidebar weekly group ahead of Shabbat morning
  - First Tab stop is the skip link to `#main-content`
  - No dead links: no `/dates` or `/torah-portion` on the page, and `visiting.md` no longer says "Friday morning"
  - Gate after the run: `astro check` 0 errors, 0 warnings, build complete, 99 tests pass across 8 files. The `MODULE_LEVEL_DIRECTIVE` build warning appears on all three service files, so it is pre-existing and not from this page
  - Left open: no Friday recording, so no `<Video>` on the page yet
- [x] Test it: `/test friday service page` (31 new tests, 132 pass in all across 9 files; `astro check` 0 errors and 0 warnings, ESLint and build green)
  - `src/content.files.test.ts` guards the content itself: schema and `kind`, day and time, the description limit, order below Shabbat morning, the body starting at `##`, both Hebrew directions with real Hebrew script, the five headings in the order the ritual is kept, and no `<Video>`
  - A new case walks every service file and fails if any `<Video>` names a file that is not in `public/`. That is the offline promise in one assertion, and it is the check a missing Friday recording will trip when one is added
  - `src/friday-ritual.wiring.test.ts` guards the wiring: the sidebar builds its groups from the collection by `kind` and sorts by order, no page or component names the Friday slug literally, and `visiting.md` promises no Friday morning service
    Tests in `src/content.files.test.ts`, `src/friday-ritual.wiring.test.ts`
- [x] Follow up: the dead `SITE_CONFIG.services` block is gone. It held three schedule strings that no page rendered, a second copy of the schedule the temple could not edit without a rebuild. `friday-ritual.wiring.test.ts` now fails if the block returns or if any page reads it

### 7. Weekly Torah portion page · done

The weekly reading page: which portion is read this week, its scripture references, and a link to that portion's commentary (feature 24). Retitled from "Sabbath evening & Torah portion page" once it shipped, because the Sabbath evening half of that title is feature 6, built as the Friday Evening Home Ritual.
**Done when:** the page shows this week's reading with its references, links to that portion's commentary, works offline on a phone, and the sidebar entry for it stops reading as planned.

- [x] Build it: `/develop weekly torah portion page` (assumed decision, spec 0005, now superseded by spec 0006)
  - Reading computed from the Hebrew calendar at build time (`src/lib/torah-portion.ts`); the temple timezone decides the week, the Diaspora schedule decides the reading
  - Temple teaching per portion in `src/content/portion-notes/`, paired by portion slug; a portion with no note still shows the full reading
  - `src/pages/torah-portion.astro` builds at `/torah-portion` and is in the offline precache; the sidebar entry is a link, not planned text
    Spec [0006](../specs/0006-commentary-for-every-portion.md) · code in `src/lib/`, `src/pages/torah-portion.astro`

### 24. Commentary for every Torah portion · done

The temple's own commentary for each of the 53 weekly portions, moved from paper onto the site at `/portion/<slug>`, with the scripture references computed so they cannot go stale. The weekly page links to that week's commentary. Sections follow the paper's template, and the Gospel section is optional per portion.
**Done when:** a member can reach this week's commentary in one tap from `/torah-portion`, read it in full on a phone with no connection, and every portion has a stable address that works in any year.

- [x] Decide the commentary model (spec): `/architect sabbath evening & Torah portion page`
- [x] Build it: `/develop commentary for every portion` (spec 0006)
  - `/portion/[slug]` for all 53 weekly portions, not only the written ones, so a bookmarked address never disappears and the unwritten notice has a page to sit on
  - Paths come from `parshiot` in the calendar module, not from the collection, so all 53 addresses exist from the first build and a new commentary file fills one in with no code change. The spec's earlier line that removing a file makes the route disappear contradicted AC-3 and was corrected during `/architect`
  - 53 rather than 54, because `parshiot`'s last entry is Vezot Haberakhah, read on Simchat Torah and never as a weekly parashah. AC-1 now says 53
  - `src/lib/portion-cycle.ts` resolves each portion from a reference year in which it stands alone. Seven pairs are read doubled in some years, so an arbitrary year would show `Matot` with a combined reading. The reference year starts at a fixed 5780 so the citations do not drift with the build date
  - Outline shows computed Torah and Prophets; Gospel is authored in front matter and the whole line is absent without it
  - `bereshit.md` rewritten onto the paper's six section template; the weekly page now links to the commentary instead of printing it
  - Festival Sabbats return no slug, so a weekly page on Shmini Atzeret shows the special reading and no commentary link, because no portion is read that day and there is no page to link to. AC-2 was narrowed to say so
  - [x] Verify it: `/check verify commentary for every portion`
  - Every criterion met against the built site over a static server. AC-2 needed a second pass: the first run found the weekly page showed no commentary link on a doubled Achrei Mot and Kedoshim Shabbat, because `slugForWeeklyReading` split the slug on hyphens and `achrei` and `mot` are not portion slugs. Fixed to match the whole slug against neighbouring pairs, and pinned by three tests
  - AC-10 proven properly: all 53 pages were driven through the real `public/sw.js` in the project's worker sandbox with a network that throws, at both the full path and the bare path. All served from the precache, so the offline promise is now real evidence rather than a manifest listing
  - Not exercised, no browser tools available that run: screenshots, keyboard order, narrow phone layout, reduced motion, high contrast
- [x] Test it: `/test commentary for every portion` (231 passing, 13 files)
  - 24 new tests across 4 files, plus 3 from the earlier fix. All passing
  - `src/content/commentary.shape.test.ts`: every commentary file's id must be a slug the site publishes. This was the owed item from `/check verify`; proven to bite by adding a file named `noah.md`, which fails with a readable message
  - `src/content.schema.test.ts`: the `portionNotes` schema, including the rule that a Gospel reference needs a heading beside it, asserted against the real zod shape rather than as a string in the source
  - `src/sw-navigation.test.ts`: all 53 portion pages driven through the real worker with a dead network, at both address forms, from the manifest a build wrote. The offline promise is now a test, not a manual check
  - `src/torah-portion.wiring.test.ts`: the portion page's own conventions, direction, tokens, table headers, navigation label, and the conditional Gospel row
  - The last test written caught a real bug: the page typed `53` into its byline while its routes came from `allPortionSlugs()`. Fixed in `/debug`, the byline now reads the length from the same list the routes come from, proven by shortening the cycle to 52 and watching the page follow
  - Not covered: visual and interaction behaviour (screenshots, keyboard order, narrow phone layout, reduced motion, high contrast) cannot be automated here, and the Chrome tools were not connected during that run

### 8. Closing of Shabbat page · done

Same pattern; the last of the regular weekly services.
**Done when:** every part of the old page is present and complete, and the page works offline on a phone.

- [x] Build it: `/develop closing of Shabbat page`
  - Settled the open question with the engineer: the closing keeps its own address, as it had on the old site, because it is a ritual with its own order rather than the tail of one service. What changes is the reason, and it is the project's own rule rather than the old site's convenience. A day and a time live in exactly one content file, so pasting the closing into the Shabbat morning page, the Friday page and then the High Sabbath pages would make three or more copies that drift. One file owns the closing, and every service page links to it
  - Body written as one `.mdx` service file, `src/content/services/closing-of-shabbat.mdx`, in the order the closing is kept: waiting for the stars, the blessing over the cup, the closing of the Sabbath, keeping it in a household. Two Hebrew passages as `lang="he" dir="rtl"` blocks and `שבת שעברה` as a `dir="auto"` span, so it follows the same Hebrew rules as the other two service bodies
  - `order: 2`, after Friday evening (0) and Shabbat morning (1), so the three weekly services appear in the order a Shabbat actually runs, on the sidebar, the home page and `/services` alike
  - The reachability cost of a separate address is paid with one link rather than a copy: the Shabbat morning page ends with a sentence pointing to the closing, so a member who has just come out of the service is one tap from it
  - No `<Video>` on this page: `public/videos/` holds no closing asset, and pointing at a missing file would break the offline promise. The temple's recording drops in as one added line
  - Not added to the `visiting.md` table, deliberately. The closing is kept at the table at home and at the building on the occasions the calendar gives, so a row promising a gathering time would send a visitor to an evening the temple does not announce. It joins that table once the temple settles where it is kept, and the page points at the calendar instead
  - Built at `/services/closing-of-shabbat/`; the build writes it into `sw-manifest.json`, so it is precached for offline with no code change. `npm run verify` is green (0 errors, 0 warnings, 69 pages) and the suite passes at 251 tests in 13 files, 20 of them new across `src/content.files.test.ts` and `src/friday-ritual.wiring.test.ts`
    Code in `src/content/services/closing-of-shabbat.mdx`, `src/content/services/shabbat-morning-service.mdx`
    Tests in `src/content.files.test.ts`, `src/friday-ritual.wiring.test.ts`
  - One real bug found and fixed during the build: the new file was written with Windows line endings, which the suite's front matter parser reads as one long line and so every assertion against it failed. Converted to LF, matching the rest of the repo. Worth knowing that any content file added on Windows hits this
  - Still owed: the temple's own wording, which feature 9 replaces, and the `visiting.md` row once the closing's place is settled
- [x] Verify it: `/check verify closing of Shabbat page`
  - 9 behaviors met against the built site served over plain static HTTP. No spec carries feature 8, so the bar was the scope's own done when: the page is complete, and it works offline on a phone
  - The Chrome tools were not connected, so real Chrome was launched on the debug port and driven over the DevTools protocol from Node at 390 by 844. That covered the narrow phone layout and airplane mode, which the earlier feature 7 run had to leave unexercised
  - The page builds and serves 200, `astro check` reports 0 errors and 0 warnings across 52 files, and the suite passes at 251 tests in 13 files
  - Front matter title is the page's only `h1`, and the four `##` headings arrive in the order the closing is kept: waiting for the stars, the blessing over the cup, the closing of the Sabbath, keeping it in a household
  - Hebrew reads correctly in both directions on screen: two `lang="he" dir="rtl"` blocks and שבת שעברה as a `dir="auto"` span. Checked in both colour modes
  - Third in the Shabbat run everywhere it is listed: the sidebar, `/services`, and the link at the end of the Shabbat morning page, which resolves 200. The narrow screen menu opens and holds it in the same position
  - The offline promise is real evidence, not a manifest listing: reloaded with the network cut through DevTools, the full page rendered from the service worker with `navigator.serviceWorker.controller` true and a screenshot identical to the online one
  - Not exercised, and needing a display setting rather than an emulation: Windows High Contrast and reduced motion
- [x] Test it: `/test closing of Shabbat page` (270 passing, 13 files; `astro check` 0 errors and 0 warnings, ESLint and build green)
  - 19 new tests across 3 files, all covering what the verify run proved and the written file could not
  - `src/content.files.test.ts`: the closing body carries no `<Video>` and names no `src` with no file behind it, and it prints no clock time, because the times live in the calendar. Then the built page itself, read from `dist`: exactly one `h1`, the four steps as `h2` in the order of the ritual, both Hebrew passages still right to left blocks after MDX, the phrase still inline, the closing last among the weekly services in the menu and marked as the current page, the booklet reached through its resource page, and the summary taken from the front matter
  - `src/sw-navigation.test.ts`: the closing page is in the precache and is served by the real `public/sw.js` with a dead network, at both the full path and the bare path. The Shabbat morning page is asserted cached too, since the link that reaches the closing is worth nothing if the page holding it is not there
  - `src/friday-ritual.wiring.test.ts`: the address the morning service links to is the one that is actually built, the link is really rendered into the built morning page, and it sits in the last paragraph, where a member who has just come out of the service reads
  - One real bug found and fixed during this run, and it was only visible in the built page: a blank line before `<span dir="auto">שבת שעברה</span>` made MDX open a new paragraph, so the phrase rendered alone instead of inside the English sentence. The cause was Prettier, which treats a tag that starts a line as an HTML block and separates it again on every format run, so removing the blank line by hand did not hold. Fixed by keeping the span on the same line as the English, which is how the Friday and Shabbat morning files already avoid it. Worth knowing for any content file that carries an inline Hebrew phrase
  - Not covered: visual and interaction behaviour cannot be automated here, and Windows High Contrast and reduced motion need a display setting rather than an emulation

## Slice 3: full completeness

### 9. Content sweep of the current site · done

Walk the current Google Site page by page and mirror anything not yet carried over, so nothing the temple published is lost, and carry the old page addresses across so links keep working. Anything sizable found here becomes its own row.
**Done when:** a page by page pass over the current site finds nothing the new site lacks, or a written list of what was intentionally left out, and old addresses redirect to the new pages.

The pass is done: all ten old pages are accounted for in `docs/sweep/content-sweep.md`, the five with real text now carry it verbatim, `public/_redirects` carries the old addresses, and the one service the old site published and this site was missing (Saturday afternoon) is a content file that reached the menu on its own. The five YouTube embeds the old site played are now the site's own five local `.mp4` files under `public/videos/` (two anthems and two theme songs on the Shabbat morning and Yom Teruah pages, Shabbat Rest on the Friday ritual page), each wired inline through `<Video src>` and cached for offline by the real worker. The two `shabbat-opening.mp4`/`shabbat-torah.mp4` example videos were spec illustrations the temple never recorded, so their `<Video>` calls were removed rather than left pointing at files that do not exist. The temple has now supplied the five recordings (jamaica-anthem, israel-anthem, shabbat-shalom, hinei-ma-tov, shabbat-rest) as local `.mp4` files in `public/videos/`, each wired inline through `<Video src>` and offline-cached by the real worker, so no service page is left with a `<Video>` reference pointing at a file that does not exist. The `/resources/shabbat-service-booklet` page now serves the temple's real Shabbat morning service booklet PDF in `public/pdfs/`, replacing the placeholder. This closes feature 9: the page by page pass found nothing the new site lacked, and every old address redirects to a new page.

- [x] Build it: `/develop content sweep of the current site`
- [x] The temple supplies the five recordings (`jamaica-anthem`, `israel-anthem`, `shabbat-shalom`, `hinei-ma-tov`, `shabbat-rest`), all served locally and verified offline-cached
- [x] Close it out: the temple supplies the real booklet to replace the placeholder PDF

### 10. High Holy Days section · done

Complete the pages the old site created but never finished: one real page per High Sabbath and Holy Day the congregation observes, on the service page pattern. Content gaps get filled with your input, so expect to supply material here.
**Done when:** every High Sabbath and Holy Day the congregation keeps has a complete, offline capable page, reachable from the navigation.

- [x] Build it: `/develop high holy days section`
  - Seven pages now built from the temple booklets in `docs/inbox/`: `shabbaton-pesach.mdx` (`order: 1`), `shabbaton-unleavened-bread-first-day.mdx` (`order: 2`), `shabbaton-pesach-seventh-day.mdx` (`order: 3`), `shabbaton-shavuot.mdx` (`order: 4`), `shabbaton-yom-teruah.mdx` (`order: 5`), `shabbaton-yom-kippur.mdx` (`order: 6`), `shabbaton-sukkot.mdx` (`order: 7`)
  - All reach the menu with no code change, and the old `/high-shabbatot/yom-kippur` and `/high-shabbatot/shavuot` addresses redirect in `public/_redirects`
  - Order follows the settled plan in `docs/inbox/README.md`: by place in the year, Nisan first. Shavuot moved 2 to 4, Yom Teruah 1 to 5, Yom Kippur 3 to 6, and Sukkot lands at 7
  - Verified: `npm run test` 14 files passed, `npm run verify` 0 errors and 76 pages built including `/shabbatonim/shabbaton-sukkot`
  - Code in `src/content/services/`

### 11. Temple information & contact · done

Who the temple is, where and when it meets, and how to reach it, plus a simple message form and the privacy wording that names the host's request logs, the outside services, and the theme choice kept on the device. Built: the about, history, and visiting pages, the contact page, the Formspree form, and the full privacy wording, all under spec 0001 (AC-2, AC-3).
**Done when:** a first time visitor learns what the congregation is, where it meets, and when services happen, and a message sent from the contact page reaches the temple.

- [x] Decide the form approach (spec): `/architect temple information & contact`, settled inside spec 0001 as Formspree, no separate spec needed
- [x] Build it: `/develop temple information & contact` (spec 0001 AC-2, AC-3)
  - `src/pages/contact.astro`, `src/content/pages/{about,history,visiting}.md`, and the `SITE_CONFIG` values behind them are done
  - Privacy wording now names all five: the Formspree delivery, the host's request logs, the build-time events list, the cookieless page view counts, and the theme choice kept under `ucoy-theme`
  - The success notice is now shown in page: the form posts to Formspree's AJAX endpoint (Accept: application/json), the form clears on submit, and a tinted confirmation appears instead of Formspree's thank-you page
  - `visiting.md` promised "call the temple office", a phone number the site does not have, and pointed at `[calendar](#)` and `[announcements](#)`, both dead anchors. Fixed to the home page and to the message form
  - `visiting.md` also listed Saturday afternoon and Saturday evening services that were never authored, sending visitors to services with no page. Removed, with a test that fails if a day is advertised without a service file behind it
  - Temple-supplied values in place: contact email (`ucoy.temple@proton.me`), street address (`24 Gandhi, Kingston 11, St. Andrew`), and Formspree endpoint (`https://formspree.io/f/mjygeawa`), all wired through `SITE_CONFIG` from env vars
    Spec [0001](../specs/0001-adopt-static-site-stack.md) · code in `src/pages/contact.astro`, `src/content/pages/`

### 21. Exact palette from the current site · done

The ladder values were sampled from screenshots of the current Google Site, close but not exact. Pick the real colours from that site's theme settings, swap them into the tokens, and have the temple choose the final accent, so the palette can be called final with exactness and intent.
**Done when:** every ladder value matches the current site's theme, the contrast tests pass in both modes, and the temple has chosen the final accent colour.

- [x] Build it: `/develop exact palette from the current site` (exact values applied, all tests pass)

## Slice 4: platform features

### 12. Holy Days calendar · done

The fixed holy days are computed at build time from the Hebrew calendar with `@hebcal/core`, mapped through the temple's printed machzor, and shown on `/holy-days` grouped under month headings. Each entry shows the date in the temple's local time, the English name, the Hebrew name where the machzor writes one, and a link to its service page. The page is linked from the home page and the sidebar, sits in the offline precache, and no visitor's browser contacts a third party to see it. The rebuild cadence that keeps the calendar current is still being scheduled (spec 0009 follow-up).

- [x] Decide the date approach (spec): spec 0009 accepted
- [x] Build it: `/develop holy days calendar` (spec 0009)
  - `src/lib/holy-days.ts` resolves the fixed holy days for the Hebrew year and returns one entry per Gregorian date in the temple's timezone
  - `src/pages/holy-days.astro` is the `/holy-days` page, grouped under month headings, with date, English name, Hebrew name, and service page link per entry
  - Shabbatonim link to `/shabbatonim/<slug>`; Rosh Hashanah has no material link because no service page exists for it
  - `src/lib/holy-days.test.ts` pins the 5787 list, the Hebrew names, the `/shabbatonim/` links, and the excluded Erev and intermediate days
    Spec [0009](../specs/0009-holy-days-calendar.md) · code in `src/lib/holy-days.ts`, `src/pages/holy-days.astro`

### 28. Upcoming events from the temple calendar · in-progress

Show upcoming events on the home page from the temple's Proton Calendar feed. A scheduled rebuild updates the static list, which stays available offline and shows a quiet notice when no feed is configured.
**Done when:** the home page shows upcoming events in the temple's local time, removes cancelled events, handles all day items correctly, refreshes on its scheduled rebuild, and keeps building without a configured feed.

- [x] Ratify the calendar approach (spec): `/architect upcoming events calendar`
- [ ] Build it: `/develop upcoming events calendar`
  - [ ] Correct Jamaica date handling and render public event details with expandable descriptions and clear weekly freshness (AC-1, AC-2, AC-3, AC-4, AC-5, AC-6)
  - [ ] Complete feed retry, error notices, and timezone validation (AC-8, AC-9, AC-10, AC-11)
  - [ ] Fix and verify the scheduled Cloudflare deployment through completion (AC-7)
  - [ ] Activate and verify the Proton feed when public sharing becomes available (AC-4, AC-12)
- [ ] Verify it: `/check verify upcoming events calendar`
- [ ] Test it: `/test upcoming events calendar`
- [ ] Review it (fresh model): `/check review upcoming events calendar`
- [ ] Document it: `/document upcoming events calendar`
      Spec [0007](../specs/0007-upcoming-events-proton-calendar.md) · code in `src/lib/calendar-events.ts`, `src/pages/index.astro`, `.github/workflows/weekly-rebuild.yaml`; tests in `src/lib/calendar-events.test.ts`

### 13. Site search · done

Find any service, Holy Day, or resource from any page.
**Done when:** search from any page returns matching pages quickly and keeps working offline, with the style guide kept out of the index.

- [x] Build it: `/develop site search`
- Spec [0013](../specs/0013-site-search.md) · code in `src/pages/search.astro`, `src/components/SearchBox.astro`, `src/layouts/Layout.astro`, `integrations/precache-manifest.mjs`

### 14. Product analytics · done

Privacy-friendly product analytics so the temple can see which materials people use and where they struggle. PostHog Cloud replaces Cloudflare Web Analytics, tracking page views, video plays, PDF downloads, contact form submissions, and search queries. Events queue in IndexedDB while offline and deliver when the connection returns.
**Done when:** page views and key events are recorded, events queue offline and arrive once the connection returns, no personal data is collected, and a privacy page explains what PostHog collects.

- [x] Decide the analytics approach (spec): `/architect product analytics`
- [x] Build it: `/develop product analytics`
  - [x] Install PostHog SDK, configure privacy settings, and add page view tracking (satisfies AC-1, AC-7, AC-8)
  - [x] Add custom event tracking for videos, PDFs, contact form, and search (satisfies AC-2, AC-3, AC-4, AC-5)
  - [x] Verify offline queuing delivers events when connection returns (satisfies AC-6)
  - [x] Create privacy page and update navigation (satisfies AC-9)
- [x] Verify it: `/check verify product analytics`
- [x] Test it: `/test product analytics`
      Spec [0010](../specs/0010-product-analytics.md) · code in `src/lib/posthog.ts`, `src/layouts/Layout.astro`, `src/components/Video.astro`, `src/pages/resources/[slug].astro`, `src/pages/contact.astro`, `src/pages/search.astro`, `src/content/pages/privacy.md`, `src/config/nav.ts`, `src/config/site.ts`

### 15. SEO, metadata & performance · done

The public pages deserve to be found and to load fast on a phone.
**Done when:** every public page carries title and description metadata, a sitemap and social cards exist, the style guide stays out of the sitemap, and pages load quickly on a phone.

- [x] Build it: `/develop seo metadata & performance`
  - [x] Open Graph meta tags on every page via Layout (AC-1)
  - [x] Twitter Card meta tags on every page via Layout (AC-1)
  - [x] Static social card image at `/social-card.svg` using design tokens (AC-2)
  - [x] Absolute canonical URLs on every page (AC-1)
  - [x] Astro sitemap enabled, style guide excluded (AC-3)
        code in `src/layouts/Layout.astro`, `astro.config.mjs`, `public/social-card.svg`

### 16. Site wide offline & install · done

Complete the offline promise across the whole site: every page available with no connection, installable to a phone home screen, with clean updates when a connection returns, and the palette repeated in `public/offline.html` revisited so the offline page stops being a second copy of the tokens.
**Done when:** the whole site works in airplane mode, installs to a phone home screen, picks up updates cleanly when back online, and the offline page's repeated palette is settled one way or the other.

- [x] Build it: `/develop site wide offline & install`
  - [x] PWA manifest at `/manifest.json` with icons, name, and theme color (installable)
  - [x] Manifest link in Layout head
  - [x] Service worker update detection with reload banner in Layout
  - [x] Offline page converted to Astro page that imports tokens.css (no palette duplication)
  - [x] Precache manifest integration copies built offline page to dist/offline.html
  - [x] Offline page excluded from sitemap and search index
        code in `public/manifest.json`, `public/pwa-192.png`, `public/pwa-512.png`, `src/pages/offline.astro`, `src/layouts/Layout.astro`, `integrations/precache-manifest.mjs`, `astro.config.mjs`

### 22. Offline PDFs · done

The temple's booklets are deliberately kept out of the precache, so a booklet a member has never opened asks for a connection the first time. Precache all eight service booklets in a dedicated PDF cache with background updates, so every booklet works offline immediately.
**Done when:** a booklet a member has never opened opens with no connection, and the PDF cache stays separate from the shell cache so a booklet revision does not force a full reinstall.

- [x] Decide the PDF precache (spec): `/architect offline pdfs`
- [x] Build it: `/develop offline pdfs`
  - [x] Add `.pdf` to precache manifest and create dedicated PDF cache in service worker (AC-1, AC-4, AC-5)
  - [x] Route PDF fetches through cache-first handler with background update (AC-1, AC-3)
  - [x] Verify all eight booklets precache and work offline (AC-1, AC-2)
  - [x] Verify background update on PDF revision without shell reinstall (AC-3, AC-5)
- [x] Verify it: `/check verify offline pdfs`
- [x] Test it: `/test offline pdfs`
      Spec [0014](../specs/0014-offline-pdfs.md) · code in `public/sw.js`, `integrations/precache-manifest.mjs`

### 26. Commentary index · done

List all 53 portions in one place with links to each page, so members can find any commentary once more than a handful exist.
**Done when:** a member can open one list and reach every portion page from it, with written and unwritten clearly shown.

- [x] Build it: `/develop commentary index`
      code in `src/pages/commentary/index.astro`, `src/config/nav.ts`

## Rework: the look, after the features

### 25. UI rework and style guide revamp · in-progress

A pass over the whole look once the features have landed, using the extra material and information you will have by then: the style guide rebuilt to show the revised system, the palette and typography settled, and the Hebrew face decision (feature 23) taken as part of the same work rather than separately.
**Done when:** the style guide shows the revised system, the palette and type are settled, the Hebrew face is decided and recorded, and every page still passes both colour modes and the literal scan.

- [x] Decide the rework's scope (spec): `/architect ui rework and style guide revamp`
- [ ] Build it: `/develop ui rework and style guide revamp`
  - [ ] Pilot the visual system on the Shabbat morning service using the two supplied screenshots, with homepage changes deferred until the later route pass (AC-1, AC-2, AC-6, AC-9)
  - [x] Apply the proven system across all routes, preserving structure and behavior (AC-3, AC-4, AC-6)
  - [x] Rebuild the style guide and align local brand and install graphics (AC-5, AC-7, AC-8)
  - [ ] Complete accessibility, offline, and project verification (AC-4, AC-6, AC-8, AC-9, AC-10)
  - [x] Move font variable ownership to Astro per spec 0016 (AC-2, AC-4)
  - [x] Load Roboto and Oswald on every page and the offline page per spec 0016 (AC-1, AC-3)
  - [ ] Settle Roboto 600 style requests, then guard and verify font loading per spec 0016 (AC-5, AC-6, AC-7, AC-8, AC-9)
- [ ] Verify it: `/check verify ui rework and style guide revamp`
- [x] Test it: `/test ui rework and style guide revamp`
- [x] Review it (fresh model): `/check review ui rework and style guide revamp`
- [x] Document it: `/document ui rework and style guide revamp`
      Spec [0015](../specs/0015-ui-rework-style-guide/index.md) · Spec [0016](../specs/0016-load-shipped-fonts-on-pages.md) · code in `design.md`, `src/styles/`, `src/components/`, `src/layouts/`, `src/pages/`, `public/`

### 23. Hebrew body face · planned · needs a decision

The design system ships with no Hebrew typeface, so Hebrew falls back to whichever face the phone supplies, while the temple's material is largely Hebrew. Judge that fallback against the Sabbath evening and Torah portion passages, then either keep it or choose, license and subset a Hebrew body face, so the passages read as well as the English around them. Decided inside feature 25, not on its own.
**Done when:** the Hebrew in the service and Holy Day pages reads as well as the surrounding text, and the face, its licence, and its weight in the stylesheet budget are recorded.

- [ ] Decide the Hebrew face (spec): `/architect ui rework and style guide revamp`

## Deferred

### 17. Private Temple Treasury · planned

Authorized users only. Parked until a future phase; plan it with `/scope private temple treasury` when the time comes.

### 18. Attendance tracking · planned

Recording who attended services and events. Parked until a future phase; plan it with `/scope attendance tracking` when the time comes.

### 19. Admin dashboard & member accounts · planned

Sign in, roles, member management, and the content editing screen for non technical editors. Parked until a future phase; plan it with `/scope admin dashboard & member accounts` when the time comes.

### 20. Private documents & member area · planned

Members only documents and resources. Parked until a future phase; plan it with `/scope private documents & member area` when the time comes.

## Legend

- **Next step** = the first unticked box (always a command or a tracked milestone).
- **needs a decision** = run `/architect` first; the tag drops once the spec is captured.
- Atomic build tasks live in the spec's `## Build plan`, never here; the scope carries only the milestone rollup.
- **Status** `planned` → `in-progress` → `done`, plus `existing` (pre workflow) and `dropped` (kept for history).
- **Approach tag** beside a heading (for example `· Facade`) would override the project default; no tag = inherits Tracer Bullet.
- **Workflow tier tag** beside a heading (for example `· GA`) would set that feature's rigor; no tag = inherits the project default, GA.
- **Pointer line** (`spec <n> · code in <path>`) appears once `/architect` and `/develop` create them.
