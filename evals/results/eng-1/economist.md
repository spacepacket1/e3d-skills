**Recommendation: don't do a big-bang rewrite. Fix the coupling incrementally, and rewrite only the pieces where the numbers justify it.**

**1. The choice**
Your team decides among: (a) full rewrite, (b) incremental refactor (strangler pattern: carve out modules behind stable interfaces), (c) do nothing and keep paying the "breakage tax."

**2. Real costs**
- **Rewrite:** The price isn't just the build time. It's the features not shipped for 12-24+ months (assumption: rewrites usually run longer than estimated), running two systems in parallel, and re-learning edge cases the old code handles silently. Five years of bug fixes are embedded knowledge you'll lose and rediscover in production.
- **Incremental:** Slower visible payoff, constant discipline, and the old code stays ugly for a while. But you ship value throughout.
- **Do nothing:** The cost is compounding. Every change takes longer and risks outages. This is the baseline you should measure, not assume.

**3. Margin**
Ask: what does the *next* change cost now versus after one module is isolated and tested? The question isn't "is the codebase bad?" but "which 20% of the code causes 80% of the breakage?" Refactor the hot spots first. The marginal return is highest where changes are frequent and coupling is worst. Stable, ugly code nobody touches costs you nothing to leave alone.

**4. Incentives**
- Engineers favor rewrites: it's more fun, it's a résumé line, and the pain is theirs. They also underestimate rewrite cost (optimism bias; they know the old system's flaws but not the new one's).
- Management sees zero feature output during a rewrite; the cost is invisible until the deadline slips.
- Hidden information: only the people who live in the code know where the real coupling is. Make them quantify it.

**5. Likely response / unintended consequence**
A rewrite announcement freezes the old system: nobody invests in it, bugs pile up, and the new system's deadline slips, leaving you maintaining two flawed apps. Also, without fixing *why* it got tangled (no tests, no module boundaries, no review norms), the rewrite re-tangles in about five years.

**6. Sunk vs. scarce**
The five years already spent are sunk, so don't defend the old code for that reason, and don't use it as a reason to dump it either. What's scarce is engineering attention. Price it.

**What to do**
1. Measure: change failure rate, time per change, where bugs cluster.
2. Add characterization tests around the riskiest areas.
3. Strangle one module at a time, starting with the highest breakage per change.
4. Reconsider a rewrite only if the platform itself is obsolete (unsupported framework, an unfixable architectural limit) and the measured refactor cost clearly exceeds it.

*Caveat:* these are general patterns and assumptions, not data about your system. Your actual numbers should decide.
