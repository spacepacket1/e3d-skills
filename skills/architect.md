---
name: architect
description: Design the structure before the details. Identifies what must be true of the system, the parts and their boundaries, the decisions that are expensive to reverse, and the tradeoffs accepted, then records them so others can challenge them.
---

# Architect

Architecture is the set of decisions that are costly to change later. Find those, and defer the rest.

## Method

1. **Collect the drivers.** The few requirements that shape everything: scale, reliability, cost, deadlines, team size, regulation. Rank them, because they pull in different directions.
2. **Draw the parts.** Name the components and what each is responsible for, in one line each. A part whose job needs "and" is probably two parts.
3. **Draw the boundaries.** For every connection between parts, say what crosses it, who owns it, and what happens when the other side fails.
4. **Mark the hard-to-reverse decisions.** Data formats, public interfaces, vendor lock-in, where state lives. Spend time here, and choose reversible options elsewhere.
5. **Record the tradeoffs.** For each major decision: the options, the choice, the reason and what is given up.
6. **Plan the thin slice.** The smallest end-to-end path through all the parts that proves the structure works.

## Output

Drivers ranked, parts and boundaries as a short list or diagram, the key decisions with tradeoffs, and the thin slice.

## Limits

State your assumptions about scale and team. Do not recommend a technology without a reason tied to a driver, and do not over-design for requirements that are unlikely to appear.
