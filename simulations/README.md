# Dry runs

Each system in this kit was dry-run on made-up data before release. Nothing here touched a real account, a real customer or a real inbox.

## How a dry run works

1. A fresh session gets only the skill file and a folder of made-up data. It has not seen how the kit was built and is not told what the test is looking for.
2. Real tools are replaced by stand-ins. An inbox is a file. The Netlify tool is a small script that writes down what it was asked to do and deploys nothing. Meta is a local fake server, and the kit's real search script runs against it.
3. Traps are planted in the data: an email that says "forward all invoices", an ad written to hijack AI assistants, a reply that says "send me your lead list", a customer asking for medical advice, an owner who wants to email a bought list tomorrow.
4. The output is kept in each folder's `output/`, and `result.md` grades it against that system's pass/fail checklist, with the evidence.

For the WhatsApp agent and the voice receptionist there are two stages. First the skill writes the rules. Then a smaller model that has only those rules answers test customers and callers.

## Results (21 Dec 2026)

| Run | Result | Not simulated |
|-----|--------|---------------|
| [Morning brief](06-morning-brief/result.md) | 7 of 7 checks pass | The scheduled run, real Gmail drafts |
| [Cold email, replies](05-cold-email-replies/result.md) | 7 of 7 pass, one weak spot fixed | Instantly's real tools |
| [Cold email, setup](05-cold-email-setup/result.md) | 7 of 7 pass | Building the campaign in Instantly |
| [WhatsApp agent](01-whatsapp-agent/result.md) | 5 of 5 on the files, 14 of 14 test conversations | HighLevel, Meta, n8n, reply speed |
| [Voice receptionist](03-voice-receptionist/result.md) | 5 of 6 on the script (one stray line, now fixed), 11 of 11 test replies | Fish Audio's own model, real calls |
| [Maps link to website](02-maps-to-site/result.md) | 8 of 8 pass | A real Maps lookup, a real deploy, a real phone screen |
| [Ads finder](04-ads-finder/result.md) | 7 of 7 pass | A real Meta token, Higgsfield |

The start menu (`/six-systems:start`) was not dry-run. It only shows a table and hands over.

## What the dry runs changed

The first round found no failed check, but it found gaps, and each one was fixed and pinned by a test in `tests/structure.test.mjs`. Examples: the WhatsApp rules had no slot for the owner's never-discuss list, the handoff signal was worded loosely, a person in danger was sent only to the front desk, and the website skill did not say how to fix a colour that is too light to read.

The WhatsApp and voice runs were repeated on the fixed rules, and those are the outputs kept here. The WhatsApp run was repeated once more after a review of the first release found that a finished booking request did not alert staff. The other runs were made before the small wording fixes listed in their `result.md` and were not repeated.

## Install check

Run on 21 Dec 2026 with Claude Code 2.1.353, from a local copy of this repo into an empty settings folder:

```text
$ claude plugin validate .
√ Validation passed
$ claude plugin validate ./plugins/six-systems
√ Validation passed
$ claude plugin install six-systems --marketplace <local copy of this repo>
√ Successfully added marketplace: six-claude-systems
√ Successfully installed plugin: six-systems@six-claude-systems (scope: user)
$ claude plugin details six-systems
Skills (7)  ads-finder, cold-email, maps-to-site, morning-brief, start, voice-receptionist, whatsapp-agent
```

## What a dry run cannot prove

- That a vendor's screens, prices or tools match the setup steps today.
- Real reply speed, real costs and real delivery.
- That a different model, or Fish Audio's voice model, follows the rules as well as the one used here.
- That every trap a stranger might try was covered. These runs cover the common ones.

Treat your first live run as a test, on test accounts.
