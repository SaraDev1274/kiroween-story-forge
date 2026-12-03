# Demo video script — Kiroween Story Forge

- **Target length:** 2:40 (hard limit 3:00). Narration is about 330 words — roughly 2:20 at a calm pace, leaving room for pauses.
- **Recording:** 1920×1080, browser at 100% zoom, bookmarks bar hidden. Record the app from the live URL (or `http://localhost:8000/`).
- **Second window:** an editor or GitHub showing `.kiro/` and `KIRO_USAGE.md`.
- **Before recording:** reload the page so the story area shows the empty state; set language to EN.

| Time | Screen | Narration (English) |
|---|---|---|
| 0:00–0:12 | App just loaded. Hold still for two seconds so the moon, fog, bats and flickering title are visible. | "This is Kiroween Story Forge — a tiny forge for Halloween stories, built with Kiro for the Costume Contest category." |
| 0:12–0:30 | Open the **Setting** select slowly, choose *Ruined Lighthouse*. Then *Black Cat*, *Hourglass*, *Melancholy*. | "A story needs four ingredients: a place you shouldn't be, someone who goes anyway, a thing they shouldn't touch — and a mood. I'll take a ruined lighthouse, a black cat, an hourglass, and melancholy." |
| 0:30–0:52 | Click **Forge story**. Let the paragraphs fade in one by one. Scroll gently to the end of the story. | "Forge. A title and five paragraphs — opening, encounter, discovery, twist, ending — revealed like a storybook page, drop cap included. The twist and the ending follow the mood I picked." |
| 0:52–1:06 | Change **Mood** to *Mischief*, click **Forge story** again. Pause on the last two paragraphs. | "Same lighthouse, same cat, but mischief instead of melancholy — and the story ends very differently." |
| 1:06–1:20 | Click **Surprise me** twice, pausing a second on each result. | "Or let the forge decide. Surprise me picks all four and tells a new tale each time." |
| 1:20–1:36 | Click **日本語**. Show the UI and the story switching. Click **EN**, then **日本語** again. | "It also speaks Japanese. And notice: switching language doesn't reroll — it retells the same story, beat for beat, in the other language." |
| 1:36–1:46 | Click **Copy**; show the button changing to the confirmation. Paste into a plain text editor. | "One click copies the title and the story as plain text." |
| 1:46–1:58 | Show the repo file list: `index.html`, `style.css`, `app.js`. Optionally the Network tab with three requests. | "All of this is three static files. No framework, no build, no network calls, and no AI at runtime — the stories are assembled in the browser." |
| 1:58–2:18 | Open `.kiro/steering/tech.md`, then `.kiro/specs/story-forge/requirements.md`, then `design.md` (DOM contract table), then `tasks.md` with checked boxes. | "Here's how Kiro built it. Steering files hold the rules that never change — three files, no dependencies, purple and orange. The spec holds requirements, a design with a DOM contract and a generator API, and a task list. Kiro CLI read those and wrote the app." |
| 2:18–2:34 | Scroll `design.md` to **Revision 2**, then `tasks.md` task 7. Then show `.kiro/hooks/bilingual-parity.kiro.hook`. | "The first build had flaws, so I revised the spec — not the chat — and Kiro implemented revision two. There's also an agent hook that checks English–Japanese parity whenever the story data is saved." |
| 2:34–2:42 | Open `KIRO_USAGE.md` at the summary table. Cut back to the app with a story on screen. | "Every Kiro run — including the ones that failed — is logged in the repo. Kiroween Story Forge. Go forge something spooky." |

## Narration only (for reading or captions)

This is Kiroween Story Forge — a tiny forge for Halloween stories, built with Kiro for the Costume Contest category.

A story needs four ingredients: a place you shouldn't be, someone who goes anyway, a thing they shouldn't touch — and a mood. I'll take a ruined lighthouse, a black cat, an hourglass, and melancholy.

Forge. A title and five paragraphs — opening, encounter, discovery, twist, ending — revealed like a storybook page, drop cap included. The twist and the ending follow the mood I picked.

Same lighthouse, same cat, but mischief instead of melancholy — and the story ends very differently.

Or let the forge decide. Surprise me picks all four and tells a new tale each time.

It also speaks Japanese. And notice: switching language doesn't reroll — it retells the same story, beat for beat, in the other language.

One click copies the title and the story as plain text.

All of this is three static files. No framework, no build, no network calls, and no AI at runtime — the stories are assembled in the browser.

Here's how Kiro built it. Steering files hold the rules that never change — three files, no dependencies, purple and orange. The spec holds requirements, a design with a DOM contract and a generator API, and a task list. Kiro CLI read those and wrote the app.

The first build had flaws, so I revised the spec — not the chat — and Kiro implemented revision two. There's also an agent hook that checks English–Japanese parity whenever the story data is saved.

Every Kiro run — including the ones that failed — is logged in the repo. Kiroween Story Forge. Go forge something spooky.

## Notes for the recording

- The hook line says the hook *exists*; do not show or claim it firing unless it has actually been run in the Kiro IDE first.
- If the copy step is recorded from `file://`, the confirmation still appears (there is a fallback), but recording from the served URL is safer.
- If the video runs long, cut the 1:06–1:20 "Surprise me" segment first.
