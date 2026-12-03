**Loose goal:** Stop changes from breaking unrelated things, and ship safely again. A rewrite is one route to that, not the goal.

**Assumptions the rewrite idea rests on**
- The mess is in the code, not in missing tests, unclear boundaries, or shared mutable state.
- A new codebase won't regrow the same coupling.
- The old app's behavior is documented enough to reproduce. After five years, it usually isn't. The code is the spec.
- Feature work can pause while you rebuild.

**Seams to look at:** the places where "unrelated" things connect. These are usually shared database tables, global state, a utility module everything imports, CSS or config with global reach, and missing tests at module edges.

**Three shortcuts**
1. **Automate:** add characterization tests (record current inputs and outputs, golden-file or snapshot style) plus CI, so a break shows up at once and not in production.
2. **Reuse:** use your own bug history. Mine the last 6–12 months of commits and incidents for files that change together, with `git log --name-only`. Those co-change clusters show the real hidden coupling, and they are your refactor map.
3. **Skip:** don't rewrite everything. Use the strangler pattern. Put a router or proxy in front, rebuild one painful slice behind it, and send traffic over gradually. The old app keeps running and you can roll back.

**Safe first experiment (about one week, read-only to start)**
- Run the co-change analysis on your repo history.
- Pick the single most tangled cluster.
- Wrap it in characterization tests on a branch.
- Refactor or rebuild only that slice, and time how long the change takes and whether anything else breaks.

**What it teaches**
- If the slice gets clean with tests alone, the problem was missing guardrails, not bad architecture, and a rewrite would have been waste.
- If you can't test it because everything is entangled, you have good evidence for replacing that area, and you'll know where the boundary should go.
- Either way you get data, not a gut call.

**Recommendation:** Don't rewrite from scratch by default. Full rewrites often run over budget and lose hidden behavior. Rewrite only slices, and only once tests prove what the old behavior was.
