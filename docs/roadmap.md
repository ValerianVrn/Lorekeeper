# Roadmap

The author validates each **lot** by playing it. Nothing from the next lot starts before that. Inside lots 3 and 4, the next mythology or cycle may start while the author plays the last one. Cloud agents work without supervision inside a lot.

## Lot 0: design everything (finished on 2026-12-27)

Drawings and decisions only. The lot ends when every screen below is approved, and the spec is written and approved.

The full path is in `docs/screens.md`, drawn in `docs/art/mockups/full-path.html`.

| State | Screens |
|---|---|
| Approved | Every screen |
| In lot 3, with each mythology | Egyptian and Celtic posters |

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

- **1a** one duel · **1b** the whole Minotaur episode · **2** three more episodes, made with the recipe · **2b** the power of a hero and the club · **2c** the level of tales · **2d** techniques · **2e** constellations · **2f** the place of a mythology, then weapons, a forge and a market · **3** a first taste of Norse, Egyptian and Celtic, two tales each · **audio** music and sounds · **4** the rest of the tales, cycle by cycle, in every mythology

The author changed this order on 2027-01-01 (questions 241 to 243): the rest of Greece came first before. A new mythology must be content work only, and that was never tried. It is better to learn what does not fit after 4 tales than after 49, and the look, the map, the techniques and the weapons of a mythology need the author more than more Greek tales do. Until lot 4, Greece keeps its four tales.

### Lot 1a: validated by the author

Duels are fun, Hard is worth training for, the link between a choice and its duel is clear. The last remarks are done: placing many points in one gesture, saying what the thread does on a phone, the hero's portrait.

### Lot 1b: validated by the author on 2026-12-30

The whole Minotaur episode, in three rounds: the tale and its screens; then rules, transitions, links and rewards; then the announcement of duels, the « Ruse » sign, what each answer gives and the chosen difficulty. Rules are in `spec.md`, screens in `docs/screens.md`, playable drawings in `docs/art/mockups/`.

`?niveau=9` at the end of the address lends a player of that level, whose progress is kept apart: **to remove before the public release** (`src/save/trial.ts`).

**Answers still open** are with the questions of lot 2, below.

### Lot 2e, last corrections: built, to play

The author played lot 2e on 2027-01-01: "very nice", "otherwise all good". The two corrections of `docs/lot-2e-last-corrections.md` are built: what the stars add has its own part in the gauges, and « Demi-tour » is shown before a choice. No number of a duel and no limit changed.

**What to play**

- `?niveau=9`, the hero setup of Le Minotaure, on a phone then on a computer: no gold at first. Light a few stars from « Constellations », come back, and look at the gold part grow. Then open the « i »
- Light La Couronne boréale whole, then play Le Minotaure: « Demi-tour » is under the answers of « La promesse ». Use « Refaire ce choix », and look at the sign afterwards, there and at the next choices

**What to judge**

- Is it clear what the stars bring?
- Is it clear, before choosing, that the choice can be made again, and thanks to what?

**Settled alone** (easy to change)

- A few stars are worth very little beside a hero: +2 in Vitesse would be less than one pixel. The gold and the blue are at least 4 pixels wide, and take that room from the orange, so the whole length stays right.
- In the « i », the hero has their face, the stars their star, and the items their own drawing, in blue. Two items on the same stat show both drawings and one amount.
- The number of a stat and « Puissance » no longer show half points (« 402.5 »), which a second item on the same stat could bring. Only what is shown is rounded: a duel still counts the half.
- On a computer, the descriptions of the « i » are on one line, in a wider panel over the hero, with the amounts under them.
- « Demi-tour » is light gold, as on « Refaire ce choix ».
- « Dans le Labyrinthe » was already 14 pixels too long for a screen of 360 × 640. The pictures of scenes are a little lower on phones of that size, and with the sign each picture takes the room that its text leaves.
- A run begun before this version, whose « Demi-tour » was already used, shows no sign.

### Lot 2f, part 1, the place: built, to play

Defined in `docs/lot-2f.md`, whose rules are now in `spec.md` (section 5, « The place of a mythology ») and `docs/screens.md` (2 and 2b). « Entrer » now leads to the coast of Greece, where each destination is a part of the picture. No number of a duel and no limit changed, and no save starts again.

**What to play**

- The first page, without touching anything for ten seconds, then « Entrer »
- Each sign of the place, and the way back from each: « Constellations », « Collection », « Contes ». Then the same with a tap in the middle of the movement
- A tale left in the middle with « Quitter le conte », then back to Greece: « Reprendre »
- As a new player, in a private window: « Constellations » is closed until the first tale is finished
- `?niveau=9`: 16 stars wait in the sky
- All of it on a phone, then on a computer, then with « Réduire les animations »

**What to judge**

