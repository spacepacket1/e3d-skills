# Stoic view: rewrite or not?

## Two columns

**Up to you**
- How you scope and sequence the work
- Whether you add tests and boundaries before changing anything
- How honestly you measure where the breakage comes from
- What you say to stakeholders about cost and timeline
- Your choice of approach: rewrite, incremental, or a mix

**Not up to you**
- The five years of decisions already made
- Whether the business will wait through a long rewrite
- Whether a rewrite will actually go better (the new system will also grow)
- Team turnover, market changes, deadlines

## Question the impression

**Fact:** changes in one area break unrelated areas.
**Story:** "The code is rotten, only a clean slate can fix it."

The fact points to a specific problem: hidden coupling and missing tests. A rewrite does not remove that cause. It only resets the clock until the same coupling grows back. The wish to start over is often a wish to escape the discomfort of the present, not a verdict from evidence.

## Worst case, concretely

You rewrite. It takes twice as long as planned. For a year the old system still needs fixes, so you maintain two. Features stall, the new one launches missing quiet behaviours the old one had, and morale drops.

Survivable? Yes, but it is costly, and it is the most common outcome of full rewrites. Plan: don't bet everything on one cut-over.

The opposite worst case is that you do nothing and keep paying the breakage tax. That is also survivable, but it is slow decay.

## Duty

To your users and teammates: deliver working software, and be honest about the real state of the system. That means choosing the path with the most reversible steps.

## Next action

Don't decide "rewrite or not" today. This week:
1. Pull the last 20 breakages and trace each to its cause. Name the three modules involved most often.
2. Add characterization tests around those modules.
3. Pick one painful module and rebuild it behind a clear interface (strangler pattern), then judge by results.

If after that the evidence says the foundation itself, such as the framework or data model, is unfixable, rewrite in pieces, not all at once.

Then release the rest: what the market and other people do is not yours to carry.

**Short answer:** probably not a full rewrite. Contain the damage, then replace parts you have evidence against.
