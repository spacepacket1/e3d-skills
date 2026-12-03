**Consensus:** Rewrites from scratch are a trap (Spolsky's "never do this"). Refactor incrementally.

**Why it's believed:** Mostly evidence. Famous failures (Netscape, many second-system rewrites) show that rewrites take longer than expected, freeze features, and rediscover old bugs. Habit and fashion contribute, but the evidence carries most of the weight.

**Inverted case:** The rewrite is right. The cost of every change has become so high that the team is already paying a rewrite's price, in slow velocity, on every release, forever.

**What would have to be true:**
1. *The coupling is architectural, not just messy code.* Plausible if a small change touches unrelated areas through shared mutable state or a god-module. Evidence: dependency graph, files that always change together.
2. *Tests can't be added cheaply.* Plausible, since "breaks something unrelated" suggests missing tests. If characterization tests can be added, the consensus wins.
3. *The stack is a dead end.* Unsupported framework, unfixable performance, or no hiring pool. Unknown for your case.
4. *The team has the domain knowledge and time to rebuild and run both systems in parallel.* Rare after five years of drift.
5. *The business can tolerate slowed feature delivery for 6-18 months.* Usually false.

**Checking them:** Conditions 1 and 2 are common, but they argue for fixing boundaries and adding tests, not necessarily rewriting. Conditions 3 to 5 are what actually justify a rewrite, and they rarely all hold. The consensus is well supported here.

**Crowd score:** The consensus is crowded but not lazy. Its evidence is strong, and the opposing view is expensive to hold, because a wrong rewrite can sink a team. The contrarian view is not mispriced.

**Verdict: just contrary.** Don't rewrite the whole thing. The better contrarian move is a middle path: strangle it. Rewrite only the worst-coupled module behind a clean interface, and leave the rest alone.

**Low-cost test (about two weeks):**
- Pull git history and rank files by how often they change together with unrelated files.
- Pick the worst cluster.
- Write characterization tests around it, then rebuild it behind an interface.
- If this is cheap and the breakage drops, scale the approach. If you can't even write the tests, condition 2 is the real blocker, and that is your strongest argument for a bigger rewrite.