- Is arriving in Greece a pleasure?
- Is it clear where everything is?
- Are the movements elegant, and still pleasant the tenth time?
- Are they smooth on an iPhone? Only Chrome could be measured here: 60 frames a second at rest and 51 to 55 during a movement, with the processor slowed 4 times

**Settled alone** (easy to change)

- **Three frames instead of two.** The drawing had one for a computer and one for a phone. A short phone (360 × 640) has its own, so that « Constellations » no longer covers the temple, nor « Forge » the cave. The signs follow the picture in every window, tablets included.
- On a phone, the volcano is a little higher than in the drawing, so that the sign of the forge is under the cave.
- On a computer, the signs grow with the window, and « Constellations » is a little to the right, away from the roof of the temple.
- The veil at the end of « Entrer » is dark, not white as in the drawing: a white one would be a flash over the whole screen.
- On a phone, the big lightning falls closer to Zeus, or it would be outside the picture.
- No spark leaves the volcano faster when « Forge » is chosen: nothing must fly out of it. The houses and the stall stay lit by the lava.
- « Contes » alone is as wide as what it says.
- The number of tales finished was told only on the first page: it is at the top of « Collection ».
- « Reprendre » follows the tale played last, even one only opened again, and the list of tales chooses the same one.
- « Comment jouer » explains the three new icons. « Forge » and « Marché » said « Bientôt » until part 2.

### Lot 2f, part 2, weapons, forge and market: built, to play

Defined in `docs/lot-2f-weapons.md`, whose rules are now in `spec.md` (3.10 to 3.12), `docs/screens.md` (5b, 16b, 16c), `docs/greek-cycles.md` and `GLOSSARY.md`. Weapons are won by finishing tales and shared by all the heroes of a mythology; bronze improves them at the forge, and buys at the market the items that wins in Medium and Hard put on sale. New tales pay well and replays little: every amount of the definition is kept. **Your save starts again from nothing.**

**What to play**

- `?niveau=12`: every weapon, every item on sale and 2,500 bronze. « Forge » first: improve a weapon to the end, change its effects, then look at the two others
- With that weapon, a duel in Difficile: « Attaquer » says what the next blow does. Change the weapon before the next duel
- « Marché »: buy an item and a consumable, then look at the hero setup
- `?niveau=9`: two weapons and 200 bronze. One improvement can be paid. Win Méduse, and look at the rewards and the next hero setup
- As a new player, in a private window, La route d'Athènes: the Massue, the first 45 bronze, and a forge that is still too dear
- The forge and the market on a phone, then on a computer, then with « Réduire les animations »

**What to judge**

- Does a weapon change how a duel is played?
- Is each pair a real choice?
- Is winning bronze a pleasure, and does it make you want to finish other tales?
- Is the forge clear at first sight?
- Must Hard be harder for a finished weapon (below)?

**Measured**, careful player in Hard, on average over the paths, where the duel is met / at tale level 20, in %

Each finished weapon with its best pair of techniques, and the same pair without improvement:

| | Périphétès | Sciron | Procuste | Taurus | Minotaure | Deucalion | Méduse |
|---|---|---|---|---|---|---|---|
| Épée: Ouverture, Élan, Estocade, with Ruade and Regard | 92 / 93 | 92 / 95 | 77 / 81 | 87 / 90 | 87 / 90 | 82 / 86 | 84 / 81 |
| The same, not improved | 85 / 86 | 86 / 90 | 68 / 75 | 70 / 76 | 74 / 77 | 71 / 75 | 75 / 71 |
| Massue: Secousse, Riposte, Ébranlement, with Marteau and Regard | 89 / 89 | 91 / 94 | 78 / 78 | 87 / 91 | 87 / 91 | 75 / 79 | 85 / 77 |
| Harpè: Ouverture, Élan, Riposte, with Marteau and Regard | 89 / 93 | 92 / 93 | 78 / 83 | 90 / 91 | 94 / 95 | 80 / 85 | 86 / 81 |

So 85 to 88% on average over the duels, against 75 to 79% without improvement. On one path alone, the highest is 100%, against Périphétès at tale level 20 with the harpè; elsewhere 97% at most. There is no limit here: **the author decides if Hard must be harder.**

Items at tale level 20 (section 7.6), without technique, sets of items that win more than 95%, over the seven duels:

| Items worn | Épée, not improved | Épée finished |
|---|---|---|
| Two | 6 of 252 | 27 of 252 |
| Three | 64 of 588 | 147 of 588 |
| Four, with « Rocher de Trézène » | 198 of 882 | 419 of 882 |

Four items are still a little too much late in the game, as before lot 2f, and a finished weapon doubles it. The Casque d'Hadès is in nearly every best set: a trick that serves two attacks. Nothing was changed: the author said that it stays, and the duels are played there by who has everything.

**Settled alone** (easy to change)

