---
title: "SAMORI Planner"
summary: "A Persian iPhone app I built for my own days: a timeline of focused blocks, reminders on the lock screen, Python exercises that run inside the phone's browser, and an AI assistant that turns one sentence into plans, with undo."
status: live
year: 2026
role: "Design and build, a personal tool"
stack: ["Python", "FastAPI", "HTMX", "PostgreSQL", "Pyodide", "Web Push", "OpenRouter"]
order: 4
repo: "https://github.com/samoridev/samori-planner"
shots:
  - image: "../images/planner-today.png"
    alt: "Today: the progress ring, the block running now with its countdown, and the day's timeline"
  - image: "../images/planner-exercise.png"
    alt: "A Python exercise, written and checked inside the phone's browser"
  - image: "../images/planner-progress.png"
    alt: "This week's progress: real hours, coding hours, finished blocks and solved exercises"
seo_title: "SAMORI Planner, a Persian Planner App for iPhone"
seo_description: "A Persian iPhone app for my own days: focused time blocks, lock-screen reminders, Python exercises in the browser, and an AI assistant that plans."
---
## Why I built it

I wanted one place, in Persian and on my iPhone, to plan the day, get reminded on time and practise Python. I work on Windows without a Mac. A native iPhone app would need a Mac or Apple's developer program at $99 a year. A web app added to the Home Screen costs nothing and can still send notifications to a locked phone, so that is what I built.

## What it does

- **Today.** The day is a timeline of time blocks. Start, finish or skip a block; each one has its own tasks. A progress ring and a "now" card with a live countdown show where the day stands.
- **Plans and reminders.** One-off plans with a date, a time and their own reminder, plus an "add to iPhone Calendar" button. Notifications arrive on the locked phone: block starts, a morning summary, an evening check-in and a weekly review on Sunday.
- **An assistant that acts.** "Tomorrow at ten I have the dentist, remind me an hour before, and add buying bread" becomes a plan with a reminder and a task. Every action it took is listed under its reply with an undo button. It also takes voice.
- **Python practice.** Short lessons and three kinds of exercise: predict the output, put the lines in order, and write the code, which hidden tests then check. The code runs inside the phone's browser, so the server never runs code it receives. Missed exercises come back after 1, 3, 7 and 21 days.
- **Journal, routines and progress.** A daily note, typed or spoken; repeating habits; week, month and year views of real hours against planned ones.
- **Two calendars.** One setting switches between Gregorian dates on New York time and the Persian calendar on Tehran time, and every reminder moves with it.

## How it is built

FastAPI renders the pages on the server with Jinja and HTMX, so there is no JavaScript build step and almost all logic is Python. The data is in PostgreSQL through SQLAlchemy and Alembic, with SQLite for tests. A small scheduler inside the app checks every 30 seconds what is due, and a table of past runs makes each reminder fire once, even after a restart. The app runs in Docker on my own server at samori.tech/app, behind a login, and backs itself up every night.

## AI with the cost under control

- **The model proposes, the server decides.** The assistant must answer in strict JSON, and every action is checked before it runs: dates in range, an end after the start, a plan that exists. The model never touches the database.
- **No date arithmetic in the model.** The prompt carries a calendar table, so "Thursday" is a lookup, not a calculation.
- **A small model, chosen by tests.** An evaluation suite compares models on fixed exercises. The default one answers a feedback request for a few hundredths of a cent, and the same question is never paid for twice.
- **Hard limits.** A daily request cap and a monthly budget are checked before anything is spent, and requests only go to providers that do not keep the data or train on it.

## What I learned

An AI step is safe when it can only suggest. Letting the model write the plan and the server check and apply it gave me an assistant I trust with my own calendar, and an undo button for the rare time it is wrong. I use the same rule in the systems I build for clients.
