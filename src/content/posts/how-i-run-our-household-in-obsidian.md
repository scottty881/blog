---
title: "How I run our household in Obsidian"
description: "TODO: one line for the feed"
date: 2026-11-29
---

<!-- Starter outline: facts and links only. Replace each section with your own words, then delete the bullets. -->

## Why

- The problem it solves: warranty dates, which card paid, renewal dates, contractor names
- Before: TODO

## Every record is a note

- One Markdown note per thing, named for the thing
- YAML properties hold the structured facts (dates, price, warranty, room)
- Record types, each with a folder and a `type` property: possessions, digital, insurance, maintenance, vendors, rooms, cards, recipes
- Wikilinks in properties connect records, e.g. `room: "[[Kitchen]]"`, `insured_under: "[[Homeowners Policy]]"`
- Conventions: dates `YYYY-MM-DD`, money as a plain number

## Templates

- One template per record type in `Templates/`
- New note, then Cmd+P, *Insert template*
- Possession template fields: status, category, room, brand, model, purchase date/price/store, payment card, warranty dates, insured under, receipt, manual

## Bases (the database views)

- `.base` files in `Bases/`: Possessions, Warranties, Receipts, Digital, Insurance, Maintenance, Vendors, Recipes
- Saved views: warranties expiring in 90 days, renewals in 60 days, maintenance due soon
- Receipts base: purchases over $500, plus views by card and "card unknown"
- Formula column flags purchases on the card with extended warranty coverage
- Screenshot: TODO (blur personal details)

## Home dashboard

- `Home.md` embeds: warranties expiring, renewals coming up, maintenance due
- Row of links to every base
- Screenshot: TODO

## Inbox and attachments

- `Inbox/` for unsorted captures, filed later with the right template
- Receipts, manuals, photos in `Attachments/`, linked from the record

## The rules file

- `CLAUDE.md` describes record types, folders, property conventions, status values
- AI assistants follow it so they don't break the views
- Never stored: passwords, full card numbers (last 4 only), bank account numbers; point to the password manager instead
- Example use: an AI sweep of email for receipts over $500, logged as possessions. How it went: TODO

## Under the hood

- Plain text files in git, descriptive commit messages
- Still readable if Obsidian goes away

## Wrap-up

- Where to start: possessions, warranties, insurance
- TODO