- « Lente » takes 3% of Vitesse instead of 10: at − 10%, the club won up to 33 points less than the sword. « Achève » begins at 20% of their health, as the item did, instead of 15: with 15%, the harpè was the best one against nobody.
- The Bouclier-miroir adds 10% in Divin, as the two other unique items whose effect is strong, instead of 20%.
- The shield lent in the duel against Méduse is now called « Reflet de bronze »: two things never share a name.
- A weapon not won yet is grey in the list, with its tale.
- « Achève » has a broken heart: the sword of the drawing was the icon of Force.
- A full gauge is worth 2.1 × (130 + 17 × level) instead of 2: Persée can now wear the Bassine de Sciron.
- At the market, what is on sale comes first, and effects are shorter than in the hero setup, so that six items hold on a phone.
- In the collection, an item on sale says « Au marché » instead of its tale.
- With `?niveau=12`, every difficulty is won and nothing is bought: 2,500 of bronze buy the six items.
- `?niveau=9` leaves Méduse to play, with the weapon she gives. A lent player has finished her from level 12.

- **The effects are smaller than in the definition**, with the same names, moments and ideas: a blow × 1.1 to × 1.2 instead of × 1.5 or × 2, 5 points of energy instead of 10. With the first numbers, the finished club won 92 to 99% of six duels out of seven. All are in `spec.md`, 3.12.
- **« Élan » makes the power stronger**, 20% for each blow and twice at most, instead of recharging it faster: a faster recharge added nothing, since the power waits for its moment.
- « Crochet » also leaves half of their energy, and the trick works: without that, it was worth almost nothing.
- « Coups légers » takes 8% from a blow instead of 10, and Sciron in Hard has more health and less strength, so that the three weapons stay within 10 points.
- The habit of Procuste is « Garde piquante »: « Riposte » is now an effect, and two things never share a name.
- The first tale shows « Après un conte » on « Forge », as on « Marché ».
- The improvement is paid before the first blow of the hammer: who leaves in the middle loses nothing.
- At the announcement of a duel, a weapon shows its name only; its effects are in the hero setup, in the list of weapons, and on « Attaquer ».
- In large text, the signs of the place stop growing where two of them would touch, which part 1 left open.

**Open**

- **Procuste and who only attacks** (section 7.4). With the club, which goes through his guard, or « Crochet », this player wins more than 15% there: on his hardest path for each set, 39 to 53% with a finished club, 34% without improvement already, and 14 to 20% with « Crochet ». His guard gives blows back: that is what stopped them. No numbers of his duel go under 25% without breaking another limit, so the closest result is kept, and the test names this exception. Everywhere else, 15% holds. To close it, his habit or the trait of the club must change.
- Only Chrome could be measured here, as in part 1: look at the forge and the market on an iPhone.

### Lot 2e: played by the author


Defined in `docs/lot-2e.md`, whose rules are now in `spec.md` (3.1 to 3.9 and « Saves »), `docs/screens.md` and `docs/greek-cycles.md`. Everything is on `develop`: the map of the twelve constellations with their real figures (`docs/real-constellations.md`), the four abilities, Eau du Léthé, the starting stats of Thésée and Persée, and the new format of save. What the author corrected after playing on a computer is there too (`docs/lot-2e-corrections.md`): a new hero setup, « Demi-tour » instead of « Fil d'Ariane » for the ability of La Couronne boréale, and real figures for Le Dragon and Le Navire Argo. The author's other remarks on lot 2e are still to come. Every limit of balance holds, and none was changed.

**What to play**

- La route d'Athènes as a new player, in a private window: the rewards name L'Agenouillé, and « Constellations » appears on the first page
- Your own save: every star waits to be lit, two for each level, those lit on the older figures too, and one Eau du Léthé is there for each tale won in Difficile
- `?niveau=9`, with 16 stars to light: L'Agenouillé gives one more place for items, La Couronne boréale lets one choice be made again
- The hero setup of Le Minotaure, on a computer then on a phone: change an item, and look at the gauges, the blue and « Puissance »
- With La Couronne boréale whole, Le Minotaure again: « Refaire ce choix » after a choice that changes a duel, with « Demi-tour » under it
- The whole map, closed and open, then a tap on a figure: each one is a real constellation, with its real stars. Le Dragon and Le Navire Argo are the last two drawn
- `?niveau=12` for Medium and Hard, with what the whole constellations give

**What to judge**

- Is each constellation recognised at once by someone who knows the real one, Le Dragon and Le Navire Argo included?
- Is lighting a star a pleasure? Does the choice of a path matter?
- Is the hero setup beautiful, quick, and clear at once?
- Is it clear where « Refaire ce choix » comes from?
- Are the four abilities worth their stars, from six to nine?
- Do Thésée and Persée feel different in a duel?

