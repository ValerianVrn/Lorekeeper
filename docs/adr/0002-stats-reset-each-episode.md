---
status: superseded by ADR-0005
---

# Stats start at zero in every episode

**Context.** Stats were first meant to carry across episodes. An episode offers 4 to 8 points and early checks need 1 to 3, so after one episode most checks would always pass and their fail paths would never be seen.

**Decision.** Courage, Cunning and Wisdom start at zero in every episode, apart from relic bonuses. Relics and Lore are the lasting progression. We rejected carrying stats with rising thresholds, because it penalises playing episodes out of order.

**Consequences.** Each episode can be balanced on its own, and a replay does not depend on earlier play. The save holds no permanent stats and needs no "best run" rule.
