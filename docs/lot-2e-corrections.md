# Lot 2e, corrected after the author played it

Approved by the author on 2027-01-01 (questions 233 to 235), and **built**. Its rules are now in `spec.md` (3.9 and « Explaining the game »), `docs/screens.md` and `docs/greek-cycles.md`: where a word differs, they are right. What was settled while building is in `docs/roadmap.md`: a full gauge is worth 2 × (130 + 17 × level), and eight stars are up to 5 units away from the tables below. Three corrections: the hero setup, the name of an ability, and the figures of two constellations.

Drawings: `docs/art/mockups/lot-2e/hero-setup.html`, the setup on a computer then on a phone, and `docs/art/mockups/lot-2e/real-constellations.svg`, already corrected for the two figures. Where a word differs, this file is right.

## 1. Hero setup

What the author said of the one built: the items are squeezed while there is room, the button « Constellations » is too wide and does not belong under the stats, the stats are not beautiful, and the power of the hero does not belong in « Commencer ».

### On a computer (900 and wider)

1. **The place fills the window**, and the hero stands in the middle, whole head and shoulders. No more black half.
2. **Top:** « Retour » on the left; « Constellations », « Collection » and « ? » on the right.
3. **Left, the six stats**, one under the other: icon, name, what items add in blue, value, and a gauge under them. The « i » stays above them and opens the same descriptions.
4. **Right, what the hero carries:** one large tile for each item, with its drawing, its full name, and the stat it adds with its icon. Then the two consumables, smaller, in one row, each with its name once chosen. Four items must fit at 1280 × 720.
5. **Under the hero:** their name, their power, and the two lines that say what it does.
6. **Bottom, in one row:** « Puissance » and the number of the hero; « Puissance conseillée » over the three difficulties, each with its own number; « Commencer », alone on its button.

### On a phone

1. The same things in one column: top bar, hero with name and power, stats in two columns with their gauges, one row of tiles for items and consumables, « Puissance » just above the difficulties, « Commencer ».
2. « Constellations » is a small button of the top bar: the figure, the number of stars that wait and the star. Its name is there for a screen reader.
3. Under an item, its short name, then what it adds. With four items and two consumables, the names may go, never what they add.
4. Everything stays in one screen at 360 × 640 in normal text, with a smaller hero and only the second line of the power, as today. In large text the page may scroll, with « Commencer » always in sight.

### Everywhere

1. **Gauges.** The six have the same scale, for every hero: a full one is worth 1.5 × (130 + 17 × level), about 424 at level 9. The part that comes from items is blue, at the end. No gauge may be full before level 29, with the best items: raise 1.5 if one is. The gauge has no number and no text of its own: a screen reader reads the value.
2. **Puissance** changes at once when an item changes. It keeps one colour: nothing says that a difficulty is too hard, the two numbers are enough.
3. **« Constellations »** keeps its night blue, glows until the map has been opened once, and shows no number when no star waits. It is not there before the first finished tale, nor between two tries at a duel, as today. The first page keeps its own wide button.
4. **Tiles** take the colour of the rarity. One that is locked is grey, with a padlock and « niveau 10 ». A free one that can be filled has a dashed edge; one with nothing to put in it is dull.
5. What an item does in a duel is not written on its tile: it stays in the sheet that a tap opens.
6. Nothing else changes: the sheets, what the stats gain shining after the map, the locked difficulties with « après Facile », « Reprendre le duel » after a defeat in Easy. In that last case the button is alone too, and the difficulties cannot be changed.

## 2. « Demi-tour »

Two things were called « Fil d'Ariane »: the thread given for the duel of the Minotaur, and the ability of La Couronne boréale. The author looked for the first one in the scenes.

