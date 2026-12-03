**Usually no. Rewrites are one of the most common ways teams destroy their own velocity.** But "every change breaks something unrelated" is a real problem, and it has a cheaper fix.

**Why rewrites usually fail**
- The old code encodes five years of bug fixes, edge cases, and business rules that nobody remembers. A rewrite throws that away and rediscovers it painfully.
- You freeze or double your workload: maintain the old system while building the new one, which lags behind a moving target.
- The new system tends to grow the same tangles, because the cause is often process and structure, not the language or framework.

**Diagnose first.** "Changes break unrelated things" usually means:
1. Tight coupling and no module boundaries (shared global state, a god-database, circular dependencies).
2. Missing automated tests, so you only learn about breakage in production.
3. No clear ownership or review standards.

None of these is fixed by retyping the code.

**What to do instead**
1. **Add characterization tests** around the most fragile and highest-traffic flows. This alone often cuts breakage dramatically.
2. **Find the hot spots**: use git history and bug data to see which files change most and break most. Fix those first.
3. **Strangler-fig migration**: carve out one bounded piece (billing, auth, search), put a clean interface around it, and rebuild or refactor only that. Repeat. You ship value throughout and can stop at any time.
4. **Set boundaries**: enforce module/dependency rules with linters, and add CI gates and feature flags.
5. **Budget for it**: reserve roughly 15–25% of each sprint for refactoring, so debt stops compounding.

**When a rewrite *is* justified**
- The platform is truly dead or unsupported (end-of-life language or framework, no security patches, can't hire for it).
- The architecture fundamentally can't meet new requirements (scale, multi-tenancy, offline) and can't be incrementally evolved.
- The codebase is small enough that rewriting takes weeks, not quarters.

Even then, do it incrementally, running old and new side by side.

**Recommendation:** Spend two to four weeks on tests and a dependency map of the worst areas. If, after that, the team can't make progress on incremental fixes, you'll have the evidence, and the tests, to make a rewrite safer. Most teams find they never need one.
