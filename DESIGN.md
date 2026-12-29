# DESIGN.md

**Status:** proposal for the operator's review, 2026-12-11. Governs how martianrover.com looks. Where a component and this file disagree, this file wins and the component is the bug.

This file is adapted from Arcadia's `DESIGN.md` (the Arcadia web app's design system). MartianRover is the studio that makes Arcadia, so the site walks into the same house: the Mars sol sky behind everything, neutral translucent panels the sky shows through, one rust accent, and the "Quiet engineering" type pack. Values come from the approved Mars Mission Control theme on arcadiamissioncontrol.com (`mission-control-site` at commit `fd845e7`, `src/styles/global.css` and `docs/design/mars-mission-control-theme.md`).

The source of truth for values is [`src/styles/tokens.css`](src/styles/tokens.css). This file says what the tokens mean and the rules for using them.

## Studio homepage

The consulting homepage uses a static dusk illustration in both color schemes. Twin rover tracks lead toward the horizon, with the crop positioned to keep them visible on narrow screens. Small paired tread marks introduce section labels. Keep the orbit mark, local fonts and rust accents across the site. The homepage uses full-width sections, open columns, authentic screenshots and compact rectangular actions. The panel and simulated sky patterns below apply to detail pages. Navigation sits over the opening sky on the homepage and on a solid surface elsewhere.

## 1. Five rules

1. **Tokens or nothing.** A component never contains a raw colour, size, duration, shadow or font. It uses a token from `tokens.css`. The exceptions are the sky, stars and ground, which draw procedurally from their own keyframe tables (`src/lib/sol-phase.ts`, `Footer.astro`), and the Rover Rescue game screen (`RoverGame.astro`, `src/lib/rover-rescue/`), which is its own world and looks the same in both schemes. Children play it, so that screen carries no ads and no links out.
2. **Semantic names only.** Components ask for a role (`--color-status-done`, `--space-gap-related`), never a value.
3. **Brand orients, status informs.** Rust means MartianRover. It is never a status colour.
4. **Show before you say.** If a fact can be a shape, a picture or a position, draw it: the app's real icon at home-screen size, its real screenshot in a device frame, releases as a route of stops.
5. **Never colour alone.** Every state has a shape and an accessible name as well as a colour.

## 2. Theming: MartianRover as a portfolio

In Arcadia's model a theme resolves `base (Arcadia) → portfolio → Project`, and a portfolio may set only its accent, tint, mark and name. MartianRover is a portfolio:

| Token | MartianRover |
|---|---|
| `--color-brand-accent` | Rust, unchanged from the Arcadia base: `#c43f16` light, `#ff6a33` dark |
| tint | None. Panels stay neutral so the sky carries the colour |
| mark | Treads in orbit (`RoverMark.astro`, `public/favicon.svg`): a rust Mars (`--color-brand-accent`) crossed by two black rover tracks (`--color-brand-tread`), inside a thin Arcadia-blue orbit (`--color-brand-orbit`), the blue that ties MartianRover to Arcadia Mission Control |
| name | MartianRover, set as a single-color wordmark beside the orbit |

The sky is shared with Arcadia and never themed.

## 3. Semantic tokens

### Colour roles

| Group | Tokens | Use |
|---|---|---|
| surface | `canvas`, `panel`, `raised`, `card`, `sunken`, `bubble` | `canvas` is the fallback behind the sky. `panel` is translucent (80% light, 82% dark) and never blurred, so stars show through. `raised` is near-solid, for the detail page header. `card` is a soft fill inside a panel |
| ink | `primary`, `secondary`, `muted` | Text and glyphs on surfaces |
| line | `subtle`, `control`, `focus`, `bubble` | Hairlines, the edges of form fields (3:1), the blue focus ring |
| status | `done`, `working`, `waiting`, `attention` | State of a release or product. Never brand-tinted |
| brand | `accent`, `accent-ink`, `accent-text`, `accent-soft` | `accent-ink` is text on an accent fill; `accent-text` is accent-coloured text on a panel; `accent-soft` is a low-alpha selected background |
| preview | `dark` | Stand-ins for where an artifact really lives, such as a device bezel. The same in both schemes, used only behind artifacts |

Allowed pairings, each meeting WCAG 2.2 AA in light and dark over the worst-case sky: ink on any surface; `accent-text` on any surface; `accent-ink` on `accent`; status colours as glyphs (3:1) on any surface.

### Status vocabulary

