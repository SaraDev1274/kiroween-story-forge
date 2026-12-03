# Tech: Kiroween Story Forge

## Stack
- Plain **HTML5 + CSS3 + vanilla JavaScript (ES2020)**. Exactly three runtime files: `index.html`, `style.css`, `app.js`.
- **No build step, no package manager, no frameworks, no external requests.** No CDN links, no web fonts,
  no remote images. Decorative art is CSS (gradients, shadows, pseudo-elements), inline SVG, or emoji.
- Must work when opened via `file://` and when served statically (GitHub Pages from the repo root).
  All paths are relative (`./style.css`, `./app.js`). No ES modules (they fail on `file://`); `app.js` is a classic script wrapped in an IIFE with `'use strict'`.

## Fonts
- System font stacks only. Display: `"Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif`.
  UI: `system-ui, -apple-system, "Segoe UI", "Hiragino Sans", "Yu Gothic UI", sans-serif`.

## Design tokens (CSS custom properties on `:root`)
- `--bg-deep: #0d0716`, `--bg-mid: #1a0f2e`, `--purple: #7b2cbf`, `--purple-soft: #c77dff`,
  `--orange: #ff7b00`, `--orange-soft: #ffb347`, `--bone: #f4ecd8`, `--ink: #2a1a3a`.
- Purple and orange are the only accent hues. Body text on dark backgrounds must meet WCAG AA contrast.

## JavaScript conventions
- All content lives in data objects keyed by language (`en`, `ja`). No story text in HTML.
- Story generation is a **pure function**: `(selection, lang, rng) -> { title, paragraphs[] }`. DOM code is separate from generation code.
- The four ingredient lists use stable ids (e.g. `graveyard`, `witch`); the same ids are used across both languages
  so a forged story can be re-rendered in the other language without changing its ingredients.
- Insert text with `textContent`, never `innerHTML` with interpolated strings.
- Clipboard: `navigator.clipboard.writeText` with a `document.execCommand('copy')` textarea fallback (needed on `file://` in some browsers).
- No `localStorage` requirement; the app must work with storage disabled.

## CSS conventions
- Mobile-first, single breakpoint around 720px. Layout with flexbox/grid.
- Animations are CSS-only (`@keyframes`), use `transform`/`opacity`, and are disabled under `prefers-reduced-motion: reduce`.
- Visible `:focus-visible` outlines on every interactive control.

## Accessibility
- Semantic landmarks (`header`, `main`, `footer`), labelled form controls, `lang` attribute on `<html>` updated on language switch.
- Story output region uses `aria-live="polite"`. Decorative elements are `aria-hidden="true"`.

## Verification
- Manual: serve with `python3 -m http.server 8000` and open `http://localhost:8000/`.
- No test framework. A smoke check may load `app.js` in Node with a minimal DOM stub, but no test dependency may be added to the repo.
