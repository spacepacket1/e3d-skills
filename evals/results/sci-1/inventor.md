**Contradiction:** I want a species to be specialized enough to thrive in its niche (A), but specialization makes it fragile when the niche changes (B). Cockroaches resolve this by giving up optimality for tolerance.

**Workarounds (what species do today):**
- *Specialize hard* (pandas, island birds): high efficiency, but they die when one food source, habitat or predator-free refuge disappears.
- *Be big and slow-breeding*: low per-individual mortality, but recovery from a population crash takes decades.
- *Cockroach strategy*: generalist diet, flat body that fits cracks, fast generations, and wide geographic spread. The cost is that they are rarely the best at anything.

**Free resource:** Spread and variation already exist for free in any large, widely distributed population. Extinction mostly happens when a species has few places and few individuals, so the same shock hits all of them at once.

**Invert or split:**
- *Invert:* survival depends less on being strong and more on not being correlated. Cockroaches don't resist everything; their many scattered populations rarely all fail together.
- *Split:* separate efficiency from resilience by scale. Individuals can specialize while the species stays spread across many habitats, diets and sites.

**Candidate mechanisms:**
1. Geographic range size and number of populations predict survival.
2. Dietary and habitat breadth predict survival.
3. Generation time and fecundity predict recovery speed.

**Chosen: range and breadth (1 + 2).** *Prototype (about one day, using public data):* take an existing extinction-risk dataset (e.g. IUCN categories) for one group such as birds. Fit a simple model of extinction risk against range size, habitat count and generation time. *Test:* does range size alone predict risk better than the other two (e.g. by AUC)? I'd guess it will, but I'm unsure by how much.

**Abandon if:** range size adds little once body size and threat type are controlled for, or if the correlation vanishes within a clade. Also note that "survive almost anything" is overstated: cockroaches die from many things, and most of the roughly 4,500 species (number uncertain) are not pests.

**Limits:** none of this is novel. Prior art on extinction-risk correlates is large, so search the literature before building or claiming anything.
