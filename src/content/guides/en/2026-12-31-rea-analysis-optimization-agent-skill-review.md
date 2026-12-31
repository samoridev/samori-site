---
title: "What the rea-analysis-optimization agent skill does"
description: "A review of rea-analysis-optimization, an agent skill that guides measured speed and memory fixes in REA analysis workflows: what it does, how to try it, and risks."
date: 2026-12-31T20:36:13Z
permalink: "rea-analysis-optimization-agent-skill-review"
kind: "skill"
learn: ["What the rea-analysis-optimization skill teaches an agent", "Who it is for, and who can skip it", "How installing REA differs from adding this skill", "What to check in SKILL.md before you install"]
tags: ["agent skills", "REA", "performance", "Claude Code", "SKILL.md"]
skill: {"url": "https://github.com/morluto/rea/tree/main/.agents/skills/rea-analysis-optimization", "name": "rea-analysis-optimization", "repo": "morluto/rea", "stars": 518264, "license": "MIT"}
---

rea-analysis-optimization is an agent skill that teaches an AI agent how to find and fix wasted work in REA's analysis code, and how to prove the fix changed nothing important. It is for developers who work on REA itself. If you only use REA to inspect software, you can skip it.

The repository is morluto/rea. As listed in the source, it shows 518264 stars and an MIT license. I quote the star count as given and do not treat it as proof of quality.

## What it does

REA is a tool that lets a coding agent look inside software and return evidence such as functions, module relationships or network requests. This skill is about making that analysis cheaper in agent context, latency, CPU and memory, without breaking correctness or the Evidence the tools return.

The SKILL.md lays out a workflow:

1. Pin the question. Describe the analyst's completed task, pick a real artifact plus a small or empty case, and record the baseline revision, target digest, engine, options and host.
2. Set an oracle that does not depend on the code you are changing, such as source-built fixture expectations. Two wrappers around the same faulty decoder prove nothing.
3. Find the earliest unnecessary work by tracing one public CLI or MCP task down to its producer and measuring each phase.
4. Pick the smallest fix from a table of observed costs. Examples include reusing an index instead of repeated scans, validating a payload once instead of re-parsing it, sharing an in-flight result, and adding optional limits to unbounded listings.
5. Define the lifetime of any cache: its key, owner, invalidation, retained size and lifetime.
6. Compare completed tasks before and after, then limit the claim to what you measured.

Two habits stand out. First, it says a good outcome can be a measured decision to leave the code alone. Second, it warns against adding an index, cache or batch endpoint without naming the work it removes and what it costs to maintain.

It also separates itself from CI and test-suite tuning, which it assigns to another skill, rea-ci-tests-audit.

## When it helps

- You maintain a REA provider and one analysis step feels slow or memory-hungry, and you want the agent to measure phases rather than guess.
- You are designing a cache or a shared query, and need the agent to state keys, invalidation and cleanup rules before writing code.
- You want to claim that a change saves tokens or time, and need the claim to count discovery, retries and continuations instead of just smaller JSON.

For a typical small business that only wants an agent to explain an app, this skill adds nothing. It is a maintainer's tool.

## How to install it

The README gives `npx rea-agents setup`, which is a setup command for REA itself. The sources do not say it installs this skill, so I do not present it as the way to add it.

The README's command, if you want REA:

```bash
npx rea-agents setup
```

It asks you to choose your agent and approve a setup plan, and it backs up your existing configuration first. Run it from a trusted folder outside the project you plan to analyze.

For the skill alone, the sources give no dedicated command. The skill lives in the repository under .agents/skills/rea-analysis-optimization. One option is to copy that folder into your agent's skills folder, following your agent's own documentation. I have not verified this route against the sources. Check that the SKILL.md links to files such as references/kuna-case-study.md and to the repository's own docs, so the skill works best inside a checkout of the repository.

## How to use it

The skill is not permission to run unknown targets, publish or merge. It says it supplies a workflow only and that you still need the current contracts and your own authorization.

An example request to your agent:

1. Open a separate checkout of the repository, so your other work stays untouched.
2. Ask: "Use rea-analysis-optimization. The listing step in this provider feels slow. Pin the task, trace it, measure the phases, and tell me the bottleneck before changing anything."
3. Review the proposed fix against the skill's table, and ask for the cache key, owner and invalidation if a cache is involved.
4. Ask for before and after runs of the real workflow, including a small input, with the checks it executed.
5. Expect a closing report with the bottleneck, the change, the semantics preserved, the measurements and the remaining limits.

The skill does not demand benchmarks for everything. It reserves performance measurements for changes that target performance or have a concrete regression concern, and routine cleanup only needs correctness checks.

## Before you install

- Read the SKILL.md yourself first. A skill is text that steers your agent, and this one came from a repository you do not control.
- Skills run with your agent's permissions. Whatever your agent can do with files, the shell and the network, a skill can ask it to do.
- This skill is about measuring and editing code, so expect it to read files, run commands and possibly start analysis engines. Keep approval prompts on.
- Do not give it keys or passwords. Nothing in the sources requires that.
- Get REA only from the repository, rea.tools or the rea-agents npm package, as the README says.

## Verdict

A careful, disciplined skill for people who maintain REA, and of little use to anyone else.