Cut from Arcadia's eight to the three a release log needs:

| Status | Colour | Shape | Word | Motion |
|---|---|---|---|---|
| `done` | green | filled circle | Shipped | none |
| `working` | blue | ring with a moving arc | In progress | slow rotation, stops under reduced motion |
| `waiting` | warm grey | ring with a gap | Planned | none |

Drawn by `StatusGlyph.astro`. The word is always in the accessible name and shown beside the glyph where there is room.

### Type

The Quiet engineering pack, self-hosted as variable woff2 files in `public/fonts`, so the site makes no third-party font requests.

| Family | Token | Job |
|---|---|---|
| Instrument Sans | `--font-display` | Headings, buttons, navigation |
| Public Sans | `--font-text` | Everything read at length (17 px, line height 1.6) |
| JetBrains Mono | `--font-mono` | Eyebrows, dates, versions, status words; uppercase and tracked |

A heading may set one phrase in `--color-brand-accent-text` (`<span class="tone">`), never more than one.

### Space, size and radius

- Space by relationship: `--space-gap-tight`, `-related`, `-group`, `-section`. The section gap between panels is a window onto the sky: don't fill it.
- `--size-target-min` is 44 px; nothing tappable is smaller. `--size-icon-tile` (60 px) is an app icon at home-screen size.
- Radius: `--radius-control` (10), `--radius-card` (20, the panel), `--radius-icon` (the iOS squircle approximation), `--radius-round` for pills.

### Layers

Scene (the sky and stars, fixed canvases behind everything), View (the panels), and a compact header that scrolls with the page. The page ends by landing on the Mars ground, where the rover tracks head off toward the horizon.

### Motion

`--motion-duration-instant` (80 ms), `-quick` (160 ms), `-settle` (320 ms), with `--motion-ease-standard`. The sky runs one sol every ten minutes and continues across pages. Motion animates only `transform`, `opacity` and `filter`. Under `prefers-reduced-motion` there is no twinkle, streak, parallax or spinning arc.

## 4. Page patterns

| Pattern | Where | Rule |
|---|---|---|
| Panel | Every section | One idea per panel: eyebrow, heading, lede, content, buttons |
| App feature | Home, app pages | Real icon, real name, one-line tagline, real screenshot in a device frame, the store link. No placeholder art, ever |
| Idea list | Web projects, services | Two columns of hairline-topped items, no boxes |
| Release route | Home, Releases, app pages | Newest first; each stop is its status glyph; the latest stop is ringed in the accent |
| Card deck | AI concerns | One card on top, two peeking out behind, on the opaque `canvas` surface so stacked cards never show through. The front holds one worry and the back holds the facts and what would help. Each suit has its own shape. Without JavaScript every card lies open |
| Buttons | Anywhere | One primary (rust pill with an arrow) per panel; the rest secondary (outlined) |

## 5. Content rules

- Every claim is real. No invented clients, metrics, testimonials or ratings. If a link isn't known yet, say so ("App Store link coming soon") rather than ship a placeholder.
- Releases are short and user-facing: what changed and why it matters to someone using the product. Arcadia's process notes and essays go to [Field Notes](https://pmark.github.io/arcadia/), where the homepage gets recent titles, dates and links.
- URLs that other systems point at are permanent: `/midi-opener/` and `/midi-opener/privacy_policy.html` are linked from the App Store.

## 6. Accessibility floor

WCAG 2.2 AA contrast in both schemes over the worst-case sky. 44 px targets. Visible focus in `--color-line-focus`, never the accent. Every glyph and mark has an accessible name or is hidden as decoration. Reduced motion honoured. Readable with JavaScript off: a static dusk gradient and a CSS ground replace the canvases. Light and dark are both first-class, with an Auto / Light / Dark switch applied before first paint.

## 7. Where this departs from Arcadia's DESIGN.md

| Arcadia app | This site | Why |
|---|---|---|
| Token build from DTCG JSON with lint | One CSS file of custom properties | A small static site; the roles and names are the same, so moving to the token build later changes no component |
| Eight statuses | Three | A release log only needs shipped, in progress and planned |
| Cards, overlays, Relay, persona insignia | None | Those are control-surface features; this is a studio site |
| Rust only in the base theme | Rust as MartianRover's own accent | MartianRover is the parent studio, so it keeps the base colour |

## 8. Changing the design

A design change edits `tokens.css` and, when meaning changes, this file. If many components change for one design change, a token is missing.
