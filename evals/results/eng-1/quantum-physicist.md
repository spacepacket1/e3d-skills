**Quantum-physicist lens.** Everything below is metaphor, not physics.

**Possibilities (weights are my judgement, not data)**
- Full rewrite: ~15%. By analogy, it looks like the cleanest state, but it throws away five years of encoded edge-case knowledge.
- Incremental strangler-style refactor: ~55%. Carve out modules behind stable interfaces and replace them one at a time.
- Targeted fix of the coupling only (tests, boundaries, dependency cleanup), no restructuring: ~25%.
- Do nothing: ~5%.

**Best measurement**
Pick the last 20 to 30 "unrelated" breakages and trace each to its cause. This is cheap, takes a day or two, and separates the options:
- If most share a few hotspots (a shared global state, one god module, a leaky database layer), a targeted fix or strangler approach wins.
- If breakage is spread evenly, with no tests and no boundaries anywhere, that is weak evidence for a bigger restructure.
- If the cause is "nobody understands the domain rules any more", a rewrite will not help, because it will recreate the same confusion.

**Observer effect**
By analogy, the measurement disturbs the system. Announcing a rewrite freezes feature work, causes attrition, and makes people stop fixing the old code, which makes it decay faster. Running the audit may also change behaviour: once people know the breakages are being counted, they will test more carefully, which hides the baseline. Record the baseline first and keep the audit quiet and short.

**Complementary pair**
Cleanliness of the end state versus continuity of delivery. You cannot sharpen both at once. A rewrite maximises the first and gives up the second. For now, give up some architectural purity and keep shipping.

**Interference**
Two paths reinforce each other: adding characterisation tests (to find breakage causes) also makes any later rewrite or refactor safer. Two paths cancel each other: running a rewrite and ongoing feature work on the same team splits attention, and both suffer.

**Next step**
Before deciding anything, do the breakage audit. Tag each incident with its root cause and the files involved. If the same few areas appear repeatedly, start characterisation tests there this week. Revisit the rewrite question only if the audit shows no containable hotspot.