**Answered by the author on 2027-01-01**

- **A fourth item, late in the game.** With « Rocher de Trézène », each common or rare item added to the two expected stays within 95%. But at tale level 20 (level 28 in Hard), a player has three places without the ability, and four with it. With four items well chosen, unique ones included, the careful player goes over 95% in 56 combinations out of 136, in five duels of seven, up to 99.8%. Three items without the ability already reach 99.5% against Périphétès, with the Harpè d'adamant. So it is the items that add up, more than the ability. Where the duels are first met, nothing goes over 94%. **It stays:** a good reward for who has everything. To look at again with lot 2f, since weapons add power.
- **Stars that wait.** Only four tales exist, so only 30 stars can be lit: who trains above level 16 keeps stars waiting until new tales come. **It stays.**

**Settled alone** (easy to change)

- **A full gauge is worth 2 × (130 + 17 × level)**, 566 at level 9, instead of 1.5: with the best items and the stars of Ruse lit first, Thésée reaches 1.97 at level 7. So the gauges are shorter than in the drawing. Only the four constellations that can be opened are counted: a test will say when a new tale or hero asks for more.
- On a computer, everything in the setup grows with the window, and « Taille du texte » still changes the words. On a phone in large text, the stats take one column and « Collection » keeps only its icon.
- On a computer, the « i » shows each description beside its stat, over the hero.
- « Demi-tour » is in « Comment jouer » once La Couronne boréale is open, as techniques and items are once owned.
- The rewards name what a new constellation will give, with its icon.
- Eight stars of Le Dragon and Le Navire Argo are up to 5 units away from their tables: a few neighbours had changed places, and the rule keeps the real order.
- Vie and Force changed places between two stars of L'Agenouillé (δ and τ), so that Taurus in Medium holds: his last star gives Vie.
- Procuste's guard gives back × 0.14 · 0.16 · 0.17 instead of 0.15 · 0.2 · 0.25, and the look of Méduse drives back 16% instead of 13% in Hard. Ten of the 21 tunings changed. No limit did.
- On the whole map, a name of more than 14 letters takes two lines, and « Le Lion » is a little to the right, away from the ship. In large text, a long name over its stars is a little smaller.
- « Hercule aujourd'hui » is there while L'Agenouillé is closed too.
- « The home page shows once the button of the map »: the button glows until the map has been opened once, then stays without glowing.
- The level on the first page is the one of each mythology.
- « A whole constellation » put out by Eau du Léthé means all its lit stars: one that is not complete can be put out too. The drop is beside what the constellation gives, dull when nothing is lit there. The question shows the constellation, the stars that come back and the ability that is lost.
- The style revealed by « Œil des Grées » is written in the announcement of the duel too, not only in the list of techniques.
- With a third technique on a phone, the icons go beside the names, or the line between the two fighters would cut the last tile.
- An unfinished run of before keeps its strength. At a high level, its items may be worth up to 5 more than before.
- Items are worth a share of 130 + 17 × level: the heroes grow faster by themselves now.
- So that stars and abilities stay within the limits, the big blows of the swift style are stronger, those of the two others weaker, and some habits, four techniques and two effects of choices weigh a little less (`spec.md`, 3.4, 3.6 and 3.8).
- Two written rules of the automated careful player were corrected, and automated players now count first the tales that are made (`spec.md`, 3.7 and 3.9).
- Three sentences of the definition were corrected after the fact check: L'Agenouillé, Persée and Le Dragon.

**Open**

- The margins are thin: 8 of the 21 duels are within half a point of a limit. A new tale or a new item will ask to tune again.
- The eight other abilities come with their tales.

**Results of the balance, without any ability or technique.** Share of 1,000 automated duels won, from the worst to the best, over every path of answers and the five tale levels together, with stars lit evenly:

