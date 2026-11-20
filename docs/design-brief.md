# UCOY Temple Website — Design Brief

## Project Overview

The United Congregation of Yisra'Yah website replaces the temple's Google Site with a custom static build. It carries complete service orders, Holy Day materials, Torah portion readings, and commentary that members can rely on from a phone, even with no internet. The site is also displayed on the temple's TV screen during live services so the congregation can follow along.

The core idea is simple: you attend a service or prepare for one at home, and the site gives you the full order with readings, citations, and linked booklets. Everything is organized and connected to everything else. Later, when you want to find that reading or commentary, it is there, tagged and linked, without needing a connection.

The product philosophy is local first and privacy focused. Everything lives on a static site served from Cloudflare Pages. No account, no cloud, no data leaving your browser. The site is installable as a PWA and works completely offline.

The site is built on Astro 7 with TypeScript, hand-written CSS, and a service worker that pre-caches pages, styles, fonts, and PDFs. The current design works but feels provisional. This brief sets the direction for the UI rework (feature 25) so the look becomes intentional rather than inherited.

The redesign draws inspiration from the temple's own identity: clean, modern, and elegant, with Oswald as the primary display font and color reserved for meaning — Hebrew text, passage headings, and congregation cues — rather than decoration.

### Key product constraints

- The site works completely offline on a phone with no internet connection.
- The temple TV screen during live services is a primary display context, not an afterthought.
- No accounts, no sign-in, no cookies. Analytics are privacy-friendly via PostHog with no IP collection.
- All fonts are downloaded at build time and served from the site, never from a third party at runtime.
- The design must serve readers from children to seniors, all in one interface.

## Target Audience

The website is built primarily for temple members who attend services regularly and use the site to follow along, prepare at home, or review material afterward. It should also be useful to one-time attendees who want to understand what the temple does before or after visiting.

### Primary audience characteristics

- **Temple members** who know the service structure and Hebrew terminology. They use the site during services on the TV and at home on their phones.
- **One-time visitors** who may not know the tradition well. The site should remain welcoming and navigable for them without diluting the experience for regular members.
- **All ages** — from children attending family services to seniors who may have less tech literacy. The interface must be easy to navigate with clear labels and ample font sizes.
- **Hebrew literacy** — members cannot read Hebrew script. Any Hebrew on the site appears as transliterations. Hebrew script support is kept in the design for a future feature that may teach members to read Hebrew.

### What they care about

- **Clarity**: they want to find the service order or Holy Day date without hunting.
- **Readability**: text must be large enough for the TV screen and comfortable on a phone.
- **Reliability**: the site must work when the temple's Wi-Fi is slow or unavailable.
- **Familiarity**: the site should feel like the temple, not like a generic website.

## Project Goals

### Primary Goals

**Goal 1: Make the site feel elegant and modern.** The current design works but carries provisional choices from the foundation phase. The rework should settle the look so every page feels cohesive, with Oswald providing strong visual hierarchy and Roboto delivering comfortable reading. Color should appear where it carries meaning, not as decoration.

**Goal 2: Serve the TV display as a first-class context.** The temple TV shows the current service page during live services. Font sizes, contrast, and layout must be legible from a distance while still working on a phone held in one hand. The same page must serve both contexts without a separate TV mode.

**Goal 3: Keep the black sidebar as a defining feature.** The solid black sidebar with white text and a gold marker is the site's visual anchor. It stays, and the rework refines its spacing and internal rhythm rather than replacing it.

**Goal 4: Use color for meaning, not decoration.** Royal Gold marks passage headings and structural accents. Hebrew Red highlights Hebrew text and transliterations. Kosher Blue cues congregation responses and interactive elements. The rest of the site relies on typography, spacing, and contrast for hierarchy.

### Secondary Goals

**Goal 5: Introduce subtle rounding on cards and small elements.** The temple's strict aesthetic calls for square corners, and the brief acknowledges that. However, moderate rounding of 6 to 8 pixels on cards, buttons, and inputs softens the interface just enough to feel approachable without looking casual. Larger panels, the sidebar, and banners keep square corners.

**Goal 6: Balance spacing for comfort without waste.** The current layout is compact and information-dense, which works for service orders where members need to see the full structure. The rework should increase spacing moderately — enough to feel comfortable on a phone, but not so much that the sidebar or service pages feel loose. The sidebar may need tighter spacing to fit its content.

**Goal 7: Give Roboto more presence.** The current body text size works but could be larger. Roboto should carry the reading experience with ample size and line height, while Oswald handles headings, section labels, and navigation. This is the conventional pairing and the one that nearly every site using Oswald follows.

## Design Preferences

### Visual Direction

Clean and modern elegance. The site should feel like a temple resource, not a blog or a SaaS product. Oswald provides the structural voice — strong, condensed headings that command attention without shouting. Roboto delivers the reading experience — wider, comfortable, conventional. Color enters only where it carries liturgical or structural meaning: Hebrew text in red, passage headings in gold, congregation cues in blue. Everything else relies on type, spacing, and contrast.

The design should feel intentional, not minimal for its own sake. Every element exists because the temple needs it.

