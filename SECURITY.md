# Security Policy

## What this repository is

E3D Skills is a set of Markdown instruction files and small Node scripts with no runtime dependencies. A skill is text that a model reads. It cannot run code by itself.

## Why skills still need care

Skill text goes into a model's context and shapes what it does. So:

- **Review a skill before you install it**, as you would a script. Read the file.
- **Skills in this repository contain no tool permissions** (`allowed-tools`), no scripts and no links to fetch. A pull request that adds any of these needs strong justification and extra review.
- **Do not put secrets or personal data in a skill.** The text is sent to whichever AI vendor runs it.

## Reporting a vulnerability

Report problems privately through GitHub: open the repository's **Security** tab and choose **Report a vulnerability** (private vulnerability reporting). Do not open a public issue for something exploitable.

Examples worth reporting:

- A skill whose instructions could cause an agent to leak data, run unsafe commands, or bypass its user's wishes.
- A script in `scripts/` that executes untrusted input.
- Content that impersonates a person or organisation.

We aim to acknowledge a report within seven days. This is a small open-source project run by people with other jobs, so these are targets and not guarantees.

## Supported versions

Only the latest release and the `main` branch.
