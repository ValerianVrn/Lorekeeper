# Lot 2e: constellations

Approved by the author on 2027-01-01, and **built**. Its rules are now in `spec.md`, `docs/screens.md` and `docs/greek-cycles.md`: where a word differs, they are right. What was settled while building is in `docs/roadmap.md`. The author then corrected, and it is built too, the hero setup, the name of « Demi-tour », first called « Fil d'Ariane » like the thread of the duel, and two figures: `docs/lot-2e-corrections.md`.

Drawing: `docs/art/mockups/lot-2e/constellations.html`, the hero setup and the map, where stars can be lit. The numbers in it are not those of the game, and where a word differs, this file is right. The reasons are in ADR 0013 and ADR 0014.

Every gameplay text is a few words with an icon, never a sentence, and never « tu ».

## 1. Stars instead of points

1. Points, and the way to place them, disappear. **Two stars for each level gained**: none at level 1, 22 at level 12.
2. A level also makes every stat grow by itself a little more than today, so that a hero who has lit all their stars keeps the power of today at the same level: about 100 for each level, 14 from the two stars and the rest from the level.
3. All the heroes of a mythology share its stars. A hero keeps their own starting stats and power.
4. A star gives one stat. A small one is worth one point of today (Vie, Force, Défense +5, Ruse +10, Divin +8, Vitesse +2), a large one is worth two.
5. A star can be lit when it touches a lit one. The first of a constellation is at one end of its figure, and the last three are large.
6. A lit star stays lit. « Annuler » takes back the last ones until the map is left.
7. Stars can wait: a badge with their number shows on the button of the map.
8. Stars are lit between tales only. An unfinished run keeps the stars it started with, in every difficulty. So points can no longer be moved after a defeat in Easy; its help in health stays.

## 2. The twelve constellations

**Changed since:** `docs/real-constellations.md`, built too, replaces the number of stars (93 in all, as many as each figure needs), how the stats share them, the shapes and three names. Where it differs from what follows, it is right.

Seven stars each, 84 in all. Four have the main stat, two the second, one the third. Each stat is the main one twice. A whole game of Greece, with every difficulty won once, gives 56 stars: two thirds of the map.

| Constellation | Opens with | Main, second, third stat | Ability | Shown as | From the myth |
|---|---|---|---|---|---|
| L'Agenouillé | La route d'Athènes | Force, Vitesse, Vie | Rocher de Trézène | +1 objet | Some say that he is Thésée, who lifts the stone that hid his father's sword (Hyginus, *Astronomica* 2.6) |
| La Couronne | Le Minotaure | Ruse, Divin, Défense | Demi-tour | 1 choix refait par conte | Ariane's crown (2.5) |
| La Lyre | Orphée aux Enfers | Divin, Ruse, Vie | Troisième technique | +1 technique | The lyre of Orphée (2.7) |
| Persée | Méduse | Vitesse, Défense, Ruse | Œil des Grées | Styles révélés | He takes the one eye of the Grées (Apollodorus, *Library* 2.4.2) |
| Cassiopée | Andromède | Défense, Divin, Vie | Vantardise | +20 % XP en Difficile | She boasted of a beauty above the Néréides (2.10) |
| Le Lion | Les premiers travaux | Force, Défense, Vie | Peau du lion | Premier coup ÷ 2 | The first labour of Héraclès (2.24) |
| Le Dragon | La guerre des Géants | Défense, Force, Divin | Toujours en éveil | Jamais surpris | Some say that it is the dragon of the Hespérides, which never slept (2.6); others, that the Giants threw it at Athéna, and that she threw it to the stars (2.3) |
| Pégase | Bellérophon et la Chimère | Vitesse, Force, Divin | Envol | Départ à mi-barre | The horse of Bellérophon (2.18) |
| Argo | Le voyage de l'Argo | Vie, Force, Ruse | Poutre parlante | Grands coups annoncés | Athéna put a speaking beam in the ship (2.37) |
| Les Gémeaux | Castor et Pollux | Vie, Vitesse, Force | Jumeaux | 1 technique × 2 | Pollux gave half of his life to his brother (2.22) |
| Le Verseau | Deucalion et le déluge | Divin, Vie, Défense | Après le déluge | +10 % de vie après une défaite | Some say that he is Deucalion (2.29) |
| Le Capricorne | Typhon | Ruse, Défense, Vitesse | Métamorphose | Objets libres avant chaque duel | Pan changed shape to escape Typhon (2.28) |

