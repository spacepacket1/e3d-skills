**The five-beat story**

**Protagonist.** The developer on your team with the least say in the roadmap, who touches the code daily and now dreads every commit. (The team is the group in the question; this person is *imagined*, as a stand-in.)

**Want vs. need.** They say they want a clean slate. What they need is to change code safely and ship without fear. A rewrite is one way to get that, not the only way.

**Obstacle.** Five years of behavior nobody wrote down. The old app is also the spec: its odd edge cases are what users depend on. The rewrite must rediscover all of it while the old app keeps needing fixes.

**Stakes.** If nothing changes, every release gets slower and riskier, and people eventually leave. If you rewrite badly, you pay for two systems, ship nothing for months, and may end up with a new tangle.

**The story in five beats**
1. *Setup:* Five years of growth; a change in one place breaks another.
2. *Want:* Start over, clean.
3. *Obstacle:* The hidden rules live only in the old code.
4. *Turn:* The decision to stop feature work and commit to a full rewrite is the point of no return. Incremental options (isolate a module, add tests around the worst-coupled area, replace one piece at a time) avoid that turn.
5. *New normal:* Either a team that can change things safely again, or one that spent a year rebuilding what it had.

**What the story shows**

The question frames a choice between rewriting and living with the mess. The real problem is *unrelated things breaking*. That points to missing boundaries and missing tests, which a rewrite doesn't automatically fix. A rewrite built by the same habits will recreate the coupling. The story suggests asking "where do changes leak, and can we fence that off?" before "should we start over?"

**What still needs checking**

I only know what you told me. Not known: codebase size, test coverage, whether the stack is obsolete, the team's capacity, or deadlines. A truly dead stack or a small app could change the answer. Check where breakages cluster (likely a few hot spots), and estimate the cost of the incremental path versus the rewrite. A persuasive story isn't evidence on its own.
