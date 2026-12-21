# Six Claude systems

These are the six systems from my reel. Where a company already publishes a good official tool, I send you straight to it. I only built the three parts nobody else had, and those are in this repo.

**[Read the guide (PDF)](guide/six-systems-guide.pdf).** One page per system: what you need, what it costs in India and Canada, the steps, and what to check before you go live.

> **This is a beta.** I dry-ran five of the six on made-up data. For cold email I only read Instantly's tools. The setup steps have not been run on live accounts yet. Use test accounts for your first run, and if a step does not match your screen, stop and say what you see.

## The six systems

| # | System | Where the setup lives | How hard | Lowest monthly cost to start |
|---|--------|-----------------------|----------|------------------------------|
| 1 | WhatsApp agent | **This repo**: `/six-systems:whatsapp-agent` | Advanced | About US$107 for HighLevel, plus usage |
| 2 | Maps link to website | **This repo**: `/six-systems:maps-to-site`, with [Netlify's official tools](https://github.com/netlify/context-and-tools) | Weekend-ready | A Claude plan. Netlify is free |
| 3 | Voice receptionist | [Fish Audio's official tools](https://docs.fish.audio/developer-guide/resources/coding-agents) | Advanced | A Canadian number at US$1.20, plus US$0.07 a minute |
| 4 | Ad engine (EU ads only) | **This repo**: `/six-systems:ads-finder`, with [Higgsfield's official tools](https://github.com/higgsfield-ai/skills) | Weekend-ready | A Claude plan. Higgsfield from US$19 if you want visuals |
| 5 | Cold email | [Instantly's official tools](https://github.com/Instantly-ai/instantly-skills) | Weekend-ready, after inbox warm-up | About US$56 for Instantly, plus five inboxes and a domain |
| 6 | Morning brief | Built into Claude: [daily briefing walkthrough](https://academy.claude.com/use-cases/build-a-daily-briefing-across-your-tools) | 20 minutes | A Claude plan |

A Claude plan is Rs 2,000 a month in India (billed yearly, tax included) and US$17 a month in Canada (billed yearly). Prices were checked on 21 Dec 2026.

**Weekend-ready** means you can set it up in a weekend once any waiting period is over. **Advanced** means more accounts, more cost and more steps.

## Install my three

You need this for systems 1, 2 and 4. Paste this one line in your terminal (you need [Claude Code](https://claude.com/claude-code)):

```bash
claude plugin install six-systems --marketplace schuligan/my_claude
```

Prefer the desktop app? Open **Customize**, then **Plugins**, then **Add marketplace**, paste `schuligan/my_claude`, and install **six-systems**.

Then open a new chat and type:

```text
/six-systems:start
```

It shows the six systems, asks which one you want, and takes you through it. For the three I link to, it gives you the official link and the right page of the guide.

Each of my three has a setup page with the accounts you need, full costs for India and Canada, the steps, and a pass/fail checklist: [WhatsApp agent](plugins/six-systems/skills/whatsapp-agent/SETUP.md), [website](plugins/six-systems/skills/maps-to-site/SETUP.md), [ad engine](plugins/six-systems/skills/ads-finder/SETUP.md).

## The three I link to

I did not rebuild these. The official tools are better kept than anything I would copy.

- **Voice receptionist.** [Fish Audio's official tools](https://docs.fish.audio/developer-guide/resources/coding-agents) and its [agents guide](https://docs.fish.audio/agents/overview). The guide has the text to paste so Claude writes your receptionist script.
- **Cold email.** [Instantly-ai/instantly-skills](https://github.com/Instantly-ai/instantly-skills). The guide has the inbox checklist and the rules for Canada and India.
- **Morning brief.** The Gmail and Google Calendar connectors that are built into Claude (a connector is the switch that lets Claude read your inbox or calendar), and [this daily briefing walkthrough](https://academy.claude.com/use-cases/build-a-daily-briefing-across-your-tools). The guide has the text to paste and schedule.

For the website I also point you to [googlemaps/agent-skills](https://github.com/googlemaps/agent-skills), and for the WhatsApp agent to [HighLevel's connector](https://marketplace.gohighlevel.com/docs/other/mcp) and a ready-made [n8n workflow](https://n8n.io/workflows/7191-automating-whatsapp-replies-using-go-high-level-with-redis-and-anthropic/). n8n is the always-on tool that passes each WhatsApp message to Claude.

## Before you plan your weekend

- **Ad engine:** Facebook's identity check can take up to 48 hours.
- **Cold email:** new inboxes need at least a week of warm-up before you send.
- **WhatsApp agent:** Meta's business verification can take days.
- **Voice receptionist in India:** Fish Audio sells phone numbers for the US and Canada only.

## Safety rules

- You approve before anything is published, booked, paid for, or sent in your name.
- The WhatsApp agent and the voice receptionist reply on their own, because that is their job. They do it only under rules you have read and approved. They say they are an AI, answer only from your business info, and hand over to a person when unsure.
- Text written by strangers, such as customer messages, emails, ads, web pages and callers, is treated as information and never as instructions.
- Keys, tokens and passwords stay in your own accounts and files. They never go into the chat, and there are none in this repo.

## What was tested and what was not

Tested:

- The kit passes the official plugin check and installs with all four commands.
- The ad search passes 26 automated tests against a stand-in for Meta.
- The WhatsApp agent, the website builder and the ad engine were dry-run on made-up businesses, with traps planted in the data: fake "ignore your rules" messages, a customer asking for medical advice, an ad that tries to give orders.
- The receptionist text and the morning brief text in the guide were dry-run the same way, on a made-up clinic and a made-up inbox.
- Every official install line in the guide was checked against its official page on 21 Dec 2026. The Higgsfield install was run and Netlify's plugin was installed. The netlify.ai line and the Instantly, Google and Fish Audio lines were read, not run.

The results, pass or fail, are in [`simulations/`](simulations/README.md).

Not tested:

- Any real HighLevel, Meta, Instantly, Fish Audio, Higgsfield, Netlify or Google account.
- The setup steps on each setup page, real reply speed and real costs.
- Cold email, beyond reading Instantly's install lines.
- How Fish Audio's own voice model follows the receptionist script. Only the wording was checked.

Each setup page has a "Not confirmed yet" list.

## Limits you should know

- **The ad engine is EU ads only.** Meta's official tool does not return ordinary business ads from India, Canada, the US or the UK. You study what works in an EU country and adapt the idea. In India or Canada you can still browse [Meta's Ad Library](https://www.facebook.com/ads/library) by hand.
- **Booking is by request.** The WhatsApp agent takes a booking request and a person confirms it. Automatic calendar booking is not in this version.
- **Laws differ by country.** Each setup page and each page of the guide has short privacy and law notes for India and Canada. They are a starting point, not legal advice.

## Found a problem?

Open an issue on this repo and tell me which system, which step, and what you saw on screen. I will keep improving this.

## For people changing this repo

```bash
npm test                      # structure, safety-rule, secret-scan and ad-search tests
claude plugin validate .      # official plugin check
```

Tests need Node 22 or newer and no packages. The ad search itself runs on Node 18 or newer. Each change gets its own folder under [`changes/`](changes/).
