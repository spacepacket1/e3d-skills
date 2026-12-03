**Horizon:** 3 years. A rewrite takes 1–2 years to ship, and you'd live with the result for at least another year. Shorter hides the cost; longer is guesswork.

**Drivers**
- *Fairly certain:* Coupling keeps growing if untouched. AI-assisted coding makes writing code cheaper but doesn't remove the cost of understanding old behavior. Staff turn over. The old system holds undocumented business rules.
- *Uncertain:* How much of the breakage comes from a few hot spots versus the whole architecture. Whether the product's direction stays stable.

**Axes**
1. **Where the coupling lives:** concentrated in a few modules ↔ spread everywhere.
2. **Product stability:** requirements settle ↔ requirements keep shifting.

**Scenarios**
- **Surgical Wins** (concentrated, stable): Most pain traces to a few tangled modules. Fixing them gives you a calm system. *Gain:* the team, which ships steadily. *Lose:* anyone who wanted a fresh start.
- **Moving Target** (concentrated, shifting): The mess is local, but the product keeps pivoting. You need cheap seams, not perfection. *Gain:* teams that isolate the volatile parts. *Lose:* teams that polish stable parts.
- **Clean Slate Pays** (spread, stable): The whole design is the problem and the requirements are known. A rewrite is justified, ideally piece by piece. *Gain:* the team, after the pain of migrating. *Lose:* those who delay.
- **Rewrite Trap** (spread, shifting): You rebuild while the target moves, keep two systems alive, and the new one starts accreting the same problems. *Gain:* competitors. *Lose:* you.

**Signposts**
- Surgical Wins: most bugs trace to 3–5 files in your commit and incident history.
- Moving Target: roadmap items are reversed within a quarter.
- Clean Slate Pays: bugs spread across many modules with no shared cause.
- Rewrite Trap: a spec for the new system can't be agreed in a month.

**Robust moves**
- Add characterization tests around current behavior; every scenario needs them.
- Map where breakage actually occurs, using a month of bug and commit data.
- Carve out seams and replace one module at a time (strangler pattern).
- Document the business rules hidden in the code.

**Bets**
- A full big-bang rewrite pays off only in Clean Slate Pays and fails badly in Rewrite Trap.

**Answer:** Don't rewrite from scratch yet. Do the robust moves for 4–6 weeks, then let the signposts decide.
