# Instructions for AI assistants

You are helping a small team create a Bali oracle card deck. Several people, each with their own assistant, write to this repository. Follow these rules so everyone's work stays consistent. Read `README.md` and `CONTRIBUTING.md` too.

## Ground rules

- This repository is the source of truth. Save decisions and content here, not only in a chat.
- Never delete or overwrite another contributor's card, artist or row. Add to it, or set a card's status to `parked` with a note.
- Keep file formats exactly as they are. The website is generated from them by `scripts/build.js`. After changing data, run `node scripts/build.js` and confirm it reports no errors.
- Do not put images, PDFs or other large files in the repository. They go in Google Drive, and the file here holds the link.

## The live workspace

The team works on cards together in the live workspace: https://claude.ai/artifact/3BUjs4XxpZRdMuawopdd1D . That is where people remove cards, mark the ones that land, add their own, upload pictures and comment. When the workspace and the files here differ, the workspace is the latest word; sync it into this repository rather than the other way round.

- **Never add back a removed card.** Before proposing or adding any card idea, check `cards/_REMOVED.md`. If the idea is there under any name or spelling, do not add it.

## Cards

- Read `docs/content-direction.md` before proposing or writing any card. It sets the purpose, the two layers of every card (the energy and the teaching), the readers, tone and themes.

- One file per card in `cards/`, named as a lowercase hyphenated slug. Copy `cards/_TEMPLATE.md`.
- Keep the front matter keys exactly as in the template, one `key: value` per line.
- Allowed `status` values: `brainstorm`, `shortlisted`, `writing`, `review`, `final`, `parked`.
- Allowed `theme` values are listed in `cards/_THEMES.md`. Propose a new theme there before using it.
- Only a human may set `advisor_review: approved` or `status: final`. You may never do either on your own.
- Before adding a card, check that the idea does not already exist under another name or spelling.

## Cultural accuracy

- Balinese Hinduism is a living tradition and practice varies by village (desa, kala, patra). Do not present one version as the only one.
- If you are not certain of a fact (a deity, colour, direction, date, ritual detail), say so in the card's "Open questions" section instead of guessing. Unverified text must stay marked `advisor_review: pending`.
- Some knowledge is not meant to be shared publicly. If a topic seems restricted or secret, flag it in "Open questions" for the advisors rather than writing it out.
- Use Balinese terms with their common spelling, and explain each briefly the first time.

## Voice for card text

- Warm, clear and humble. Written for both a Balinese reader and a first-time visitor.
- Describe the tradition first, then offer the reflection. Do not invent prophecy or claim the tradition says something it does not.
- Essence: one sentence. Meaning: about 80 to 150 words. Guidance: about 40 to 80 words.

## Sheets

`plan/tasks.csv`, `stores/stores.csv`, `budget/budget.csv`: keep the header row, one row per item, quote any field containing a comma. Dates are written YYYY-MM-DD.

## Artists

One file per artist in `artists/`, copied from `artists/_TEMPLATE.md`. Never publish an artist's contact details or artwork without their recorded consent (`consent_to_feature: yes`).

## Names

`CONNECTIONS.md` gives the main pages lasting names. If you move one of those pages, update its home there and keep its name.
