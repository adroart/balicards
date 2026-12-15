# The Bali Cards plan

The whole project on one page: what we are making, how we get there, who does what, and which tools hold which work. Dates are proposals for the team to adjust. When the team changes the plan, edit this file and log the change in `company/decisions.md`.

## What we are making

An oracle deck of up to 64 cards rooted in Bali: the nine directions of Nawa Sanga, the water temples and subak, the Pawukon and lunar calendars, ceremonies, offerings, the arts and the guiding ideas such as Tri Hita Karana. Every card is illustrated by a local Balinese artist. The deck comes in a box we make ourselves, with a guidebook.

The deck is a bridge. Visitors meet the culture with respect, and Balinese readers go deeper into their own heritage. A website showcases the artists and links to their work.

## What done looks like

1. A printed first edition: up to 64 cards, a guidebook and our own box.
2. Every card text approved by a Balinese cultural or spiritual advisor.
3. Every artist credited, paid and featured on the website with their consent.
4. The deck on the shelves of the stores that said yes, and a public website.

## The phases

| Phase | When (proposed) | What happens | Done when |
| --- | --- | --- | --- |
| 0. Set up | Dec 2026, weeks 1 and 2 | Repository, hub website, Drive folder, collaborator invites, advisors approached. See [SETUP.md](SETUP.md). | Every lead can open the hub and add a card. |
| 1. Brainstorm wide | Dec 2026 to mid Jan 2027 | Grow the card ideas past 100. Build the artist longlist. Collect name ideas. List 30 stores. | 100+ cards in `brainstorm`, 15+ artists listed, 10+ name ideas. |
| 2. Narrow and commit | Mid Jan to end Feb 2027 | Vote the ideas down to 64 or fewer (see [docs/shortlisting.md](docs/shortlisting.md)). Pick the names. Agree artist and advisor terms. Fix card size and stock. Get three printer quotes. | Final card list locked, names chosen, artists paired to cards. |
| 3. Write, paint, review | Mar to Apr 2027 | Full text for each card. Artists paint. Advisors review text and imagery. Guidebook written. Website designed. | Every card `advisor_review: approved`, all artwork delivered. |
| 4. Produce | May 2027 | Print files, a printed proof, box fit test, final print run. Sell sheet for stores. | Boxed decks in hand. |
| 5. Launch | Jun 2027 | Public website live, stores stocked, launch event, artist features on Instagram. | First sales, first restock order. |

Phases overlap. The business track (company, stores, budget, marketing) runs alongside the cards from phase 1 onward.

## The workstreams

Each workstream has a folder in this repository and a set of tasks in `plan/tasks.csv`. Every workstream should have one lead whose name is in the `owner` column of its tasks.

| Workstream | Folder | The main decisions | Lead |
| --- | --- | --- | --- |
| Cards | `cards/` | Which 64, the text of each, cultural review | to choose |
| Artists | `artists/` | Who we feature, fees and rights, which artist paints which card | to choose |
| Website | `website/` | The internal hub (done), the public site, the domain | to choose |
| Printing | `printing/` | Card size and stock, guidebook, box dimensions, printer | to choose |
| Company | `company/` | Company name, deck name, legal structure, how proceeds are shared | to choose |
| Stores | `stores/` | Which shops, terms, who has said yes | to choose |
| Marketing | `marketing/` | The story, launch, Instagram, artist features | to choose |
| Budget | `budget/` | Total cost, unit cost, retail and wholesale price | to choose |

## Decisions the team must make

These shape everything else, roughly in the order they are needed.

1. **Who are the leads**, and who leads each workstream. (Phase 0)
2. **Who are our cultural advisors**, and how we thank and pay them. (Phase 0)
3. **How proceeds are shared** with artists, advisors and community, for example a temple, a subak or an arts group. (Phase 1)
4. **One artist or many**, and whether each artist paints a theme or single cards. (Phase 1)
5. **The company name, deck name and domain.** (Phase 2)
6. **The final number of cards** (64 or fewer) and the list itself. (Phase 2)
7. **Card size, stock and print run.** (Phase 2)
8. **Retail and wholesale price.** (Phase 2, after quotes; see [budget/cost-model.md](budget/cost-model.md))

Record each one in `company/decisions.md` with the date and who agreed.

## Tools: what lives where

| Tool | Holds | Who uses it |
| --- | --- | --- |
| **GitHub** (this repository) | Everything written: cards, artists, tasks, stores, budget, decisions. The source of truth. | Everyone, mostly through their own Claude |
| **The hub website** (built from this repository) | The visual view: card board, artists, progress, stores, budget. | Everyone, by link, no login |
| **Google Drive** (shared folder) | Everything heavy: artwork, photos, print files, box dielines, contracts. | Leads and artists |
| **Issue forms on GitHub** | An easy way to suggest a card, artist or store without editing files. | Anyone with a GitHub account |
| **A Google Form** (optional) | The way in for artists, elders and friends with no GitHub account. Someone's Claude copies new answers into the repository each week. See [docs/intake.md](docs/intake.md). | Anyone |
| **Claude** (each person's own account) | Doing the work: drafting cards, filling sheets, research. Reads `CLAUDE.md` so every agent follows the same rules. | Each lead |
| **Claude artifacts** | Quick working views: a voting board, a card layout mockup, a cost calculator. Anything decided there is saved back to the repository. | Whoever runs the session |

One rule ties these together: **nothing important lives only inside a chat.** There is no team Claude account, so each person's Claude reads and writes this repository, and that is how the work stays shared.

## How we work day to day

Drawing the cards, gathering sources, adding wisdom, voting, artists and workstreams: see [docs/workflow.md](docs/workflow.md) (proposal, waiting for approval).

## How a card travels

```
idea (brainstorm) -> shortlisted -> writing -> review -> final
                                 \-> parked (kept for a later edition)
```

1. Anyone adds an idea as a card file in `brainstorm`.
2. The team votes ideas into `shortlisted`.
3. A writer drafts the full text and sets `writing`.
4. When the text is complete it moves to `review`, and an advisor reads text and imagery.
5. Only a person may set `final`, and only after `advisor_review: approved`. The hub's check refuses a final card without approval.

## How the AI agents fit in

- Agents draft, organise and check. People decide. An agent may never set a card to `final` or mark advisor approval.
- Good agent jobs: growing the brainstorm list, drafting card text from an advisor's notes, keeping the sheets tidy, researching stores and printers, building the weekly summary.
- Every agent reads `CLAUDE.md` first. Change the rules there, and every collaborator's agent follows the new rules on their next session.

## A weekly rhythm

1. **Monday:** someone's Claude reads the repository and posts a short summary to the team chat: new cards, tasks done, decisions waiting.
2. **During the week:** everyone adds and edits through their own Claude.
3. **Weekly call (30 minutes):** go through the "decisions waiting" list only. Log what was decided.
