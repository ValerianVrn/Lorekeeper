---
name: make-episode
description: Take one episode from the approved list to a playable state, running the seven steps in order. Use when asked to make, produce or continue an episode or a cycle.
---

# Make an episode

Runs `spec.md` section 4 for one episode. The author has approved the list and is not there: decide inside the rules, and record what you decided.

## Start

1. Read `intent.md`, `spec.md` sections 3 and 4, `docs/conventions.md`, the episode's line in the mythology's list (`docs/greek-cycles.md`) and its "To watch" notes.
2. Look at the episode folder. The files present and the open pull requests tell which step is next; continue from there.

## Steps

| # | Skill | Leaves | Pull request |
|---|---|---|---|
| 1 | `myth-research` | `research.md` | with 2 |
| 2 | `episode-design` | `episode.md` | 1 and 2 together, merged before the rest |
| 3 | `duel-balance` (battle episodes) | hero and opponent data | the playable one. A new ability or effect: its own, before |
| 4 | `episode-writer` | French texts and episode data | the playable one |
| 5 | `episode-art` | drawings | one or several, before the playable one |
| 6 | `myth-fact-check`, in a fresh session or a subagent that did not write | `factcheck.md` | the playable one, with the corrections |
| 7 | `episode-qa` | passing checks, screenshots | the playable one |

A story episode skips step 3, except for its unique item, whose effect is set with `duel-balance`. A story episode has no `episodesBefore` and no hero in `heroes.yaml`: only a name in the shared texts.

3, 4 and 5 can run together once 2 is written. The tale is playable as soon as its `episode.yaml` is on `develop`: until then it shows « Bientôt », so steps 3, 4, 6 and 7 arrive in one pull request. `episodesBefore` is the number of tales a new player has finished when they meet it; a new tale never changes the numbers of the others. For a cycle, make its episodes in the order of the list; several can be in progress if they do not share a new hero.

## When something does not fit

- **The myth needs a new rule, screen or sensitive label:** stop this episode, write the question under "Questions" in its `episode.md`, and go on with another episode.
- **A check fails:** correct the content. The limits in the spec and the general formulas are the author's.
- **The engine lacks something the spec describes:** add it in its own pull request, before the episode's.

## End of a cycle

Done when every episode has all seven steps merged, the cycle can be played from first to last episode, and its cycle card can be won. Then give the author, in plain words: the address, what is new, what to judge, the doubts that were settled, the questions left.

When the author corrects something that could happen again, correct the skill or document it came from in the same pull request.