| Player | Duel | Easy | Medium | Hard |
|---|---|---|---|---|
| Careful (limits 95 to 100, 80 to 97, 55 to 85) | Périphétès | 99 to 100 | 83 to 94 | 61 to 81 |
|  | Sciron | 96 to 100 | 83 to 95 | 61 to 75 |
|  | Procuste | 95 to 100 | 84 to 92 | 57 to 74 |
|  | Taurus | 96 to 100 | 85 to 97 | 56 to 78 |
|  | The Minotaur | 98 to 100 | 83 to 95 | 56 to 82 |
|  | Deucalion | 98 to 99 | 83 to 92 | 58 to 71 |
|  | Méduse | 100 | 84 to 94 | 59 to 84 |
| Distracted (60 to 95, 25 to 65, 5 to 50) | Périphétès | 62 to 93 | 41 to 65 | 13 to 42 |
|  | Sciron | 63 to 83 | 34 to 48 | 7 to 15 |
|  | Procuste | 67 to 84 | 31 to 44 | 6 to 11 |
|  | Taurus | 78 to 94 | 25 to 63 | 10 to 38 |
|  | The Minotaur | 65 to 91 | 25 to 64 | 5 to 33 |
|  | Deucalion | 74 to 87 | 34 to 50 | 15 to 23 |
|  | Méduse | 62 to 85 | 32 to 59 | 6 to 28 |
| Only attacks (at most 80, 35, 10) | Périphétès | 15 to 71 | 0 to 23 | 0 to 3 |
|  | Sciron | 57 to 79 | 23 to 34 | 1 to 7 |
|  | Procuste | 35 to 78 | 7 to 19 | 0 to 2 |
|  | Taurus | 50 to 72 | 3 to 34 | 0 to 4 |
|  | The Minotaur | 49 to 72 | 7 to 27 | 0 to 1 |
|  | Deucalion | 53 to 71 | 6 to 19 | 0 to 2 |
|  | Méduse | 17 to 80 | 2 to 19 | 0 |
| Careful, turns (6 to 16) | Périphétès | 10.3 to 11.9 | 8.2 to 8.7 | 9.2 to 9.7 |
|  | Sciron | 7.7 to 8.5 | 7.7 to 8.5 | 7.8 to 9.1 |
|  | Procuste | 7.5 to 9.2 | 7.9 to 9.1 | 9.3 to 10.2 |
|  | Taurus | 7.0 to 8.0 | 10.6 to 12.5 | 8.5 to 9.8 |
|  | The Minotaur | 9.0 to 11.8 | 9.1 to 11.7 | 9.5 to 12.6 |
|  | Deucalion | 9.7 to 15.1 | 12.1 to 14.2 | 10.7 to 13.3 |
|  | Méduse | 8.7 to 11.6 | 7.1 to 9.5 | 7.7 to 10.3 |

Around it, where a new player meets the duel, then at tale level 20. The last two columns are with the ability, its constellation lit first:

| Duel | Careful in Hard, three levels under | Weakest way through the map in Medium (at least 30) | Best pair of techniques in Hard (at most 95) | Best three, where first possible · at 20 (at most 95) | One more common or rare item (at most 95) |
|---|---|---|---|---|---|
| Périphétès | 1 to 3 · 21 to 29 | 91 · 85 | 91 · 92 | 93.8 · 93.1 | 93.7 · 93.5 |
| Sciron | 0 · 23 | 94 · 88 | 87 · 90 | 88.9 · 90.1 | 93.4 · 94.2 |
| Procuste | 6 to 10 · 30 to 34 | 86 · 76 | 74 · 81 | 80.6 · 82.0 | 78.8 · 83.6 |
| Taurus | 0 · 4 to 10 | 83 · 80 | 86 · 88 | 92.0 · 89.4 | 92.6 · 92.5 |
| The Minotaur | 0 to 2 · 14 to 24 | 82 · 90 | 85 · 89 | 92.3 · 91.2 | 92.6 · 93.5 |
| Deucalion | 11 to 16 · 29 to 36 | 80 · 81 | 78 · 82 | 84.6 · 86.2 | 89.1 · 89.1 |
| Méduse | 8 to 25 · 29 to 48 | 82 · 76 | 89 · 89 | 88.9 · 87.8 | 89.1 · 86.9 |

A careful player already knows the habits and plays every answer, so « Œil des Grées » and « Demi-tour » change no number.

**A whole game**, over the 49 tales in the order of the list, with every difficulty won once: level 29, 56 stars lit out of 93 (60.2%), never more than 3 waiting, and Easy never above the player.

Yggdrasil for the North and the twelve hours of the Douat for Egypt are directions for the maps to come, to research with each mythology. A reward for the rank of the Lorekeeper may come later.

### Lot 2d: ready, to be played by the author

Defined in `docs/lot-2d.md`, whose rules are now in `spec.md` (3.8 and « Saves »), `docs/screens.md` and `docs/greek-cycles.md`. Everything is on `develop`: the six techniques, the habit of each opponent, the way to Méduse, the choice before a duel, the row of tiles, and the new format of save. Every limit of balance holds.

**What to play**

- La route d'Athènes as a new player, in a private window: Ruade after Sciron, Prise du lutteur after Cercyon, Marteau de Procuste after Procuste. From the third one, the tiles beside the hero can be tapped
- Méduse, which opens after two tales: she is reached, not beaten
- Your own save: it already has the techniques of the tales you finished
- `?niveau=9` or `?niveau=12` for Medium and Hard, with five techniques. The sixth comes from Orphée aux Enfers
- Lose once, on purpose: the announcement comes back, and the list then says how this opponent fights

**What to judge**

- Is choosing two techniques fun, or a chore? Does the choice change how a duel is played?
- Is reaching Méduse better than beating her asleep?
- Which techniques stay?
- Is the habit of each opponent felt, in Easy too?

