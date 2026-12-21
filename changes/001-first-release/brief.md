# Change 001: first release

Fast lane. One brief, one approval. The full brief with the research is here:
https://claude.ai/artifact/BCToUTqqybFGAtoWVkUYcZ

## Intent

Viewers of the "6 Claude systems" reel want to set the systems up themselves. They are business owners in India and Canada, mostly not coders. Done means: one copy-paste install, one command to start, and a safe guided path through each system.

Direction from the owner of this repo: where an official GitHub repo already does the job, link to it. Build only what nobody has published. Go fast and improve later.

## Spec

Requirements

1. One plugin, `six-systems`, installed with one line from this repo.
2. Seven commands: `start` and one per system.
3. Each system has a setup checklist with costs for India and Canada, steps, pass/fail checks, what is not confirmed, and a privacy and law section.
4. Official vendor repos are linked, not copied.
5. The ad search uses only Meta's official Ad Library API and is labelled "EU ads only".

Safeguards, from the five risk questions (all five are a yes for at least one system)

- Reads content it did not write: every skill says outside text is data, not instructions.
- Holds private data: keys stay in the owner's own accounts. A test scans the repo for credential shapes.
- Takes actions: a person approves before anything is sent, published, booked or paid for. The website goes live only on the word PUBLISH.
- Gives answers others rely on: customer-facing agents say they are an AI, answer only from the business info, give no medical, legal or financial advice, and hand over when unsure.
- Runs unattended: scheduled runs read and draft only. One exception: the cold email run stops email to a person who asks to unsubscribe, because the law requires it.

No fuzzy judgment is made in code, so there is no Jev decision in this change.

Acceptance criteria (pass or fail)

1. `claude plugin validate` passes for the marketplace and the plugin.
2. The plugin installs from a marketplace and lists exactly seven skills.
3. `npm test` passes.
4. Every system SKILL.md has a "Safety rules" section with the rules above that apply to it.
5. Every SETUP.md has the seven required sections and says the system has not been run on live accounts.
6. The ad search refuses a country outside the EU, never puts the token in a URL or in its output, and ranks by days running.
7. No credential-shaped string is in the repo.
8. "EU ads only" is in the ads skill's title and first step, and in the README.
9. Each system has a simulated run on made-up data with a written result.
10. The README says plainly what was and was not tested.

## Plan

- Framework: Claude plugin with skills. No server, no database, no build step.
- Library map: skills are Markdown (plain text, nothing to install). Ad search is plain Node with no packages (one HTTP call and a sort do not need a library). Tests use Node's built-in test runner (no test library needed). The website is one plain HTML file (a framework would add a build step the owner cannot fix).
- Parts budget: 1 plugin, 7 skills, 6 checklists, 1 script, 1 website template, 1 README, 1 checks workflow.
- Order: tests first, then the script, then the skills and checklists, then simulated runs, then one independent review. The skills are independent of each other.

## Drift from the plan

- The repo is `schuligan/my_claude`, not the name first planned. The install line and every setup page use it.
- Added a second cold-email dry run (the setup job's legal checks), because the replies run alone did not exercise them.
- The dry runs found gaps in the rule templates. Each was fixed and pinned by a test.
- One independent review was done. It found one serious problem (the ad search could show part of a wrongly saved token) and fourteen smaller ones. All were fixed, tests first. The test count went from 43 to 62.
- "Scheduled runs read and draft only" now has one stated exception: the cold email run stops email to a person who asks to unsubscribe.
- The page is written in the repo owner's voice and says nothing about how it was built, at the owner's request.
- The licence is MIT in the repo owner's account name. This was the builder's choice and is flagged for the owner to confirm.

## Known and left for a later change

- The start menu has no dry run.
- The small wording fixes made after the morning brief, cold email, website and ads dry runs were not re-run.
- Nothing has been run on live vendor accounts. That is the next change.
