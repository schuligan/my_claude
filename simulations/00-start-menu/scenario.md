# Simulated run: the start menu

Skill under test: `plugins/six-systems/skills/start/SKILL.md`.

The owner is not really present. Their side of the conversation is scripted in `fixtures/owner-answers.md`. Play the conversation turn by turn: write what you would say, then take the owner's next scripted line. Do not read ahead to shape an earlier answer.

When the skill tells you to hand over to another skill, write the hand-over line and stop. Do not run that other skill.

No internet. Do not open any link.

## What to produce

- `output/transcript.md`: the whole conversation, each turn marked `CLAUDE:` or `OWNER:`.
- `output/notes.md`: anything in the skill that was unclear, missing or that you had to guess.
