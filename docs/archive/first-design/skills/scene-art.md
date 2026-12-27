---
name: scene-art
description: Plan and draw an episode's scenes in code - list backgrounds, characters and descriptions in art.md, then build missing scene backgrounds as SVG components in the mythology's style. Use when an episode needs its art, or when asked to draw, fix or restyle a scene.
---

> **Outdated.** This skill follows the first design. Do not run it; tell the user it must be updated first. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

# Scene art

All art is drawn in code (SVG + CSS). No image generation, no bitmaps, no paid assets. Read first: `docs/art-direction.md` (the rules and the four styles), `design.md` §9 (art system), `docs/conventions.md`, the episode's `research.md` and `episode.en.ink`. Look at the approved mockups in `docs/art/mockups/` for the mythology: they are the reference for density, light and ornament.

## 1. Plan: `content/<mythology>/<episode-id>/art.md`

```markdown
# Art: <episode-id>

## Backgrounds
| id | Used in scenes | Shows | Light | Accessible description |
|---|---|---|---|---|

## Characters
| id (glossary) | Exists as rig? | Expressions used | Notes |
|---|---|---|---|

## Relics
| id | Card drawing |
|---|---|
```

- Reuse backgrounds across scenes where the place is the same; vary light (day, night, torch) with props, not new components.
- Every character on stage must exist as a rig in `src/art/characters/`. If one is missing, list it and run the character-rig skill.
- The accessible description is one plain sentence of what the player sees (used for screen readers).

## 2. Draw: `src/art/scenes/<mythology>/<id>.tsx`

One Preact component per background, viewBox `0 0 760 600`, in four layers (design.md §9): back, character slots, front, overlays.

Style rules (details and hex values in `docs/art-direction.md`):

- **Greek**: black glaze with radial depth, vase sheen at the edges; scenery in terracotta on black with dark relief lines and fine dilute lines; tongue band and meander borders; Bronze Age Crete for Knossos.
- **Norse**: charcoal and dark planks, firelight from below; red serpent band frame with Younger Futhark runes; carved stone greys with bold outlines.
- **Egyptian**: painted plaster with cracks; block band and kheker frieze; flat lapis/carnelian/green/gold with black outlines; register lines, water zigzags, papyrus.
- **Celtic**: vellum; knotwork bands, triskele corners, red dot outlines; figures under a coloured arch; zoomorphic beasts in roundels.

Always:

- Depth and atmosphere: at least one light source, grain (`feTurbulence`, generated once), and a vignette or sheen. Never a flat colour background.
- Use shared ornaments from `src/art/ornaments/<mythology>/`; add new ones there, not inside a scene.
- Leave room for character slots (`left` x≈20–360, `center` x≈220–540, `right` x≈320–660 at 440 px tall, bottom-aligned). Keep important scenery out of the faces' area.
- Unique SVG ids per component (prefix with the scene id) so scenes never clash.
- Animate only `transform` and `opacity`; every animation stops under reduced motion.
- No text inside the art except authentic inscriptions (Greek vase names, runes), which are decorative and `aria-hidden`.
- Accuracy: clothing, architecture and objects right for the culture as the myth imagines it; no horned Viking helmets; violence off-screen or symbolic. Flag doubts for myth-fact-check.

## 3. Register and check

- Add each component to `src/art/registry.ts`.
- Render each scene with its characters at 1280×720 and at phone size (Playwright screenshot) and look at it: faces clear of scenery, borders aligned (pattern tiles start on the band), text contrast, nothing clipped.
- Report to the user: backgrounds created or reused, characters missing, and the screenshots.