1. A constellation opens when its tale is finished for the first time, at any difficulty. The others show their shape and « Conte : Andromède », with a padlock, in grey.
2. An ability works as soon as the last star is lit, for every hero of Greece. There is nothing to choose or to equip.
3. **This lot builds the whole map and the first four abilities**, whose tales exist. The eight others come each with their tale.
4. Check the names, the stars and the sentences of the myths in the sources (`myth-fact-check`). The shapes are close to the real ones, simplified to seven stars.

### The first four abilities

- **Rocher de Trézène:** one more item slot than the level gives
- **Demi-tour:** once in each run, on the scene that shows what a choice caused, a button « Refaire ce choix » goes back to that choice. What the first answer changed is undone, and nothing is paid twice. The button is not there when the scene has no choice before it
- **Troisième technique:** three techniques in a duel, each still used once. Three tiles beside the hero, and up to six in the row of a duel, at 360 by 640
- **Œil des Grées:** the style of every opponent is shown before the first duel, with its colours and a small eye. Without it, a style is still learned by fighting once

### Eau du Léthé

One of these rare items is won with the first victory in Difficile of each battle tale, also for those already won. On the map, it puts out a whole constellation, after a confirmation, and gives its stars back. Its ability stops. It is shown on the map only, with its number, and is not there without any.

## 3. Screens

1. **Hero setup**, lighter, as drawn: the hero, their power, six stats with what items add in blue, the button « Constellations » with the stars that wait, one row for items and consumables, the difficulties with their recommended power, « Commencer » with the hero's power. No slider, no points. The « i » on stats, the guide, the collection and the way back stay.
2. « Commencer » with stars waiting starts at once: the badge is enough. Today's question about points left goes.
3. **The map**, as drawn: one constellation at a time, arrows or a swipe to the next, the whole map from the corner button. At the bottom, the ability with its icon and its few words, then the six totals.
4. The light runs along the line to the new star, then it opens. A finished constellation glows with its figure, and its ability lights up. With reduced motion, everything changes at once.
5. The map opens from the hero setup and from the home page. After a tale, the rewards say « +2 » with a star for each level, and name the constellation that opens.
6. A new player sees the map for the first time after their first tale: until then, the button is not there.
7. On a computer, the map fills the window. With a keyboard and a screen reader, every star says its stat, its value and its state.

## 4. One world per mythology

1. In the save, level, XP, stars, techniques, items, consumables and Eau du Léthé belong to a mythology. Today there is only Greece.
2. The level of a tale counts the other finished tales of its own mythology.
3. The name of the map belongs to the mythology: « Constellations » for Greece.
4. The rank of the Lorekeeper, the sum of all levels, comes with the second mythology: with one, it would only repeat the level.

## 5. Starting stats of heroes

Thésée and Persée stop being the same. Thésée has more Force and Vie, Persée more Vitesse and Divin, and less Vie. The sum stays the one of every hero. Start with 5% to 10% of difference, then tune with the limits.

## 6. Saves

A new version of the format, with a test on a saved example. In an older save, level and XP become those of Greece, points are forgotten, two stars for each level above the first wait to be lit, the constellations of finished tales are open, and one Eau du Léthé is there for each tale won in Difficile. The home page shows once the button of the map with its badge. An unfinished run keeps the stats it started with.

## 7. Balance

1. The limits of `spec.md`, 3.7 and 3.8, hold for the seven duels, at the five tale levels, without any ability. The automated players light their stars evenly where the map is open, as a real player can: a new player has one constellation after their first tale.
2. « One-stat builds » become players who always light the stars of one stat first, and go through others only to reach them. The same limits hold.
3. With the abilities a player can have at that moment, a careful player in Hard wins at most 95%. « Troisième technique » is checked over every set of three.
4. A whole game is simulated, as today: Easy is never above the player, stars waiting are never more than 6, and at the end 60 to 70% of the map is lit.
5. If a limit cannot hold, change the value of a star, an ability or a duel, never the limit. If that fails, stop on that point and write the numbers in `docs/roadmap.md` for the author.

**The author judges:** is lighting stars a pleasure? Does the choice of a path matter? Is the setup page quick and clear? Are the four abilities worth their stars?
