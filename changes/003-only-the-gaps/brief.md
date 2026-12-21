# Change 003: only the gaps live here

Fast lane. One brief.

## Problem

The first release wrapped all six systems in skills of our own. The owner's instruction was different: where an official tool exists, link it, and build only what is missing. Three systems (voice receptionist, cold email, morning brief) have official tools. Their wrappers have to go. Viewers also need one document for all six.

## Who it is for

Viewers of the reel in India and Canada who are not coders, arriving from an Instagram comment with one link.

## Done looks like

1. The plugin has four skills: `start`, `whatsapp-agent`, `maps-to-site`, `ads-finder`.
2. The start menu and the README still show all six systems. For the three linked ones they give the official link and do not offer a command.
3. One PDF guide, `guide/six-systems-guide.pdf`, has a page for each of the six, with every install step as a link to this repo or the official one.
4. The ad engine stays, labelled EU ads only. There is no official tool for the search.
5. Tests and the plugin check pass. The install line still works.

## Risk questions

- Reads content it did not write: yes, still (customer messages, ads, Maps data). Safety rules unchanged in the three kept skills.
- Holds private data: no.
- Takes actions: the website deploy, behind the PUBLISH gate. Unchanged.
- Gives answers others rely on: yes, the guide. So every install line was checked against its official page on 21 Dec 2026, and the guide says what was not run.
- Runs unattended: not any more in this repo. The cold email and morning brief wrappers were the only scheduled runs.

## What moves where

- The safety notes that lived in the three removed skills (unsubscribe handling, CASL, who reads phone booking requests, read-and-draft only) are now plain notes on the guide's pages.
- The two short texts the guide asks people to paste (receptionist script, morning brief) were dry-run. Results are in `simulations/guide-voice-receptionist` and `simulations/guide-morning-brief`.
- The removed skills and their dry runs stay in the git history of the first release.

## Tests

- New: the three linked systems are links and not copies; the guide exists and is linked; README lists three commands and names all six systems.
- Removed with the code they tested: the voice, cold email and morning brief rule tests.
- Kept: everything about the three remaining skills, the 26 ad-search tests, the secret scan.

## Parts budget

1 plugin, 4 skills, 3 checklists, 1 script, 1 website template, 1 PDF guide. Down from 7 skills and 6 checklists.

## Decisions

- The PDF is kept in the repo so one link reaches everything.
- The Fish Audio install line is the plain `npx skills add https://docs.fish.audio`. The named skill used earlier could not be confirmed on Fish Audio's page.
- Not done: running any official tool on a live account. That stays the next change.