### Colour Palette

The current three-hue palette stays as the final choice. The ladders are generated from the temple's colors and live in `src/styles/tokens.css`. The rework does not introduce new hues.

- **Background**: near-white in light mode, near-black in dark mode. The neutral black ladder serves both.
- **Surfaces**: slightly elevated dark grays for cards and panels in both modes.
- **Text**: off-black in light mode, off-white in dark mode. Not pure extremes, so the eye rests.
- **Royal Gold**: passage headings (e.g., the Shema English section titles), structural accents, the sidebar marker, and the quiet tint for callouts. Gold fails AA as body text on light backgrounds, so it stays an accent.
- **Hebrew Red**: all Hebrew text, including full Hebrew passages and inline transliterations. This is the primary semantic use of red.
- **Kosher Blue**: congregation response tags, links, buttons, and interactive elements. The current accent role.
- **Semantic colors**: success, warning, and error states use muted tones that pass WCAG AA contrast.

Both light and dark modes are equal priority. The design brief specifies both with equal detail, and every role pairing must pass WCAG 2.1 AA contrast in both modes.

### Typography

Two faces, each doing the job it was designed for:

- **Oswald** (display): headings, section labels, navigation entries, and banners. Oswald is a condensed neo-grotesque sans-serif designed by Vernon Adams in 2011 as a modern take on 19th-century American Gothic typefaces. Its narrow letterforms save horizontal space, which matters on the TV screen. It should not be used for body text, as its compression creates reading fatigue over long passages.
- **Roboto** (body): all body text, service orders, commentary, and descriptions. Roboto should be larger than it currently is to serve both the phone and the TV screen. Its wider proportions make sustained reading comfortable. A modular scale with comfortable line height (1.65 or higher) should govern body sizing.

The original Google Site used Oswald for body text. It worked, but was not ideal. The rework corrects this by giving each font its proper role.

Hebrew script support remains in the design for a future Hebrew learning feature, though members currently cannot read Hebrew. Any Hebrew that appears uses the system fallback until a Hebrew body face is chosen as part of this rework.

### Spacing and Layout

Balanced and comfortable. The rework should increase spacing moderately from the current compact layout:

- Increase card padding and section margins enough to feel breathable on a phone.
- Keep the sidebar spacing tight so its content fits without excessive scrolling.
- Maintain a readable line length of about 68 characters for body text.
- Work within a narrow viewport constraint for phones (400 to 600 pixels wide) while ensuring the TV display at larger widths remains legible.
- Use generous line height on body text to compensate for the TV's viewing distance.

### Corner Style

Mixed approach. The temple's strict aesthetic calls for square corners, and the design respects that on large structural elements:

- **Square corners** (radius 0): the sidebar, page banners, and large content panels. These keep the formal, traditional feel.
- **Moderate rounding** (6 to 8 pixels): cards, buttons, input fields, tags, and small UI elements. This softens the interface enough to feel approachable without looking casual.

The rounding values live as tokens in `src/styles/tokens.css` so the look can be softened or tightened from one line.

### Glassmorphism and Effects

No glassmorphism. The site does not use frosted glass, blur effects, or visual noise. Elegance comes from type, spacing, and restrained color — not from layered transparency.

### Iconography

The site uses its own hand-drawn SVG icon component (`src/components/Icon.astro`): sharp outline icons at a fixed stroke width, drawn in `currentColor`. No icon package, no icon font. Icons should remain clean and minimal, matching the square-corner aesthetic of the sidebar while adapting to the rounded style of card-level elements.

## Design Constraints

The following constraints are non-negotiable and shape every design decision:

- **Offline-first promise**: the site must work completely offline on a phone. This affects image choices, font loading, and asset strategy. Every font is self-hosted; every page is pre-cached by the service worker.
- **TV screen as primary display**: the temple TV shows service pages during live services. Font sizes must be large enough to read from a distance while remaining comfortable on a phone. The same page serves both contexts.
- **No third-party runtime**: no cookies, no sign-in, no external fonts loaded at runtime. Everything is static and self-hosted. Analytics use PostHog with no IP collection and offline event queuing.
- **Phone-first design**: the primary device is a phone, not a desktop. Narrow screens get the most design attention, with the TV as the secondary wide context.
- **Accessibility compliance**: WCAG 2.1 AA contrast is mandatory. All color pairings must pass automated contrast tests in both light and dark modes. Every interactive control must be reachable by keyboard with a visible focus indicator.
- **Hebrew script support**: the design must render Hebrew correctly with proper right-to-left direction, even though members currently read transliterations. A Hebrew body face may be chosen as part of this rework for a future learning feature.
- **Privacy-first**: no personal data collection, no session recording, no tracking cookies. The theme choice lives on the device in `localStorage`, not on a server.

## Reference

- Current design system spec: `docs/specs/0004-design-system-ui-foundation/`
- Design tokens: `src/styles/tokens.css`
- Style guide (provisional): `/style-guide` in a running dev server
- Scope and feature trail: `docs/scope/scope.md`
- UI rework feature: feature 25 in scope, status planned
