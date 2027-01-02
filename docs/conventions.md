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
      episode.yaml               scenes, choices, duels, numbers
      texts.fr.yaml              French texts, called by key
    mythology.yaml               place in the list, symbol, colour, poster, drawing of its place
    cycles.yaml                  every approved cycle and episode, made or not
    heroes.yaml, opponents.yaml, items.yaml
    constellations.yaml          the map of stars: shapes, stats, and the tale that opens each part
    constellations.factcheck.md  the sources of its names and myths
    weapons.yaml                 weapons, with their traits, the pairs of effects of the forge and the tale that gives each
    trade.yaml                   what bronze is won for, and the prices of the forge and the market
    aids.yaml                    objects used in a duel: consumables, and what a duel gives
    texts.fr.yaml                names and descriptions shared by the episodes
  schema.ts                      the format of these files, checked by the tests
  interface.fr.yaml              texts of the interface
src/art/<mythology>/             themes, posters, places, characters, cards, items
src/art/registry.tsx             gives each drawing the id used in the content files
```

## Ids

- Lower case, English, words joined by hyphens: `theseus-minotaur`, `ariadne-crown`.
- An episode folder starts with a number in the order of the mythology's list, all its cycles counted, made or not: `01-road-to-athens`, `02-theseus-minotaur`, `04-orpheus`, `09-medusa`. The number is not part of the id.
- Figures, places and objects use the id of `content/glossary.md` everywhere.
- An id never changes once it is on `develop`: saves refer to it.

## Languages

- Player texts are written directly in French, in their own files, called by key.
- Documents, ids, code and commits are in English.
