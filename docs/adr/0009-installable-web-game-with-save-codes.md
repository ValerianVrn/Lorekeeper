# An installable web game, with save codes instead of accounts

**Context.** We hesitated between a website, whose saves the browser can erase (Safari does after seven days of use without a visit), and an installed Windows and phone game with local storage.

**Decision.** One web game that can be installed and played offline. Saves live on the device. From lot 2, a player can ask for a save code: a copy of the save is then kept online under that code, and another device can load it. There are no accounts, names or emails. The stores remain possible later with the same code.

**Consequences.** There is no export to a file: the code does the same job. Until lot 2, clearing the browser's data loses the game. The local save is always the one in use; the online copy follows when there is a connection. If two devices differ, the player chooses. Whoever has the code can load the save, so codes are long, random, and stored only as a hash. How long unused copies are kept is decided in lot 2.

**Update, 2026-12-30.** Save codes and reports move from lot 2 to just before the public release.
