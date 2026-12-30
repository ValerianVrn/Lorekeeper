# Hosting on Azure Static Web Apps

**Context.** We need the public game, a separate address for `develop`, a place to receive reports, and later save codes. GitHub Pages only serves files, on one site per repository. The author already has an Azure account.

**Decision.** Azure Static Web Apps, free plan, for the game, the `develop` address and small functions. Reports and saves are stored in the same Azure account. This replaces GitHub Pages and a form service.

**Consequences.** Lot 1 uses hosting only; functions and storage come with save codes in lot 2. One provider for everything online. The free plan stops at its limit instead of billing, but storage is billed by use: a budget alert is set before anything is created. The game itself must keep working when Azure's functions do not answer. Creating, changing or deleting Azure resources always needs the author's confirmation.

**Update, 2026-12-30.** Save codes and reports move from lot 2 to just before the public release.
