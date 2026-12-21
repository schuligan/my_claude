# System 2: Maps link to website

Paste your business's Google Maps link, answer a few questions, and get a one-page website. You see a draft first, on a link that only people you share it with will find. It goes live on your real address only when you type PUBLISH.

## Status

**Weekend-ready.** Beta: the way Claude builds the site was checked with a made-up business and a stand-in for Netlify. The steps below have not been run on live accounts yet. If a step does not match your screen, stop and ask Claude what you are seeing.

## What you need

- A Claude plan that includes Claude Code (Pro or higher).
- Claude Code installed on your computer.
- A free Netlify account. This is where the site lives.
- Node.js version 24 or newer. Netlify's tools need it. Claude can install it for you if you ask.
- Your own photos and a few sentences about your business.
- Optional: a Google Cloud account, only if you want Claude to look the business up from the link. Without it, Claude simply asks you for the details.

## Costs

Prices checked on 21 Dec 2026, before local tax unless stated.

| | India | Canada |
|---|---|---|
| Claude Pro, billed yearly | Rs 2,000 a month, tax included | US$17 a month (no Canada-specific price found) |
| Netlify | Free plan | Free plan |
| Google Maps lookup (optional) | First 10,000 requests a month free, then US$7 per 1,000 | Same |
| Your own domain name (optional) | Paid yearly to a domain seller | Same |

## Steps

1. Open your computer's terminal and install this kit with one line:

   ```bash
   claude plugin install six-systems --marketplace schuligan/my_claude
   ```

2. Make a new empty folder for your site, put your photos in it, and start Claude Code in that folder.

3. Ask Claude to connect Netlify. Paste this:

   ```text
   fetch https://netlify.ai to get me set up with Netlify
   ```

   This is Netlify's own setup line, from [its Claude Code guide](https://docs.netlify.com/build/build-with-ai/agent-setup-guides/set-up-claude-code-for-netlify/). It signs you in through your browser and installs [Netlify's official skills](https://github.com/netlify/context-and-tools). Read each step it asks about before you approve it, and say no to anything that is not about signing in to Netlify or installing its tools.

4. Optional, for the automatic lookup: install [Google's Maps skills](https://github.com/googlemaps/agent-skills) with `npx skills add googlemaps/agent-skills`, and add Google's Maps tools to Claude Code. You create the API key in your own Google Cloud account. In Google Cloud, restrict the key to the Maps tools it needs. Then type this command yourself in your computer's terminal, not in the chat with Claude, so the key never goes into a conversation. The key is then stored in Claude Code's settings file on your computer, so do not share that file:

   ```bash
   claude mcp add --transport http maps https://mapstools.googleapis.com/mcp --header "X-Goog-Api-Key: YOUR_KEY_HERE"
   ```

5. Build the site. In Claude Code type the command and paste your link:

   ```text
   /six-systems:maps-to-site https://maps.app.goo.gl/your-link
   ```

6. Answer Claude's questions, open the draft link on your phone, ask for changes, and type PUBLISH when you are happy.

## Pass/fail checks

- [ ] A real Maps link produces a draft site with the correct name, address, hours and phone.
- [ ] The site contains no Google photos, review text or star ratings.
- [ ] Nothing goes live until you type PUBLISH.
- [ ] Every photo has a description for screen readers, the text is easy to read, and the page works on a phone.
- [ ] The "Find us on Google Maps" link opens your business.

## Not confirmed yet

- The exact Claude Code command for Google's Maps tools in step 4 follows Claude Code's standard format. Google's own page only shows the Gemini version.
- Whether Google's lookup returns hours and phone, or only the name and place. Claude asks you to confirm every fact either way.
- Whether your own domain name works on Netlify's free plan.

## Privacy and law

- Google's rules: content from Google Maps may not be copied or stored, apart from the place ID. That is why the photos and wording must be your own.
- Only publish photos you own or have permission to use, and ask before showing identifiable customers or staff.
- If the site collects enquiries later, India's DPDP Act and Canada's PIPEDA apply to what you do with people's details: collect only what you need, say why, and delete on request.
