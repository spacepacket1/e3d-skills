**Short answer:** probably not a full rewrite. First find out why changes break unrelated things, because a rewrite only helps if the cause is the code rather than the team's practices. I haven't seen your code, so everything below is inference from your description.

## Observed behaviour
- Five years of growth.
- A change in one place breaks something elsewhere.
- No other measurements given.

## Two candidate designs that fit
**A. Hidden coupling.** Shared global state, a god-module or shared database tables mean any change ripples. The coupling is structural and can be untangled in place.

**B. No safety net.** The modules are reasonably separate, but there are no tests, no contract checks and no staging parity. Breakage is real but only discovered late, so it looks like coupling.

## Discriminating test
Take the last 20 to 30 "unrelated breakages" and look at the change history.
- If the broken files repeatedly sit behind the same few modules or tables, A is the better fit. Predict that a small set of hotspots accounts for most of the breakage.
- If the breakages are scattered but were caught late (by users, not tests), B is the better fit.
- Also measure test coverage on those hotspots.

## Findings
**Confirmed:** only your symptom description.

**Probable:**
- The breakage is concentrated in a few hotspots (Pareto-style).
- Missing tests make every refactor risky.
- The original design was tuned for speed of delivery, not for change.

**Unknown:**
- The size of the codebase.
- The test coverage.
- Whether the original authors are still on the team.
- How much the business logic is documented, or whether it lives only in the code.
- Your deadline pressure.

## Likely original constraints
Early deadlines, a small team and uncertain requirements usually produce shared state and shortcuts. Those were rational then, but they are now technical debt.

## Recommendation
1. Run the test above (about a day).
2. Add characterization tests around the hotspots.
3. Use the strangler pattern: replace the worst modules behind stable interfaces one at a time.
4. Rewrite fully only if the hotspot analysis shows the coupling is everywhere, the stack is end-of-life, or the domain logic is small enough to re-specify cheaply.

A from-scratch rewrite discards the five years of bug fixes and edge-case knowledge embedded in the old code, and it usually takes longer than estimated. If you can share the repo or the breakage history, I can run the analysis properly.
