**The one job:** Let the team change the app safely and quickly.

**Short answer:** No, not as a default. A rewrite is the largest possible addition: it rebuilds five years of unwritten behavior and bug fixes while the old system still has to be maintained. It also doesn't address the actual problem, which is that changes break unrelated things. That is a coupling and testing problem. A rewrite without fixing it will recreate it within two years.

**Minimal version (the smallest whole that works):**
1. **Find where the breakage is.** Review the last 20 or so regressions. Group them by module and cause (shared state, shared database tables, missing tests, hidden dependencies). Expect a few hotspots, not the entire codebase.
2. **Pin down behavior before touching it.** Add characterization tests only around the top 3 hotspots and the 3 to 5 flows that earn money or can't fail. Don't aim for coverage numbers.
3. **Put seams in the hotspots.** Extract one boundary at a time (the strangler pattern). Replace only the piece that keeps breaking, behind an interface, and ship it.
4. **Make breakage visible fast.** CI that runs those tests on every change, plus error monitoring. This is the cheapest part and the most valuable.

That is finished enough: changes in the hot areas stop breaking unrelated things, and you can see it in the regression count.

**Cut list:**
| Cut | Reason | Evidence that brings it back |
|---|---|---|
| Full rewrite | Big cost, long freeze, repeats the cause | The framework or runtime is end-of-life with no upgrade path, or the data model is fundamentally wrong for the product |
| Full test coverage drive | Most code isn't where it breaks | Hotspots shift after the first pass |
| Re-platforming or new stack | Doesn't fix coupling | A hiring or security constraint tied to the stack |
| Cleanup of cold code | Nothing breaks there | It starts appearing in regression reviews |

**Most tempting to add back:** the rewrite, because the old code feels hopeless. Resist it until step 1 shows the problem is spread everywhere. If it is concentrated, which is the usual case, rewrite only those modules.

**Caveat:** I haven't seen your code, so treat this as a strong default. The "bring it back" evidence is what would change my answer.
