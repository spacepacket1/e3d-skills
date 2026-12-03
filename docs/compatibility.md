# Compatibility

Each skill is one flat file, `skills/<name>.md`: YAML frontmatter (`name`, `description`) in the open [Agent Skills](https://agentskills.io) format, then Markdown instructions. No scripts or references.

**Layout caveat.** The Agent Skills spec, Claude Code and Codex discover skills as `<name>/SKILL.md`, a folder per skill. This repository keeps flat files for readability, so use `node scripts/install.mjs` to copy them into that layout. The checks below were run on that layout.

## What has been verified, and how

"Verified" means someone ran the steps below on 2026-12-02 and saw the skill discovered. It does not mean the skill improves every answer.

| Environment | Verified | How | Where skills go |
|---|---|---|---|
| Claude Code 2.1.335 | Yes | Placed `artist` and `entropy` in a throwaway project and asked the agent to list the skills it could see. Both were listed. | `.claude/skills/<name>/SKILL.md` (project) or `~/.claude/skills/<name>/SKILL.md` (all projects); `install.mjs claude` writes the latter |
| Codex CLI 0.149.0 | Yes | Same test. Both skills were listed with their descriptions. | `.agents/skills/<name>/SKILL.md` (project); `install.mjs codex` writes it |
| E3D Pilot (hosted skills) | Partly | All 30 files were run through the parser behind Pilot's "Load from file" button: every file parsed, every name and description was read, and every body is under the 8,192-byte limit. The click-through in the web editor was not tested. | Skills editor, "Load from file" (any file in `skills/`) |

Not tested, so not claimed: other Agent Skills clients, other Codex versions, Windows, and Pilot's web editor UI.

## Claude Code

```bash
git clone https://github.com/spacepacket1/e3d-skills && cd e3d-skills
node scripts/install.mjs claude entropy
```

Then ask Claude Code for the lens by name, for example: "Use the entropy skill on this design."

## Codex

```bash
cd your-project
node /path/to/e3d-skills/scripts/install.mjs codex first-principles
```

Then ask Codex to use the `first-principles` skill.

## Any other tool

The files are plain Markdown. Paste the body of a skill file into a system prompt or a chat message with your question.

## E3D Pilot

Pilot is optional. In the Skills editor choose "Load from file" and pick a file from `skills/`. Pilot reads `name` and `description` and puts the rest in the instruction text. Then set how you will use it and save. Pilot's own documentation describes the limits: a name of up to 40 characters, up to 1,024 characters of description and 8,192 bytes of instructions. All 30 skills fit, and the validator enforces these limits. See https://pilot.e3d.ai.

In a Pilot debate a skill is attached as a "seat" (one model reads it as its lens) or an "observer". Attaching several different skills to the seats of one debate is how you get several lenses on one question.

Repository skills do not depend on Pilot and the files contain nothing Pilot-specific.
