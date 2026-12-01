---
title: "Claude Desktop-style projects in my terminal"
description: "TODO: one line for the feed."
date: 2026-12-01
---

<!-- Starter outline. Bullets are facts from the build; the words are yours to write. -->

## TODO: Why

- I like how Claude Desktop does projects: each task becomes its own chat or thread.
- I really like highlighting text in a reply and starting a thread on it.
- TODO: why I wanted this in the terminal, not the desktop app.

## What I asked for

- A project where each task ends up as its own chat/thread.
- Highlight text → start a thread on it.
- A main orchestration thread per project.
- Running on the Mac Studio, set up first for the Useful Machinery platform repo.

## Constraints

- Built from tools I already use: Rex as the workspace (session = project, tab = thread) and Claude Code for the conversations. Nothing new to install.
- Managed in my nix config and shared across my Macs, like the rest of my Rex setup.
- Scoped to project tabs: hooks are passed with `claude --settings` only there, so my other Claude sessions (including Remote Control on the Studio) are untouched.
- Threads keep the parent's context: they fork the conversation (`claude --resume <id> --fork-session`) instead of starting fresh with just the quote.
- Main can actually orchestrate: open, check, read, steer and close task tabs, with each task's status and last reply recorded for status reports.
- Main opens tasks only when I ask, to avoid tab sprawl.
- Works across machines: the project runs on the Studio while I drive it from the laptop's Rex app.
- Works without sudo: a home-manager-only activation is enough.

## How it turned out

- One script, `rex-project`: `open`, `task`, `thread`, `status`, `result`, `send`, `close`.
- Shortcuts: ⌥⌘T forks the focused conversation into a thread tab, ⌥⌘J opens a named task, ⌥⌘M jumps to main.
- Three Claude Code hooks: SessionStart (which conversation is in which pane), UserPromptSubmit (working), Stop (waiting, plus the last reply).
- TODO: what using it feels like day to day.

## Trade-offs

- I copy and paste the highlighted text myself: the thread runs on the Studio, which can't read the laptop's clipboard.
- Threads are sibling tabs (`↳ parent`), not nested under their parent.
- The thread finds the quote by matching text in the forked history, not by its exact position, so short or repeated phrases can be ambiguous.

## Things that broke on the way

- A conversation with no messages yet can't be forked; threads from one now start fresh.
- `home.packages` only reach PATH after a full `darwin-rebuild`, so the script now launches itself by path.
- TODO: anything else worth telling.

## TODO: Closing
