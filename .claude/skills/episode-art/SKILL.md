---
name: episode-art
description: Draw an episode's poster, places, characters, cards and items as SVG in its mythology's style. Use at step 5 of an episode, or when asked to draw, fix or restyle anything visual in the game.
---

# Episode art

Everything is SVG and CSS written by hand, in the style described in `docs/art-direction.md`. Before drawing, open the approved drawings it names for this mythology, as images: they set the level of detail to reach.

## Steps

1. **List** what `episode.md` needs and what exists in `src/art/`. Reuse a place with another light before drawing a new one; a figure has one drawing for the whole game.
2. **Characters** (rules in `docs/art-direction.md`): start from the closest existing one. The head, with its horns or helmet, stays in the box `HEAD` of `src/art/figure.ts`: the announcement of a duel shows exactly that. The silhouette alone tells who it is. Attributes come from `research.md`.
3. **Places**, in layers: back, characters, front, light. A light source, depth and grain in each.
4. **Poster:** one strong moment of the episode, readable at phone size, with calm space for the title and buttons.
   **Strong moment** (story): one drawing in `MOMENTS`, drawn once, whose `move` only places its parts at each frame; with `calm`, it goes from one still to the next. Model: `src/art/greek/way-up.tsx`.
5. **Cards**, in the mythology's ancient style, simpler than a poster and drawn for the card. **Items:** one shape readable at 24 px.
6. **Look.** Take screenshots at 360 × 640 and 1280 × 720, next to an approved drawing, and correct what you see. Repeat until the list below holds.

## What to look for on the screenshots

- Faces: eyes inside their whites, neck and shoulders joined, no gap between shapes, all four expressions different at a glance
- Whole heads at 360 × 640 in a scene with a choice, where the picture is the smallest: only what is below y = 246 of the place shows, so a figure whose head begins at *h* stands at y = 249 − *h* × scale or lower
- Whole heads at 390 × 844 too, where the picture is the narrowest: only x = 62 to 590 of the place shows. A figure of normal size stands between x = −16 and x = 345
- What is painted in the place follows the same two rules: a face, a statue or a clue drawn there is lost on a phone outside x = 62 to 590, or above y = 246. What a figure holds to its side, such as a torch, counts too
- Two characters side by side have the same scale and light
- Nothing important behind the title, the buttons or the health bars
- Clothes, buildings and objects right for the culture and the time of the myth; violence suggested
- With reduced motion, a complete still picture
- Next to the approved drawing, neither poorer nor from another game

## Done

Every drawing of the list exists, has a one-sentence French description for screen readers, passed the look above, and its screenshots are in the pull request. SVG ids start with the drawing's own id, so that two drawings never clash on a page.
