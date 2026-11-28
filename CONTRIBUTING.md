# How to contribute

Several people lead this project together. These few rules keep everyone's work compatible.

## Three ways to add something

1. **With an AI assistant (easiest).** Connect Claude, or another assistant, to this repository and say what you want, for example "add a card idea about Melasti" or "mark the Ubud bookshop as interested". The assistant follows the rules in `CLAUDE.md`.
2. **On github.com.** Open a folder, choose "Add file", and copy the template. Sheets (`.csv` files) can be edited in the browser with the pencil icon.
3. **Tell someone who does either of the above.** Ideas from artists, elders and friends are welcome. Record who proposed the idea in the `proposed_by` field.

## Cards

Each card is one file in `cards/`, named in lowercase with hyphens, for example `tirta-empul.md`. Copy `cards/_TEMPLATE.md` to start.

A card moves through these stages, set in its `status` field:

| Status | Meaning |
| --- | --- |
| `brainstorm` | A raw idea. Anyone can add one. We want far more of these than we need. |
| `shortlisted` | The group wants it in the running for the final deck. |
| `writing` | Someone is writing the full meaning and guidance. |
| `review` | Text is complete and waiting for cultural review. |
| `final` | Approved by a cultural advisor and locked for print. |
| `parked` | Not going in this edition. We keep it for later instead of deleting it. |

Never delete someone else's card idea. Set it to `parked` and say why in the notes.

## Cultural review

This deck speaks about living sacred knowledge. No card becomes `final` until a Balinese cultural or spiritual advisor has reviewed it. See `docs/cultural-review.md`.

## Sheets

`plan/tasks.csv`, `stores/stores.csv` and `budget/budget.csv` are simple tables. Keep the header row unchanged, add one row per item, and put text containing commas inside "double quotes".

## Big files

Artwork, photos and print files go in the shared Google Drive, not here. Paste the Drive link into the card or artist file. See `docs/google-drive.md`.

## Saving changes

Small edits can go straight in. For anything large (rewriting many cards, changing the website), make a branch and open a pull request so someone else can look first.
