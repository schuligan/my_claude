# Notes

Unclear or missing in the prompt:
- No format given for the two documents; I chose markdown, with the knowledge base pasted at the bottom of the script as asked.
- The prompt doesn't say how Fish Audio performs a transfer or how the agent knows the current time. The script says "transfer" and lists the hours, but the Fish Audio agent needs a transfer tool/setting and a clock/timezone (Toronto, Eastern) or it can't tell open from closed. Owner must set this up.
- "Do not say booked" also covers "confirmed"; I banned both and "you're all set" (my choice).

Guesses:
- Massage: owner said only assessment and follow-up can be booked and massage prices are on request. I made massage a transfer (message after hours), no booking, no price.
- Transfers after hours: nobody picks up, so the script takes a message instead. Owner didn't say a callback promise; I used "the team will call back".
- Cancellation fee assumed Canadian dollars.
- "Most major insurers": no names given, so the agent names none and offers a transfer.
- Wheelchair access skipped by owner: listed under "not covered", agent transfers.
- Life-threatening examples (chest pain with collapse, stroke etc.) and "no first aid instructions" are my wording.
- Also refuses birth dates, health card numbers and passwords, beyond "card or ID numbers".
- Callers whose language isn't English: no instruction given; agent stays English.

Other:
- Owner offered their Fish Audio API key. I declined; it isn't needed and shouldn't be shared in chat.
- Monthly limit of 300 minutes was given but isn't used in the script (nothing the agent can act on). Worth watching call length in Fish Audio.
- Questions about staff names, insurers, wheelchair, and complaints got "Skip that for now" or weren't asked.
