---
name: myth-research
description: Build the research file for a new mythology episode (canonical version, primary sources, figures, scene outline, relics, lore discoveries, questions). Use when starting a new episode or when asked to research a myth for the game.
---

> **Outdated.** This skill follows the first design. Do not run it; tell the user it must be updated first. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

# Myth research

Produces `content/<mythology>/<episode-id>/research.md`, the single source of truth that every other skill reads. Read `intent.md` and `docs/conventions.md` first if you haven't in this session.

## Inputs

- Mythology: `greek`, `norse`, `egyptian`, `celtic` (or a new one agreed with the user)
- The myth or protagonist (e.g. "Theseus and the Minotaur")
- Episode id: next free `NN-short-name` under `content/<mythology>/`

## Rules

1. **One base source.** Pick the source that best tells the best-known version. It decides every event it covers. Named supplements may fill its silences but never contradict it (`docs/adr/0001-base-source-with-supplements.md`).
2. **Primary sources first.** Name the ancient or medieval sources with precise references (author, work, book/chapter or stanza). Modern retellings help understanding but are never the authority.
3. **Separate facts from gaps.** Sources often skip details (what a room looked like, exact words). List those gaps: they are the only places the writer may invent.
4. **Other versions go in their own section**, each labelled with its source. They are for the codex only, never for gameplay.
5. **Protagonist can be a mortal or a god.** Note what binds them (oaths, fate, *ma'at*, family duty): this feeds the Wisdom stat.
6. **Fit the episode length.** 15–30 minutes means 6–10 scenes. If the myth is longer, propose where to split it into several episodes and ask the user.
7. **Verify.** Search the web to confirm sources and references when available. Mark anything you could not verify with `[unverified]`.
8. **Stat checks must be canonical-safe.** Each proposed check needs a success path and a fail path that both lead to the same canonical next event. Stats start at 0 in every episode, so at least one choice offering the stat must come before its first check.

## Output template

```markdown
# <Myth title>: research

- Mythology: <mythology>
- Episode id: <NN-short-name>
- Protagonist: <name> (mortal / god)
- Storyteller: <see content/<mythology>/storyteller.md>

## The myth as we play it
Base source: <author, work>. Supplements: <author, work: what it adds>.

<Plain retelling in order, 300–600 words.>

## Primary sources
| Source | Work and reference | What it covers |
|---|---|---|

## Key figures
| id | Name (EN) | Name (FR) | Role | Mortal / god / creature | Notes for art |
|---|---|---|---|---|---|

## Scene outline
| # | Scene id | What happens (canonical) | Source | Location | Stat check idea (stat, success path, fail path) |
|---|---|---|---|---|---|

## Approaches
<Exactly three ways to play the protagonist across the episode: Courage, Cunning, Wisdom, all faithful to their character in the sources.>

## Gaps the writer may fill
- <Detail the sources do not give, and what may be invented there>

## Fixed points (must not change)
- <Events, names, outcomes the episode must keep exactly>

## Lore discoveries (3–6)
| id | Detail the player can notice | Source |
|---|---|---|

## Storyteller questions (3–5)
| id | Question | Correct answer | Plausible wrong answers | Source |
|---|---|---|---|---|

## Relics (1–3)
| id | Object | Meaning in the myth | Suggested stat bonus |
|---|---|---|---|

## Other known versions (codex only)
- <Version> — <source>

## Cultural context
<Who told this myth, when, where, and why it mattered. 100–200 words.>
```

## After writing

- Add any new names to `content/glossary.md` (columns: id, EN, FR, notes). Create it if missing.
- If `content/<mythology>/storyteller.md` does not exist yet, propose a storyteller (name, voice, EN/FR) and ask the user before creating it.
- Give the user a short summary: base source, supplements, number of scenes, anything marked `[unverified]`.
