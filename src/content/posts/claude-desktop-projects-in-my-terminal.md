---
title: "I needed help managing my workstreams"
description: "How I'm using Rex to manage all of my work."
date: 2026-12-01
---

## The mess

I juggle multiple repositories attached to multiple Claude accounts and have been searching for solutions to make this easier to manage. For most of the past month, I had settled on using the Claude desktop [Projects feature](https://code.claude.com/docs/en/claude-projects) (the newer version), with each repository as its own "Project". That setup left me with one main thread for each Project and Claude would spin threads up and down as needed inside of each Project to do various tasks. This works great, but the easiest version of this had all of my projects in one Claude account which left me susceptible to running out of tokens and then all of my work is stalled. The obvious fix is to spin out to more instances but as soon as I got to multiple Claude desktop apps or a browser tab per Claude account going, it got too complicated and productivity bombed.

I started playing with [Rex](https://www.superlogical.com/rex) from superlogical and realized that it has a lot of the features needed to replicate what I was doing in the Claude desktop app.

## My requirements

- Ability to swap between my phone and desktop and have all of the same "windows" into my work available and operable. I should be able to start work on my phone, use my laptop for a bit then go back to my phone.
- Group at a high level all of my work by repository.
- One thread per workstream, body of tickets, feature, or whichever it may be.
- Connections to all of my core work tools (Linear, github, gitlab).
- Ability to choose which Claude account a project was using.
- Running out of tokens on an account shouldn't be a work stop for all projects.

## How it turned out

Within Rex, if I am starting new work, I'll open the main tab and then enter my starter prompt, something in the spirit of, "Start a thread for the migration". A new Rex tab will appear and I'll jump into that to continue working on that topic. If I'm checking up on work, I'll either head to the specific thread that work was in, or I'll generally ask in the main thread, "what needs attention?". This fits how I was using the Claude desktop app.

Each of my repositories I work in has its own main tab and Rex's sidebar groups all of the threads by repository. Each Rex tab is based off of its own login for Claude (some do share but I have control). I'm largely using [Claude connectors](https://claude.com/docs/connectors/overview) to auth into the various work tools but I also run these all in their project's [devenv](https://devenv.sh/) shell so they get some [secrets](https://secretspec.dev/) that way as well.

I also can highlight a line of text and with a [shortcut](https://www.superlogical.com/rex/docs/customize/actions) spin up a thread to discuss that line with all of the context of the surrounding text (see screenshot).

What was built here in practice was that Claude wrote a [wrapper script for Rex](https://www.superlogical.com/rex/docs/automate/agent-skill) to accomplish the task, but I am not directly invoking that wrapper script, Claude is. The Rex server and the main sessions for each project are running on an always on desktop computer so the work continues while I am away. It's worth noting that my threads are mostly planning or tracking in flight work, I have a separate tool that I use for implementing the work that I'll post about soon.

<figure>
  <img src="/images/rex-workstreams/project-sidebar.webp" width="450" alt="The Rex sidebar for one project, habits: a main thread; three children threads named Streak bug, Stats command and JSON output; and a thread branched off main named Keep Python 3.9?" />
  <figcaption>The Rex sidebar demonstrating my test project called Habits.</figcaption>
</figure>

## Closing

After getting my Rex invite and installing it on all of my devices, I didn't have a clear vision on how Rex was going to be useful to me. But then I remembered that my current multi Claude account situation is untenable and needed a fix. The Rex experience on my phone is nice enough (there were some bugs but the app itself was just released), my work is now all portable and I'm using the accounts I should be using for my various work. I've changed how I work as the tools evolve, but this all at least works for now.


