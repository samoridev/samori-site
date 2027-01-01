---
title: "samori.tech"
summary: "This site: two languages, a live AI assistant, a news section my content engine fills after my approval, no ads and no cookies. The code is public on GitHub."
status: live
year: 2026
role: "Design and build"
stack: ["Astro", "n8n", "Claude Haiku", "GitHub Actions", "nginx", "Traefik"]
order: 2
repo: "https://github.com/samoridev/samori-site"
seo_title: "samori.tech: Bilingual Site with an AI Assistant | SAMORI"
---
## Goals

A personal site that loads fast, reads well in English and Persian, says in plain words what I build, and stays up to date every day without a developer opening it.

## What is inside

- **Static pages.** Every page is built ahead of time, so there is no database or server code on the site for anyone to attack.
- **Two languages.** English at the root and Persian under /fa/. Every page has its translation, and the right-to-left layout is handled by the design itself, not by a second stylesheet.
- **An assistant.** The chat in the corner is a small n8n workflow that answers from a written brief, with limits on length, rate and cost. [How it works](/work/site-assistant/).
- **A news section that writes itself.** When I approve a story in Telegram, the content engine writes an article in both languages and saves it to this site's repository. The site rebuilds and the article is live within minutes.
- **A contact form** that sends each message straight to my Telegram, with a spam filter and a limit per sender.
- **An admin panel** that saves changes to Git, so editing a page needs no code.
- **A share card for every page**, made when the site is built, so a link looks right on LinkedIn and Telegram.
- **No ads, no cookies and no profiles of visitors.** The only outside script is Cloudflare's cookie-free page counter, and a strict security policy blocks inline code on every page. [What the site keeps](/privacy/).

## How it is published

Every change, from me, the admin panel or the content engine, lands on GitHub. GitHub Actions builds the site and pushes the result to a `live` branch, and my server picks it up within a minute. nginx serves it behind Traefik on the same small VPS that runs n8n, so the site adds nothing to the monthly bill but the domain.

## The design

White, near-black and cool greys, with thin lines that frame every section, and one blue. Blue only ever means one thing: a person decides here. You will find it on the step where the engine stops and asks me, and on the Publish key of its card. Everything shown is real: real posts, real dates, real links. Demos say "Example".
