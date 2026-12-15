# Bali Cards

An oracle card set rooted in Bali: its directions, waters, calendars, ceremonies and arts. Up to 64 cards, each illustrated by a local Balinese artist. The deck is a bridge. It helps visitors meet the culture with respect and helps Balinese people go deeper into their own heritage.

This repository is the shared home for the whole project. Everything written lives here, so everyone on the team (and everyone's AI assistant) works from the same place.

## The plan

[PLAN.md](PLAN.md) is the whole project on one page: phases, workstreams, decisions and tools. [SETUP.md](SETUP.md) lists the one-time setup steps still waiting on a person.

Hub website: https://adroart.github.io/balicards/

## Where things are

| Folder | What lives there |
| --- | --- |
| `cards/` | One file per card idea. This is the heart of the project. |
| `artists/` | One file per artist: bio, links, which cards they are painting. |
| `plan/` | `tasks.csv`, the shared to-do sheet for every workstream. |
| `stores/` | `stores.csv`, the shops we want to approach and who has said yes. |
| `budget/` | `budget.csv`, costs and quotes. |
| `marketing/` | Launch plan, promotion ideas, copy. |
| `printing/` | Card and box specs, printer quotes. Print files themselves go in Google Drive. |
| `company/` | Company name, deck name, domain, decisions log. |
| `website/` | The visual hub. Built automatically from the folders above. |
| `docs/` | How we work: cultural review, Google Drive layout. |

## See the project visually

The hub website shows every card on a board by status, the artists, the task progress per workstream, the store list and the budget. It rebuilds itself every time something changes here.

To preview it on your own computer: `node scripts/build.js` then open `website/index.html` through any local web server (for example `npx serve website`).

## How to contribute

New here? Begin with [START-HERE.md](START-HERE.md). Then read [CONTRIBUTING.md](CONTRIBUTING.md). The short version: add a card idea by copying `cards/_TEMPLATE.md`, or ask your AI assistant to do it for you. Assistants should read [CLAUDE.md](CLAUDE.md) first.
