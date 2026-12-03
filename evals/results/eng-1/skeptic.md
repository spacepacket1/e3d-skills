**Sharpened claim:** "A full rewrite will fix our change-breaks-unrelated-things problem at acceptable cost." Right now "grown messy" is a feeling, not a measurement, so it can't yet be wrong.

**Source and incentives:** The claim comes from people living with the pain, which is real information. Two biases apply. Engineers tend to favor rewrites because new code is more fun than old code, and because we remember the old system's flaws vividly while its hidden fixes are invisible. Anyone proposing the rewrite also benefits from it being believed.

**Evidence grade:** Weak to moderate. Experience reports, from Spolsky's "never rewrite" essay to the failed Netscape rewrite, favor incremental approaches. But they are case studies with survivorship bias: successful rewrites rarely get written up either. No controlled evidence exists. Your own team's pain is anecdote until you measure it.

**Live alternatives to "the code is irreversibly bad":**
- **Missing tests.** Unrelated breakage is the classic symptom of no safety net, which a rewrite doesn't supply unless you build one.
- **Hidden coupling** (shared global state, a shared database schema, a god module). It could be fixed locally.
- **Process causes:** big releases, no review, turnover that lost knowledge. A rewrite by the same team and process will reproduce these.
- **Selection bias:** recent painful changes feel like proof of the whole system.
- **Real causes of a rewrite:** a dead framework, an unsupported runtime, or an architecture that can't meet a hard requirement. Those do justify replacement.

**What would change my mind:**
- *For a rewrite:* the platform is end-of-life, or a requirement is structurally impossible. Also, the breakage clusters everywhere rather than in a few modules.
- *Against:* breakage concentrates in a handful of modules, or characterization tests plus strangler-style replacement of those modules cuts regressions.

**Cheap test:** Pull the last 20–30 regressions. Tag each with the module that caused it and the cause (missing test, shared state, unclear ownership).

**Confidence:** I'm at medium confidence that a *full* rewrite is the wrong default, and low confidence about your particular case, since I know nothing about your code. Incremental replacement (add tests, then strangle the worst modules) is the better first bet. The one check that would move me most is the regression tagging above.