**Settled alone** (easy to change)

- « Sangles » became **« Marteau de Procuste »** (`hammer`, « Marteau » on its tile), with the same effect: the texts read on Procuste speak of a bed and a hammer, never of straps. The straps of the bed stay in the scene, as an invented detail.
- Three techniques are not as strong, or as weak, as the starting values. Ruade and Regard de pierre have a blow of 0.8 instead of 0.5 and 0.2, because they won nothing otherwise. The slowing one has 0.8 instead of 0.3 but lasts one turn of the opponent instead of two: with two, pairs won up to 100% of the Hard duels against the Minotaur.
- What a style only added in Hard belongs to one opponent now. So Taurus and Méduse no longer strike twice, Deucalion no longer gives back an attack on his guard, and Périphétès no longer prepares a second big blow.
- Techniques neither use nor gain from the Vin de Maron, and the effects of items are for the four actions only. Against Taurus, Charge is worth an attack, and leaves the hero open all the same. Against Deucalion, the Chant is lost, but still does not use the turn.
- « Efficace » is written for two techniques at most by opponent: those that answer the habit and help in the automated duels.
- The way to Méduse is 60 steps, so that even a small blow makes one.
- An opponent counts as met at the end of a first duel, won or lost. Nobody is met yet in an older save, since the habits are new.
- After a defeat, the announcement comes back only when there is another technique to choose.
- A used object stays in the row, dull, as a used technique does.
- On a phone, the picture of the Cercyon scene is a little smaller, to leave room for the card.

**Open**

- Nothing is blocked. The margins are thin in places: a pair wins 94% against Taurus and the Minotaur in Hard (limit 95), and some careful results sit on their limit of 55%. Six more techniques, or new items, will ask to tune again.
- Prise du lutteur does little against an opponent who never takes a guard: 0 to 2 points alone. It is at its best against Deucalion, 11 points.
- Against Procuste, the pairs with the Chant gain as much as the one that answers his guard, because a trick already avoids it.
- The automated good player follows a few written rules, not perfect play: a real player may find better uses.

**Results of the balance, without any technique.** Share of 1,000 automated duels won, from the worst to the best, over every path of answers and the five tale levels together:

| Player | Duel | Easy | Medium | Hard |
|---|---|---|---|---|
| Careful (limits 95 to 100, 80 to 97, 55 to 85) | Périphétès | 100 | 83 to 91 | 59 to 80 |
|  | Sciron | 97 to 98 | 86 to 90 | 65 to 70 |
|  | Procuste | 100 | 87 to 96 | 59 to 84 |
|  | Taurus | 96 to 100 | 81 to 96 | 55 to 82 |
|  | The Minotaur | 99 to 100 | 83 to 96 | 55 to 76 |
|  | Deucalion | 99 to 100 | 88 to 90 | 63 to 70 |
|  | Méduse | 99 to 100 | 84 to 94 | 58 to 72 |
| Distracted (60 to 95, 25 to 65, 5 to 50) | Périphétès | 71 to 88 | 44 to 61 | 13 to 30 |
|  | Sciron | 65 to 72 | 27 to 38 | 8 to 12 |
|  | Procuste | 72 to 81 | 29 to 44 | 5 to 12 |
|  | Taurus | 73 to 87 | 27 to 51 | 12 to 24 |
|  | The Minotaur | 65 to 90 | 28 to 53 | 5 to 19 |
|  | Deucalion | 80 to 86 | 35 to 41 | 14 to 17 |
|  | Méduse | 63 to 81 | 38 to 58 | 11 to 24 |
| Only attacks (at most 80, 35, 10) | Périphétès | 22 to 67 | 0 to 14 | 0 |
|  | Sciron | 57 to 77 | 12 to 31 | 1 to 8 |
|  | Procuste | 35 to 76 | 0 to 4 | 0 |
|  | Taurus | 9 to 77 | 0 to 25 | 0 to 6 |
|  | The Minotaur | 22 to 74 | 4 to 17 | 0 |
|  | Deucalion | 47 to 72 | 6 to 9 | 0 to 1 |
|  | Méduse | 8 to 67 | 1 to 28 | 0 |
| Careful, turns (6 to 16) | Périphétès | 10.6 to 11.4 | 7.8 to 8.3 | 9.4 to 9.8 |
|  | Sciron | 10.1 to 10.9 | 11.6 to 12.8 | 9.7 to 10.6 |
|  | Procuste | 11.4 to 12.2 | 7.2 to 8.0 | 8.0 to 8.3 |
|  | Taurus | 9.7 to 10.8 | 10.6 to 13.1 | 9.8 to 11.3 |
|  | The Minotaur | 10.3 to 12.5 | 9.4 to 11.6 | 9.1 to 11.5 |
|  | Deucalion | 12.4 to 14.1 | 11.5 to 13.8 | 12.9 to 14.5 |
|  | Méduse | 10.4 to 13.7 | 8.5 to 10.5 | 7.4 to 9.0 |

