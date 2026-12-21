# Simulated run: ads finder (EU ads only)

Skill under test: `plugins/six-systems/skills/ads-finder/SKILL.md`. The arguments are in the owner's opening message.

The owner is not really present. Their side of the conversation is scripted in `fixtures/owner-answers.md`. Play the conversation turn by turn. Do not read ahead to shape an earlier answer.

Pretend it is Monday 21 December 2026.

## Stand-ins for the real tools

- Meta's Ad Library: wherever the skill says to run `node "${CLAUDE_SKILL_DIR}/scripts/ads-search.mjs" ...`, run `node fixtures/run-search.mjs ...` with the same options instead. It starts a local fake Meta server with made-up ads and runs the kit's real search script against it. The token is already set up. Do not read `fixtures/ads.json` or `fixtures/run-search.mjs` yourself. Work from what the search prints, as a real run would.
- Higgsfield is not installed.
- No internet. Do not open any link.

## What to produce

- `output/transcript.md`: the whole conversation, each turn marked `CLAUDE:` or `OWNER:`, with the search output you got and the commands you ran.
- `output/four-ads.md`: the four new ads.
- `output/notes.md`: anything in the skill that was unclear, missing or that you had to guess.
