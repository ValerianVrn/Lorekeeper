---
name: episode-qa
description: Play an episode automatically from start to end on every path, at phone and computer sizes, and look at every screen. Use at step 7 of an episode, or when asked to test or validate an episode.
---

# Episode QA

Last step before the author plays. Automated checks prove that it works; the screenshots, read with your own eyes, prove that it is good.

## Steps

1. **Run the full `build` check** and correct what fails.
2. **Play every path** in a real browser: each answer to each choice, each difficulty, a defeat at each difficulty, leaving and resuming in a scene and in a duel, skipping read scenes.
   A story episode has no difficulty: play it with every clue, with none, then again with the others; hold, tap and use the keyboard in its strong moment, with and without reduced motion.
3. **Check what is won:** first win and replay, each card by the path that gives it, the consumables, with full reserves too, the item, what opens next. Then the same tale five levels above.
4. **Look at every screen** of the episode at 360 × 640, 390 × 844 and 1280 × 720, with the largest text, then with reduced motion. Compare with `docs/art/mockups/full-path.html`.
5. **Play once as a newcomer**, reading everything: is each clue fair, does each choice make sense, does the ending land? At each new scene, ask where, when and why: the answer must be on the screen.
6. **Correct** in the step where the fault was born (text, drawing, numbers), and run that path again.

## Done

Every path reaches the end, everything can be won, every screen was looked at, no error in the console, nothing cut or overlapping. The pull request lists what was played, what was corrected, and shows the main screens.
