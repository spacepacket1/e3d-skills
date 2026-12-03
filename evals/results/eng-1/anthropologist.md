# Anthropologist reading: the five-year-old web app

**Field site:** Your team, in the daily practice of changing this codebase. I only have your one-paragraph description, so everything below is a hypothesis.

## Observations
- Every change breaks something unrelated. In practice, the people in the codebase act as the missing test suite and the missing map.
- Five years of growth means several generations of developers. Each left conventions the next one half-understood.

## Gap between saying and doing
- Said: "we ship small, safe changes."
- Likely done: changes are made cautiously, with manual checking, tribal warnings ("don't touch the billing module"), and quiet workarounds.
- Said: "a rewrite will fix it." Done elsewhere in similar cultures: a rewrite is often proposed after a bad week, not after a diagnosis.

## Unwritten rules (guesses to check)
- Only two or three people know which modules are coupled. Newcomers find out by breaking things.
- Fixes get layered on rather than cleaned up, because cleanup has no visible reward and real risk.
- Nobody owns the seams between features.

## Insider logic
The behaviour is rational. If breakage is punished and cleanup is not rewarded, people add code beside the old code. Coupling is the visible product of that incentive. The rewrite proposal has its own logic: it promises a clean slate and relief from blame. It is also a ritual of hope, and new codebases start clean in every culture.

## My lens
I'm assuming the problem is the code. It may be the habits, missing tests or unclear ownership. A rewrite by the same people under the same incentives tends to rebuild the same culture in new files. That is a hypothesis, not a finding.

## Questions to ask next
1. What does the team do when a change breaks something? Who gets pulled in, and who gets blamed?
2. Which parts are untouchable, and why? Who knows them?
3. Is there any automated test coverage on the parts that break most?
4. During a rewrite, who would keep the old app alive, and what would be frozen?

## Provisional answer
Don't decide yet. Run the questions above first. The usual alternative is to add tests around the most fragile areas, then replace one piece at a time. If the answers show the old system holds knowledge nobody has written down, a rewrite will lose it.
