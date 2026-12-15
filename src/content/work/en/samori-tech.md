---
title: "samori.tech"
summary: "This site: bilingual, fast, free of trackers, with an AI assistant connected to n8n and an admin panel that publishes through Git."
status: live
year: 2026
role: "Design and build"
stack: ["Astro", "Three.js", "n8n", "Claude Haiku", "nginx", "Traefik"]
order: 3
category: "Website"
challenge: "A bilingual site that loads instantly, reads well in English and Persian, and can be updated every day without a developer."
solution: "Static pages built ahead of time, an assistant connected to n8n, a contact form that lands in Telegram, and an admin panel that publishes through Git."
outcome: "Live at samori.tech, with a news section the content engine fills after each story is approved."
visual: browser
---
## Goals

A personal site that loads instantly, reads well in English and Persian, and can be updated every day without a developer.

## What is inside

- **Static pages.** Every page is built ahead of time, so there is no database or server code for anyone to attack.
- **Two languages.** English at the root and Persian under /fa/, with the right-to-left layout handled by the design itself.
- **An assistant.** The chat in the corner is a small n8n workflow that answers from a written brief, with limits on length, rate and cost.
- **A contact form** that sends each message straight to my Telegram.
- **An admin panel** that saves changes to Git; the site is rebuilt and the new version goes live within minutes.
- **A 3D emblem.** The logo is built as a small sculpture with Three.js: desktops see it live, turning toward the pointer; phones get rendered stills.
- **No trackers and no third-party scripts**, and a strict security policy on every page.
