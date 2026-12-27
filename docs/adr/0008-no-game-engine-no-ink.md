# No game engine, and episodes as data files

**Context.** Duels need lively animations, and episodes need choices with effects. We considered a 2D engine (Phaser, PixiJS) and ink, a language for branching stories.

**Decision.** Drawings stay in SVG and are animated by the browser. Episodes are structured files checked against a schema, with French texts apart. An animated duel made this way convinced the author, and two characters with a few effects do not need an engine. Episodes are a line of scenes with a few choices, not a deep tree.

**Consequences.** The game stays light, and the approved drawings are used as they are. Content can be checked automatically. If a later episode needs hundreds of moving objects, this decision is reopened for that screen only.
