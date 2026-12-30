# One PNG, for the icon on iPhone

**Context.** Everything visual is drawn in code, without bitmaps. When a game is installed on an iPhone, Apple only accepts a PNG as its icon; with an SVG, the phone shows a picture of the page instead.

**Decision.** One exception: a PNG of the icon, made from `docs/art/icon.svg` by a script of the project, never drawn or edited by hand.

**Consequences.** The SVG stays the only source: changing the icon means running the script again. No other bitmap is allowed in the game.
