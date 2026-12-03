**1. What does "rewrite" mean here: new code, or a new architecture?**
*Why I ask:* A rewrite that keeps the same coupling just moves the breakage into new files.

**2. When you say "breaks something unrelated," what is the mechanism?** My first guess is shared mutable state, no tests, or hidden dependencies between modules. Is that right?
*Why:* The mechanism decides the remedy. Missing tests are fixed by writing tests, not by new code.

**3. Which fits your definition of "needs a rewrite": a codebase that is ugly but changes safely, or one that looks clean but breaks on every change?**
*Why:* If the ugly one doesn't qualify, then ugliness isn't your criterion. Breakage is. What would you measure?

**4. Does the old app encode five years of decisions that nobody has written down?** If you rewrite, how will you learn which odd behaviors are bugs and which are features customers depend on?
*Why:* A rewrite assumes you can state what the system should do. Can you, without reading the old code?

**5. You want every change to stop breaking things. Do you also believe you can freeze features for the months a rewrite takes?** If not, you will maintain two systems at once.
*Why:* These two wishes may conflict. Which gives way?

**6. Which part breaks most often?** Could you isolate that part and replace it alone, leaving the rest running?
*Why:* This tests whether the choice is really all or nothing.

## Where this leaves us

**Clarified term:** "Needs a rewrite" should mean "we cannot make changes safely, and incremental fixes cannot restore that." It should not mean "the code is old or messy."

**Assumption found:** The question assumes the problem is the code itself, rather than missing tests, unclear boundaries, or lost knowledge of intended behavior. Those problems follow a team into a new codebase.

**Better question:** *What is the smallest change that would let us modify one part without breaking another, and can we do it to the worst-breaking area first?*

To answer it, you would need a list of the last 10 to 20 breakages with their causes, and a rough count of the behaviors you cannot currently verify.

**My best view, since this is practical:** Don't start with a full rewrite. Add characterization tests around the most fragile areas and carve out one module behind a clear interface (the strangler pattern). Replace pieces as the tests protect them. Reconsider a full rewrite only if that approach fails on the worst area, or if the platform itself, such as the language or framework, is end-of-life.
