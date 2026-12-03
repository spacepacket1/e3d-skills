**Recommendation: don't rewrite from scratch. Stabilise and replace piece by piece.**

**The ordered thing:** a five-year-old web app whose parts were arranged so that changes stay local. "Every change breaks something unrelated" means that arrangement has largely dissolved. Coupling is now hidden and spread everywhere.

**Upkeep (and the biggest leak):** Order here is paid for with tests, clear module boundaries, documentation, refactoring time and review attention. If nobody can say what share of the sprint goes to that, it is probably near zero, and that is why the app decayed. The largest leak is almost certainly undocumented behaviour. The old code encodes five years of edge cases, bug fixes and customer quirks that live only in the code and in people's heads. Hidden coupling is the visible symptom of that leak.

**Why a rewrite fails the entropy test:** A rewrite is a burst of energy creating fresh order. It starts at its lowest entropy and decays on the same schedule unless the maintenance habits change. The same team, with the same habits and no upkeep budget, will produce the same mess in three to five years. It also scraps the encoded knowledge, so you pay again to rediscover the old edge cases. Meanwhile you maintain two systems, which doubles your upkeep.

**Irreversible steps:** Deleting the old system, migrating production data, and changing public APIs or URLs. Do these last, slowly, and only after the replacement has run in parallel.

**Where the disorder goes:** A rewrite exports it to the team (months of crunch and burnout) and to customers (regressions). Incremental work spreads it across many small, reversible changes, which is easier to absorb.

**Practical path:**
1. Write characterization tests around the most fragile flows first. This captures the hidden knowledge.
2. Find the 2–3 modules that cause most of the breakage and put clear interfaces around them.
3. Replace those behind the interface, strangler-fig style.
4. Reserve a fixed share of capacity for upkeep, roughly 15–25%, in the plan.

**One habit to start now:** Every bug fix ships with a test that would have caught it, and every breakage gets a note on which hidden dependency caused it. Over a few weeks that note list becomes your map of the real coupling.

**Caveat:** If the stack is truly end-of-life or the core model is wrong, a rewrite of a bounded part may be justified. Entropy is an analogy here, not a law, so check this against your own numbers.
