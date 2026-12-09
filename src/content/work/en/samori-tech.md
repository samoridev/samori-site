---
title: "samori.tech"
summary: "This site: bilingual, fast, free of trackers, with an AI assistant connected to n8n and an admin panel that publishes through Git."
status: live
year: 2026
role: "Design and build"
stack: ["Astro", "n8n", "Claude Haiku", "nginx", "Traefik"]
order: 3
---
## Goals

A personal site that loads instantly, reads well in English and Persian, and can be updated every day without a developer.

## What is inside

- **Static pages.** Every page is built ahead of time, so there is no database or server code for anyone to attack.
- **Two languages.** English at the root and Persian under /fa/, with the right-to-left layout handled by the design itself.
- **An assistant.** The chat in the corner is a small n8n workflow that answers from a written brief, with limits on length, rate and cost.
- **A contact form** that sends each message straight to my Telegram.
- **An admin panel** that saves changes to Git; the site is rebuilt and the new version goes live within minutes.
- **No trackers and no third-party scripts**, and a strict security policy on every page.
