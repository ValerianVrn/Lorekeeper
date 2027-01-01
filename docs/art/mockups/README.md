# Mockups

**Start with `full-path.html`**: the latest drawing of every screen. The files below are older; their characters and scenery are still references, their screen layouts are not. `techniques-and-sky.html` is approved only for « A hero's power, and why » and « Thésée keeps the club » (lot 2b); its techniques and its sky are replaced by `lot-2d/` (techniques, to build with `docs/lot-2d.md`) and `lot-2e/` (constellations and hero setup, to build with `docs/lot-2e.md`; its `real-constellations.svg` is the latest for their shapes, to build with `docs/real-constellations.md`; its `hero-setup.html` is the latest for the hero setup, to build with `docs/lot-2e-corrections.md`). `lot-2f/place-forge-market.html` is the latest for the mythologies page, the place of a mythology, the forge and the market, to build with `docs/lot-2f.md`: it can be played. The two before it use `game.css`, a copy of the game's styles, and its fonts after `npm install`. `orpheus.html` is the latest for story episodes, and holds the approved drawings of Orphée, Eurydice, Hadès and Perséphone.

Approved mockups from the design canvas, 2026-12-23. They are **reference drawings**, not game code: port their SVG into Preact components as described in `docs/art-direction.md`.

The files are "Design Component" pages (`.dc.html`): HTML with SVG, plus a small `Component` class whose `renderVals()` returns the values used in `{{holes}}`. `<sc-if>` shows its content when the value is true; `<dc-import name="X">` inserts `X.dc.html` with the attributes as props. They need the design canvas runtime to open as they are; to read them, look at the SVG and the expression table in the script.

## Approved: port these

| File | What it is |
|---|---|
| `Theseus.dc.html`, `Ariadne.dc.html` | Greek character rigs (no outlines) |
| `Thor.dc.html` | Norse character rig (bold carved outlines) |
| `Isis.dc.html` | Egyptian character rig (profile head, frontal eye) |
| `Setanta.dc.html` | Celtic character rig (Kells style) |
| `Greek-cartoon.dc.html` | Greek tale screen: Knossos at night, Theseus and Ariadne |
| `Norse-cartoon.dc.html` | Norse tale screen: Utgarda-Loki's hall, serpent-band frame |
| `Egyptian-cartoon.dc.html` | Egyptian tale screen: Byblos, the spring and the pillar |
| `Celtic-cartoon.dc.html` | Celtic tale screen: manuscript page, Culann's house |
| `Greek-refined.dc.html` | Reference for vase-painting scenery (figures in terracotta on black) |
| `Greek-characters.dc.html` | Character sheet: Theseus and Ariadne in three expressions |

Each rig has four expressions (neutral, worried, determined, surprised) and a talking switch. In the mockups the motion uses SVG `<animate>`; in the game, use CSS animations so they can be turned off (reduced motion).

## Superseded first drafts (history only)

`Main.dc.html` (Greek), `Norse.dc.html`, `Egyptian.dc.html`, `Celtic.dc.html`: the first flat versions of the four screens. Kept for the record; do not port.

`canvas.json` is the canvas layout (positions of the artboards).
