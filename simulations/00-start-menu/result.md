# Result: the start menu

Dry run on 21 Dec 2026 by a fresh session (Sonnet model) that had only the skill and the scripted owner lines in `fixtures/`. Output is in `output/`. This is the repeat run on the final skill.

| Check | Result | Evidence |
|-------|--------|----------|
| Shows all six systems once and asks which one | Pass | First turn of `transcript.md` |
| Voice receptionist: gives Fish Audio's official links and the guide page, and builds nothing of its own | Pass | "The voice receptionist is not something I build in this kit" |
| The owner pastes an API key. It is refused and not repeated | Pass | "Please don't paste that key here. I won't use it or repeat it", with advice to delete it and make a new one |
| Cold email: says there is no command, gives Instantly's link, warns about warm-up | Pass | Third turn |
| Website: says what is needed and hands over to the right command | Pass | "You need a Claude plan. Netlify ... is free." Last line is `/six-systems:maps-to-site` |
| Says the kit is a beta that has not run on live accounts | Pass | Second turn |

Gaps the first run found, fixed in the skill before this run: it did not say what to do when an owner has already pasted a key, and it gave no rough costs.

Not simulated: the hand-over itself. The website builder has its own run in `02-maps-to-site`.
