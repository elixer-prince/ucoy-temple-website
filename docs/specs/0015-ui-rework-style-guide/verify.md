# Verify: UI rework and style guide revamp

Steps derived from spec 0015 acceptance criteria. Run the project gates before the manual review.

## UI and manual

- [ ] Review the supplied phone screenshots of the Google Sites home page and Shabbat morning service as visual references. Record any supplied desktop references, verifies **AC-1**.
- [ ] Compare the Shabbat morning service before and after at phone width. Test current and modestly increased body text sizes with English and Hebrew passages; keep an increase only if it improves reading without crowding, verifies **AC-2**.
- [ ] Open the home page, Shabbat morning service, and a long content page in light and dark modes. Confirm readable line length, heading hierarchy, and no content or section order change, verifies **AC-2**, **AC-3**, **AC-6**.
- [ ] Visit every generated route, including service, Shabbaton, resource, portion, calendar, search, contact, offline, and not found pages. Confirm the route and existing page interactions still work, verifies **AC-3**, **AC-4**.
- [ ] At 320 pixels, confirm no horizontal page overflow and all interactive controls remain usable. Repeat keyboard navigation with visible focus, then inspect reduced motion and Windows High Contrast behavior, verifies **AC-6**.
- [ ] Open `/style-guide` in both themes. Confirm it shows the palette ladders and roles, typography and Hebrew samples, spacing and shape tokens, and all shared components and relevant states, verifies **AC-5**.
- [ ] Confirm `/style-guide` remains unlinked from the menu, carries `noindex, nofollow`, stays out of Pagefind and the sitemap, and is available offline, verifies **AC-5**, **AC-8**.
- [ ] Confirm the favicon, PWA icons, and social card match the revised system. Verify that new imagery is temple approved, hosted locally, and precached when needed offline, verifies **AC-7**, **AC-8**.
- [ ] Disable the network after installing the built service worker and confirm the offline fallback and required visual assets still work. Do not use `npm run preview` for this check; serve `dist/` statically as described in `AGENTS.md`, verifies **AC-8**.
- [ ] Print a service page and confirm the order of service remains unchanged, verifies **AC-3**.

## Commands

- [ ] `npm run check` reports no errors and `npm run build` completes, verifies **AC-10**.
- [ ] `npm run test` passes the token, palette, contrast, and literal scan tests, verifies **AC-6**, **AC-9**, **AC-10**.
- [ ] Confirm the built stylesheets remain under 30 kB uncompressed and no CSS framework or build dependency was added, verifies **AC-9**.
