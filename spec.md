# Spec

What to build, how, and how to know it is done, for the whole game: the rules and formulas hold for every hero, opponent, level and difficulty. Section 2 says what each lot adds.

Read with it: `intent.md` (rules of the game), `docs/screens.md` (screens, with drawings), `docs/greek-cycles.md` (episodes), `GLOSSARY.md` (terms). If they disagree, `intent.md` wins, and the disagreement is reported in the pull request.

## 1. Goal

A game where adding an episode, a cycle or a mythology is **content work only**: research, texts, numbers and drawings, following section 4, with no change to the engine or the screens.

## 2. Lots

| Lot | Adds | The author judges |
|---|---|---|
| 1a | The Minotaur duel, three difficulties, with the gate scene and the hero setup. Example players at levels 1, 4, 6 and 9 | Are duels fun? |
| 1b | The whole Minotaur episode, all screens except My save and Report, XP, items, consumables, cards, save on the device, offline | Does it work for someone who knows nothing about the game? |
| 2 | La route d'Athènes, Méduse, Orphée aux Enfers, made with section 4 exactly as written | Progression, story episodes, and the quality of the recipe |
| 2b | The power of a hero explained, and Thésée's club | Is the power clear? |
| 2c | The level of tales follows the player, and duels are fair at every level | Is the next tale still a challenge? |
| 2d | A trial of six techniques, opponents with habits, and a duel whose goal is to reach Méduse: 3.8 | Is choosing two techniques fun? Does it change how a duel is played? |
| 2e | Constellations instead of points, four abilities, and a new hero setup: 3.9, `docs/lot-2e.md` and `docs/lot-2e-corrections.md` | Is lighting stars a pleasure? Does the choice of a path matter? Is the setup quick and clear? |
| 2f | First, a place for each mythology, where each destination is part of the picture. Then weapons that change how a duel is played, a forge and a market: `docs/lot-2f.md` | Is arriving in a mythology a pleasure? Is it clear where everything is? Then, with the weapons: to define with the author |
| 3 | A first taste of each other mythology, Norse, then Egyptian, then Celtic: its list of tales, its look and its map, then two tales, one with duels and one story. Each one is corrected by what the one before taught | Does the game work for every mythology? Then, for each, the list, the look, and the two tales |
| Audio | After lot 3: music for each mythology, places and duels, and sound effects, from real recordings with a free licence. Until then the game is silent, without sound settings | Does sound add something? |
| 4 | The rest of the tales, one cycle after another, in every mythology | Each cycle, by playing it |
| Online | Just before the public release: save codes, reports. They need storage paid by use, and until then only the author plays | Do they work, and are they worth it? |

What does not exist yet shows « Bientôt ». In lots 3 and 4, work on the next mythology or cycle may start while the author plays the last one; feedback on what is finished comes first.

## 3. Rules and formulas

There is no standard formula for role-playing games. These are built around the number of blows a fighter can take, so that a duel lasts as long at level 40 as at level 1. All constants live in one data file.

### 3.1 Heroes

**Base(L) = 137 + 17 × L**, where L is the player's level in that mythology. Stats are rounded to 5.

| Profile | Vie | Force | Défense | Ruse | Divin | Vitesse | For example |
|---|---|---|---|---|---|---|---|
| Balanced | 1 | 1 | 1 | 1.35 | 0.65 | | Jason |
| Bold | 1.05 | 1.03 | 1.03 | 1.27 | 0.62 | | Thésée |
| Winged | 0.99, then −10 | 0.98 | 1.01 | 1.34 | 0.68 | +10 | Persée |
| Strong | 1.15 | 1.1 | 1.05 | 0.95 | 0.75 | | Héraclès, Achille, Pollux |
| Clever | 0.95 | 0.95 | 0.9 | 1.5 | 0.7 | | Ulysse, Atalante |
| Divine | 1 | 0.95 | 0.95 | 1 | 1.1 | | Athéna, Apollon, Zeus |

- A stat is its multiplier × Base. Vitesse is 150 + 0.75 × L, up to level 43, where the whole map can be lit. A new profile is allowed if its five multipliers add up to 5; what it adds to Vitesse is taken from Vie. So every hero has the same power at the same level.
- Two **stars** for each level gained: none at level 1, 22 at level 12 (3.9). A small one is worth one point: Vie, Force, Défense +5; Ruse +10; Divin +8; Vitesse +2. A large one is worth two.
- **Power** is the sum of the six stats with items, without the stars, then 5 for each point of the lit stars, whatever their stat, so that no way through the map looks stronger. It grows by about 100 for each level: 14 from the two stars, the rest by itself.

### 3.2 Time

A bar fills in 3 seconds × 150 / Vitesse. When the player's bar is full, **everything** stops until they choose, without a time limit. When the opponent's bar is full, they act. If both are full together, the player goes first. Pausing, opening the guide or leaving the page stops time.

### 3.3 Actions

**Ref(L) = 134.5 + 19.45 × L**: what a balanced hero has at that level in Vie, Force or Défense, with their stars lit evenly. A whole duel is measured by it, so that it stays the same at every level.

