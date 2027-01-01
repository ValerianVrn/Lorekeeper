# Art direction

Everything visual in the game is **drawn in code** (SVG + CSS), with **no image generation and no paid tools or assets**.

## Principles

1. **Drawn in code.** Scenes, characters, ornaments and UI are SVG and CSS. No bitmaps except optional texture, which is also generated in code (SVG `feTurbulence`), and the icon for iPhone, made from its SVG (ADR 0011).
2. **One style per mythology, the same everywhere inside it.** Each mythology takes its look from its own culture's art. A player recognizes the mythology at a glance.
3. **One game.** Layouts and icons are shared by every mythology. Only the skin changes.
4. **Cartoon characters, consistent by construction.** Each character is one rig (a reusable drawing with parameters), never a series of separate pictures.
5. **Rich, not flat.** Backgrounds always have depth: gradients, grain, light (torch, fire, sun), vignette or curved sheen, and authentic ornament.
6. **Free.** Fonts from Google Fonts only, bundled with the game rather than loaded from Google. No paid libraries or assets.

## Approved drawings

Open them as images before drawing anything: they set the quality to reach.

| For | File in `docs/art/mockups/` |
|---|---|
| Every screen, posters, cards, items, duel and its animations | `full-path.html` |
| The place of a mythology, its movements, and the storm of the first poster | `lot-2f/place-forge-market.html` |
| The Theseus poster, in detail | `approved/poster-theseus.html` |
| Characters | `Theseus`, `Ariadne`, `Thor`, `Isis`, `Setanta` (`.dc.html`) |
| Scenes per mythology | `Greek-cartoon`, `Norse-cartoon`, `Egyptian-cartoon`, `Celtic-cartoon` (`.dc.html`) |

The other `.dc.html` files are older drafts or show a layout that has been replaced.

## Shared by every mythology

- **Screens:** the layouts of `docs/screens.md`. Only colours, fonts, ornaments and difficulty symbols change.
- **Six stat icons**, always the same: heart, sword, shield, spiral, sun, wing. The open book always means finished episodes.
- **Difficulty symbols:** laurel wreaths (Greek), shields (Norse), scarabs (Egyptian), triskeles (Celtic), one, two or three.
- **Rarity:** a coloured frame, plus the word.
- **Posters** fill the screen: one strong moment, with calm space for the title and buttons.
- **Cards** use the ancient art of the mythology, simpler than posters: black figures on terracotta for Greece.
- Body font: **EB Garamond**. Display font: one per mythology, below.

## Characters (rigs)

- Waist-up portrait, `viewBox 0 0 320 440`.
- Props: `expression` = `neutral` | `worried` | `determined` | `surprised`; `talking` = boolean.
- Built-in motion: breathing (translate 3 px, 3.4–4.2 s loop), blinking (eyelid every ~3.5–4.6 s), mouth animation while talking.
- Expressions change only brows, eye openness, iris size and mouth. Everything else stays identical, which keeps characters on model.
- One extra expression = a few lines in the rig's expression table.
- All motion must stop for players with `prefers-reduced-motion: reduce` (show a still frame, mouth closed).
- Drawing order: back hair → neck → body and clothes → props → head → face shading → front hair → eyes → eyelids → brows → nose → mouth.

## The four styles

### Greek: red-figure vase

| | |
|---|---|
| Inspiration | Attic red-figure pottery; Minoan architecture for Crete |
| Background | Black glaze `#170E0A` → `#2C1C13` (radial), curved-vase sheen at the edges, grain, warm torchlight |
| Ornament | Tongue pattern band (top), meander alternating with saltire squares (bottom), small key-pattern rules |
| Scenery | Terracotta on black (`#DD8D57` → `#B85A31`), dark relief lines `#1B0F0A`, dilute brown lines `#7A3A1E` for detail; names in Greek letters as on vases (ΘΕΣΕΥΣ) |
| Characters | No outlines, flat colour with one shadow tone. Skin `#C98B5E` / `#D69A6C`, hair `#1E1512`, linen `#EFE3C8`, red cloak `#9C3B26`, blue `#2F4B7C`, gold `#D9A441`, terracotta trims `#B5532E` |
| UI | Text `#F0DDC8`, muted `#A88B74`, accent `#D98453`, hairlines `#6A3B24` |
| Display font | Cinzel |

### Norse: runestone and carved wood

| | |
|---|---|
| Inspiration | Painted Viking-age runestones, carved wood, mead halls |
| Background | Charcoal `#1A1C1D`, dark plank walls, firelight from below, vignette, grain |
| Ornament | Red serpent band framing the scene (`#B5432E` on `#1C1E1F` outline) with runes (Younger Futhark) along it, serpent head at one end |
| Scenery | Stone greys `#8F918B` / `#6E706B`, red ochre details, bold dark outlines |
| Characters | **Bold outlines `#1C1E1F`, 3 px**, like carving. Skin `#E8B48E`, red hair `#C9502F`, tunic `#3C4A5A`, fur `#6B5B4A`, iron `#8F918B`, gold `#D9A441` |
| UI | Text `#E6E2D8`, muted `#A9A79F`, accent `#DB7559`, hairlines `#4A4D4B`; runic name under the speaker |
| Display font | Grenze (+ Noto Sans Runic for runes) |

### Egyptian: tomb painting

| | |
|---|---|
| Inspiration | New Kingdom tomb and temple painting |
| Background | Painted plaster `#E3D0A4` with cracks and grain, register lines, water band with zigzag ripples |
| Ornament | Coloured block band, kheker frieze, winged sun disk, papyrus, lotus capitals |
| Scenery | Flat colours with black outlines: lapis `#1F4E8C`, carnelian `#A8392B`, green `#2E7D6B`, gold `#C8962E`, black `#1E1A16`, linen `#F7F1E3` |
| Characters | **Head in profile with the eye drawn frontally**, shoulders frontal (Egyptian convention). Outlines 2.5 px. Women's skin `#E0B06A`, wig `#1E1A16` with blue bands, broad collar in coloured bands |
| UI | Light theme. Text `#2B2118`, muted `#6B5A44`, accents lapis and carnelian; **cartouche buttons** (rounded, thick bar at the end) |
| Display font | Marcellus |

### Celtic: illuminated manuscript

| | |
|---|---|
| Inspiration | Insular manuscripts (Book of Kells), Irish metalwork |
| Background | Vellum `#EDDDB6` with grain; figures under a plum `#5B2E56` arch framed in blue |
| Ornament | Interlaced knotwork bands (yellow and green ribbons, dark outline), triskele roundels in the corners, **red dot outlining**, illuminated initial letter in dialog, zoomorphic beasts in roundels |
| Scenery | Ink `#2A1E14`, blue `#2B4C8C`, red `#B23A2A`, yellow `#E2B13C`, green `#4E7F4A`, purple `#6E3B6E` |
| Characters | **Frontal, large almond eyes outlined 3 px**, spiral curls, blush circles, clothes patterned with dot triads, penannular brooches |
| UI | Light theme. Text `#2A1E14`, muted `#6A5434`; buttons with a dotted red outline |
| Display font | Uncial Antiqua |

## Accuracy in art

The art follows the same rule as the text: no anachronisms, culturally correct clothing, objects and architecture (Bronze Age Crete for the Minotaur, no horned Viking helmets, Egyptian conventions respected). Violence stays off-screen or symbolic.

## Accessibility

- Text contrast at least 4.5:1 (checked for every palette above).
- Every scene has an accessible description; decorative SVG is `aria-hidden`.
- No meaning carried by colour alone (stat labels are always written).
- Reduced motion respected for every animation.
