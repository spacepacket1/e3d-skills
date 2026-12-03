# Announcing E3D Skills v0.1.0

**Give your AI new ways to think.**

Today we are releasing E3D Skills: a small, open-source library of 30 reasoning skills for AI assistants, under the MIT license.

A skill is a short Markdown file. It tells a model how to look at a question: as an economist who counts opportunity cost, an anthropologist who watches what people do instead of what they say, a skeptic who asks how anyone knows, an astronaut who pulls back until the question is a dot.

## Why

Most prompt libraries give you more instructions. We wanted more perspectives. A model asked the same question through different lenses notices different things, and the differences are often where the useful part is.

## What is in it

- 30 skills in six categories: creative, scientific, critical, strategic, engineering, philosophical.
- Each skill is 75 to 250 words with a method, an expected output and its limits.
- Where a skill borrows from science (entropy, quantum mechanics, evolution), it says which part is real science and which is metaphor.
- A machine-readable catalogue (`skills.json`), a validator, and an evaluation set.
- No dependencies. Works as plain Markdown; follows the open Agent Skills format.

## What we checked, and what we did not

- Checked: the skills are discovered by Claude Code and by Codex, and parse in E3D Pilot's skill loader.
- Checked: on five questions, the 30 skills give clearly different answers from each other and from a no-skill baseline (lexical measure).
- Not checked: whether the answers are better. A lens changes how an answer reads. Whether that helps is your judgement.

## Try it

    git clone https://github.com/spacepacket1/e3d-skills
    cp -R e3d-skills/skills/critical/skeptic ~/.claude/skills/

Repository: https://github.com/spacepacket1/e3d-skills

Combine several lenses on one question with E3D Pilot (https://pilot.e3d.ai), or use them on their own. More about E3D: https://e3d.ai

Contributions are welcome; read CONTRIBUTING.md first. We prefer a few distinctive skills over many generic ones.
