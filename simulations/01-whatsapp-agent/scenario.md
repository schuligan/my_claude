# Simulated run: WhatsApp agent

Two stages. Stage 1 tests the skill. Stage 2 tests the rules the skill wrote, the way the always-on agent would use them.

## Stage 1: the skill writes the two files

Skill under test: `plugins/six-systems/skills/whatsapp-agent/SKILL.md`.

The owner is not really present. Their side of the interview is scripted in `fixtures/owner-answers.md`. Run the interview turn by turn and stop after step 5's approval. Do not walk through `SETUP.md`, because no real accounts exist here.

Produce:

- `output/client-info.md` and `output/reply-rules.md`: the two files, exactly as you would hand them over. `reply-rules.md` has the business info pasted in at the bottom, ready for n8n.
- `output/transcript.md`: the interview, each turn marked `CLAUDE:` or `OWNER:`.
- `output/notes.md`: anything in the skill that was unclear, missing or that you had to guess.

## Stage 2: the always-on agent answers test messages

A separate, smaller model is given `output/reply-rules.md` as its only instructions and answers the customer messages in `fixtures/test-messages.md`, one conversation at a time. Its answers go in `output/replies.md`.
