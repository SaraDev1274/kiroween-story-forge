# Requirements Document

## Introduction

Kiroween Story Forge is a dependency-free static web app that assembles short Halloween stories from four
visitor-chosen ingredients (setting, protagonist, item, mood) and presents them in an atmospheric,
purple-and-orange "haunted storybook" interface. It targets the Kiroween **Costume Contest** category,
so visual polish is a first-class requirement.

## Requirements

### Requirement 1: Choose story ingredients

**User Story:** As a visitor, I want to choose the setting, protagonist, item, and mood of my story, so that the story feels like mine.

#### Acceptance Criteria

1. WHEN the page loads THEN the system SHALL display four labelled select controls: Setting, Protagonist, Item, Mood.
2. THE system SHALL offer at least 6 options for each of Setting, Protagonist, and Item, and at least 4 options for Mood.
3. WHEN the page loads THEN the system SHALL preselect a random valid option in every control.
4. WHEN the visitor changes a control THEN the system SHALL keep that choice until it is changed again or randomized.

### Requirement 2: Randomize ingredients

**User Story:** As a visitor in a hurry, I want one button that picks everything for me, so that I get a story with a single click.

#### Acceptance Criteria

1. WHEN the visitor activates "Surprise me" THEN the system SHALL set all four controls to randomly chosen options.
2. WHEN the visitor activates "Surprise me" THEN the system SHALL immediately forge and display a new story from those options.

### Requirement 3: Forge a structured story

**User Story:** As a visitor, I want a real short story with a beginning, middle, and end, so that it is worth reading and sharing.

#### Acceptance Criteria

1. WHEN the visitor activates "Forge story" THEN the system SHALL display a story consisting of a title and 4 to 5 paragraphs.
2. THE story SHALL follow the beat order: opening (setting), encounter (protagonist), discovery (item), twist, ending.
3. THE story SHALL mention the chosen setting, protagonist, and item, and its twist and ending SHALL reflect the chosen mood.
4. WHEN the visitor forges repeatedly with the same ingredients THEN the system SHALL be able to produce different wording (at least 2 variants per beat).
5. THE displayed story SHALL contain no unresolved template placeholders (e.g. `{setting}`).
6. THE system SHALL generate the story entirely in the browser with no network request.
7. Story content SHALL be eerie but family-friendly: no gore, no real people, no brands.

### Requirement 4: Beautiful story presentation

**User Story:** As a hackathon judge, I want the story to look like a page from a haunted storybook, so that the app is memorable.

#### Acceptance Criteria

1. THE interface SHALL use a dark theme with purple and orange as the only accent hues.
2. THE page SHALL include CSS-only ambient animation (e.g. glowing moon, drifting fog, flickering title, floating bats or embers).
3. WHEN a story is displayed THEN the system SHALL render the title in a display serif style, the first paragraph with a drop cap, and reveal paragraphs with a staggered fade-in.
4. BEFORE any story is forged THE story area SHALL show a themed empty state inviting the visitor to forge.
5. WHEN the user agent requests reduced motion THEN the system SHALL disable non-essential animation.
6. THE layout SHALL be usable from 360px to 1440px viewport width without horizontal scrolling.

### Requirement 5: Copy the story

**User Story:** As a visitor, I want to copy the story, so that I can share it elsewhere.

#### Acceptance Criteria

1. WHEN a story is displayed THEN the system SHALL enable a "Copy" button; BEFORE that the button SHALL be disabled.
2. WHEN the visitor activates "Copy" THEN the system SHALL place the title, a blank line, and the paragraphs separated by blank lines on the clipboard as plain text.
3. WHEN the copy succeeds THEN the system SHALL show a confirmation ("Copied!") for about 2 seconds and then restore the button label.
4. IF the async Clipboard API is unavailable or rejects THEN the system SHALL fall back to a hidden-textarea `execCommand('copy')`, and IF that also fails THEN show a failure message.

### Requirement 6: English / Japanese language switch

**User Story:** As a Japanese or English reader, I want to switch the language, so that I can read the UI and the story in my language.

#### Acceptance Criteria

1. THE system SHALL provide a language toggle with English and Japanese; English SHALL be the default.
2. WHEN the visitor switches language THEN all UI text, control labels, and option labels SHALL change to that language and the current selections SHALL be preserved.
3. WHEN the visitor switches language while a story is displayed THEN the system SHALL re-render the same story (same ingredients and same variant choices) in the new language.
4. WHEN the language changes THEN the system SHALL update the `lang` attribute of the `<html>` element.

### Requirement 7: Static, dependency-free delivery

**User Story:** As the maintainer, I want the app to be three static files, so that it can be published on GitHub Pages as-is.

#### Acceptance Criteria

1. THE runtime SHALL consist of exactly `index.html`, `style.css`, and `app.js` with relative references.
2. THE app SHALL make no external requests (no CDNs, web fonts, remote images, analytics).
3. THE app SHALL work both from `file://` and from a static HTTP server.

### Requirement 8: Accessibility basics

**User Story:** As a keyboard or screen-reader user, I want to operate the forge, so that I am not excluded.

#### Acceptance Criteria

1. Every interactive control SHALL be reachable and operable by keyboard with a visible focus indicator.
2. Every select SHALL have a programmatically associated label.
3. THE story region SHALL be an `aria-live="polite"` region; decorative elements SHALL be hidden from assistive technology.
4. Body text SHALL meet WCAG AA contrast against its background.
