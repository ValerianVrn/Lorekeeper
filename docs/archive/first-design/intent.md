# Intent: Lorekeeper

*Working name: Lorekeeper, used for the repo and the MVP. Check for existing games of that name before any public announcement. Terms are defined in `GLOSSARY.md`.*

## Vision

A small, web-based narrative RPG to **learn the world's main mythologies by playing them**. Each myth is a short, self-contained episode in which the player relives the story as its protagonist, whether a mortal hero or a god. The game stays faithful to the real myths: the fun comes from *how* you play the hero, not from changing what happens.

**Learning first, game second.** If a design idea makes the game more fun but less accurate, accuracy wins.

**Audience:** teenagers and adults (13+), with no prior knowledge assumed. Dark events are told plainly but never shown graphically, and a tale with difficult themes shows a short content note before it starts.

## Core principles

1. **Faithful to the myth.** Each episode follows one base source, completed by named supplements where it is silent (`docs/adr/0001-base-source-with-supplements.md`). The player can't change the outcome.
2. **Small scope.** Short episodes, simple systems, a project one person can finish and extend over time.
3. **One story at a time.** New myths are added as new episodes. Nothing requires building everything up front.
4. **Accessible.** Plays in any browser, on mobile and desktop, in English and French.
5. **Free.** No paid tools, assets, services or image generation. Everything visual is drawn in code.

## Player experience

### The frame: storytellers

The hub is a gathering place with **one storyteller per mythology**:

| Mythology | Storyteller |
|---|---|
| Greek | A rhapsode (travelling reciter of epics) |
| Norse | A skald |
| Egyptian | A temple priest or scribe |
| Celtic | A bard or druid |

All storytellers are available from the start. The player picks one, then a tale. The storyteller introduces it, and the player "steps into" the hero's role. Tales unlock in order within each mythology.

### An episode

- **Length:** about 15–30 minutes, 2,500–4,500 displayed words per path.
- **Role:** the player is the protagonist of the myth, mortal hero or god (e.g. Theseus, Thor, Isis).
- **Gameplay:** dialogs and choices, visual-novel style: an illustrated scene with animated cartoon characters (waist-up portraits that blink, breathe, talk and change expression), and a text panel with the storyteller's line, the dialog and the choices.
- **Choices change how, not what.** Choices set the hero's attitude and approach (persuade, trick, pray, confront). They affect dialog, stats, and small details, never the myth's outcome.
- **Staying on the path.** If the player picks an option that contradicts the myth, the storyteller interrupts ("No, that's not how the tale goes…"), briefly explains, and returns to the choice. No game-over screens.
- **Ending:** the episode closes with a **codex page** (see below).

### Stats

Three light stats grow through choices. They start at zero in every episode (`docs/adr/0002-stats-reset-each-episode.md`):

- **Courage**: facing danger directly
- **Cunning**: wit, tricks, clever words
- **Wisdom**: respect for oaths, rites and the order of the world, foresight

