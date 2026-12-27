# Design: Lorekeeper

> **Outdated.** Describes the first design. Do not build or produce content from it. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

Status: **v0.3**, 2026-12-23 (rules, release process and build order settled). Implements the requirements in `intent.md`. Content rules live in `docs/conventions.md`, terms in `GLOSSARY.md` and decisions in `docs/adr/`; this document covers the application.

## 1. Goals and constraints

From `intent.md`, the constraints that shape the design:

| Constraint | Design consequence |
|---|---|
| Static web app, no server, no AI at runtime | Everything is built ahead of time: compiled stories and codex as static files; art is code (SVG components) |
| Free, no image generation | All art drawn in SVG + CSS: character rigs, scene backgrounds, ornaments (see `docs/art-direction.md`) |
| Mobile and desktop | Mobile-first layout, portrait first; touch targets ≥ 44 px |
| English and French, switchable any time | All UI strings and content per language; the story engine can switch language mid-episode |
| Saves stay in the browser | Versioned save schema in `localStorage`, export/import as a file |
| One episode at a time, added over years | Episodes are data, loaded by manifest; adding one needs no code change |
| Accuracy first | Fact-check, QA and the author's sign-off are required for release; the build enforces it |
| Works offline once loaded | Service worker caches the app shell and played episodes |

## 2. Architecture overview

```
 content/ (ink, md, json)          src/art/ (SVG components)
        │                                 │
        ▼   build: compile + validate     ▼   bundled by Vite (code-split per mythology)
  public/data/                       art chunks: themes, rigs, scenes
   manifest.json
   episodes/<id>.<lang>.json (ink)
   codex/<id>.<lang>.json
   relics.json, titles.json
        │
        ▼  fetched at runtime
 ┌──────────────────────── Browser app ────────────────────────┐
 │  UI (Preact components, screens)                            │
 │     ▲ renders            │ user actions                     │
 │  App state (signals) ◄───┴─► Game rules (stats, Lore,       │
 │     ▲                          titles, unlocks, checks)     │
 │     │                            ▲                          │
 │  Story runtime (inkjs wrapper + tag parser) ── Save store   │
 │                                         (localStorage)      │
 └─────────────────────────────────────────────────────────────┘
```

Three layers, kept separate so they can be tested alone:

1. **Content pipeline** (Node scripts, build time): turns `content/` into validated JSON.
2. **Core** (pure TypeScript, no DOM): story runtime, game rules, save store. Fully unit-testable.
3. **UI** (Preact): screens and components that read state and send actions.

## 3. Technology choices

| Area | Choice | Why | Alternatives considered |
|---|---|---|---|
| Language | TypeScript (strict) | Safety on save schema and tag parsing | — |
| Build | Vite | Fast, simple static output | — |
| Narrative | ink + inkjs 2.x | Made for branching dialog; variables for stats; tags for our metadata. `inkjs/full` includes the compiler, so the build needs no external tool | Custom JSON (more work, worse authoring); Yarn Spinner |
| UI | Preact + @preact/signals | Small (≈ 4 kB), component model, simple state | Svelte; vanilla TS (more boilerplate) |
| Styling | Plain CSS with custom properties (design tokens), one theme per mythology | No dependency; theming by swapping variables | Tailwind |
| Tests | Vitest (core), Playwright (a few end-to-end flows on phone and desktop viewports) | Standard with Vite | — |
| Offline | vite-plugin-pwa (Workbox) | Service worker and manifest with little code | Hand-written service worker |
| Hosting | GitHub Pages, public repository | Free, CI from Git, branch protection included | Azure Static Web Apps, Netlify |

The displayed game title is defined in one place, so renaming the game is a one-line change.

## 4. Content pipeline (build time)

Script: `npm run content` (also run by `npm run build`).

1. **Discover** episodes from `content/<mythology>/<NN-id>/`.
2. **Compile ink**: `episode.en.ink` and `episode.fr.ink` with `content/globals.ink`, using the inkjs compiler → `public/data/episodes/<id>.<lang>.json`. Any compile error is a validation error.
3. **Validate** (shared with the episode-qa skill, in `tools/validate/`):
   - EN/FR structural parity (knots, choices, tags, logic)
   - all tags well-formed and ids known (backgrounds, characters, expressions, speakers, relics, lore, questions), checked against the art registry
   - path exploration: every path reaches `END`, stat checks rejoin and can be both passed and failed, each episode's rewards total exactly 100 Lore
   - errors are warnings for a draft, and fail the build for an episode that has a `release.json`
