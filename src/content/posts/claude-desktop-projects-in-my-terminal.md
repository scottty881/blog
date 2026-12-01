---
title: "I needed help managing my workstreams"
description: "How I'm using Rex to manage all of my work."
date: 2026-12-01
---

## TODO: Why

I juggle multiple repositories attached to multiple Claude accounts and have been searching for solutions to make this easier to manage. For most of the past month, I had settled on using the Claude desktop Projects feature(the newer version), with each repository as its own "Project". That set up left me with one main thread for each Project and Claude would spin threads up and down as needed inside of each Project to do various tasks. This works great, but the easiest version of this had all of my projects in one Claude account which left me susceptible to running out of tokens and then all of my work is stalled. The obvious fix is to spin out to more instances but as soon as I got to multiple Claude desktop apps or a browser tab per Claude account going, it got too complicated and productivity bombed.

I started playing with Rex from superlogical and realized that it has a lot of the tools needed to replicate what I was doing in the Claude desktop app.

## My requirements

- Ability to swap between my phone and desktop and have all of the same "windows" into my work available and operable. I should be able to start work on my phone, use my laptop for a bit then go back to my phone.
- Group at a high level all of my work by repository.
- One thread per workstream, body of tickets, feature, or whichever it may be.
- Connections to all of my core work tools(Linear, github, gitlab).
- Ability to choose which Claude account a project was using.
- Running out of tokens on an account shouldn't be a work stop for all projects.

## How it turned out

In practice, Claude wrote a wrapper script for Rex to accomplish the task, but the wrapper script is hidden from me. I'm operating in the main thread which is a Rex session or the children threads(also Rex sessions) and Claude has been instructed on the structure of how this all works. Meaning, Claude knows what to do if I ask for a new thread on a topic or ask for an update from the main thread. The Rex server and the main sessions for each project running on an always on desktop computer so the work continues while I am away. Sadly, I start every morning asking the main session what is going on and what needs attention. So the main thread having access to all of the children threads is important.

![Rex window showing a project's sidebar with a main thread, three task threads and a forked thread, next to the main thread's status table and merge plan for the three tasks](/images/rex-workstreams/main-thread.webp)

![A task thread showing its diff for a one-line bug fix with new tests, followed by its summary that all five tests pass](/images/rex-workstreams/task-thread.webp)

![A thread forked from the main thread, starting with a quoted line from the main thread's report and a follow-up question, answered using the parent conversation's context](/images/rex-workstreams/forked-thread.webp)

## Closing

After getting my Rex invite and installing it on all of my devices, I didn't have a clear vision on how Rex was going to be useful to me. But then I remembered that my current multi Claude account situation is untenable and needed a fix. I really need one place to keep track of all of the work in flight
