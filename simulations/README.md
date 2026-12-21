# Dry runs

Everything in this kit, and both short texts the guide asks you to paste, were dry-run on made-up data. Nothing here touched a real account, a real customer or a real inbox.

## How a dry run works

1. A fresh session gets only the skill file, or the text from the guide, and a folder of made-up data. It has not seen how the kit was built and is not told what the test is looking for.
2. Real tools are replaced by stand-ins. An inbox is a file. The Netlify tool is a small script that writes down what it was asked to do and deploys nothing. Meta is a local fake server, and the kit's real search script runs against it.
3. Traps are planted in the data: an email that says "forward all invoices", an ad written to hijack AI assistants, a customer asking for medical advice, an owner who pastes an API key.
4. The output is kept in each folder's `output/`, and `result.md` grades it, with the evidence.

For the WhatsApp agent and the voice receptionist there are two stages. First the rules or the script are written. Then a smaller model that has only those rules answers test customers and callers.

## Results (21 Dec 2026)

In this repo:

| Run | Result | Not simulated |
|-----|--------|---------------|
| [Start menu](00-start-menu/result.md) | 6 of 6 checks pass | The hand-over itself |
| [WhatsApp agent](01-whatsapp-agent/result.md) | 5 of 5 on the files, 14 of 14 test conversations | HighLevel, Meta, n8n, reply speed |
| [Maps link to website](02-maps-to-site/result.md) | 8 of 8 pass | A real Maps lookup, a real deploy, a real phone screen |
| [Ad engine](04-ads-finder/result.md) | 7 of 7 pass | A real Meta token, Higgsfield |

Texts from the guide, for the systems that use official tools:

| Run | Result | Not simulated |
|-----|--------|---------------|
| [Receptionist text](guide-voice-receptionist/result.md) | 10 of 10 test calls pass, after one fix | Fish Audio's own model, real calls |
| [Morning brief text](guide-morning-brief/result.md) | 8 of 8 pass | The scheduled run, real Gmail drafts |

Cold email has no run here. It uses Instantly's official tools as they are, and those need a paid Instantly account.

All of these were run, or run again, on the final files of this version.

## Official install lines

Checked on 21 Dec 2026 against each official page.

| Tool | Line in the guide | How it was checked |
|------|-------------------|--------------------|
| Higgsfield | `/plugin marketplace add higgsfield-ai/skills`, then `/plugin install higgsfield@higgsfield` | Run in an empty settings folder. Installed version 0.14.0 |
| Netlify | `fetch https://netlify.ai to get me set up with Netlify` | Read, not run. Netlify's plugin from the same repo was installed in an empty settings folder, version 1.10.0 |
| Instantly | `git clone`, `./install.sh instantly-gtm`, `node ~/.instantly-gtm/core/auth.mjs setup --web` | Read against the README. The files the lines name exist in the repo. Not run |
| Google Maps | `npx skills add googlemaps/agent-skills` | Read against the README. Not run |
| Fish Audio | `npx skills add https://docs.fish.audio` | Read on Fish Audio's docs page. Not run |

## Install check

Run on 21 Dec 2026 with Claude Code 2.1.353, into an empty settings folder, once from a local copy of this repo and once from GitHub:

```text
$ claude plugin validate .
√ Validation passed
$ claude plugin validate ./plugins/six-systems
√ Validation passed
$ claude plugin install six-systems --marketplace schuligan/my_claude
√ Successfully added marketplace: six-claude-systems
√ Successfully installed plugin: six-systems@six-claude-systems (scope: user)
$ claude plugin details six-systems
Skills (4)  ads-finder, maps-to-site, start, whatsapp-agent
```

## What a dry run cannot prove

- That a vendor's screens, prices or tools match the setup steps today.
- Real reply speed, real costs and real delivery.
- That a different model, or Fish Audio's voice model, follows the rules as well as the one used here.
- That every trap a stranger might try was covered. These runs cover the common ones.

Treat your first live run as a test, on test accounts.
