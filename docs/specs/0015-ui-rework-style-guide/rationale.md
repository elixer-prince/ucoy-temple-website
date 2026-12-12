# 0015. UI rework and style guide revamp

## Context

The site now has a shared token system, reusable Astro components, light and dark themes, and an existing style guide. It serves long service and Holy Day materials to members who often read on phones, including when offline. The current feature plan schedules a site wide visual pass after the content features land and folds the Hebrew font decision into that work.

The requested outcome is greater visual cohesion and improved readability, with a modest review of body text size. The temple's current Google Sites page is the visual reference, but its CSS is not available. The project already records the exact palette values, local font setup, accessibility checks, indexing rules, and offline behavior that a visual change must preserve.

## Options considered

### Option 1: Incremental refresh on the current design system

Keep the palette, Astro shell, token architecture, and shared components. Refine their visual roles and typography, use the Shabbat morning service as the first proof, then extend the result across the site.

**Pros**:

- Preserves the recognizable colors, routes, and interactions members already use.
- Builds on existing contrast, literal scan, and offline checks rather than creating a parallel system.
- Allows the phone reading path to be checked before applying changes everywhere.

**Cons**:

- Exact palette values limit the available visual range and require careful role assignments.
- Existing components and page order constrain how far the appearance can move from the current structure.

### Option 2: Replace the visual system and component approach

Choose a substantially new visual identity and adopt a new component or styling framework across the site.

**Pros**:

- Gives the design more freedom and could provide a new set of ready made components.
- Can establish a different visual language without carrying forward current component assumptions.

**Cons**:

- Conflicts with the request to retain the exact palette and recognizable temple identity.
- Adds migration and verification work to a static site whose existing system already supports the required pages and modes.
- A framework or remote asset dependency risks increasing payload and complicating offline behavior.

### Option 3: Make isolated visual patches

Leave the shared system mostly as it is and adjust a few pages or rebuild only the style guide.

**Pros**:

- Has the smallest initial implementation cost.
- Limits the number of pages that need to be reviewed at once.

**Cons**:

- Does not provide a cohesive appearance across the full site.
- Leaves the style guide out of step with pages that were not individually adjusted.

## Rationale

An incremental refresh is the best fit because the work is visual rather than a new product capability. The existing token roles, shared components, and contrast tests already provide the right place to refine color use, type scale, and spacing. Keeping them avoids a second design system and preserves route, theme, and offline behavior while the representative service page establishes the reading direction.

The user's exact palette and temple identity preferences rule out a wholesale rebrand. The current `Roboto` and `Oswald` files contain Latin subsets, so Hebrew currently uses a device supplied fallback. The user confirmed the current rendering works well, making a new font and its added download and verification cost unnecessary for this pass. Screenshots and temple approved assets remain inputs for the visual implementation, not reasons to recreate the old site's inaccessible CSS.
