# Rewrite or not: a systems view

**Boundary.** The system is code, team, release process, and customer pressure. Business priorities are outside it, but they feed in.

**Stocks**
- Hidden coupling and technical debt
- Untested code paths
- Team knowledge, which is eroding as people leave
- Trust: users' trust in releases, and the team's trust in the code
- The backlog of work waiting on "safe" changes

**Flows**
- In: every rushed change adds coupling, and every departure drains knowledge.
- Out: refactoring, tests, and deleting dead code. Under pressure these flows are close to zero.

**Reinforcing loop.** Breakage makes changes scary. Fear leads to workarounds and patches layered on top. That adds more coupling, so there is more breakage.

**Balancing loop.** Breakage leads to a rewrite proposal, then to a rewrite, then to a feature freeze. The freeze builds pressure to ship, and shipping cuts corners, which brings the debt back. A rewrite resets the stock but leaves the loop in place.

**Delays**
- A rewrite pays back in 12–24 months, while the pain is felt now. That mismatch is what makes rewrites tempting, and it is why they overshoot their schedules.
- The old system keeps changing during the rewrite, so the target moves.
- Test coverage takes months to change how breakage feels.

**Leverage.** From weakest to strongest:
1. Change a number: "fix more bugs." Weak.
2. Shorten the delay: add fast, automated checks so you learn about breakage in minutes rather than from users.
3. Weaken the reinforcing loop: put characterization tests around the most-changed modules, then carve out one seam at a time (the strangler pattern).
4. Change the rule: reserve a fixed share of capacity for debt repayment so it cannot be squeezed out.

Rules 3 and 4 change the structure. A full rewrite changes only the stock, not the rules that built it.

**First small intervention.** Find the 3–5 files that appear most often in your breakage history. Write tests that pin down their current behavior, and route all changes to them through those tests. Then extract one module behind a clear interface. Within a month you will have measured data, so you can see whether incremental repair works or whether the architecture truly can't be salvaged.

**Likely side effect.** Tests on tangled code can freeze its bugs in place, and the team may treat this as "too slow" and drift back to patching. Protect the capacity rule from deadline pressure.

**What this model leaves out.** I have no numbers on your codebase size, team turnover, or deadlines. A rewrite can be right when the platform or language is dead, the domain is small, or the data model is fundamentally wrong. Test that against evidence, not frustration.

**Default answer:** no full rewrite. Rebuild incrementally, with the rules changed first.
