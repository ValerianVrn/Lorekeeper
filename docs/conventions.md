# Content conventions

Where things go and how they are named. Rules of the game are in `intent.md`, formulas and checks in `spec.md`, the way to make an episode in `.claude/skills/make-episode`.

## Files

```
content/
  glossary.md                    names, and who says tu or vous
  <mythology>/                   greek, norse, egyptian, celtic
    <NN-episode-id>/
      research.md                step 1: sources and facts
      episode.md                 step 2: design
      factcheck.md               step 6
      episode data and French texts, in the format set in lot 1a
    heroes, opponents, items, consumables of the mythology
src/art/<mythology>/             themes, posters, places, characters, cards, items
```

## Ids

- Lower case, English, words joined by hyphens: `theseus-minotaur`, `ariadne-crown`.
- An episode folder starts with a number in the order of the mythology's list; the number is not part of the id.
- Figures, places and objects use the id of `content/glossary.md` everywhere.
- An id never changes once it is on `develop`: saves refer to it.

## Languages

- Player texts are written directly in French, in their own files, called by key.
- Documents, ids, code and commits are in English.
