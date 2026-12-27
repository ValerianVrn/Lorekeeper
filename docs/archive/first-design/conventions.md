# Content conventions

> **Outdated.** Describes the first design. Do not build or produce content from it. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

Shared rules for all episode content. Terms are defined in `GLOSSARY.md`. Every skill in `.claude/skills/` follows this file. Change it here, not in the skills.

## Folder layout

```
content/
  glossary.md                 # EN/FR names of all figures, places, objects
  <mythology>/                # greek | norse | egyptian | celtic
    storyteller.md            # who tells this mythology's tales, voice, EN/FR
    <NN-episode-id>/          # e.g. 01-theseus-minotaur
      research.md             # myth-research
      episode.en.ink          # episode-writer
      episode.fr.ink          # episode-translator
      factcheck.md            # myth-fact-check
      sources.md              # myth-fact-check
      art.md                  # scene-art: scenes, backgrounds, characters, descriptions
      codex.en.md             # codex-writer
      codex.fr.md             # codex-writer / episode-translator
      relics.json             # codex-writer
      qa-report.md            # episode-qa
      release.json            # sign-off, written only by the author's release command
```

Art lives in code, not in `content/` (see `design.md` §9 and `docs/art-direction.md`):

```
src/art/
  themes/<mythology>.ts       # palette, fonts, UI tokens
  characters/<id>.tsx         # one rig per character (id = glossary id)
  scenes/<mythology>/<id>.tsx # one component per background
  ornaments/<mythology>/      # shared borders and motifs
  registry.ts                 # ids used in ink -> components
```

## Ids

- Mythologies: `greek`, `norse`, `egyptian`, `celtic`.
- Episodes: `NN-kebab-name`, numbered in the storyteller's tale order.
- Lore discoveries, questions, relics: `kebab-case`, unique within the episode (e.g. `daedalus-built-it`, `ariadne-thread`).
- Backgrounds and characters: `kebab-case`, unique across the game (they live in the art registry); characters use their glossary id.

## Ink conventions

Global variables (declared once, in `content/globals.ink`, never redeclared in episodes):

```ink
VAR courage = 0
VAR cunning = 0
VAR wisdom = 0
```

The runtime sets them at the start of each episode: 0, plus the carried relic's bonus. There is no Lore variable: Lore is announced with `# lore:` tags only.

Episode-local variables are prefixed with the episode id short name, e.g. `VAR theseus_discoveries = 0`.

Tags (one per line, on the line they apply to):

| Tag | Meaning |
|---|---|
| `# scene: <id>` | Start of a scene; matches the research scene outline |
| `# bg: <id>` | Background to show; an id from `src/art/registry.ts`, listed in the episode's `art.md` |
| `# show: <character> <expression> <slot>` | Bring a character on stage: glossary id, `neutral`/`worried`/`determined`/`surprised`, slot `left`/`center`/`right` |
| `# expr: <character> <expression>` | Change the expression of a character already on stage |
| `# hide: <character>` | Remove a character from the stage |
| `# speaker: <id>` | Who speaks; `storyteller`, `narrator`, or a character id from the glossary. A speaker on stage animates its mouth |
| `# stat: courage+1` | Stat change (also done in code with `~ courage += 1`; the tag is for the UI animation) |
| `# check: cunning 2` | A stat check is happening, with its threshold |
| `# lore: <id> <points>` | Lore reward: a discovery id, a question id (on its correct answer) or `completed`. The same id always has the same value |
| `# question: <id>` | Storyteller question block starts |
| `# relic: <id>` | Relic obtained |
| `# rewind` | Storyteller interruption for an off-myth choice |
| `# invented` | Line or detail not in the sources (dialog flavour); fact-check uses this |

## Numbers

- Stat gain per choice: +1 (rarely +2 for a defining moment).
- A run earns about 4–8 stat points.
- Stats start at 0 in every episode. A carried relic adds +1, never more.
- Stat check thresholds: from 1 early to 3 late within an episode. A player focused on the stat must be able to pass without a relic; a player who ignores it must fail. Checks always have a fail path that reaches the same next scene, and give no Lore.
- Lore per episode: exactly 100. Completion 30, questions 40 in total, discoveries 30 in total, in whole numbers.
- Up to a third of the discoveries may depend on the approach or on passing a check. The others are open to every approach.
- Length: 6–10 scenes, 2,500–4,500 displayed words per path, 15–30 minutes.
- Titles (total Lore): Listener 0, Apprentice 50, Teller 200, Keeper of Tales 350.
- Reward ids never change once an episode is released.

## Release

An episode is released in both languages together, when all three are true for its **current** content:

1. `factcheck.md` says PASS (PASS WITH FIXES is not enough).
2. `qa-report.md` says PASS, or PASS WITH WARNINGS accepted by the author.
3. `release.json` holds the author's sign-off.

The content is both ink files, both codex files, `relics.json` and `art.md`. Editing any of them cancels all three (see `design.md` §4).

## Languages

- English is written first, French is translated from it.
- Names follow `content/glossary.md` exactly in both languages.
- The `.en.ink` and `.fr.ink` files of an episode have the same knots, stitches, choices, variables and tags; only displayed text differs.
