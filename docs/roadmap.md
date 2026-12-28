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

### Lot 1a: second round built, to play by the author

The author finds duels fun and the scenes very good. To change, before lot 1b (rules in `spec.md`, screens in `docs/screens.md`, drawn in `docs/art/mockups/duel-round-2.html`):

1. ~~**Rules:** luck of 15% on each blow, five smaller points per level, Ambroisie at 20%, Hard at + 8 levels, example player at level 9.~~
2. ~~**Balance:** the Minotaur tuned again on both answers, and the known failing test on Ambroisie in Hard replaced by a real one.~~ Results below.
3. ~~**Outcome scenes** after both answers in the corridor, with their pictures and texts, and the label in the duel.~~
4. ~~**Hero setup:** stat tiles, « i » without numbers, warning for unused points, computer layout.~~
5. ~~**Duel screen:** the scene fills the screen, bars over it, buttons without numbers, hint only when something is prepared.~~
6. ~~**Full-screen button** in browsers that allow it.~~

The author then judges: is Hard worth training for, is the link between the choice and the duel clear, are points pleasant to place?

**Results of the balance.** Share of 1,000 automated duels won after putting out the torch · after walking towards the noise, at levels 1, 4 and 9, with points spread out:

| Player | Easy | Medium | Hard |
|---|---|---|---|
| Careful (limits 95 to 100, 80 to 97, 55 to 85) | 100 · 99.5 | 96 · 84 | 84 · 56 |
| Distracted (60 to 95, 25 to 65, 5 to 50) | 87 · 69 | 53 · 28 | 11 · 6 |
| Only attacks (at most 80, 35, 10) | 60 · 27 | 10 · 3 | 0 · 0 |
| Careful, turns (6 to 16) | 9.8 · 9.1 | 10.3 · 9.5 | 10.1 · 9.0 |
| Careful, with Ambroisie (at most 95 in Hard) | | | 91 · 70 |

Hard needs training. The careful player, in Hard:

| Level | 6 | 7 | 8 | 9 | 10 | 14 |
|---|---|---|---|---|---|---|
| Points spread out | 3 · 0 | 17 · 5 | 43 · 16 | 84 · 56 | 87 · 61 | 99 · 86 |

At level 6, one build does better than spread points: everything in Divin wins 18 · 5.

Moved to lot 1b: replays give at least 25% of the XP, the rewards screen shows which stats rose with the level, rare and unique items have an effect in duels.

There is no lot spent writing everything on paper first: each episode is researched and designed when it is made, from the approved list.
