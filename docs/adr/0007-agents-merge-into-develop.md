# Pull requests merge into develop by themselves


**Context.** All development runs in the cloud, and the author wants to validate whole lots, not each change.

**Decision.** Agents open one small pull request per feature or fix. GitHub merges it into `develop` by itself once every required check passes, with a merge commit. This only applies to branches of this repository, never to forks. `main`, releases and tags remain the author's decision.

**Why not the agents.** Claude's documentation does not describe merging from a cloud session, and the author's own settings ask for confirmation before a merge. With GitHub doing it, agents need no permission to merge and the author's settings stay as they are.

**Consequences.** Automated checks are the only gate before `develop`, so they must cover rules, content and screens. A broken `develop` stops new work until it is fixed.

A merge made by a GitHub workflow does not start other workflows, so publishing `develop` must be triggered explicitly. The whole chain is tested with a trial pull request before development starts.
