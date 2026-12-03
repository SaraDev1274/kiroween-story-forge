# Design Document

## Overview

A single static page. `index.html` holds structure only, `style.css` carries the whole "costume"
(theme, scene, animation), and `app.js` holds bilingual content data, a pure story generator, and a thin DOM layer.
No build, no dependencies, no network. See steering (`product.md`, `tech.md`, `structure.md`) for standing rules.

## Architecture

```
┌──────────────── index.html ────────────────┐
│ scene (decorative, aria-hidden)            │
│ header: title, tagline, language toggle    │
│ main:                                      │
│   forge panel: 4 selects + 2 buttons       │
│   story page: empty state | story + copy   │
│ footer                                     │
└────────────────────────────────────────────┘
        │ ids                        ▲ textContent
        ▼                            │
┌──────────────── app.js (IIFE) ─────────────┐
│ UI / INGREDIENTS / STORY   (data)          │
│ pick, fill, forgeStory     (pure)          │
│ state, render*, handlers   (DOM)           │
└────────────────────────────────────────────┘
```

## Components and Interfaces

### DOM contract (ids used by `app.js`)

| id | element | purpose |
|---|---|---|
| `lang-en`, `lang-ja` | `button` | language toggle, `aria-pressed` reflects state |
| `title`, `tagline` | heading / `p` | localized header text |
| `select-setting`, `select-protagonist`, `select-item`, `select-mood` | `select` | ingredients |
| `label-setting`, `label-protagonist`, `label-item`, `label-mood` | `label` | localized labels (`for` = select id) |
| `btn-random` | `button` | "Surprise me" |
| `btn-forge` | `button` | "Forge story" (primary) |
| `story` | `article`, `aria-live="polite"` | story container |
| `story-empty` | `p` inside `#story` | empty state text |
| `story-title` | `h2` inside `#story` | story title |
| `story-body` | `div` inside `#story` | receives one `<p>` per paragraph |
| `btn-copy` | `button` | copy, `disabled` until a story exists |
| `copy-status` | `span`, `role="status"` | copy feedback for assistive tech |
| `footer-note` | `p` | localized footer |

### Generator API (pure)

```js
// selection: { setting, protagonist, item, mood }  (ingredient ids)
// seed:      { opening, encounter, discovery, twist, ending, title } (variant indexes)
makeSeed(rng = Math.random) -> seed
forgeStory(selection, seed, lang) -> { title: string, paragraphs: string[] }
storyToPlainText(story) -> string   // title + "\n\n" + paragraphs.join("\n\n")
```

The **seed** makes language switching deterministic: the same `selection` + `seed` rendered in `en` and `ja`
is the same story beat-for-beat (Requirement 6.3). Variant indexes are applied with modulo so both
languages may have different variant counts without breaking.

## Data Models

```js
const INGREDIENTS = {
  setting:     [{ id, label: {en, ja}, phrase: {en, ja}, detail: {en, ja} }, ...], // >= 6
  protagonist: [{ id, label: {en, ja}, phrase: {en, ja} }, ...],                   // >= 6
  item:        [{ id, label: {en, ja}, phrase: {en, ja} }, ...],                   // >= 6
  mood:        [{ id, label: {en, ja} }, ...],                                     // >= 4
};
```

- `label` is the short text for `<option>`; `phrase` is the in-sentence form
  (e.g. label "Graveyard" → phrase "the fog-drowned graveyard"; 「墓地」 → 「霧に沈む墓地」).
  English phrases carry their own article so templates never produce "a old".
- `detail` (setting only) is one sensory sentence used by the opening beat.

#### Revision 2 (after first review of the generated app)

The first build repeated the full phrase in every paragraph ("the storm-battered ruined lighthouse" ×4,
"a cracked hourglass" after it was already introduced), produced ungrammatical titles from labels
("The Night of Ruined Lighthouse"), and used location details that only fit some settings ("iron gate", "hollow root").
Each ingredient therefore gains more forms:

| field | on | purpose | example (en / ja) |
|---|---|---|---|
| `phrase` | all three | first mention, with article | "the storm-battered ruined lighthouse" / 「嵐に打たれた廃灯台」 |
| `short` | all three | later mentions, definite | "the lighthouse", "the cat", "the hourglass" / 「灯台」「黒猫」「砂時計」 |
| `title` | all three | title-case form with article for titles | "the Ruined Lighthouse", "the Black Cat", "the Cracked Hourglass" (ja: same as label) |
| `threshold` | setting | where the protagonist stands in the opening | "at the foot of the spiral stair" / 「螺旋階段の下」 |
| `nook` | setting | where the item is found | "on the highest step, beneath the dead lamp" / 「消えた灯火の真下、いちばん上の段」 |

