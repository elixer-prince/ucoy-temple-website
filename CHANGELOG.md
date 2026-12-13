# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Astro based static site with content collections for pages, announcements, services, resources, and Torah portion notes (see spec 0001, see spec 0003)
- Coding standards and tooling with ESLint, Prettier, husky, lint-staged, and commitlint (see spec 0002)
- Token based design system with building blocks, shell, navigation, and a theme switch over light and dark modes (see spec 0004)
- Pagefind site search with a search box in the header and sidebar, and match highlight navigation
- PostHog product analytics for page views, video plays, PDF downloads, contact form submissions, and search queries
- SEO metadata with Open Graph, a Twitter Card, a sitemap, and a social card
- Site wide offline and install capability via a service worker, an offline fallback page, and a precache of PDF booklets (see spec 0014)
- Computed holy days for the current year from the Hebrew calendar (see spec 0009)
- Torah portion pages computed at build time for all 53 weekly portions, with a route per portion
- Commentary for every Torah portion and an index page listing all 53 portions (see spec 0006)
- Authored Torah portion commentary for several portions, including Va'era and Chayei Sarah
- High Holy Days pages for Pesach, Shavuot, Sukkot, Yom Kippur, Yom Teruah, and their concluding days at /shabbatonim/<slug>

### Changed

- Visual system refresh across all routes, with Hebrew accents made intentional and portion title text kept black
- Exact theme colours from the current site
- Friday service is the evening home ritual, with no Friday morning service
- Service menu labels in plain English for Shabbatonim
- Client side navigation via Astro ClientRouter, with no animation and theme persistence across swaps (see spec 0008)
- Contact form posts in page to the Formspree AJAX endpoint with JSON accept, clears on submit, and shows a tinted confirmation instead of the Formspree thank you page

### Removed

- Cloudflare Web Analytics, replaced by PostHog
- Computed reading section from Torah portion pages
- Computed aliyah table from the Torah portion page
- Debounced sidebar navigation in search

### Fixed

- Font files read from installed packages, so no remote font fetch at build time
- Title spelling corrections, including Vaera to Va'era and chayei-sarai to chayei-sarah
- Broken links and stale page navigation
- Broken Torah portion link and service worker header crash
- Media requests without Accept routed to the media handler
- Scroll margin top fixed on smaller screens, and page scroll prevented while the sidebar is open
- Contact form state fixes, with fields cleared on submit and on back navigation
- Broken home page buttons
- Various service and portion text corrections, including descriptions, grammar, typos, berakah wording, national anthem titles, ritual time, Shemoth reference formatting, and the Lech Lecha, Va'era, and Chayei Sarah notes
