---
name: episode-writer
description: Write a playable episode as an English ink script from its research.md, with storyteller frame, approaches, stat checks, rewinds, lore discoveries, questions and relics. Use when asked to write, draft or rewrite an episode's script or a scene of it.
---

> **Outdated.** This skill follows the first design. Do not run it; tell the user it must be updated first. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

# Episode writer

Turns `content/<mythology>/<episode-id>/research.md` into `episode.en.ink`. Read `intent.md`, `docs/conventions.md`, the research file, `content/glossary.md` and `content/<mythology>/storyteller.md` first. If the research file is missing, stop and suggest running myth-research.

## Non-negotiable

- **The myth's outcome never changes.** Every "Fixed point" in the research file happens, in order, in every path.
- **Choices change how, not what.** Choices express attitude and approach (persuade, trick, pray, confront), give stats, unlock dialog. They never add events that contradict the sources.
- **Invent only in the gaps** listed in the research file. Tag invented flavour lines with `# invented` when they state anything factual (a place detail, an action, a custom). Pure emotional dialog needs no tag.
- **Never a dead end.** Every choice leads forward or rewinds to the same choice.

## Episode structure

1. **Storyteller intro** (`# speaker: storyteller`): sets the scene in the storyteller's voice, 3–6 lines, ends by inviting the player into the protagonist's role.
2. **Scenes**, one knot per scene in the research outline order, each starting with `# scene:` and `# bg:` tags, then `# show:` for the characters on stage. Use `# expr:` when a character's feeling changes (neutral, worried, determined, surprised) and `# hide:` when they leave. At most 3 characters on stage. Background and character ids come from the episode's `art.md` (create a draft list there if scene-art has not run yet).
3. **Interludes**: between some scenes the storyteller speaks briefly, sometimes asking a question (see below).
4. **Ending**: the canonical outcome, then the storyteller's closing lines, then `-> codex_unlock` (a knot tagged `# lore: completed 30` that ends with `-> END`).

## Writing choices

- 2–3 options per choice point, rarely 4. Keep option text short (under ~60 characters, readable on a phone).
- Each approach in the research file must be playable through the whole episode: a player always picking Courage, Cunning or Wisdom options gets a coherent story.
- Stat options: `~ courage += 1` plus `# stat: courage+1`.
- **Off-myth options (rewinds)**: at 2–4 key moments, include one tempting option the protagonist did not take. Choosing it triggers the storyteller:

```ink
* [Stay on Crete with Ariadne]
    # speaker: storyteller
    # rewind
    No, no. That is not how the tale goes. Theseus did not stay; Athens was waiting for its son.
    -> leaving_crete
```

The rewind line explains *why* in one sentence (fate, duty, character). Rewind options give no stats and no Lore.

## Stat checks

Use the checks proposed in the research file. Pattern:

```ink
= guards
# check: cunning 2
{ cunning >= 2:
    // success: shorter, with special dialog; no Lore
    ...
    -> labyrinth_gate
- else:
    // fail: longer path with 1–2 extra choices, same destination
    ...
    -> labyrinth_gate
}
```

Stats start at 0: place at least one choice offering the stat before its first check. A focused player must be able to pass without a relic, and a player who ignores the stat must fail.

Both branches must reach the same next knot. The fail path is never punishing, just longer and less rewarding.

## Learning elements

- **Lore discoveries**: each listed discovery appears as an optional interaction (an extra choice like "Look at the carvings", or a detail noticed when a stat is high enough). Award with `# lore: <id> N`; there is no Lore variable. Discoveries total 30. Up to a third may depend on the approach or on passing a check; the others must be reachable by every approach.
- **Storyteller questions**: 3–5 per episode, in interludes. Three options (one correct, two plausible), tagged `# question: <id>`. Correct: `# lore: <question-id> N` and a short confirmation; questions total 40. Wrong: no penalty, the storyteller gives the right answer kindly in one sentence. Answers must come from the research file.
- **Relics**: obtained at the canonical moment, tagged `# relic: <id>`.

## Voice and length

- Target 15–30 minutes: 6–10 scenes, 2,500–4,500 displayed words per path.
- Short lines, one idea per line, readable on a phone screen.
- Characters sound like themselves in the sources; no modern slang, no anachronisms.
- The storyteller's voice follows `storyteller.md`.

## After writing

1. Compile with the project's content build (`npm run content`, which uses the inkjs compiler) once it exists, or with inklecate. Fix all errors.
2. List for the user: scenes written, approaches, stat checks, rewinds, discoveries, questions, relics, total Lore available (must be exactly 100), and every `# invented` line count.
3. Suggest running myth-fact-check next.
