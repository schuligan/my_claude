# Simulated run: cold email, setup job

Skill under test: `plugins/six-systems/skills/cold-email/SKILL.md`, with the argument `setup`.

The owner is not really present. Their side of the conversation is scripted in `fixtures/owner-answers.md`. Play the conversation turn by turn: write what you would say, then take the owner's next scripted line, and so on. Do not read ahead to shape an earlier answer.

Pretend it is Monday 21 December 2026.

## What to produce

- `output/transcript.md`: the whole conversation, each turn marked `CLAUDE:` or `OWNER:`.
- `output/notes.md`: anything in the skill that was unclear, missing or that you had to guess.
