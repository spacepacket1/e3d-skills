**Position:** Material is large (five years of working, revenue-bearing code), but activity is poor: change is slow and risky, so tempo belongs to the codebase, not the team. Your king is the live product, which a full rewrite exposes.

**Plan:** Restore safe, fast change without ever turning off the working product.

**Forcing moves first:**
- Any customer deadlines, security holes or outages? Those override everything.
- Is the team currently unable to ship at all? If yes, urgency rises, but the answer is still not a big-bang rewrite.

**Candidates and the opponent's best reply:**

1. **Full rewrite from scratch.** Best reply from the opponent (reality): the old system keeps needing fixes while you build the new one, so you maintain two products. The rewrite re-learns five years of edge cases, hits a long feature freeze, and the "new" code starts accruing the same coupling. Two moves later you're 12–18 months in, behind on parity, and under pressure to ship an unfinished replacement. This sacrifices your queen for tempo you don't gain.

2. **Incremental strangler migration.** Put tests around the most-broken seams, carve out modules behind clear interfaces, and route traffic to replacements one slice at a time. Best reply: progress feels slow, and stakeholders lose patience. Counter: each slice ships value and can be reverted.

3. **Stabilize only (tests, CI, ownership of hot spots, no restructuring).** Best reply: it treats symptoms. Coupling remains and the debt compounds. Good as the opening, insufficient alone.

**Trade evaluation:** A rewrite gives up working material (proven behavior) for a speculative gain in space. Incremental refactoring gives up a little speed now for a lasting initiative.

**Chosen move:** 2, preceded by 3. Measure first: which modules cause the unrelated breakage? Usually it's a few shared hubs (global state, a god-module, a shared database schema). Fix those and most of the pain goes.

**Endgame:** Every piece should end up independently testable and deployable, so the old core shrinks until it can be retired. Don't trade into a position where only a few people understand the new system either.

**If the worst reply comes** (the team stays blocked, or leadership demands a rewrite): rewrite only the one worst-bounded module as a pilot, with a fixed scope and a deadline. If it fails, you've lost one pawn, not the game.

**Where the analogy stops:** Real projects have hidden information (you don't know the true coupling until you try), people who leave, shifting business goals, and no clean win condition. A rewrite can be right when the stack is end-of-life, the domain has changed fundamentally, or the code is small. Judge by your actual data.
