# Design

Source: the temple service screenshots in `reference-images/`.

## Character

The site should feel like a clear temple bulletin. The screenshots use a dark frame, bright temple colors, and a long white reading surface. Keep the service order easy to follow, with strong headings, familiar links, and generous room around the text.

Use the existing Royal Gold, Hebrew Red, Kosher Blue, and neutral palette. Keep every palette value in `src/styles/tokens.css` unchanged. The palette roles may give each color a clearer job.

## Build mandate

Use Roboto for body text and Oswald for display text. Keep the device supplied Hebrew fallback. A reading column should stay near 70 characters wide, and body text should be comfortable on a phone.

Use existing local temple images only. The supplied screenshots guide the design, but they are not replacement brand artwork. The current blue menorah marks stay because the Kosher Blue ladder is unchanged. The social card uses the revised dark surface and muted text values from the existing ladders. Do not add a remote image, a new font, or an unapproved graphic.

Keep the current routes, page order, content order, theme switch, and page behavior. Apply the visual system to the Shabbat morning service first, then to the other routes and the style guide.

## Responsive behavior

The mobile header and menu remain available at narrow widths. Keep controls easy to reach, let long titles wrap, and prevent horizontal overflow at 320 pixels. Long form text uses a narrow measure on desktop and the available width on a phone.

## Token source

Visual values live in `src/styles/tokens.css`. Page and component styles use named roles and token families, not raw colors or ladder steps.
