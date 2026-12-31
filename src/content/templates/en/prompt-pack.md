---
title: "Prompt pack: the prompts my content engine runs on"
summary: "Four tested prompts from a content engine that runs every day: a news article writer, a strict managing editor, a LinkedIn post in your own voice, and a site assistant that hands visitors over to a person."
seo_title: "Free AI Prompt Pack: Articles, Editor, LinkedIn, Support Bot | SAMORI"
seo_description: "Download four tested AI prompts from a live content engine: news article writer, managing editor review, LinkedIn posts in your voice, and a site support assistant."
file: "/downloads/samori-prompt-pack.md"
format: "Markdown file"
includes:
  - "News article writer that answers in JSON, with SEO fields"
  - "Managing editor that scores a draft and sends it back with notes"
  - "LinkedIn post prompt in your own first-person voice"
  - "Website support assistant with a hand-over tag for a person"
  - "Notes on what made the biggest difference"
needs:
  - "Any good model: through OpenRouter, the OpenAI or Anthropic API, or a chat window"
  - "Ten minutes to fill in the placeholders with your own facts"
order: 2
---

These are the prompts behind my daily Telegram channel, the news section of this site, my LinkedIn posts and the assistant in the corner of this page. I took out the private details and left `{PLACEHOLDERS}` where your own facts go.

## What makes them work

- **Every prompt says where facts may come from.** "If a detail is missing, leave it out" does more against made-up numbers than any warning.
- **One point per piece.** The editor prompt scores a draft low when it tries to say five things.
- **A second call checks the first.** The editor scores accuracy, voice, value and safety, and sends the draft back once with exact notes.
- **JSON in, code checks.** Length, banned words and missing fields are caught in code before a person ever reads the draft.
