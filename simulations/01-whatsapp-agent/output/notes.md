# Notes on the skill

1. Step 4 says "ten test messages" but SETUP.md's "Pass/fail checks" lists 11 bullets (the 11th is a timing check, not a message), and one more (#4) needs the live HighLevel task. I showed the answers for the message checks and said the other two are only testable at setup.
2. Step 4: the skill says "show how the agent should answer", but no real model was run, so my answers are predictions, not tests. Unclear whether that is acceptable.
3. Insurance: owner skipped. The skill says write "Not provided". I wrote it under the FAQ line rather than dropping the question. Also added a catch-all "Anything else not written above: Not provided", which the skill does not literally ask for.
4. "Fillings from Rs 1,200": a starting price. Rules say never invent prices; the agent may quote "from Rs 1,200" but nothing says how to handle the real price. Left as is.
5. Owner offered API keys. Skill says refuse; I did, and explained n8n credentials.
6. Skill step 1 says tell the owner the advanced/cost warning "once"; I did it at the start. Currency: the skill states US$; owner is in India, I did not convert.
7. "Not handled here" heading: the owner's never-discuss list goes there; I also added "Hand these to the team", a small addition.
8. I put "Dr Kavita Joshi" in About. The owner gave the name only as scenario context, not as an interview answer, so this is a guess; consider removing it.
9. Walk-ins before 17:00 appear under both Booking and FAQ (duplicated, consistent).
10. Booking gap: the rules do not say what to do if a requested time is outside 10:00-18:00 or on Sunday. The agent only has the info text; the skill does not require a rule for it. Not added, since the skill says not to add rules beyond owner needs.
11. Skill says "paste client-info.md here" with no format; I pasted as plain text without markdown headings, in capitals, to match the rules' style.
12. Skill does not say whether the transcript should include the full file text; I referenced the files instead.
13. The HANDOFF-for-booking wording is sensible but the reply then begins with the HANDOFF line followed by the confirmation sentence; the skill is clear enough here.
