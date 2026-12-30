---
name: duel-balance
description: Set the numbers of an episode's duels - hero profile, ability, opponent style and values - with automated duels. Use at step 3 of a battle episode, or when a duel, item or ability is too easy, too hard or outside the limits.
---

# Duel balance

Formulas, starting values and limits: `spec.md` section 3. An episode only sets data: the hero's profile and ability, each opponent's style, *v* and *f*, and item values.

## Steps

1. **Enter the starting values**: the hero's profile, each opponent's style and nature (human or monster, which sets their resistance), the style table, the tale level from 3.5.
2. **New ability:** write its rule and tests first, then find its strength. It is right when the careful player wins clearly more often in Hard with it than without it, and using it every time it is ready is not always the best move.
3. **Run the automated duels** (`npx vitest run tests/duels`, which covers every duel in `content/`) at the three difficulties, and read all three players: careful, distracted, only attacks.
4. **Tune** *v* and *f* until all are within 3.7:

| What you see | Change |
|---|---|
| Careful wins too often | raise *f*, then *v* |
| Only attacks wins too often | raise *f*: it never protects |
| Careful too low, only attacks fine | lower *v* |
| More than 16 turns | lower *v*, raise *f* |
| Under 6 turns | raise *v*, lower *f* |

   If no pair fits, change the style's move shares by 10 points at most (`prepare` beside *v* and *f* in `episode.yaml`), then try another style.
5. **Check around it:** two levels under and five above the recommended one; each choice; each consumable; each item that can be owned; points all in one stat.

## Done

- The limits of 3.7 hold at the recommended level, with either answer of every choice.
- No single item or consumable makes the careful player win more than 95% in Hard.
- Every one-stat build wins at least 30% in Medium with a careful player.
- In the Hard of a first tale, a careful player at level 6 wins under 10%.
- Results are in the pull request, as a table.

A limit that cannot be met is a question for the author, with the table.
