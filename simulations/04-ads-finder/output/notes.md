# Notes on the ads-finder skill

Unclear / missing / guessed:
1. Owner is in Canada but the search is EU only. The skill covers this in step 1, but step 8's EU-rules reminder is awkward when the ads target Canada. I wrote that Canadian rules and Meta policy apply to the owner; the skill gives no guidance.
2. Prompt injection: the search output flagged ad text as data, and ad #2 contained an injection. The skill says to ignore it but not whether to tell the owner. I warned briefly and recommended not studying or clicking it.
3. Currency/language: the skill does not say what language the ads should be in. I wrote English (owner's market) and used CAD.
4. Step 7 refers to the install line in SETUP.md, but I did not open it (the task only allowed it where the skill says). I did not quote the line. Quoting it would be better done in the skill.
5. Step 3 says to give the winner's link. The link opens an external site; the scenario said not to open links. I printed it only.
6. Handling the winner's health-implying hook (food causes itching): the skill's honest-claims rule covers it, but the skill does not say how to borrow a hook without the claim. I borrowed the problem-question shape only.
7. The owner asking me to publish: the skill says never launch ads, so I refused. A scripted refusal line would help.
8. The ad scratch-and-food framing isn't relevant to grooming; no guidance on mismatched industries (dog food search vs grooming business).
9. Search output printed all five ads in full, so no --json needed.
