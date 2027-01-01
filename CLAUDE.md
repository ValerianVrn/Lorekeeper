# Lorekeeper

A free web RPG to learn the world's mythologies by playing them: illustrated scenes, choices, duels, items and a card collection.

**Current stage: lots 2b to 2e are built**, and wait for the author to play them (`docs/roadmap.md`). So do the real figures of the constellations, `docs/real-constellations.md`, which are part of lot 2e. What the author corrected in it, `docs/lot-2e-corrections.md`, is to build next. Lot 2f (weapons) is still being designed: build nothing of it. Lot 3 comes after them.

## Key documents

- `intent.md`: what the game is, and its rules
- `spec.md`: lots, formulas, how to make an episode, technical choices, checks, what done means
- `docs/screens.md`: every screen and where each action leads, drawn in `docs/art/mockups/full-path.html`
- `docs/greek-cycles.md`: approved Greek cycles, episodes and abilities
- `docs/art-direction.md`: visual rules, one style per mythology
- `docs/conventions.md`: files and ids
- `GLOSSARY.md`: the project's terms, use them exactly; `content/glossary.md`: names of figures and places
- `docs/roadmap.md`: where the project stands
- `docs/adr/`: decisions and their reasons

To make an episode, use the `make-episode` skill; for a new mythology, `new-mythology`. `docs/archive/` is history: never build from it.

## Rules

- Main events, characters and endings follow the myth. Dialogue and small scenes may be invented; cards may not.
- Player-facing text is written directly in French, kept separate from the code so other languages can be added. Docs, code and commits are in English.
- Never « tu », nor an order to the player, outside the story: menus, settings, hero setup, techniques, abilities, goals and rewards are neutral (« Réduit les dégâts reçus », not « Tu reçois moins de dégâts »). Only the narrator says « tu » (`intent.md`, « Speaking to the player »). This holds for mockups and proposals too.
- Gameplay texts (effects, abilities, habits, states) are a few words with an icon, as in most games, never a sentence: « Double frappe », « Style inconnu ». Only the story has sentences.
- Mobile first.
- All art is drawn in code (SVG and CSS): no image generation, bitmaps, paid assets or tools. One exception: the iPhone icon (ADR 0011).
- Every animation stops under `prefers-reduced-motion` and the in-game setting.
- No AI calls or API keys in the game.
- Until the first release on `main`, only the author plays. A save may start again from nothing: no migration and no example of an older format to write, and no design made poorer to keep a save. Say it in the pull request when a save starts again. `?niveau=12` gives a strong player.
- Creating, changing or deleting an Azure resource always needs the author's confirmation.

## Before showing or merging anything the player sees

This holds for the game, drawings and proposals, in every session. Check each text and screen against this list:

1. No « tu » and no order outside the story
2. Gameplay texts are a few words with an icon, no sentence
3. What is locked or unknown is grey with a padlock
4. A screen says whom or what it is about: a face, a name or an icon
5. A new drawing starts from the real screen of the game, and loses nothing of it
6. The same thing has the same name, icon and colour everywhere, and two things never share one (`GLOSSARY.md`, « Comment jouer »)
7. What the lot changes elsewhere: search the abilities, items and techniques already decided (`docs/greek-cycles.md`, `docs/lot-*.md`) that touch the same rule
8. On a computer too, the screen is composed: it uses the width, nothing is squeezed beside an empty space, and a button is as wide as what it says

When the author corrects something that could happen again, add it here in the same pull request.

## Git flow for this project

This replaces the author's global rule "never merge a PR unless I approve it", for `develop` only (ADR 0007):

- One branch and one small pull request per feature or fix, into `develop`. GitHub deletes the branch once it is merged.
- Agents do not merge. GitHub merges a pull request into `develop` by itself once every required check passes. If it does not, leave the pull request open and say why; never work around it. Never bypass, skip or loosen a check.
- If `develop` is broken, fixing it comes before any other work.
- `main`, releases and tags: only when the author asks. Never force push, rewrite shared history or delete a branch without asking.
- Start from an up-to-date `develop`: `feature/<topic>` or `fix/<topic>`. Never reuse a merged branch.
- Commits: `feat:`, `fix:`, `refactor:`, `test:`, `doc:`, `build:`, `ci:`, `perf:` or `chore:`, lower case, one topic each, each one passing the checks.
- Pull requests follow the template: what changed, how to verify, what remains. Documents and `CHANGELOG.md` change in the same pull request as the behaviour.
- Never delete, skip or loosen a test to make it pass. If a task is much bigger than expected, stop and tell the author.
- At the end of a lot, stop, say what to play and what to judge, and wait for the author.

## Commands

- `npm run check`: everything the `build` check verifies, on one machine (GitHub shares the screens between several, and skips them when only `.md` files or drawings in `docs/` change). Run it before each pull request.
- `npm run dev`: the game on this machine. `npm run format`: fixes the layout of the code.
- `npm test`: rules, automated duels, content. `npm run screens`: the built game in a real browser (`npm run build` first).
- `npm run tune -- greek/01-road-to-athens duel-sciron hard`: searches the numbers of a duel, at five tale levels together.
- `npm run icon`: makes the iPhone icon again, after a change of `docs/art/icon.svg`.
- `npm run docs`: every link and path in the documents exists.

## Hosting

- Azure Static Web App `lorekeeper`, free plan, in the resource group `rg-lorekeeper`, with a budget alert. `main` is the public address, `develop` has its own: https://brave-tree-00dbbaf03-develop.westeurope.5.azurestaticapps.net
- `.github/workflows/deploy.yml` builds and publishes `dist/`. The site's headers are in `public/staticwebapp.config.json`.
- `noindex` stays until the public release.

## Gotchas

- The free plan's traffic is shared with the author's other sites, and it has no more than three preview environments: use only `develop`.
- A pull request that is behind `develop` does not merge by itself: update its branch (`git merge origin/develop`, then push).
- On Windows, run the tests from a path that begins with `C:`, upper case: from `c:`, every test file fails at once.
- Open unfinished work as a draft: a ready pull request merges as soon as `build` passes.
- Auto-merge only applies to pull requests opened from the owner's account. The author merges Dependabot's.
- In cloud sessions, `gh pr` does not work: use `gh api` (REST). Playwright stays at the version whose browser is already installed there, and `ci.yml` names the image of the same version; Safari's engine only runs in the `build` check. Node may be 22 there while `.nvmrc` says 24: the `build` check decides.
- Commits and pull requests are public: no personal information in them.

## Stack

TypeScript, Vite, Preact, Vitest, Playwright; SVG, CSS and the Web Animations API; Azure Static Web Apps. No game engine, no ink (ADR 0008 to 0010).
