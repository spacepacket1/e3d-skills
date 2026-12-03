# Multi-model review of v0.1.0

**Method.** The 30 names and descriptions plus the design rules were sent to E3D Pilot (hosted, quick mode, 1 round, web search off). Panel: an Anthropic model, DeepSeek and GLM answered; MiniMax timed out. Debate `dbt_441b239aa6e16f91291f13b3`, consensus **majority**, 460 credits charged. The review saw descriptions only, not full skill bodies, and the models are not a measurement of quality: treat it as a second opinion.

**Consensus ask.** Sharpen the attack skills by object; add "thinking aid, not science" lines to the science-flavoured skills; add a statistician / decision-under-uncertainty lens; tighten hacker and reverse-engineer authorization; add a note against stacking only critics.

## What we changed

| Finding | Action |
|---|---|
| contrarian, devils-advocate, skeptic, detective overlap | Descriptions now name their object: contrarian = consensus beliefs, devils-advocate = the user's own plan, skeptic = a specific factual claim, detective = events and clues |
| detective / reverse-engineer / hacker overlap | reverse-engineer now says "built thing"; detective points to it |
| Science lenses could launder metaphor as fact | entropy and evolutionary-biologist now say "thinking aid, not a claim about" the science; evolutionary-biologist also warns against just-so stories. quantum-physicist already had this |
| reverse-engineer authorization | Added: do not circumvent protections, break licences or copy protected work |
| Stacking critics gives pure negation | Added a "Combining lenses" note to the README |
| Invented figures (found in our own eval, not the review) | entropy step 4 asked for a share estimate and the model invented "80-90%"; it now says to give a number only when the user supplies data |

## Not changed, and why

- **artist, astronaut, riemann.** Reviewers called artist and astronaut vague and riemann numerology-adjacent. These are the owner's originals and are kept byte-for-byte. riemann already states it is a lens and not a proof. **Owner decision:** keep as is, or rewrite in a later version.
- **Missing statistician / decision-under-uncertainty lens** (raised by all three reviewers, the highest-value gap). Adding one makes 31 skills; the brief fixes the library at exactly 30. Candidate for v0.2, possibly replacing a weaker skill. **Owner decision.**
- **Merge detective and skeptic.** Unresolved among reviewers. We sharpened rather than merged; the eval's lexical overlap for the pair is low (below 0.25).
- **Add 4-7 steps to child.** child already has six steps; the reviewer appears to have judged from the description alone.

## Limits of this review

Descriptions only; one round; one model timed out; no human reviewer yet. The PR review is the human check.
