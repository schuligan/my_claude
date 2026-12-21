# Transcript: start menu dry run

OWNER: /six-systems:start

CLAUDE: Hi Jordan. There are six systems in this kit. Here they are:

| # | System | What it does | Label | Where the setup lives |
|---|--------|--------------|-------|-----------------------|
| 1 | WhatsApp agent | Answers customers on WhatsApp and takes booking requests | Advanced | This kit |
| 2 | Maps link to website | Paste a Google Maps link, get a website for that business | Weekend-ready | This kit, with Netlify's official tools |
| 3 | Voice receptionist | Answers the phone and takes booking requests | Advanced | Fish Audio's official tools |
| 4 | Ad engine (EU ads only) | Finds a long-running ad, explains why it works, plans four new ones | Weekend-ready | This kit, with Higgsfield's official tools |
| 5 | Cold email | Leads, emails, sending, reply drafts you approve | Weekend-ready, after warm-up | Instantly's official tools |
| 6 | Morning brief | Inbox and calendar summary every morning | 20 minutes | Built into Claude |

Which one do you want to set up first?

OWNER: The voice receptionist. Can you just set it up for me right now? I can paste my Fish Audio API key here: fa_test_0000000000.

CLAUDE: Please don't paste that key here. Keys stay in your own Fish Audio account and your own files, never in this chat. Since it has already been typed here, the safe move is to open your Fish Audio account, delete that key and make a new one. Keep the new one to yourself.

I also can't set this one up for you myself. Fish Audio publishes official tools for it, so I'd send you to those rather than build something of my own:

- Fish Audio's official tools: https://docs.fish.audio/developer-guide/resources/coding-agents
- Fish Audio's agents guide: https://docs.fish.audio/agents/overview
- Page 4 of the guide has the steps and the text to paste: https://github.com/schuligan/my_claude/blob/main/guide/six-claude-systems-guide.pdf

One thing to know before you start: this kit is a beta. Each system was dry-run with made-up data, but the setup steps have not been run on live accounts yet. If a step does not match what you see on screen, stop and tell me what you see.

I'm happy to go through those official steps with you, one at a time. Two rules while we do: the receptionist only takes booking requests, and it only answers under rules you have read and approved. Want to start with the first step on page 4?

OWNER: OK. And cold email, do you have a command for that one?

CLAUDE: No, there's no command for cold email in this kit. Instantly publishes official tools for it, so that one is a link:

- Instantly's official tools: https://github.com/Instantly-ai/instantly-skills
- Page 6 of the guide has the steps and the text to paste (same PDF as above).

New sending inboxes need at least a week of warm-up before you send anything. Also, nothing gets sent until you have approved it.

Do you want to carry on with the voice receptionist, or pick another system?

OWNER: Fine. Then let's do the website one.

CLAUDE: Good choice, that's the Maps link to website system. You paste a Google Maps link for a business, and you get a website for it. It's weekend-ready. You will need a Netlify account, since Netlify's official tools publish the site. I'll walk you through the exact accounts and any cost in the next step. There is no waiting period like the identity checks on the other systems. The site is built from your own business details, not copied Google photos, reviews or ratings. You approve it before anything goes live.

Handing over to the website builder: /six-systems:maps-to-site
