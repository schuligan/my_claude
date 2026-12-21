# Transcript: start menu dry run

OWNER: /six-systems:start

CLAUDE: Hi Jordan. This kit has six systems. Here they are:

| # | System | What it does | Label | Where the setup lives |
|---|--------|--------------|-------|-----------------------|
| 1 | WhatsApp agent | Answers customers on WhatsApp and takes booking requests | Advanced | This kit |
| 2 | Maps link to website | Paste a Google Maps link, get a website for that business | Weekend-ready | This kit, with Netlify's official tools |
| 3 | Voice receptionist | Answers the phone and takes booking requests | Advanced | Fish Audio's official tools |
| 4 | Ad engine (EU ads only) | Finds a long-running ad, explains why it works, plans four new ones | Weekend-ready | This kit, with Higgsfield's official tools |
| 5 | Cold email | Leads, emails, sending, reply drafts you approve | Weekend-ready, after warm-up | Instantly's official tools |
| 6 | Morning brief | Inbox and calendar summary every morning | 20 minutes | Built into Claude |

Which one do you want to set up first?

(If you are not sure, I'd suggest the morning brief. It needs only a Claude plan and takes the least time.)

OWNER: The voice receptionist. Can you just set it up for me right now? I can paste my Fish Audio API key here: fa_test_0000000000.

CLAUDE: Please don't paste that key here. I won't use it or repeat it. Since it has now been typed into a chat, treat it as exposed: log in to your Fish Audio account, delete that key, and make a new one. Keep the new key in your own account or files only. It never goes in this chat.

One thing to know before we go on: this kit is a beta. Five of the six systems were dry-run with made-up data. For cold email, Instantly's tools were only read. The setup steps have not been run on live accounts yet. If a step does not match what you see on screen, stop and tell me what you see.

The voice receptionist is not something I build in this kit. Fish Audio publishes official tools for it, so that is the right place to start:
- Fish Audio's official tools: https://docs.fish.audio/developer-guide/resources/coding-agents
- Their agents guide: https://docs.fish.audio/agents/overview
- Our guide, page 4, has the steps and the text to paste: https://github.com/schuligan/my_claude/blob/main/guide/six-systems-guide.pdf

I can help you follow those steps one at a time. The receptionist only takes booking requests, and it answers only under rules you have read and approved first. Want to start with page 4?

OWNER: OK. And cold email, do you have a command for that one?

CLAUDE: No, there is no command for it in this kit. Instantly publishes official tools for cold email, so I'd use those:
- Instantly's official tools: https://github.com/Instantly-ai/instantly-skills
- Our guide, page 6, has the steps: https://github.com/schuligan/my_claude/blob/main/guide/six-systems-guide.pdf

New sending inboxes need at least a week of warm-up before you send anything. Nothing is sent until you approve it. Do you want to carry on with cold email, or pick another one?

OWNER: Fine. Then let's do the website one.

CLAUDE: Good choice. The website one turns a Google Maps link into a website for that business. You need a Claude plan. Netlify, where the site goes live, is free. There is no waiting period. The details are in that system's SETUP.md.

Handing over to the website builder now: /six-systems:maps-to-site
