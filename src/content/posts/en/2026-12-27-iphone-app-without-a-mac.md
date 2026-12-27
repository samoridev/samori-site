---
title: "An iPhone app with no Mac and no $99 fee"
description: "Why my Persian planner is a web app on the Home Screen, and how its AI assistant changes my calendar without ever touching the database."
date: 2026-12-27T14:00:00Z
tags: ["SAMORI Planner", "Python", "AI assistants"]
---
I plan my days in time blocks. I wanted an app for it in Persian, on my iPhone: one that reminds me on time, shows how the day is going, and lets me practise Python in spare minutes. I work on Windows and I don't own a Mac. That one fact decided most of the design of [SAMORI Planner](/work/samori-planner/).

## Native app or web app

I compared three ways to get an app onto my own iPhone in December 2026:

- **Native Swift** needs Xcode, which needs a Mac, plus Apple's developer program at $99 a year.
- **React Native with Expo** can be written on Windows, but putting a development build on a phone without a Mac needs the paid program too.
- **A web app on the Home Screen** (a PWA) installs from Safari with "Add to Home Screen" and can receive push notifications on iOS 16.4 and later. It costs $0.

I chose the web app and accepted what it cannot do. It has no true alarm that rings in silent mode, so repeating alarms in the iPhone Clock app cover the fixed block starts. A Focus mode has to allow it. And every reminder has to come from the server, so the server has to be reliable: a table of past runs makes each reminder fire exactly once, even after a restart.

## Python inside the phone's browser

The practice section has short lessons and three kinds of exercise: predict the output, put the lines in order, and write the code. The code runs inside the phone's browser with Pyodide, Python compiled to WebAssembly, in a background worker with a five-second limit. Hidden tests check the answer. The server never runs code it receives, which removes a whole class of security problems.

## An assistant that can only suggest

The assistant is where the AI does real work. I can type or say: "Tomorrow at ten I have the dentist, remind me an hour before, and add buying bread." It becomes a plan with a reminder and a task.

The model never touches the database. It must answer in strict JSON: a reply, and a list of actions from five allowed kinds, such as adding or moving a plan. The server checks every action before it runs: the date is in range, the end comes after the start, the plan exists, no more than eight actions at once. What fails is shown as failed, not silently dropped. Every action is stored with the old values, so each one has an undo button under the reply.

The model also does no date arithmetic. The prompt carries a small calendar table, a week back and 45 days ahead, so "Thursday" is a lookup and not a calculation.

## Keeping the AI bill tiny

- A small model by default, chosen by an evaluation suite that scores each model on fixed exercises. A full run over three models costs about a cent.
- A feedback answer is about 1,500 tokens in and 300 out: a few hundredths of a cent.
- The same code for the same exercise is answered from the log, so it is never paid for twice.
- A daily request cap and a monthly budget are checked before anything is spent, and requests only go to providers that do not keep the data or train on it.

## What carries over to client work

The model proposes, the code checks, and a person can undo. It is the same idea as my [content engine](/work/content-engine/), where nothing goes out until I approve it. It is what makes an AI step safe enough to trust with real work. The planner's code is [on GitHub](https://github.com/samoridev/samori-planner).
