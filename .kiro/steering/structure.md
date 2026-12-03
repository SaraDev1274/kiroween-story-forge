# Structure: Kiroween Story Forge

## Repository layout
```
/
├── index.html          # Markup only: landmarks, controls, empty story container
├── style.css           # All styling, design tokens, animations
├── app.js              # Data (ingredients, story fragments, UI strings) + generator + DOM wiring
├── README.md           # Overview, features, how to run, how Kiro was used
├── LICENSE             # MIT
├── KIRO_USAGE.md       # Honest log of how Kiro was used (commands, generated files)
├── WRITEUP.md          # Hackathon write-up draft
├── DEMO_SCRIPT.md      # Demo video script
├── scripts/smoke-check.js   # Dependency-free Node smoke check (not part of the runtime)
├── docs/screenshots/   # Screenshots used by README / write-up
└── .kiro/
    ├── steering/       # product.md, tech.md, structure.md (this file)
    ├── specs/story-forge/   # requirements.md, design.md, tasks.md
    └── hooks/          # Agent hooks
```

The site root is the repo root so GitHub Pages can serve it with no configuration.
Do not add `src/`, `dist/`, `node_modules/`, or `package.json`.

## `app.js` internal order
1. `UI` — UI strings per language.
2. `INGREDIENTS` — the four categories, each a list of `{ id, en, ja }` entries (plus per-ingredient story phrases).
3. `STORY` — story fragment templates per language, grouped by story beat and by mood.
4. Pure helpers — `pick`, `fill`, `forgeStory`.
5. DOM layer — element lookups, `renderControls`, `renderStory`, `applyLanguage`, event handlers, `init`.

## Naming
- Files: lowercase. CSS classes: kebab-case, block-style (`.forge-panel`, `.story-page`, `.btn-primary`).
- JS: `camelCase` functions/variables, `UPPER_SNAKE` for top-level data constants.
- Element ids used by JS are listed in the spec design document and must not be renamed without updating it.

## Rules for changes
- Any feature change starts in `.kiro/specs/story-forge/` (requirements → design → tasks), then code.
- Adding an ingredient means adding it in **both** languages in the same edit.
- Keep the three runtime files dependency-free; if something seems to need a library, simplify the feature instead.
