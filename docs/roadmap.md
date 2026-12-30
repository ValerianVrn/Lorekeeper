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

- **1a** one duel · **1b** the whole Minotaur episode · **2** three more episodes, made with the recipe · **audio** music and sounds · **3** the rest of Greece, cycle by cycle · **4** Norse, Egyptian and Celtic, one after another

### Lot 1a: validated by the author

Duels are fun, Hard is worth training for, the link between a choice and its duel is clear. The last remarks are done: placing many points in one gesture, saying what the thread does on a phone, the hero's portrait.

### Lot 1b: played by the author, second round to build

The author finds it very nice. To change, before lot 2 (rules and transitions in `spec.md`, screens in `docs/screens.md`, playable drawing in `docs/art/mockups/tale-round-2.html`):

1. ~~**Rules:**~~ done: a guard cancels the bonus of a trick; opponents get a resistance *r*, so less health with the same difficulty. All duels tuned again, Deucalion above all. The careful automated player keeps a trick until the guard is lowered.
2. ~~**Health bars:**~~ done: same colours for both, number inside, small squares instead of « ×2 », white trace of each blow.
3. ~~**Transitions**~~ done: between places, inside a place, of the text, after an answer, before a duel.
4. **Links** between scenes. Missing today, found by reading the tale in order:
   - The ship → Cnossos: the arrival in Crete.
   - Taurus beaten → Ariane: why the Labyrinth is still ahead, although the captives were called the winner's prize.
   - Ariane → the gate: one answer sleeps until morning, then the picture shows the night.
   - The gate → the way out: the companions wait at the door, then walk behind Thésée in the corridors, then come out again in *La fuite*.
   - Deucalion beaten → Naxos: boarding and leaving Crete.
   - Naxos → Délos: leaving without Ariane, and what it does to Thésée.
   Write them with `episode-writer`, then check them.
5. **Rewards** one after the other.
6. **Episode list:** card count per tale, and all the cards of the chosen one.
7. **Silence:** sound effects and their setting removed until the audio lot.
8. **Naxos:** the vine leaves the scene, its picture and the Dionysos card, since it belongs to the story of the pirates. Dionysos keeps his ivy. Texts and drawings checked again (`factcheck.md`).
9. **iPhone icon:** one PNG made from `docs/art/icon.svg` (ADR 0011).

**Answers to the open questions:** the way to Hard stays long until lot 2 brings other tales. A defeat in Hard still starts the tale again. Both are judged again at the end of lot 2.

`?niveau=9` at the end of the address lends a player of that level, whose progress is kept apart: **to remove before the public release** (`src/save/trial.ts`).

**Results of the balance.** Share of 1,000 automated duels won, from the worst to the best path of answers, at levels 1, 4 and 9, with points spread out and the items of `spec.md`, section 3.7:

| Player | Duel | Easy | Medium | Hard |
|---|---|---|---|---|
| Careful (limits 95 to 100, 80 to 97, 55 to 85) | Taurus | 97 to 100 | 85 to 97 | 62 to 83 |
| | The Minotaur | 99 to 100 | 83 to 96 | 59 to 80 |
| | Deucalion | 98 | 84 to 86 | 62 to 64 |
| Distracted (60 to 95, 25 to 65, 5 to 50) | Taurus | 63 to 67 | 26 to 47 | 27 to 43 |
| | The Minotaur | 75 to 91 | 26 to 60 | 7 to 18 |
| | Deucalion | 82 to 86 | 38 to 43 | 8 to 9 |
| Only attacks (at most 80, 35, 10) | Taurus | 15 to 72 | 0 to 9 | 0 to 8 |
| | The Minotaur | 17 to 79 | 0 to 1 | 0 |
| | Deucalion | 55 to 77 | 4 to 11 | 0 |
| Careful, turns (6 to 16) | All three | 9.6 to 14.6 | 9.2 to 14.4 | 8.4 to 11.5 |
| Careful, level 6 in Hard (under 10) | All three | | | 0 to 7 |

These are the results of the second round, with resistance and the guard that cancels a trick. Taurus and the Minotaur stayed within the limits with their old *v* and *f*. Deucalion in Hard fell to 50% (limit 55): with *v* 1.75 and *f* 1.55 instead of 1.85 and 1.5, and preparing as often as his style says, he is back inside.

Every one-stat build wins at least 30% in Medium on every path; the weakest is Divin against Taurus, 39%.

**Results of lot 1a**, on the Minotaur alone, before the other choices existed. After putting out the torch · after walking towards the noise:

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

There is no lot spent writing everything on paper first: each episode is researched and designed when it is made, from the approved list.
