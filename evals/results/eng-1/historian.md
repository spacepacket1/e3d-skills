**Short answer:** history says rewrites usually go worse than expected, and the pain you describe usually has a cheaper cause. Verify the specifics below before relying on them.

## Timeline in brief
Five years of accretion: features added under deadline pressure, original authors partly gone, tests thin, coupling grown. "Every change breaks something unrelated" means hidden dependencies, not necessarily bad code.

## Analogues
1. **Netscape, late 1990s.** The team chose to rewrite the browser from scratch, and Joel Spolsky later wrote the well-known essay "Things You Should Never Do." As I recall, the rewrite took years while Internet Explorer took the market. *Similar:* a working but messy codebase and an appealing clean slate. *Different:* Netscape was in a fast competitive race, and you may not be.
2. **Successful incremental replacement (the "strangler" pattern, named by Martin Fowler around 2004; many companies describe migrating monoliths piece by piece).** Check the specific cases yourself. *Similar:* a legacy system that has to keep running. *Different:* this works only if you can find seams to cut along, and tangled code may not have them.
3. **Second-system effect (Fred Brooks, *The Mythical Man-Month*, 1975).** Designers of a successor overload it with everything they were denied the first time. *Differs:* your team is smaller and more focused, but the temptation is the same.

## Layered causes
- **Long-term:** the code has no clear boundaries, so a change in one place affects others.
- **Medium-term:** weak tests, so nobody can tell what a change touches, and knowledge lost as people leave.
- **Trigger:** the latest breakage, which feels like proof that everything is rotten.

## What the actors saw
Rewrite advocates see the mess clearly but not the old code's undocumented bug fixes and edge cases, which are what the mess is made of. In the Netscape case, the team likely saw a code base they hated, not the years of market learning embedded in it. Don't judge them harshly; the pain was real.

## Lesson, as a question
**Can you name the specific boundaries where changes leak, and could you fix those, with tests around them, in a few months? If not, what exactly would a rewrite do differently that discipline wouldn't?**

A rewrite does not remove the cause (missing tests and boundaries), and it adds a long period with two systems. If you still go ahead, run the old app alongside the new one and migrate a slice at a time.

History informs the judgement but can't settle it for your team.
