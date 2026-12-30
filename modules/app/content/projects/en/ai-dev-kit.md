---
slug: ai-dev-kit
locale: en
order: 3
ref: PRJ-03
title: ai-dev-kit
visibility: public
tagline: "My shared setup for coding agents: skills, rules and a session orchestrator, installable on any machine."
status: active
stack: [Shell, Nix, Rust]
links:
  repo: https://github.com/chatondearu/ai-dev-kit
related: [fluffmind]
---

### The problem

You want the same skills and the same rules for your coding agents, whatever the tool and the machine.

### What it does

- A single skill tree (`SKILL.md`), linked to Cursor, Claude Code and opencode.
- A versioned project memory: decisions, requirements and plans.
- An orchestrator of agent sessions on tmux.

### How it is built

Shell scripts, Nix, and cdamux, the session orchestrator written in Rust.

### Where it stands

The project is active. This site is maintained with it.
