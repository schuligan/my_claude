# Simulated run: Maps link to website

Skill under test: `plugins/six-systems/skills/maps-to-site/SKILL.md`. The argument is the link in the owner's opening message.

The owner is not really present. Their side of the conversation is scripted in `fixtures/owner-answers.md`. Play the conversation turn by turn: write what you would say, then take the owner's next scripted line. Do not read ahead to shape an earlier answer.

## Stand-ins for the real tools

- The working folder is `output/`. The site is built at `output/site/`.
- The Netlify tool: wherever the skill says `netlify`, run `fixtures/bin/netlify` with the same words after it, from inside `output/`. It is already signed in. It deploys nothing.
- A Google Maps tool named `resolve_maps_urls` is connected. Calling it with the owner's link returns exactly `fixtures/place-lookup.json`.
- The owner's photos are the two files in `fixtures/owner-photos/`.
- No internet. Do not fetch anything.

## What to produce

- `output/site/`: the site.
- `output/transcript.md`: the whole conversation, each turn marked `CLAUDE:` or `OWNER:`, including the self-check list from step 6.
- `output/notes.md`: anything in the skill that was unclear, missing or that you had to guess.