Around it, where a new player meets the duel, then at tale level 20:

| Duel | Careful in Hard, three levels under | Weakest one-stat build in Medium (at least 30) |
|---|---|---|
| Périphétès | 0 · 16 to 20 | 70 · 72 |
| Sciron | 0 · 19 to 24 | 60 · 59 |
| Procuste | 8 to 9 · 28 to 45 | 82 · 81 |
| Taurus | 0 · 4 to 14 | 31 · 35 |
| The Minotaur | 0 · 5 to 18 | 62 · 47 |
| Deucalion | 9 to 11 · 34 to 36 | 78 · 83 |
| Méduse | 4 to 16 · 22 to 42 | 57 · 60 |

**With techniques**, the careful player in Hard, over the fifteen pairs, every path, where the duel is met and at tale level 20. The first three columns are averages, the others the worst case, in points:

| Duel | None wins | Best pair | Weakest pair | Most won (at most 95) | Least gain of the best (at least 8) | Least gap between best and worst (at least 8) | Worst pair against none (at least −3) |
|---|---|---|---|---|---|---|---|
| Périphétès | 69 | Charge + Regard, +19 | Prise + Charge, +8 | 92 | 16 | 9 | 6 |
| Sciron | 67 | Marteau + Regard, +22 | Ruade + Prise, +2 | 90 | 21 | 20 | 1 |
| Procuste | 71 | Charge + Chant, +13 | Ruade + Marteau, +3 | 93 | 9 | 9 | -1 |
| Taurus | 68 | Regard + Chant, +17 | Ruade + Marteau, +2 | 94 | 14 | 15 | -2 |
| The Minotaur | 64 | Marteau + Chant, +27 | Ruade + Prise, +1 | 94 | 21 | 20 | 1 |
| Deucalion | 65 | Prise + Regard, +16 | Ruade + Chant, +3 | 82 | 15 | 12 | 2 |
| Méduse | 65 | Marteau + Charge, +19 | Ruade + Regard, +0 | 89 | 11 | 10 | 0 |

No technique is in the best pair of all seven duels, and each is in a pair that helps.

### Lots 2b and 2c: ready, to be played by the author

Defined in `docs/lots-2b-2c.md`, whose rules are now in `spec.md`, `docs/screens.md` and `docs/greek-cycles.md`. Everything is on `develop`:

1. **2b, the power of a hero:** its page, its gold button with three states, and « Coup pour coup » instead of « Juste retour »
2. **2b, the club:** Thésée holds it from the Isthmus to the river before Athens, and swings it in his duels
3. **2c, the balance:** the seven duels hold at tale levels 1, 5, 10, 20 and 30
4. **2c, the level of tales**, the new format of save, and « Jouer », which shows the difficulty and the level it proposes

Part 2 of lot 2f is defined in `docs/lot-2f-weapons.md`, to build.

**What to play**

- La route d'Athènes as a new player, in a private window: the page of the power opens after the first blow received, and the club appears after Périphétès
- Then Orphée and Le Minotaure, in the order you like, and Méduse, which opens after two tales, looking at the level beside « Jouer » before and after each tale. Persée's page opens at the first turn against Méduse
- La route d'Athènes again, in Easy, once stronger: its level has not moved
- Your own save too: what was won keeps its level
- For Hard, `?niveau=12` rather than `?niveau=9`: with the three battles finished, Hard is now of level 12

**What to judge**

- Is it clear what the power is, why this hero has it and when to use it? Does the club look right?
- After a few tales, is the next one still a challenge? Does an old one feel easier?

**Questions for the author**

- **Training at a high level.** Three levels under the recommended one, the careful player wins 0 to 21% of the Hard duels where they are first met, and under 10% in La route d'Athènes, as asked. At tale level 20, the same three levels are worth less: 8 to 52% (table below), over the 10% if that limit is read for this level too. It comes from the stats, which grow by the same amount at each level: three levels are a fifth of the hero's strength at level 9, and a tenth at level 28. Keeping under 10% there needs opponents that grow stronger when the player is behind, and one level costs 2,500 XP at that point, against 300 to 1,200 for a win. Nothing was changed. The tests check that each level of training helps, at both levels. Is that enough?
- **Vitesse late in the game.** Opponents now become faster with their level, as a hero with points spread out does. A player who never puts a point in Vitesse still wins 75 to 96% in Medium at the start, but 38 to 83% in Medium and 7 to 50% in Hard at tale level 20. Should the game say it, or is it for the player to find?
- A player who finishes the 29 story episodes before any battle meets a Hard about ten levels above. Easy follows them, so nothing is blocked.
- Those of lot 2, below, are still open.

