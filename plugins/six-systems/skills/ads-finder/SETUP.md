# System 4: Ads finder (EU ads only)

Claude searches Meta's official Ad Library for ads that have been running a long time, explains why the longest-running one probably works, and plans four new ads for your business. Higgsfield can then make the pictures or video.

## Status

**Weekend-ready, EU ads only.** Beta: the search was tested against a fake Meta server and has not been run on live accounts yet. If a step does not match your screen, stop and ask Claude what you are seeing.

Start step 2 before the weekend. Facebook's identity check can take up to 48 hours.

## What you need

- A Claude plan that includes Claude Code (Pro or higher), with Claude Code and Node.js 18 or newer installed.
- A personal Facebook account in good standing.
- A government ID for Facebook's identity and location check.
- Optional, for making the visuals: a paid Higgsfield plan. The four ad plans work as text without it.

## Costs

Prices checked on 21 Dec 2026, before local tax unless stated.

| | India | Canada |
|---|---|---|
| Claude Pro, billed yearly | Rs 2,000 a month, tax included | US$17 a month (no Canada-specific price found) |
| Meta Ad Library API | Free | Free |
| Higgsfield Starter (optional) | US$19 a month for 270 credits. No India price found | US$19 a month for 270 credits |
| Credits used per ad | Not known yet | Not known yet |

Higgsfield's free plan has no credits, so it cannot generate anything through Claude.

## Steps

1. Understand the limit: EU ads only. Meta's official tool returns ordinary business ads only if they were shown in the EU. You cannot search ads that ran only in India or Canada. You study what works in an EU country, such as Ireland, Germany or France, and adapt the idea.

2. Confirm your identity with Facebook. Go to [facebook.com/ID](https://www.facebook.com/ID) and complete the identity and location check. This can take up to 48 hours.

3. Accept the Ad Library API terms at [facebook.com/ads/library/api](https://www.facebook.com/ads/library/api), then create a developer account and an app at [developers.facebook.com](https://developers.facebook.com/).

4. Get an access token from the Graph API Explorer in your developer account. A short token lasts about 2 hours. An extended one lasts about 2 months. There is no permanent token, so you repeat this step when it expires.

5. Save the token where only you can read it. Do not paste the token into the chat. First make the folder and an empty file by pasting this into your computer's terminal (Mac or Linux):

   ```bash
   mkdir -p ~/.six-systems && touch ~/.six-systems/meta-token.txt && chmod 600 ~/.six-systems/meta-token.txt
   ```

   On Windows, make a folder named `.six-systems` in your user folder and a new text file in it named `meta-token.txt`. Then open the file in a plain text editor (Notepad on Windows, or TextEdit on a Mac with Format set to "Make Plain Text"), paste only the token on one line, and save. A file saved as rich text will be refused.

6. Install this kit in your terminal:

   ```bash
   claude plugin install six-systems --marketplace schuligan/my_claude
   ```

7. Optional: install [Higgsfield's official skills](https://github.com/higgsfield-ai/skills) inside Claude Code and sign in when asked:

   ```text
   /plugin marketplace add higgsfield-ai/skills
   /plugin install higgsfield@higgsfield
   ```

8. Run it. In Claude Code type, with your own EU country and search words:

   ```text
   /six-systems:ads-finder DE hundefutter
   ```

## Pass/fail checks

- [ ] A keyword search for an EU country returns active ads with start dates.
- [ ] The longest-running ad is picked automatically and shown first.
- [ ] A search for India, Canada, the US or the UK is refused with a clear explanation.
- [ ] Four new ads are produced, with no copied logos, names, wording, people or product photos.
- [ ] Claude shows a credit estimate and waits for your yes before Higgsfield generates anything.
- [ ] "EU ads only" shows on this system's title and first step.
- [ ] Your token never appears in the chat or in any output.

## Not confirmed yet

- The search sends your token in a request header, which Meta's API accepts in general. It has not been tried on a live account.
- How many Higgsfield credits one ad uses, Higgsfield's India price, and its commercial-use terms for generated ads. Check Higgsfield's pricing and terms pages before you publish an ad made with it.

## Privacy and law

- Reading public ads is low risk. The ads belong to their advertisers, so borrow the idea and the structure, never their name, logo, wording, people or pictures.
- If you then advertise to people in the EU, EU advertising and privacy rules (GDPR) apply to you. For ads in India or Canada, follow Meta's ad policies and local advertising law. Do not make health, income or guarantee claims you cannot prove.
- Community tools that scrape the Ad Library website are not used here, because Meta's terms do not allow scraping.
