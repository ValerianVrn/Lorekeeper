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
4. ~~The Theseus episode in detail~~: `content/greek/02-theseus-minotaur/episode.md`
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

- **1a** one duel · **1b** the whole Minotaur episode · **2** three more episodes, made with the recipe · **2b** the power of a hero and the club · **2c** the level of tales · **2d** techniques · **2e** the sky · **2f** weapons · **audio** music and sounds · **3** the rest of Greece, cycle by cycle · **4** Norse, Egyptian and Celtic, one after another

### Lot 1a: validated by the author

Duels are fun, Hard is worth training for, the link between a choice and its duel is clear. The last remarks are done: placing many points in one gesture, saying what the thread does on a phone, the hero's portrait.

### Lot 1b: validated by the author on 2026-12-30

The whole Minotaur episode, in three rounds: the tale and its screens; then rules, transitions, links and rewards; then the announcement of duels, the « Ruse » sign, what each answer gives and the chosen difficulty. Rules are in `spec.md`, screens in `docs/screens.md`, playable drawings in `docs/art/mockups/`.

`?niveau=9` at the end of the address lends a player of that level, whose progress is kept apart: **to remove before the public release** (`src/save/trial.ts`).

**Answers still open** are with the questions of lot 2, below.

### Lots 2b and 2c: approved on 2026-12-31, to build

Defined in `docs/lots-2b-2c.md`. 2c starts when 2b is on `develop`, without waiting for the author, who plays both together.

Lots 2d to 2f are being designed with the author: nothing of them is built before their own definition is approved.

### Lot 2: played by the author on 2026-12-31

Made with the recipe of `spec.md`, section 4. Everything is on `develop`:

1. Consumables after a replay: a full kind says « 5/5 », and what cannot be taken is kept for later
2. **La route d'Athènes**, the first tale of the Thésée cycle, which now teaches the game. Le Minotaure is the second one, with its duels tuned again
3. **Méduse**, with a new hero, Persée, and his ability
4. **Orphée aux Enfers**, the first story episode, in the cycle Amours mythiques, open from the start

"Very nice." The remarks that were small are done: health bars, the tooth of the Grées, the fire. The others became lots 2b to 2f, which come before the audio lot and lot 3, because the 45 other Greek tales will be built on these rules.

Save codes and reports have their own lot, just before the public release.

**What to play**

- La route d'Athènes, then Le Minotaure, as a new player: erase the progress, or open a private window
- Orphée aux Enfers once, reading at ease; then again, looking for the clues that were missed
- Méduse, once two tales are finished, with the Lyre d'Orphée and a consumable if it was won
- `?niveau=9` at the end of the address for Medium and Hard

**What to judge**

- Does the game teach itself with the road to Athens? Is the climb from tale to tale right?
- Orphée: is each clue fair, neither obvious nor hidden? Does the walk back up move you, and does it last long enough?
- Is a story episode worth playing again? Are its rewards worth it beside a battle?
- Do the drawings and texts of the three new tales hold up beside Le Minotaure?

**Questions for the author.** Nothing is blocked.

- Does a duel against Méduse asleep, whose snakes fight for her, feel right (`content/greek/09-medusa/episode.md`)?
- From lot 1b: the way to Hard is shorter now that there are other tales; is it right? Should a defeat in Hard still start the tale again?
- Orphée is open from the start, and a new player may begin with it, before the game has taught a duel. It works; is it wanted?

**Settled alone, for story episodes** (easy to change; those of each tale are in its `episode.md`)

- A clue already paid shows the eye with « Déjà remarqué » when the tale is played again.
- Clues are kept for good when the tale is finished: a run started again before its end loses them.
- The strong moment can be skipped once it has been lived.
- A card can only come with the answer that uses a clue, because the other answer must show no sign. So one run with the five clues wins the six cards of Orphée.
- In the list, a finished story episode shows its clues (3/5) where a battle shows its laurels.
- Hadès and Perséphone are drawn a little smaller than in the approved drawing, so that their faces are whole on the smallest phone.
- With Ambroisie, the Lyre d'Orphée is strong: the careful player goes from 48 · 80% to 76 · 95% against the Minotaur in Hard.

### Results of the balance

**Lot 2, the Thésée cycle.** Share of 1,000 automated duels won, from the worst to the best path of answers, at the recommended level, with the items the tale itself gives. La route d'Athènes is played at levels 1, 4 and 9, Le Minotaure, now the second tale, at 3, 6 and 11:

| Player | Duel | Easy | Medium | Hard |
|---|---|---|---|---|
| Careful (limits 95 to 100, 80 to 97, 55 to 85) | Périphétès | 99 | 87 to 91 | 64 to 78 |
| | Sciron | 100 | 85 to 91 | 71 to 73 |
| | Procuste | 99 to 100 | 88 to 91 | 59 to 80 |
| | Taurus | 98 to 100 | 81 to 96 | 58 to 82 |
| | The Minotaur | 100 | 82 to 95 | 64 to 79 |
| | Deucalion | 100 | 88 to 89 | 75 to 76 |
| Distracted (60 to 95, 25 to 65, 5 to 50) | Périphétès | 76 to 92 | 47 to 61 | 19 to 31 |
| | Sciron | 65 to 72 | 34 to 37 | 16 to 17 |
| | Procuste | 80 to 85 | 41 to 50 | 7 to 10 |
| | Taurus | 73 to 78 | 38 to 57 | 27 to 43 |
| | The Minotaur | 69 to 89 | 29 to 55 | 11 to 27 |
| | Deucalion | 88 to 90 | 39 to 44 | 12 to 13 |
| Only attacks (at most 80, 35, 10) | Périphétès | 46 to 57 | 0 to 5 | 0 |
| | Sciron | 61 to 73 | 15 to 20 | 0 to 1 |
| | Procuste | 63 to 73 | 7 to 16 | 0 |
| | Taurus | 24 to 75 | 0 to 8 | 0 to 4 |
| | The Minotaur | 13 to 41 | 0 to 2 | 0 |
| | Deucalion | 70 | 3 to 6 | 0 |
| Careful, turns (6 to 16) | All six | 9.9 to 13.9 | 7.7 to 12.8 | 7.2 to 11.4 |
| Careful, three levels under in Hard | Road · Minotaur | | | 0 to 10 · 0 to 17 |

Every one-stat build wins at least 30% in Medium on every path; the weakest is Divin against Taurus, 48%.

**Méduse**, the third tale, with Persée, at levels 4, 7 and 12, in the same way:

| Player | Easy | Medium | Hard |
|---|---|---|---|
| Careful (95 to 100, 80 to 97, 55 to 85) | 98 to 100 | 85 to 94 | 61 to 76 |
| Distracted (60 to 95, 25 to 65, 5 to 50) | 63 to 74 | 35 to 52 | 8 to 22 |
| Only attacks (at most 80, 35, 10) | 2 to 78 | 1 to 17 | 0 |
| Careful, turns (6 to 16) | 12.5 to 15.2 | 9.6 to 11.6 | 8.0 to 9.5 |
| Careful, three levels under in Hard | | | 3 to 10 |

Every one-stat build wins at least 67% in Medium; the weakest is Divin.

**Lot 1b**, when Le Minotaure was the first tale. Share of 1,000 automated duels won, from the worst to the best path of answers, at levels 1, 4 and 9, with points spread out and the items of `spec.md`, section 3.7:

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