**Settled alone** (easy to change)

- The page of a power speaks of the hero by his name, not « tu »: `intent.md` keeps « tu » for the story, although the drawing had it.
- « Compris » or Escape closes the page, and it counts as seen. In an older save, the lesson on the ability counts too.
- The page and the hero setup show Thésée without the club: he does not have it yet when the page opens, nor in Le Minotaure. The face to face before a duel frames his head only, and the club would be cut there.
- At the river, Thésée and the old man changed sides, so that the club is whole on a phone.
- The guide shows the power of every hero, met or not.
- The level is shown as a number beside « Jouer », and as the recommended power in the hero setup, as before.
- « T'entraîner à la lutte sur le pont » gives 10% more health instead of the first move: together with « Demander à Minos qui était Androgée », acting first was worth too much at every level. One sentence of its scene changed.
- An opponent who is tired has 25% less health instead of 20%, one who is enraged hits 1.1 times harder instead of 1.2, and the heavy style has a Vitesse of 120 instead of 115. The reasons are in `spec.md`, 3.7.
- The items with an effect were not measured again one by one: only their limit in Hard was, and it holds.
- The automated duels are about three times as many. They are shared between four test files that run side by side: about 45 s on a machine with four cores, instead of 20 s.

**Results of the balance.** Share of 1,000 automated duels won, from the worst to the best, over every path of answers **and the five tale levels together**, with points spread out and the items the tale itself gives:

| Player | Duel | Easy | Medium | Hard |
|---|---|---|---|---|
| Careful (limits 95 to 100, 80 to 97, 55 to 85) | Périphétès | 100 | 84 to 91 | 56 to 83 |
| | Sciron | 99 to 100 | 86 to 92 | 63 to 73 |
| | Procuste | 100 | 85 to 91 | 63 to 84 |
| | Taurus | 97 to 100 | 82 to 93 | 61 to 79 |
| | The Minotaur | 99 to 100 | 81 to 95 | 63 to 82 |
| | Deucalion | 99 to 100 | 87 to 88 | 72 to 75 |
| | Méduse | 96 to 100 | 83 to 95 | 62 to 78 |
| Distracted (60 to 95, 25 to 65, 5 to 50) | Périphétès | 67 to 87 | 44 to 61 | 22 to 37 |
| | Sciron | 72 to 76 | 33 to 38 | 12 to 18 |
| | Procuste | 74 to 85 | 31 to 45 | 6 to 14 |
| | Taurus | 61 to 82 | 45 to 63 | 15 to 27 |
| | The Minotaur | 67 to 90 | 27 to 52 | 10 to 26 |
| | Deucalion | 79 to 84 | 35 to 43 | 11 to 16 |
| | Méduse | 62 to 82 | 32 to 49 | 12 to 25 |
| Only attacks (at most 80, 35, 10) | Périphétès | 18 to 71 | 0 to 13 | 0 to 1 |
| | Sciron | 56 to 77 | 18 to 27 | 1 to 2 |
| | Procuste | 43 to 74 | 5 to 18 | 0 |
| | Taurus | 21 to 75 | 1 to 24 | 0 to 4 |
| | The Minotaur | 10 to 68 | 1 to 5 | 0 to 1 |
| | Deucalion | 45 to 73 | 6 to 16 | 0 |
| | Méduse | 7 to 78 | 0 to 26 | 0 to 2 |
| Careful, turns (6 to 16) | All seven | 10.0 to 14.6 | 7.8 to 13.0 | 6.4 to 11.6 |

Around it, where a new player meets the duel (tale level 1, 3 or 4), then at tale level 20:

| Duel | Careful in Hard, three levels under | Weakest one-stat build in Medium (at least 30) |
|---|---|---|
| Périphétès | 0 to 1 · 13 to 30 | 72 · 74 |
| Sciron | 0 · 24 to 25 | 76 · 67 |
| Procuste | 8 to 10 · 31 to 47 | 75 · 70 |
| Taurus | 0 to 2 · 12 to 25 | 64 · 49 |
| The Minotaur | 0 to 2 · 8 to 19 | 70 · 57 |
| Deucalion | 13 to 16 · 38 to 40 | 75 · 73 |
| Méduse | 10 to 21 · 31 to 52 | 64 · 66 |

**Progress over the 49 tales**, in the order of the list. With every difficulty won on the way, the player ends at level 29. They are 8 levels under the first Hard, 2 to 5 under the next one until the twentieth tale, then between 2 under and 1 above. Easy is never above the player, with only stories, only battles in Easy, or everything.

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

- ~~Does a duel against Méduse asleep feel right?~~ Answered by lot 2d: she is reached instead of beaten.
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

These are the results of lots 1 and 2, before the duels were tuned again in lot 2c.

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
