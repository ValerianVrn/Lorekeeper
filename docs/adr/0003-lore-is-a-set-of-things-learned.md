---
status: superseded by ADR-0005
---

# Lore is derived from distinct things learned

**Context.** Lore was to be counted by an ink variable, which would pay again on every replay, while the rules said each reward is earned once.

**Decision.** The save records the ids of everything the player has found, and total Lore is computed from them. Ink announces rewards through tags and keeps no Lore counter.

**Consequences.** Lore cannot be farmed. Scripts cannot branch on total Lore. If a reward's value changes, existing players' totals change with it, and reward ids must stay stable once released.
