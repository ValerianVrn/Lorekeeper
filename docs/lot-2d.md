# Lot 2d: techniques

Approved by the author on 2027-01-01. This file says what to build; when a part is built, its rules move to `spec.md`, `docs/screens.md` and `docs/greek-cycles.md` in the same pull request.

Built on 2027-01-01. The rules are now in those files, which are right if this one disagrees: « Sangles » became « Marteau de Procuste », and some values changed. The results, what was settled and what is open are in `docs/roadmap.md`.

It is a **trial**: six techniques, in the seven duels that exist. After playing, the author keeps, changes or drops the idea. About twelve are planned for Greece later.

Drawings, in `docs/art/mockups/lot-2d/`: `face.html` is the screen before a duel; `duel.html` shows the row of tiles, the way to Méduse and the card of a new technique (its screen before the duel is replaced by `face.html`). The numbers in them are not those of the game, and where a word differs, this file is right.

The hero setup, the points and the starting stats of heroes do not change here: they belong to lot 2e.

## 1. The techniques

A technique is learned from a tale and belongs to the player: any hero can use it. The hero's own power does not change.

| Technique | id | Effect, as the player reads it | Learned |
|---|---|---|---|
| Ruade | `kick` | Vide sa barre | Sciron, once beaten |
| Prise du lutteur | `hold` | Brise sa garde | Cercyon, after the wrestling scene, whatever the answer |
| Sangles | `straps` | Sa barre va 2 fois moins vite | Procuste, once beaten |
| Charge | `charge` | Coup 2 fois plus fort, garde ouverte | The Minotaur, once beaten |
| Regard de pierre | `gaze` | Bloque sa barre un tour | Méduse, once reached |
| Chant d'Orphée | `song` | Annule son grand coup, sans prendre le tour | Orphée aux Enfers, once finished |

Exact effects, with values to start from:

- **Ruade:** a blow × 0.5, and the opponent's energy goes back to 0. A big blow being prepared stays prepared, but comes later
- **Prise du lutteur:** a blow × 1.3 that goes through a guard and removes it
- **Sangles:** a blow × 0.3, and the opponent's Vitesse × 0.5 for their next two turns
- **Charge:** a blow × 2.1. Until the hero's next turn, damage taken × 1.5
- **Regard de pierre:** a blow × 0.2, and the opponent's energy does not move until the hero's next turn
- **Chant d'Orphée:** cancels the big blow being prepared, and the hero plays again at once. Cannot be used at another moment

Rules:

1. The player takes **two** into a duel. Each works **once per duel**, and uses the turn, except the Chant.
2. A technique does not use up a trick that is ready, and gets no bonus from it.
3. It is learned at that moment of the tale, even in the middle, and kept after a defeat or a run given up. A small card says « Nouvelle technique », its name, its icon and its effect. It fills a free place by itself.
4. A player with an older save receives those of the tales they have finished, and those whose owner is already beaten in an unfinished run.
5. Check the origin of each in the sources before writing its texts (`myth-fact-check`): Sciron's kick (Plutarch, *Theseus* 10), the wrestling of Thésée and Cercyon (Pausanias 1.39.3), the bed of Procuste. If the straps have no source, choose a name that has one and say so in the roadmap.

## 2. Before the duel

1. The announcement stays as it is: the hero above, the opponent below. **One tap on « Combattre »** starts, with the last two techniques used.
2. Beside the hero, under the word « Techniques », one tile for each: icon, name, and a small sign that it can be swapped. No tile before the first technique is learned; an empty place is not shown.
3. A tap on a tile opens « Remplacer Ruade »: a list of the techniques not taken, with icon, name and effect. A tap on one takes its place and closes the list. With nothing to choose from, the tile cannot be tapped and has no sign.
4. The choice can change before each duel and after each defeat, in **every difficulty**. Points and items stay locked in Medium and Hard, as today.
5. Beside a technique already tried against this opponent, the list says « Efficace » or « Sans effet », with an arrow or a cross, never by colour alone. The others say nothing.
6. At the top of the list, the way the opponent fights (section 3), once the player has met it in a duel. Before that: « Façon de combattre encore inconnue ».
7. When the goal of a duel is not to beat the opponent, it is written under their name (section 4).
8. On a computer, the same tiles and list, placed for the wide screen. The heads, horns, snakes and names stay whole and clear at 360 by 640.

