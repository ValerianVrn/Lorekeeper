---
name: duel-balance
description: Set the numbers of an episode's duels - hero profile, ability, opponent style and values - with automated duels. Use at step 3 of a battle episode, or when a duel, item or ability is too easy, too hard or outside the limits.
---

# Duel balance

Formulas, starting values and limits: `spec.md` section 3. An episode only sets data: the hero's profile and ability, each opponent's style, *v* and *f*, and item values.

## Steps

1. **Enter the starting values**: the hero's profile, each opponent's style and nature (human or monster, which sets their resistance), their habit with the techniques that answer it and the one that fails (`spec.md` 3.8), the style table, the tale level from 3.5. One set of *v*, *f* and `prepare` serves every level: the formulas do the rest.
2. **New ability:** write its rule and tests first, then find its strength. It is right when the careful player wins clearly more often in Hard with it than without it, and using it every time it is ready is not always the best move.
   **New item effect:** compare it, for the careful player in Hard, with nothing and with a plain item of the same rarity, on every duel, alone and with a consumable. Beware of an effect that only moves a blow to the next turn: it wins nothing (`spec.md` 3.7, the Lyre d'Orphée).
3. **Run the automated duels** (`npx vitest run tests/duels`, which covers every duel in `content/`) at the three difficulties, and read all three players: careful, distracted, only attacks.
4. **Tune.** The automated players light their stars evenly, where the map is open to someone who has finished the tales before theirs (`tests/duels/stars.ts`). `npm run tune -- greek/01-road-to-athens duel-sciron hard` searches *v*, *f* and `prepare` on every path, at tale levels 1, 5, 10, 20 and 30 together, in less than a minute. Two numbers after the difficulty limit the search to a range of *v*. It plays the habit of the opponent, and in Hard the fifteen pairs of techniques too (`spec.md` 3.8). It prints the values with the most room. Pick one, then run the tests. With `pairs` after `hard`, it only shows what each pair wins with the present numbers. To understand a result, or go further by hand:

| What you see | Change |
|---|---|
| Careful wins too often | raise *f*, then *v* |
| Only attacks wins too often | raise *f*: it never protects |
| Careful too low, only attacks fine | lower *v* |
| More than 16 turns | lower *v*, raise *f* |
| Under 6 turns | raise *v*, lower *f* |

   When a pair of techniques breaks its limits: over 95%, lower what the careful player wins without any, or weaken the habit it answers; under 8 points of gain, make that habit stronger. The techniques themselves serve every duel: change them last, and tune every duel again.

   When nothing fits, look first at the two answers of the choice: if their results are more than about 25 points apart in Hard, change the effect of one of them (`spec.md` 3.7, "What lot 2 found"), and its outcome scene with it. Otherwise change the style's move shares by less than 10 points (`prepare` beside *v* and *f* in `episode.yaml`), then try another style.
5. **Check around it**, at the level where the tale is met and at tale level 20: three levels under and five above the recommended one; each choice; each consumable; each item that can be owned; the stars of one stat lit first.

## Done

- The limits of 3.7 hold at tale levels 1, 5, 10, 20 and 30, with either answer of every choice.
- No single item or consumable makes the careful player win more than 95% in Hard.
- A careful player who lights the stars of one stat first wins at least 30% in Medium, for each stat.
- In the Hard of a first tale, a careful player at level 6 wins under 10%.
- In Hard, the weapons and their improvements stay within 3.10 and 3.12 (`tests/duels/weapons.test.ts` and `forge-*.test.ts`). Change the numbers of an effect first, those of a duel last. A new weapon needs its own `forge-` file.
- In Hard, the pairs of techniques stay within 3.8, and those called « Efficace » in `opponents.yaml` do help.
- With a third technique, or one more common or rare item, the careful player wins at most 95% in Hard (`spec.md` 3.9).
- A new tale counts as made for the automated players: the duels of the older tales still pass.
- Results are in the pull request, as a table.

A limit that cannot be met is a question for the author, with the table.
