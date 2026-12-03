**Variants:** Your codebase is one lineage that has accumulated five years of mutations. A rewrite is a second, competing variant. The real population is also smaller parts: modules, patterns, and ways of coupling things.

**Pressure:** Both variants face selection by what actually ships, not by elegance. Your old app survived because it works for users and carries years of embedded fixes (edge cases, billing quirks, browser hacks). A rewrite starts with none of that and must prove itself against live users while the old one keeps earning. Ask who pays, who survives. Usually the old app pays, and a long rewrite starves it of changes.

**Inheritance:** This is the crux. A rewrite copies the *design* but loses the *accumulated adaptations* hidden in code and tests. The knowledge is in the behaviour, not the docs. Without tests that capture current behaviour, you can't tell what to inherit. Selective inheritance, such as extracting modules while keeping behaviour pinned by tests, preserves fitness.

**Trap suspected:** Two at once.
1. *Vestigial coupling.* Your "everything breaks everything" problem is likely a leftover from early conditions when speed beat boundaries. It is a side effect of growth, not proof the whole genome is bad.
2. *Local peak.* The current architecture is stuck at a peak where each tweak lowers fitness. Escaping it doesn't require burning the whole landscape. The big-bang rewrite is the classic overconfident leap: it assumes the new design will be fitter without testing it against real selection. Expect the new system to grow its own coupling in about five years, because the pressure (ship fast) stays the same.

**Verdict:** Probably not a full rewrite. Evolution favours gradual replacement under live selection, as in the strangler pattern.

**Cheap variation to try:** Pick the one area that breaks most often. Write characterization tests around its current behaviour, then rebuild just that part behind a seam (an interface or route) and ship it to a slice of traffic. Compare defect rate and change speed against the old version. If the new variant wins, repeat. If it doesn't, you've learned cheaply, without betting the company.

**Limit:** This lens says what tends to survive, not what's right. If the platform itself is dead (unsupported runtime, no hiring pool), the environment has changed and replacement may be the adaptive move.