4. **Codex**: `codex.<lang>.md` (front matter + Markdown) → `public/data/codex/<id>.<lang>.json` (pre-rendered HTML, sanitized).
5. **Relics**: merge all `relics.json` → `public/data/relics.json`.
6. **Manifest**: `public/data/manifest.json` listing mythologies, storytellers, episodes, unlock rules, content notes, reward ids with their Lore values, the script fingerprint of each episode, and which episodes are **released**. Drafts can be played in dev mode and are left out of production.
7. **Art registry check**: every `# bg:` and `# show:` id in the ink exists in `src/art/registry.ts` (see §9).

### Release and sign-off

`npm run release -- <episode-id>` is run **only by the author**. It writes `release.json`: author name, date, content fingerprint, and whether QA warnings were accepted.

- The **content fingerprint** is a hash of the player-facing files: both ink files, both codex files, `relics.json` and `art.md`.
- `factcheck.md` and `qa-report.md` each record the fingerprint they checked. The command refuses unless both match the current content, fact-check says PASS, and QA says PASS (or PASS WITH WARNINGS, explicitly accepted).
- If the content changes, the fingerprint in `release.json` no longer matches and the build fails until the episode is checked and signed off again.

## 5. Story runtime

`src/core/story/` wraps inkjs so the rest of the app never touches ink directly.

```ts
interface StoryRuntime {
  load(episodeId: string, lang: Lang, saved?: string): Promise<void>;
  next(): StoryStep;              // advances to the next line or choice point
  choose(index: number): void;
  switchLanguage(lang: Lang): Promise<void>;  // reloads the other JSON, restores state
  saveState(): string;            // ink state JSON, as it was before the current line
}

type StoryStep =
  | { kind: 'line'; text: string; speaker: SpeakerId; tags: ParsedTags }
  | { kind: 'choices'; options: ChoiceOption[]; tags: ParsedTags }
  | { kind: 'end' };
```

- **Tag parser** turns `# lore: crane-dance 5` etc. into typed events (`SceneStart`, `SetBackground`, `ShowCharacter`, `SetExpression`, `HideCharacter`, `StatChange`, `Check`, `LoreGain`, `Question`, `RelicGained`, `Rewind`). The UI reacts to events (backgrounds, characters, expressions, animations); game rules apply them.
- **Stats** live in ink variables (`courage`, `cunning`, `wisdom`) and are the truth during a run. They start at 0, plus the carried relic's bonus, and are not kept afterwards. The runtime separately tracks points *earned* from `# stat:` tags, to decide the approach.
- **Lore** has no ink variable. `# lore:` tags announce a reward id; the save records it (`docs/adr/0003-lore-is-a-set-of-things-learned.md`).
- **Language switch**: ink's state JSON contains the text and choices already on screen, so restoring it in the other language would leave them untranslated. The runtime therefore takes a snapshot *before* each line, loads the other language's JSON, restores the snapshot and replays the line without applying its rewards twice. This works because EN and FR files share the same structure.

## 6. Game rules

`src/core/rules/`, pure functions:

- **Stats**: start at 0 in every episode. One carried relic adds +1; it can come from any mythology but not from the episode being played.
- **Approach**: at the end of a run, the stat with the most points earned in that run, ignoring the relic bonus. In a tie, the tied stat raised most recently wins.
- **Lore**: the sum of the values of all distinct reward ids found (completion, questions, discoveries). Each episode is worth 100.
- **Titles**: `Listener` 0, `Apprentice` 50, `Teller` 200, `Keeper of Tales` 350, in `public/data/titles.json`. The highest title reached is saved and never lost.
- **Replays**: every question is asked again; a reward already found adds nothing.
- **Progress** per episode: Lore out of 100 and approaches finished out of 3. No combined percentage.
- **Unlocks**: storytellers are always open. An episode requires the previous one in its mythology: `{ "episode": "02-perseus", "requires": { "completed": "01-theseus-minotaur" } }`. A bonus page requires Lore earned in its own episode.

