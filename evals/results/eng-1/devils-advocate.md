**Plan (restated):** Replace the five-year-old web app with a ground-up rewrite, because changes keep causing unrelated breakage.

**Load-bearing beliefs:**
1. The breakage comes from the code itself, not from missing tests, unclear boundaries or process.
2. A new codebase will stay clean, and the team can build it without repeating the same habits.
3. The business can wait for feature parity, and the team can learn what the old system actually does.

**Ranked objections (damage × likelihood):**

1. **Fatal if true: the old app encodes five years of unwritten behaviour.** Edge cases, bug-workarounds and customer-specific quirks live only in the code. A rewrite loses them silently, and users find out first. *Repair:* write characterization tests against the old app first. If you can't, you don't understand it well enough to replace it.
2. **Second system: the rewrite takes 2–3× the estimate.** Meanwhile the old app still needs fixes, so you maintain two systems with one team. Feature work stalls, and trust in the project erodes. *Repair:* never freeze the old app. Migrate piece by piece (strangler pattern), shipping each slice to production.
3. **Same team, same causes.** If coupling comes from missing tests, shared global state or no ownership of modules, the new code drifts the same way within about 18 months. *Repair:* diagnose the cause of "unrelated breakage" before choosing a cure. Usually it is missing seams and tests, which you can add to the old code.
4. **Calendar and budget: there is no visible value until the end.** Stakeholders lose patience at month 8 and cancel it half-done. *Repair:* demand a deliverable every 4–6 weeks.
5. **Competitors and critics: they ship while you rebuild.** *Repair:* same as #2, with incremental migration.
6. **Noise:** "the old stack is unfashionable." That is rarely a reason by itself.

**Pre-mortem:** A year later, the rewrite is 70% done and 9 months late. The old app is still in production and still breaking, and now it gets less attention. The new app lacks the quirks users depend on, leadership cancels it, and the team has two half-maintained systems.

**Verify first:** Take your last 10 "unrelated breakages" and trace the cause of each. If most trace to missing tests or tangled modules, a rewrite won't fix them. If they trace to an unsupportable platform or a framework that is genuinely end-of-life, the case for replacing it gets much stronger.

**Verdict:** As a big-bang rewrite, the plan does not survive. An incremental replacement, preceded by adding tests and boundaries, does survive. This case is deliberately one-sided, not a balanced verdict. A rewrite is sometimes right, for example when the platform is dead or the data model is fundamentally wrong. Nothing here shows yours is one of those cases.
