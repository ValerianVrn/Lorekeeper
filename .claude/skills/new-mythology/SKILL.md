---
name: new-mythology
description: Prepare a new mythology for the author's approval - cycles and episodes, look, map, techniques, weapons, consumables. Use when starting Norse, Egyptian, Celtic or any further mythology.
---

# New mythology

Six things need the author's approval before any episode is made. Model for the first: `docs/greek-cycles.md`.

1. **The list**, `docs/<mythology>-cycles.md`: cycles around a hero, a god or a theme, their episodes in order, battle or story, sensitive or not, played as, opponents, main sources, opening numbers, abilities, what to watch, what was left out. Include every famous myth of this mythology: the author notices missing ones. Opening numbers must be reachable with sensitive content off: check it with a script.
2. **The look**, as drawings on one page: a mythology poster, its place with the sign of each destination (`docs/screens.md`, 2b) its forge and its market with who keeps each (a smith and a merchant from its myths), and their names, one large drawing for each weapon, one cycle poster, a scene with two characters, one card in the ancient style, the three difficulty symbols. Style in `docs/art-direction.md`, which this step completes.
3. **The consumables:** three objects from the myths, with the same three effects as in Greece: recover health, strike harder with less protection, cancel a big blow.
4. **The map**, its own and not stars in the shape of another one (ADR 0013): what it is in these myths, its parts, the tale that opens each, its stats and its ability. Same rules as `spec.md`, 3.9. Draw it. Yggdrasil for the North and the twelve hours of the Douat for Egypt are directions, to research first.
5. **Techniques and weapons** of the first two tales, each from its myth, under the rules of `spec.md`. One weapon is there from the start. For each weapon: its traits, and three pairs of effects for the forge, taken from the shared ones or new (`spec.md`, 3.10 and 3.12).
6. **The goods and the money**: what the mythology pays with, the amounts won and the prices (`trade.yaml`), and the items that wins in Medium and Hard put on sale (`spec.md`, 3.11).

Also list what in the general rules, the screens or the code fits these myths badly, with a proposal. Look in the code for what was written for Greece only: names, colours, stars, laurels.

Once approved, make two episodes with `make-episode`, one with duels and one story, and let the author play them before the next mythology. Write in `docs/roadmap.md` what had to change outside `content/`, since a mythology must be content work only.

## Done

The author has approved the six, and the list, the art direction and `content/glossary.md` say so.
