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

### Lot 1b: third round, to play by the author

The author played the second round and finds it very nice. This short third round comes before lot 2, whose tales use the same screens. Rules in `spec.md`, section 5; screens in `docs/screens.md`; playable drawing in `docs/art/mockups/tale-round-3.html`, approved. All are in the game:

1. **Pace:** scenes already read come word by word like new ones. Every black screen waits for its button. The first new word comes about 0.6 s after an answer, instead of 1.3 to 2 s. Speech is as large as the rest of the text.
2. **Announcement of a duel**, face to face.
3. **A trick that is ready** is shown.
4. **What an answer gives**, just after it.
5. **Rewards** with their reasons, and a consumable that is visibly chosen.
6. **Chosen difficulty** filled, the others dimmed, no tick. « Reprendre » with the laurels of its difficulty.
7. **Collection** button on every menu page and the hero setup; cards of a tale that open; a name written once.
8. **Menus without « tu »** (`intent.md`, "Speaking to the player").
9. **Posters on a phone** fill the width.

**To play:** the whole tale again on a phone, with the scenes already read; the three duels, for their announcement and the « Ruse » sign, once with a guard and once without; Délos with one answer, then the other; a replay, to choose a consumable; the cards in the list of tales, and « Collection » from the hero setup. Then the announcement of a duel on a computer. `?niveau=9` for Hard.

**To judge:** the pace after an answer; whether a duel feels like a duel before it begins; whether the sign makes tricks clearer; whether each reward says where it comes from; the new top line of the hero setup; the tone of the menus.

**Settled without the author, to confirm:**

- On a computer, the diagonal of a duel stands up: the hero above on the left, the opponent below on the right. The drawing only shows a phone.
- A tap anywhere on a black screen goes on too, not only its button, once everything is said.
- Coming back from an answer that contradicts the myth shows the choice at once, not word by word.
- « Ruse » comes under the labels of the choices, so that they do not move when it appears.
- The rewards quote an answer in full: « Les regarder, puis danser avec eux ».
- After a replay, « Continuer » waits for a consumable, as in the drawing. One left by closing the game is chosen later in the collection.
- « Reprendre » no longer names its scene.
- In the hero setup, « Retour », « Collection » and « ? » are on one line at the top.
- « Garder ma progression », « Effacer ma progression » and « Ma sauvegarde » stay: there, the player speaks.

### Lot 1b: second round, played by the author

The author found the first version very nice, and asked for nine changes (rules and transitions in `spec.md`, screens in `docs/screens.md`, playable drawing in `docs/art/mockups/tale-round-2.html`). All are in the game:

1. **Rules:** a guard cancels the bonus of a trick; opponents resist blows, so they have less health for the same difficulty. Deucalion tuned again.
2. **Health bars** that can be compared: same colours, number inside, small squares, a white trace after each blow.
3. **Transitions** between places, inside a place, of the text, after an answer, before a duel.
4. **Links** between scenes, and the contradictions of the tale corrected.
5. **Rewards** one after the other.
6. **Episode list:** card count per tale, and all the cards of the chosen one.
7. **Silence** until the audio lot.
8. **Naxos** without the vine, in the scene, its picture and the Dionysos card.
9. **iPhone icon**, made from `docs/art/icon.svg` (ADR 0011).

**To play:** the whole tale with one answer, then the other, on a phone; Deucalion with a trick kept until the shields part; `?niveau=9` for Hard; on an iPhone, installing the game.

**To judge:** the pace of the words and of the black screens; whether each link says where, when and why; whether health can be compared at a glance; the rewards; the list of cards.

**Settled without the author, to confirm:**

- The companions go into the Labyrinth and wait in the first corridor. Everything there happens in one night.
- Minos keeps the captives after Taurus, although Philochorus says he gave them back: the Taurus card tells that version.
- The door of the Labyrinth is drawn inside the palace, then outside, above the port. The texts do not hide it.
- On the Dionysos card, the vine became Ariane's crown among the stars.
- Taurus and the Minotaur keep their numbers: nothing better was found within the limits. In Medium, Taurus sits on the edge of one limit (97%).
- Nothing on the screen says that a guard has just cancelled a trick; only « Comment jouer » and the « i » of Ruse do.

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
