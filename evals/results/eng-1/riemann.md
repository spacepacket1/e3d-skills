**Riemann lens on "rewrite from scratch?"**

**1. Sum and product.** The app is a sum over five years of features, patches and decisions. It is built by a product of irreducible pieces: domain rules (pricing, permissions, billing edge cases), data models, and integrations. Like primes, those don't factor further, and every feature is a product of them. Your tangle is that the pieces are no longer cleanly separable.

**2. Hidden spectrum (the "zeros").** These are the points where the system goes quiet or flips:
- Change cost = blast radius: a change whose unrelated breakage rate hits zero because the module is isolated.
- Test coverage that cancels regression risk on a path.
- Break-even: the point where a rewrite's cost (including the months of feature freeze and rediscovered bugs) equals the cumulative tax of the current coupling.

**3. Critical line.** By analogy, the balance is *knowledge preserved* against *coupling removed*. A rewrite throws out both: it deletes the coupling, but also five years of encoded edge-case knowledge. Orderly means every improvement sits on that line, gaining decoupling without losing knowledge. Things that push you off it: no tests (you can't tell what you'd lose), a feature freeze that lets the business drift, and a team that has turned over (the knowledge lives only in the code).

**4. Next level (start this week).** Don't decide rewrite vs. keep. Measure first:
- Pull the last 50 changes and tag each with what it unexpectedly broke. The clusters show where the coupling lives.
- Pick the one worst cluster and wrap it in characterization tests, then extract it behind a clean interface (strangler pattern). Ship it in 2–4 weeks.
- If that extraction works, repeat. If it proves impossible even for one slice, that is real evidence for a targeted rewrite of that part.

My lean: incremental strangling beats a full rewrite in most cases, because it keeps knowledge on the line.

**5. Where the lens breaks.** Zeta's zeros are fixed by mathematics, whereas your balance depends on team size, deadlines and business context, so no theorem will tell you the answer. The measurements above will.