The three stats work whether the protagonist is a mortal or a god: gods are also bound by oaths, rules and the balance of the world (Norse oaths, Egyptian *ma'at*, the will of Zeus or the Fates).

**Stat checks change the path, not the destination.** At key moments, a stat check decides *how hard* a scene is. Example: Theseus with high Cunning talks his way past the palace guards; with low Cunning, he must sneak through a longer, riskier sequence with more choices. Either way, he reaches the labyrinth. Passing gives a shorter path and special dialog; failing takes longer, but never blocks the player or changes the myth. Checks give no Lore.

Stats also unlock extra dialog options and storyteller comments.

## Progression

### Core loop: Lore

The main progression rewards **learning**. Every episode is worth exactly 100 Lore, and each reward counts once, however often the episode is replayed. The player earns it by:

- Completing the episode (30)
- Answering the storyteller's questions correctly, e.g. "Who built the labyrinth?" (40 in total)
- Noticing myth details during scenes, the discoveries (30 in total)

Tales unlock by finishing the previous one in the same mythology. Bonus codex pages unlock with the Lore earned in that episode. Learning and progression are the same thing.

### Titles and ranks

Total Lore gives the player titles: *Listener* (0) → *Apprentice* (50) → *Teller* (200) → *Keeper of Tales* (350). A title is never lost once earned. Mastery tracks per mythology (e.g. "Skald of the North") come after the MVP.

### Relics

Key objects from the myths (Ariadne's thread, Mjölnir, the Eye of Horus…) are collectible cards with their own codex entry. Before an episode, the player may choose one relic to carry, from any mythology but not from that same episode. It gives +1 to one stat and is never mentioned in the story.

### Replay value

- Each episode has three **approaches** (Courage, Cunning, Wisdom), decided by the stat that earned the most points in that run.
- Up to a third of an episode's discoveries depend on the approach or on passing a check.
- Questions are asked on every run, so one answered wrongly can still be earned later.
- Each tale shows two plain numbers: Lore out of 100 and approaches out of 3.

The target feel is closer to *Reigns* or inkle's *Sorcery!* than to a large RPG: short, replayable, with numbers that matter.

### Codex (the learning layer)

Each finished episode unlocks a codex entry:

- A plain summary of the myth as told in the episode
- Key figures (gods, heroes, creatures) with short descriptions
- The **ancient sources** the episode follows (e.g. Apollodorus, the Prose Edda, Plutarch), saying which scenes come from which
- A short note on other known versions, if any, clearly labelled as such
- Cultural context: who told this myth, when, and why it mattered

Codex entries are browsable from the hub at any time.

## Content

### Mythologies at launch (planned)

Greek, Norse, Egyptian, Celtic. Others (Japanese, Mesopotamian, Hindu, Mesoamerican…) can come later.

### Candidate first episodes

The first episode of the game is **Theseus and the Minotaur**.

| Mythology | Candidate | Main sources |
|---|---|---|
| Greek | Theseus and the Minotaur | Apollodorus, Plutarch (*Life of Theseus*) |
| Norse | Thor's journey to Utgarda-Loki | Prose Edda (Snorri Sturluson) |
| Egyptian | Isis and the death of Osiris | Plutarch (*On Isis and Osiris*), Egyptian texts |
| Celtic | The boyhood deeds of Cú Chulainn, or the city of Ys | Ulster Cycle (*Táin Bó Cúailnge*); Breton tradition |

### Accuracy process

AI helps write dialogs and summaries, but every episode is **checked against its primary sources** before release. Each episode keeps a short `sources` note listing what was used. Invented elements (minor dialog lines, scene details) must not contradict the sources and stay out of the codex.

An episode is released, in both languages together, only with a fact-check PASS, a QA PASS (or accepted warnings) and the author's recorded **sign-off**. Editing its content cancels all three.

## Art direction

Full guide: `docs/art-direction.md`. Mockups: `docs/art/mockups/`.

- **Drawn in code, no image generation.** Scenes, characters, ornaments and interface are SVG and CSS, written with AI help and reviewed by hand. No bitmaps, no paid assets.
- **One style per mythology, taken from its own art**, identical across all its tales:

| Mythology | Style |
|---|---|
| Greek | Red-figure vase painting: terracotta on black glaze, meander and tongue borders |
| Norse | Painted runestone and carved wood: stone greys, red ochre, serpent band with runes |
| Egyptian | Tomb painting: plaster, lapis, carnelian, gold; profile heads with frontal eyes |
| Celtic | Illuminated manuscript (Book of Kells): vellum, knotwork, red dots, spiral curls |

- **Shared screen** for every tale: scene on the left, text panel on the right (stacked on phones), same top bar, same stat icons, same choice structure.
- **Cartoon characters as rigs.** Each character is one reusable drawing with an expression setting (neutral, worried, determined, surprised) and a talking switch, with built-in blinking and breathing. Characters always stay on model.
- **Rich backgrounds:** depth, grain, light (torch, fire, sun) and authentic ornament, never flat colour.
- **Motion respects "reduce motion"** settings.
- **Text:** written in English with AI help, translated to French, both reviewed by a human.
- **No AI in the game itself:** no API keys, no running costs, works offline once loaded.

## Content pipeline

Each episode is produced with project skills in `.claude/skills/`, following `docs/conventions.md`:

1. **myth-research** → `research.md` (canonical version, sources, scene outline)
2. **episode-writer** → `episode.en.ink`
3. **myth-fact-check** → `factcheck.md`, `sources.md`
4. **codex-writer** → `codex.en.md`, `relics.json`
5. **scene-art** → `art.md` (scene list, backgrounds and characters needed) and new scene backgrounds
   **character-rig** → a new character rig when the episode needs one
6. **episode-translator** → `episode.fr.ink`, `codex.fr.md`
7. **myth-fact-check** again, on the final content in both languages
8. **episode-qa** → `qa-report.md`
9. **Sign-off** by the author → `release.json`

The skills will be refined after the first episode, based on what actually worked.

## Technical direction

- **Platform:** static web app, mobile-first responsive layout (portrait on phones, larger layout on desktop), tap-friendly choices.
- **Languages:** English and French, all text in per-language files, switchable at any time.
- **Saves:** stored locally in the browser (progress, stats, unlocked codex entries).
- **Hosting:** GitHub Pages, from a public repository.
- **Licence:** MIT for the code, CC BY-NC-SA 4.0 for the texts and art.
- **Stack:**
  - TypeScript + Vite + Preact
  - Narrative scripting with [ink](https://www.inklestudios.com/ink/) (via inkjs), a language made for branching dialog, with variables for stats
  - SVG + CSS for all art: character rigs and scene backgrounds as Preact components
  - Content pipeline scripts for compiling and validating content

## Scope

### First milestone (MVP)

- Hub with one storyteller and their list of tales
- **One complete episode** (Theseus and the Minotaur) in both languages, with art, stats, stat checks and codex entry
- Lore, titles, and the episode's relics
- Lore and approaches shown for the episode
- Save and resume, export and import
- Offline play once loaded
- No audio
- Playable on mobile and desktop

### Later

- Choosing a relic to carry (needed from the second episode)
- Gallery, mastery tracks, text speed setting, automated screenshot comparisons
- First episode for each of the four mythologies
- More episodes per mythology
- Optional: music and ambient sound, more mythologies, a short quiz or recap in the codex

### Out of scope

- Combat systems, open-world exploration, inventory management
- Live AI generation during play
- Image generation, bitmaps and paid assets or tools
- Accounts, servers, multiplayer
- Alternative myth outcomes chosen by the player

## Open questions

- Final game title (working name is Lorekeeper)
- Phone layout of the tale screen (scene on top, text below): mocked up first, see `design.md` §13
