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

### Lot 1a: played by the author, second round to build

The author finds duels fun and the scenes very good. To change, before lot 1b (rules in `spec.md`, screens in `docs/screens.md`, drawn in `docs/art/mockups/duel-round-2.html`):

1. ~~**Rules:** luck of 15% on each blow, five smaller points per level, Ambroisie at 20%, Hard at + 8 levels, example player at level 9.~~
2. **Balance:** the Minotaur tuned again on both answers, and the known failing test on Ambroisie in Hard replaced by a real one.
3. **Outcome scenes** after both answers in the corridor, with their pictures and texts, and the label in the duel.
4. **Hero setup:** stat tiles, « i » without numbers, warning for unused points, computer layout.
5. **Duel screen:** the scene fills the screen, bars over it, buttons without numbers, hint only when something is prepared.
6. **Full-screen button** in browsers that allow it.

The author then judges: is Hard worth training for, is the link between the choice and the duel clear, are points pleasant to place?

Moved to lot 1b: replays give at least 25% of the XP, the rewards screen shows which stats rose with the level, rare and unique items have an effect in duels.

There is no lot spent writing everything on paper first: each episode is researched and designed when it is made, from the approved list.