Template tokens: `{setting}`, `{protagonist}`, `{item}` (first mention — each used exactly once per story, in the
opening / opening / discovery beats respectively), `{place}`, `{hero}`, `{thing}` (the `short` forms, used everywhere else),
`{threshold}`, `{nook}`, `{detail}`. Capitalized variants (`{Hero}`, `{Thing}`) capitalize the first letter (English only).
Title templates use `{settingTitle}`, `{protagonistTitle}`, `{itemTitle}` and must read as natural English
(e.g. "The Black Cat and the Cracked Hourglass", "One Night at the Ruined Lighthouse").
No template may hard-code scenery that belongs to one setting.

```js
const STORY = {
  en: {
    title:     [ "The {Item} of {Setting}" , ... ],     // title templates use dedicated title-case fields
    opening:   [ ...templates ],                        // uses {setting}, {detail}
    encounter: [ ... ],                                 // uses {protagonist}, {setting}
    discovery: [ ... ],                                 // uses {item}, {protagonist}
    twist:   { eerie: [...], whimsical: [...], melancholy: [...], mischief: [...] },
    ending:  { eerie: [...], whimsical: [...], melancholy: [...], mischief: [...] },
  },
  ja: { /* same shape, natively written */ },
};
```

- At least 2 variants per beat (per mood for twist/ending) in each language (Requirement 3.4).
- `fill(template, vars)` replaces `{name}` tokens; an unknown token throws in development and is covered by the smoke check (Requirement 3.5).
- English sentence-initial phrases are capitalized by `fill` via a `{Protagonist}`-style capitalized token variant.

### UI state

```js
const state = { lang: 'en', selection: null, seed: null, story: null };
```

## Behaviour

- `init`: build options, random preselect (Req 1.3), bind events, `applyLanguage('en')`.
- **Forge**: read selects → `seed = makeSeed()` → `story = forgeStory(...)` → `renderStory()`.
- **Surprise me**: randomize selects, then forge (Req 2).
- **Language toggle**: `state.lang = x`; relabel UI and options preserving selected ids; if `state.seed` exists, re-forge with the same selection + seed (Req 6.3); set `document.documentElement.lang`.
- **renderStory**: hide `#story-empty`; set `#story-title`; clear `#story-body` and append `<p>` nodes via `textContent`, each with `style="--i: n"` to stagger the fade-in; restart the animation by toggling a class; enable `#btn-copy`.
- **Copy**: `navigator.clipboard.writeText(text)` → on failure, textarea + `execCommand('copy')` → update button label and `#copy-status` for 2s (Req 5).

## Visual Design

- **Scene** (fixed, behind content, `aria-hidden`): radial night-sky gradient `--bg-deep → --bg-mid`; a glowing orange moon (`box-shadow` pulse);
  twinkling stars (layered `radial-gradient`s); two fog bands drifting horizontally; a few bats (inline SVG or CSS shapes) crossing the sky; rising embers near the bottom.
- **Header**: title in display serif with an orange→purple gradient text fill and a subtle candle-flicker `text-shadow` animation. Language toggle is a pill with two segments at top right.
- **Forge panel**: translucent purple glass card (`backdrop-filter` with solid fallback), 2×2 select grid on desktop, 1 column on mobile. Primary button is orange with a glow; secondary is outlined purple.
- **Story page**: parchment-on-dark card: `--bone` text on deep purple, ornamental border (double line + corner glyphs via pseudo-elements), drop cap on the first paragraph (`::first-letter`, skipped for Japanese via `:lang(ja)`), paragraphs fade/slide in with `animation-delay: calc(var(--i) * 180ms)`.
- **Empty state**: centered muted italic line with a small pumpkin/candle glyph.
- **Motion safety**: `@media (prefers-reduced-motion: reduce)` sets `animation: none` on all ambient and reveal animations.

## Error Handling

- Copy failure on both paths → button shows localized "Copy failed" for 2s; no exception escapes.
- Unknown ingredient id in a select (should not happen) → fall back to the first entry of that category.
- If JavaScript is disabled, a `<noscript>` line explains the forge needs JavaScript.

## Testing Strategy

- **Smoke check (no dependencies):** load `app.js` in Node with a minimal DOM stub (or expose the pure functions on `window.StoryForge`) and assert, for every setting × protagonist × item × mood × language combination: 4–5 paragraphs, non-empty title, no `{`/`}` left in output, chosen phrases present.
- **Manual:** serve with `python3 -m http.server`, verify forge / surprise / language switch (story stays the same story) / copy; check 360px and desktop widths; check reduced motion.
