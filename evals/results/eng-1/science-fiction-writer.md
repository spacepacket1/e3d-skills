**Speculation throughout. This is a thought experiment, not a forecast.**

## The novum
You rewrite from scratch. A new codebase, built clean, replaces the old one in a single cutover.

## First-order effects
The team gets a clean slate and modern tools. Morale jumps for a few months.

## Second and third-order effects
- **Step 2:** The old app keeps running and keeps getting bug reports. Half the team is pinned to it while the other half rebuilds. Features freeze, so customers wait.
- **Step 3:** The old code was ugly because it held five years of quiet knowledge: odd edge cases, a billing rule from one angry customer, a timezone fix. The rewrite loses these. They come back as new bugs, found by users, one at a time.
- **Surprise:** The rewrite is "almost done" for a long time, because the last 20% is those forgotten rules. Meanwhile a competitor ships what you froze.
- **Likely end state:** By year two the new system has its own tangle, because the habits that tangled the old one (no tests, no boundaries, deadline pressure) came along with the team.

## The cost
Time, plus a lost record of why things work as they do. The cause may not have been the code. It may have been the lack of tests and clear module boundaries, which a rewrite doesn't fix by itself.

## The morning scene
Dana opens her laptop in month fourteen. A customer reports that invoices for one region are off by a day. Nobody on the new team knew the old system handled this, so she searches the old repo, finds a six-line hack from 2022, and says quietly, "Oh. That's why."

## Back in this world
The story suggests the problem is "changes break unrelated things", and you can attack that without a rewrite:

1. **Find the coupling.** Look at which changes break which areas. That points to the real seams.
2. **Add characterization tests** around the most fragile paths. They record what the code does today, quirks included.
3. **Strangle, don't replace.** Pull one module at a time behind a clear interface and rebuild only the worst. The app ships throughout.
4. **Watch for the real rewrite signals:** an unsupported platform or framework, or a data model that can't support the product at all. If those are true, rewrite incrementally.

Start with the tests. They make any later choice safer.
