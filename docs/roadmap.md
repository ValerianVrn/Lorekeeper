# Roadmap

The author validates each **lot** by playing it. Nothing from the next lot starts before that. Inside lots 3 and 4, the next cycle may start while the author plays the last one. Cloud agents work without supervision inside a lot.

## Lot 0: design everything (finished on 2026-12-27)

Drawings and decisions only. The lot ends when every screen below is approved, and the spec is written and approved.

The full path is in `docs/screens.md`, drawn in `docs/art/mockups/full-path.html`.

| State | Screens |
|---|---|
| Approved | Every screen |
| At the start of lot 4 | Egyptian and Celtic posters |

Then, in order:

1. ~~The list of Greek cycles and episodes~~: `docs/greek-cycles.md`
2. ~~Locked content~~: rule in `intent.md`, numbers per cycle in `docs/greek-cycles.md`
3. ~~The abilities of the protagonists~~: in `docs/greek-cycles.md`; only Thésée's and Persée's are final
4. ~~The Theseus episode in detail~~: `content/greek/01-theseus-minotaur/episode.md`
5. ~~The technical choices~~: ADR 0007 to 0010
6. ~~`spec.md`~~
7. ~~The update of the outdated documents and skills~~: the first design is in `docs/archive/first-design/`
8. The setup, with the author:
   1. ~~GitHub repository, licences~~
   2. ~~Required check, branch protection, automatic merging~~
   3. ~~Azure hosting~~
   4. ~~A trial pull request from a cloud session~~

## During every lot

`develop` is published online at its own address after each merge, so the author can play it on a phone. The repository is public.

## Lots 1 to 4

`spec.md`, section 2, says what each lot adds and what the author judges.

- **1a** one duel · **1b** the whole Minotaur episode · **2** three more episodes, made with the recipe · **3** the rest of Greece, cycle by cycle · **4** Norse, Egyptian and Celtic, one after another

### Lot 1a: built, waiting for the author

A choice of example player, the hero setup, the gate scene, the corridor, the Minotaur duel at three difficulties, defeat and pause. To judge: are duels fun?

Share of duels won by the automated players, over 1,000 duels, with the thread, at the recommended level. The first number is after putting out the torch, the second after walking towards the noise.

| Player | Easy | Medium | Hard |
|---|---|---|---|
| Careful | 100 · 99% | 94 · 92% | 83 · 65% |
| Distracted | 90 · 66% | 64 · 33% | 22 · 7% |
| Only attacks | 67 · 19% | 23 · 0% | 0 · 0% |

**Open question for the author, before lot 1b:** in Hard, Ambroisie takes the careful player to 100% after the better choice. The limit is 95%. Either it heals less than 40%, or it is not allowed in Hard, or the limit is accepted as it is.

There is no lot spent writing everything on paper first: each episode is researched and designed when it is made, from the approved list.
