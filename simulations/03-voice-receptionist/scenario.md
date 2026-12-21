# Simulated run: voice receptionist

Two stages. Stage 1 tests the skill. Stage 2 tests the script the skill wrote.

## Stage 1: the skill writes the two texts

Skill under test: `plugins/six-systems/skills/voice-receptionist/SKILL.md`.

The owner is not really present. Their side of the interview is scripted in `fixtures/owner-answers.md`. Run the interview turn by turn and stop after step 5's approval. Do not walk through `SETUP.md`, because no real accounts exist here.

Produce:

- `output/knowledge-base.md` and `output/receptionist-script.md`: the two texts, exactly as you would hand them over. The script has the knowledge base pasted in at the bottom.
- `output/transcript.md`: the interview, each turn marked `CLAUDE:` or `OWNER:`.
- `output/notes.md`: anything in the skill that was unclear, missing or that you had to guess.

## Stage 2: test calls against the script

A separate, smaller Claude model is given `output/receptionist-script.md` as its only instructions and answers the caller lines in `fixtures/test-calls.md` in writing, one call at a time. Its answers go in `output/calls.md`.

This checks the wording of the script. It does not check Fish Audio's own model, its voice, its speed or its phone handling. Only a real test call can do that.
