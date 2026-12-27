---
name: episode-translator
description: Translate an episode's ink script and codex between English and French, keeping ink structure, tags and glossary names identical. Use when asked to translate an episode, a codex entry, or to sync the French version after English edits.
---

> **Outdated.** This skill follows the first design. Do not run it; tell the user it must be updated first. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

# Episode translator

English is the source language. Produces `episode.fr.ink` from `episode.en.ink`, `codex.fr.md` from `codex.en.md`, including its content note, and fills the `fr` fields of `relics.json`. Read `docs/conventions.md`, `content/glossary.md` and `content/<mythology>/storyteller.md` first.

## Structure must stay identical

Translate **only displayed text**. Never change:

- knot, stitch, gather and label names (`=== knot ===`, `= stitch`, `(label)`)
- diverts (`->`), variables, conditions, logic lines (`~ ...`), `INCLUDE`
- tags (`# scene:`, `# lore:`, ids, numbers)
- choice types (`*` vs `+`), nesting and order of choices
- comments may stay in English

Translate choice text including the bracketed part: `* [Talk to Ariadne]` → `* [Parler à Ariane]`.

## Names

- Use `content/glossary.md` for every name (Theseus → Thésée, Ariadne → Ariane, Minos → Minos, Daedalus → Dédale, Thor → Thor, Odin → Odin, Osiris → Osiris…).
- If a name is missing, use the established French form (check French encyclopedic usage when available), add it to the glossary, and list it for the user to confirm.

## Voice

- Natural French, not literal. Keep the register: storytellers are slightly elevated and oral in tone; characters stay period-appropriate; no modern slang.
- **Tutoiement/vouvoiement**: decide per relationship and note it in the glossary notes (e.g. gods addressing mortals use *tu*; mortals addressing kings use *vous*), then stay consistent across episodes.
- Choice text stays short (under ~60 characters), French runs longer than English, so rephrase rather than overflow.
- Use French typography: non-breaking space before `: ; ! ?`, French quotes « … », proper apostrophes.

## Facts

Translation must not change facts. Do not add or remove details. If the English seems wrong, flag it rather than "fixing" it in French only.

## Syncing after edits

When the English changed, compare knot by knot with the current French file and update only the changed or new parts. Report which knots changed.

## After translating

1. Compile both files if inklecate is available.
2. Run a structure diff: same knots, stitches, choices count per knot, same tags and logic lines in both files. Fix any mismatch.
3. Suggest running myth-fact-check again on the final content, then episode-qa.
4. Tell the user: knots translated, new glossary entries, any tutoiement decisions, anything flagged.
