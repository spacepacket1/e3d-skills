# Detective: should we rewrite?

**Facts (as stated by you)**
- The app is five years old and has grown continuously.
- Changes break things that look unrelated.
- Nothing else was given: no stack, test coverage, team turnover, or data on how often breakage happens.

**The oddity**
You said "unrelated," but the breakage is almost certainly related through something invisible: shared state, global styles, a god module, a shared database table, or implicit contracts. The dog that didn't bark is the safety net. If tests or monitoring caught these breaks, you'd see them before users did. Your wording suggests they aren't being caught early.

**Suspects**
1. **Hidden coupling** (dull): modules share state or schema without declared boundaries.
2. **No regression net** (dull): coupling exists in any app, but nothing flags it when it bites.
3. **Knowledge loss** (uncomfortable): the original authors left, and nobody knows the implicit rules.
4. **Obsolete foundation** (uncomfortable): the framework or architecture truly can't support the product anymore.
5. **Rewrite as escape fantasy**: the pain is real, but the new codebase would inherit the same habits.

| Suspect | Breaks "unrelated" areas | Five years of growth | Fixed by rewrite? |
|---|---|---|---|
| Coupling | Fits | Fits | Only if the habits change |
| No test net | Fits | Fits | No, the new code would have no net either |
| Knowledge loss | Fits | Fits | No, and you'd lose the remaining knowledge |
| Obsolete stack | Weak: it would show as blocked features, not surprise breaks | Fits | Yes |
| Escape fantasy | Fits | Fits | No |

Four of the five fit every fact, and only one is cured by a rewrite. That one fits your evidence worst.

**Leading explanation (about 70% confidence, a guess)**
Hidden coupling plus a missing safety net. A full rewrite would likely recreate both, and it would cost a year or more of feature freeze while the old system still needs maintenance. The incremental route is usually better: add characterization tests around the most painful areas, then carve out seams and replace one module at a time.

A rewrite becomes more plausible only if suspect 4 is confirmed.

**Next clue (cheapest)**
Take the last 10 to 20 breakages and tag each with its root cause: shared state, schema, a missing test, an unknown rule, or a framework limit. Also check what share of them tests could have caught. If the causes cluster in a few modules, refactor those. If most trace to the framework itself, reopen the rewrite question.
