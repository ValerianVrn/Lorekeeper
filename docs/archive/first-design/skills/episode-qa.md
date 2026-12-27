---
name: episode-qa
description: Mechanically test an episode before release - compile both ink files, explore every path, check endings, stat checks, rewinds, Lore totals, tags, assets and EN/FR parity, then write qa-report.md. Use when asked to test, check, QA or validate an episode, or before marking it done.
---

> **Outdated.** This skill follows the first design. Do not run it; tell the user it must be updated first. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

# Episode QA

Checks that an episode **works**, not that it is accurate (that is myth-fact-check). Read `docs/conventions.md` first. Inputs: everything in `content/<mythology>/<episode-id>/`.

## 1. Compile

Compile `episode.en.ink` and `episode.fr.ink` with the project's content build (`npm run content`, which uses the inkjs compiler from `inkjs/full`). Before the build exists, compile with a short Node script using `inkjs/full`. Any error or warning is a blocker.

## 2. Explore all paths

Use the path explorer in `tools/validate/` (see design.md); until it exists, write a script using inkjs that loads the compiled JSON and walks every choice path with a depth-first search, with these stat profiles: all zero, high Courage, high Cunning, high Wisdom, all high. Saved state (`story.state.toJson()`) lets you branch. Cap the walk if it explodes and report the cap.

Check:

- **Every path reaches `-> END`** through `codex_unlock`. No dead ends, no infinite loops (a rewind that returns to the same choice is fine; a loop with no exit is not).
- **Fixed points**: every scene from the research outline (`# scene:` tags) is visited in every complete path, in order.
- **Stat checks**: both branches of each `# check:` reach the same next knot; record which profiles pass each check. Profiles are ways of choosing (always favour one stat), starting from 0 without a relic; preset stats only serve to reach every branch.
- **Rewinds**: each `# rewind` returns to the choice it came from and gives no stats or Lore.
- **Approaches**: a player always choosing one stat's options gets a complete path.

## 3. Numbers

Per profile, record stats gained, Lore earned (min, max), and stat check success rate. Compare with `docs/conventions.md`:

- Distinct rewards total exactly 100 Lore: completion 30, questions 40, discoveries 30 (blocker otherwise)
- At most a third of discoveries unreachable by some approach
- Stat points earned per run about 4–8
- Every check is passed by a run focused on its stat without a relic, and failed by a run that ignores it

## 4. Tags and assets

- Every `# bg:` and `# show:` id is listed in the episode's `art.md` and exists in `src/art/registry.ts` (missing components are a blocker once the art milestone has started, a warning before).
- Every `# show:`/`# expr:` expression is one of `neutral`, `worried`, `determined`, `surprised`; `# expr:` and `# hide:` only target characters on stage; never more than 3 on stage.
- Every `# speaker:` id exists in the glossary (or is `storyteller` / `narrator`).
- Every `# lore:`, `# question:`, `# relic:` id is unique and matches research.md / relics.json.
- Every relic in relics.json is obtainable in every complete path.

## 5. EN/FR parity

Same knots and stitches, same number of choices per choice point, identical logic lines, variables, diverts and tags in the same order. Report any difference. Also flag FR choice text longer than ~70 characters (phone layout).

## 6. Reading time

Estimate displayed words per path (min/max) and reading time at ~180 words per minute plus choice time. Flag if outside 15–30 minutes or 2,500–4,500 words.

## Output

`qa-report.md`:

```markdown
# QA: <episode-id>
Date: <date>   Verdict: PASS / PASS WITH WARNINGS / FAIL
Content fingerprint: <hash of the content checked, see design.md §4>

## Blockers
## Warnings
## Paths
| Profile | Complete | Lore | Stats gained | Checks passed | Words | Est. minutes |
## Stat checks
| Check | Threshold | Passed by profiles |
## Parity EN/FR
## Missing assets
```

Give the user the verdict and the blockers. Offer to fix them. If it passes, tell the user the episode is ready for their sign-off; never run the release command or write `release.json` yourself.
