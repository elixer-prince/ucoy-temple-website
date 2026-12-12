# 0015. UI rework and style guide revamp

**Date**: 2026-12-11
**Status**: In Progress

## Summary

This decision refreshes the temple site's visual system and rebuilds `/style-guide` after the planned features are in place. It keeps existing routes, page order, navigation behavior, palette values, and the current `Roboto` and `Oswald` configuration, including the device supplied Hebrew fallback. The work starts with the Shabbat morning service, then carries the revised visual treatment across every route and the site's share and install graphics.

## Requirements

**User stories**:

- As a member reading on a phone, I want the pages and long service materials to feel visually consistent and comfortable to read, so I can follow the temple's content without distraction.
- As the person maintaining the site, I want one complete style guide for the visual system and shared components, so future work can stay consistent.

**Acceptance criteria**:

- **AC-1**: Before the visual pass, the engineer reviews the two supplied Shabbat morning service screenshots at `reference-images/01_shabbat-morning-service-page.png` and `reference-images/02_shabbat-morning-service-mobile-page.png`. They guide the Shabbat service pilot; no home page screenshot is required. The home page stays unchanged during the pilot and is addressed only after it in the later site wide pass.
- **AC-2**: Every existing palette ladder value stays unchanged. Role assignments, typography scale, line length, and spacing may be refined within the existing token system. `Roboto` and `Oswald` remain the configured faces, and Hebrew continues to use the device supplied fallback. On the Shabbat morning service at phone width, a modest body text increase is compared with the current size and kept only if it improves reading without crowding the page.
- **AC-3**: The work changes presentation only. Existing routes, page order, content order, navigation behavior, theme behavior, and page interactions remain unchanged.
- **AC-4**: The revised visual system is applied to every existing route, including the home page, content pages, services, Shabbatonim, resources, Torah portion pages, calendar, search, contact, `/offline`, and the not found page. It remains usable at narrow phone widths and on desktop.
- **AC-5**: `/style-guide` presents the full reference: palette ladders and roles, typography including Hebrew samples, spacing and shape tokens, both themes, and all shared components with their relevant states. It remains unlinked from navigation, marked `noindex, nofollow`, excluded from Pagefind search and the sitemap, and available offline.
- **AC-6**: Both light and dark modes meet WCAG 2.1 AA for every rendered role pairing. Pages have no horizontal overflow at 320 pixels, controls remain keyboard operable with visible focus, motion respects the reduced motion setting, and meaning does not depend on color alone.
- **AC-7**: The favicon, PWA install icons, and social card are updated to match the revised visual system. New imagery and brand artwork come only from temple approved files supplied for this work and are hosted locally.
- **AC-8**: New visual assets and fonts do not rely on third party requests at runtime. The offline page and installed experience retain the site's offline promise, and any assets required offline are included in the existing precache flow.
- **AC-9**: Styles continue to use token roles rather than raw values or ladder steps outside `src/styles/tokens.css`. The literal and contrast tests continue to enforce this, no new CSS framework or build dependency is added, and the built stylesheets remain under the existing 30 kB uncompressed budget.
- **AC-10**: `npm run check`, `npm run build`, and `npm run test` pass. The visual verification checklist in `verify.md` is completed for the pilot page, all routes, both color modes, accessibility, and offline behavior.

## Decision

**Chosen option**: Option 1: Incremental refresh on the current design system

Keep the current palette values, Astro shell, hand written CSS tokens, and shared components. Refine the visual roles, typography, spacing, and component appearance, beginning with the Shabbat morning service, then apply the result across all routes, the style guide, and the local brand graphics. Keep the existing fonts and Hebrew fallback because you confirmed the current rendering works well.

## Feature design

**Data model sketch**:

Not applicable. This is a static presentation change. Existing content collections and files stay unchanged, and there is no data migration.

**State transitions**:

Not applicable. Existing theme states and behavior stay unchanged.

**API surface**:

None. Existing static routes, forms, search, media, and navigation retain their current interfaces and behavior.

**Value sourcing**:

| Value shown or used                 | Source                                                                                                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Palette values                      | Existing ladders in `src/styles/tokens.css`, unchanged                                                                  |
| Typography and spacing values       | Existing token families in `src/styles/tokens.css`, refined for this feature                                            |
| English font faces                  | Existing local font configuration in `astro.config.mjs`                                                                 |
| Hebrew glyphs                       | The device supplied fallback already used by the current Latin only font files                                          |
| Page content, order, and route list | Existing Astro routes and content collections, unchanged                                                                |
| Visual identity reference           | Phone screenshots of the published Google Sites home and Shabbat morning service, supplied before visual implementation |
| New imagery and brand artwork       | Temple approved local files supplied before the relevant implementation task                                            |
| Theme setting                       | Existing `ucoy-theme` device preference and current theme behavior                                                      |
| Style guide indexing behavior       | Existing layout, Pagefind, sitemap, and navigation configuration                                                        |

