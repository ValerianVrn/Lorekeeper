---
name: codex-writer
description: Write an episode's codex entry (myth summary, figures, sources, other versions, cultural context) and its relic cards, strictly from sourced material. Use when asked to write or update a codex page or relics for an episode.
---

> **Outdated.** This skill follows the first design. Do not run it; tell the user it must be updated first. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

# Codex writer

The codex is the learning layer: what the player keeps after playing. Produces `codex.en.md` and `relics.json` for the episode (French via episode-translator). Read `intent.md`, `docs/conventions.md`, the episode's `research.md`, `sources.md` and `factcheck.md` first. If `sources.md` does not exist, the episode has not been fact-checked: say so and suggest running myth-fact-check first.

## Hard rule

**Nothing invented.** Every statement must come from `research.md` or `sources.md`. Lines tagged `# invented` in the script never appear in the codex. When unsure, leave it out.

## codex.en.md

```markdown
---
episode: <episode-id>
mythology: <mythology>
title: <Myth title>
unlock: complete        # unlocked when the episode ends
content_note: <one short line naming difficult themes, or empty>   # shown before the tale starts
bonus_pages:            # extra pages unlocked by Lore earned in this episode (0–100)
  - id: <id>
    lore_required: <n>
---

# <Myth title>

## The tale
<Plain summary of the myth as played, 200–400 words. Clear for a curious teenager or adult.>

## Who's who
- **<Name>**: <one or two sentences>

## Where this story comes from
<Sources in plain language: who wrote it, when, in what kind of work, and which scenes come from which source. From sources.md.>

## Other versions
<Short, each version labelled with its source. Omit section if none.>

## Why it mattered
<Cultural context: who told it, why, what it explained or celebrated. 100–200 words.>

## Did you know?
<2–3 surprising, sourced facts. These are good bonus page material.>

---
<!-- bonus page: <id> -->
## <Bonus page title>
<Deeper dive: a figure, a place, an archaeological link (e.g. the palace of Knossos), how the myth was retold later. Clearly separate myth, history and later reception.>
```

Writing style: clear, warm, precise; short paragraphs for phone reading; dates with era (e.g. "1st–2nd century CE"); distinguish clearly between "the myth says", "ancient authors disagree", and "historians think".

## relics.json

```json
[
  {
    "id": "ariadne-thread",
    "name": { "en": "Ariadne's Thread", "fr": "" },
    "episode": "02-theseus-minotaur",
    "art": "ariadne-thread",
    "description": { "en": "<1–2 sourced sentences on its role in the myth>", "fr": "" },
    "bonus": { "stat": "cunning", "value": 1 }
  }
]
```

Keep `fr` empty for episode-translator to fill. Use relic ids and bonuses from `research.md`; bonuses are always +1.

## After writing

Tell the user the word count of the main entry, bonus pages and their Lore thresholds, and the relics. Suggest running episode-translator for the French version.
