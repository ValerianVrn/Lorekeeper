---
name: myth-fact-check
description: Check an episode's script, codex and quiz answers against the primary sources, flag contradictions and unmarked inventions, and write factcheck.md and sources.md. Use before an episode is released, after translation, after any content edit, or when asked to verify accuracy.
---

> **Outdated.** This skill follows the first design. Do not run it; tell the user it must be updated first. It is rewritten at the end of lot 0; until then `intent.md`, `GLOSSARY.md` and `docs/roadmap.md` take precedence.

# Myth fact-check

Protects the project's first rule: **learning first, game second**. Read `intent.md`, `docs/conventions.md`, then the episode's `research.md`, `episode.en.ink` (and `episode.fr.ink` if present), `codex.*.md` and `relics.json` if present.

Work as an independent reviewer: do not assume the research file is right. Re-check its key claims against the sources, using web search when available.

## What to check

1. **Fixed points**: every fixed point in `research.md` happens in every path of the script, in order.
2. **Contradictions**: any line, choice outcome or detail that contradicts the base source, or a supplement where the base source is silent. Includes names, relationships, places, numbers (seven youths and seven maidens, not ten), objects, who did what.
3. **Unmarked inventions**: factual-sounding details not in the sources and not tagged `# invented`. Decide whether each is acceptable flavour (then tag it) or misleading (then fix it).
4. **Variant leakage**: details from other versions mixed into the played version without being labelled. Every supplement must be named in the research file, fill a real silence and not contradict the base source.
5. **Anachronisms**: objects, ideas, words, or customs out of place for the culture and period.
6. **Questions**: each storyteller question has exactly one correct answer according to the sources, and the wrong answers are actually wrong.
7. **Rewinds**: each rewind's explanation is accurate.
8. **Codex and relics**: every claim is sourced. **No invented content is allowed in the codex.** It says which scenes come from which source, and its content note is accurate.
9. **Research file**: source references (author, work, section) are real and say what the research file claims. Flag `[unverified]` items that remain.
10. **French version**, if present: names match `content/glossary.md`, and translation did not change facts.

## Severity

- **Blocker**: contradicts the myth, wrong quiz answer, invented content in codex, misattributed source.
- **Fix**: unmarked invention, minor anachronism, imprecise reference.
- **Note**: suggestions, debatable points (explain both sides with sources).

## Outputs

`factcheck.md`:

```markdown
# Fact-check: <episode-id>
Date: <date>  Files checked: <list>
Content fingerprint: <hash of the content checked, see design.md §4>
Verdict: PASS / PASS WITH FIXES / FAIL

## Blockers
| # | File:line | Problem | Source says | Suggested fix |

## Fixes
| # | File:line | Problem | Suggested fix |

## Notes

## Invented elements reviewed
| File:line | Element | Accepted? |
```

`sources.md`: the final, player-facing list of sources for the episode (author, work, section, what was used), plus "Other versions mentioned in the codex" with their sources. This feeds the codex.

Release needs a plain PASS on the final content: once the codex and French files exist, run the whole check again. Never write `release.json`; the sign-off is the author's.

Do not edit the script yourself unless the user asks: report, then offer to apply the fixes. Give the user the verdict and the blockers in a few lines.
