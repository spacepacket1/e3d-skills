# Rewrite? Almost certainly not. Restructure in place.

**Assumptions:** a team of ~5–15 engineers, a live product with paying users, no hard deadline forcing a platform change.

## Drivers (ranked)
1. Keep shipping to users while fixing this (a rewrite freezes features for 1–2+ years)
2. Reduce change-coupling ("breaks something unrelated")
3. Preserve five years of embedded business rules and edge-case fixes
4. Cost and team morale

"Everything breaks everything" is a **boundary problem**, not a language or framework problem. A rewrite without fixing boundaries reproduces it in about three years.

## Parts and boundaries (target shape)
- **Domain modules** (billing, accounts, etc.), each owning its data and logic.
- **Public interface per module**: other modules call only this; nothing reaches into another's tables or internals.
- **Shared kernel**: auth, logging, config. Kept small.
- **Test harness**: characterization tests that pin current behavior at module edges.

When a neighbor fails, the caller gets a defined error, not a crash.

## Hard-to-reverse decisions
- **Where state lives**: one module owns each table. Shared-database access is the likeliest source of your unrelated breakage.
- **Module interfaces**: version them; they become the contracts.
- **Data formats**: don't change them during the restructure.

Everything else (framework, language, folder layout) stays reversible. Defer it.

## Tradeoffs
| Option | Gain | Cost |
|---|---|---|
| Full rewrite | Clean slate | Lost edge-case knowledge, long feature freeze, two systems in parallel, high failure rate |
| Strangler / incremental extraction (**recommended**) | Ship continuously, risk is bounded per step | Slower to feel "clean", needs discipline |
| Do nothing | No cost now | Velocity keeps falling |

A rewrite becomes defensible only if the platform is end-of-life or unhireable, or if the core data model is fundamentally wrong. Test that claim with evidence, not frustration.

## Thin slice
1. Mine git history: which files co-change with unrelated ones? That's your coupling map, and it takes a day.
2. Pick the **single worst hotspot**.
3. Write characterization tests around it.
4. Put an interface in front of it and route callers through it.
5. Fix its internals behind that boundary.
6. Measure: do changes there still break other areas? If not, repeat on the next hotspot.

If that slice works within 4–6 weeks, the structure is proven and you've avoided the rewrite. If it can't be done, you've learned exactly why, and that's the evidence a rewrite case needs.
