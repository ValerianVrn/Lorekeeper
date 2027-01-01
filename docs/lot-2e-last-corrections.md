# Lot 2e, last two corrections

Approved by the author on 2027-01-01 (questions 236 and 237), after playing the lot with its first corrections (`docs/lot-2e-corrections.md`), and **built**. Its rules are now in `spec.md` (3.9 and « Explaining the game ») and `docs/screens.md`: where a word differs, they are right. What was settled while building is in `docs/roadmap.md`.

No number of a duel changes, and no limit of balance.

## 1. The stars in the gauges

The author could not see what the constellations add: it is counted in the number and in the orange part, without a sign of its own.

1. In the hero setup, each gauge has **three parts**, in this order: orange for the hero at their level, **gold for the lit stars**, blue for the items. A part that adds nothing is not drawn.
2. The gold is the one of the lit stars on the map, light enough to be told from the orange at once, on a phone too. A thin dark line separates the parts, so that they are not told by colour alone.
3. The number stays the total, and « +55 » in blue stays what the items add. Nothing more is written in the row: the stars have no number there.
4. The « i » gives the amounts of each stat with its description: « Thésée 285 », a star « +20 », an item « +30 », each with its icon and the colour of its part. What adds nothing is left out. The hero's own name is used. The screen reader reads the same amounts, with the words « Constellations » and « Objets ».
5. The three amounts add up to the number shown, rounding included: a test checks it for every hero, with and without stars and items.
6. The scale does not change, and no gauge is full before level 29. What the stats gain after the map still shines, with the gold part growing.
7. « Puissance » does not change.

## 2. « Demi-tour » before the choice

The ability was only discovered on the scene that follows the answer, which is too late to count on it.

1. On a scene with a choice, when the ability is owned in this run, a small sign under the answers shows its icon and « Demi-tour ». It is not a button, and cannot be taken for an answer: no border, smaller text.
2. It is there only if at least one answer leads to a scene that shows its result, since the ability works there. It is not there for choices that lead straight on, nor when the only other answer contradicts the myth, which always comes back for free.
3. **Once used in this run, it is grey**, with its name struck through, until the end of the tale. A new run has it back.
4. Without the ability there is nothing, not even a padlock: the map already shows what is still to be unlocked.
5. The sign comes with the answers, and is read after them by a screen reader: « Demi-tour, disponible » or « Demi-tour, utilisé ».
6. On the scene that shows the result, « Refaire ce choix » with « Demi-tour » under it does not change.
7. A run has to remember that the ability was there and is used. No migration: a run already started may have no sign.
8. Everything stays in one screen at 360 × 640 in normal text, as today, with the longest choices of the four tales.

## 3. Work, in two small pull requests

1. The gauges: the screen, the « i », the tests, `spec.md` (« Explaining the game »), `docs/screens.md`
2. « Demi-tour »: the run, the scene, the tests, `spec.md` 3.9, `docs/screens.md`

Look at both as images at 360 × 640, 390 × 844, 1280 × 720, 1440 × 900 and 1920 × 1080:

- the setup with no star, a few stars, a whole constellation with four items, and the « i » open
- a choice with the ability available, used, and not owned; in Le Minotaure, La route d'Athènes, Méduse and Orphée aux Enfers

Done when `npm run check` passes, and `docs/roadmap.md` says what to play.

**The author judges:** is it clear what the stars bring? Is it clear, before choosing, that the choice can be made again, and thanks to what?