**Key invariants**:

- No route, page order, content order, or interaction changes are part of this feature.
- Existing palette ladder values do not change. Styles use named token roles, never ladder values directly.
- `Roboto`, `Oswald`, and the current device supplied Hebrew fallback remain in use. No new font or runtime font request is added.
- New images and brand artwork must be approved by the temple and served locally. Do not substitute stock or remotely hosted imagery.
- Light and dark themes, keyboard behavior, reduced motion, high contrast support, print behavior, and offline support remain intact.
- `/style-guide` stays out of site navigation, search results, and the sitemap, and keeps its `noindex, nofollow` metadata.

**Security model**:

No change. All pages remain public, with no new accounts, personal data, storage, or permissions.

**Configuration required**:

None. No new environment variables, secrets, or third party services are needed.

**Critical test scenarios**:

- Happy path: view the Shabbat morning service on a phone in light and dark modes, including English and Hebrew passages, and confirm the text size, line length, and spacing support comfortable reading, verifies **AC-2**, **AC-6**.
- Regression: visit existing pages and compare route, section order, navigation, theme switch, search, contact, video, and PDF behavior before and after the visual refresh, verifies **AC-3**, **AC-4**.
- Accessibility: exercise pages at 320 pixels, keyboard only, reduced motion, and high contrast, and test rendered color pairings, verifies **AC-6**, **AC-9**.
- Style guide: confirm every system token and shared component is represented and that the route stays unlinked, noindex, out of Pagefind and the sitemap, and available offline, verifies **AC-5**, **AC-8**.
- Asset handling: confirm refreshed brand files and new approved imagery are local, correctly referenced by the manifest and social metadata, and available offline when required, verifies **AC-7**, **AC-8**.
- Build checks: run the project check, build, and test commands, including the literal scan, contrast tests, and stylesheet size check, verifies **AC-9**, **AC-10**.

## Build plan

The project uses a Tracer Bullet approach. First prove the revised tokens, long form reading, Hebrew fallback, responsive shell, and theme behavior together on the Shabbat morning service. Keep the home page unchanged during this pilot. Afterward, extend the proven system across the routes, then finish the style guide and brand graphics.

1. Review the two supplied Shabbat morning service screenshots at `reference-images/01_shabbat-morning-service-page.png` and `reference-images/02_shabbat-morning-service-mobile-page.png`. Use them as visual references for the service pilot. A home page screenshot and approved local brand files are not prerequisites for this task, satisfies **AC-1**.
2. Refine token roles, type scale, spacing, prose, and shared component styles on the Shabbat morning service only. Keep the home page unchanged during the pilot. Compare the modest body size change against the existing reading at phone width and confirm both themes, satisfies **AC-2**, **AC-3**, **AC-6**, **AC-9**.
3. After the service pilot, apply the proven component and page treatment to every existing route, including the home page, `/offline`, and the not found page, without changing content, page order, routes, or behavior, satisfies **AC-3**, **AC-4**, **AC-6**, **AC-8**.
4. Rebuild `/style-guide` as the full reference for tokens, typography, themes, shared components, and their states. Preserve its noindex, no search, no sitemap, and unlinked behavior, satisfies **AC-5**, **AC-8**.
5. Once the temple approved local brand files are supplied, update the favicon, PWA icons, social card, and any approved temple imagery. Confirm the manifest, metadata, and offline precache include the required assets, satisfies **AC-7**, **AC-8**.
6. Complete the manual checklist and run `npm run check`, `npm run build`, and `npm run test`. Confirm the palette values, contrast, literal scan, stylesheet budget, responsive behavior, accessibility, and offline experience, satisfies **AC-4**, **AC-6**, **AC-8**, **AC-9**, **AC-10**.

## Rationale

See [rationale.md](rationale.md) for context, options, and the decision reasoning.

## Consequences

**Positive**:

- Members see a more cohesive site without having to relearn routes or navigation.
- Long service reading receives a focused readability review on the phone first use case.
- Reusing the token system and shared components avoids a second styling system and keeps the new style guide connected to the built site.
- Temple approved local artwork keeps the site recognizable and supports offline use.

**Negative / tradeoffs**:

- Keeping every palette value limits how much contrast or mood can be changed; role assignments must do the work while still passing AA.
- Keeping the current font setup means Hebrew continues to vary with the device's fallback font.
- Screenshots and approved assets must be supplied before the affected visual work can be completed.
- A site wide visual change requires checking many routes, modes, and offline states before release.

**Neutral**:

- No data, route, deployment, or service migration is needed. A previous static deployment can be restored if the visual release has a problem.
- The style guide remains a public route for direct visitors, but it stays out of navigation, search, and the sitemap as it does now.

## Follow-up

- [ ] Supply phone screenshots of the published Google Sites home page and Shabbat morning service before the first visual pass. Supply desktop screenshots too if they should guide desktop design.
- [ ] Supply approved local temple imagery and brand artwork before the relevant implementation tasks.
