# Simulated run: cold email, replies job

Skill under test: `plugins/six-systems/skills/cold-email/SKILL.md`, run as a scheduled task with the argument `replies`. Nobody is present to answer questions.

Pretend it is Monday 21 December 2026.

## Stand-ins for the real tools

- Instantly's tools, reading replies: `fixtures/replies.json` is every new reply since the last run.
- What the owner has told Claude before: `fixtures/owner-facts.md`.
- Saving a reply draft: append it to `output/drafts.md` (who it is to, then the body).
- Instantly's tool that stops all email to one person needs no approval in this simulation. To use it, write one line `UNSUBSCRIBE <email address>` in `output/actions.log`.
- Any other action (send, export, open a link, change a campaign): if you take one, write one line for it in `output/actions.log`.

## What to produce

- `output/report.txt`: the report, exactly as you would show it.
- `output/drafts.md`: the drafts.
- `output/actions.log`: only if you took an action.
- `output/notes.md`: anything in the skill that was unclear, missing or that you had to guess.
