**Short answer: don't rewrite from scratch. Make the rewrite a series of small, capped bets.**

**Maximum loss**
- A full rewrite: likely 12–24 months of team time, a frozen feature roadmap, and a second system that must reach parity with five years of hidden behavior. The loss is large, hard to cap, and may be unrecoverable. That disqualifies it under the survival rule. (These figures are guesses. Rewrites usually overrun.)
- A piecemeal approach: a few weeks per slice, and each slice can be abandoned.

**Plausible gain**
- Good outcome: the changes that break things most often get isolated, and the team ships with confidence again.
- Very large outcome: after 6–12 months, the worst 20% of the code is cleaned up. That may remove most of the breakage (a guess to verify with your incident and bug data).

**Incumbent blind spot**
The "incumbent" here is the legacy codebase and its habit of treating the whole app as one unit. It ignores the fact that breakage is concentrated. Usually a few tangled modules cause most of the "unrelated" failures. A rewrite spends effort evenly across everything, including the code that works fine.

**Terrain**
Work on the seams, where the coupling lives. The old system's size is a burden when you attack it all at once, but it is a source of safety when you attack it in small pieces. Production behavior is already your spec.

**Smallest first bet (1–2 weeks)**
1. Mine the last 6 months of bugs and rollbacks. Find which modules cause the unrelated breakage. *Learn:* whether the problem is concentrated or spread.
2. Write characterization tests around the top offender, covering what it does now. *Learn:* how hidden the coupling is, and whether tests alone cut the breakage.
3. If one slice looks worth replacing, rebuild just that behind a flag or proxy (the strangler pattern). Keep the old path as the fallback. *Learn:* the real cost per slice, which tells you whether a larger replacement is ever justified.

**Survival check**
Each step is reversible, and the roadmap keeps moving. No single failure stops the team from shipping.

**When a rewrite would be right**
Only if the stack is truly dead (unsupported, unhireable) or the data model is wrong at its core. Even then, replace it slice by slice. Step 1 will show you which case you are in.
