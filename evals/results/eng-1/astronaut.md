**View from orbit:** Five years of growth is a small, dense system that has gathered mass and now bends everything near it. From up here a rewrite looks less like a fresh start and more like building a second planet while the first one keeps turning, with your users still living on it.

**Distance.** From the street, every change breaks something, and it feels like the code is rotten. From the planet, you can see that a working product has paying users and years of learned edge cases. From the solar system, the rewrite is a second orbit competing with the first, and the team has to feed both. At galactic distance the code is invisible. Only the customers' outcomes and the team's momentum show.

**Time.** Over a day, a rewrite feels like freedom. Over a year, it is a long stretch with no new features, and the old system keeps drifting. Over a century, nobody will remember which framework you used. The scale that matters most is 12 to 24 months. At that scale, rewrites often arrive late and then recreate the same tangles, because the cause was never the code alone.

**Forces.**
- *Orbit:* the daily rhythm of shipping. It is stable, and a rewrite would break it.
- *Collision:* a big-bang cutover. It is rare, large and hard to undo.
- *Black hole:* the legacy core that every feature falls into. Its logic is hidden, and it pulls in everything near it.

**Dark matter.** Most of what holds the system together is invisible. Look for undocumented behavior that customers depend on, missing tests, shared global state, unclear module ownership, and the incentive to ship fast without paying down coupling. If those survive, the new code will be pulled into the same shape. This is why rewrites tend to reproduce old problems.

**Life in the frame.** The people on your team are the rare and fragile part. Their morale and knowledge are what you are really spending. The code will be replaced eventually, as everything is, so care for the people who keep it alive.

**Back on the ground:** Don't rewrite from scratch. Pick the most painful seam and put tests around it. Then replace that piece behind a clear boundary, using a strangler pattern, and repeat. After one quarter, check whether changes break fewer unrelated things. If they do, you are on the right orbit. If you can't isolate even one seam, that tells you where the real problem lives, and it's worth knowing before you spend a year on a rewrite.

The orbit and ground views agree here: change gradually, and keep what works.
