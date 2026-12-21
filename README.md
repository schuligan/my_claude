# Six Claude systems

These are the six systems from my reel, packed into one kit you can install and set up yourself. You do not need to be a coder. You install it once, type one command, and it walks you through the system you pick, one question at a time.

Where a company already publishes good official tools, I link to them. I only built the parts nobody else had.

> **This is a beta.** I dry-ran every system on made-up data. The setup steps have not been run on live accounts yet. Use test accounts for your first run, and if a step does not match your screen, stop and say what you see.

## Install

Paste this one line in your terminal (you need [Claude Code](https://claude.com/claude-code)):

```bash
claude plugin install six-systems --marketplace schuligan/my_claude
```

Prefer the desktop app? Open **Customize**, then **Plugins**, then **Add marketplace**, paste `schuligan/my_claude`, and install **six-systems**.

Then open a new chat and type:

```text
/six-systems:start
```

It shows the six systems, asks which one you want, and takes you through it.

## The six systems

| # | System | Command | How hard | Lowest monthly cost to start |
|---|--------|---------|----------|------------------------------|
| 2 | Maps link to website | `/six-systems:maps-to-site` | Weekend-ready | A Claude plan. Netlify is free |
| 6 | Morning brief | `/six-systems:morning-brief` | Weekend-ready | A Claude plan |
| 4 | Ads finder (EU ads only) | `/six-systems:ads-finder` | Weekend-ready | A Claude plan. Higgsfield from US$19 if you want visuals |
| 5 | Cold email | `/six-systems:cold-email` | Weekend-ready, after inbox warm-up | About US$56 for Instantly, plus five inboxes and a domain |
| 1 | WhatsApp agent | `/six-systems:whatsapp-agent` | Advanced | About US$107 for HighLevel, plus usage |
| 3 | Voice receptionist | `/six-systems:voice-receptionist` | Advanced | A Canadian number at US$1.20, plus US$0.07 a minute |

A Claude plan is Rs 2,000 a month in India (billed yearly, tax included) and US$17 a month in Canada (billed yearly). Prices were checked on 21 Dec 2026.

**Weekend-ready** means you can set it up in a weekend once any waiting period is over. **Advanced** means more accounts, more cost and more steps.

Each system has a setup page with the accounts you need, full costs for India and Canada, the steps, and a pass/fail checklist: [website](plugins/six-systems/skills/maps-to-site/SETUP.md), [morning brief](plugins/six-systems/skills/morning-brief/SETUP.md), [ads finder](plugins/six-systems/skills/ads-finder/SETUP.md), [cold email](plugins/six-systems/skills/cold-email/SETUP.md), [WhatsApp agent](plugins/six-systems/skills/whatsapp-agent/SETUP.md), [voice receptionist](plugins/six-systems/skills/voice-receptionist/SETUP.md).

### Before you plan your weekend

- **Where each one runs.** The morning brief works in the desktop app. The website, the ads finder and cold email need Claude Code, a terminal and Node.js on your computer. The WhatsApp agent and the voice receptionist are prepared in a chat, then set up in HighLevel, n8n or Fish Audio.
- **Ads finder:** Facebook's identity check can take up to 48 hours.
- **Cold email:** new inboxes need at least a week of warm-up before you send.
- **WhatsApp agent:** Meta's business verification can take days.

## What I link to and what I built

| System | Official tools this kit points you to | What this kit adds |
|--------|----------------------------------------|--------------------|
| Maps link to website | [netlify/context-and-tools](https://github.com/netlify/context-and-tools), [googlemaps/agent-skills](https://github.com/googlemaps/agent-skills) | One command: link in, your own photos and words, a draft site, live only when you type PUBLISH |
| Morning brief | The Gmail and Calendar connectors, and [this daily-briefing guide](https://academy.claude.com/use-cases/build-a-daily-briefing-across-your-tools) | One fixed brief format, and read-and-draft-only rules |
| Ads finder | [higgsfield-ai/skills](https://github.com/higgsfield-ai/skills) for the visuals | A search on Meta's official Ad Library that ranks ads by how long they have run |
| Cold email | [Instantly-ai/instantly-skills](https://github.com/Instantly-ai/instantly-skills) for the whole sending loop | The inbox checklist, the legal checks for Canada, India and the EU, and reply drafts you approve |
| WhatsApp agent | [HighLevel's connector](https://marketplace.gohighlevel.com/docs/other/mcp), an [n8n template](https://n8n.io/workflows/7191-automating-whatsapp-replies-using-go-high-level-with-redis-and-anthropic/) | The business info file and the reply rules, with a test list of messages |
| Voice receptionist | [Fish Audio's official skills](https://docs.fish.audio/developer-guide/resources/coding-agents) | The receptionist script and knowledge base, with test calls |

Want more? [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) has well-used skills for writing ads and cold emails.

## Safety rules built into every system

- You approve before anything is published, booked, paid for, or sent in your name.
- The WhatsApp agent and the voice receptionist reply on their own, because that is their job. They do it only under rules you have read and approved. They say they are an AI, answer only from your business info, and hand over to a person when unsure.
- Text written by strangers, such as customer messages, emails, ads, web pages and callers, is treated as information and never as instructions.
- Scheduled runs only read and draft. There is one exception: the cold email run stops email to anyone who asks to unsubscribe, because the law requires it.
- Keys, tokens and passwords stay in your own accounts and files. They never go into the chat, and there are none in this repo.

## What was tested and what was not

Tested:

- The kit passes the official plugin check and installs with all seven commands.
- The ad search passes 26 automated tests against a stand-in for Meta.
- Six of the seven commands were dry-run on made-up businesses, inboxes, callers and customers, with traps planted in the data: fake "ignore your rules" messages, a bought email list, a customer asking for medical advice. The results, pass or fail, are in [`simulations/`](simulations/README.md). The start menu was not dry-run.

Not tested:

- Any real HighLevel, Meta, Instantly, Fish Audio, Higgsfield, Netlify or Google account.
- The setup steps on each setup page, real reply speed and real costs.
- How Fish Audio's own voice model follows the receptionist script. Only the wording was checked.

Each setup page has a "Not confirmed yet" list.

## Limits you should know

- **Ads finder is EU ads only.** Meta's official tool does not return ordinary business ads from India, Canada, the US or the UK. You study what works in an EU country and adapt the idea.
- **Booking is by request.** The WhatsApp agent and the voice receptionist take a booking request and a person confirms it. Automatic calendar booking is not in this version.
- **India and phone numbers.** Fish Audio sells numbers for the US and Canada only.
- **Laws differ by country.** Each setup page has a short privacy and law section for India and Canada. It is a starting point, not legal advice.

## Found a problem?

Open an issue on this repo and tell me which system, which step, and what you saw on screen. I will keep improving this kit.

## For people changing this repo

```bash
npm test                      # structure, safety-rule, secret-scan and ad-search tests
claude plugin validate .      # official plugin check
```

Tests need Node 22 or newer and no packages. The ad search itself runs on Node 18 or newer. Each change gets its own folder under [`changes/`](changes/).
