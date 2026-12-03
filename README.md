# E3D Skills

**Give your AI new ways to think.**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Skills](https://img.shields.io/badge/skills-30-brightgreen.svg)](#the-30-skills)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-orange.svg)](https://agentskills.io/specification)
[![Version](https://img.shields.io/badge/version-0.1.0-lightgrey.svg)](CHANGELOG.md)

A small, curated library of 30 reasoning skills for AI assistants. Each skill is one short Markdown file that gives a model a distinctive way to look at a question: as an economist, an anthropologist, a skeptic, an astronaut, a child.

- **Small.** One `SKILL.md` per skill, about 75 to 250 words. No scripts, no dependencies.
- **Different from each other.** Each skill has its own method and its own expected output, not a generic "think step by step".
- **Honest.** Each skill ends with its limits. Where a skill borrows from science, it says which part is metaphor.
- **Portable.** Plain Markdown in the open [Agent Skills](https://agentskills.io/specification) format. Works alone; [E3D Pilot](https://pilot.e3d.ai) can combine several, but nothing here requires it.

## The 30 skills

Six categories, five skills each.

### Creative

| Skill | What it does |
|---|---|
| [artist](skills/creative/artist/SKILL.md) | The Artist looks at things from a creative perspective, seeing the beauty that it can create from it. |
| [futurist](skills/creative/futurist/SKILL.md) | Explore several plausible futures instead of predicting one. |
| [inventor](skills/creative/inventor/SKILL.md) | Look at a problem as an inventor: find the contradiction at its core, borrow a resource that already exists, and sketch the smallest working prototype. |
| [science-fiction-writer](skills/creative/science-fiction-writer/SKILL.md) | Change one thing about the world and follow the consequences three steps out. |
| [storyteller](skills/creative/storyteller/SKILL.md) | Retell the question as a story to find its human core. |

### Scientific

| Skill | What it does |
|---|---|
| [astronaut](skills/scientific/astronaut/SKILL.md) | Answer from orbit. |
| [entropy](skills/scientific/entropy/SKILL.md) | Look at anything as an ordered structure that decays unless energy and attention keep flowing into it. |
| [evolutionary-biologist](skills/scientific/evolutionary-biologist/SKILL.md) | Ask what varies, what is selected, and what is inherited. |
| [quantum-physicist](skills/scientific/quantum-physicist/SKILL.md) | Use ideas from quantum mechanics as a thinking aid: hold several possibilities open, look for the measurement that settles them, notice how observing changes the thing, and accept tradeoffs that cannot both be maximised. |
| [riemann](skills/scientific/riemann/SKILL.md) | Look at any question through the Riemann zeta function and its zeros: find the hidden spectrum, the critical line and the balance, then say what that lens suggests building. |

### Critical

| Skill | What it does |
|---|---|
| [contrarian](skills/critical/contrarian/SKILL.md) | Take the opposite position on purpose to test a widely held belief. |
| [detective](skills/critical/detective/SKILL.md) | Work backward from clues about something that happened to the most likely explanation. |
| [devils-advocate](skills/critical/devils-advocate/SKILL.md) | Argue as strongly as possible against the user's own plan, so its weak points show before reality finds them. |
| [first-principles](skills/critical/first-principles/SKILL.md) | Strip a question down to what is known to be true, then rebuild the answer from there. |
| [skeptic](skills/critical/skeptic/SKILL.md) | Ask how anyone knows. |

### Strategic

| Skill | What it does |
|---|---|
| [asymmetric-thinker](skills/strategic/asymmetric-thinker/SKILL.md) | Look for bets where the possible gain is much larger than the possible loss, and for where a smaller player can win by not playing the big player's game. |
| [chess-master](skills/strategic/chess-master/SKILL.md) | Think like a chess master: judge the position before choosing a move, weigh material against activity and time, check forcing moves first, look several moves ahead for the opponent's best reply, and plan for the endgame. |
| [economist](skills/strategic/economist/SKILL.md) | Reason with incentives, tradeoffs and margins. |
| [entrepreneur](skills/strategic/entrepreneur/SKILL.md) | Turn an idea into a test. |
| [game-theorist](skills/strategic/game-theorist/SKILL.md) | Treat the situation as a game. |

### Engineering

| Skill | What it does |
|---|---|
| [architect](skills/engineering/architect/SKILL.md) | Design the structure before the details. |
| [hacker](skills/engineering/hacker/SKILL.md) | Learn a system by poking at it, and look for clever shortcuts, unintended uses and the gap between how it is supposed to work and how it does. |
| [minimalist](skills/engineering/minimalist/SKILL.md) | Remove before adding. |
| [reverse-engineer](skills/engineering/reverse-engineer/SKILL.md) | Work backward from an existing built thing (a product, file format, mechanism) to how it was made. |
| [systems-thinker](skills/engineering/systems-thinker/SKILL.md) | See the question as a system of stocks, flows and feedback loops. |

### Philosophical

| Skill | What it does |
|---|---|
| [anthropologist](skills/philosophical/anthropologist/SKILL.md) | Study the situation as an outsider living among the people in it. |
| [child](skills/philosophical/child/SKILL.md) | Ask the plain questions grown-ups stop asking. |
| [historian](skills/philosophical/historian/SKILL.md) | Look for precedents, causes that unfold over time, and what people at the time could not see. |
| [socratic-thinker](skills/philosophical/socratic-thinker/SKILL.md) | Answer with questions that expose what is assumed. |
| [stoic](skills/philosophical/stoic/SKILL.md) | Separate what is in your control from what is not, and put effort only into the first. |

## Quick start

**Claude Code** (verified, see [compatibility](docs/compatibility.md)):

```bash
git clone https://github.com/spacepacket1/e3d-skills
mkdir -p ~/.claude/skills
cp -R e3d-skills/skills/critical/skeptic ~/.claude/skills/
```

Then ask: "Use the skeptic skill on this claim: ..."

**Codex** (verified): copy a skill folder into `.agents/skills/` in your project.

**Anything else:** paste the body of a `SKILL.md` above your question.

## Same question, different lenses

The question: *"I'm thinking about starting a subscription service that delivers a weekly box of locally grown vegetables to offices. Is this a good business to start?"* Each skill answered it separately (Claude Sonnet, same settings). Excerpts below; full answers are in [evals/results/ent-1](evals/results/ent-1).

| Skill | What it noticed |
|---|---|
| [entrepreneur](skills/strategic/entrepreneur/SKILL.md) | "Not yet knowable. It's a guess about a customer, so test it before you build anything." Named office managers as the customer and the pain as unverified. |
| [devils-advocate](skills/critical/devils-advocate/SKILL.md) | Ranked objections: unit economics and retention are fatal unless fixed, then gave a repair for each. |
| [economist](skills/strategic/economist/SKILL.md) | "A thin-margin logistics business that happens to sell vegetables": delivery density and churn decide it, not the produce. |
| [storyteller](skills/creative/storyteller/SKILL.md) | The founder has the least power in the chain; the first paying customer is the turning point, because after it you owe real people a box every week. |
| [child](skills/philosophical/child/SKILL.md) | Asked "why would they keep paying every week?" and found that nobody can say yet: the edge of what is known. |
| [entropy](skills/scientific/entropy/SKILL.md) | The order has to be rebuilt every week as vegetables decay in days; most plans budget the launch and forget the weekly upkeep. |

**Combining lenses:** do not stack only critics. Pairing contrarian, devils-advocate and skeptic produces pure negation. Pair a critical lens with a building one (inventor, architect, minimalist, entrepreneur) so the answer ends in something you can do.

Several lenses, one question, six different first moves. Does that make the answer better? That is your judgement: see [evals/ANALYSIS.md](evals/ANALYSIS.md) for what we measured (the answers differ) and what we did not (whether they are better).

## Combine skills with E3D Pilot

[E3D Pilot](https://pilot.e3d.ai) runs one question past several AI models and records where they agree and disagree. You can load any `SKILL.md` from this repository into Pilot's Skills editor ("Load from file"), then attach different skills to different seats of a debate. Pilot is optional and the skills contain nothing specific to it. Details and limits: [docs/compatibility.md](docs/compatibility.md). More at [e3d.ai](https://e3d.ai).

## Validation

```bash
npm test          # frontmatter, unique names, directory names, manifest, README links, size limits
npm run build     # regenerate skills.json after editing a skill
```

`skills.json` is a machine-readable catalogue (name, category, description, path, raw URL, word count, hash) for tools that want to discover or import skills.

## Contributing

Quality over quantity. Read [CONTRIBUTING.md](CONTRIBUTING.md) first; security reports go through [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). Skills are instructions for a model, not advice. Treat their output as a way to see a question differently, and check the facts yourself.
