# Kiroween Story Forge — write-up (draft for Devpost)

- **Category:** Costume Contest
- **Repository:** https://github.com/SaraDev1274/kiroween-story-forge
- **Live demo:** https://saradev1274.github.io/kiroween-story-forge/
- **Demo video:** https://www.youtube.com/watch?v=ymyy84eiISY

## Inspiration

Halloween stories are mostly the same four ingredients shuffled: a place you should not be, someone who goes
anyway, a thing they should not touch, and a mood. I wanted a tiny forge where you pick those four and get a
real little story back — and I wanted the page itself to wear the costume: night sky, moon, fog, a storybook page.

## What it does

Kiroween Story Forge is a static web page. You choose a **setting**, **protagonist**, **item** and **mood**
(or press **Surprise me**), press **Forge story**, and get a titled five-paragraph short story: opening,
encounter, discovery, twist, ending. The twist and ending change with the mood — the same lighthouse and
the same black cat can end eerie, whimsical, melancholy or mischievous.

- 7 settings × 7 protagonists × 7 items × 4 moods, with several variants per story beat.
- English / Japanese toggle that re-tells the **same** story in the other language rather than rolling a new one.
- One-click copy.
- No backend, no dependencies, no network requests, and no AI call at runtime: the stories are assembled in
  the browser from pre-written fragments. The footer says so.

## How I built it with Kiro

I used Kiro through the **Kiro CLI** (`kiro-cli 3.5.0`), driving it from the terminal in non-interactive mode,
with the project's rules and plan living in `.kiro/`. The full, unedited account — commands, session ids,
failed runs, and what was *not* done by Kiro — is in [`KIRO_USAGE.md`](KIRO_USAGE.md). The short version:

### Steering: the rules that never change

Three files in `.kiro/steering/`:

- `product.md` — who it is for (a judge with three minutes), the tone rule ("spooky, not gory"), and an
  honesty rule: the UI must not pretend the stories are AI-generated at runtime.
- `tech.md` — exactly three runtime files, no build, no external requests, no ES modules (so it works from
  `file://`), the purple/orange design tokens, `textContent` only, reduced-motion support.
- `structure.md` — file layout, the internal order of `app.js`, and "adding an ingredient means adding it in
  both languages in the same edit".

These paid off immediately. I never had to say "no frameworks" or "no CDN fonts" in a prompt; the first build
came back as three dependency-free files with the right tokens, a classic script in an IIFE, and system font stacks.

### Spec: requirements → design → tasks

`.kiro/specs/story-forge/` contains:

- `requirements.md` — eight requirements with EARS-style acceptance criteria (e.g. *"WHEN the visitor switches
  language while a story is displayed THEN the system SHALL re-render the same story in the new language"*).
- `design.md` — the part that mattered most: a **DOM contract** (a table of element ids), a **pure generator
  API** (`forgeStory(selection, seed, lang)`), the data model for bilingual ingredients, and the visual design.
- `tasks.md` — numbered tasks, each traced back to requirement numbers.

I wrote the steering and spec documents myself with the help of an AI coding assistant, in Kiro's formats,
and then handed implementation to Kiro. One prompt — "read the steering and the spec, implement tasks 1–5" —
produced `index.html`, `style.css` (815 lines of night scene, glass panel and storybook page) and `app.js`
(bilingual data, generator, DOM layer). Kiro checked the tasks off in `tasks.md` itself. That output is
committed untouched so it can be inspected.

The "seed" idea in the design is my favourite example of the spec earning its keep. Because the design says a
story is `selection + seed` and that both languages index their variants by the same seed, the language toggle
re-tells the same story beat-for-beat. Kiro implemented it correctly the first time, because the requirement and
the mechanism were both written down.

### Spec-driven iteration instead of prompt ping-pong

The first build was not perfect. A scripted browser pass and a read-through found that the `hidden` attribute
was being overridden (the empty-state line sat above the story), titles came out as "The Night of Ruined
Lighthouse", every paragraph repeated "the storm-battered ruined lighthouse", and some templates mentioned an
"iron gate" in a forest.

Instead of chatting fixes one at a time, I changed the **spec**: a "Revision 2" section in `design.md`
introducing `short`, `title`, `threshold` and `nook` forms for each ingredient and a stricter token set, plus a
new task 7 in `tasks.md`. Then one more Kiro run: "implement task 7". Kiro rewrote the data and every story
template in both languages, added the `[hidden]` rule and an inline favicon. The spec now explains *why* the
data model looks the way it does, which a chat log never would.

### Hooks

`.kiro/hooks/bilingual-parity.kiro.hook` is an agent hook for the weak point of a bilingual template project:
when `app.js` is saved, it asks the agent to verify that every UI string, ingredient and template exists in
both languages, that every beat has at least two variants, that no template uses an undefined placeholder, and
that new text keeps the "spooky, not gory" tone from steering.

Honest status: the hook is defined in the repository but has **not been exercised yet** — this build was done
entirely with the CLI, and I have not opened the project in the Kiro IDE to watch it fire. In the meantime the
same class of mistake is caught by `scripts/smoke-check.js`.

### What I did by hand

After the second Kiro run I still fixed about fifty lines by hand: capitalizing titles, one "arrived at at",
Japanese particles that did not join cleanly with location fragments, text contrast for the empty state, and
the size of the Japanese title. Those are listed as task 8 in `tasks.md` and in `KIRO_USAGE.md`.

## Challenges

- **Non-interactive permissions.** My first run trusted the wrong tool names, so Kiro could read but not
  write, and printed the code to the terminal instead. I discarded that output, fixed the flag
  (`--trust-tools=read,write`) and re-ran so that the files in the repo are the ones Kiro actually wrote.
  I deliberately did not use `--trust-all-tools`: read and write were all this job needed.
- **Throttling.** Two runs in a row failed with a service throttling error before a third went through.
- **Templates across two languages.** English needs articles and capitalization ("a cracked hourglass" first,
  "the hourglass" later, "The hourglass" at sentence start); Japanese needs fragments that end in the right
  particle. Getting one set of tokens to serve both took the Revision 2 redesign plus hand polish.

## Accomplishments

- A page that looks finished with zero dependencies: three files, about 1,800 lines, no network requests.
- A language toggle that preserves the story instead of rerolling it.
- A verification loop that does not need a framework: 10,976 generated stories checked by a dependency-free
  script, plus a scripted headless-browser pass for forge / copy / language / mobile width.

## What I learned

- **Put constraints in steering, not in prompts.** Negative rules ("no CDN", "no modules") are exactly what gets
  forgotten in a prompt and exactly what steering keeps.
- **A DOM contract table is cheap and powerful.** Generated HTML and JS agreed on all ids on the first try.
- **When the output is wrong, fix the spec, then regenerate.** It keeps the reasoning in the repository and
  makes the second run much more precise than a list of complaints would.
- **Generated prose still needs a reader.** Automated checks proved there were no broken placeholders; only
  reading the stories found "arrived at at".
- **Keep the provenance clean.** Committing Kiro's output before touching it made it easy to say truthfully
  which lines came from where.

## What's next

- Open the project in the Kiro IDE and run the bilingual-parity hook for real.
- More ingredients and a third variant for each mood's twist and ending.
- A shareable link that encodes `selection + seed`, so a forged story can be sent to a friend.

## Built with

HTML, CSS, vanilla JavaScript, Kiro (steering, specs, Kiro CLI), GitHub Pages.
