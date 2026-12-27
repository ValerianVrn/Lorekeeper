---
name: character-rig
description: Design and build a new cartoon character rig in code (SVG Preact component with expressions, talking, blinking and breathing) in its mythology's style. Use when an episode needs a character that has no rig yet, or when asked to create, fix or restyle a character.
---

> **Outdated.** This skill follows the first design. Do not run it; tell the user it must be updated first. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

# Character rig

A rig is one reusable drawing of a character with parameters, so the character always stays on model. Read first: `docs/art-direction.md` (rig spec and the four styles), `design.md` §9, the character's entry in `content/glossary.md` and the episode's `research.md` (what the sources say about them). Use the mockup rigs in `docs/art/mockups/` (`Theseus`, `Ariadne`, `Thor`, `Isis`, `Setanta`) as templates: copy the closest one and adapt it rather than starting from nothing.

## Spec

- File `src/art/characters/<glossary-id>.tsx`, waist-up, viewBox `0 0 320 440`.
- Props: `expression: 'neutral' | 'worried' | 'determined' | 'surprised'`, `talking: boolean`, optional `mirrored`.
- Expression table: brow paths, eye openness (`eyeRy`), iris offset, mouth path and fill. Nothing else changes between expressions.
- Motion: breathing (3 px, 3.4–4.2 s), blinking (eyelid in skin colour, every 3.5–4.6 s, vary per character so a pair never blinks together), mouth animation while talking. CSS classes, all disabled under reduced motion.
- Drawing order: back hair → neck → body and clothes → props → head → face shading → front hair → eyes → eyelids → brows → nose → mouth.
- Unique SVG ids (prefix with the character id) or no ids at all.

## Style by mythology

- **Greek**: no outlines, flat colour with one shadow tone; olive skin, black curly hair, linen with terracotta meander trims, gold jewellery.
- **Norse**: bold 3 px outlines like carving; ruddy skin, fur and wool, iron and gold; no horned helmets.
- **Egyptian**: head in profile with the eye drawn frontally, shoulders frontal; 2.5 px black outlines; wig, broad collar in coloured bands; women's skin yellow-ochre, men's red-brown (Egyptian convention).
- **Celtic**: frontal, large almond eyes outlined 3 px, spiral curls, blush circles, dot-triad patterns, penannular brooch.

## Identity

- Give the character attributes from the sources and from ancient depictions (Thor's red beard and Mjölnir, Isis's throne headdress, Ariadne's thread). Note each choice and its source in the component's header comment for myth-fact-check.
- Silhouette first: the character must be recognizable at small size by hair, headwear or a held object.
- Gods may carry their emblem; keep a god's look consistent across every tale where they appear (one rig per character, shared by all episodes).

## Check

- Render all four expressions, plus talking, side by side (Playwright screenshot) and look at them: face proportions, neck length, eyes inside their whites, mouth readable, no gaps between parts.
- Add a Vitest test that the rig renders every expression without error.
- Register it in `src/art/registry.ts` and show the user the expression sheet.
