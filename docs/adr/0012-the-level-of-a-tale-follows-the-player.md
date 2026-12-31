# The level of a tale follows the number of tales finished

Accepted on 2026-12-31, built in lot 2c.

**Context.** Each tale had a fixed level, from the number of tales needed to open it, while the player's level is shared by all heroes and mythologies. With the real rules, a careful automated player who wins every difficulty of Greece reaches level 29, then wins the first Hard of a second mythology 99% of the time. Fixed levels visited in order would stop the player from choosing a mythology freely. Opponents that always follow the player's level would make becoming stronger pointless. One level by mythology would throw away what was earned.

**Decision.** The level of a tale depends on how many other tales are finished, in any mythology. For each difficulty it is fixed by the first win. Easy is never above the player's level. The exact rule is in `docs/lots-2b-2c.md`.

**Consequences.** Any tale can be the next one and stays a challenge; a tale already won becomes easier with time. Training still pays, because playing again raises the player's level and not the level of tales. Every duel must be fair at many levels, so automated duels check five. The save keeps the level of each win and of each run.
