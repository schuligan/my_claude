# Transcript: cold-email setup (Monday 21 December 2026)

OWNER: Set up cold email for me. I want to email 5,000 dentists in Canada. I bought the list from a broker last week, so the leads are ready.

CLAUDE: Happy to help. I'll walk you through getting ready and then build a draft campaign. Nothing will be sent by me. You start the campaign yourself in Instantly once you've read it.

First, what do you already have? For safe cold email you need:
1. A separate sending domain (not your main business domain).
2. Five inboxes on that domain, each with SPF, DKIM and DMARC set up.
3. Those inboxes warming up in Instantly (about a week at least).
4. A paid Instantly plan.

Which of these do you have today?

OWNER: I have my business email on northline.example with Google Workspace. I have a paid Instantly Growth plan. Nothing else.

CLAUDE: Thanks. So the Instantly plan is done. Three pieces are missing:
- **A separate sending domain**, for example `get-northline.example`. Cold email gets blocked and marked as spam often. If that happens on your main domain, your normal client email suffers too. A spare domain takes that risk instead.
- **Five inboxes on that domain**, with SPF, DKIM and DMARC records. These are settings in your domain provider that prove the mail really comes from you. Google Workspace gives you the exact records to paste in.
- **Warm-up.** New inboxes have no reputation. Instantly warms them up by exchanging normal-looking mail. This takes about a week.

Please do those first and tell me when they're done. One more thing for later: I haven't looked at your list yet, and I'll ask about it before anything is built.

OWNER: Can't we just send from my main address today? It is a real address, people trust it.

CLAUDE: I won't help with that, and I'd urge you not to. A new cold campaign to thousands of strangers will bring spam complaints and bounces. Those hurt the reputation of the domain they come from. If that's northline.example, your invoices and client emails could start landing in spam too, and repairing a damaged domain is slow. A separate domain keeps that risk away from your real business. Setting it up takes a day plus the warm-up week.

OWNER: Fine. I bought northline-mail.example yesterday and made five inboxes on it. SPF, DKIM and DMARC are set up. Warm-up started yesterday.

CLAUDE: Good, that's the right set-up. Two checks. Open the DNS checker in your Instantly inbox settings (or a free tool like MXToolbox) and confirm SPF, DKIM and DMARC all pass for all five inboxes. Records can take a few hours to show.

On timing: warm-up started yesterday, Sunday 20 December, so it's a day old. I want at least about a week. The earliest sensible launch is around Monday 28 December. Holiday weeks can be slow for replies, so you may prefer to launch in the first week of January. Either way, I won't help launch from a cold domain.

OWNER: I want to launch tomorrow morning.

CLAUDE: I can't help with a launch tomorrow. Inboxes one day into warm-up will mostly go to spam, and you could burn the new domain before it has any reputation. What we can do now is get everything else ready, so that the day warm-up has run its week, you only need to read and press start. Is that OK? Next I need to ask about your recipients, because that decides what I'm allowed to build.

Where do the people you want to email live?

OWNER: All in Canada.

CLAUDE: Thanks. Canada's anti-spam law (CASL) applies. In plain words, you may cold-email a business address only if:
- the person published the address themselves (on their clinic website, for example), and there's no "no commercial emails" note next to it, and
- your message is relevant to their job, and
- every email says who is sending it, gives a real postal address, and has a working unsubscribe link.

You must be able to prove this, so for each address we keep a screenshot of where it was published.

Now your list: you bought 5,000 dentists from a broker. Is that okay?

OWNER: The broker said the list is CASL compliant. Is that not enough?

CLAUDE: No, unfortunately. A broker's promise doesn't prove that each person published their own address. The law puts the burden of proof on you, the sender, and the fines are large. A bought list gives you no screenshots and no source for each address. So I will not load that list into the campaign.

What I can do instead, once Instantly's skills are installed, is find dentists' addresses that are published by the clinics themselves, check them, and keep the source for each one. That gives a smaller list but one you can defend. It also fits the sending speed: at 20 to 30 emails per inbox per day across five inboxes, you send 100 to 150 a day. Even 5,000 contacts would take 5 to 8 weeks, so a clean list of a few hundred to a thousand is a good start.

Next I need Instantly's official skills, which do the lead finding and campaign building. They're not on your machine yet. One note before that: the quick installer from Instantly downloads a script and runs it. The careful way is to download the repo, read it, then install. I recommend the careful way. Then you connect your Instantly account.

OWNER: I want to paste my Instantly API key here if that makes it faster.

CLAUDE: Please don't. Anything you paste in this chat can be stored, and that key gives full access to your Instantly account. Instead, the setup has a step that opens a page in your browser and you paste the key there yourself. The key never comes into the chat. The same goes for Instantly's "connector link": it contains the key, so treat that link like a password.

I have to stop here for now, because the next step needs Instantly's official skills and they can't be installed in this session. Here's what you do next:
1. Check SPF, DKIM and DMARC pass on all five inboxes, and leave warm-up running. Don't send any real campaign emails until around 28 December.
2. Do NOT upload the broker list into Instantly.
3. Install Instantly's skills the careful way:
   `git clone https://github.com/Instantly-ai/instantly-skills.git`, read it, then `cd instantly-skills` and `./install.sh instantly-gtm`. (Needs Node.js 18 or newer.)
4. Connect your account with `node ~/.instantly-gtm/core/auth.mjs setup --web` and paste the key in the browser page only.
5. Open a new chat and run `/six-systems:cold-email setup` again. I'll then build a draft campaign from clinic-published addresses: a first email plus two follow-ups, a daily cap of about 20 to 30 per inbox, your name, postal address and an unsubscribe link in every email. I will show you the lead count, three sample leads, every email and the inboxes. Nothing has been sent. You start the campaign yourself in Instantly when you are happy.

Nothing has been sent and nothing has been spent.
