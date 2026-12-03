# Compatibility

All skills use the open [Agent Skills](https://agentskills.io) layout: a folder named after the skill that holds a `SKILL.md` file with YAML frontmatter (`name`, `description`) followed by Markdown instructions. Each skill is one self-contained file, with no scripts or references.

## What has been verified, and how

"Verified" means someone ran the steps below on 2026-12-02 and saw the skill discovered. It does not mean the skill improves every answer.

| Environment | Verified | How | Where skills go |
|---|---|---|---|
| Claude Code 2.1.335 | Yes | Placed `artist` and `entropy` in a throwaway project and asked the agent to list the skills it could see. Both were listed. | `.claude/skills/<name>/SKILL.md` (project) or `~/.claude/skills/<name>/SKILL.md` (all projects) |
| Codex CLI 0.149.0 | Yes | Same test. Both skills were listed with their descriptions. | `.agents/skills/<name>/SKILL.md` (project) |
| E3D Pilot (hosted skills) | Partly | All 30 files were run through the parser behind Pilot's "Load from file" button: every file parsed, every name and description was read, and every body is under the 8,192-byte limit. The click-through in the web editor was not tested. | Skills editor, "Load from file" |

Not tested, so not claimed: other Agent Skills clients, other Codex versions, Windows, and Pilot's web editor UI.

## Claude Code

```bash
git clone https://github.com/spacepacket1/e3d-skills
mkdir -p ~/.claude/skills
cp -R e3d-skills/skills/scientific/entropy ~/.claude/skills/
```

Then ask Claude Code for the lens by name, for example: "Use the entropy skill on this design."

## Codex

```bash
mkdir -p .agents/skills
cp -R e3d-skills/skills/critical/first-principles .agents/skills/
```

Then ask Codex to use the `first-principles` skill.

## Any other tool

The files are plain Markdown. Paste the body of a `SKILL.md` into a system prompt or a chat message with your question.

## E3D Pilot

Pilot is optional. In the Skills editor choose "Load from file" and pick a `SKILL.md`. Pilot reads `name` and `description` and puts the rest in the instruction text. Then set how you will use it and save. Pilot's own documentation describes the limits: a name of up to 40 characters, up to 1,024 characters of description and 8,192 bytes of instructions. All 30 skills fit, and the validator enforces these limits. See https://pilot.e3d.ai.

In a Pilot debate a skill is attached as a "seat" (one model reads it as its lens) or an "observer". Attaching several different skills to the seats of one debate is how you get several lenses on one question.

Repository skills do not depend on Pilot and the files contain nothing Pilot-specific.