## 7. Save system

`localStorage` key `lorekeeper.save.v1`, JSON, written after each choice and at scene changes.

```ts
interface SaveV1 {
  version: 1;
  createdAt: string; updatedAt: string;
  settings: { lang: 'en' | 'fr'; reducedMotion: boolean };
  highestTitle: TitleId;
  episodes: Record<EpisodeId, {
    completed: boolean;
    found: string[];                    // reward ids; Lore is computed from them
    approaches: Stat[];                 // approaches finished
  }>;
  relics: RelicId[];
  inProgress?: {
    episodeId: EpisodeId;
    scriptFingerprint: string;           // hash of both ink files
    inkState: string;                    // snapshot before the current line
    stage: StageState;                   // background and characters on stage
    earned: Record<Stat, number>; lastRaised?: Stat;
    carriedRelic?: RelicId;
  };
}
```

- Total Lore and unlocked codex pages are computed, not stored.
- **Script changed since the save**: if `scriptFingerprint` no longer matches, the player restarts that episode with a short notice. Lore, relics, approaches and codex entries are kept.
- Migrations: `migrate(save)` steps from vN to vN+1, tested.
- **Export / import** as a `.json` file in Settings (protects against cleared browser data; Safari can erase a site's data after about a week without a visit).
- If `localStorage` is unavailable, the game runs with an in-memory save and shows a warning.

## 8. Screens and navigation

| Screen | Content |
|---|---|
| **Title** | Continue / New game / Language / Settings |
| **Hub** | The gathering place: storytellers as tappable figures, player title and Lore, buttons to Codex and Relics. Tapping a storyteller opens their intro line and list of tales: locked / available / completed, with Lore out of 100 and approaches out of 3, and any content note before starting |
| **Episode player** | Full-bleed illustration, dialog box (speaker name, text, tap to continue), choices as large buttons with a small stat icon when relevant; top bar with stats, Lore, menu |
| **Codex** | By mythology → entries → bonus pages (locked pages show the Lore needed in that episode) |
| **Relics** | Card collection, card detail with codex link |
| **Settings** | Language, reduced motion, export/import save, reset |

After the MVP: gallery, relic-carrying screen, mastery tracks and text speed.

Routing: hash-based (`#/hub`, `#/play/01-theseus-minotaur`) so it works on any static host.

### Episode player layout

- **Desktop (landscape)**: as in the mockups: top bar (64 px), scene on the left (760×600 at the 1280×720 reference, scaled to the window), text panel on the right (storyteller line, speaker, dialog, 3 choices at the bottom).
- **Phone (portrait)**: top bar condensed, scene on top (~50% of the height, characters cropped to head and shoulders), text panel below, choices stacked. To be mocked up first (milestone 1).
- Feedback: stat gains and Lore pop briefly near the top bar; `# rewind` shows a storyteller overlay with a short rewind animation; `# check` shows the stat icon and success/fail result.
- Accessibility: all text real text (no text in images), "show full line" on tap, `prefers-reduced-motion` respected, contrast AA, an accessible description for each scene from the episode's `art.md`.

The visual design is decided: see `docs/art-direction.md` and the mockups in `docs/art/mockups/`.

## 9. Art system

All art is Preact components rendering SVG. No image files.

### Themes

`src/art/themes/<mythology>.ts` exports design tokens (palette, display font, UI colours, button style) from `docs/art-direction.md`. The tale screen reads the theme of the current mythology, so the layout code is shared and only tokens and ornaments change. Themes are applied as CSS custom properties on the screen root. Font files (free licences, from Google Fonts) are bundled with the game, never loaded from Google: offline play needs them, and players' IP addresses are not sent to a third party.

### Character rigs

`src/art/characters/<id>.tsx`, one per character, following the rig spec in `docs/art-direction.md`:

```ts
type Expression = 'neutral' | 'worried' | 'determined' | 'surprised';
interface RigProps { expression: Expression; talking: boolean; mirrored?: boolean }
```

- Each rig keeps an expression table (brow paths, eye openness, mouth path) and draws everything else once.
- Breathing, blinking and the talking mouth are CSS animations on classes, disabled under `prefers-reduced-motion: reduce` and by the in-game setting.
- `talking` is set by the player when the current line's `# speaker:` is that character.
- The mockup rigs (`docs/art/mockups/Theseus.dc.html`, `Ariadne`, `Thor`, `Isis`, `Setanta`) are the reference drawings: port their SVG paths and expression tables as they are.

### Scenes

`src/art/scenes/<mythology>/<id>.tsx`: one component per background, drawn in layers:

1. **Back**: sky or wall, architecture, scenery
2. **Characters**: up to 2–3 rig slots (`left`, `center`, `right`)
3. **Front**: foreground props (table, frame elements that overlap characters)
4. **Overlays**: light (torch, fire, sun), grain, vignette or vase sheen, ornamental frame

Shared ornaments live in `src/art/ornaments/<mythology>/` (meander, tongue band, serpent band, block band, kheker frieze, knotwork, triskele…) so scenes stay consistent.

### Registry

`src/art/registry.ts` maps ids used in ink to components: backgrounds (`knossos-night`, `utgard-hall`…) and characters (`theseus`, `ariadne`…). The content build fails on an unknown id. Art for a mythology is code-split so a player only loads what the current tale needs.

### Performance

- Grain and noise filters are rendered once per scene layer, not per frame; on low-end phones, overlays fall back to plain gradients (detected by a quick frame-time check).
- Animations use `transform` and `opacity` only.

## 10. Internationalization

- UI strings: `src/i18n/en.json`, `fr.json`; a missing key fails the build.
- Content: per-language ink and codex; names from `content/glossary.md`.
- Language detected from the browser on first launch, changeable any time, including mid-episode.

## 11. Project structure

```
Lorekeeper/
  CLAUDE.md  GLOSSARY.md  intent.md  design.md
  docs/conventions.md  docs/art-direction.md  docs/adr/
  docs/art/mockups/          # design canvas sources (reference drawings, not shipped)
  .claude/skills/            # content pipeline skills
  content/                   # authored content (see conventions)
  public/                    # static files; public/data is generated
  src/
    core/story/              # inkjs wrapper, tag parser
    core/rules/              # stats, lore, titles, unlocks, completion
    core/save/               # save store, migrations
    ui/screens/  ui/components/
    art/themes/  art/characters/  art/scenes/  art/ornaments/  art/registry.ts
    i18n/
    main.tsx
  tools/
    build-content.ts         # pipeline entry
    validate/                # parity, tags, path explorer (also used by episode-qa)
  tests/                     # vitest unit + playwright e2e
```

## 12. Testing strategy

| Level | What | Tool |
|---|---|---|
| Content | Compile, parity, tags, all paths reach END, checks passable and failable, 100 Lore per episode, release fingerprints | `tools/validate` (in build and CI) |
| Unit | Tag parser, rules, save migrations, language switch restoring state, every rig renders every expression | Vitest |
| Visual | Screenshot of each scene and rig expression, reviewed by eye; automated comparison after the MVP | Playwright screenshots |
| End-to-end | New game → play episode 1 with one approach → codex unlocked → reload → progress kept; on phone and desktop viewports | Playwright |
| Manual | Fact-check and reading review per episode | `myth-fact-check` skill + human |

CI (GitHub Actions): lint, typecheck, unit tests, content build with validation, e2e, then deploy `main` to GitHub Pages.

## 13. Milestones

1. **Phone mockup** of the tale screen.
2. **One complete scene**: `ariadne` from episode 1, in EN and FR, on phone and desktop, with the Theseus and Ariadne rigs, a choice, a check, a rewind, language switch and saving. Includes the project skeleton (Vite, Preact, routing, i18n, CI) and the first version of the runtime and content build. Its art is already mocked up. **Nothing else is written until this scene feels right to play.**
3. **Rules and pipeline**: remaining rules (Lore, titles, approaches, unlocks), full validation, codex build, release command.
4. **Rest of episode 1**: script, codex and French via the skills, remaining rigs and Greek scenes.
5. **Other screens**: title, hub, codex, relics, settings.
6. **Polish**: motion and reduced-motion pass, offline, accessibility pass.
7. **Release MVP**: fact-check, QA, sign-off, deploy.

## 14. Open decisions

- Final game title, before any public announcement
- Tuning of titles and check thresholds after playtesting episode 1
