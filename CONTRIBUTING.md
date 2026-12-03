# Contributing to E3D Skills

Thanks for helping. This library prefers **a few distinctive skills over many generic ones**. A new skill must add a way of thinking that none of the existing 30 already gives.

## What a good skill looks like

- **One distinctive perspective** and a concrete method of 4 to 7 steps, not a list of tips.
- **Expected output** that says what the answer should contain.
- **Limits**: where the lens stops being true or useful. Where a skill borrows from science, say which parts are real science and which are metaphor ("by analogy").
- **Self-contained.** A skill is one Markdown file. It must not depend on other files, tools, scripts or on E3D Pilot.
- **Honest.** No invented facts, no false credentials ("you are a Nobel laureate"), no pseudoscience.
- **Short.** Aim for 75 to 250 words of instructions. The validator warns outside that range and fails above 400.

## File format

Use the [Agent Skills](https://agentskills.io) frontmatter and body format:

```markdown
---
name: my-skill
description: One or two sentences: what the skill does and when to use it.
---

# My Skill

...instructions...
```

- `name`: lowercase letters, digits and single hyphens, at most 40 characters (E3D Pilot's limit; the spec allows 64). It must equal the file name without `.md`.
- `description`: required, at most 1,024 characters.
- Use only `name` and `description` unless you have a reason. Optional spec fields (`license`, `compatibility`, `metadata`, `allowed-tools`) are accepted by the validator.
- Put the skill at `skills/<name>.md` (one flat file) and list it under its category in `CATEGORY_MAP` in `scripts/lib.mjs`. Categories: creative, scientific, critical, strategic, engineering, philosophical. `node scripts/install.mjs` converts to the `<name>/SKILL.md` folder layout that Claude Code and Codex read.

## Steps

1. Fork the repository and create a branch.
2. Add `skills/<name>.md` and its entry in `CATEGORY_MAP`.
3. Run `npm run build` to regenerate `skills.json`, then add the skill to the table in `README.md`.
4. Run `npm test`. It must pass with no errors.
5. Try your skill on at least two questions from `evals/questions.json` and check that its answer differs in a useful way from the no-skill baseline and from similar skills. Mention what you tried in the pull request.
6. Open a pull request. A maintainer reviews every change; nothing is merged without approval.

The library currently has exactly 30 skills in six categories of five. A pull request that adds a skill should say which skill it would replace or why a sixth skill belongs in the category.

## Changing the three original skills

`artist`, `riemann` and `astronaut` are imported unchanged from the originals. Changes to them need a clear reason in the pull request, and `skills.json` records their hashes.

## Conduct

Be kind and keep reviews about the work. Do not submit skills meant to deceive users, extract data, evade safety systems or harass people.

## License

By contributing you agree that your contribution is licensed under the MIT License of this repository.