**Blow = Ref(opponent's level) / 4 × attacker's Force / target's Défense × multiplier × luck**

**Luck** is drawn evenly between 0.85 and 1.15 for each blow, on both sides, so that no fixed sequence wins and each star helps a little. Coup pour coup has none of its own: it sends back the blow as it was received. The opponent's choice of move varies too.

| Action | Effect |
|---|---|
| Attack | A blow, × 1 |
| Trick | The next attack is × (1 + Ruse / Ref(opponent's level)). A hit taken before it halves this bonus, once, unless the player was protected. Not possible while a whole trick is waiting. Against a guard, the bonus is lost (3.4) |
| Protect | Damage taken × 0.22 until the player's next turn |
| Coup pour coup | Last blow received × 1.5 × Divin / Ref(opponent's level), at most × 2.5, ignoring protection. That blow is then used up. Recharges in 4 turns |
| Les sandales ailées | A blow that comes before the hero's next turn misses him, and gives back 0.45 × Divin / Ref(opponent's level) of his energy, at most a full bar. Recharges in 4 turns |
| Ambroisie | Uses the turn. +20% of Vie |
| Vin de Maron | Uses the turn. Next attack × 1.8, damage taken × 1.3 until then |
| Moly | Uses the turn. Cancels the big blow being prepared |

**Other abilities** depend on Divin in the same way, recharge in 3 to 5 turns, and must change *when* the player acts, not only add damage. They are balanced when the hero wins as often as the limits in 3.7 ask.

### 3.4 Opponents

An opponent has Défense = Ref × *r*, Vie = Ref × *v* / *r* and Force = Ref × *f*. **Resistance *r*** changes what the player sees, not the difficulty: less health, but each blow takes less. It is 1.8 for a human, whose health is then about the hero's, and 1.5 for a monster, who keeps clearly more. Coup pour coup is divided by *r* too. Checked on the three duels of the Minotaur tale: win rates stay within two points. Their style gives the rest. The Vitesse of a style is × (90 + L) / 98, up to level 43: opponents become faster as the hero does, and he keeps the same small lead.

| Style | Vitesse | Attack / prepare / protect | Big blow | *v*, *f* Easy | Medium | Hard |
|---|---|---|---|---|---|---|
| Swift (Taurus) | 150 | 62 / 38 / 0 % | × 2.9 | 1.2, 0.85 | 1.3, 0.75 | 1.05, 0.95 |
| Heavy (Minotaur) | 120 | 55 / 45 / 0 % | × 2.6 | 1.4, 0.8 | 1.4, 1.1 | 1.4, 1.4 |
| Guarded (Deucalion) | 140 | 38 / 24 / 38 % | × 1.9 | 1.2, 1 | 1.8, 0.85 | 1.8, 1.15 |

- A protected opponent takes half from normal attacks until their next turn. A tricked attack gets through, but loses the bonus of the trick: it counts as a normal blow, × 1. The trick is better kept until the guard is lowered. An ability ignores the guard.
- A hint is always shown while a big blow is being prepared.
- These *v* and *f* suit a balanced hero. **They are a starting point**: each duel is then tuned for its own hero (section 4, step 3).
- A new style may be added when the myth asks for it, with one clear thing to learn.
- What belongs to one opponent rather than to a style is their habit (3.8).

### 3.5 Levels and difficulty

- **Tale level**, from the number *N* of *other* tales of the same mythology the player has finished, battle or story, at any difficulty: the whole part of 0.5 + √(0.25 + 8.4 × N). It gives 1, 3, 4, 5, 6 for N = 0 to 4, then 9 for 9 and 14 for 24. Playing a tale again does not count twice. The reasons are in ADR 0012 and ADR 0013.
- **Recommended level**: the tale level in Easy, + 3 in Medium, + 8 in Hard. In Easy it is never above the player's own level. Recommended power is 825 + 100 × that level: 925, 1,225 and 1,725 for a first tale. Hard asks for training: winning Easy then Medium leads to level 6 after a first tale.
- **It is set when the player starts the tale**, and stays the same in that run, through defeats, retries and pauses. A run given up and started again takes the level of that day.
- **The first win at a difficulty fixes its level for good.** The other difficulties of the same tale keep following the rule until they are won.
- The list of tales, the hero setup and the suggested difficulty use the fixed level, or the one the tale would have if it started now.
- **Opponent's level** = recommended level + 0.75 × the levels the player has above it. Coming back stronger always helps, but an old tale never becomes empty.

### 3.6 Progress and items

- Going from level L to the next costs 100 × L XP.
- First win: Easy 600, Medium 900, Hard 1,200. Then 50%, and 25% for every later win at the same difficulty. 20% less per level above the recommended one. Never under 25% of the first win, whatever the replays and the level: training always pays. An answer that only looks closer, without changing a duel, adds 10% of the first win.
- Story episode: 200 XP the first time, and 20 for each of its five clues, once each. Consumables: one for finishing it the first time, one at two clues, one at four. Played again, it only pays for the clues, and the steps, not reached before.
- **Items** give a share of 130 + 17 × L, rounded to 5: common 10%, rare 20%, unique 30%, so +20, +40, +60 at level 4. On Vitesse: +10, +15, +20 at level 8, growing as the Vitesse of opponents does (3.4). A second item on the same stat counts half.
- Rare and unique items also have one small effect in duels, taken from their myth, such as a first protection that takes no time. It must change a decision, not only add damage. The stat is lowered if needed, so that the whole stays worth its rarity in automated duels. Common items only add to a stat. Each effect works once in a duel:

| Item | Effect | Stat | Careful player in Hard, after either answer |
|---|---|---|---|
| Couronne d'Ariane, rare | The first trick is not weakened by a blow | Divin 20%, unchanged | 69 · 37%, against 69 · 36% with the stat alone |
| Corne du Kératon, unique | The first guard takes no time, and lasts one action longer | Force 10% instead of 30% | 87 · 64%, against 82 · 40% for a plain 30% |
| Bassine de Sciron, rare | The first use of the ability does not have to recharge | Ruse 20%, unchanged | 58 · 92%, against 51 · 88% with the stat alone |
| Pin de Sinis, unique | The first attack on an opponent preparing a big blow stops it | Force 10% instead of 30% | 66 · 91%, against 64 · 95% for a plain 30% |
| Casque d'Hadès, rare | The first trick serves two attacks | Défense 10% instead of 20% | 48 · 64%, against 45 · 64% for a plain 20% |
| Bouclier-miroir, unique | The first big blow received under a guard fills the energy: the hero answers at once | Divin 10% instead of 30% | 74% on average over the seven duels, against 71% for a plain 30% and 65% without it |
| Lyre d'Orphée, unique | The first object used takes no time | Ruse 20% instead of 30% | 50 · 74%, against 45 · 78% for a plain 30%. With Ambroisie, 76 · 95% against 58 · 90% |

  The shield was measured in lot 2f, added to the items expected in Hard. It brings the most against Sciron and Périphétès (+ 21 and + 11 points), and nothing to Persée, who dodges the looks of Méduse. The others were measured before lot 2c, at level 9, wearing that item only: the first two on the Minotaur of lot 1a, after either answer (51 · 25% with nothing), the next two on Périphétès, without an answer that helps, then acting first (42 · 80% with nothing), the cap on Méduse at level 12, in the same way (31 · 48%), and the Lyre on the Minotaur at level 11, on the worst and the best path (35 · 63%; with Ambroisie alone, 48 · 80%). With the full 30%, the horn wins 95 · 77%: too much for one item.
- Item slots: one at level 1, two at level 3, three at level 10, and one more with « Rocher de Trézène » (3.9). Two consumables per run, at most five of each owned.
- The first win in Easy gives its item. The one of Medium and of Hard is put on sale at the market by the first win there (3.11). Later wins give one consumable, chosen among three. A story episode still gives its item at once.
- In Easy, each retry has +10% health, up to +50%.
- **Effects of choices**, always told by an outcome scene (section 4): *full bar*, energy at 100% at the start; *less energy*, the opponent's bar starts 50% late; *more health*, 5%; *less health*, 25%, because it always comes with an opponent who strikes first; *enraged*, Force × 1.09 and Défense × 0.9; *less defense*, Défense × 0.84; *plain hints*, each big blow is announced plainly with its icon, instead of being hinted at.

### 3.7 Balance limits

Automated players play each duel 1,000 times, with a fixed random seed, at the recommended level of **tale levels 1, 5, 10, 20 and 30**, after every path of answers, with their stars lit evenly where the map is open, and the items expected at that point: none in Easy, one common in Medium, a common and a rare in Hard. The build fails outside these limits:

| Automated player | Easy | Medium | Hard |
|---|---|---|---|
| Careful: reads hints, uses every action | at least 95% | 80 to 97% | 55 to 85% |
| Distracted: misses some hints, rarely tricks | 60 to 95% | 25 to 65% | 5 to 50% |
| Only attacks | at most 80% | at most 35% | at most 10% |

A careful duel lasts 6 to 16 player turns.

At the tale level where a new player meets the duel, and at tale level 20, they also check that a careful player who always lights the stars of one stat first, and goes through others only to reach them, wins at least 30% in Medium, that no single item or consumable makes them win more than 95% in Hard, that each level of training helps in Hard, and that three levels under the first Hard of the game the careful player wins under 10%.

**What was checked** with a throwaway simulation: with the table in 3.4, results stay about the same from level 1 to 40, and their average is within the limits. A single level can fall outside, mostly against swift opponents (Taurus in Medium at level 4: careful 72%), which is why each duel is tuned. Tuning only *v* and *f* for the three other profiles, against the opponents that suited them least, reached the careful and attack-only limits in 11 cases out of 12; the last was one point over. Over the 49 Greek tales in the order of the list, a player who wins every difficulty once is 2 to 5 levels under the Hard of the next tale until the twentieth, except the very first ones, then at most 2 under and 1 above (`tests/game/progress.test.ts`).

**What lot 1a found**, with the real rules, one-stat builds and a balanced hero:

- Ruse and Divin builds failed in Hard against swift opponents because of the starting values, not the formulas. A long duel against weak blows leaves nothing worth sending back, and swift blows spoil most tricks. With less health and more Force (*v* 1.05, *f* 0.95), the careful player wins 64% with Ruse, 60% with Divin, and 63 to 81% with the other stats; the old values gave 20%, 4% and 23 to 26%. The table in 3.4 now starts from there.
- The two answers of a choice can be 20 points apart in Hard, so a duel is tuned on both.
- An opponent may prepare more or less often than their style, by 10 points at most, when no *v* and *f* fit.
- With Ambroisie at 40% of Vie, the careful player won 98 to 100% of Hard duels after the better choice, over the 95% allowed. At 20%, 95%.
- Without luck, an extra point often changed nothing, because the number of blows needed stayed the same. With 15%, each one helps, and the averages barely move.
- With the Minotaur tuned for Hard as a level 9 duel, the careful player wins 0 to 3% at level 6, 16 to 43% at level 8 and 56 to 84% at level 9, depending on the answer given before (table in `docs/roadmap.md`).
- With both answers of a choice to satisfy, few values fit: the Minotaur prepares a charge 37% of the time in Medium and 54% in Hard, instead of 45%.

**What lot 1b found**, with the three duels of the whole tale:

- Answers add up: with *more health* at 15% on top of a full bar, no *v* and *f* kept the careful player within the limits on the four paths to the Minotaur, 35 points apart. At 10%, and with *less health* at 20%, they are 22 apart in Hard and every limit holds.
- With *plain hints*, the distracted player misses about one big blow in ten instead of four, and answers most of the others as the careful one does.
- Against a swift opponent, striking first is worth a lot. Taurus is the narrowest duel to tune: more health, less Force, and big blows more often than his style in Easy and Medium (table in `docs/roadmap.md`).

**What the second round of lot 1b found**, with resistance and a guard that cancels a trick:

- Win rates of Taurus and the Minotaur moved by one point at most, so resistance changes what the player sees, not the difficulty.
- A guard that cancels a trick costs the careful player 3 to 5 points against Deucalion in Medium and Hard. Keeping the trick, under a guard of one's own, until the other is lowered is the best answer.

**What lot 2 found**, with La route d'Athènes and Le Minotaure at its new levels:

- `npm run tune` searches the values of a duel on every path in a few seconds. The six duels fit without leaving their style.
- Two answers that help too differently cannot share a duel: an *enraged* Procuste against one surprised in his sleep (*full bar*) stayed 25 to 30 points apart in Hard, whatever *v* and *f*. With *less defense* instead, they are 15 apart. Change an effect before the numbers.
- A figure who cannot be awake, or must not be fought hand to hand, can still give a duel: in Méduse, the snakes strike and the big blow is a look, with the same rules. Since lot 2d she is reached, not beaten (3.8). The opponent has a `gaze` flag, for the drawing only.
- « Item expected at that point » is now the one the tale itself gives, so that a new tale never changes the tuning of an older one.

**What lot 2c found**, when every duel had to hold from tale level 1 to 30:

- One correction shared by every duel was enough, without a table of numbers by level. The hero grew in ways that opponents did not follow: his points made him faster, his tricks and his power were measured by Base, which grows more slowly than his Ruse and Divin with their points, and opponents grew by 23 a level where a balanced hero grows by about 19. With one Ref for everything and a Vitesse that grows on both sides, the careful player's results stay within a few points from level 1 to 30.
- A hero who plays exactly three turns for two of his opponent's makes results jump from one level to the next. The heavy style went from 115 to 120 to stay away from it.
- Two answers that each let the hero act early add up too much against a swift opponent. Training on the deck before Taurus now gives health instead of the first move.

**What lot 2e found**, with stars instead of points:

- Lit evenly, stars give the stats that points spread out did, within 5%, as long as the map is open. A level 9 player with one constellation has 9 stars waiting, and is about 4% weaker: three levels of training are worth much more.
- An automated player lights only what a real one can: the tales before theirs in the list are finished, and their own from Medium on.
- A hero stronger in Force helps the player who only attacks more than the careful one: Thésée has more Vie and Défense than the base, and a little more Force.
- Fewer stars of one stat early in the game make results vary more from one tale level to another, and swift opponents feel it most: a difference of 3% in Vitesse can change a win rate by 10 points. Three changes brought every duel back inside the limits. The third stat of a constellation is one of its large stars. The big blows of a swift opponent are stronger, which only punishes those who do not read them. And the habits that weigh most on a distracted player are lighter in Hard.
- Two written rules of the automated careful player were wrong: he spent Marteau de Procuste in place of the hero's power, or of a trick that a blow could spoil, and the Chant in place of a dodge that was ready.
- A third technique was worth more than the third star it costs: several duels went over 95%. The blows of four techniques, the habits of Taurus, of the Minotaur and of Méduse, and the effects *more health* and *enraged* were lowered a little, and the duels tuned again.

**What the real figures of the constellations found**, with five to eleven stars in each:

- A constellation with nine stars gives its main stat in larger steps, which swift opponents and the first levels feel most. The third stat on a large star helped again: L'Agenouillé gives Vie with his last star.
- A new player in Hard has one constellation, whole already three levels before: training there adds less than it did. Procuste's guard gives back a little less at every difficulty, and the look of Méduse drives back a little more in Hard (3.8).

**An item that makes the opponent lose their energy** when the hero protects himself was tried for the Lyre d'Orphée: it gains nothing, because the big blow only comes one turn later, once the guard is over (28 · 58% against the Minotaur, less than with nothing). Stopping time for the hero is worth more than sending it back for the opponent.

**Les sandales ailées**, against three opponents of level 12 in Hard, in automated duels. The careful player wins 22% against a swift one without the ability, and 55% by keeping it for the big blows. Used every time it is ready, it falls to 8%. A dodge that waited for the next blow, however late, was always worth using (71% and more), so it only lasts until the next turn. Without the energy given back, Divin changed nothing.

The abilities of the other heroes are not simulated yet.

### 3.8 Habits and techniques

**A habit** is the way of fighting particular to one opponent, at every difficulty, weaker in Easy. Périphétès has none: he teaches the basics. What a style only added in Hard before lot 2d is now the habit of one opponent, and no longer belongs to the style.

| Habit | Opponent | Easy · Medium · Hard |
|---|---|---|
| Strikes twice: an attack is followed by another, × 0.4 | Sciron | 20 · 35 · 50% of attacks |
| Thorny guard: a normal attack on his guard is given back. A trick that is ready avoids it | Procuste | × 0.14 · 0.16 · 0.17 |
| Second wind: faster once he has half of his health or less | Taurus | Vitesse × 1.05 · 1.07 · 1.21 |
| Charges again: a big blow is followed by the preparation of another, never three | The Minotaur | 30 · 33 · 33% of big blows |
| Reads tricks: takes his guard when a trick is ready | Deucalion | 40 · 50 · 60% of his turns, beside his usual guards |
| Pushes back: a blow received without protection gives back a part of the way | Méduse | 2% for a bite; 8 · 12 · 16% for her look |

**A goal** is what wins a duel, and belongs to its content: beating the opponent, or `reach`, reaching them. The formulas are the same, so every stat, item, trick and object keeps its use. Only the display changes: « Avancer » instead of « Attaquer », and the health of the opponent shown as the way left, always 60 steps from its start, whatever the level. What a blow gives back never goes past that start, and a guard or a dodge gives back nothing. Only protecting oneself never wins, and lasts no longer than against the other opponents (at most 44 turns).

**A technique** is a move learned from a tale. It belongs to the player: any hero can take it into a duel, two at a time, three with « Troisième technique » (3.9), each used once. It is learned at its moment of the tale (`docs/greek-cycles.md`), even in the middle, and kept after a defeat or a run given up. It fills a free place by itself. Those taken can change before each duel and after each defeat, at every difficulty; stars and items stay as they were.

| Technique | id | Blow | Effect | Fails against |
|---|---|---|---|---|
| Ruade | `kick` | × 0.8 | The opponent's energy goes back to 0. A big blow being prepared stays prepared, but comes later | Sciron, the Minotaur |
| Prise du lutteur | `hold` | × 1.15 | Goes through a guard, and removes it | |
| Marteau de Procuste | `hammer` | × 0.7 | The opponent's Vitesse × 0.5 until the end of their next turn | Procuste |
| Charge | `charge` | × 1.7 | Until the hero's next turn, damage taken × 1.5 | Taurus: × 1, and open all the same |
| Regard de pierre | `gaze` | × 0.6 | The opponent's energy does not move until the hero's next turn | Méduse |
| Chant d'Orphée | `song` | None | Cancels the big blow being prepared, and the hero plays again at once. Not possible at another moment | Deucalion |

- It uses the turn, except the Chant. It neither uses nor gains from a trick or the Vin de Maron, and the effects of items are for the four actions only.
- A guard softens its blow, as it does a normal attack, but gives nothing back.
- One that fails still lands its blow, and is used up.

- « Efficace » is written for the techniques in the `answers` of the opponent (`opponents.yaml`), « Sans effet » for the one in `fails`, once tried against them. Their habit is told once they have been met in a duel, or before with « Œil des Grées ».

**Limits with techniques.** The limits of 3.7 hold without any. With them, a careful player who uses them well, in Hard, after every path, at the tale level where the duel is met and at 20, over the fifteen pairs: no pair wins more than 95%; the best wins at least 8 points more than none, and at least 8 more than the worst; none does worse than none by more than 3 points. With « Troisième technique », none of the twenty sets of three wins more than 95% (3.9).

**What lot 2d found:**

- Stopping or emptying the energy of the opponent for one turn only moves their blow: with a blow of × 0.2 or 0.5, Ruade and Regard de pierre gained nothing, as the first try at the Lyre d'Orphée (3.7). At × 0.8 they are worth about 10 points.
- Marteau de Procuste over two turns won up to 33 points against the Minotaur, and up to 100% of the duels: one turn is enough.
- A technique must replace an attack or a guard, not a trick, which is worth more than Prise du lutteur.

### 3.9 Stars

A mythology has one map, shared by its heroes. Greece has twelve constellations and 93 stars (`content/greek/constellations.yaml`, `docs/greek-cycles.md`).

- A constellation has the name, the shape and the tale of a real one. Its stars are real stars at their real places, seen from the ground: north above, east on the left. They are moved only to leave room for a thumb, and never change their order from left to right or from top to bottom.
- **The number of stars is free**, from five to about a dozen: what the figure needs to be recognised. What is limited is the whole map: a whole game must light 60 to 70% of it.

- A constellation opens when its tale is finished for the first time, at any difficulty.
- The first star of a figure can be lit at once, the others when they touch a lit one. It is at one end of the figure. The last three are large. The main stat has about half of the stars, then the second, then the third, and each stat is the main one of two constellations.
- A lit star stays lit. The place of a star in its list never changes, since saves refer to it. « Annuler » takes back the last ones until the map is left. Stars can wait as long as wanted.
- A run keeps the stars it began with, at every difficulty: none is lit between a defeat and the next try.
- A player who finishes the 49 tales with every difficulty won once has 56 stars, 60.2% of the map: no figure can grow any more, and never more than 3 waiting (`tests/game/sky.test.ts`).

**A whole constellation gives an ability**, for every hero of the mythology, as soon as its last star is lit. There is nothing to equip. Four exist, one for each tale made:

| Ability | id | Effect |
|---|---|---|
| Rocher de Trézène | `extra-item` | One more item slot than the level gives |
| Demi-tour | `choose-again` | Once in each run, « Refaire ce choix » on the scene that shows what a choice caused. The run goes back to the choice: its effect, and the XP it would have paid, are gone. Announced before the answer, see below |
| Troisième technique | `third-technique` | Three techniques in a duel |
| Œil des Grées | `known-styles` | How an opponent fights is shown before the first duel |

A run keeps the abilities it began with, like its stars.

**Demi-tour is announced before the choice.** Under the answers, a small sign shows its icon and its name, without a border: it is not an answer. It is there only when at least one answer leads to an outcome scene, where the ability works. An answer against the myth does not count, since it always comes back for free. Once used, the sign is grey, its name struck through, until the end of the tale. Without the ability there is nothing, not even a padlock. A run keeps three states: not owned, ready, used.

**Eau du Léthé** puts out one constellation, whole or not: its stars wait again, and its ability stops. One is won with the first victory in Hard of each battle episode, once per episode. It is used on the map only, after a question, and « Annuler » cannot take it back. What it changes is for the next run: an unfinished one keeps its stars.

**Limits with abilities.** The limits of 3.7 and 3.8 hold without any. With them, in Hard, after every path, with the constellation of the ability lit first, a careful player wins at most 95%: with each of the twenty sets of three techniques, and with each common or rare item added to those expected. Both at the tale level where the ability can first be had, and at 20. Demi-tour and Œil des Grées change no number: each answer already has its own limits, and the automated careful player already knows the habits.

An automated player counts the tales that are made before the others, since a real one cannot finish a tale that does not exist. A new tale can therefore move the results of the older duels a little: run their tests again with it.

### 3.10 Weapons

**A weapon** changes « Attaquer », and only that: never a technique, the power of the hero or an object. It adds to no stat, so it does not count in the power, as techniques do not. It belongs to the mythology (`weapons.yaml`), and all its heroes can carry it. On the stage and in the scenes, each hero is drawn with the one of their myth; the one carried is the icon of « Attaquer ».

- One is always carried, and the last one is kept for every hero. It changes in the hero setup, and before each duel, after a defeat too, like techniques.
- The first one is there from the start. Another is won by finishing its tale for the first time, at any difficulty. It is not carried by itself: the next hero setup says « Nouveau » until the list is opened.

| Weapon | id | Won with | Traits |
|---|---|---|---|
| Épée d'Égée | `aegeus-sword` | From the start | None |
| Massue de Périphétès | `periphetes-club` | La route d'Athènes | Traverse la garde, Lente |
| Harpè d'adamant | `adamant-harpe` | Méduse | Achève, Coups légers |

| Trait | id | Effect |
|---|---|---|
| Traverse la garde | `through-guard` | A guard does not soften the attack, and a thorny one gives nothing back. The bonus of a trick is lost all the same |
| Lente | `slow` | Vitesse − 3% |
| Achève | `finish` | An attack ends the duel when the opponent has 20% of their health or less |
| Coups légers | `light` | A blow × 0.92 |

**Limits.** Those of 3.7 to 3.9 hold with the first weapon. Without improvement, for the careful player in Hard, on average over the paths of each duel, where it is met and at tale level 20, two weapons are at most 10 points apart, and each is the best against at least one opponent (`tests/duels/weapons.test.ts`).

**What was found:**

- A careful player already goes round a guard with a trick, so « Traverse la garde » is worth little to them, and a little less Vitesse costs a lot: at − 10%, the club won 21 to 33 points less than the sword against the fastest opponents. At − 3%, 6 at most.
- With the club, the automated careful player strikes Procuste at once instead of preparing a trick that his guard would waste.

### 3.11 Bronze and the market

**Bronze** is won by finishing tales, and belongs to one mythology. It is paid with the XP, for the whole tale; a run given up pays nothing. A new tale pays well, the same one again little: weapons and items are a reason to finish another tale. Every amount is content (`trade.yaml`).

| | Easy | Medium | Hard |
|---|---|---|---|
| Each duel, first win of the tale at this difficulty | 15 | 20 | 30 |
| Each duel, later wins | 4 | 5 | 8 |

A story tale gives 30 the first time, and nothing after. At the forge, the three improvements of a weapon cost 120, 300 and 600 (3.12). At the market, a rare item costs 30, a unique one 50, a consumable 20.

| The player has | Bronze won |
|---|---|
| La route d'Athènes in Easy | 45 |
| The two first battle tales in Easy, and Orphée | 120 |
| The four tales made, every difficulty won | 485, of which the six items cost 240 |
| About 40 duels and 29 story tales, all of Greece | About 3,470 |

`tests/game/market.test.ts` plays these tales and checks the amounts.

**The market** opens with the first tale finished. It sells the items of Medium and Hard of every battle tale, once their win has put them on sale, and the consumables, five of each at most. An item that was bought leaves the stall. Nothing is sold back, and nothing costs real money.

### 3.12 The forge

**An improvement** is paid once, in order, three for each weapon, and opens two effects. One works at a time: a tap chooses it, and changing is free. Nothing is chosen for the player. A run keeps the effects it began with, like its stars. The pairs are content (`weapons.yaml`), the rules are shared (`WEAPON_EFFECTS`), and the same effect on two weapons is the same everywhere. Improvements do not count in the power.

| Weapon | I, 120 | II, 300 | III, 600 |
|---|---|---|---|
| Épée d'Égée | Riposte or Ouverture | Élan or Finesse | Estocade or Sang-froid |
| Massue de Périphétès | Secousse or Équilibre | Martèlement or Riposte | Ébranlement or Ouverture |
| Harpè d'adamant | Crochet or Ouverture | Élan or Sang-froid | Riposte or Finesse |

| Effect | id | Rule |
|---|---|---|
| Riposte | `riposte` | The first attack after the hero's guard took a blow: × 1.15 |
| Ouverture | `opening` | The first attack of the duel: × 1.17, and never more than × 3 with a trick and the wine |
| Élan | `surge` | Each attack makes the next use of the power 20% stronger, twice at most |
| Finesse | `finesse` | A trick stopped by a guard stays ready; the attack is a normal blow |
| Estocade | `thrust` | The opponent has 30% of their health or less: × 1.2 |
| Sang-froid | `composure` | The hero has 30% of his health or less: Vitesse × 1.1 |
| Secousse | `jolt` | Each attack takes 5 points from the energy of the opponent |
| Équilibre | `balance` | Half of « Lente » |
| Martèlement | `pounding` | Each third attack: × 1.1 |
| Ébranlement | `breach` | Each attack takes 3.5% of their defense until the end of the duel, twice at most |
| Crochet | `hook` | The first attack on a guard goes through it, with the bonus of a trick, removes it, and leaves half of their energy |

The forge opens with the first tale finished.

**Limits**, for the careful player in Hard, after every path, where each duel is met and at tale level 20, without technique (`tests/duels/forge.ts`, one file for each weapon):

- Each of the 24 finished weapons wins at most 95%, and at most 3 points less than the same weapon without improvement.
- Each effect alone adds 2 to 12 points on average over the duels, and each one of a pair is the better one against at least one opponent.
- Who only attacks wins at most 15%. **One exception:** against Procuste, with what goes through his guard: up to 55% with the club, and 25% with « Crochet ». His guard, which gives blows back, is what stops that player there, and no numbers of his duel bring the club under 25%.
- A result outside its limit over 1,000 duels is played again over 10,000: at 1,000, chance alone moves it by 2 points.

**What was found:**

- The numbers of the definition were too strong: a duel lasts nine to twelve turns, so an effect serves often. With them, on average over the paths, the finished club won 92 to 99% of six duels out of seven, and the sword and the harpè up to 96%.
- A faster recharge was worth nothing: the power already waits for its moment. « Élan » makes it stronger instead.
- Sciron in Hard has a little more health and a little less strength, so that the three weapons stay within 10 points.

## 4. Making an episode

The same steps for every episode, done by agents without the author. The list of episodes, heroes and opponents comes from the mythology's list (`docs/greek-cycles.md`), already approved. Each step has a skill in `.claude/skills/`, and leaves a file in the episode's folder.

| # | Step | Result | Finished when |
|---|---|---|---|
| 1 | **Research** | `research.md`: versions of the myth, sources read, figures, places, objects, what is disputed | Every fact has a source that was opened and read, with its reference |
| 2 | **Design** | `episode.md`, on the model of the Minotaur: scenes, choices with their clue and effect, duels, rewards, cards, drawings needed | Characters, main events and ending follow the sources; both answers to a choice can win; every item and card comes from the myth |
| 3 | **Numbers** | Hero profile and ability, opponents' styles, *v* and *f* | Automated duels within 3.7, with each choice and each item. Change *v* and *f* first, then the style; never the general formulas |
| 4 | **French texts** | Scenes, dialogues, hints, cards | 60 to 80 words a scene, 25 to 45 for an outcome scene, 10 to 30 for a link, short dialogue, a clue before each choice, names from `content/glossary.md`, sensitive themes told gently |
| 5 | **Drawings** | Poster, places, characters, cards, items, in the mythology's style | Checked on screenshots, at phone and computer sizes, next to approved drawings |
| 6 | **Fact check** | `factcheck.md` | Done in a fresh session that did not write the texts: every card and every claim against its source; nothing left in doubt |
| 7 | **Play** | Automated playthrough of every path, screenshots of every screen | All checks of section 7 pass |

- **Outcome scene:** each answer that changes a duel, and every answer of a story episode, leads to its own short scene: one picture and 25 to 45 words, showing what the choice caused. When the duel comes next, the scene ends on its first move and says why it starts that way. When the duel comes later, the scene leads back to the story, and the label in the duel recalls it. It never says what the other answer would have given.
- **Link:** each change of place or time, each scene after a duel, and the strong moment of a story, begins with one or two sentences, 10 to 30 words, on the black screen that names the place. They answer: where are we, how much time has passed, why are we here, and what did the victory change. Example: « Minos a salué ta victoire. Mais le tribut reste dû : demain, vous entrerez tous dans le Labyrinthe. » Links may invent small moments, never an event of the myth, and are part of the fact check. When the scene before can end on two answers, the link must follow from both.
- **Order:** 1 and 2 first; then 3, 4 and 5 can run together; then 6 and 7.
- **Pull requests:** one for steps 1 and 2, one or several for drawings, one for anything the rules lack, then one that holds steps 3, 4, 6 and 7: the tale is playable as soon as its `episode.yaml` exists, and the checks ask for its texts, its numbers and its `factcheck.md` together.
- **When stuck:** a doubtful fact is left out of cards. If the myth does not fit the rules, or needs a new rule or screen, that episode stops and the question goes to the author; the others continue.
- **New hero:** the ability in the list is a direction. It becomes final at step 3, and is then the same in all of that hero's episodes.
- **End of a cycle:** the author receives the address, what is new, what to judge, and the doubts that were settled.
- **Recipe:** when the author corrects something that could happen again, the skill is corrected in the same pull request.

**A new mythology** starts with three things for the author to approve: its list of cycles and episodes with opening numbers, its look (poster, difficulty symbols, card style), and its three consumables with the same three effects.

## 5. Technical choices

| Subject | Choice | Record |
|---|---|---|
| Game | TypeScript, Vite, Preact. SVG and CSS drawings, Web Animations API. No game engine | ADR 0008 |
| Episodes | Structured data files checked against a schema. No ink | ADR 0008 |
| Platform | A website that can be installed and works offline once loaded | ADR 0009 |
| Saves | On the device; save codes just before the public release | ADR 0009 |
| Hosting | Azure Static Web Apps, free plan. Lot 1 needs hosting only: no function, no storage | ADR 0010 |
| Merging | GitHub merges into `develop` when every check passes | ADR 0007 |

### Layout

```
src/rules/      duel, progression, rewards: pure functions, no display, no clock, seeded randomness
src/ui/         screens and components
src/art/        SVG drawings and animations
src/save/       save format and versions
content/        episodes, heroes, opponents, items, cards, consumables; French texts in separate files
api/            functions: save codes and reports (online lot)
tests/          rules, automated duels, content, screens
```

`src/rules` never imports from the others. Adding an episode, an opponent, an item or a card must not need a change in `src/ui`.

### Episode format

An episode has a `kind`: `battle` or `story`. A story episode has no duel, no `items` by difficulty and no `episodesBefore`; `episodesBefore` says how many tales are finished when a new player meets a battle: only the balance tests and lent players use it. A story episode has its strong `moment` and, sometimes, one `item`. `noticed` marks the answer that uses a clue. `technique`, on a scene, a duel or a story episode, is the one learned when it is left, won or finished. The schema refuses anything but five clues in five choices.

Texts are referenced by key, so that a language can be added without touching the structure: the texts of the scene `labyrinth` are under `labyrinth` in `texts.fr.yaml`. An answer that changes a duel has a `labels` list there: what the duel recalls, one label for each effect. A scene in a new place or moment has an `opening` there: the `name` on the black screen, a few words of `detail`, and the `link`. A duel has an `announce`: a few words about the opponent. One with another goal than beating them has `goal: reach`, a `goal` text, and the opponent a `far` place: where they stand at the start of the way. The schema is `content/schema.ts`.

```yaml
id: theseus-minotaur
scenes:
  - id: labyrinth
    picture: { place: labyrinth, figures: [{ id: theseus, expression: worried, x: 70, y: 172 }] }
    choices:
      - id: put-out-torch
        clue: labyrinth.text       # where the text hints at it
        effects: [{ kind: full-bar, who: hero }]
        next: in-the-dark          # its outcome scene (`outcome: true`), then the duel
      - id: walk-to-noise
        clue: labyrinth.text
        effects: [{ kind: full-bar, who: opponent }, { kind: less-health, who: opponent }]
        next: heard
```

```yaml
kind: story
moment:
  id: climb                   # its texts: title, picture, hold, words, pauses, last
  part: 7
  drawing: way-up             # in MOMENTS, src/art/registry.tsx
  words: [0, 0.27, 0.93]      # how far the hero is when each of them comes, from 0 to 1
  last: [0, 2, 5.5]           # then what happens at the end: when each comes, in seconds
  seconds: 10
  next: end
item: orpheus-lyre
```

### Saves

One versioned document. By mythology: level, XP, lit stars, Eau du Léthé, the weapon carried and those just won, the improvements paid and their effects, bronze, the items just put on sale, items, consumables, techniques learned, taken, and tried against each opponent, opponents met. For all of them: cards, finished episodes by difficulty, the level of each difficulty won, story episodes with their clues, scenes read, settings, unfinished runs with their level and the stats the hero began with. A newer game must read every older version; each change of format comes with a test on a saved example. When the stars of a map change, those already lit there wait to be lit again, and nothing else is lost. The game asks the browser to keep the data and suggests installing after the first finished episode. An unreadable save is never erased silently: it is kept aside and the player is told. This holds from the first release on: until then only the author plays, and a new format may start a new save (`CLAUDE.md`, « Rules »).

### Online part, just before the public release

Save codes and reports share the same small function and storage. A report holds a reason, a place (episode, scene or card), the game version and an optional detail of 500 characters at most: no name, email or stored network address. Sending is limited per minute; without a connection, it is sent later. If reports turn out to need more than this, they are postponed.

### Health bars in a duel

One bar is worth **250 health**, for both fighters, and both use the **same colours in the same order**: red for the last bar, then gold, green and blue, so that a colour means the same amount on both sides. More health is shown as bars laid over each other. The number is written inside the bar. Under it, one small square per full bar still waiting below, emptied when that bar is reached: nothing is told by colour alone, and there is no « ×2 ». A blow leaves a white trace of what it took, which then shrinks. The rules do not change: the bars only show health.

### The way to an opponent to reach

The bar of the opponent is the way left, in another colour, with a footstep icon and « 28 pas ». They are drawn far at first, on what they sit on, then closer with each step, and the place with them. A blow shows the steps made or lost. The first lesson of that duel says the goal. At 0, one flash, and nothing more is shown. With reduced motion, they change size at once.

### Transitions

Nothing changes at once, and any wait ends with a tap. Times are starting points, to adjust by eye.

- **New place:** fade to black, the name of the place or the moment, then its **link** (section 4) word by word, then the picture and the text. A « Continuer » button closes it, always: nothing to read ever leaves by itself.
- **Same place:** the picture stays; only the figures and the text change, in a crossfade.
- **Text:** the old text fades out completely before the new one starts, while the picture changes. The new one takes its full room from the start, so that nothing moves, then appears word by word in one continuous flow, each word fading in. Buttons come last. A screen reader gets whole paragraphs at once.
- **Answer:** the chosen one lights up at once while the others fade. The first new word comes less than 1 s after the tap.
- **What an answer gives:** just after it, never before, a small sign over the picture shows it for about 3 s: the card with its name, or an eye with « +90 XP ». An answer that changes a duel already has its outcome scene.
- **Duel:** never like a place. The screen is cut in two by a diagonal, the hero above on orange, the opponent below on red, each sliding in from its side, with both names, a few words about the opponent, the goal when it is not to beat them, and a red « Combattre » button.
- With reduced motion, everything appears at once, and the name of a new place is still shown. A scene already read behaves like a new one: a tap shows its text at once, and « Passer » skips it.

### A trick in a duel

While a trick is ready, a gold sign « Ruse », with its icon, stays under the hero's health bar, and « Attaquer » is lit. A blow that weakens the trick empties half of the sign. Protecting oneself or using the ability leaves it there: only an attack uses it. The rules do not change.

### Rewards

They come one after the other, and a tap shows them all: the XP, line by line; then the stats gained, the cards one by one, the item, and the button. Everything is saved before the first movement.

- **Each XP line has its reason**, and the bar fills at each one, stopping at each level, which rings: laurels and « Conte fini en Moyen +900 XP », an eye and the answer that looked closer, « Regarder la danse +90 XP ». A replay says « Rejoué en Moyen », never how many times. The lines add up to the XP won.
- **Bronze** has its line under the XP. An item put on sale says « Nouveau au marché », with its price and a dashed border: it is still to buy.
- **Each card says how it was won**, beside it: the icon of its kind, then « Conte terminé », « Fini en Moyen », or the answer that gave it, in its own words. Cards give no XP, so the two lists stay apart.
- **Choosing a consumable:** all of them stay visible with their number. The chosen one lights up, ticked, its number goes up by one and the others step back. It can be changed until « Continuer », which saves it; closing the game before keeps the choice for later. A kind that is full shows « 5/5 » and cannot be taken. When every kind is full, « Continuer » is open, and a sentence says that the consumable is kept for later, in the collection, with the number of those that wait.

### Story episodes

Playable drawing: `docs/art/mockups/orpheus.html`, approved.

- **A clue noticed** shows the eye sign with « +20 XP » just after the answer, or « Déjà remarqué » when an earlier run has paid it. It is kept for good when the tale is finished.
- **Each answer** has its own outcome scene, of 25 to 45 words.
- **A clue** is a detail of the text and, when it can, of the picture, that leads to the answer.
- **Rewards:** a row of five eyes, lit one by one, with what they earn above the second, the fourth and the fifth. Clues noticed in an earlier run are there from the start, darker. The consumables won are then chosen freely among the three kinds, the same one several times if wanted: a tap takes one, a tap on its circle gives it back. The limit of five and the choice kept for later work as after a battle.
- **Strong moment:** one button fills while it is held, and the picture and the words move with it, for about 20 s. Let go, and everything waits. A tap shorter than 0.25 s goes on alone until the next tap; Space and Enter do the same. With reduced motion, the picture changes without swaying. The engine offers it to every story episode; only the drawing and the words belong to one.

### The place of a mythology

« Entrer » leads to one picture, where each destination is a part of it (`docs/screens.md`, 2b).

- **The screen knows no mythology.** `land` in `mythology.yaml` names a drawing of `LANDS` (`src/art/registry.tsx`), which brings its picture and the place of each sign. The names of the map, the forge and the market are in the texts of the mythology, under `map`, `forge` and `market`: another one has other names.
- A drawing has three frames: `wide`, `tall` and `short`, for a window wider than 7 to 10, a phone, and a phone with little height. The signs are placed in the units of the picture, so each stays beside what it names in every window. The picture goes on around its frame, for the windows of another shape.
- **Only what can be spent has a number.** Cards and tales are counted in « Contes » and « Collection ».
- « Reprendre » opens the tale played last, whether it went on or was only opened again. A tale that the player hides is never offered.
- The save keeps the runs in the order they were played, and the mythology played last (`played`), where the game opens.
- **A choice has its movement**, which belongs to the drawing: 1.1 to 1.7 s. The signs fade, the picture moves, then the next screen appears through a veil. A tap, a click or a key goes straight there. Nothing comes closer, and nothing flies out of the volcano.

| Choice in Greece | While it is looked at | When it is chosen |
|---|---|---|
| Constellations | Small stars that twinkle, with a soft halo | The land darkens, and the other constellations draw themselves |
| Collection | Nothing | Lamps light up between the columns, from the middle, then light falls on the steps |
| Forge | Soft smoke, fine sparks, a slow glow along the lava | Lava runs down to the cave, which lights up, with a glow on the water |
| Marché | Lanterns low | The lanterns light up one after the other, then the windows |
| Contes, Reprendre | The ship rocks | The ship leaves to the right |

- **« Entrer » has its movement too**, 1.1 s, given by the poster (`enter` in `POSTERS`). In Greece a storm is there from the start: a dark sky, lightning behind Zeus, slow clouds, eyes that brighten with it. Then the sky goes darker, much bigger lightning falls on both sides, his eyes flare, and the picture comes closer: the only one that does. Only the poster on the screen moves.
- A movement fades and moves parts of the drawing: it never filters the picture, for phones. Under a sheet, everything waits. With reduced motion, nothing moves, everything is drawn, and a choice opens its screen at once.
- Flashes: never more than three in one second, never over the whole screen.
- **The forge** has its smith (`forge` in `mythology.yaml`, `FORGES` in `src/art/registry.tsx`), who also says how he strikes, and one large drawing for each weapon (`WEAPONS`). The screen knows no mythology.
- **The market** has its keeper, drawn (`market` in `mythology.yaml`, `STALLS` in `src/art/registry.tsx`), and a title of its own (`market-of`). What can be lifted from the counter has the id of its consumable in `data-ware`. The screen knows no mythology.
- No sign covers another, the title, or what it names, in normal and large text (`tests/screens/land.spec.ts`).

### Explaining the game

- In the hero setup, each stat shows in blue what the items add. Its gauge has three parts, in this order: orange for the hero at their level, gold for the lit stars, blue for the items. A dark line separates them, a part that adds nothing is not drawn, and the smallest is still wide enough to be seen. The gauge has no number: a full one is worth 2.1 × (130 + 17 × level), for the six stats and every hero, so that none is full before level 29, with the best items and the stars of one stat lit first (`tests/rules/stats.test.ts`).
- A visible « i » opens one short description per stat, with what makes it: « Thésée 285 », a star « +20 », the items worn « +30 », each in the colour of its part. What adds nothing is left out. The three add up to the number shown, which has no half points.
- Duel buttons show an icon and a name, without numbers. A technique says what it does before the duel, so a tap uses it at once; for a screen reader, its tile says its name and its effect. A number appears on a fighter when a blow lands.
- « Comment jouer » opens from the hero setup, a duel and the settings. A test checks that every icon of the interface is in it.
- The first duel introduces the actions one at a time.
- **The power of a hero** (« Pouvoir » is the word the player reads for an ability) has one page, full screen: the hero, « Pouvoir de Thésée » and its name, one sentence of the myth that gives the reason, two pictures with a few words, when to use it then what it does, and « Compris ». It opens in a duel, with time stopped, just before the first turn it can be used, once per hero; it can be read again from the hero setup and from the pause of a duel. The hero setup and « Comment jouer » use the same words and pictures.
- **Its button in a duel** is gold, with « Pouvoir » above its name, and has three states that differ by their border as well as their light: at rest (thin and dull: it recharges, or would do nothing), ready (gold), best moment (it glows; a thicker border when nothing moves). The best moment of Coup pour coup is when it would take more health than an attack now; the one of Les sandales ailées, when a big blow is prepared and comes before the hero's next turn.

## 6. Quality

- **Phone first:** from 360 × 640 up; computer layout from 900 px wide. Current Chrome, Edge, Firefox and Safari, and the two versions before.
- **Accessible:** all of it usable with a keyboard and a screen reader; text contrast of at least 4.5 to 1; buttons of at least 44 px; nothing told by colour alone; the three text sizes work on every screen.
- **Motion:** with reduced motion, no movement and no shaking, only numbers and bars. Flashes stay soft, and never more than three per second.
- **Fast:** first load under 500 KB compressed, fonts included; duel animations stay smooth on a mid-range phone.
- **Private:** no cookies, no tracking, no request to another site. Fonts are bundled.

## 7. Checks before a merge

One required GitHub check named `build` passes only when all of them do. The screens are shared between several machines, to go faster:

1. Types, lint, format, build
2. Rules, and saves from older versions (from the first release on)
3. Automated duels, within the limits of 3.7
4. Content: files match the schema; every path reaches the end; no text missing; every choice has a clue; every card and item can be won; every card has a source; every episode has a passed `factcheck.md` for its current texts
5. Main screens in a real browser, at phone and computer sizes, including one full episode, offline use and reduced motion
6. Accessibility, automated part

## 8. Done

Every lot, and every cycle, is done when the checks pass and the author can play it at the `develop` address. Agents then list what to play and what to judge. At the end of a lot they stop and wait.

- **1a:** on a phone, choose a difficulty, prepare the hero, play the gate scene, win and lose against the Minotaur at each difficulty, pause.
- **1b:** play from first launch to rewards in each difficulty, win every card except the cycle card, understand every stat and icon without outside help, close and resume, play offline.
- **2:** make three episodes with section 4 without changing the engine for them.
- **Online:** continue a game on another device with a code; send a report.
- **3 and 4:** a cycle is playable from its first to its last episode, and its cycle card can be won.

## 9. Order of work in lot 1

**1a:** project and checks · duel rules and automated duels · episode format and gate scene · duel screen and animations · hero setup, defeat, pause · balance.

**1b:** saves · progression, items, consumables · the other scenes and duels · endings and rewards · mythology, cycle and first screens · collection · settings, guide, offline · fact check · full playthroughs.

Each step is one or more small pull requests.

## 10. Before starting

Done with the author, one confirmation at a time: GitHub repository, branch protection and automatic merge; Azure hosting after a look at prices, with a budget alert; a trial pull request from a cloud session, to prove the whole chain works.
