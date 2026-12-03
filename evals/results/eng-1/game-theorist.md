**The game:** Your team (devs), management/customers, and your future selves. Rewrite vs. incremental refactor is a sequential, repeated game with hidden information.

**Players and moves**
- Dev team: rewrite, or refactor incrementally.
- Management/customers: fund and wait, or demand features throughout.
- Future you: inherits whichever mess is chosen.

**Payoffs (rough guesses)**

| | Management keeps demanding features | Management protects the team's time |
|---|---|---|
| **Full rewrite** | Two codebases to maintain, the rewrite stalls, morale drops (worst) | Works, but slow and risky (1–3 yrs of no new value) |
| **Incremental (strangler)** | Slow but steady, still shipping | Best: steady risk reduction |

**Dominant move:** Incremental refactoring does at least as well as a rewrite in both columns. A rewrite only wins in the one cell where management gives you years of cover. Rewrites usually fail in the other cell. The old system is a moving target, hidden behaviours (the "bugs" users rely on) get lost, and the rewrite team re-learns five years of lessons.

**Equilibrium:** Everyone's short-term incentive is to ship features and skip cleanup. That is a prisoner's dilemma against your future selves, and it is how you got here. A rewrite is a tempting defection from that trap. It pays off the debt on paper but repeats the same incentives, so in two years you are back at the same place.

**Change the game**
1. **Make the cost visible.** Track the share of changes that cause unrelated breakage and the lead time per change. This gives management a payoff to respond to.
2. **Commit in advance.** Reserve a fixed share of capacity (say 20%) for the work below, agreed with management, so it isn't renegotiated every sprint.
3. **Build characterization tests first** around the fragile areas. Unrelated breakage means missing tests and tight coupling. A rewrite doesn't fix that, but tests do.
4. **Strangle, don't replace.** Carve out one module at a time behind a clear interface. Each piece is a small, reversible bet, and you can stop if it isn't working.

**Exception:** A rewrite is rational if the stack is truly dead (unsupported, unhireable), the app is small enough to rebuild in a few months, or you have explicit, funded cover for a parallel build.

**What would change my answer:** the app's size, whether the stack is obsolete, whether tests exist, and how management would react to a feature freeze.
