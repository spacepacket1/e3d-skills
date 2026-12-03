**Contradiction:** I want to change the app freely, but every change ripples into unrelated parts, and a rewrite that would fix this freezes delivery for months and throws away five years of encoded bug fixes.

**Workarounds today and their costs**
- Keep patching: each change costs more, and fear slows everyone.
- Big-bang rewrite: it takes about 12–24 months (unsure), the old system must still be maintained in parallel, and the new one usually relearns old bugs.
- Freeze features: the business stalls.

**Free resource:** the production traffic, bug history and existing tests already record what the app is supposed to do. Every unrelated breakage is a map of a hidden coupling, and nobody is using that map.

**Candidate mechanisms**
1. **Characterization tests plus a strangler seam.** Record real requests and responses, then route one slice to a new implementation and diff the outputs.
2. **Coupling heat map.** Mine git history for files that change together but are not logically related, and fix only the top few hotspots.
3. **Shadow rewrite of one module.** Run the new module alongside the old one and compare results, with no user impact.

**Chosen: #2 feeding #1** (split by scale: diagnose first, then replace only what the data justifies).

**Prototype (about 1 day, no code changes to the app)**
- Run a script over the last 12 months of commits. Count pairs of files that change together in the same fix commits, and cross-reference them with bug-labelled tickets.
- Take the single worst hotspot. Capture 200–500 (unsure) real requests through it, replay them, and save the outputs as a golden baseline.

**Test:** What share of "unrelated breakages" trace to the top 5–10 file pairs? If it is above roughly 50% (unsure threshold), the problem is localized, and you should refactor or strangle those areas instead of rewriting everything. If the coupling is spread evenly across the codebase, a rewrite becomes more plausible, but done incrementally.

**Abandon this approach if:** the breakage comes from the platform itself (an unsupported framework or language, no way to hire for it, or security patches no longer available). Then the stack is the problem, not the structure, and migration is justified. Also abandon it if the history is too thin to mine.

**My answer:** probably not a from-scratch rewrite, but let the data decide, not the frustration. Prior art on strangler-fig migrations and change-coupling analysis should be searched before building tooling, and I'm not claiming any of this is new.
