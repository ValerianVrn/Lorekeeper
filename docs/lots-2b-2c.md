# Lots 2b and 2c

Approved by the author on 2026-12-31. This file says what to build; when a part is built, its rules move to `spec.md`, `docs/screens.md` and `docs/greek-cycles.md` in the same pull request.

Built on 2026-12-31. The rules are now in those files, which are right if this one disagrees; the results and what is open are in `docs/roadmap.md`.

## Lot 2b: the power and the club

Drawn in `docs/art/mockups/techniques-and-sky.html`, its last two parts: « A hero's power, and why » and « Thésée keeps the club ». The rest of that page belongs to later lots and is not approved.

### The power of a hero

« Pouvoir » is the word the player reads for an ability. No number, formula or recharge changes.

1. **Name.** Thésée's ability is now called « Coup pour coup » everywhere the player reads « Juste retour ». Its id in the code may stay.
2. **Presentation page**, one per hero, full screen:
   - the hero, « Pouvoir de Thésée », the name of the power
   - one sentence of the myth that gives the reason, checked against the sources: Thésée beat each brigand by that brigand's own violence (Plutarch, *Theseus* 11); Persée has the winged sandals of the nymphs
   - two pictures with a few words, joined by an arrow: when to use it, then what it does
   - one button, « Compris »
3. **When it opens.** In a duel, the first time this hero's power can be used, with time stopped, just before the player chooses. It replaces today's lesson on the ability. Once per hero, kept in the save. A player who has already used the power in an older save does not see it.
4. **Read it again.** From the hero setup and from the pause of a duel, by touching the power.
5. **The button in a duel** is gold and always marked « Pouvoir » above its name. Three states, never told by colour alone:

| State | When | Look |
|---|---|---|
| At rest | It recharges, or would do nothing | Dull, with the recharge bar as today |
| Ready | It can be used | Gold border and icon |
| Best moment | Thésée: it would take more health than a normal attack now. Persée: a blow is coming before his next turn, and a big blow is prepared | It glows; without animation, a thicker border |

6. The guide « Comment jouer » and the hero setup use the same words and pictures.

### Thésée holds the club

1. In La route d'Athènes, he holds the club of Périphétès in every scene after that duel, up to the river before Athens, and in the duels against Sciron and Procuste.
2. Not while he wrestles Cercyon: the text says that he puts it down.
3. Not at the banquet of Égée, where the sword matters, and not in Le Minotaure.
4. In a duel, his normal attack moves the club. Numbers, icons and the item « Massue de Périphétès » do not change: weapons that play differently are lot 2f.
5. The club is the one Périphétès holds, drawn once. Neither the hand nor the club is cut or hidden at 360 by 640, and it does not hide the opponent's face. The descriptions of the pictures for screen readers say that he holds it.

**The author judges:** is it clear what the power is, why this hero has it and when to use it? Does the club look right?

## Lot 2c: the level of tales

The reasons are in ADR 0012.

### The rule

1. **Tale level** keeps its formula, floor(0.5 + √(0.25 + 8.4 × N)), but N is now the number of *other* tales the player has finished, battle or story, in any mythology and any difficulty. Playing one again does not count twice.
2. **Recommended level**: tale level in Easy, + 3 in Medium, + 8 in Hard. In Easy it is never above the player's own level.
3. For each difficulty, the level is set when the player starts the tale. It stays the same in that run, through defeats, retries and pauses. A run given up and started again takes the level of that day.
4. **The first win at a difficulty fixes its level for good.** The other difficulties of the same tale keep following the rule until they are won.
5. The list, the hero setup and the suggested difficulty show and use this level: the fixed one, or the one the tale would have if started now.
6. The opponent's level still follows a player who is above it by 0.75, and a replay still pays less XP above the recommended level.
7. Opening rules do not change: cycles by finished tales, and every available mythology after the first one.

### Saves

A new version of the format keeps the level of each run and of each difficulty won. In an older save, a difficulty already won and an unfinished run keep the level they had: 1 for La route d'Athènes, 3 for Le Minotaure, 4 for Méduse, + 3 and + 8. A test covers it with a saved example.

### Fair at every level

Measured on 2026-12-31 with today's numbers: a distracted player wins 21 to 44% of the duels against Sciron in Easy at tale levels 5 to 20 (limit: at least 60%), and at tale level 30 the careful player wins up to 99% in Hard (limit: at most 85%).

1. The limits of `spec.md`, 3.7, must hold for the seven duels, on every path, at **tale levels 1, 5, 10, 20 and 30**. No limit is loosened, no path or player left out.
2. Look first for one correction shared by every duel, in the formulas of levels or opponents, then tune single duels. Tables of numbers by level for each duel are the last resort, because 20 more battles will be made with this.
3. The other checks of 3.7 (one stat, consumables, items, training for the first Hard) hold at the level a duel is met today, and at tale level 20.
4. `npm run tune` and the `duel-balance` skill work with these five levels.
5. The automated duels must not make the `build` check much slower: share them between machines, or play fewer of the same duel where the result stays reliable, and say what was done.
6. Progress is simulated too, over 49 tales: only stories, only battles in Easy, all difficulties. At every step, Easy is at or under the player's level. With all difficulties won on the way, the player is never more than 3 levels under or above the Hard recommended for the next tale once 20 tales are finished.
7. If a limit cannot hold, stop on that point and write the numbers in `docs/roadmap.md` for the author. Never change the limit.

**The author judges:** after a few tales, is the next one still a challenge? Does an old one feel easier?
