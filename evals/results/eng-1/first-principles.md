# First Principles: Rewrite or not?

**Claim:** The codebase is so tangled that a from-scratch rewrite is the way out.

**Facts (verifiable)**
- Changes cause unrelated breakage. You can measure this: the share of PRs that cause regressions, and which modules break together (git co-change history).
- The app is five years old and in production, so it holds working behavior that users depend on.
- Rewrite effort is bounded below by re-implementing every behavior the current app has, including undocumented ones.

**Assumptions (need a source)**
- "The code is the problem." Unverified. The cause could be missing tests, shared global state, or no module boundaries. Those can be recreated in a rewrite.
- "A rewrite would be faster than fixing." No source until someone estimates it from the feature inventory.
- "The same team won't repeat the same coupling." Unsupported unless something about the process changes.

**Conventions**
- "Old, messy code means rewrite." The usual lesson from this convention runs the other way. Old code often encodes edge-case fixes nobody remembers, and rewrites commonly stall or regress.
- "Rewrite" and "refactor" are treated as the only two options.

**Floor**
1. Users need the existing behavior to keep working.
2. Unrelated breakage means coupling, and tests aren't catching it.
3. The team has finite capacity, and feature delivery likely continues during the work.

I can't give a cost figure because I have no data on your codebase size or team capacity.

**Rebuild**
Start from the actual failure: coupling plus weak safety nets. A rewrite delivers nothing until it reaches parity, and it won't fix missing tests or boundaries unless you fix those too. So:
1. Add characterization tests around the most-broken areas. This is the safety net, and it is needed either way.
2. Use git history to find the modules that co-change. Those are the seams.
3. Extract those seams one at a time (strangler pattern), rewriting only the pieces that are worse to fix than replace.

This differs from a full rewrite by shipping value continuously and keeping the old behavior as a reference. A rewrite becomes justified only if the platform itself is unsupportable, such as an end-of-life framework, or if the seam-by-seam attempt fails.

**Assumption most worth testing:** that the breakage comes from the code's structure rather than from missing tests. Take the last 20 regressions and ask whether a test at the right layer would have caught each one. If most would have been caught, you need tests, not a rewrite.