## 3. The way each opponent fights

One habit and one technique that fails, in every difficulty; it can be weaker in Easy. Périphétès has none: he teaches the basics. When a technique fails, its blow still lands, it is used up, and a line of the narrator says why.

| Opponent | Habit | Fails |
|---|---|---|
| Sciron | Often strikes twice | Ruade |
| Procuste | An attack on his guard hurts the hero, unless a trick is ready | Sangles |
| Taurus | Faster once under half of his health | Charge |
| The Minotaur | Often prepares a second big blow after the first | Ruade |
| Deucalion | Often takes his guard when a trick is ready | Chant d'Orphée |
| Méduse | Each blow received pushes the hero back (section 4) | Regard de pierre |

Some of these exist today for a style in Hard only: they become the habit of that opponent and are not added twice. « Efficace » is written for the techniques that answer the habit, chosen in the content of each opponent.

## 4. Méduse: reaching her

The duel is no longer about beating a sleeper. It answers the open question of `content/greek/09-medusa/episode.md`.

1. The goal « Atteindre Méduse » is written before the duel, and explained by the first lesson of that duel.
2. « Attaquer » becomes **« Avancer »**. Her health bar becomes the way left, in another colour with a footstep icon: « 28 pas ». The same formulas count, so every stat, item, trick, technique and object keeps its use; only the display is in steps, with the same total at every level.
3. A blow received without protection gives back a part of the way, more for a big blow, never more than the start. Behind a guard, nothing. The number of steps lost is shown.
4. She is drawn far at first, then closer with each step, and the place with her. Without animation, she changes size at once.
5. At 0, the duel is won, with one flash in the shield and the lines that exist. The beheading is never shown.
6. Only protecting never wins, and lasts no more than any other duel.
7. The kind of goal is part of the content of a duel, so that other tales can use it later.

## 5. In the duel, on a phone

1. One row of small tiles above the four actions: the two techniques first, with a gold border, then the objects (thread or mirror, and up to two consumables). Five at most, each with an icon and one short word: Ruade, Prise, Sangles, Charge, Regard, Chant.
2. A tile used is dashed and dull. One that would do nothing now is dull.
3. Technique first used by the player: a tap acts at once; its effect was read before the duel. For a screen reader, the button says name and effect.
4. A state on the opponent (slower, stopped) or the hero (guard open) shows an icon under the bars, as the trick does today.
5. Each technique has a short movement of the hero and a sign on the opponent, off with reduced motion. The guide « Comment jouer » lists the six with their icons, and a technique not learned yet is hidden there.
6. A duel started before the update goes on without error.

## 6. Balance

1. The limits of `spec.md`, 3.7, hold for the seven duels **without any technique**, at the five tale levels, with the habits and the new goal. No limit is loosened, no path or player left out.
2. With techniques, a careful player who uses them well, in Hard, at the tale level where the duel is met and at 20, over the fifteen pairs:
   - no pair wins more than 95%
   - the best pair wins at least 8 points more than none, and there are at least 8 points between the best and the worst, so that the choice matters
   - no pair does worse than none by more than 3 points
3. No technique is in the best pair of all seven duels, and none is in no pair that helps.
4. `npm run tune` and the `duel-balance` skill know techniques, habits and the goal. The automated duels stay about as fast as today.
5. If a limit cannot hold, stop on that point and write the numbers in `docs/roadmap.md` for the author. Change the values of a technique or of a duel, never the limit.

**The author judges:** is choosing two techniques fun, or a chore? Does the choice change how a duel is played? Is reaching Méduse better than beating her asleep? Which techniques stay?
