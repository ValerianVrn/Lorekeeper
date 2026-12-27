# Lorekeeper

A small web-based narrative RPG to learn the world's mythologies by playing them. Each myth is a short episode in which the player relives the story as its protagonist. **Learning first, game second: accuracy beats fun.**

## Key documents (read before working)

- `GLOSSARY.md`: the project's terms (myth, episode, tale, run, approach…); use them exactly
- `docs/adr/`: decisions and their reasons
- `intent.md`: requirements and scope (the "what" and "why")
- `design.md`: technical design (architecture, runtime, save, screens, testing)
- `docs/conventions.md`: content contract (folder layout, ink variables and tags, balance numbers). Both the skills and the game code follow it.
- `content/glossary.md`: EN/FR names; always use these forms
- `docs/art-direction.md`: the visual rules (code-drawn art, one style per mythology, character rigs); `docs/art/mockups/` holds the approved mockups to port

## Content workflow

Each episode goes through the skills in `.claude/skills/`, in order:
myth-research → episode-writer → myth-fact-check → codex-writer → scene-art (and character-rig when a new character is needed) → episode-translator → myth-fact-check again (final content, both languages) → episode-qa → sign-off by the author.

An episode is released only when `factcheck.md` and `qa-report.md` pass on its current content and the author has signed it off (`docs/conventions.md`, Release). **Never run the release command or write `release.json` yourself**: that is the author's sign-off.

## Rules

- Never change a myth's outcome or add events that contradict `research.md` fixed points.
- Invented factual details in ink are tagged `# invented`; nothing invented goes in the codex.
- English is written first; French is translated from it. EN and FR ink files keep identical structure.
- Mobile-first UI.
- All art is drawn in code (SVG + CSS): no image generation, no bitmaps, no paid assets or tools. Port the mockup drawings as they are rather than redrawing them.
- Every animation stops under `prefers-reduced-motion` and the in-game reduced-motion setting.
- No AI calls or API keys in the game itself.

## Stack

TypeScript, Vite, Preact, inkjs 2.x (compiler from `inkjs/full`), Vitest, Playwright. See `design.md`.

## Commands

<!-- Fill in once the project skeleton exists (design milestone 1). -->
- `npm run dev`: dev server
- `npm run content`: compile and validate content
- `npm test`: unit tests
- `npm run build`: content + production build