1. **The ability becomes « Demi-tour »**, with « 1 choix refait par conte » as before. The thread of the duel keeps its name, its drawing and its effect. The identifier `choose-again` stays.
2. It gets **its own icon**, an arrow that makes a U-turn. Today it has the one of « Annuler ».
3. On the scene that shows what a choice caused, the button has this icon, « Refaire ce choix », and « Demi-tour » small under it, so that the player knows where it comes from. Still once in each run.
4. The same name and icon on the map, in the rewards and in « Comment jouer », where the ability has its line.
5. Change every document that names the ability: `spec.md` 3.9, `docs/screens.md`, `docs/greek-cycles.md`, `docs/lot-2e.md`, `content/greek/constellations.factcheck.md`. Names of the other abilities: none is the name of an item, a technique, a consumable or an object of a duel. A test checks it.

## 3. Le Dragon and Le Navire Argo

They follow the rules of `docs/real-constellations.md`, section 1, whose tables they complete. The map goes from 90 to **93 stars**: a whole game lights 56 of them, 60.2%, still within 60 to 70%. No other figure can grow any more.

Right ascension and declination, in degrees, come from [d3-celestial](https://github.com/ofrohn/d3-celestial). Places may still move by a little.

### Le Dragon (`dragon`, 9 stars)

The head is now a triangle, and the body winds as the real one does. It is turned by 30°: it circles the pole all night and has no side that is always up.

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | λ | 172.85, +69.33 | Défense | 421, 102 |
| 1 | α | 211.10, +64.38 | Force | 336, 178 |
| 2 | ι | 231.23, +58.97 | Défense | 267, 214 |
| 3 | η | 246.00, +61.51 | Force | 220, 181 |
| 4 | ζ | 257.20, +65.71 | Défense | 205, 126 |
| 5 | δ | 288.14, +67.66 | Force | 162, 55 |
| 6 | ξ | 268.38, +56.87 | Défense | 139, 147 |
| 7 | β | 262.61, +52.30 | Divin | 139, 204 |
| 8 | γ | 269.15, +51.49 | Défense | 90, 176 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-5, 5-6, 6-7, 7-8, 8-6

### Le Navire Argo (`argo`, 8 stars)

The real place of each star, north above: the keel and the rudder (Carène), the sails (Voiles), the stern (Poupe).

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | α of the Carène | 95.99, -52.70 | Vie | 1046, 1190 |
| 1 | ε of the Carène | 125.63, -59.51 | Force | 899, 1222 |
| 2 | ι of the Carène | 139.27, -59.28 | Vie | 843, 1237 |
| 3 | κ of the Voiles | 140.53, -55.01 | Force | 821, 1185 |
| 4 | λ of the Voiles | 137.00, -43.43 | Force | 824, 1093 |
| 5 | γ of the Voiles | 122.38, -47.34 | Vie | 914, 1119 |
| 6 | ζ of the Poupe | 120.90, -40.00 | Ruse | 924, 1057 |
| 7 | π of the Poupe | 109.29, -37.10 | Vie | 1004, 1040 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-5, 5-6, 6-7, 5-1

Neither can be opened yet, since their tales do not exist: no save and no ability changes.

## 4. Balance

The two figures add three stars that no one can light with the four tales that exist, so no duel should change. Run every check anyway. If a limit is crossed, `npm run tune`; a limit never changes.

## 5. Work, in small pull requests

1. **« Demi-tour »**: name, icon, button, guide, documents
2. **Figures**: the two tables, the tests that say 90, `docs/greek-cycles.md`, `spec.md` 3.9, `docs/real-constellations.md`, ADR 0014, and `content/greek/constellations.factcheck.md` with the two figures laid over the real ones
3. **Hero setup**: the screen, its tests, `docs/screens.md`

Look at the setup as an image at 360 × 640, 390 × 844, 1280 × 720, 1440 × 900 and 1920 × 1080, with: no item, two items, four items and two consumables, Persée, large text, a new player without the map, and the second try of a duel. Put the computer and the phone beside the drawing.

Done when `npm run check` passes, and `docs/roadmap.md` says what to play.

**The author judges:** is the setup beautiful, and clear at once? Is it clear where « Refaire ce choix » comes from? Are Le Dragon and Le Navire Argo recognised?
