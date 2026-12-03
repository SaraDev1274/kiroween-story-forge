# 🎃 Kiroween Story Forge

Pick a setting, a protagonist, an item and a mood — and forge a short Halloween story,
presented like a page from a haunted storybook. English and Japanese. Three static files, zero dependencies.

Built for the **Kiroween** hackathon (category: **Costume Contest**) with [Kiro](https://kiro.dev) steering, specs and the Kiro CLI.

![A forged story in English](docs/screenshots/02-story-en.png)

| Empty state | Japanese | Mobile |
|---|---|---|
| ![Empty state](docs/screenshots/01-empty-state.png) | ![Japanese story](docs/screenshots/03-story-ja.png) | ![Mobile layout](docs/screenshots/04-mobile.png) |

## Features

- **Four ingredients** — 7 settings × 7 protagonists × 7 items × 4 moods (eerie, whimsical, melancholy, mischief).
- **Surprise me** — one click randomizes everything and forges a story.
- **Structured stories** — a title and five paragraphs: opening, encounter, discovery, twist, ending.
  The twist and ending follow the chosen mood; each beat has several variants, so the same ingredients can tell different tales.
- **English / 日本語 toggle** — switches the whole UI and re-renders the *same* story (same ingredients, same variants) in the other language.
- **Copy** — title and story to the clipboard as plain text, with a fallback for browsers without the async Clipboard API.
- **The costume** — night sky, glowing moon, drifting fog, bats and embers, a flickering gradient title, a storybook page with a drop cap and staggered paragraph reveal. All CSS, purple and orange only.
- **Considerate** — keyboard operable, labelled controls, `aria-live` story region, `prefers-reduced-motion` respected, works from 360px wide.
- **No network** — no CDN, no web fonts, no analytics, no AI call at runtime. Stories are assembled in the browser from pre-written, reviewed fragments.

## Run it

No build step.

```sh
# Option 1: just open the file
open index.html            # macOS (or double-click index.html)

# Option 2: any static server
python3 -m http.server 8000
# then visit http://localhost:8000/
```

### Publish on GitHub Pages

The site root is the repository root. In the repository settings, enable **Pages → Deploy from a branch → `main` / `/ (root)`**. Nothing else is required.

### Check it

```sh
node scripts/smoke-check.js
```

Loads `app.js` against a tiny DOM stub and forges every setting × protagonist × item × mood × language × variant
combination (10,976 stories), checking paragraph count, leftover placeholders, and that the chosen ingredients appear. No dependencies.

## Project layout

```
index.html   style.css   app.js      ← the whole app
.kiro/steering/                      ← product.md, tech.md, structure.md
.kiro/specs/story-forge/             ← requirements.md, design.md, tasks.md
.kiro/hooks/                         ← bilingual-parity agent hook
scripts/smoke-check.js               ← dependency-free check
KIRO_USAGE.md  WRITEUP.md  DEMO_SCRIPT.md
```

## How Kiro was used

- **Steering** (`.kiro/steering/`) fixes the standing rules: product tone ("spooky, not gory"), the three-file / no-dependency constraint, design tokens, and file structure.
- **Spec** (`.kiro/specs/story-forge/`) holds EARS-style requirements, a design with the DOM contract and the generator API, and a task list.
- **Kiro CLI** (`kiro-cli chat --no-interactive`) implemented the app from that spec in two passes: the first build, then a "Revision 2" that was added to the spec after reviewing the first build.
- **Agent hook** (`.kiro/hooks/bilingual-parity.kiro.hook`) asks the agent to check English/Japanese parity whenever `app.js` is saved.

What Kiro wrote, what it did not, the exact commands, the failed runs and the manual fixes are all in **[KIRO_USAGE.md](KIRO_USAGE.md)**.

## License

[MIT](LICENSE) © 2026 Sara Select
