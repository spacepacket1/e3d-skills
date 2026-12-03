# Why do some species vanish while cockroaches shrug off everything?

**Loose goal:** Predict which lineages survive a shock, without relying on the "fittest" story.

**Assumptions the official story makes**
- Survival means being strong or well adapted. In practice it mostly means being adapted to the *next* disturbance, not the last one.
- Cockroaches are "indestructible." They aren't. Most of the ~4,500 species are fragile tropical forest dwellers. The famous ones (German, American) are a handful of human-commensal generalists.
- Extinction is a single cause. It is usually a squeeze on several fronts at once.

**The seams (where the explanation really lives)**
Range size, population size, generation time, diet breadth, habitat specificity, and how fast the environment changes compared with how fast the species can respond.

**Three shortcuts**
1. **Automate the prediction.** Skip the narrative and score species on a few traits: range, body size, diet breadth, reproductive rate. Those traits predict extinction risk surprisingly well. IUCN-style risk models work this way.
2. **Reuse the cockroach as a model of a strategy.** The question isn't "why cockroaches?" It's "what does a generalist, fast-breeding, small, scavenging animal get for free?" That strategy shows up in rats, weeds and crows, so it is a reusable pattern.
3. **Skip the species and look at the shock.** Ask which kind of disturbance it is. Slow climate drift favors tracking. Sudden collapse favors small, burrowing, dormant or low-energy-need organisms. Mass extinctions have been selective, not random. Big, specialized, tropical or reef-bound lineages were hit hardest.

**Safe first experiment**
Use public data with no risk to anyone. Pull the IUCN Red List and a trait database such as PanTHERIA or AnAge. Fit a simple model, such as logistic regression, of "threatened or not" on range size, body mass and diet breadth. Then hold out one taxonomic group and see whether the model still predicts it. Everything stays read-only on open data.

**What it would teach**
- Extinction risk is mostly **small range × specialization × slow reproduction**, and cockroach-like survival is the opposite combination.
- Resilience is a **portfolio property** (spread, flexibility, speed), not toughness. Even cockroaches fail against what they weren't built for, such as cold or the loss of a specific forest.
- That means "survives anything" is survivorship bias. We notice the few species that fit the current human-shaped world.
