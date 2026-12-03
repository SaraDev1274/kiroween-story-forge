# Implementation Plan

- [x] 1. Create the page skeleton in `index.html`
  - Semantic landmarks, decorative scene container (`aria-hidden`), header with title/tagline and language toggle
  - Forge panel with four labelled selects and the two buttons; story article with empty state, title, body, copy button, status
  - Use exactly the ids from the DOM contract in design.md; link `./style.css` and `./app.js` (classic script, end of body); add `<noscript>`
  - _Requirements: 1.1, 5.1, 6.1, 7.1, 7.2, 8.2, 8.3_

- [x] 2. Author bilingual content data in `app.js`
  - [x] 2.1 `UI` strings for `en` and `ja` (title, tagline, labels, buttons, empty state, copy feedback, footer)
    - _Requirements: 6.2_
  - [x] 2.2 `INGREDIENTS`: 6+ settings (with `detail`), 6+ protagonists, 6+ items, 4 moods, each with `label` and `phrase` in both languages
    - _Requirements: 1.2, 3.7_
  - [x] 2.3 `STORY` templates for `en` and `ja`: title, opening, encounter, discovery, and per-mood twist and ending, 2+ variants each
    - Japanese written natively, not as literal translation
    - _Requirements: 3.2, 3.3, 3.4, 3.7_

- [x] 3. Implement the pure generator in `app.js`
  - `pick`, `fill` (throws on unknown token), `makeSeed`, `forgeStory(selection, seed, lang)`, `storyToPlainText`
  - Expose them on `window.StoryForge` for the smoke check
  - _Requirements: 3.1, 3.2, 3.3, 3.5, 3.6, 6.3_

- [x] 4. Implement the DOM layer in `app.js`
  - [x] 4.1 `init`, option rendering, random preselection, Forge and Surprise-me handlers, `renderStory` with staggered paragraphs
    - _Requirements: 1.3, 1.4, 2.1, 2.2, 3.1, 4.3, 4.4_
  - [x] 4.2 Language toggle: relabel everything, preserve selections, re-render the same story from the stored seed, update `<html lang>`
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  - [x] 4.3 Copy with Clipboard API, `execCommand` fallback, and 2-second localized feedback
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [x] 5. Build the costume in `style.css`
  - [x] 5.1 Design tokens, base typography, layout (mobile-first, 720px breakpoint), focus styles
    - _Requirements: 4.1, 4.6, 8.1, 8.4_
  - [x] 5.2 Night scene: sky gradient, stars, glowing moon, fog bands, bats, embers (CSS-only animation)
    - _Requirements: 4.2_
  - [x] 5.3 Forge panel, buttons, select styling; story page with ornamental border, drop cap, staggered reveal, empty state
    - _Requirements: 4.3, 4.4_
  - [x] 5.4 `prefers-reduced-motion` overrides
    - _Requirements: 4.5_

- [x] 7. Revision 2: fixes from the first review (see "Revision 2" in design.md)
  - [x] 7.1 Honor the `hidden` attribute: add `[hidden] { display: none !important; }` so the empty state disappears once a story exists and the copy row is not shown before one exists
    - _Requirements: 4.4, 5.1_
  - [x] 7.2 Add `short`, `title`, `threshold`, `nook` forms to `INGREDIENTS` in both languages and rewrite all `STORY` templates to the Revision 2 token set (first mention once, short forms afterwards, no setting-specific scenery hard-coded in templates, natural titles)
    - _Requirements: 3.2, 3.3, 3.7_
  - [x] 7.3 Japanese copy polish: UI title 「キロウィン・ストーリーフォージ」, forge button 「物語を紡ぐ」, mill is 「廃れた水車小屋」 (not 工場), mood whimsical is 「ふしぎ」; keep Japanese natural, literary, and consistent in tense
    - _Requirements: 6.2_
  - [x] 7.4 Copy feedback restores the label in the *current* language if the language changed during the 2 seconds
    - _Requirements: 5.3, 6.2_
  - [x] 7.5 Add an inline `data:` SVG favicon in `index.html` so no `/favicon.ico` request 404s
    - _Requirements: 7.2_

- [x] 6. Verify
  - [x] 6.1 Smoke-check every ingredient × mood × language combination through `window.StoryForge` (paragraph count, no leftover placeholders, phrases present)
    - Done with `node scripts/smoke-check.js`: 10,976 stories forged, all checks passed
    - _Requirements: 3.1, 3.3, 3.5_
  - [x] 6.2 Serve over local HTTP and confirm the three files load with no external requests
    - Done with `python3 -m http.server` + headless Chrome: only `/`, `/style.css`, `/app.js` requested, no JS errors
    - _Requirements: 7.1, 7.2, 7.3_

- [x] 8. Manual polish after reading generated stories (done by hand, outside Kiro)
  - Capitalize the first letter of titles; fix one English template that produced "arrived at at …"
  - Normalize Japanese `threshold` (ends with に) and `nook` (bare noun phrase) so particles join correctly
  - Raise muted text (empty state, footer) to AA contrast; size the Japanese title so it does not wrap mid-word
  - _Requirements: 3.3, 4.6, 6.2, 8.4_
