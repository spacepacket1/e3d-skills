**Short answer: probably not a full rewrite. Test that first.**

A rewrite is a bet that the codebase is the problem. "Every change breaks something unrelated" might instead mean missing tests, tangled module boundaries, or no staging environment. Those can be fixed incrementally. I don't know which applies, so here is the test.

**Customer:** Your own team (and whoever depends on its output). They're trying to ship changes without regressions.

**Pain:** Slow, fearful releases and time spent on firefighting. They cope today with manual checking, patches and workarounds. I can't tell from your message how much it costs, so measure it.

**Offer (internal):** For the team, a bounded, incremental fix (tests around the hot spots, then carve out the worst module) in place of a full rewrite, so changes stop breaking unrelated things within a quarter.

**Riskiest assumption:** That the breakage comes from a few identifiable coupling points rather than from the whole architecture. If it's the whole architecture, incremental work won't help and a rewrite becomes more plausible. A rewrite also assumes you can rebuild five years of behavior without losing it, which is usually the assumption that kills it.

**Cheapest test (about 2 weeks, nearly free):**
1. Pull the last 20-30 breakages from bug tracker and git history. For each, record which modules were touched and which broke.
2. Pick the single worst-offending area. Add characterization tests around it and extract it behind a clear interface, timeboxed to 5-8 working days.
3. Ship a few changes in that area.

**Pass mark (set before you start):** At least 60% of breakages trace to 3 or fewer areas, and after the timebox, changes in the isolated area cause zero unrelated breakages across at least 5 changes.

**Decision rule:**
- **Continue incrementally** if both marks pass. Repeat area by area.
- **Pivot** (strangler-style replacement of the one failing layer, not the whole app) if breakage concentrates but the area resists isolation.
- **Consider a rewrite** only if breakage is spread evenly and the isolation attempt fails. Even then, get a written cost estimate and a team commitment of time before starting.

Team enthusiasm for a rewrite is not evidence. The traced breakages and the timeboxed attempt are.
